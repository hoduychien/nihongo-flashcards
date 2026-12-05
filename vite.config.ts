import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts'

const EDGE_VOICES: Record<string, string> = {
  nanami: 'ja-JP-NanamiNeural',
  keita: 'ja-JP-KeitaNeural',
}

function concatUint8Arrays(arrays: Uint8Array[]): Uint8Array {
  const total = arrays.reduce((sum, a) => sum + a.length, 0)
  const merged = new Uint8Array(total)
  let offset = 0
  for (const a of arrays) {
    merged.set(a, offset)
    offset += a.length
  }
  return merged
}

async function synthesizeEdgeLocal(text: string, voiceKey: string): Promise<Uint8Array> {
  const voiceName = EDGE_VOICES[voiceKey] || EDGE_VOICES.nanami
  const tts = new MsEdgeTTS()
  try {
    await tts.setMetadata(voiceName, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3)
    const { audioStream } = tts.toStream(text)
    const chunks: Uint8Array[] = []
    for await (const chunk of audioStream as AsyncIterable<Uint8Array>) {
      chunks.push(chunk instanceof Uint8Array ? chunk : new Uint8Array(chunk))
    }
    const merged = concatUint8Arrays(chunks)
    if (merged.length === 0) throw new Error('Empty Edge TTS audio')
    return merged
  } finally {
    try {
      tts.close()
    } catch {
      // ignore
    }
  }
}

function japaneseTtsDevPlugin(env: Record<string, string>): Plugin {
  return {
    name: 'japanese-neural-dev-tts',
    configureServer(server) {
      server.middlewares.use('/api/tts', async (rawReq, rawRes, next) => {
        const req = rawReq as unknown as {
          method?: string
          [Symbol.asyncIterator](): AsyncIterator<Uint8Array | string>
        }
        const res = rawRes as unknown as {
          statusCode: number
          setHeader: (name: string, value: string) => void
          end: (body?: Uint8Array | string) => void
        }
        if (req.method !== 'POST') {
          next()
          return
        }

        try {
          const chunks: Uint8Array[] = []
          for await (const chunk of req) {
            chunks.push(typeof chunk === 'string' ? new TextEncoder().encode(chunk) : chunk)
          }
          const rawBody = new TextDecoder().decode(concatUint8Arrays(chunks))
          const parsed = JSON.parse(rawBody || '{}') as { text?: unknown; voice?: unknown }
          const text = typeof parsed.text === 'string' ? parsed.text.trim().slice(0, 400) : ''
          const voice = typeof parsed.voice === 'string' ? parsed.voice.trim().toLowerCase() : 'nanami'

          if (!text) {
            res.statusCode = 400
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: 'Missing text' }))
            return
          }

          // 1. Primary: Microsoft Neural Japanese TTS (free native Japanese)
          try {
            const buf = await synthesizeEdgeLocal(text, voice)
            res.statusCode = 200
            res.setHeader('Content-Type', 'audio/mpeg')
            res.setHeader('Cache-Control', 'public, max-age=86400')
            res.end(buf)
            return
          } catch {
            // 2. Fallback: ElevenLabs if configured in .env
            const apiKey = env.ELEVENLABS_API_KEY?.trim()
            const voiceId = env.ELEVENLABS_VOICE_ID?.trim()
            const modelId = env.ELEVENLABS_MODEL_ID?.trim() || 'eleven_flash_v2_5'
            if (apiKey && voiceId) {
              const FALLBACK_PREMADE_VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2'
              const callEleven = (id: string) =>
                fetch(
                  `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(id)}?output_format=mp3_44100_128`,
                  {
                    method: 'POST',
                    headers: {
                      'xi-api-key': apiKey,
                      'Content-Type': 'application/json',
                      Accept: 'audio/mpeg',
                    },
                    body: JSON.stringify({
                      text,
                      model_id: modelId,
                      language_code: 'ja',
                    }),
                  },
                )
              let upstream = await callEleven(voiceId)
              if (
                (upstream.status === 400 || upstream.status === 402 || upstream.status === 404) &&
                voiceId !== FALLBACK_PREMADE_VOICE_ID
              ) {
                upstream = await callEleven(FALLBACK_PREMADE_VOICE_ID)
              }
              if (upstream.ok) {
                res.statusCode = 200
                res.setHeader('Content-Type', 'audio/mpeg')
                res.end(new Uint8Array(await upstream.arrayBuffer()))
                return
              }
            }
          }

          res.statusCode = 502
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: 'TTS failed' }))
        } catch (err) {
          res.statusCode = 502
          res.setHeader('Content-Type', 'application/json')
          res.end(
            JSON.stringify({
              error: 'Dev TTS proxy failed',
              detail: err instanceof Error ? err.message : String(err),
            }),
          )
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  return {
    plugins: [react(), tailwindcss(), japaneseTtsDevPlugin(env)],
  }
})
