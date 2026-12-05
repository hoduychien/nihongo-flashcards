// Japanese TTS engine with 4-layer low-latency architecture:
// 1. In-memory Blob URL cache (0ms)
// 2. Persistent browser Cache Storage API (`nihongo-tts-v1`, ~2ms, survives reloads)
// 3. GET /api/tts?text=...&voice=... cached on Vercel Edge CDN (s-maxage=31536000, ~30-60ms)
// 4. Smart background prefetching + in-flight request deduplication
// Fallback: Browser Web Speech API (ja-JP) when offline

export type JapaneseVoiceId = 'nanami' | 'keita'

const VOICE_STORAGE_KEY = 'nihongo_studio_tts_voice_v1'
const BROWSER_CACHE_NAME = 'nihongo-tts-v1'
const MAX_MEMORY_CACHE = 300

const memoryCache = new Map<string, string>()
const inFlightRequests = new Map<string, Promise<string | null>>()

let currentAudio: HTMLAudioElement | null = null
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

function cleanJapaneseText(text: string): string {
  return text.replace(/（.*?）|\(.*?\)|「|」|～|~/g, '').trim()
}

function buildTtsUrl(clean: string, voice: JapaneseVoiceId): string {
  const params = new URLSearchParams({ text: clean, voice })
  return `/api/tts?${params.toString()}`
}

function saveToMemoryCache(key: string, blobUrl: string): void {
  if (memoryCache.has(key)) {
    memoryCache.delete(key)
  } else if (memoryCache.size >= MAX_MEMORY_CACHE) {
    const oldestKey = memoryCache.keys().next().value
    if (oldestKey !== undefined) {
      const oldestUrl = memoryCache.get(oldestKey)
      if (oldestUrl) URL.revokeObjectURL(oldestUrl)
      memoryCache.delete(oldestKey)
    }
  }
  memoryCache.set(key, blobUrl)
}

async function resolveAudioUrl(clean: string, voice: JapaneseVoiceId): Promise<string | null> {
  const key = `${voice}:${clean}`

  // Layer 1: In-memory cache (0ms)
  const memHit = memoryCache.get(key)
  if (memHit) return memHit

  // Deduplicate concurrent requests (e.g. prefetch + user click)
  const existing = inFlightRequests.get(key)
  if (existing) return existing

  const promise = (async (): Promise<string | null> => {
    const url = buildTtsUrl(clean, voice)

    // Layer 2: Persistent browser Cache Storage API (~2ms)
    if (typeof caches !== 'undefined') {
      try {
        const cache = await caches.open(BROWSER_CACHE_NAME)
        const cachedResp = await cache.match(url)
        if (cachedResp) {
          const blob = await cachedResp.blob()
          const blobUrl = URL.createObjectURL(blob)
          saveToMemoryCache(key, blobUrl)
          return blobUrl
        }
      } catch {
        // Cache API unavailable (e.g. private browsing) — continue to network
      }
    }

    // Layer 3: GET /api/tts (served from Vercel Edge CDN on repeat hits!)
    try {
      const res = await fetch(url, { method: 'GET' })
      if (!res.ok) return null
      const contentType = res.headers.get('content-type') || ''
      if (!contentType.includes('audio')) return null

      // Store a clone in persistent browser Cache API
      if (typeof caches !== 'undefined') {
        try {
          const cache = await caches.open(BROWSER_CACHE_NAME)
          await cache.put(url, res.clone())
        } catch {
          // Ignore storage quota errors
        }
      }

      const blob = await res.blob()
      const blobUrl = URL.createObjectURL(blob)
      saveToMemoryCache(key, blobUrl)
      return blobUrl
    } catch {
      return null
    }
  })()

  inFlightRequests.set(key, promise)
  try {
    return await promise
  } finally {
    inFlightRequests.delete(key)
  }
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

/**
 * Silently prefetches upcoming Japanese words/sentences into browser cache
 * so clicking the speaker button plays instantaneously (0ms).
 */
export function prefetchJapanese(
  texts: (string | undefined | null)[],
  voiceOverride?: JapaneseVoiceId,
): void {
  if (typeof window === 'undefined') return
  const voice = voiceOverride ?? getPreferredVoice()
  const unique = Array.from(
    new Set(
      texts
        .map((t) => (t ? cleanJapaneseText(t) : ''))
        .filter((t) => t.length > 0),
    ),
  ).slice(0, 4)

  for (const clean of unique) {
    const key = `${voice}:${clean}`
    if (!memoryCache.has(key) && !inFlightRequests.has(key)) {
      void resolveAudioUrl(clean, voice)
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

  const clean = cleanJapaneseText(text)
  if (!clean) {
    onEnd?.()
    return
  }

  const voice = voiceOverride ?? getPreferredVoice()
  const key = `${voice}:${clean}`

  // Fast synchronous path if already in memory (0ms)
  const memHit = memoryCache.get(key)
  if (memHit) {
    playAudioUrl(memHit, rate, requestId, clean, onEnd)
    return
  }

  void resolveAudioUrl(clean, voice).then((blobUrl) => {
    if (requestId !== activeRequestId) return
    if (blobUrl) {
      playAudioUrl(blobUrl, rate, requestId, clean, onEnd)
    } else {
      speakWithBrowserFallback(clean, rate, requestId, onEnd)
    }
  })
}
