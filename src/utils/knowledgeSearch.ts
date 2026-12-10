import type { KanjiDeck, KanjiItem } from '../types/kanji'
import type { GrammarExtraTable, GrammarPoint, Lesson, Topic, VocabItem } from '../types/vocab'
import { getVocabReadings } from './romaji'

export interface VocabHit {
  item: VocabItem
  topicId: string
  topicTitle: string
  lessonId: string
  lessonTitle: string
  score: number
}

export interface GrammarHit {
  point: GrammarPoint
  topicId: string
  topicTitle: string
  lessonId: string
  lessonTitle: string
  score: number
}

export interface TableHit {
  table: GrammarExtraTable
  matchedRows: [string, string][]
  topicId: string
  topicTitle: string
  lessonId: string
  lessonTitle: string
  score: number
}

export interface KanjiHit {
  item: KanjiItem
  deckId: string
  deckTitle: string
  topicId?: string
  score: number
}

export interface KnowledgeAnswer {
  summary: string
  vocabHits: VocabHit[]
  grammarHits: GrammarHit[]
  tableHits: TableHit[]
  kanjiHits: KanjiHit[]
  suggestions?: string[]
}

/** Strips Vietnamese diacritics and lowercases for forgiving Vietnamese search */
function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

const VI_STOP_WORDS = new Set([
  'la', 'gi', 'nhu', 'the', 'nao', 'trong', 'tieng', 'nhat', 'co', 'nghia',
  'cho', 'toi', 'hoi', 've', 'cua', 'va', 'hay', 'voi', 'khi', 'duoc',
  'khong', 'sao', 'de', 'cach', 'dung', 'phan', 'biet', 'ngu', 'phap',
  'tu', 'vung', 'chu', 'kanji', 'bai', 'o', 'dau', 'ban', 'giup', 'tim',
  'xem', 'giai', 'thich', 'vi', 'du', 'tai', 'mot', 'cac', 'nhung', 'nay',
])

function extractKeywords(query: string): {
  rawLower: string
  norm: string
  tokens: string[]
  jpTokens: string[]
  lessonNum: number | null
} {
  const rawLower = query.trim().toLowerCase()
  const norm = normalizeText(query)

  // Extract Japanese character runs (Hiragana, Katakana, Kanji)
  const jpTokens =
    query.match(/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]+/g)?.filter(Boolean) ?? []

  // Detect explicit lesson number mention like "bài 12", "bai 5"
  const lessonMatch = norm.match(/\bbai\s*(\d{1,2})\b/)
  const lessonNum = lessonMatch ? Number(lessonMatch[1]) : null

  const allTokens = norm.split(' ').filter((t) => t.length > 0)
  const meaningful = allTokens.filter((t) => !VI_STOP_WORDS.has(t) && t.length >= 2)
  const tokens = meaningful.length > 0 ? meaningful : allTokens

  return { rawLower, norm, tokens, jpTokens, lessonNum }
}

function scoreField(haystackRaw: string, queryNorm: string, tokens: string[], jpTokens: string[]): number {
  if (!haystackRaw) return 0
  const hayNorm = normalizeText(haystackRaw)
  let score = 0

  if (queryNorm.length >= 2 && hayNorm === queryNorm) score += 40
  else if (queryNorm.length >= 3 && hayNorm.includes(queryNorm)) score += 22

  for (const jp of jpTokens) {
    if (haystackRaw === jp) score += 45
    else if (haystackRaw.includes(jp)) score += 18
  }

  let matchedTokens = 0
  for (const t of tokens) {
    if (hayNorm.includes(t)) {
      matchedTokens += 1
      score += t.length >= 3 ? 8 : 5
    }
  }
  if (tokens.length > 1 && matchedTokens === tokens.length) {
    score += 14
  }

  return score
}

