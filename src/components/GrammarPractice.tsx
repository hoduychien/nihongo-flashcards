import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  CornerDownLeft,
  Flame,
  GraduationCap,
  Keyboard,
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
  groupTopicsByJlptLevel,
  resolveJlptLevel,
  type JlptLevelId,
} from '../utils/jlptLevels'
import {
  buildGrammarExercisePool,
  checkAssembledSentence,
  checkTypedSentence,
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
type PracticeInputMode = 'tiles' | 'typing'

const INPUT_MODE_STORAGE_KEY = 'nihongo_studio_grammar_input_mode_v1'

function loadPracticeInputMode(): PracticeInputMode {
  try {
    const saved = localStorage.getItem(INPUT_MODE_STORAGE_KEY)
    return saved === 'typing' ? 'typing' : 'tiles'
  } catch {
    return 'tiles'
  }
}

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
  const [inputMode, setInputMode] = useState<PracticeInputMode>(() => loadPracticeInputMode())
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
    setTypedAnswer('')
    setOverriddenCorrect(false)
    setDidReveal(false)
    setUsedHintCount(0)
  }, [initialTopicId, initialLessonNumber])

  const [retryPool, setRetryPool] = useState<GrammarExercise[] | null>(null)
  const [index, setIndex] = useState(0)
  const [placedUids, setPlacedUids] = useState<number[]>([])
  const [typedAnswer, setTypedAnswer] = useState('')
  const [overriddenCorrect, setOverriddenCorrect] = useState(false)
  const [didReveal, setDidReveal] = useState(false)
  const [status, setStatus] = useState<'correct' | 'wrong' | null>(null)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(0)
  const [missedList, setMissedList] = useState<GrammarExercise[]>([])
  const [usedHintCount, setUsedHintCount] = useState(0)

  const inputRef = useRef<HTMLInputElement>(null)

  const topicMap = useMemo(() => {
    const map = new Map<string, Topic>()
    for (const t of topics) map.set(t.id, t)
    return map
  }, [topics])

  const levelGroups = useMemo(() => groupTopicsByJlptLevel(topics), [topics])

  const isLevelFilter = selectedTopicId.startsWith('level:')
  const selectedLevelId = isLevelFilter
    ? (selectedTopicId.slice('level:'.length) as JlptLevelId)
    : null

  const activeTopicObj =
    selectedTopicId !== 'all' && !isLevelFilter
      ? topicMap.get(selectedTopicId) ?? null
      : null

  // Full exercise pool matching current filters
  const fullPool = useMemo(() => {
    const lessonFilter =
      selectedLessonNum === 'all' ? null : Number(selectedLessonNum)

    let raw: GrammarExercise[]
    if (selectedLevelId) {
      const levelTopicIds = new Set(
        topics
          .filter((t) => !t.isKanaStudio && resolveJlptLevel(t) === selectedLevelId)
          .map((t) => t.id),
      )
      raw = buildGrammarExercisePool(topics, CURATED_GRAMMAR_EXERCISES).filter((ex) =>
        levelTopicIds.has(ex.topicId),
      )
    } else {
      const topicFilter = selectedTopicId === 'all' ? null : selectedTopicId
      raw = buildGrammarExercisePool(
        topics,
        CURATED_GRAMMAR_EXERCISES,
        topicFilter,
        lessonFilter,
      )
    }
    if (sourceFilter === 'curated') {
      return raw.filter((ex) => ex.curated)
    }
    return raw
  }, [topics, selectedTopicId, selectedLevelId, selectedLessonNum, sourceFilter])

  // Total across all topics (for studio badge)
  const grandTotalCount = useMemo(
    () => buildGrammarExercisePool(topics, CURATED_GRAMMAR_EXERCISES).length,
    [topics],
  )

  const topicExerciseCounts = useMemo(() => {
    const counts = new Map<string, number>()
    for (const t of topics) {
      if (t.isKanaStudio) continue
      counts.set(
        t.id,
        buildGrammarExercisePool(topics, CURATED_GRAMMAR_EXERCISES, t.id).length,
      )
    }
    return counts
  }, [topics])

  const topicSelectOptions = useMemo(() => {
    const opts: { value: string; label: string; badge: string }[] = []

    if (levelGroups.length === 1) {
      const only = levelGroups[0]
      opts.push({
        value: 'all',
        label: `Tất cả ${only.meta.title} (${only.topics.length} giáo trình)`,
        badge: `${grandTotalCount} câu`,
      })
      for (const t of only.topics) {
        opts.push({
          value: t.id,
          label: `${only.meta.shortLabel} · ${t.title}`,
          badge: `${topicExerciseCounts.get(t.id) ?? 0} câu`,
        })
      }
      return opts
    }

    opts.push({
      value: 'all',
      label: 'Tất cả cấp độ',
      badge: `${grandTotalCount} câu`,
    })
    for (const group of levelGroups) {
      const levelCount = group.topics.reduce(
        (sum, t) => sum + (topicExerciseCounts.get(t.id) ?? 0),
        0,
      )
      opts.push({
        value: `level:${group.meta.id}`,
        label: `Tất cả ${group.meta.title} (${group.topics.length} giáo trình)`,
        badge: `${levelCount} câu`,
      })
      for (const t of group.topics) {
        opts.push({
          value: t.id,
          label: `${group.meta.shortLabel} · ${t.title}`,
          badge: `${topicExerciseCounts.get(t.id) ?? 0} câu`,
        })
      }
    }
    return opts
  }, [levelGroups, grandTotalCount, topicExerciseCounts])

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

  // Reset placed tiles / typed answer whenever question changes
  useEffect(() => {
    setPlacedUids([])
    setTypedAnswer('')
    setOverriddenCorrect(false)
    setDidReveal(false)
    setStatus(null)
    setUsedHintCount(0)
  }, [index, seed, retryPool])

  // Auto-focus typing input when ready for next answer
  useEffect(() => {
    if (inputMode === 'typing' && status === null && currentQuestion) {
      inputRef.current?.focus()
    }
  }, [inputMode, status, currentQuestion])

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
    setTypedAnswer('')
    setOverriddenCorrect(false)
    setDidReveal(false)
    setStatus(null)
    setScore(0)
    setStreak(0)
    setBestStreak(0)
    setMissedList([])
    setUsedHintCount(0)
  }

  const handleChangeInputMode = (nextMode: PracticeInputMode) => {
    if (nextMode === inputMode) return
    setInputMode(nextMode)
    try {
      localStorage.setItem(INPUT_MODE_STORAGE_KEY, nextMode)
    } catch {
      // Ignore storage quota errors
    }
    if (status === null) {
      setPlacedUids([])
      setTypedAnswer('')
      setUsedHintCount(0)
    }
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

  const handleHint = () => {
    if (status !== null || !currentQuestion) return

    if (inputMode === 'typing') {
      if (usedHintCount < currentQuestion.chunks.length) {
        setUsedHintCount((c) => c + 1)
      }
      inputRef.current?.focus()
      return
    }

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
    if (status !== null || !currentQuestion) return

    let ok = false
    if (inputMode === 'typing') {
      if (!typedAnswer.trim()) return
      ok = checkTypedSentence(typedAnswer, currentQuestion).isCorrect
    } else {
      if (placedTiles.length === 0) return
      const assembled = placedTiles.map((t) => t.text)
      ok = checkAssembledSentence(assembled, currentQuestion)
    }

    setDidReveal(false)
    setOverriddenCorrect(false)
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

  const handleOverrideCorrect = () => {
    if (status !== 'wrong' || !currentQuestion || didReveal) return
    setStatus('correct')
    setOverriddenCorrect(true)
    setScore((s) => s + 1)
    setStreak((st) => {
      const next = st + 1
      setBestStreak((b) => Math.max(b, next))
      return next
    })
    setMissedList((prev) => prev.filter((m) => m.id !== currentQuestion.id))
    speakJapanese(currentQuestion.reading || currentQuestion.japanese)
  }

  const handleRevealAnswer = () => {
    if (status !== null || !currentQuestion) return
    setDidReveal(true)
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

  // Keyboard shortcuts: Backspace = undo tile (tile mode); Enter = check or next
  useEffect(() => {
    if (!currentQuestion) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing || e.keyCode === 229) return
      const target = e.target as HTMLElement | null
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return
      }
      if (
        inputMode === 'tiles' &&
        e.key === 'Backspace' &&
        status === null &&
        placedUids.length > 0
      ) {
        e.preventDefault()
        setPlacedUids((prev) => prev.slice(0, -1))
      } else if (e.key === 'Enter') {
        if (status !== null) {
          e.preventDefault()
          setIndex((i) => i + 1)
        } else if (
          inputMode === 'tiles' &&
          placedUids.length === bankTiles.length &&
          bankTiles.length > 0
        ) {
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
    <div className={isStudio ? 'max-w-5xl mx-auto px-4 sm:px-6 py-4 sm:py-5' : 'max-w-3xl mx-auto'}>
      {/* Studio Top Navigation & Filter Card (Compact for single-viewport practice) */}
      {isStudio && (
        <>
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#5B554C] hover:text-[#1F1C18] mb-3 transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Quay lại
            </button>
          )}

          <div className="relative overflow-hidden rounded-2xl bg-[#FFFDF9] bg-seigaiha border border-[#DDD4C3] shadow-[0_4px_18px_rgba(31,28,24,0.035)] mb-4">
            <div className="h-[3px] w-full bg-gradient-to-r from-[#C83E2B] via-[#C83E2B]/65 to-[#1F3A5F]" />
            <div className="p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FDF1EE] border border-[#F2C9C0] flex items-center justify-center shrink-0">
                    <Puzzle className="w-5 h-5 text-[#C83E2B]" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h1 className="font-display text-lg sm:text-xl font-bold text-[#1F1C18]">
                        Luyện Ghép Câu Ngữ Pháp
                      </h1>
                      <span className="font-mincho text-xs text-[#8A8275] hidden sm:inline">
                        並べ替え問題
                      </span>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#EFE9DC] text-[#5B554C]">
                        {grandTotalCount.toLocaleString('vi-VN')} câu
                      </span>
                    </div>
                  </div>
                </div>

                {onToggleVoice && voice && (
                  <button
                    type="button"
                    onClick={onToggleVoice}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold border bg-[#FBF4E4] border-[#E9D5A3] text-[#8E5D12] hover:bg-[#F5E8C8] transition cursor-pointer shrink-0"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{voice === 'nanami' ? 'Nanami (Nữ)' : 'Keita (Nam)'}</span>
                  </button>
                )}
              </div>

              {/* Compact Responsive Filter Bar */}
              <div className="@container mt-3.5 pt-3.5 border-t border-[#EAE2D3]">
                <div className="grid grid-cols-1 @[480px]:grid-cols-2 @[880px]:grid-cols-4 gap-3 items-end">
                  <div className="min-w-0">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5B554C] mb-1.5">
                      Cấp độ / Giáo trình
                    </label>
                    <AppSelect
                      ariaLabel="Chọn cấp độ hoặc giáo trình ngữ pháp"
                      value={selectedTopicId}
                      onChange={handleTopicChange}
                      options={topicSelectOptions}
                    />
                  </div>

                  <div className="min-w-0">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5B554C] mb-1.5">
                      Bài học
                    </label>
                    <AppSelect
                      ariaLabel="Chọn bài học"
                      value={selectedLessonNum}
                      onChange={handleLessonChange}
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

                  <div className="min-w-0">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5B554C] mb-1.5">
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

                  <div className="min-w-0">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5B554C] mb-1.5">
                      Nguồn câu hỏi
                    </label>
                    <div className="flex items-center gap-1 bg-[#F7F3EA] p-1 rounded-[6px] border border-[#DDD4C3] h-[38px]">
                      <button
                        type="button"
                        onClick={() => {
                          setSourceFilter('all')
                          restartRound(null)
                        }}
                        className={`flex-1 min-w-0 h-full px-2 rounded-[4px] text-xs font-semibold whitespace-nowrap truncate transition cursor-pointer ${
                          sourceFilter === 'all'
                            ? 'bg-[#1F3A5F] text-white'
                            : 'text-[#5B554C] hover:text-[#1F1C18]'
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
                        className={`flex-1 min-w-0 h-full px-2 rounded-[4px] text-xs font-semibold whitespace-nowrap truncate transition cursor-pointer ${
                          sourceFilter === 'curated'
                            ? 'bg-[#1F3A5F] text-white'
                            : 'text-[#5B554C] hover:text-[#1F1C18]'
                        }`}
                      >
                        Chọn lọc
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Embedded Lesson Mode Header Bar */}
      {!isStudio && (
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#5B554C]">
            <Puzzle className="w-4 h-4 text-[#C83E2B]" />
            <span>
              Kho bài này có <strong className="text-[#1F1C18]">{fullPool.length}</strong> câu ghép câu
            </span>
          </div>

          <div className="flex items-center gap-1.5 bg-[#FFFDF9] p-1 rounded-xl border border-[#DDD4C3]">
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
                    ? 'bg-[#1F3A5F] text-white'
                    : 'text-[#5B554C] hover:text-[#1F1C18]'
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
        <div className="rounded-3xl bg-[#FFFDF9] border border-[#DDD4C3] p-12 text-center space-y-3">
          <p className="text-sm text-[#5B554C]">
            Chưa có câu ghép câu phù hợp với bộ lọc hiện tại.
          </p>
          {sourceFilter === 'curated' && (
            <button
              type="button"
              onClick={() => setSourceFilter('all')}
              className="px-4 py-2 rounded-xl bg-[#1F3A5F] text-white text-xs font-semibold cursor-pointer"
            >
              Chuyển sang Tất cả câu hỏi
            </button>
          )}
        </div>
      ) : index >= questions.length ? (
        /* Completion Summary Card */
        <div className="max-w-xl mx-auto rounded-3xl bg-[#FFFDF9] border border-[#DDD4C3] p-8 sm:p-10 text-center shadow-sm">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#FBF4E4] flex items-center justify-center mb-4">
            <Trophy className="w-8 h-8 text-[#B87A1E]" />
          </div>
          <h2 className="text-2xl font-bold text-[#1F1C18] mb-2">
            {retryPool ? 'Hoàn thành ôn tập câu sai!' : 'Hoàn thành lượt ghép câu!'}
          </h2>
          <p className="text-sm text-[#5B554C] mb-6">
            Bạn ghép đúng{' '}
            <strong className="text-[#2F5238]">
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
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C83E2B] hover:bg-[#A83020] text-white text-sm font-semibold transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Ôn lại {missedList.length} câu làm sai
              </button>
            )}
            <button
              type="button"
              onClick={() => restartRound(null)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1F3A5F] hover:bg-[#1F1C18] text-white text-sm font-semibold transition cursor-pointer"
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
            {/* Progress, Mode Switcher & Streak Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
              <div className="flex items-center gap-3 text-sm font-semibold text-[#5B554C]">
                <span>
                  Câu <strong className="text-[#1F1C18]">{index + 1}</strong>/{questions.length}
                </span>
                {retryPool && (
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#FDF1EE] text-[#C83E2B] border border-[#F2C9C0]">
                    Ôn câu sai
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-[#B87A1E]">
                  <Flame className="w-4 h-4" />
                  Chuỗi: {streak}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Compact Input Mode Toggle: Chọn thẻ | Gõ tay */}
                <div className="inline-flex items-center p-0.5 rounded-lg bg-[#F7F3EA] border border-[#DDD4C3]">
                  <button
                    type="button"
                    onClick={() => handleChangeInputMode('tiles')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold transition cursor-pointer ${
                      inputMode === 'tiles'
                        ? 'bg-[#1F1C18] text-[#FFFDF9]'
                        : 'text-[#5B554C] hover:text-[#1F1C18]'
                    }`}
                  >
                    <Puzzle className="w-3.5 h-3.5" />
                    Chọn thẻ
                  </button>
                  <button
                    type="button"
                    onClick={() => handleChangeInputMode('typing')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold transition cursor-pointer ${
                      inputMode === 'typing'
                        ? 'bg-[#1F1C18] text-[#FFFDF9]'
                        : 'text-[#5B554C] hover:text-[#1F1C18]'
                    }`}
                  >
                    <Keyboard className="w-3.5 h-3.5" />
                    Gõ tay
                  </button>
                </div>

                <span className="text-xs font-semibold text-[#3F6A4A]">
                  Đúng: {score}
                </span>
                <button
                  type="button"
                  onClick={() => restartRound(null)}
                  title="Xáo trộn lượt mới"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-[#5B554C] hover:text-[#1F1C18] hover:bg-[#FFFDF9] border border-transparent hover:border-[#DDD4C3] transition cursor-pointer"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  Đổi bộ câu
                </button>
              </div>
            </div>

            <div className="h-2 rounded-full bg-[#EAE2D3] overflow-hidden mb-5">
              <div
                className="h-full rounded-full bg-[#C83E2B] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {/* Main Sentence Builder Card */}
            <div className="rounded-3xl bg-[#FFFDF9] border border-[#DDD4C3] p-5 sm:p-6 shadow-sm">
              {/* Metadata Badges */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  {topicMap.get(currentQuestion.topicId) && (
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#EDF2F8] text-[#1F3A5F] border border-[#C8D6E8]">
                      {topicMap.get(currentQuestion.topicId)!.title}
                    </span>
                  )}
                  {currentQuestion.lessonTitle && (
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F7F3EA] text-[#5B554C] border border-[#DDD4C3]">
                      {currentQuestion.lessonTitle}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FBF4E4] text-[#8E5D12] border border-[#E9D5A3] font-jp">
                    <GraduationCap className="w-3 h-3" />
                    {currentQuestion.grammarPoint}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    speakJapanese(currentQuestion.reading || currentQuestion.japanese)
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F3EA] hover:bg-[#FBF4E4] text-[#1F3A5F] text-xs font-semibold border border-[#DDD4C3] transition cursor-pointer"
                  title="Nghe phát âm tiếng Nhật"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  {status === null ? 'Nghe gợi ý' : 'Nghe câu chuẩn'}
                </button>
              </div>

              {/* Vietnamese Prompt */}
              <div className="mb-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#8A8275] mb-1">
                  {inputMode === 'typing'
                    ? 'Gõ câu tiếng Nhật tương ứng'
                    : 'Ghép thành câu tiếng Nhật tương ứng'}
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-[#1F1C18] leading-snug">
                  {currentQuestion.vietnamese}
                </h2>
              </div>

              {/* Answer Input Area: Tile Tray OR Manual Keyboard Input */}
              {inputMode === 'typing' ? (
                <div className="mb-4 space-y-2">
                  <div className="relative">
                    <input
                      ref={inputRef}
                      type="text"
                      value={typedAnswer}
                      disabled={status !== null}
                      onChange={(e) => setTypedAnswer(e.target.value)}
                      onKeyDown={(e) => {
                        if (
                          e.key === 'Enter' &&
                          !e.nativeEvent.isComposing &&
                          e.keyCode !== 229 &&
                          status === null &&
                          typedAnswer.trim()
                        ) {
                          e.preventDefault()
                          handleCheck()
                        }
                      }}
                      placeholder="Gõ bằng Hiragana, Kanji hoặc Romaji..."
                      autoComplete="off"
                      autoCorrect="off"
                      autoCapitalize="off"
                      spellCheck={false}
                      className={`w-full font-jp text-base sm:text-lg font-semibold pl-4 pr-11 py-3.5 rounded-2xl border-2 outline-none transition-colors ${
                        status === 'correct'
                          ? 'bg-[#EEF5F0] border-[#4A7C59] text-[#2F5238]'
                          : status === 'wrong'
                            ? 'bg-[#FDF1EE] border-[#C83E2B] text-[#8C2417]'
                            : 'bg-[#F7F3EA] border-[#D1C6B3] focus:bg-[#FFFDF9] focus:border-[#1F3A5F] text-[#1F1C18] placeholder:text-[#8A8275] placeholder:font-normal'
                      }`}
                    />
                    {status === null && typedAnswer && (
                      <button
                        type="button"
                        onClick={() => {
                          setTypedAnswer('')
                          inputRef.current?.focus()
                        }}
                        title="Xóa nội dung"
                        aria-label="Xóa nội dung"
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[#8A8275] hover:text-[#B53322] hover:bg-[#EFE9DC] transition cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {status === null && usedHintCount > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 px-1">
                      <span className="text-[11px] font-semibold text-[#8E5D12] mr-0.5">
                        Gợi ý:
                      </span>
                      {currentQuestion.chunks.slice(0, usedHintCount).map((chunk, cIdx) => (
                        <span
                          key={cIdx}
                          className="font-jp px-2 py-0.5 rounded-lg bg-[#FBF4E4] border border-[#E9D5A3] text-xs font-semibold text-[#7A4F0F]"
                        >
                          {chunk}
                        </span>
                      ))}
                      {usedHintCount < currentQuestion.chunks.length && (
                        <span className="text-xs text-[#8A8275]">...</span>
                      )}
                    </div>
                  )}

                  {status === null && usedHintCount === 0 && (
                    <div className="text-[11px] text-[#8A8275] px-1">
                      Chấp nhận Hiragana, Kanji hoặc Romaji • Nhấn Enter để kiểm tra
                    </div>
                  )}
                </div>
              ) : (
                <div
                  className={`min-h-[68px] rounded-2xl border-2 p-3 sm:p-3.5 mb-4 transition-colors flex flex-wrap items-center gap-2 ${
                    status === 'correct'
                      ? 'bg-[#EEF5F0] border-[#4A7C59]'
                      : status === 'wrong'
                        ? 'bg-[#FDF1EE] border-[#C83E2B]'
                        : placedTiles.length > 0
                          ? 'bg-[#F7F3EA] border-[#1F3A5F]/40'
                          : 'bg-[#F7F3EA] border-dashed border-[#D1C6B3]'
                  }`}
                >
                  {placedTiles.length === 0 ? (
                    <span className="text-sm text-[#8A8275] select-none px-1">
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
                            ? 'bg-[#FFFDF9] border-[#4A7C59] text-[#2F5238]'
                            : status === 'wrong'
                              ? 'bg-[#FFFDF9] border-[#FCA5A5] text-[#8C2417]'
                              : 'bg-[#FFFDF9] border-[#CBBFA9] border-b-2 text-[#1F1C18] hover:border-[#C83E2B] hover:text-[#C83E2B] cursor-pointer active:translate-y-[1px]'
                        }`}
                      >
                        {tile.text}
                      </button>
                    ))
                  )}
                </div>
              )}

              {/* Swappable Lower Slot: Word Bank (tile mode) / Action Bar (before checking) OR Compact Feedback + Next (after checking) */}
              {status === null ? (
                <>
                  {/* Word Tile Bank (only in tile mode) */}
                  {inputMode === 'tiles' && (
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#8A8275]">
                          Kho thẻ từ ({bankTiles.length - placedUids.length}/{bankTiles.length} còn lại)
                        </span>
                        {placedUids.length > 0 && (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={handleUndo}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#5B554C] hover:text-[#1F1C18] cursor-pointer"
                            >
                              <Undo2 className="w-3.5 h-3.5" />
                              Hoàn tác
                            </button>
                            <button
                              type="button"
                              onClick={handleClear}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#5B554C] hover:text-[#B53322] cursor-pointer"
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
                                  : 'bg-[#FFFDF9] border-[#D1C6B3] border-b-[3px] text-[#1F1C18] hover:border-[#1F3A5F] hover:bg-[#F7F3EA] hover:-translate-y-[1px] active:translate-y-0 cursor-pointer shadow-2xs'
                              }`}
                            >
                              {tile.text}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {/* Action Controls (Before Checking) */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3.5 border-t border-[#EFE9DC]">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleHint}
                        disabled={
                          inputMode === 'typing'
                            ? usedHintCount >= currentQuestion.chunks.length
                            : placedUids.length >= bankTiles.length
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#7A4F0F] bg-[#FCF7EB] hover:bg-[#FBF4E4] border border-[#E9D5A3] transition cursor-pointer disabled:opacity-50 disabled:cursor-default"
                      >
                        <Lightbulb className="w-3.5 h-3.5 text-[#B87A1E]" />
                        Gợi ý 1 từ{usedHintCount > 0 ? ` (${usedHintCount})` : ''}
                      </button>
                      <button
                        type="button"
                        onClick={handleRevealAnswer}
                        className="px-3 py-2 rounded-xl text-xs font-semibold text-[#5B554C] hover:text-[#1F1C18] hover:bg-[#F7F3EA] transition cursor-pointer"
                      >
                        Xem đáp án
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleCheck}
                      disabled={
                        inputMode === 'typing'
                          ? !typedAnswer.trim()
                          : placedUids.length < bankTiles.length
                      }
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#1F3A5F] hover:bg-[#1F1C18] disabled:bg-[#CBBFA9] text-white text-sm font-semibold transition cursor-pointer disabled:cursor-not-allowed"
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
                      className={`flex flex-wrap items-center gap-2 text-sm font-bold ${
                        status === 'correct' ? 'text-[#3F6A4A]' : 'text-[#B53322]'
                      }`}
                    >
                      {status === 'correct' ? (
                        <>
                          <CheckCircle2 className="w-5 h-5 text-[#4A7C59] shrink-0" />
                          <span>
                            {overriddenCorrect
                              ? 'Đã tính là đúng.'
                              : inputMode === 'typing'
                                ? 'Chính xác! Bạn gõ rất chuẩn.'
                                : 'Chính xác! Câu ghép rất chuẩn.'}
                          </span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-5 h-5 text-[#C83E2B] shrink-0" />
                          <span>
                            {didReveal
                              ? 'Đáp án chuẩn:'
                              : inputMode === 'typing'
                                ? 'Chưa khớp — Đáp án chuẩn:'
                                : 'Chưa đúng thứ tự — Đáp án chuẩn:'}
                          </span>
                          {inputMode === 'typing' && !didReveal && (
                            <button
                              type="button"
                              onClick={handleOverrideCorrect}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-semibold bg-[#EEF5F0] hover:bg-[#DCECE0] text-[#3F6A4A] border border-[#BDD6C4] transition cursor-pointer"
                            >
                              <Check className="w-3 h-3" />
                              Tính là đúng
                            </button>
                          )}
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#1F3A5F] hover:bg-[#1F1C18] text-white font-semibold text-sm transition cursor-pointer shadow-xs shrink-0"
                    >
                      <span>
                        {index + 1 < questions.length ? 'Câu tiếp theo (Enter)' : 'Xem kết quả'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Compact Answer & Explanation Box */}
                  <div className="rounded-2xl bg-[#F7F3EA] border border-[#EAE2D3] p-3.5 space-y-2">
                    {status === 'wrong' && (
                      <div className="flex flex-wrap items-center gap-1.5 pb-2 border-b border-[#E5DEC9]">
                        {currentQuestion.chunks.map((chunk, cIdx) => (
                          <span
                            key={cIdx}
                            className="font-jp inline-block px-2.5 py-0.5 rounded-lg bg-[#FFFDF9] border border-[#DDD4C3] text-sm font-bold text-[#1F1C18]"
                          >
                            {chunk}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                      <span className="font-jp text-sm sm:text-base font-bold text-[#1F1C18]">
                        {currentQuestion.japanese}
                      </span>
                      {currentQuestion.reading &&
                        currentQuestion.reading !== currentQuestion.japanese && (
                          <span className="font-jp text-xs text-[#5B554C]">
                            {currentQuestion.reading}
                          </span>
                        )}
                      {showRomaji && currentQuestion.reading && (
                        <span className="text-[11px] italic text-[#8A8275]">
                          {kanaToRomaji(currentQuestion.reading)}
                        </span>
                      )}
                    </div>

                    {currentQuestion.explanation && (
                      <p className="text-xs text-[#5B554C] leading-relaxed">
                        <strong className="text-[#1F3A5F]">Giải thích:</strong>{' '}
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
