// Vercel Serverless Function: POST /api/tts
// Synthesizes native Japanese speech using Microsoft Neural TTS (ja-JP-NanamiNeural / ja-JP-KeitaNeural)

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

  try {
    const audio = await synthesizeEdgeNeural(text, voice)
    res.setHeader('Content-Type', 'audio/mpeg')
    res.setHeader('Cache-Control', 'public, max-age=86400')
    res.setHeader('X-TTS-Provider', `edge-${EDGE_VOICES[voice] || EDGE_VOICES.nanami}`)
    return res.status(200).send(audio)
  } catch (err) {
    return res.status(502).json({
      error: 'TTS synthesis failed',
      detail: err instanceof Error ? err.message : String(err),
    })
  }
}
