import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function elevenLabsDevPlugin(env: Record<string, string>): Plugin {
  return {
    name: 'elevenlabs-dev-tts',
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

        const apiKey = env.ELEVENLABS_API_KEY?.trim()
        const voiceId = env.ELEVENLABS_VOICE_ID?.trim()
        const modelId = env.ELEVENLABS_MODEL_ID?.trim() || 'eleven_flash_v2_5'

        if (!apiKey || !voiceId) {
          res.statusCode = 503
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: 'ElevenLabs is not configured in .env' }))
          return
        }

        try {
          const chunks: Uint8Array[] = []
          for await (const chunk of req) {
            chunks.push(typeof chunk === 'string' ? new TextEncoder().encode(chunk) : chunk)
          }
          const rawBody = new TextDecoder().decode(
            chunks.reduce((acc, cur) => {
              const merged = new Uint8Array(acc.length + cur.length)
              merged.set(acc)
              merged.set(cur, acc.length)
              return merged
            }, new Uint8Array(0)),
          )

          const parsed = JSON.parse(rawBody || '{}') as { text?: unknown }
          const text = typeof parsed.text === 'string' ? parsed.text.trim().slice(0, 400) : ''

          if (!text) {
            res.statusCode = 400
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: 'Missing text' }))
            return
          }

          const FALLBACK_PREMADE_VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2'
          const callElevenLabs = (targetVoiceId: string) =>
            fetch(
              `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(targetVoiceId)}?output_format=mp3_44100_128`,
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
                  voice_settings: {
                    stability: 0.5,
                    similarity_boost: 0.75,
                  },
                }),
              },
            )

          let upstream = await callElevenLabs(voiceId)
          if (
            (upstream.status === 400 || upstream.status === 402 || upstream.status === 404) &&
            voiceId !== FALLBACK_PREMADE_VOICE_ID
          ) {
            upstream = await callElevenLabs(FALLBACK_PREMADE_VOICE_ID)
          }

          if (!upstream.ok) {
            const detail = await upstream.text().catch(() => '')
            res.statusCode = upstream.status
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: 'ElevenLabs error', detail: detail.slice(0, 300) }))
            return
          }

          const buf = new Uint8Array(await upstream.arrayBuffer())
          res.statusCode = 200
          res.setHeader('Content-Type', 'audio/mpeg')
          res.setHeader('Cache-Control', 'public, max-age=86400')
          res.end(buf)
        } catch (err) {
          res.statusCode = 502
          res.setHeader('Content-Type', 'application/json')
          res.end(
            JSON.stringify({
              error: 'ElevenLabs dev proxy failed',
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
    plugins: [react(), tailwindcss(), elevenLabsDevPlugin(env)],
  }
})
