// Vercel Serverless Function: GET & POST /api/tts
// Uses GET with immutable Edge CDN caching (s-maxage=31536000) so repeat plays return in ~30ms from Vercel CDN.
// Synthesizes native Japanese speech via Microsoft Neural TTS (ja-JP-NanamiNeural / ja-JP-KeitaNeural).

import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts'

interface ReqLike {
  method?: string
  url?: string
  query?: Record<string, string | string[] | undefined>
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

export default async function handler(req: ReqLike, res: ResLike) {
  if (req.method !== 'GET' && req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  let text = ''
  let voice = 'nanami'

  if (req.method === 'GET') {
    const qText = req.query?.text
    const qVoice = req.query?.voice
    if (typeof qText === 'string') text = qText.trim()
    else if (Array.isArray(qText) && typeof qText[0] === 'string') text = qText[0].trim()
    if (typeof qVoice === 'string') voice = qVoice.trim().toLowerCase()
    else if (Array.isArray(qVoice) && typeof qVoice[0] === 'string') voice = qVoice[0].trim().toLowerCase()
  } else {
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
  }

  if (!text) {
    return res.status(400).json({ error: 'Missing text' })
  }
  if (text.length > 400) {
    text = text.slice(0, 400)
  }

  const normalizedVoice = EDGE_VOICES[voice] ? voice : 'nanami'

  try {
    const audio = await synthesizeEdgeNeural(text, normalizedVoice)
    res.setHeader('Content-Type', 'audio/mpeg')
    // Cache for 1 year on both browser and Vercel Edge CDN (immutable per text+voice)
    res.setHeader(
      'Cache-Control',
      'public, max-age=31536000, s-maxage=31536000, stale-while-revalidate=86400, immutable',
    )
    res.setHeader('CDN-Cache-Control', 'public, s-maxage=31536000, immutable')
    res.setHeader('Vercel-CDN-Cache-Control', 'public, s-maxage=31536000, immutable')
    res.setHeader('X-TTS-Provider', `edge-${EDGE_VOICES[normalizedVoice]}`)
    return res.status(200).send(audio)
  } catch (err) {
    return res.status(502).json({
      error: 'TTS synthesis failed',
      detail: err instanceof Error ? err.message : String(err),
    })
  }
}
