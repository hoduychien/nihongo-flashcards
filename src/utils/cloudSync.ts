import { supabase } from '../lib/supabase'
import type { KanjiDeck, KanjiProgress } from '../types/kanji'
import type { LearningProgress, Topic } from '../types/vocab'

export interface CloudLearningPayload {
  vocab_progress: LearningProgress
  kanji_progress: KanjiProgress
  custom_topics: Topic[]
  custom_kanji_decks: KanjiDeck[]
}

export async function fetchCloudLearningData(
  userId: string,
): Promise<CloudLearningPayload | null> {
  if (!supabase) return null
  const { data, error } = await supabase
    .from('user_learning_data')
    .select('vocab_progress, kanji_progress, custom_topics, custom_kanji_decks')
    .eq('user_id', userId)
    .maybeSingle()

  if (error || !data) return null

  return {
    vocab_progress: (data.vocab_progress as LearningProgress) ?? {
      mastered: {},
      bookmarked: {},
    },
    kanji_progress: (data.kanji_progress as KanjiProgress) ?? {
      mastered: {},
      bookmarked: {},
    },
    custom_topics: Array.isArray(data.custom_topics) ? (data.custom_topics as Topic[]) : [],
    custom_kanji_decks: Array.isArray(data.custom_kanji_decks)
      ? (data.custom_kanji_decks as KanjiDeck[])
      : [],
  }
}

export async function saveCloudLearningData(
  userId: string,
  payload: CloudLearningPayload,
): Promise<boolean> {
  if (!supabase) return false
  const { error } = await supabase.from('user_learning_data').upsert(
    {
      user_id: userId,
      vocab_progress: payload.vocab_progress,
      kanji_progress: payload.kanji_progress,
      custom_topics: payload.custom_topics,
      custom_kanji_decks: payload.custom_kanji_decks,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id' },
  )
  return !error
}
