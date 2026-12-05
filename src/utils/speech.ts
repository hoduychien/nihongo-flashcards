// Japanese TTS engine:
// 1. Primary: Microsoft Neural Japanese TTS via /api/tts (ja-JP-NanamiNeural / ja-JP-KeitaNeural)
// 2. Server Fallback: ElevenLabs API (if configured)
// 3. Client Fallback: Browser Web Speech API (ja-JP) when offline

export type JapaneseVoiceId = 'nanami' | 'keita'

const VOICE_STORAGE_KEY = 'nihongo_studio_tts_voice_v1'
const MAX_CACHE_ENTRIES = 250
const audioCache = new Map<string, string>()

let currentAudio: HTMLAudioElement | null = null
let currentController: AbortController | null = null
let activeRequestId = 0

export function getPreferredVoice(): JapaneseVoiceId {
  if (typeof window === 'undefined') return 'nanami'
  try {
    const saved = localStorage.getItem(VOICE_STORAGE_KEY)
    return saved === 'keita' ? 'keita' : 'nanami'
  } catch {
    return 'nanami'
  }
}

export function setPreferredVoice(voice: JapaneseVoiceId): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(VOICE_STORAGE_KEY, voice)
  } catch {
    // ignore
  }
}

function cacheAudioUrl(key: string, url: string): void {
  if (audioCache.has(key)) {
    audioCache.delete(key)
  } else if (audioCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = audioCache.keys().next().value
    if (oldestKey !== undefined) {
      const oldestUrl = audioCache.get(oldestKey)
      if (oldestUrl) URL.revokeObjectURL(oldestUrl)
      audioCache.delete(oldestKey)
    }
  }
  audioCache.set(key, url)
}

function speakWithBrowserFallback(
  clean: string,
  rate: number,
  requestId: number,
  onEnd?: () => void,
): void {
  if (requestId !== activeRequestId) return
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.()
    return
  }
  try {
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(clean)
    utterance.lang = 'ja-JP'
    utterance.rate = rate
    const voices = window.speechSynthesis.getVoices()
    const jaVoice = voices.find((v) => v.lang.toLowerCase().startsWith('ja'))
    if (jaVoice) utterance.voice = jaVoice
    if (onEnd) {
      utterance.onend = () => {
        if (requestId === activeRequestId) onEnd()
      }
      utterance.onerror = () => {
        if (requestId === activeRequestId) onEnd()
      }
    }
    window.speechSynthesis.speak(utterance)
  } catch {
    if (requestId === activeRequestId) onEnd?.()
  }
}

function playAudioUrl(
  url: string,
  rate: number,
  requestId: number,
  cleanForFallback: string,
  onEnd?: () => void,
): void {
  if (requestId !== activeRequestId) return
  const audio = new Audio(url)
  audio.playbackRate = Math.min(Math.max(rate, 0.5), 1.5)
  currentAudio = audio

  audio.onended = () => {
    if (currentAudio === audio) currentAudio = null
    if (requestId === activeRequestId) onEnd?.()
  }
  audio.onerror = () => {
    if (currentAudio === audio) currentAudio = null
    speakWithBrowserFallback(cleanForFallback, rate, requestId, onEnd)
  }

  audio.play().catch(() => {
    if (currentAudio === audio) currentAudio = null
    speakWithBrowserFallback(cleanForFallback, rate, requestId, onEnd)
  })
}

export function stopSpeech(): void {
  activeRequestId += 1

  if (currentController) {
    currentController.abort()
    currentController = null
  }

  if (currentAudio) {
    try {
      currentAudio.pause()
      currentAudio.currentTime = 0
    } catch {
      // ignore
    }
    currentAudio = null
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel()
    } catch {
      // ignore
    }
  }
}

export function speakJapanese(
  text: string,
  rate = 0.95,
  onEnd?: () => void,
  voiceOverride?: JapaneseVoiceId,
): void {
  if (typeof window === 'undefined') {
    onEnd?.()
    return
  }

  stopSpeech()
  const requestId = activeRequestId

  const clean = text.replace(/（.*?）|\(.*?\)|「|」|～|~/g, '').trim()
  if (!clean) {
    onEnd?.()
    return
  }

  const voice = voiceOverride ?? getPreferredVoice()
  const cacheKey = `${voice}:${clean}`

  const cached = audioCache.get(cacheKey)
  if (cached) {
    playAudioUrl(cached, rate, requestId, clean, onEnd)
    return
  }

  const controller = new AbortController()
  currentController = controller

  fetch('/api/tts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: clean, voice }),
    signal: controller.signal,
  })
    .then(async (res) => {
      if (requestId !== activeRequestId) return
      if (!res.ok) {
        throw new Error(`TTS HTTP ${res.status}`)
      }
      const contentType = res.headers.get('content-type') || ''
      if (!contentType.includes('audio')) {
        throw new Error('Unexpected TTS content-type')
      }
      const blob = await res.blob()
      if (requestId !== activeRequestId) return
      const url = URL.createObjectURL(blob)
      cacheAudioUrl(cacheKey, url)
      playAudioUrl(url, rate, requestId, clean, onEnd)
    })
    .catch((err) => {
      if (err instanceof DOMException && err.name === 'AbortError') return
      if (requestId !== activeRequestId) return
      speakWithBrowserFallback(clean, rate, requestId, onEnd)
    })
}
