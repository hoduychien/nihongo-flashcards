import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Check,
  CheckCircle2,
  CornerDownLeft,
  Flame,
  Keyboard,
  Lightbulb,
  ListChecks,
  RotateCcw,
  Trophy,
  Volume2,
  XCircle,
} from 'lucide-react'
import type { VocabItem } from '../types/vocab'
import { StickerImage } from './StickerImage'
import { prefetchJapanese, speakJapanese } from '../utils/speech'
import { getVocabReadings, kanaToRomaji } from '../utils/romaji'
import {
  evaluateJapaneseAnswer,
  evaluateVietnameseAnswer,
  type AnswerEvaluation,
} from '../utils/answerMatch'

interface QuizModeProps {
  vocab: VocabItem[]
  showIllustration?: boolean
  showRomaji?: boolean
  onMarkMastered: (vocabId: string, value: boolean) => void
}

type QuizDirection = 'jp-to-vi' | 'vi-to-jp'
type QuizInputMode = 'choice' | 'typing'

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function buildHint(target: VocabItem, direction: QuizDirection, showRomaji: boolean): string {
  if (direction === 'jp-to-vi') {
    const clean = target.meaning.replace(/\([^)]*\)/g, '').trim()
    const words = clean.split(/\s+/).filter(Boolean)
    if (words.length >= 2) {
      return `${words[0]} ${words
        .slice(1)
        .map((w) => `${w[0]}${'•'.repeat(Math.max(1, Math.min(4, w.length - 1)))}`)
        .join(' ')}`
    }
    const first = clean.slice(0, Math.min(2, clean.length))
    return `${first}${'•'.repeat(Math.max(2, clean.length - first.length))}`
  }

  const { cleanHiragana, romaji } = getVocabReadings(target.kanji, target.hiragana)
  const kanaBase = cleanHiragana || target.kanji
  const kanaPrefix = kanaBase.slice(0, Math.min(2, kanaBase.length))
  const maskedKana = `${kanaPrefix}${'・'.repeat(Math.max(1, kanaBase.length - kanaPrefix.length))}`
  if (showRomaji && romaji) {
    const romajiPrefix = romaji.slice(0, Math.min(3, romaji.length))
    return `${maskedKana} (${romajiPrefix}...)`
  }
  return maskedKana
}

