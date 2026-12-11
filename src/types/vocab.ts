export interface VocabExample {
  /** Japanese sentence (with Kanji) */
  japanese: string
  /** Furigana / Hiragana reading of the example sentence */
  reading: string
  /** Vietnamese translation */
  vietnamese: string
  /** Grammar pattern from the lesson applied in this example */
  grammarPoint: string
}

export interface VocabItem {
  id: string
  /** Kanji or primary written form (as in PDF) */
  kanji: string
  /** Hiragana reading */
  hiragana: string
  /** Vietnamese meaning */
  meaning: string
  /**
   * Sticker illustration identifier:
   * - Iconify flat/3D sticker key (e.g. "fluent-emoji-flat:books", "twemoji:flag-japan")
   * - OR any direct image URL (e.g. from Flaticon, Freepik, local /stickers/...)
   */
  sticker: string
  /** Optional part of speech / note tag */
  pos?: string
  /** Concrete example sentence applying the lesson's grammar */
  example: VocabExample
}

export interface GrammarExample {
  japanese: string
  reading: string
  vietnamese: string
}

export interface GrammarPoint {
  pattern: string
  meaning: string
  /** Detailed explanation of usage & structure (Minna no Nihongo style) */
  explanation?: string
  /** Important grammar note / exception */
  note?: string
  /** Concrete example sentences applying this exact grammar pattern */
  examples?: GrammarExample[]
}

export interface GrammarExtraTable {
  title: string
  headers: [string, string]
  rows: [string, string][]
}

export interface KaiwaLine {
  speaker: string
  japanese: string
  reading: string
  vietnamese: string
}

export interface KaiwaDialogue {
  title: string
  titleVi: string
  context: string
  lines: KaiwaLine[]
}

export interface Lesson {
  id: string
  lessonNumber: number
  title: string
  subtitle?: string
  grammar: GrammarPoint[]
  grammarExtras?: GrammarExtraTable[]
  kaiwa?: KaiwaDialogue
  vocab: VocabItem[]
}

export interface TopicGrammarSection {
  id: string
  order: number
  title: string
  subtitle?: string
  grammar: GrammarPoint[]
  grammarExtras?: GrammarExtraTable[]
}

export interface Topic {
  id: string
  title: string
  subtitle: string
  level: string
  /** Optional canonical JLPT level bucket for grouping (auto-inferred from `level` if omitted) */
  jlptLevel?: 'N5' | 'N4' | 'N3' | 'N2' | 'N1' | 'OTHER'
  description: string
  /** Iconify sticker key or direct image URL (e.g. Flaticon) */
  sticker: string
  /** Accent hex color for topic badge/highlights */
  accentColor: string
  /** True for user-created topics stored in localStorage */
  isCustom?: boolean
  /** True for vocab-only topics without a Kanji sub-menu */
  hideKanji?: boolean
  /** True for interactive Hiragana/Katakana alphabet studio (hirakata.io style) */
  isKanaStudio?: boolean
  /** Standalone topic-level grammar compendium (separate from individual vocab lessons) */
  grammarSections?: TopicGrammarSection[]
  lessons: Lesson[]
}

export interface LearningProgress {
  /** Map of vocabId -> true if mastered */
  mastered: Record<string, boolean>
  /** Map of vocabId -> true if bookmarked for review */
  bookmarked: Record<string, boolean>
  /** Last studied lesson metadata */
  lastStudied?: {
    topicId: string
    lessonId: string
    timestamp: number
  }
}
