// Vercel Serverless Function: POST /api/tts
// Proxies Japanese text-to-speech to ElevenLabs without exposing ELEVENLABS_API_KEY to the browser.

interface ReqLike {
  method?: string
  body?: unknown
}

interface ResLike {
  status: (code: number) => ResLike
  setHeader: (name: string, value: string) => void
  json: (body: unknown) => void
  send: (body: unknown) => void
  end: (body?: unknown) => void
}

export default async function handler(req: ReqLike, res: ResLike) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const apiKey = process.env.ELEVENLABS_API_KEY?.trim()
  const voiceId = process.env.ELEVENLABS_VOICE_ID?.trim()
  const modelId = process.env.ELEVENLABS_MODEL_ID?.trim() || 'eleven_flash_v2_5'

  if (!apiKey || !voiceId) {
    return res.status(503).json({
      error: 'ElevenLabs is not configured on the server',
    })
  }

  let text = ''
  try {
    const body =
      typeof req.body === 'string'
        ? (JSON.parse(req.body) as { text?: unknown })
        : (req.body as { text?: unknown } | undefined)
    if (typeof body?.text === 'string') {
      text = body.text.trim()
    }
  } catch {
    return res.status(400).json({ error: 'Invalid JSON body' })
  }

  if (!text) {
    return res.status(400).json({ error: 'Missing text' })
  }
  if (text.length > 400) {
    text = text.slice(0, 400)
  }

  const FALLBACK_PREMADE_VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2' // Alice - Clear Educator (Free-tier compatible)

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

  try {
    let upstream = await callElevenLabs(voiceId)
    if (
      (upstream.status === 400 || upstream.status === 402 || upstream.status === 404) &&
      voiceId !== FALLBACK_PREMADE_VOICE_ID
    ) {
      upstream = await callElevenLabs(FALLBACK_PREMADE_VOICE_ID)
    }

    if (!upstream.ok) {
      const detail = await upstream.text().catch(() => '')
      return res.status(upstream.status).json({
        error: 'ElevenLabs upstream error',
        detail: detail.slice(0, 300),
      })
    }

    const arrayBuffer = await upstream.arrayBuffer()
    res.setHeader('Content-Type', 'audio/mpeg')
    res.setHeader('Cache-Control', 'public, max-age=86400')
    return res.status(200).send(Buffer.from(arrayBuffer))
  } catch (err) {
    return res.status(502).json({
      error: 'Failed to reach ElevenLabs',
      detail: err instanceof Error ? err.message : String(err),
    })
  }
}
