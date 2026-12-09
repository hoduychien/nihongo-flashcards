import type { Lesson, Topic } from '../types/vocab'

export interface GrammarExercise {
  id: string
  topicId: string
  lessonNumber?: number
  lessonTitle?: string
  /** Vietnamese meaning prompt for the learner to assemble in Japanese */
  vietnamese: string
  /** Ordered Japanese chunks (tiles) forming the canonical sentence */
  chunks: string[]
  /** Full canonical Japanese sentence (with punctuation) */
  japanese: string
  /** Full Hiragana reading for audio / Furigana / Romaji */
  reading: string
  /** Grammar pattern label tested by this sentence */
  grammarPoint: string
  /** Optional short Vietnamese explanation shown after answering */
  explanation?: string
  /** Optional alternative valid Japanese sentence strings (spaces ignored) */
  altAnswers?: string[]
  /** True if hand-crafted; false if derived from lesson examples */
  curated?: boolean
}

const END_PUNCT_RE = /[。？！?!．.]+$/g

export function normalizeSentenceForCompare(text: string): string {
  return text
    .replace(/[\s　、,。？！?!．.「」『』()（）・]/g, '')
    .trim()
}

export function checkAssembledSentence(
  assembledChunks: string[],
  exercise: GrammarExercise,
): boolean {
  const userJoined = normalizeSentenceForCompare(assembledChunks.join(''))
  if (!userJoined) return false

  const targetCanonical = normalizeSentenceForCompare(exercise.chunks.join(''))
  if (userJoined === targetCanonical) return true

  const targetJa = normalizeSentenceForCompare(exercise.japanese)
  if (userJoined === targetJa) return true

  if (exercise.altAnswers) {
    for (const alt of exercise.altAnswers) {
      if (userJoined === normalizeSentenceForCompare(alt)) return true
    }
  }
  return false
}

// Standalone words that must NEVER have their trailing character split off as a particle
const NO_PARTICLE_SPLIT = new Set([
  'これ', 'それ', 'あれ', 'どれ', 'ここ', 'そこ', 'あそこ', 'どこ',
  'この', 'その', 'あの', 'どの', 'こちら', 'そちら', 'あちら', 'どちら',
  'いつ', 'だれ', 'なに', 'なん', 'どう', 'なぜ', 'いくら', 'いくつ',
  'また', 'まだ', 'もう', 'すぐ', 'よく', 'とても', 'あまり', 'ぜんぜん',
  'いつも', 'ときどき', 'たいてい', 'たぶん', 'きっと', 'ぜひ', 'もっと',
  'とても', 'すこし', 'ちょっと', 'たくさん', 'おおぜい', 'みんな', 'みなさん',
  'きのう', 'きょう', 'あした', 'あさって', 'おととい', 'まいにち', 'まいあさ',
  'まいばん', 'こんしゅう', 'せんしゅう', 'らいしゅう', 'ことし', 'きょねん', 'らいねん',
  'こんにちは', 'こんばんは', 'おはよう', 'おはようございます', 'ありがとう',
  'ありがとうございます', 'すみません', 'さようなら', 'はい', 'いいえ',
  'そして', 'それから', 'でも', 'しかし', 'だから', 'では', 'じゃ', 'じゃあ',
  'もし', 'ちょうど', 'いろいろ', 'たいへん', 'だいじょうぶ',
  'はは', 'ちち', 'あに', 'あね', 'おとうと', 'いもうと', 'かぞく',
  'にほん', 'べとなむ', 'ベトナム', 'アメリカ', 'イギリス', 'ちゅうごく',
  'からい', 'あまい', 'にがい', 'すっぱい', 'おいしい', 'たのしい', 'うれしい',
  'さびしい', 'あたらしい', 'ふるい', 'たかい', 'やすい', 'おおきい', 'ちいさい',
  'あつい', 'さむい', 'つめたい', 'あたたかい', 'すずしい', 'いそがしい', 'むずかしい',
  'やさしい', 'おもしろい', 'つまらない', 'きれい', 'しずか', 'にぎやか', 'ゆうめい',
  'げんき', 'ひま', 'べんり', 'ふべん', 'すき', 'きらい', 'じょうず', 'へた',
  'たいせつ', 'しんせつ', 'いっしょに', 'ほんとうに', 'じょうずに', 'べんりに',
  'きれいに', 'しずかに', 'ひじょうに', 'すぐに', 'まえに', 'あとに', 'たまに',
])

