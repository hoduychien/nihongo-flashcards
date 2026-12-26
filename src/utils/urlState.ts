import type { AppSection } from '../components/Sidebar'

export type LessonTab = 'vocab' | 'flashcards' | 'match' | 'word-search' | 'grammar' | 'grammar-practice' | 'kaiwa' | 'quiz'

export interface RouteState {
  section: AppSection
  topicId: string | null
  lessonId: string | null
  tab: LessonTab
}

const VALID_TABS: LessonTab[] = ['vocab', 'flashcards', 'match', 'word-search', 'grammar', 'grammar-practice', 'kaiwa', 'quiz']

export function isKnownRoutePath(rawPathname?: string): boolean {
  if (typeof window === 'undefined' && rawPathname === undefined) return true
  const pathname = (rawPathname ?? window.location.pathname).replace(/\/+$/, '') || '/'
  if (pathname === '/' || pathname === '/index.html' || pathname === '/kanji' || pathname === '/grammar-practice') return true
  if (/^\/topic\/[^/]+$/.test(pathname)) return true
  if (/^\/topic\/[^/]+\/kanji$/.test(pathname)) return true
  if (/^\/topic\/[^/]+\/grammar-practice$/.test(pathname)) return true
  if (/^\/topic\/[^/]+\/lesson\/[^/]+$/.test(pathname)) return true
  return false
}

export function parseRouteFromUrl(): RouteState {
  if (typeof window === 'undefined') {
    return { section: 'vocab', topicId: null, lessonId: null, tab: 'vocab' }
  }

  const pathname = window.location.pathname.replace(/\/+$/, '') || '/'
  const params = new URLSearchParams(window.location.search)
  const rawTab = params.get('tab') as LessonTab | null
  const tab: LessonTab = rawTab && VALID_TABS.includes(rawTab) ? rawTab : 'vocab'

  const topicGrammarMatch = pathname.match(/^\/topic\/([^/]+)\/grammar-practice$/)
  if (topicGrammarMatch) {
    return {
      section: 'grammar-practice',
      topicId: decodeURIComponent(topicGrammarMatch[1]),
      lessonId: null,
      tab: 'vocab',
    }
  }

  if (pathname === '/grammar-practice') {
    return {
      section: 'grammar-practice',
      topicId: null,
      lessonId: null,
      tab: 'vocab',
    }
  }

  const topicKanjiMatch = pathname.match(/^\/topic\/([^/]+)\/kanji$/)
  if (topicKanjiMatch) {
    return {
      section: 'kanji',
      topicId: decodeURIComponent(topicKanjiMatch[1]),
      lessonId: null,
      tab: 'vocab',
    }
  }

  if (pathname === '/kanji') {
    return {
      section: 'kanji',
      topicId: 'minna-no-nihongo-n5',
      lessonId: null,
      tab: 'vocab',
    }
  }

  const lessonMatch = pathname.match(/^\/topic\/([^/]+)\/lesson\/([^/]+)$/)
  if (lessonMatch) {
    return {
      section: 'vocab',
      topicId: decodeURIComponent(lessonMatch[1]),
      lessonId: decodeURIComponent(lessonMatch[2]),
      tab,
    }
  }

  const topicMatch = pathname.match(/^\/topic\/([^/]+)$/)
  if (topicMatch) {
    return {
      section: 'vocab',
      topicId: decodeURIComponent(topicMatch[1]),
      lessonId: null,
      tab: 'vocab',
    }
  }

  return { section: 'vocab', topicId: null, lessonId: null, tab: 'vocab' }
}

export function buildUrlFromRoute(state: RouteState): string {
  if (state.section === 'grammar-practice') {
    return state.topicId
      ? `/topic/${encodeURIComponent(state.topicId)}/grammar-practice`
      : '/grammar-practice'
  }
  if (state.section === 'kanji') {
    return state.topicId
      ? `/topic/${encodeURIComponent(state.topicId)}/kanji`
      : '/kanji'
  }
  if (state.topicId && state.lessonId) {
    const base = `/topic/${encodeURIComponent(state.topicId)}/lesson/${encodeURIComponent(state.lessonId)}`
    return state.tab && state.tab !== 'vocab' ? `${base}?tab=${state.tab}` : base
  }
  if (state.topicId) {
    return `/topic/${encodeURIComponent(state.topicId)}`
  }
  return '/'
}

export function syncUrlWithRoute(state: RouteState, replace = false): void {
  if (typeof window === 'undefined') return
  const search = window.location.search
  const hash = window.location.hash
  if (search.includes('code=') || hash.includes('access_token=')) return

  const target = buildUrlFromRoute(state)
  const current = window.location.pathname + window.location.search
  if (current === target) return

  if (replace) {
    window.history.replaceState(null, '', target)
  } else {
    window.history.pushState(null, '', target)
  }
}
