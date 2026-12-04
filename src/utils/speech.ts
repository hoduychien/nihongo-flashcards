export function stopSpeech(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  try {
    window.speechSynthesis.cancel()
  } catch {
    // ignore
  }
}

export function speakJapanese(
  text: string,
  rate = 0.95,
  onEnd?: () => void,
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.()
    return
  }
  try {
    window.speechSynthesis.cancel()
    const clean = text.replace(/（.*?）|\(.*?\)|「|」|～|~/g, '').trim()
    if (!clean) {
      onEnd?.()
      return
    }
    const utterance = new SpeechSynthesisUtterance(clean)
    utterance.lang = 'ja-JP'
    utterance.rate = rate
    const voices = window.speechSynthesis.getVoices()
    const jaVoice = voices.find((v) => v.lang.toLowerCase().startsWith('ja'))
    if (jaVoice) utterance.voice = jaVoice
    if (onEnd) {
      utterance.onend = onEnd
      utterance.onerror = onEnd
    }
    window.speechSynthesis.speak(utterance)
  } catch {
    onEnd?.()
  }
}