const PREDICATE_ENDINGS = [
  'ます', 'ません', 'ました', 'ませんでした', 'ましょう',
  'です', 'でした', 'ですか', 'ですよ', 'ですね', 'でしょう',
  'ください', 'くださいませんか', 'ませんか', 'ましょうか',
  'あります', 'ありません', 'ありました', 'います', 'いません', 'いました',
  'ない', 'なかった', 'たい', 'たくない', 'て', 'で', 'た', 'だ', 'から',
]

const COMPOUND_PARTICLES = ['から', 'まで', 'より', 'には', 'では', 'とは', 'へは', 'にも', 'でも', 'とも', 'ので', 'のに', 'けど']
const SINGLE_PARTICLES = ['は', 'が', 'を', 'に', 'で', 'へ', 'と', 'も', 'の', 'や']

function splitBunsetsuToken(token: string): string[] {
  const clean = token.replace(/^[、,「『]+|[、,」』]+$/g, '').trim()
  if (!clean) return []
  if (NO_PARTICLE_SPLIT.has(clean)) return [clean]

  // Don't split predicate chunks (ending in ます, です, ください, etc.)
  if (
    clean.endsWith('ます') ||
    clean.endsWith('ません') ||
    clean.endsWith('ました') ||
    clean.endsWith('ませんでした') ||
    clean.endsWith('ましょう') ||
    clean.endsWith('です') ||
    clean.endsWith('でした') ||
    clean.endsWith('ですか') ||
    clean.endsWith('ですよ') ||
    clean.endsWith('ですね') ||
    clean.endsWith('ください') ||
    clean.endsWith('ませんか') ||
    clean.endsWith('ましょうか') ||
    clean.endsWith('たいです') ||
    clean.endsWith('あります') ||
    clean.endsWith('います') ||
    clean.endsWith('ありません') ||
    clean.endsWith('いません')
  ) {
    // Only split off a clear trailing question/clause marker if token is huge? Better keep predicate intact!
    return [clean]
  }

  // Try 2-char compound particles at end of bunsetsu (only if stem >= 2 chars)
  for (const p of COMPOUND_PARTICLES) {
    if (clean.endsWith(p) && clean.length - p.length >= 2) {
      const stem = clean.slice(0, -p.length)
      if (!PREDICATE_ENDINGS.includes(stem)) {
        return [stem, p]
      }
    }
  }

  // Try 1-char particle at end of bunsetsu (only if stem >= 2 chars)
  for (const p of SINGLE_PARTICLES) {
    if (clean.endsWith(p) && clean.length - 1 >= 2) {
      const stem = clean.slice(0, -1)
      // Avoid splitting common adverbs/nouns ending in に/の/と/は/も/で/へ
      if (NO_PARTICLE_SPLIT.has(stem) || stem.length >= 2) {
        // Don't split verbs in て/で form or words like きのう/ほんとう
        if (p === 'で' && (stem.endsWith('ん') || stem.endsWith('い'))) {
          return [clean]
        }
        return [stem, p]
      }
    }
  }

  return [clean]
}

/**
 * Splits a spaced Japanese reading sentence (like "きょうしつに つくえと いすが あります。")
 * into natural clickable chunks (4 to 8 tiles). Returns null if unsuitable.
 */
export function splitReadingIntoChunks(reading: string): string[] | null {
  if (!reading) return null
  // Skip multi-sentence or dialogue examples (arrows, multiple periods/questions)
  if (reading.includes('→') || reading.includes('／') || reading.includes('/')) return null

  const trimmed = reading.trim().replace(END_PUNCT_RE, '')
  if (!trimmed || trimmed.includes('。') || trimmed.includes('？')) return null

  // Must have at least 2 spaces so bunsetsu boundaries are explicit
  const rawParts = trimmed
    .replace(/、/g, ' ')
    .split(/\s+/)
    .map((s) => s.trim())
    .filter(Boolean)

  if (rawParts.length < 2) return null

  const chunks: string[] = []
  for (let i = 0; i < rawParts.length; i++) {
    const part = rawParts[i]
    // Keep final predicate intact
    if (i === rawParts.length - 1) {
      chunks.push(part)
    } else {
      chunks.push(...splitBunsetsuToken(part))
    }
  }

  // Ideal sentence builder length: 4 to 8 tiles
  if (chunks.length < 4 || chunks.length > 8) return null
  // Avoid weird 1-char non-particle fragments
  if (chunks.some((c) => c.length === 0)) return null

  return chunks
}

