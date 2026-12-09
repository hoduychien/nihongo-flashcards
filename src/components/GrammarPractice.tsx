import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CornerDownLeft,
  Flame,
  GraduationCap,
  Lightbulb,
  Puzzle,
  RotateCcw,
  Shuffle,
  Trash2,
  Trophy,
  Undo2,
  Volume2,
  XCircle,
} from 'lucide-react'
import type { Topic } from '../types/vocab'
import { CURATED_GRAMMAR_EXERCISES } from '../data/grammarExercises'
import {
  buildGrammarExercisePool,
  checkAssembledSentence,
  normalizeSentenceForCompare,
  type GrammarExercise,
} from '../utils/sentenceBuilder'
import { kanaToRomaji } from '../utils/romaji'
import { prefetchJapanese, speakJapanese, type JapaneseVoiceId } from '../utils/speech'
import { AppSelect } from './AppSelect'

interface GrammarPracticeProps {
  topics: Topic[]
  /** When provided in 'lesson' mode, locks exercises to this topic */
  initialTopicId?: string | null
  /** When provided in 'lesson' mode, locks exercises to this lesson number */
  initialLessonNumber?: number | null
  /** 'studio' shows full topic/lesson filters; 'lesson' is embedded inside LessonWorkspace */
  mode?: 'studio' | 'lesson'
  showRomaji?: boolean
  voice?: JapaneseVoiceId
  onToggleVoice?: () => void
  onBack?: () => void
}

interface BankTile {
  uid: number
  text: string
}

type SessionLength = 10 | 20 | 30 | 50 | 0 // 0 = all
type SourceFilter = 'all' | 'curated'

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function buildShuffledTiles(chunks: string[]): BankTile[] {
  const base: BankTile[] = chunks.map((text, idx) => ({ uid: idx, text }))
  if (base.length <= 1) return base
  let shuffled = shuffleArray(base)
  // Avoid accidentally presenting tiles already in the exact solution order
  let attempts = 0
  while (
    attempts < 6 &&
    shuffled.every((t, i) => t.text === base[i].text)
  ) {
    shuffled = shuffleArray(base)
    attempts += 1
  }
  return shuffled
}