export function answerKnowledgeQuery(
  query: string,
  topics: Topic[],
  kanjiDecks: KanjiDeck[],
): KnowledgeAnswer {
  const trimmed = query.trim()
  if (!trimmed) {
    return {
      summary: 'Bạn hãy nhập từ vựng, chữ Kanji, mẫu ngữ pháp hoặc câu hỏi tiếng Nhật muốn tra cứu nhé!',
      vocabHits: [],
      grammarHits: [],
      tableHits: [],
      kanjiHits: [],
    }
  }

  const { norm, tokens, jpTokens, lessonNum } = extractKeywords(trimmed)

  const wantsGrammar = /\b(ngu phap|phan biet|tro tu|cach dung|cach chia|mau cau|khi nao|khong dung)\b/.test(norm)
  const wantsKanji = /\b(kanji|han viet|onyomi|kunyomi|bo thu|chu han)\b/.test(norm)
  const wantsVocab = /\b(tu vung|tieng nhat la gi|nghia la gi|doc la gi|doc sao)\b/.test(norm)

  // Topic hint filter if user mentions a specific topic name
  const mentionsMarugoto = norm.includes('marugoto')
  const mentionsMinna = norm.includes('minna')
  const mentionsCounter = /\b(so dem|luong tu|dem )\b/.test(norm)
  const mentionsJn5v = norm.includes('jn5v')

  const topicBonus = (t: Topic): number => {
    const tid = t.id.toLowerCase()
    if (mentionsMarugoto && tid.includes('marugoto')) return 18
    if (mentionsMinna && tid.includes('minna')) return 18
    if (mentionsCounter && tid.includes('so-dem')) return 18
    if (mentionsJn5v && tid.includes('jn5v')) return 18
    return 0
  }

  // Strip topic/lesson filler tokens so content matching stays sharp
  const contentTokens = tokens.filter(
    (t) =>
      !['marugoto', 'minna', 'jn5v', 'hcm26', '08'].includes(t) &&
      !(lessonNum !== null && t === String(lessonNum)),
  )
  const effectiveTokens = contentTokens.length > 0 ? contentTokens : tokens
  const effectiveQueryNorm = contentTokens.join(' ') || norm

  const vocabHits: VocabHit[] = []
  const grammarHits: GrammarHit[] = []
  const tableHits: TableHit[] = []
  const kanjiHits: KanjiHit[] = []

  for (const topic of topics) {
    const tBonus = topicBonus(topic)

    // Search standalone topic-level grammar sections (e.g., JN5V_HCM26_08 Marugoto compendium)
    for (const sec of topic.grammarSections ?? []) {
      const sMatch = lessonNum !== null && sec.order === lessonNum
      const fallbackLessonId = topic.lessons[0]?.id ?? sec.id

      if (sMatch && (wantsGrammar || contentTokens.length === 0)) {
        for (const g of sec.grammar) {
          grammarHits.push({
            point: g,
            topicId: topic.id,
            topicTitle: topic.title,
            lessonId: fallbackLessonId,
            lessonTitle: `Ngữ pháp • ${sec.title}`,
            score: 35 + tBonus,
          })
        }
        for (const tbl of sec.grammarExtras ?? []) {
          tableHits.push({
            table: tbl,
            matchedRows: tbl.rows.slice(0, 4),
            topicId: topic.id,
            topicTitle: topic.title,
            lessonId: fallbackLessonId,
            lessonTitle: `Ngữ pháp • ${sec.title}`,
            score: 30 + tBonus,
          })
        }
      }

      for (const g of sec.grammar) {
        const s =
          scoreField(g.pattern, effectiveQueryNorm, effectiveTokens, jpTokens) * 1.4 +
          scoreField(g.meaning, effectiveQueryNorm, effectiveTokens, jpTokens) * 1.2 +
          scoreField(g.explanation ?? '', effectiveQueryNorm, effectiveTokens, jpTokens) * 0.8 +
          scoreField(g.note ?? '', effectiveQueryNorm, effectiveTokens, jpTokens) * 1.1 +
          (sMatch ? 20 : 0) +
          tBonus +
          (wantsGrammar ? 8 : 0)
        if (s >= 14) {
          grammarHits.push({
            point: g,
            topicId: topic.id,
            topicTitle: topic.title,
            lessonId: fallbackLessonId,
            lessonTitle: `Ngữ pháp • ${sec.title}`,
            score: s,
          })
        }
      }

      for (const tbl of sec.grammarExtras ?? []) {
        const titleScore = scoreField(tbl.title, effectiveQueryNorm, effectiveTokens, jpTokens)
        const matchedRows = tbl.rows.filter(
          ([c1, c2]) =>
            scoreField(`${c1} ${c2}`, effectiveQueryNorm, effectiveTokens, jpTokens) >= 8,
        )
        const total =
          titleScore * 1.2 +
          matchedRows.length * 10 +
          (sMatch ? 18 : 0) +
          tBonus +
          (wantsGrammar ? 6 : 0)
        if (total >= 16 && (titleScore >= 8 || matchedRows.length > 0)) {
          tableHits.push({
            table: tbl,
            matchedRows: matchedRows.length > 0 ? matchedRows.slice(0, 5) : tbl.rows.slice(0, 4),
            topicId: topic.id,
            topicTitle: topic.title,
            lessonId: fallbackLessonId,
            lessonTitle: `Ngữ pháp • ${sec.title}`,
            score: total,
          })
        }
      }
    }

    for (const lesson of topic.lessons) {
      const lMatch = lessonNum !== null && lesson.lessonNumber === lessonNum

      // If user explicitly asked "ngữ pháp bài 12 marugoto" (lesson-level overview)
      if (lMatch && (wantsGrammar || contentTokens.length === 0)) {
        for (const g of lesson.grammar) {
          grammarHits.push({
            point: g,
            topicId: topic.id,
            topicTitle: topic.title,
            lessonId: lesson.id,
            lessonTitle: lesson.title,
            score: 35 + tBonus,
          })
        }
        for (const tbl of lesson.grammarExtras ?? []) {
          tableHits.push({
            table: tbl,
            matchedRows: tbl.rows.slice(0, 4),
            topicId: topic.id,
            topicTitle: topic.title,
            lessonId: lesson.id,
            lessonTitle: lesson.title,
            score: 30 + tBonus,
          })
        }
      }

      // Search Grammar Points
      for (const g of lesson.grammar) {
        const s =
          scoreField(g.pattern, effectiveQueryNorm, effectiveTokens, jpTokens) * 1.4 +
          scoreField(g.meaning, effectiveQueryNorm, effectiveTokens, jpTokens) * 1.2 +
          scoreField(g.explanation ?? '', effectiveQueryNorm, effectiveTokens, jpTokens) * 0.8 +
          scoreField(g.note ?? '', effectiveQueryNorm, effectiveTokens, jpTokens) * 1.1 +
          (lMatch ? 20 : 0) +
          tBonus +
          (wantsGrammar ? 8 : 0)
        if (s >= 14) {
          grammarHits.push({
            point: g,
            topicId: topic.id,
            topicTitle: topic.title,
            lessonId: lesson.id,
            lessonTitle: lesson.title,
            score: s,
          })
        }
      }

      // Search Grammar Extra Tables (comparison tables, Katakana surnames, counters, etc.)
      for (const tbl of lesson.grammarExtras ?? []) {
        const titleScore = scoreField(tbl.title, effectiveQueryNorm, effectiveTokens, jpTokens)
        const matchedRows = tbl.rows.filter(
          ([c1, c2]) =>
            scoreField(`${c1} ${c2}`, effectiveQueryNorm, effectiveTokens, jpTokens) >= 8,
        )
        const total =
          titleScore * 1.2 +
          matchedRows.length * 10 +
          (lMatch ? 18 : 0) +
          tBonus +
          (wantsGrammar ? 6 : 0)
        if (total >= 16 && (titleScore >= 8 || matchedRows.length > 0)) {
          tableHits.push({
            table: tbl,
            matchedRows: matchedRows.length > 0 ? matchedRows.slice(0, 5) : tbl.rows.slice(0, 4),
            topicId: topic.id,
            topicTitle: topic.title,
            lessonId: lesson.id,
            lessonTitle: lesson.title,
            score: total,
          })
        }
      }

      // Search Vocabulary (skip Kana studio duplicate entries unless explicitly searching Kana)
      if (!topic.isKanaStudio) {
        for (const v of lesson.vocab) {
          const { cleanHiragana, romaji } = getVocabReadings(v.kanji, v.hiragana)
          const s =
            scoreField(v.kanji, effectiveQueryNorm, effectiveTokens, jpTokens) * 1.5 +
            scoreField(cleanHiragana, effectiveQueryNorm, effectiveTokens, jpTokens) * 1.4 +
            scoreField(romaji, effectiveQueryNorm, effectiveTokens, jpTokens) * 1.3 +
            scoreField(v.meaning, effectiveQueryNorm, effectiveTokens, jpTokens) * 1.4 +
            (lMatch ? 12 : 0) +
            tBonus +
            (wantsVocab ? 6 : 0)
          if (s >= 14) {
            vocabHits.push({
              item: v,
              topicId: topic.id,
              topicTitle: topic.title,
              lessonId: lesson.id,
              lessonTitle: lesson.title,
              score: s,
            })
          }
        }
      }
    }
  }

  // Search Kanji Decks
  for (const deck of kanjiDecks) {
    for (const k of deck.items) {
      const s =
        scoreField(k.kanji, effectiveQueryNorm, effectiveTokens, jpTokens) * 2 +
        scoreField(k.hanViet, effectiveQueryNorm, effectiveTokens, jpTokens) * 1.5 +
        scoreField(k.meaning, effectiveQueryNorm, effectiveTokens, jpTokens) * 1.3 +
        scoreField(`${k.onyomi} ${k.kunyomi}`, effectiveQueryNorm, effectiveTokens, jpTokens) * 1.1 +
        scoreField(k.mnemonic, effectiveQueryNorm, effectiveTokens, jpTokens) * 0.5 +
        (wantsKanji ? 10 : 0)
      if (s >= 14) {
        kanjiHits.push({
          item: k,
          deckId: deck.id,
          deckTitle: deck.title,
          topicId: deck.topicId,
          score: s,
        })
      }
    }
  }

  // Deduplicate & sort top hits
  const dedupGrammar = Array.from(
    new Map(
      grammarHits
        .sort((a, b) => b.score - a.score)
        .map((h) => [`${h.lessonId}:${h.point.pattern}`, h]),
    ).values(),
  ).slice(0, 3)

  const dedupTables = Array.from(
    new Map(
      tableHits
        .sort((a, b) => b.score - a.score)
        .map((h) => [`${h.lessonId}:${h.table.title}`, h]),
    ).values(),
  ).slice(0, 2)

  const dedupVocab = Array.from(
    new Map(
      vocabHits
        .sort((a, b) => b.score - a.score)
        .map((h) => [`${h.item.kanji}:${h.item.meaning}`, h]),
    ).values(),
  ).slice(0, 5)

  const dedupKanji = Array.from(
    new Map(
      kanjiHits
        .sort((a, b) => b.score - a.score)
        .map((h) => [h.item.kanji, h]),
    ).values(),
  ).slice(0, 4)

  const totalFound =
    dedupGrammar.length + dedupTables.length + dedupVocab.length + dedupKanji.length

  if (totalFound === 0) {
    return {
      summary: `Mình chưa tìm thấy mục nào khớp với "${trimmed}" trong dữ liệu hiện tại của app. Bạn thử gõ từ khóa ngắn hơn (ví dụ: tên từ vựng, chữ Kanji, trợ từ に/で, hoặc "ngữ pháp bài 12") nhé!`,
      vocabHits: [],
      grammarHits: [],
      tableHits: [],
      kanjiHits: [],
      suggestions: [
        'Phân biệt に và で',
        'Ngữ pháp bài 12 Marugoto',
        'Đếm người trong tiếng Nhật',
        'Họ Nguyễn Katakana',
      ],
    }
  }

  const parts: string[] = []
  if (dedupGrammar.length > 0) parts.push(`${dedupGrammar.length} mẫu ngữ pháp`)
  if (dedupTables.length > 0) parts.push(`${dedupTables.length} bảng tổng hợp`)
  if (dedupVocab.length > 0) parts.push(`${dedupVocab.length} từ vựng`)
  if (dedupKanji.length > 0) parts.push(`${dedupKanji.length} chữ Kanji`)

  return {
    summary: `Mình tìm thấy ${parts.join(', ')} liên quan đến "${trimmed}":`,
    vocabHits: dedupVocab,
    grammarHits: dedupGrammar,
    tableHits: dedupTables,
    kanjiHits: dedupKanji,
  }
}

export function getLessonJumpLabel(lesson: Lesson, topic: Topic): string {
  return `${topic.title} • ${lesson.title}`
}