/**
 * Extracts clean auto-derived sentence-building exercises from a lesson's
 * grammar examples & vocab examples, deduplicated against curated sentences.
 */
export function deriveExercisesFromLesson(
  topicId: string,
  lesson: Lesson,
  existingNormalized: Set<string>,
): GrammarExercise[] {
  const derived: GrammarExercise[] = []

  const tryAdd = (
    id: string,
    japanese: string,
    reading: string,
    vietnamese: string,
    grammarPoint: string,
    explanation?: string,
  ) => {
    if (!japanese || !reading || !vietnamese) return
    if (vietnamese.length < 6 || japanese.length < 6) return
    // Skip items that are just bare words (no sentence punctuation)
    if (!/[。？！?!]/.test(japanese)) return

    const normJa = normalizeSentenceForCompare(japanese)
    const normRd = normalizeSentenceForCompare(reading)
    if (existingNormalized.has(normJa) || existingNormalized.has(normRd)) return

    const chunks = splitReadingIntoChunks(reading)
    if (!chunks) return

    existingNormalized.add(normJa)
    existingNormalized.add(normRd)

    derived.push({
      id,
      topicId,
      lessonNumber: lesson.lessonNumber,
      lessonTitle: lesson.title,
      vietnamese: vietnamese.trim(),
      chunks,
      japanese: japanese.trim(),
      reading: reading.trim(),
      grammarPoint: grammarPoint || lesson.title,
      explanation,
      curated: false,
    })
  }

  // 1. From lesson.grammar[].examples
  for (let gi = 0; gi < (lesson.grammar ?? []).length; gi++) {
    const g = lesson.grammar[gi]
    for (let ei = 0; ei < (g.examples ?? []).length; ei++) {
      const ex = g.examples![ei]
      tryAdd(
        `auto-g-${topicId}-${lesson.lessonNumber}-${gi}-${ei}`,
        ex.japanese,
        ex.reading,
        ex.vietnamese,
        g.pattern,
        g.meaning,
      )
    }
  }

  // 2. From lesson.vocab[].example
  for (let vi = 0; vi < (lesson.vocab ?? []).length; vi++) {
    const v = lesson.vocab[vi]
    if (!v.example) continue
    tryAdd(
      `auto-v-${topicId}-${lesson.lessonNumber}-${vi}`,
      v.example.japanese,
      v.example.reading,
      v.example.vietnamese,
      v.example.grammarPoint || lesson.title,
    )
  }

  return derived
}

/**
 * Builds the complete combined pool of grammar sentence-building exercises
 * for a topic (or a single lesson within a topic), prioritizing curated exercises first.
 */
export function buildGrammarExercisePool(
  topics: Topic[],
  curatedBank: GrammarExercise[],
  filterTopicId?: string | null,
  filterLessonNumber?: number | null,
): GrammarExercise[] {
  const result: GrammarExercise[] = []
  const seen = new Set<string>()

  const activeTopicIds = new Set(topics.map((t) => t.id))
  const lessonTitleMap = new Map<string, string>()
  for (const t of topics) {
    for (const l of t.lessons) {
      lessonTitleMap.set(`${t.id}:${l.lessonNumber}`, l.title)
    }
  }

  // 1. Add all matching curated exercises first (highest quality, exact Kanji+particle tiles)
  for (const ex of curatedBank) {
    if (!activeTopicIds.has(ex.topicId)) continue
    if (filterTopicId && ex.topicId !== filterTopicId) continue
    if (filterLessonNumber != null && ex.lessonNumber !== filterLessonNumber) continue

    const normJa = normalizeSentenceForCompare(ex.japanese)
    const normRd = normalizeSentenceForCompare(ex.reading)
    seen.add(normJa)
    seen.add(normRd)

    result.push({
      ...ex,
      lessonTitle:
        ex.lessonTitle ??
        (ex.lessonNumber != null
          ? lessonTitleMap.get(`${ex.topicId}:${ex.lessonNumber}`) ?? `Bài ${ex.lessonNumber}`
          : undefined),
      curated: true,
    })
  }

  // 2. Add auto-derived exercises from lesson grammar & vocab examples
  for (const topic of topics) {
    if (filterTopicId && topic.id !== filterTopicId) continue
    if (topic.isKanaStudio) continue

    for (const lesson of topic.lessons) {
      if (filterLessonNumber != null && lesson.lessonNumber !== filterLessonNumber) continue
      const derived = deriveExercisesFromLesson(topic.id, lesson, seen)
      result.push(...derived)
    }
  }

  return result
}