export function GrammarPractice({
  topics,
  initialTopicId = null,
  initialLessonNumber = null,
  mode = 'studio',
  showRomaji = true,
  voice,
  onToggleVoice,
  onBack,
}: GrammarPracticeProps) {
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    initialTopicId ?? 'all',
  )
  const [selectedLessonNum, setSelectedLessonNum] = useState<string>(
    initialLessonNumber != null ? String(initialLessonNumber) : 'all',
  )
  const [sessionLength, setSessionLength] = useState<SessionLength>(
    mode === 'lesson' ? 10 : 20,
  )
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('all')
  const [seed, setSeed] = useState(0)

  // Sync if embedded lesson or route topic changes
  useEffect(() => {
    setSelectedTopicId(initialTopicId ?? 'all')
    setSelectedLessonNum(initialLessonNumber != null ? String(initialLessonNumber) : 'all')
    setSeed((s) => s + 1)
    setIndex(0)
    setScore(0)
    setStreak(0)
    setBestStreak(0)
    setMissedList([])
    setRetryPool(null)
    setStatus(null)
    setUsedHintCount(0)
  }, [initialTopicId, initialLessonNumber])

  const [retryPool, setRetryPool] = useState<GrammarExercise[] | null>(null)
  const [index, setIndex] = useState(0)
  const [placedUids, setPlacedUids] = useState<number[]>([])
  const [status, setStatus] = useState<'correct' | 'wrong' | null>(null)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(0)
  const [missedList, setMissedList] = useState<GrammarExercise[]>([])
  const [usedHintCount, setUsedHintCount] = useState(0)

  const topicMap = useMemo(() => {
    const map = new Map<string, Topic>()
    for (const t of topics) map.set(t.id, t)
    return map
  }, [topics])

  const activeTopicObj =
    selectedTopicId !== 'all' ? topicMap.get(selectedTopicId) ?? null : null

  // Full exercise pool matching current filters
  const fullPool = useMemo(() => {
    const topicFilter = selectedTopicId === 'all' ? null : selectedTopicId
    const lessonFilter =
      selectedLessonNum === 'all' ? null : Number(selectedLessonNum)
    const raw = buildGrammarExercisePool(
      topics,
      CURATED_GRAMMAR_EXERCISES,
      topicFilter,
      lessonFilter,
    )
    if (sourceFilter === 'curated') {
      return raw.filter((ex) => ex.curated)
    }
    return raw
  }, [topics, selectedTopicId, selectedLessonNum, sourceFilter])

  // Total across all topics (for studio badge)
  const grandTotalCount = useMemo(
    () => buildGrammarExercisePool(topics, CURATED_GRAMMAR_EXERCISES).length,
    [topics],
  )

  // Session questions (shuffled, prioritizing a healthy mix of curated + derived)
  const questions = useMemo(() => {
    void seed
    if (retryPool && retryPool.length > 0) return retryPool
    if (fullPool.length === 0) return []

    const curated = shuffleArray(fullPool.filter((q) => q.curated))
    const derived = shuffleArray(fullPool.filter((q) => !q.curated))

    let ordered: GrammarExercise[]
    if (sessionLength === 0 || fullPool.length <= sessionLength) {
      ordered = shuffleArray([...curated, ...derived])
    } else {
      // Take ~60% curated (when available) + ~40% derived so every round feels rich & varied
      const curatedQuota = Math.min(curated.length, Math.ceil(sessionLength * 0.6))
      const derivedQuota = Math.min(derived.length, sessionLength - curatedQuota)
      const picked = [
        ...curated.slice(0, curatedQuota),
        ...derived.slice(0, derivedQuota),
      ]
      if (picked.length < sessionLength) {
        const remaining = [
          ...curated.slice(curatedQuota),
          ...derived.slice(derivedQuota),
        ]
        picked.push(...remaining.slice(0, sessionLength - picked.length))
      }
      ordered = shuffleArray(picked)
    }
    return ordered
  }, [fullPool, sessionLength, seed, retryPool])

  const currentQuestion = questions[index] ?? null

  // Shuffled bank tiles for current question
  const bankTiles = useMemo(() => {
    if (!currentQuestion) return []
    return buildShuffledTiles(currentQuestion.chunks)
  }, [currentQuestion, seed])

  // Reset placed tiles whenever question changes
  useEffect(() => {
    setPlacedUids([])
    setStatus(null)
    setUsedHintCount(0)
  }, [index, seed, retryPool])

  // Prefetch audio for current & next sentence
  useEffect(() => {
    const cur = questions[index]
    const nxt = questions[index + 1]
    if (!cur) return
    prefetchJapanese([cur.reading || cur.japanese, nxt?.reading || nxt?.japanese])
  }, [questions, index])

  const placedTiles = useMemo(() => {
    const byUid = new Map(bankTiles.map((t) => [t.uid, t]))
    return placedUids.map((uid) => byUid.get(uid)).filter((t): t is BankTile => Boolean(t))
  }, [bankTiles, placedUids])

  const placedUidSet = useMemo(() => new Set(placedUids), [placedUids])

  const restartRound = (customRetry?: GrammarExercise[] | null) => {
    setRetryPool(customRetry ?? null)
    setSeed((s) => s + 1)
    setIndex(0)
    setPlacedUids([])
    setStatus(null)
    setScore(0)
    setStreak(0)
    setBestStreak(0)
    setMissedList([])
    setUsedHintCount(0)
  }

  const handleTopicChange = (nextTopicId: string) => {
    setSelectedTopicId(nextTopicId)
    setSelectedLessonNum('all')
    restartRound(null)
  }

  const handleLessonChange = (nextLesson: string) => {
    setSelectedLessonNum(nextLesson)
    restartRound(null)
  }

  const handlePlaceTile = (uid: number) => {
    if (status !== null || placedUidSet.has(uid)) return
    setPlacedUids((prev) => [...prev, uid])
  }

  const handleRemoveTile = (uid: number) => {
    if (status !== null) return
    setPlacedUids((prev) => prev.filter((id) => id !== uid))
  }

  const handleUndo = () => {
    if (status !== null || placedUids.length === 0) return
    setPlacedUids((prev) => prev.slice(0, -1))
  }

  const handleClear = () => {
    if (status !== null) return
    setPlacedUids([])
  }

  const handleHintNextTile = () => {
    if (status !== null || !currentQuestion) return

    const expected = currentQuestion.chunks
    // Find first index where user's placed tile diverges from canonical expected order
    let matchLen = 0
    while (
      matchLen < placedTiles.length &&
      matchLen < expected.length &&
      normalizeSentenceForCompare(placedTiles[matchLen].text) ===
        normalizeSentenceForCompare(expected[matchLen])
    ) {
      matchLen += 1
    }

    // Keep only the valid prefix, then append the next expected tile from unused bank tiles
    const validPrefixUids = placedUids.slice(0, matchLen)
    const usedSet = new Set(validPrefixUids)
    const neededText = expected[matchLen]
    if (!neededText) return

    const candidateTile = bankTiles.find(
      (t) =>
        !usedSet.has(t.uid) &&
        normalizeSentenceForCompare(t.text) === normalizeSentenceForCompare(neededText),
    )

    if (candidateTile) {
      setPlacedUids([...validPrefixUids, candidateTile.uid])
      setUsedHintCount((c) => c + 1)
    }
  }

  const handleCheck = () => {
    if (status !== null || !currentQuestion || placedTiles.length === 0) return
    const assembled = placedTiles.map((t) => t.text)
    const ok = checkAssembledSentence(assembled, currentQuestion)
    setStatus(ok ? 'correct' : 'wrong')
    if (ok) {
      setScore((s) => s + 1)
      setStreak((st) => {
        const next = st + 1
        setBestStreak((b) => Math.max(b, next))
        return next
      })
      speakJapanese(currentQuestion.reading || currentQuestion.japanese)
    } else {
      setStreak(0)
      setMissedList((prev) =>
        prev.some((m) => m.id === currentQuestion.id) ? prev : [...prev, currentQuestion],
      )
    }
  }

  const handleRevealAnswer = () => {
    if (status !== null || !currentQuestion) return
    setStatus('wrong')
    setStreak(0)
    setMissedList((prev) =>
      prev.some((m) => m.id === currentQuestion.id) ? prev : [...prev, currentQuestion],
    )
    speakJapanese(currentQuestion.reading || currentQuestion.japanese)
  }

  const handleNext = () => {
    setIndex((i) => i + 1)
  }

  // Keyboard shortcuts: Backspace = undo tile; Enter = check or next
  useEffect(() => {
    if (!currentQuestion) return
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return
      }
      if (e.key === 'Backspace' && status === null && placedUids.length > 0) {
        e.preventDefault()
        setPlacedUids((prev) => prev.slice(0, -1))
      } else if (e.key === 'Enter') {
        if (status !== null) {
          e.preventDefault()
          setIndex((i) => i + 1)
        } else if (placedUids.length === bankTiles.length && bankTiles.length > 0) {
          e.preventDefault()
          handleCheck()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  const isStudio = mode === 'studio'
  const progressPct =
    questions.length > 0
      ? Math.round((Math.min(index, questions.length) / questions.length) * 100)
      : 0

  return (
    <div className={isStudio ? 'max-w-5xl mx-auto px-4 sm:px-6 py-7' : 'max-w-3xl mx-auto'}>
      {/* Studio Top Navigation & Filter Card */}
      {isStudio && (
        <>
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#64748B] hover:text-[#1E293B] mb-5 transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Quay lại
            </button>
          )}

          <div className="rounded-3xl bg-white border border-[#E7E2D8] p-6 shadow-[0_6px_24px_rgba(30,41,59,0.04)] mb-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-13 h-13 rounded-2xl bg-[#FEF2F2] border border-[#FECACA] flex items-center justify-center shrink-0">
                  <Puzzle className="w-6 h-6 text-[#D94F3D]" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#2B3A67] text-white">
                      Bài tập Ngữ pháp
                    </span>
                    <span className="text-xs font-semibold text-[#64748B]">
                      {grandTotalCount.toLocaleString('vi-VN')} câu ghép câu trên toàn bộ {topics.length} chủ đề
                    </span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-[#1E293B]">
                    Luyện Ghép Câu Tiếng Nhật
                  </h1>
                  <p className="text-sm text-[#475569] mt-0.5">
                    Sắp xếp thẻ từ theo đúng trật tự ngữ pháp và trợ từ tiếng Nhật (N5 / A1).
                  </p>
                </div>
              </div>

              {onToggleVoice && voice && (
                <button
                  type="button"
                  onClick={onToggleVoice}
                  className="self-start md:self-center inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border bg-[#FFF7ED] border-[#FED7AA] text-[#9A3412] hover:bg-[#FFEDD5] transition cursor-pointer shrink-0"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{voice === 'nanami' ? 'Nanami (Nữ)' : 'Keita (Nam)'}</span>
                </button>
              )}
            </div>

            {/* Filter Bar */}
            <div className="mt-5 pt-5 border-t border-[#F1EDE6] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-1.5">
                  Chủ đề
                </label>
                <AppSelect
                  ariaLabel="Chọn chủ đề ngữ pháp"
                  value={selectedTopicId}
                  onChange={handleTopicChange}
                  options={[
                    {
                      value: 'all',
                      label: 'Tất cả chủ đề',
                      badge: `${grandTotalCount} câu`,
                    },
                    ...topics.map((t) => {
                      const cnt = buildGrammarExercisePool(
                        topics,
                        CURATED_GRAMMAR_EXERCISES,
                        t.id,
                      ).length
                      return {
                        value: t.id,
                        label: t.title,
                        badge: `${cnt} câu`,
                      }
                    }),
                  ]}
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-1.5">
                  Bài học
                </label>
                <AppSelect
                  ariaLabel="Chọn bài học"
                  value={selectedLessonNum}
                  onChange={handleLessonChange}
                  isSearchable={Boolean(activeTopicObj && activeTopicObj.lessons.length > 6)}
                  options={[
                    {
                      value: 'all',
                      label: activeTopicObj
                        ? `Tất cả bài (${activeTopicObj.lessons.length})`
                        : 'Tất cả các bài',
                    },
                    ...(activeTopicObj
                      ? activeTopicObj.lessons.map((l) => ({
                          value: String(l.lessonNumber),
                          label: l.subtitle ? `${l.title} — ${l.subtitle}` : l.title,
                        }))
                      : []),
                  ]}
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-1.5">
                  Số câu mỗi lượt
                </label>
                <AppSelect
                  ariaLabel="Số câu mỗi lượt"
                  value={String(sessionLength)}
                  onChange={(v) => {
                    setSessionLength(Number(v) as SessionLength)
                    restartRound(null)
                  }}
                  options={[
                    { value: '10', label: '10 câu (Nhanh)' },
                    { value: '20', label: '20 câu (Tiêu chuẩn)' },
                    { value: '30', label: '30 câu (Chuyên sâu)' },
                    { value: '50', label: '50 câu (Tổng ôn)' },
                    { value: '0', label: `Tất cả (${fullPool.length} câu)` },
                  ]}
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-1.5">
                  Nguồn câu hỏi
                </label>
                <div className="flex items-center gap-1 bg-[#FAF8F5] p-1 rounded-xl border border-[#E2DCD0] h-[40px]">
                  <button
                    type="button"
                    onClick={() => {
                      setSourceFilter('all')
                      restartRound(null)
                    }}
                    className={`flex-1 h-full rounded-lg text-xs font-semibold transition cursor-pointer ${
                      sourceFilter === 'all'
                        ? 'bg-[#2B3A67] text-white'
                        : 'text-[#64748B] hover:text-[#1E293B]'
                    }`}
                  >
                    Tất cả ({fullPool.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSourceFilter('curated')
                      restartRound(null)
                    }}
                    className={`flex-1 h-full rounded-lg text-xs font-semibold transition cursor-pointer ${
                      sourceFilter === 'curated'
                        ? 'bg-[#2B3A67] text-white'
                        : 'text-[#64748B] hover:text-[#1E293B]'
                    }`}
                  >
                    Chọn lọc
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Embedded Lesson Mode Header Bar */}
      {!isStudio && (
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#64748B]">
            <Puzzle className="w-4 h-4 text-[#D94F3D]" />
            <span>
              Kho bài này có <strong className="text-[#1E293B]">{fullPool.length}</strong> câu ghép câu
            </span>
          </div>

          <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-[#E2DCD0]">
            {([10, 20, 0] as SessionLength[]).map((len) => (
              <button
                key={len}
                type="button"
                onClick={() => {
                  setSessionLength(len)
                  restartRound(null)
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  sessionLength === len
                    ? 'bg-[#2B3A67] text-white'
                    : 'text-[#64748B] hover:text-[#1E293B]'
                }`}
              >
                {len === 0 ? `Tất cả (${fullPool.length})` : `${len} câu`}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {questions.length === 0 ? (
        <div className="rounded-3xl bg-white border border-[#E7E2D8] p-12 text-center space-y-3">
          <p className="text-sm text-[#64748B]">
            Chưa có câu ghép câu phù hợp với bộ lọc hiện tại.
          </p>
          {sourceFilter === 'curated' && (
            <button
              type="button"
              onClick={() => setSourceFilter('all')}
              className="px-4 py-2 rounded-xl bg-[#2B3A67] text-white text-xs font-semibold cursor-pointer"
            >
              Chuyển sang Tất cả câu hỏi
            </button>
          )}
        </div>
      ) : index >= questions.length ? (
        /* Completion Summary Card */
        <div className="max-w-xl mx-auto rounded-3xl bg-white border border-[#E7E2D8] p-8 sm:p-10 text-center shadow-sm">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#FEF3C7] flex items-center justify-center mb-4">
            <Trophy className="w-8 h-8 text-[#D97706]" />
          </div>
          <h2 className="text-2xl font-bold text-[#1E293B] mb-2">
            {retryPool ? 'Hoàn thành ôn tập câu sai!' : 'Hoàn thành lượt ghép câu!'}
          </h2>
          <p className="text-sm text-[#64748B] mb-6">
            Bạn ghép đúng{' '}
            <strong className="text-[#065F46]">
              {score}/{questions.length}
            </strong>{' '}
            câu ({Math.round((score / questions.length) * 100)}%)
            {bestStreak >= 2 ? ` • Chuỗi đúng dài nhất: ${bestStreak}` : ''}.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {missedList.length > 0 && (
              <button
                type="button"
                onClick={() => restartRound(missedList)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D94F3D] hover:bg-[#C24130] text-white text-sm font-semibold transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Ôn lại {missedList.length} câu làm sai
              </button>
            )}
            <button
              type="button"
              onClick={() => restartRound(null)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2B3A67] hover:bg-[#1E293B] text-white text-sm font-semibold transition cursor-pointer"
            >
              <Shuffle className="w-4 h-4" />
              Làm lượt mới (xáo trộn)
            </button>
          </div>
        </div>
      ) : (
        /* Active Question Card */
        currentQuestion && (
          <div>
            {/* Progress & Streak Bar */}
            <div className="flex items-center justify-between gap-4 mb-3">
              <div className="flex items-center gap-3 text-sm font-semibold text-[#475569]">
                <span>
                  Câu <strong className="text-[#1E293B]">{index + 1}</strong>/{questions.length}
                </span>
                {retryPool && (
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#FEF2F2] text-[#D94F3D] border border-[#FECACA]">
                    Ôn câu sai
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-[#D97706]">
                  <Flame className="w-4 h-4" />
                  Chuỗi: {streak}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[#059669]">
                  Đúng: {score}
                </span>
                <button
                  type="button"
                  onClick={() => restartRound(null)}
                  title="Xáo trộn lượt mới"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-[#64748B] hover:text-[#1E293B] hover:bg-white border border-transparent hover:border-[#E2DCD0] transition cursor-pointer"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  Đổi bộ câu
                </button>
              </div>
            </div>

            <div className="h-2 rounded-full bg-[#EFECE6] overflow-hidden mb-5">
              <div
                className="h-full rounded-full bg-[#D94F3D] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {/* Main Sentence Builder Card */}
            <div className="rounded-3xl bg-white border border-[#E7E2D8] p-5 sm:p-6 shadow-sm">
              {/* Metadata Badges */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  {topicMap.get(currentQuestion.topicId) && (
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#EEF2FF] text-[#3730A3] border border-[#C7D2FE]">
                      {topicMap.get(currentQuestion.topicId)!.title}
                    </span>
                  )}
                  {currentQuestion.lessonTitle && (
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FAF8F5] text-[#475569] border border-[#E7E2D8]">
                      {currentQuestion.lessonTitle}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FAF3E8] text-[#B45309] border border-[#EFE2CE] font-jp">
                    <GraduationCap className="w-3 h-3" />
                    {currentQuestion.grammarPoint}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    speakJapanese(currentQuestion.reading || currentQuestion.japanese)
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF8F5] hover:bg-[#FAF3E8] text-[#2B3A67] text-xs font-semibold border border-[#E7E2D8] transition cursor-pointer"
                  title="Nghe phát âm tiếng Nhật"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  {status === null ? 'Nghe gợi ý' : 'Nghe câu chuẩn'}
                </button>
              </div>

              {/* Vietnamese Prompt */}
              <div className="mb-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] mb-1">
                  Ghép thành câu tiếng Nhật tương ứng
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-[#1E293B] leading-snug">
                  {currentQuestion.vietnamese}
                </h2>
              </div>

              {/* Answer Assembly Tray */}
              <div
                className={`min-h-[68px] rounded-2xl border-2 p-3 sm:p-3.5 mb-4 transition-colors flex flex-wrap items-center gap-2 ${
                  status === 'correct'
                    ? 'bg-[#ECFDF5] border-[#10B981]'
                    : status === 'wrong'
                      ? 'bg-[#FEF2F2] border-[#EF4444]'
                      : placedTiles.length > 0
                        ? 'bg-[#FAF8F5] border-[#2B3A67]/40'
                        : 'bg-[#FAF8F5] border-dashed border-[#DDD6C9]'
                }`}
              >
                {placedTiles.length === 0 ? (
                  <span className="text-sm text-[#94A3B8] select-none px-1">
                    Nhấn vào các thẻ từ bên dưới theo đúng thứ tự ngữ pháp tiếng Nhật...
                  </span>
                ) : (
                  placedTiles.map((tile) => (
                    <button
                      key={tile.uid}
                      type="button"
                      disabled={status !== null}
                      onClick={() => handleRemoveTile(tile.uid)}
                      className={`font-jp px-3 py-1.5 rounded-xl text-sm sm:text-base font-semibold border transition select-none ${
                        status === 'correct'
                          ? 'bg-white border-[#10B981] text-[#065F46]'
                          : status === 'wrong'
                            ? 'bg-white border-[#FCA5A5] text-[#991B1B]'
                            : 'bg-white border-[#CBD5E1] border-b-2 text-[#1E293B] hover:border-[#D94F3D] hover:text-[#D94F3D] cursor-pointer active:translate-y-[1px]'
                      }`}
                    >
                      {tile.text}
                    </button>
                  ))
                )}
              </div>

              {/* Swappable Lower Slot: Word Bank (before checking) OR Compact Feedback + Next (after checking) so card height stays constant */}
              {status === null ? (
                <>
                  {/* Word Tile Bank */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#94A3B8]">
                        Kho thẻ từ ({bankTiles.length - placedUids.length}/{bankTiles.length} còn lại)
                      </span>
                      {placedUids.length > 0 && (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={handleUndo}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#64748B] hover:text-[#1E293B] cursor-pointer"
                          >
                            <Undo2 className="w-3.5 h-3.5" />
                            Hoàn tác
                          </button>
                          <button
                            type="button"
                            onClick={handleClear}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#64748B] hover:text-[#DC2626] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Xóa hết
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {bankTiles.map((tile) => {
                        const isUsed = placedUidSet.has(tile.uid)
                        return (
                          <button
                            key={tile.uid}
                            type="button"
                            disabled={isUsed}
                            onClick={() => handlePlaceTile(tile.uid)}
                            className={`font-jp px-3.5 py-2 rounded-xl text-sm sm:text-base font-semibold border transition select-none ${
                              isUsed
                                ? 'bg-[#F5F2EB] border-dashed border-[#DFD8CA] text-transparent cursor-default'
                                : 'bg-white border-[#DDD6C9] border-b-[3px] text-[#1E293B] hover:border-[#2B3A67] hover:bg-[#FAF8F5] hover:-translate-y-[1px] active:translate-y-0 cursor-pointer shadow-2xs'
                            }`}
                          >
                            {tile.text}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Action Controls (Before Checking) */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3.5 border-t border-[#F1EDE6]">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleHintNextTile}
                        disabled={placedUids.length >= bankTiles.length}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#92400E] bg-[#FFFBEB] hover:bg-[#FEF3C7] border border-[#FDE68A] transition cursor-pointer disabled:opacity-50 disabled:cursor-default"
                      >
                        <Lightbulb className="w-3.5 h-3.5 text-[#D97706]" />
                        Gợi ý 1 từ{usedHintCount > 0 ? ` (${usedHintCount})` : ''}
                      </button>
                      <button
                        type="button"
                        onClick={handleRevealAnswer}
                        className="px-3 py-2 rounded-xl text-xs font-semibold text-[#64748B] hover:text-[#1E293B] hover:bg-[#FAF8F5] transition cursor-pointer"
                      >
                        Xem đáp án
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleCheck}
                      disabled={placedUids.length < bankTiles.length}
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#2B3A67] hover:bg-[#1E293B] disabled:bg-[#CBD5E1] text-white text-sm font-semibold transition cursor-pointer disabled:cursor-not-allowed"
                    >
                      Kiểm tra
                      <CornerDownLeft className="w-3.5 h-3.5 opacity-80" />
                    </button>
                  </div>
                </>
              ) : (
                /* Compact Feedback Panel (Replaces Word Bank in-place — Next button right at top!) */
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div
                      className={`flex items-center gap-2 text-sm font-bold ${
                        status === 'correct' ? 'text-[#059669]' : 'text-[#DC2626]'
                      }`}
                    >
                      {status === 'correct' ? (
                        <>
                          <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0" />
                          <span>Chính xác! Câu ghép rất chuẩn.</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-5 h-5 text-[#EF4444] shrink-0" />
                          <span>Chưa đúng thứ tự — Đáp án chuẩn:</span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#2B3A67] hover:bg-[#1E293B] text-white font-semibold text-sm transition cursor-pointer shadow-xs shrink-0"
                    >
                      <span>
                        {index + 1 < questions.length ? 'Câu tiếp theo (Enter)' : 'Xem kết quả'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Compact Answer & Explanation Box */}
                  <div className="rounded-2xl bg-[#FAF8F5] border border-[#EFECE6] p-3.5 space-y-2">
                    {status === 'wrong' && (
                      <div className="flex flex-wrap items-center gap-1.5 pb-2 border-b border-[#EAE5DC]">
                        {currentQuestion.chunks.map((chunk, cIdx) => (
                          <span
                            key={cIdx}
                            className="font-jp inline-block px-2.5 py-0.5 rounded-lg bg-white border border-[#E2DCD0] text-sm font-bold text-[#1E293B]"
                          >
                            {chunk}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                      <span className="font-jp text-sm sm:text-base font-bold text-[#1E293B]">
                        {currentQuestion.japanese}
                      </span>
                      {currentQuestion.reading &&
                        currentQuestion.reading !== currentQuestion.japanese && (
                          <span className="font-jp text-xs text-[#64748B]">
                            {currentQuestion.reading}
                          </span>
                        )}
                      {showRomaji && currentQuestion.reading && (
                        <span className="text-[11px] italic text-[#94A3B8]">
                          {kanaToRomaji(currentQuestion.reading)}
                        </span>
                      )}
                    </div>

                    {currentQuestion.explanation && (
                      <p className="text-xs text-[#475569] leading-relaxed">
                        <strong className="text-[#2B3A67]">Giải thích:</strong>{' '}
                        {currentQuestion.explanation}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )
      )}
    </div>
  )
}
