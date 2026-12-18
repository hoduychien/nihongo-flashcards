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
    <div className={isStudio ? 'max-w-[1040px] mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-6' : 'max-w-3xl mx-auto'}>
      {/* Notion Studio Header + Inline Filter Row */}
      {isStudio && (
        <header className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-nav)] hover:text-[var(--ink-primary)] transition cursor-pointer mb-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Quay lại
                </button>
              )}
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="font-display text-2xl sm:text-[32px] font-bold text-[var(--ink-primary)] tracking-[-0.03em]">
                  Luyện ghép câu
                </h1>
                <span className="inline-flex items-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)] px-2.5 py-0.5 text-xs font-semibold tabular-nums">
                  {grandTotalCount.toLocaleString('vi-VN')} câu ngữ pháp
                </span>
              </div>
            </div>

            {onToggleVoice && voice && (
              <button
                type="button"
                onClick={onToggleVoice}
                className="bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:bg-[var(--surface-subtle)] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] text-xs font-semibold text-[var(--ink-primary)] transition cursor-pointer shrink-0"
              >
                <Volume2 className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>{voice === 'nanami' ? 'Nanami (Nữ)' : 'Keita (Nam)'}</span>
              </button>
            )}
          </div>

          {/* Inline Filter Strip */}
          <div className="@container">
            <div className="grid grid-cols-1 @[480px]:grid-cols-2 @[820px]:grid-cols-4 gap-2.5 items-center">
              <AppSelect
                ariaLabel="Chọn cấp độ hoặc giáo trình ngữ pháp"
                value={selectedTopicId}
                onChange={handleTopicChange}
                options={topicSelectOptions}
              />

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

              <div className="flex items-center gap-0.5 bg-[var(--surface-subtle)] border border-[var(--border-subtle)] p-1 rounded-[8px] h-[38px]">
                <button
                  type="button"
                  onClick={() => {
                    setSourceFilter('all')
                    restartRound(null)
                  }}
                  className={`flex-1 min-w-0 h-full px-2.5 rounded-[6px] text-xs font-semibold whitespace-nowrap truncate transition cursor-pointer ${
                    sourceFilter === 'all'
                      ? 'bg-[var(--surface-card)] text-[var(--ink-primary)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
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
                  className={`flex-1 min-w-0 h-full px-2.5 rounded-[6px] text-xs font-semibold whitespace-nowrap truncate transition cursor-pointer ${
                    sourceFilter === 'curated'
                      ? 'bg-[var(--surface-card)] text-[var(--ink-primary)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  Chọn lọc
                </button>
              </div>
            </div>
          </div>
        </header>
      )}

      {/* Embedded Lesson Mode Header Bar */}
      {!isStudio && (
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--ink-secondary)]">
            <Puzzle className="w-4 h-4 text-[var(--accent)]" />
            <span>
              Kho bài này có <strong className="text-[var(--ink-primary)]">{fullPool.length}</strong> câu ghép câu
            </span>
          </div>

          <div className="grid grid-cols-3 gap-0.5 bg-[var(--surface-subtle)] border border-[var(--border-subtle)] p-1 rounded-[8px] w-full sm:w-auto">
            {([10, 20, 0] as SessionLength[]).map((len) => (
              <button
                key={len}
                type="button"
                onClick={() => {
                  setSessionLength(len)
                  restartRound(null)
                }}
                className={`inline-flex items-center justify-center px-2.5 py-1.5 rounded-[6px] text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                  sessionLength === len
                    ? 'bg-[var(--surface-card)] text-[var(--ink-primary)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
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
        <div className="notion-card p-12 text-center space-y-3">
          <p className="text-sm text-[var(--ink-secondary)]">
            Chưa có câu ghép câu phù hợp với bộ lọc hiện tại.
          </p>
          {sourceFilter === 'curated' && (
            <button
              type="button"
              onClick={() => setSourceFilter('all')}
              className="px-4 py-2 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-semibold cursor-pointer"
            >
              Chuyển sang Tất cả câu hỏi
            </button>
          )}
        </div>
      ) : index >= questions.length ? (
        /* Completion Summary Card */
        <div className="max-w-xl mx-auto notion-card p-8 sm:p-10 text-center">
          <div className="w-14 h-14 mx-auto rounded-[12px] bg-[var(--warning-soft)] flex items-center justify-center mb-4">
            <Trophy className="w-7 h-7 text-[var(--warning)]" />
          </div>
          <h2 className="font-display text-2xl font-bold text-[var(--ink-primary)] tracking-[-0.02em] mb-2">
            {retryPool ? 'Hoàn thành ôn tập câu sai!' : 'Hoàn thành lượt ghép câu!'}
          </h2>
          <p className="text-sm text-[var(--ink-secondary)] mb-6">
            Bạn ghép đúng{' '}
            <strong className="text-[var(--success)]">
              {score}/{questions.length}
            </strong>{' '}
            câu ({Math.round((score / questions.length) * 100)}%)
            {bestStreak >= 2 ? ` • Chuỗi đúng dài nhất: ${bestStreak}` : ''}.
          </p>

          <div
            className={
              missedList.length > 0
                ? 'grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md mx-auto'
                : 'flex justify-center'
            }
          >
            {missedList.length > 0 && (
              <button
                type="button"
                onClick={() => restartRound(missedList)}
                className="w-full min-h-11 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] bg-[var(--accent-soft)] hover:brightness-95 text-[var(--accent)] text-sm font-semibold whitespace-nowrap transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 shrink-0" />
                Ôn lại {missedList.length} câu sai
              </button>
            )}
            <button
              type="button"
              onClick={() => restartRound(null)}
              className={`min-h-11 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold whitespace-nowrap transition cursor-pointer ${
                missedList.length > 0 ? 'w-full' : ''
              }`}
            >
              <Shuffle className="w-4 h-4 shrink-0" />
              Làm lượt mới
            </button>
          </div>
        </div>
      ) : (
        /* Active Question Card */
        currentQuestion && (
          <div>
            {/* Progress, Mode Switcher & Streak Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
              <div className="flex items-center gap-3 text-sm font-semibold text-[var(--ink-secondary)]">
                <span>
                  Câu <strong className="text-[var(--ink-primary)] tabular-nums">{index + 1}</strong>/{questions.length}
                </span>
                {retryPool && (
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[var(--danger-soft)] text-[var(--danger)]">
                    Ôn câu sai
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-[var(--warning)]">
                  <Flame className="w-4 h-4" />
                  Chuỗi: {streak}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Compact Input Mode Toggle: Chọn thẻ | Gõ tay */}
                <div className="grid grid-cols-2 p-0.5 rounded-[8px] bg-[var(--surface-subtle)] border border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() => handleChangeInputMode('tiles')}
                    className={`inline-flex items-center justify-center gap-1 px-3 py-1 rounded-[6px] text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                      inputMode === 'tiles'
                        ? 'bg-[var(--surface-card)] text-[var(--ink-primary)]'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    <Puzzle className="w-3.5 h-3.5 shrink-0" />
                    Chọn thẻ
                  </button>
                  <button
                    type="button"
                    onClick={() => handleChangeInputMode('typing')}
                    className={`inline-flex items-center justify-center gap-1 px-3 py-1 rounded-[6px] text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                      inputMode === 'typing'
                        ? 'bg-[var(--surface-card)] text-[var(--ink-primary)]'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    <Keyboard className="w-3.5 h-3.5 shrink-0" />
                    Gõ tay
                  </button>
                </div>

                <span className="text-xs font-semibold text-[var(--success)] tabular-nums">
                  Đúng: {score}
                </span>
                <button
                  type="button"
                  onClick={() => restartRound(null)}
                  title="Xáo trộn lượt mới"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[8px] text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:bg-[var(--surface-subtle)] transition cursor-pointer"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  Đổi bộ câu
                </button>
              </div>
            </div>

            <div className="h-1.5 rounded-full bg-[var(--surface-subtle)] overflow-hidden mb-5">
              <div
                className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {/* Notion Focus Stage Card */}
            <div className="notion-focus-stage rounded-[12px] p-6 sm:p-8">
              {/* Quiet Metadata Row */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-tertiary)]">
                  {topicMap.get(currentQuestion.topicId) && (
                    <span className="font-medium text-[var(--ink-secondary)]">
                      {topicMap.get(currentQuestion.topicId)!.title}
                    </span>
                  )}
                  {currentQuestion.lessonTitle && (
                    <>
                      <span>·</span>
                      <span>{currentQuestion.lessonTitle}</span>
                    </>
                  )}
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] px-2.5 py-0.5 text-[11px] font-semibold font-jp">
                    <GraduationCap className="w-3 h-3" />
                    {currentQuestion.grammarPoint}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    speakJapanese(currentQuestion.reading || currentQuestion.japanese)
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[var(--accent-soft)] hover:brightness-95 text-[var(--accent)] text-xs font-semibold transition cursor-pointer"
                  title="Nghe phát âm tiếng Nhật"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  {status === null ? 'Nghe gợi ý' : 'Nghe câu chuẩn'}
                </button>
              </div>

              {/* Vietnamese Prompt */}
              <div className="mb-6">
                <div className="text-xs font-medium text-[var(--ink-tertiary)] mb-1.5">
                  {inputMode === 'typing'
                    ? 'Gõ câu tiếng Nhật tương ứng'
                    : 'Ghép thành câu tiếng Nhật tương ứng'}
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--ink-primary)] leading-snug tracking-[-0.02em]">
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
                      className={`w-full font-jp text-base sm:text-lg font-semibold pl-4 pr-11 py-3.5 rounded-[8px] border outline-none transition-colors ${
                        status === 'correct'
                          ? 'bg-[var(--success-soft)] border-[var(--success)] text-[var(--success)]'
                          : status === 'wrong'
                            ? 'bg-[var(--danger-soft)] border-[var(--danger)] text-[var(--danger)]'
                            : 'bg-[var(--surface-canvas)] border-[var(--border-strong)] focus:bg-[var(--surface-card)] focus:border-[var(--accent)] text-[var(--ink-primary)] placeholder:text-[var(--ink-tertiary)] placeholder:font-normal'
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
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-[6px] text-[var(--ink-tertiary)] hover:text-[var(--danger)] hover:bg-[var(--surface-subtle)] transition cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {status === null && usedHintCount > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 px-1">
                      <span className="text-[11px] font-semibold text-[var(--warning)] mr-0.5">
                        Gợi ý:
                      </span>
                      {currentQuestion.chunks.slice(0, usedHintCount).map((chunk, cIdx) => (
                        <span
                          key={cIdx}
                          className="font-jp px-2 py-0.5 rounded-[6px] bg-[var(--warning-soft)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--ink-primary)]"
                        >
                          {chunk}
                        </span>
                      ))}
                      {usedHintCount < currentQuestion.chunks.length && (
                        <span className="text-xs text-[var(--ink-tertiary)]">...</span>
                      )}
                    </div>
                  )}

                  {status === null && usedHintCount === 0 && (
                    <div className="text-[11px] text-[var(--ink-tertiary)] px-1">
                      Chấp nhận Hiragana, Kanji hoặc Romaji • Nhấn Enter để kiểm tra
                    </div>
                  )}
                </div>
              ) : (
                <div
                  className={`min-h-[72px] rounded-[8px] border p-3.5 sm:p-4 mb-5 transition-colors flex flex-wrap items-center gap-2 ${
                    status === 'correct'
                      ? 'bg-[var(--success-soft)] border-[var(--success)]/40'
                      : status === 'wrong'
                        ? 'bg-[var(--danger-soft)] border-[var(--danger)]/40'
                        : 'bg-[var(--surface-canvas)] border-[var(--border-subtle)]'
                  }`}
                >
                  {placedTiles.length === 0 ? (
                    <span className="text-sm text-[var(--ink-tertiary)] select-none px-1">
                      Chọn các từ bên dưới theo đúng thứ tự ngữ pháp...
                    </span>
                  ) : (
                    placedTiles.map((tile) => (
                      <button
                        key={tile.uid}
                        type="button"
                        disabled={status !== null}
                        onClick={() => handleRemoveTile(tile.uid)}
                        className={`font-jp px-3.5 py-2 rounded-[8px] border text-sm sm:text-base font-semibold transition select-none ${
                          status === 'correct'
                            ? 'bg-[var(--surface-card)] border-[var(--success)]/40 text-[var(--success)]'
                            : status === 'wrong'
                              ? 'bg-[var(--surface-card)] border-[var(--danger)]/40 text-[var(--danger)]'
                              : 'bg-[var(--surface-card)] border-[var(--border-subtle)] text-[var(--ink-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer active:scale-95'
                        }`}
                      >
                        {tile.text}
                      </button>
                    ))
                  )}
                </div>
              )}

              {/* Swappable Lower Slot */}
              {status === null ? (
                <>
                  {/* Word Tile Bank */}
                  {inputMode === 'tiles' && (
                    <div className="mb-5">
                      <div className="flex items-center justify-between mb-2.5">
                        <span className="text-xs font-medium text-[var(--ink-tertiary)]">
                          Chọn từ ({bankTiles.length - placedUids.length}/{bankTiles.length} còn lại)
                        </span>
                        {placedUids.length > 0 && (
                          <div className="inline-grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={handleUndo}
                              className="inline-flex items-center justify-center gap-1 px-2.5 py-1 rounded-[8px] text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] whitespace-nowrap transition cursor-pointer"
                            >
                              <Undo2 className="w-3.5 h-3.5 shrink-0" />
                              Hoàn tác
                            </button>
                            <button
                              type="button"
                              onClick={handleClear}
                              className="inline-flex items-center justify-center gap-1 px-2.5 py-1 rounded-[8px] text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--danger)] hover:bg-[var(--danger-soft)] whitespace-nowrap transition cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5 shrink-0" />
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
                              className={`font-jp px-3.5 py-2 rounded-[8px] border text-sm sm:text-base font-medium transition select-none ${
                                isUsed
                                  ? 'bg-[var(--surface-subtle)] border-transparent text-transparent cursor-default'
                                  : 'bg-[var(--surface-card)] border-[var(--border-subtle)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] text-[var(--ink-primary)] cursor-pointer active:scale-95'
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
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
                    <div className="grid grid-cols-2 gap-2 w-full sm:w-auto">
                      <button
                        type="button"
                        onClick={handleHint}
                        disabled={
                          inputMode === 'typing'
                            ? usedHintCount >= currentQuestion.chunks.length
                            : placedUids.length >= bankTiles.length
                        }
                        className="inline-flex items-center justify-center gap-1.5 min-h-9 px-3.5 py-2 rounded-[8px] text-xs font-semibold text-[var(--ink-secondary)] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)] whitespace-nowrap transition cursor-pointer disabled:opacity-45 disabled:cursor-default"
                      >
                        <Lightbulb className="w-3.5 h-3.5 text-[var(--warning)] shrink-0" />
                        Gợi ý{usedHintCount > 0 ? ` (${usedHintCount})` : ''}
                      </button>
                      <button
                        type="button"
                        onClick={handleRevealAnswer}
                        className="inline-flex items-center justify-center min-h-9 px-3.5 py-2 rounded-[8px] text-xs font-semibold text-[var(--ink-secondary)] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)] whitespace-nowrap transition cursor-pointer"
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
                      className="inline-flex items-center justify-center gap-1.5 min-h-10 w-full sm:w-auto px-6 py-2.5 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-35 text-white text-sm font-semibold whitespace-nowrap transition cursor-pointer disabled:cursor-not-allowed"
                    >
                      Kiểm tra
                      <CornerDownLeft className="w-3.5 h-3.5 opacity-85" />
                    </button>
                  </div>
                </>
              ) : (
                /* Compact Feedback Panel */
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div
                      className={`flex flex-wrap items-center gap-2 text-sm font-bold ${
                        status === 'correct' ? 'text-[var(--success)]' : 'text-[var(--danger)]'
                      }`}
                    >
                      {status === 'correct' ? (
                        <>
                          <CheckCircle2 className="w-5 h-5 text-[var(--success)] shrink-0" />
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
                          <XCircle className="w-5 h-5 text-[var(--danger)] shrink-0" />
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
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[6px] text-xs font-semibold bg-[var(--success-soft)] hover:brightness-95 text-[var(--success)] transition cursor-pointer"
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
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold text-sm transition cursor-pointer shrink-0"
                    >
                      <span>
                        {index + 1 < questions.length ? 'Câu tiếp theo (Enter)' : 'Xem kết quả'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Compact Answer & Explanation Box */}
                  <div className="notion-callout p-3.5 space-y-2">
                    {status === 'wrong' && (
                      <div className="flex flex-wrap items-center gap-1.5 pb-2 border-b border-[var(--border-subtle)]">
                        {currentQuestion.chunks.map((chunk, cIdx) => (
                          <span
                            key={cIdx}
                            className="font-jp inline-block px-2.5 py-0.5 rounded-[6px] bg-[var(--surface-card)] border border-[var(--border-subtle)] text-sm font-bold text-[var(--ink-primary)]"
                          >
                            {chunk}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                      <span className="font-jp text-sm sm:text-base font-bold text-[var(--ink-primary)]">
                        {currentQuestion.japanese}
                      </span>
                      {currentQuestion.reading &&
                        currentQuestion.reading !== currentQuestion.japanese && (
                          <span className="font-jp text-xs text-[var(--ink-secondary)]">
                            {currentQuestion.reading}
                          </span>
                        )}
                      {showRomaji && currentQuestion.reading && (
                        <span className="text-[11px] italic text-[var(--ink-tertiary)]">
                          {kanaToRomaji(currentQuestion.reading)}
                        </span>
                      )}
                    </div>

                    {currentQuestion.explanation && (
                      <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                        <strong className="text-[var(--accent)]">Giải thích:</strong>{' '}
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
