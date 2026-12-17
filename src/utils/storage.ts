import type { LearningProgress, Topic } from '../types/vocab'
import type { KanjiDeck, KanjiProgress } from '../types/kanji'

const PROGRESS_KEY = 'nihongo_studio_progress_v1'
const CUSTOM_TOPICS_KEY = 'nihongo_studio_custom_topics_v1'
const KANJI_PROGRESS_KEY = 'nihongo_studio_kanji_progress_v1'
const CUSTOM_KANJI_DECKS_KEY = 'nihongo_studio_custom_kanji_decks_v1'
const DISPLAY_SETTINGS_KEY = 'nihongo_studio_display_settings_v1'
const THEME_KEY = 'nihongo_studio_theme_v1'

export type ThemeMode = 'light' | 'dark'

export function loadTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved === 'dark' || saved === 'light') return saved
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-color-scheme: dark)').matches
    ) {
      return 'dark'
    }
    return 'light'
  } catch {
    return 'light'
  }
}

export function saveTheme(theme: ThemeMode): void {
  try {
    localStorage.setItem(THEME_KEY, theme)
  } catch {
    // Ignore storage quota errors
  }
}

export function applyThemeToDocument(theme: ThemeMode): void {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  if (theme === 'dark') {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) {
    meta.setAttribute('content', theme === 'dark' ? '#141210' : '#F7F3EA')
  }
}

export const MIN_FONT_SCALE = 85
export const MAX_FONT_SCALE = 135
export const FONT_SCALE_STEP = 5
export const DEFAULT_FONT_SCALE = 100

export function clampFontScale(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return DEFAULT_FONT_SCALE
  }
  const rounded = Math.round(value / FONT_SCALE_STEP) * FONT_SCALE_STEP
  return Math.min(MAX_FONT_SCALE, Math.max(MIN_FONT_SCALE, rounded))
}

export function applyFontScaleToDocument(fontScale: number): void {
  if (typeof document === 'undefined') return
  const clamped = clampFontScale(fontScale)
  const root = document.documentElement
  root.style.setProperty('--font-scale', String(clamped / 100))
  root.dataset.fontScale = String(clamped)
}

export interface DisplaySettings {
  showIllustration: boolean
  showRomaji: boolean
  fontScale: number
}

export const DEFAULT_DISPLAY_SETTINGS: DisplaySettings = {
  showIllustration: true,
  showRomaji: true,
  fontScale: DEFAULT_FONT_SCALE,
}

export function loadDisplaySettings(): DisplaySettings {
  try {
    const raw = localStorage.getItem(DISPLAY_SETTINGS_KEY)
    if (!raw) return DEFAULT_DISPLAY_SETTINGS
    const parsed = JSON.parse(raw) as Partial<DisplaySettings>
    return {
      showIllustration:
        typeof parsed.showIllustration === 'boolean' ? parsed.showIllustration : true,
      showRomaji: typeof parsed.showRomaji === 'boolean' ? parsed.showRomaji : true,
      fontScale: clampFontScale(parsed.fontScale),
    }
  } catch {
    return DEFAULT_DISPLAY_SETTINGS
  }
}

export function saveDisplaySettings(settings: DisplaySettings): void {
  try {
    localStorage.setItem(DISPLAY_SETTINGS_KEY, JSON.stringify(settings))
  } catch {
    // Ignore storage quota errors
  }
}

function scopedKey(base: string, userId?: string | null): string {
  return userId ? `${base}_${userId}` : base
}

export function loadProgress(userId?: string | null): LearningProgress {
  try {
    const key = scopedKey(PROGRESS_KEY, userId)
    const raw = localStorage.getItem(key) ?? (userId ? localStorage.getItem(PROGRESS_KEY) : null)
    if (!raw) return { mastered: {}, bookmarked: {} }
    const parsed = JSON.parse(raw) as LearningProgress
    return {
      mastered: parsed.mastered ?? {},
      bookmarked: parsed.bookmarked ?? {},
      lastStudied: parsed.lastStudied,
    }
  } catch {
    return { mastered: {}, bookmarked: {} }
  }
}

export function saveProgress(progress: LearningProgress, userId?: string | null): void {
  try {
    localStorage.setItem(scopedKey(PROGRESS_KEY, userId), JSON.stringify(progress))
  } catch {
    // Ignore storage quota errors
  }
}

export function loadCustomTopics(userId?: string | null): Topic[] {
  try {
    const key = scopedKey(CUSTOM_TOPICS_KEY, userId)
    const raw =
      localStorage.getItem(key) ?? (userId ? localStorage.getItem(CUSTOM_TOPICS_KEY) : null)
    if (!raw) return []
    const parsed = JSON.parse(raw) as Topic[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveCustomTopics(topics: Topic[], userId?: string | null): void {
  try {
    localStorage.setItem(scopedKey(CUSTOM_TOPICS_KEY, userId), JSON.stringify(topics))
  } catch {
    // Ignore storage quota errors
  }
}

export function loadKanjiProgress(userId?: string | null): KanjiProgress {
  try {
    const key = scopedKey(KANJI_PROGRESS_KEY, userId)
    const raw =
      localStorage.getItem(key) ?? (userId ? localStorage.getItem(KANJI_PROGRESS_KEY) : null)
    if (!raw) return { mastered: {}, bookmarked: {} }
    const parsed = JSON.parse(raw) as KanjiProgress
    return {
      mastered: parsed.mastered ?? {},
      bookmarked: parsed.bookmarked ?? {},
    }
  } catch {
    return { mastered: {}, bookmarked: {} }
  }
}

export function saveKanjiProgress(progress: KanjiProgress, userId?: string | null): void {
  try {
    localStorage.setItem(scopedKey(KANJI_PROGRESS_KEY, userId), JSON.stringify(progress))
  } catch {
    // Ignore storage quota errors
  }
}

export function loadCustomKanjiDecks(userId?: string | null): KanjiDeck[] {
  try {
    const key = scopedKey(CUSTOM_KANJI_DECKS_KEY, userId)
    const raw =
      localStorage.getItem(key) ?? (userId ? localStorage.getItem(CUSTOM_KANJI_DECKS_KEY) : null)
    if (!raw) return []
    const parsed = JSON.parse(raw) as KanjiDeck[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveCustomKanjiDecks(decks: KanjiDeck[], userId?: string | null): void {
  try {
    localStorage.setItem(scopedKey(CUSTOM_KANJI_DECKS_KEY, userId), JSON.stringify(decks))
  } catch {
    // Ignore storage quota errors
  }
}