export function QuizMode({
  vocab,
  showIllustration = true,
  showRomaji = true,
  onMarkMastered,
}: QuizModeProps) {
  const [inputMode, setInputMode] = useState<QuizInputMode>('choice')
  const [direction, setDirection] = useState<QuizDirection>('jp-to-vi')
  const [seed, setSeed] = useState(0)
  const [index, setIndex] = useState(0)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [typedAnswer, setTypedAnswer] = useState('')
  const [typedEval, setTypedEval] = useState<AnswerEvaluation | null>(null)
  const [overriddenCorrect, setOverriddenCorrect] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)

  const inputRef = useRef<HTMLInputElement>(null)

  const questions = useMemo(() => {
    void seed
    const pool = shuffleArray(vocab).slice(0, Math.min(15, vocab.length))
    return pool.map((target) => {
      const distractors = shuffleArray(vocab.filter((v) => v.id !== target.id)).slice(0, 3)
      const options = shuffleArray([target, ...distractors])
      return { target, options }
    })
  }, [vocab, seed])

  // Prefetch current and next quiz question audio
  useEffect(() => {
    const cur = questions[index]?.target
    const nxt = questions[index + 1]?.target
    if (!cur) return
    const curHira = getVocabReadings(cur.kanji, cur.hiragana).cleanHiragana
    const nxtHira = nxt ? getVocabReadings(nxt.kanji, nxt.hiragana).cleanHiragana : undefined
    prefetchJapanese([curHira || cur.kanji, cur.example.japanese, nxtHira || nxt?.kanji])
  }, [questions, index])

  // Focus text input whenever a new typing question appears
  useEffect(() => {
    if (inputMode === 'typing' && typedEval === null && index < questions.length) {
      inputRef.current?.focus()
    }
  }, [inputMode, typedEval, index, questions.length])

  // Allow pressing Enter to advance to next question once answered (both choice & typing modes)
  useEffect(() => {
    const answered = inputMode === 'choice' ? selectedId !== null : typedEval !== null
    if (!answered) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        e.preventDefault()
        setSelectedId(null)
        setTypedAnswer('')
        setTypedEval(null)
        setOverriddenCorrect(false)
        setShowHint(false)
        setIndex((i) => i + 1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [inputMode, selectedId, typedEval])

  if (vocab.length === 0) {
    return (
      <div className="rounded-3xl bg-white border border-[#E7E2D8] p-12 text-center text-[#64748B]">
        Bài học chưa có từ vựng để tạo bài kiểm tra.
      </div>
    )
  }

  const restart = (newDir?: QuizDirection, newInputMode?: QuizInputMode) => {
    if (newDir) setDirection(newDir)
    if (newInputMode) setInputMode(newInputMode)
    setSeed((s) => s + 1)
    setIndex(0)
    setSelectedId(null)
    setTypedAnswer('')
    setTypedEval(null)
    setOverriddenCorrect(false)
    setShowHint(false)
    setScore(0)
    setStreak(0)
  }

  if (inputMode === 'choice' && vocab.length < 4) {
    return (
      <div className="rounded-3xl bg-white border border-[#E7E2D8] p-10 text-center text-[#64748B] space-y-4">
        <p>Cần ít nhất 4 từ vựng trong bài học để tạo bài kiểm tra trắc nghiệm.</p>
        <button
          type="button"
          onClick={() => restart(undefined, 'typing')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2B3A67] hover:bg-[#1E293B] text-white text-sm font-semibold transition cursor-pointer"
        >
          <Keyboard className="w-4 h-4" />
          Chuyển sang chế độ Điền đáp án
        </button>
      </div>
    )
  }

  if (index >= questions.length) {
    const accuracy = Math.round((score / questions.length) * 100)
    return (
      <div className="max-w-lg mx-auto rounded-3xl bg-white border border-[#E7E2D8] p-8 sm:p-10 text-center shadow-sm">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#FEF3C7] flex items-center justify-center mb-4">
          <Trophy className="w-8 h-8 text-[#D97706]" />
        </div>
        <h3 className="text-2xl font-bold text-[#1E293B] mb-2">Hoàn thành bài luyện tập!</h3>
        <p className="text-sm text-[#64748B] mb-6">
          Bạn trả lời đúng <strong className="text-[#065F46]">{score}/{questions.length}</strong> câu ({accuracy}%).
        </p>
        <button
          onClick={() => restart()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D94F3D] hover:bg-[#C24130] text-white text-sm font-semibold transition cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Làm lượt mới
        </button>
      </div>
    )
  }

  const q = questions[index]
  const isAnswered = inputMode === 'choice' ? selectedId !== null : typedEval !== null
  const isCorrect =
    inputMode === 'choice'
      ? selectedId === q.target.id
      : Boolean(typedEval?.isCorrect || overriddenCorrect)
  const { cleanHiragana: targetHiragana, romaji: targetRomaji } = getVocabReadings(
    q.target.kanji,
    q.target.hiragana,
  )

  const handleChoose = (optId: string) => {
    if (isAnswered) return
    setSelectedId(optId)
    if (optId === q.target.id) {
      setScore((s) => s + 1)
      setStreak((st) => st + 1)
      onMarkMastered(q.target.id, true)
    } else {
      setStreak(0)
    }
  }

  const handleCheckTyped = (e?: React.FormEvent) => {
    e?.preventDefault()
    if (isAnswered) return
    const trimmed = typedAnswer.trim()
    if (!trimmed) return

    const result =
      direction === 'jp-to-vi'
        ? evaluateVietnameseAnswer(trimmed, q.target.meaning)
        : evaluateJapaneseAnswer(trimmed, q.target.kanji, q.target.hiragana)

    setTypedEval(result)
    if (result.isCorrect) {
      setScore((s) => s + 1)
      setStreak((st) => st + 1)
      onMarkMastered(q.target.id, true)
    } else {
      setStreak(0)
    }
  }

  const handleSkipTyped = () => {
    if (isAnswered) return
    setTypedEval({ isCorrect: false, status: 'wrong', reason: 'Đã bỏ qua' })
    setStreak(0)
  }

  const handleOverrideCorrect = () => {
    if (!typedEval || typedEval.isCorrect || overriddenCorrect) return
    setOverriddenCorrect(true)
    setScore((s) => s + 1)
    setStreak((st) => st + 1)
    onMarkMastered(q.target.id, true)
  }

  const handleNext = () => {
    setSelectedId(null)
    setTypedAnswer('')
    setTypedEval(null)
    setOverriddenCorrect(false)
    setShowHint(false)
    setIndex((i) => i + 1)
  }

  const hintText = showHint ? buildHint(q.target, direction, showRomaji) : ''

  return (
    <div className="max-w-2xl mx-auto">
      {/* Quiz Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3 text-sm font-semibold text-[#475569]">
          <span>
            Câu <strong className="text-[#1E293B]">{index + 1}</strong>/{questions.length}
          </span>
          <span className="inline-flex items-center gap-1 text-[#D97706]">
            <Flame className="w-4 h-4" />
            Chuỗi: {streak}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Input Mode Toggle: Choice vs Keyboard Typing */}
          <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-[#E2DCD0]">
            <button
              type="button"
              onClick={() => restart(undefined, 'choice')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                inputMode === 'choice'
                  ? 'bg-[#D94F3D] text-white'
                  : 'text-[#64748B] hover:text-[#1E293B]'
              }`}
            >
              <ListChecks className="w-3.5 h-3.5" />
              Trắc nghiệm
            </button>
            <button
              type="button"
              onClick={() => restart(undefined, 'typing')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                inputMode === 'typing'
                  ? 'bg-[#D94F3D] text-white'
                  : 'text-[#64748B] hover:text-[#1E293B]'
              }`}
            >
              <Keyboard className="w-3.5 h-3.5" />
              Điền đáp án
            </button>
          </div>

          {/* Direction Toggle */}
          <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-[#E2DCD0]">
            <button
              type="button"
              onClick={() => restart('jp-to-vi')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                direction === 'jp-to-vi'
                  ? 'bg-[#2B3A67] text-white'
                  : 'text-[#64748B] hover:text-[#1E293B]'
              }`}
            >
              Nhật → Việt
            </button>
            <button
              type="button"
              onClick={() => restart('vi-to-jp')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                direction === 'vi-to-jp'
                  ? 'bg-[#2B3A67] text-white'
                  : 'text-[#64748B] hover:text-[#1E293B]'
              }`}
            >
              Việt → Nhật
            </button>
          </div>
        </div>
      </div>

      {/* Question Card */}
      <div className="rounded-3xl bg-white border border-[#E7E2D8] p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col items-center text-center mb-5">
          {showIllustration && (
            <div className="w-13 h-13 rounded-2xl bg-[#FAF8F5] border border-[#EDE8DF] flex items-center justify-center p-2 mb-3">
              <StickerImage sticker={q.target.sticker} alt={q.target.meaning} size="md" />
            </div>
          )}

          {direction === 'jp-to-vi' ? (
            <>
              <div className="font-jp text-3xl sm:text-4xl font-bold text-[#1E293B]">
                {q.target.kanji}
              </div>
              {targetHiragana && targetHiragana !== q.target.kanji && (
                <div className="font-jp text-base text-[#64748B] mt-1">{targetHiragana}</div>
              )}
              {showRomaji && targetRomaji && (
                <div className="text-xs font-medium text-[#94A3B8] mt-1">{targetRomaji}</div>
              )}
              <button
                type="button"
                onClick={() => speakJapanese(targetHiragana || q.target.kanji)}
                className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF8F5] hover:bg-[#FAF3E8] text-[#2B3A67] text-xs font-semibold border border-[#E7E2D8] cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Nghe phát âm
              </button>
            </>
          ) : (
            <div className="text-2xl sm:text-3xl font-bold text-[#1E293B]">
              {q.target.meaning}
            </div>
          )}
        </div>

        {/* Mode 1: Multiple Choice Options */}
        {inputMode === 'choice' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {q.options.map((opt) => {
              const isThisSelected = selectedId === opt.id
              const isThisCorrect = opt.id === q.target.id
              const { cleanHiragana: optHiragana, romaji: optRomaji } = getVocabReadings(
                opt.kanji,
                opt.hiragana,
              )

              let cls =
                'bg-[#FAF8F5] hover:bg-[#F3EFE8] border-[#E7E2D8] text-[#1E293B]'
              if (isAnswered) {
                if (isThisCorrect) {
                  cls = 'bg-[#ECFDF5] border-[#10B981] text-[#065F46]'
                } else if (isThisSelected) {
                  cls = 'bg-[#FEF2F2] border-[#EF4444] text-[#991B1B]'
                } else {
                  cls = 'bg-[#FAF8F5] border-[#E7E2D8] text-[#94A3B8] opacity-60'
                }
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleChoose(opt.id)}
                  disabled={isAnswered}
                  className={`p-4 rounded-2xl border-2 text-left transition flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${cls}`}
                >
                  <div>
                    {direction === 'jp-to-vi' ? (
                      <div className="font-semibold text-sm sm:text-base">{opt.meaning}</div>
                    ) : (
                      <>
                        <div className="font-jp font-bold text-lg">{opt.kanji}</div>
                        {optHiragana && optHiragana !== opt.kanji && (
                          <div className="font-jp text-xs opacity-75">{optHiragana}</div>
                        )}
                        {showRomaji && optRomaji && (
                          <div className="text-[11px] opacity-65 mt-0.5">{optRomaji}</div>
                        )}
                      </>
                    )}
                  </div>
                  {isAnswered && isThisCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0" />
                  )}
                  {isAnswered && isThisSelected && !isThisCorrect && (
                    <XCircle className="w-5 h-5 text-[#EF4444] shrink-0" />
                  )}
                </button>
              )
            })}
          </div>
        ) : (
          /* Mode 2: Keyboard Typing Answer */
          <form onSubmit={handleCheckTyped} className="space-y-3">
            <div className="relative">
              <input
                ref={inputRef}
                type="text"
                value={typedAnswer}
                onChange={(e) => setTypedAnswer(e.target.value)}
                disabled={isAnswered}
                autoComplete="off"
                spellCheck={false}
                placeholder={
                  direction === 'jp-to-vi'
                    ? 'Nhập nghĩa tiếng Việt (sát nghĩa vẫn tính đúng)...'
                    : 'Nhập tiếng Nhật (Kanji, Hiragana hoặc Romaji)...'
                }
                className={`w-full px-4 py-3.5 pr-12 rounded-2xl border-2 text-base font-medium transition focus:outline-none ${
                  !isAnswered
                    ? 'bg-[#FAF8F5] border-[#E2DCD0] focus:border-[#2B3A67] focus:bg-white text-[#1E293B]'
                    : isCorrect
                      ? 'bg-[#ECFDF5] border-[#10B981] text-[#065F46]'
                      : 'bg-[#FEF2F2] border-[#EF4444] text-[#991B1B]'
                }`}
              />
              {isAnswered && (
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2">
                  {isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
                  ) : (
                    <XCircle className="w-5 h-5 text-[#EF4444]" />
                  )}
                </span>
              )}
            </div>

            {showHint && !isAnswered && (
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] text-xs text-[#92400E]">
                <Lightbulb className="w-3.5 h-3.5 shrink-0 text-[#D97706]" />
                <span>
                  Gợi ý: <strong className="font-jp">{hintText}</strong>
                </span>
              </div>
            )}

            {!isAnswered && (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowHint(true)}
                    disabled={showHint}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#64748B] hover:text-[#1E293B] bg-[#FAF8F5] hover:bg-[#F1EDE6] border border-[#E7E2D8] transition cursor-pointer disabled:opacity-50 disabled:cursor-default"
                  >
                    <Lightbulb className="w-3.5 h-3.5 text-[#D97706]" />
                    Gợi ý
                  </button>
                  <button
                    type="button"
                    onClick={handleSkipTyped}
                    className="px-3 py-2 rounded-xl text-xs font-semibold text-[#64748B] hover:text-[#1E293B] hover:bg-[#FAF8F5] transition cursor-pointer"
                  >
                    Xem đáp án
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={!typedAnswer.trim()}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#2B3A67] hover:bg-[#1E293B] disabled:bg-[#CBD5E1] text-white text-sm font-semibold transition cursor-pointer disabled:cursor-not-allowed"
                >
                  Kiểm tra
                  <CornerDownLeft className="w-3.5 h-3.5 opacity-80" />
                </button>
              </div>
            )}
          </form>
        )}

        {/* Feedback & Example Sentence (Next button placed right in header row — no scrolling needed) */}
        {isAnswered && (
          <div className="mt-4 pt-4 border-t border-[#F1EDE6]">
            <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
              <div className="min-w-0 flex-1">
                <div
                  className={`text-sm font-bold flex flex-wrap items-center gap-2 ${
                    isCorrect ? 'text-[#059669]' : 'text-[#DC2626]'
                  }`}
                >
                  {isCorrect ? (
                    overriddenCorrect ? (
                      <span>Đã tính là đúng!</span>
                    ) : inputMode === 'typing' && typedEval?.status === 'close' ? (
                      <>
                        <span>Chính xác (sát nghĩa)!</span>
                        {typedEval.reason && (
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]">
                            {typedEval.reason}
                          </span>
                        )}
                      </>
                    ) : (
                      <span>Chính xác! 🎉</span>
                    )
                  ) : (
                    <span>Chưa đúng</span>
                  )}
                </div>

                {/* Show full official answer whenever typing mode or wrong choice */}
                {(inputMode === 'typing' || !isCorrect) && (
                  <div className="text-xs text-[#475569] mt-0.5">
                    Đáp án chuẩn:{' '}
                    <strong className="font-jp text-[#1E293B]">{q.target.kanji}</strong>
                    {targetHiragana && targetHiragana !== q.target.kanji && (
                      <span className="font-jp text-[#64748B]"> ({targetHiragana})</span>
                    )}
                    {showRomaji && targetRomaji && (
                      <span className="text-[#94A3B8]"> · {targetRomaji}</span>
                    )}
                    <span> — </span>
                    <strong className="text-[#1E293B]">{q.target.meaning}</strong>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {inputMode === 'typing' && !isCorrect && typedAnswer.trim().length > 0 && (
                  <button
                    type="button"
                    onClick={handleOverrideCorrect}
                    className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs font-semibold text-[#065F46] bg-[#ECFDF5] hover:bg-[#D1FAE5] border border-[#A7F3D0] transition cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Vẫn tính đúng
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleNext}
                  className="px-4 py-2 rounded-xl bg-[#2B3A67] hover:bg-[#1E293B] text-white font-semibold text-sm transition cursor-pointer shadow-xs"
                >
                  {index + 1 < questions.length ? 'Câu tiếp theo →' : 'Xem kết quả'}
                </button>
              </div>
            </div>

            <div className="rounded-xl bg-[#FAF8F5] px-3.5 py-2.5 text-sm">
              <div className="flex items-center justify-between gap-2 mb-0.5">
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#FAF3E8] text-[#B45309]">
                  {q.target.example.grammarPoint}
                </span>
                <button
                  type="button"
                  onClick={() => speakJapanese(q.target.example.japanese)}
                  className="text-xs text-[#2B3A67] font-semibold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Nghe ví dụ
                </button>
              </div>
              <div className="flex flex-wrap items-baseline gap-x-2">
                <span className="font-jp font-semibold text-sm text-[#1E293B]">
                  {q.target.example.japanese}
                </span>
                {showRomaji && q.target.example.reading && (
                  <span className="text-[11px] italic text-[#94A3B8]">
                    {kanaToRomaji(q.target.example.reading)}
                  </span>
                )}
              </div>
              <div className="text-xs text-[#64748B] mt-0.5">{q.target.example.vietnamese}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
