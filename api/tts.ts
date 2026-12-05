// Vercel Serverless Function: POST /api/tts
// Primary: Microsoft Neural Japanese TTS (ja-JP-NanamiNeural / ja-JP-KeitaNeural) — 100% native Japanese & free
// Fallback: ElevenLabs API (if configured in environment variables)

import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts'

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

const EDGE_VOICES: Record<string, string> = {
  nanami: 'ja-JP-NanamiNeural',
  keita: 'ja-JP-KeitaNeural',
}

async function synthesizeEdgeNeural(text: string, voiceKey: string): Promise<Buffer> {
  const voiceName = EDGE_VOICES[voiceKey] || EDGE_VOICES.nanami
  const tts = new MsEdgeTTS()
  try {
    await tts.setMetadata(voiceName, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3)
    const { audioStream } = tts.toStream(text)
    const chunks: Buffer[] = []
    for await (const chunk of audioStream) {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
    }
    const buf = Buffer.concat(chunks)
    if (buf.length === 0) {
      throw new Error('Empty audio stream from Edge TTS')
    }
    return buf
  } finally {
    try {
      tts.close()
    } catch {
      // ignore close errors
    }
  }
}

async function synthesizeElevenLabs(text: string): Promise<Buffer | null> {
  const apiKey = process.env.ELEVENLABS_API_KEY?.trim()
  const voiceId = process.env.ELEVENLABS_VOICE_ID?.trim()
  const modelId = process.env.ELEVENLABS_MODEL_ID?.trim() || 'eleven_flash_v2_5'
  if (!apiKey || !voiceId) return null

  const FALLBACK_PREMADE_VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2'
  const callApi = (targetVoiceId: string) =>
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
          voice_settings: { stability: 0.5, similarity_boost: 0.75 },
        }),
      },
    )

  let upstream = await callApi(voiceId)
  if (
    (upstream.status === 400 || upstream.status === 402 || upstream.status === 404) &&
    voiceId !== FALLBACK_PREMADE_VOICE_ID
  ) {
    upstream = await callApi(FALLBACK_PREMADE_VOICE_ID)
  }
  if (!upstream.ok) return null
  return Buffer.from(await upstream.arrayBuffer())
}

export default async function handler(req: ReqLike, res: ResLike) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  let text = ''
  let voice = 'nanami'
  try {
    const body =
      typeof req.body === 'string'
        ? (JSON.parse(req.body) as { text?: unknown; voice?: unknown })
        : (req.body as { text?: unknown; voice?: unknown } | undefined)
    if (typeof body?.text === 'string') text = body.text.trim()
    if (typeof body?.voice === 'string') voice = body.voice.trim().toLowerCase()
  } catch {
    return res.status(400).json({ error: 'Invalid JSON body' })
  }

  if (!text) {
    return res.status(400).json({ error: 'Missing text' })
  }
  if (text.length > 400) {
    text = text.slice(0, 400)
  }

  // 1. Primary: Microsoft Edge Neural Japanese TTS (native Japanese, free)
  try {
    const audio = await synthesizeEdgeNeural(text, voice)
    res.setHeader('Content-Type', 'audio/mpeg')
    res.setHeader('Cache-Control', 'public, max-age=86400')
    res.setHeader('X-TTS-Provider', `edge-${EDGE_VOICES[voice] || EDGE_VOICES.nanami}`)
    return res.status(200).send(audio)
  } catch (edgeErr) {
    // 2. Fallback: ElevenLabs if configured
    try {
      const fallbackAudio = await synthesizeElevenLabs(text)
      if (fallbackAudio) {
        res.setHeader('Content-Type', 'audio/mpeg')
        res.setHeader('Cache-Control', 'public, max-age=86400')
        res.setHeader('X-TTS-Provider', 'elevenlabs-fallback')
        return res.status(200).send(fallbackAudio)
      }
    } catch {
      // fall through to 502
    }

    return res.status(502).json({
      error: 'TTS synthesis failed',
      detail: edgeErr instanceof Error ? edgeErr.message : String(edgeErr),
    })
  }
}
