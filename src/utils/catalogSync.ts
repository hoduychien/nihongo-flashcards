import { supabase } from '../lib/supabase'
import type { KanjiDeck, KanjiItem } from '../types/kanji'
import type {
  GrammarExtraTable,
  GrammarPoint,
  KaiwaDialogue,
  Lesson,
  Topic,
  VocabItem,
} from '../types/vocab'

interface TopicRow {
  id: string
  sort_order: number
  title: string
  subtitle: string
  level: string
  description: string
  sticker: string
  accent_color: string
  hide_kanji: boolean
  is_kana_studio: boolean
  is_active?: boolean
}

interface LessonRow {
  id: string
  topic_id: string
  lesson_number: number
  sort_order: number
  title: string
  subtitle: string | null
  grammar: GrammarPoint[] | null
  grammar_extras: GrammarExtraTable[] | null
  kaiwa: KaiwaDialogue | null
  vocab: VocabItem[] | null
}

interface KanjiDeckRow {
  id: string
  topic_id: string | null
  sort_order: number
  title: string
  level: string
  description: string
  accent_color: string
  items: KanjiItem[] | null
}

export interface CloudCatalog {
  topics: Topic[]
  kanjiDecks: KanjiDeck[]
}

/**
 * Fetches the public learning catalog (topics, lessons, kanji_decks) from Supabase PostgreSQL.
 * Returns null if Supabase is unavailable or tables are empty so the app falls back to bundled data.
 */
export async function fetchCloudCatalog(): Promise<CloudCatalog | null> {
  if (!supabase) return null

  try {
    const [topicsRes, lessonsRes, kanjiRes] = await Promise.all([
      supabase
        .from('topics')
        .select(
          'id, sort_order, title, subtitle, level, description, sticker, accent_color, hide_kanji, is_kana_studio, is_active',
        )
        .eq('is_active', true)
        .order('sort_order', { ascending: true }),
      supabase
        .from('lessons')
        .select(
          'id, topic_id, lesson_number, sort_order, title, subtitle, grammar, grammar_extras, kaiwa, vocab',
        )
        .order('sort_order', { ascending: true })
        .order('lesson_number', { ascending: true }),
      supabase
        .from('kanji_decks')
        .select('id, topic_id, sort_order, title, level, description, accent_color, items')
        .order('sort_order', { ascending: true }),
    ])

    if (topicsRes.error || lessonsRes.error || kanjiRes.error) {
      return null
    }

    const topicRows = (topicsRes.data ?? []) as TopicRow[]
    const lessonRows = (lessonsRes.data ?? []) as LessonRow[]
    const kanjiRows = (kanjiRes.data ?? []) as KanjiDeckRow[]

    if (topicRows.length === 0) return null

    const lessonsByTopic = new Map<string, Lesson[]>()
    for (const row of lessonRows) {
      const list = lessonsByTopic.get(row.topic_id) ?? []
      list.push({
        id: row.id,
        lessonNumber: row.lesson_number,
        title: row.title,
        subtitle: row.subtitle ?? undefined,
        grammar: Array.isArray(row.grammar) ? row.grammar : [],
        grammarExtras: Array.isArray(row.grammar_extras) ? row.grammar_extras : undefined,
        kaiwa: row.kaiwa ?? undefined,
        vocab: Array.isArray(row.vocab) ? row.vocab : [],
      })
      lessonsByTopic.set(row.topic_id, list)
    }

    const topics: Topic[] = topicRows.map((row) => ({
      id: row.id,
      title: row.title,
      subtitle: row.subtitle,
      level: row.level,
      description: row.description,
      sticker: row.sticker,
      accentColor: row.accent_color,
      hideKanji: row.hide_kanji || undefined,
      isKanaStudio: row.is_kana_studio || undefined,
      lessons: lessonsByTopic.get(row.id) ?? [],
    }))

    const kanjiDecks: KanjiDeck[] = kanjiRows.map((row) => ({
      id: row.id,
      topicId: row.topic_id ?? undefined,
      title: row.title,
      level: row.level,
      description: row.description,
      accentColor: row.accent_color,
      items: Array.isArray(row.items) ? row.items : [],
    }))

    return { topics, kanjiDecks }
  } catch {
    return null
  }
}
