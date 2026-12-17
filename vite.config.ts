import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts'
import { irasutoyaStickerPlugin } from './scripts/vite-irasutoya-plugin.mjs'

const EDGE_VOICES: Record<string, string> = {
  nanami: 'ja-JP-NanamiNeural',
  keita: 'ja-JP-KeitaNeural',
}

// Local dev server in-memory audio cache so repeated local plays are instant
const localAudioCache = new Map<string, Uint8Array>()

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
  const cacheKey = `${voiceName}:${text}`
  const hit = localAudioCache.get(cacheKey)
  if (hit) return hit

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
    if (localAudioCache.size > 300) {
      const firstKey = localAudioCache.keys().next().value
      if (firstKey) localAudioCache.delete(firstKey)
    }
    localAudioCache.set(cacheKey, merged)
    return merged
  } finally {
    try {
      tts.close()
    } catch {
      // ignore
    }
  }
}

function japaneseTtsDevPlugin(): Plugin {
  return {
    name: 'japanese-neural-dev-tts',
    configureServer(server) {
      server.middlewares.use('/api/tts', async (rawReq, rawRes, next) => {
        const req = rawReq as unknown as {
          method?: string
          url?: string
          [Symbol.asyncIterator](): AsyncIterator<Uint8Array | string>
        }
        const res = rawRes as unknown as {
          statusCode: number
          setHeader: (name: string, value: string) => void
          end: (body?: Uint8Array | string) => void
        }
        if (req.method !== 'GET' && req.method !== 'POST') {
          next()
          return
        }

        try {
          let text = ''
          let voice = 'nanami'

          if (req.method === 'GET') {
            const urlObj = new URL(req.url || '/', 'http://localhost')
            text = (urlObj.searchParams.get('text') || '').trim().slice(0, 400)
            voice = (urlObj.searchParams.get('voice') || 'nanami').trim().toLowerCase()
          } else {
            const chunks: Uint8Array[] = []
            for await (const chunk of req) {
              chunks.push(typeof chunk === 'string' ? new TextEncoder().encode(chunk) : chunk)
            }
            const rawBody = new TextDecoder().decode(concatUint8Arrays(chunks))
            const parsed = JSON.parse(rawBody || '{}') as { text?: unknown; voice?: unknown }
            text = typeof parsed.text === 'string' ? parsed.text.trim().slice(0, 400) : ''
            voice = typeof parsed.voice === 'string' ? parsed.voice.trim().toLowerCase() : 'nanami'
          }

          if (!text) {
            res.statusCode = 400
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: 'Missing text' }))
            return
          }

          const buf = await synthesizeEdgeLocal(text, voice)
          res.statusCode = 200
          res.setHeader('Content-Type', 'audio/mpeg')
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
          res.end(buf)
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

export default defineConfig({
  plugins: [react(), tailwindcss(), japaneseTtsDevPlugin(), irasutoyaStickerPlugin()],
})
