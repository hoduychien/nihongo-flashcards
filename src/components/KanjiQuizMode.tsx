import { useMemo, useState } from 'react'
import { CheckCircle2, Flame, Lightbulb, RotateCcw, Trophy, Volume2, XCircle } from 'lucide-react'
import type { KanjiItem } from '../types/kanji'
import { speakJapanese } from '../utils/speech'

interface KanjiQuizModeProps {
  items: KanjiItem[]
  onMarkMastered: (id: string, value: boolean) => void
}

type KanjiQuizDir = 'kanji-to-meaning' | 'meaning-to-kanji'

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function KanjiQuizMode({ items, onMarkMastered }: KanjiQuizModeProps) {
  const [direction, setDirection] = useState<KanjiQuizDir>('kanji-to-meaning')
  const [seed, setSeed] = useState(0)
  const [index, setIndex] = useState(0)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)

  const questions = useMemo(() => {
    void seed
    const pool = shuffleArray(items).slice(0, Math.min(15, items.length))
    return pool.map((target) => {
      const distractors = shuffleArray(items.filter((k) => k.id !== target.id)).slice(0, 3)
      return { target, options: shuffleArray([target, ...distractors]) }
    })
  }, [items, seed])

  if (items.length < 4) {
    return (
      <div className="notion-card p-12 text-center text-[var(--ink-secondary)]">
        Cần ít nhất 4 chữ Kanji trong nhóm hiện tại để tạo bài kiểm tra trắc nghiệm.
      </div>
    )
  }

  const restart = (newDir?: KanjiQuizDir) => {
    if (newDir) setDirection(newDir)
    setSeed((s) => s + 1)
    setIndex(0)
    setSelectedId(null)
    setScore(0)
    setStreak(0)
  }

  if (index >= questions.length) {
    const accuracy = Math.round((score / questions.length) * 100)
    return (
      <div className="max-w-lg mx-auto notion-card p-8 sm:p-10 text-center">
        <div className="w-14 h-14 mx-auto rounded-[12px] bg-[var(--warning-soft)] flex items-center justify-center mb-4">
          <Trophy className="w-7 h-7 text-[var(--warning)]" />
        </div>
        <h3 className="font-display text-2xl font-bold text-[var(--ink-primary)] tracking-[-0.02em] mb-2">
          Hoàn thành Quiz Kanji!
        </h3>
        <p className="text-sm text-[var(--ink-secondary)] mb-6">
          Bạn trả lời đúng <strong className="text-[var(--success)]">{score}/{questions.length}</strong> câu ({accuracy}%).
        </p>
        <button
          onClick={() => restart()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold transition cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Làm lượt mới
        </button>
      </div>
    )
  }

  const q = questions[index]
  const isAnswered = selectedId !== null
  const isCorrect = selectedId === q.target.id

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

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3 text-sm font-semibold text-[var(--ink-secondary)]">
          <span>
            Câu <strong className="text-[var(--ink-primary)] tabular-nums">{index + 1}</strong>/{questions.length}
          </span>
          <span className="inline-flex items-center gap-1 text-[var(--warning)]">
            <Flame className="w-4 h-4" />
            Chuỗi: {streak}
          </span>
        </div>

        <div className="grid grid-cols-2 p-0.5 rounded-[8px] bg-[var(--surface-subtle)] border border-[var(--border-subtle)] w-full sm:w-auto">
          <button
            onClick={() => restart('kanji-to-meaning')}
            className={`inline-flex items-center justify-center px-3 py-1.5 rounded-[6px] text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
              direction === 'kanji-to-meaning'
                ? 'bg-[var(--surface-card)] text-[var(--ink-primary)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            Kanji → Nghĩa
          </button>
          <button
            onClick={() => restart('meaning-to-kanji')}
            className={`inline-flex items-center justify-center px-3 py-1.5 rounded-[6px] text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
              direction === 'meaning-to-kanji'
                ? 'bg-[var(--surface-card)] text-[var(--ink-primary)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            Nghĩa → Kanji
          </button>
        </div>
      </div>

      <div className="notion-focus-stage rounded-[12px] p-6 sm:p-8">
        <div className="flex flex-col items-center text-center mb-7">
          {direction === 'kanji-to-meaning' ? (
            <div className="relative w-32 h-32 rounded-[12px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] flex items-center justify-center">
              <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-[var(--border-strong)]" />
              <div className="absolute inset-y-0 left-1/2 border-l border-dashed border-[var(--border-strong)]" />
              <span className="relative font-jp text-7xl font-bold text-[var(--ink-primary)]">
                {q.target.kanji}
              </span>
            </div>
          ) : (
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[var(--accent)] text-white mb-2">
                {q.target.hanViet}
              </span>
              <div className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
                {q.target.meaning}
              </div>
              <div className="text-xs text-[var(--ink-secondary)] mt-1 font-jp">
                On: {q.target.onyomi} • Kun: {q.target.kunyomi}
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {q.options.map((opt) => {
            const isThisSelected = selectedId === opt.id
            const isThisCorrect = opt.id === q.target.id

            let cls =
              'bg-[var(--surface-canvas)] hover:bg-[var(--accent-soft)] border-[var(--border-subtle)] hover:border-[var(--accent-border)] text-[var(--ink-primary)]'
            if (isAnswered) {
              if (isThisCorrect) {
                cls = 'bg-[var(--success-soft)] border-[var(--success)] text-[var(--success)]'
              } else if (isThisSelected) {
                cls = 'bg-[var(--danger-soft)] border-[var(--danger)] text-[var(--danger)]'
              } else {
                cls = 'bg-[var(--surface-canvas)] border-[var(--border-subtle)] text-[var(--ink-tertiary)] opacity-55'
              }
            }

            return (
              <button
                key={opt.id}
                onClick={() => handleChoose(opt.id)}
                disabled={isAnswered}
                className={`p-4 rounded-[8px] border text-left transition flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${cls}`}
              >
                {direction === 'kanji-to-meaning' ? (
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider opacity-75">
                      {opt.hanViet}
                    </div>
                    <div className="font-semibold text-sm sm:text-base">{opt.meaning}</div>
                  </div>
                ) : (
                  <div className="font-jp text-4xl font-bold mx-auto py-1">{opt.kanji}</div>
                )}

                {isAnswered && isThisCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-[var(--success)] shrink-0" />
                )}
                {isAnswered && isThisSelected && !isThisCorrect && (
                  <XCircle className="w-5 h-5 text-[var(--danger)] shrink-0" />
                )}
              </button>
            )
          })}
        </div>

        {isAnswered && (
          <div className="mt-4 pt-4 border-t border-[var(--border-subtle)]">
            <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
              <div
                className={`text-sm font-bold ${
                  isCorrect ? 'text-[var(--success)]' : 'text-[var(--danger)]'
                }`}
              >
                {isCorrect
                  ? `Chính xác! ${q.target.kanji} (${q.target.hanViet}) — ${q.target.meaning}`
                  : `Chưa đúng — Đáp án: ${q.target.kanji} (${q.target.hanViet}) — ${q.target.meaning}`}
              </div>

              <button
                onClick={() => {
                  setSelectedId(null)
                  setIndex((i) => i + 1)
                }}
                className="px-4 py-2 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold text-sm transition cursor-pointer shrink-0"
              >
                {index + 1 < questions.length ? 'Câu tiếp theo →' : 'Xem kết quả'}
              </button>
            </div>

            <div className="rounded-[8px] bg-[var(--warning-soft)] border border-[var(--border-subtle)] px-3.5 py-2.5 text-xs sm:text-sm text-[var(--ink-primary)] mb-2.5">
              <span className="font-bold text-[var(--ink-primary)] inline-flex items-center gap-1 mr-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-[var(--warning)]" />
                Cách nhớ ({q.target.components}):
              </span>
              {q.target.mnemonic}
            </div>

            <div className="flex flex-wrap gap-2">
              {q.target.relatedWords.map((rw, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => speakJapanese(rw.word)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] hover:border-[var(--accent)] text-xs cursor-pointer transition"
                >
                  <span className="font-jp font-bold text-[var(--ink-primary)]">{rw.word}</span>
                  <span className="font-jp text-[var(--ink-secondary)]">({rw.reading})</span>
                  <span className="text-[var(--accent)] font-medium">{rw.meaning}</span>
                  <Volume2 className="w-3 h-3 text-[var(--accent)]" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
