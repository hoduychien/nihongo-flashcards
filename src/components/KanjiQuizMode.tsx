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
      <div className="rounded-3xl bg-[#FFFDF9] border border-[#DDD4C3] p-12 text-center text-[#5B554C]">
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
      <div className="max-w-lg mx-auto rounded-3xl bg-[#FFFDF9] border border-[#DDD4C3] p-8 sm:p-10 text-center shadow-sm">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#FBF4E4] flex items-center justify-center mb-4">
          <Trophy className="w-8 h-8 text-[#B87A1E]" />
        </div>
        <h3 className="text-2xl font-bold text-[#1F1C18] mb-2">Hoàn thành Quiz Kanji!</h3>
        <p className="text-sm text-[#5B554C] mb-6">
          Bạn trả lời đúng <strong className="text-[#2F5238]">{score}/{questions.length}</strong> câu ({accuracy}%).
        </p>
        <button
          onClick={() => restart()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1F3A5F] hover:bg-[#1F1C18] text-white text-sm font-semibold transition cursor-pointer"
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
        <div className="flex items-center gap-3 text-sm font-semibold text-[#5B554C]">
          <span>
            Câu <strong className="text-[#1F1C18]">{index + 1}</strong>/{questions.length}
          </span>
          <span className="inline-flex items-center gap-1 text-[#B87A1E]">
            <Flame className="w-4 h-4" />
            Chuỗi: {streak}
          </span>
        </div>

        <div className="grid grid-cols-2 p-0.5 rounded-xl bg-[var(--surface-subtle)] w-full sm:w-auto">
          <button
            onClick={() => restart('kanji-to-meaning')}
            className={`inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
              direction === 'kanji-to-meaning'
                ? 'bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-2xs'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            Kanji → Nghĩa
          </button>
          <button
            onClick={() => restart('meaning-to-kanji')}
            className={`inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
              direction === 'meaning-to-kanji'
                ? 'bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-2xs'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            Nghĩa → Kanji
          </button>
        </div>
      </div>

      <div className="rounded-3xl bg-[#FFFDF9] border border-[#DDD4C3] p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col items-center text-center mb-7">
          {direction === 'kanji-to-meaning' ? (
            <div className="relative w-32 h-32 rounded-3xl bg-[#F7F3EA] border-2 border-[#DDD4C3] flex items-center justify-center">
              <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-[#D1C6B3]" />
              <div className="absolute inset-y-0 left-1/2 border-l border-dashed border-[#D1C6B3]" />
              <span className="relative font-jp text-7xl font-bold text-[#1F1C18]">
                {q.target.kanji}
              </span>
            </div>
          ) : (
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#1F3A5F] text-white mb-2">
                {q.target.hanViet}
              </span>
              <div className="text-2xl sm:text-3xl font-bold text-[#1F1C18]">
                {q.target.meaning}
              </div>
              <div className="text-xs text-[#5B554C] mt-1 font-jp">
                On: {q.target.onyomi} • Kun: {q.target.kunyomi}
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {q.options.map((opt) => {
            const isThisSelected = selectedId === opt.id
            const isThisCorrect = opt.id === q.target.id

            let cls = 'bg-[#F7F3EA] hover:bg-[#EFE9DC] border-[#DDD4C3] text-[#1F1C18]'
            if (isAnswered) {
              if (isThisCorrect) {
                cls = 'bg-[#EEF5F0] border-[#4A7C59] text-[#2F5238]'
              } else if (isThisSelected) {
                cls = 'bg-[#FDF1EE] border-[#C83E2B] text-[#8C2417]'
              } else {
                cls = 'bg-[#F7F3EA] border-[#DDD4C3] text-[#8A8275] opacity-60'
              }
            }

            return (
              <button
                key={opt.id}
                onClick={() => handleChoose(opt.id)}
                disabled={isAnswered}
                className={`p-4 rounded-2xl border-2 text-left transition flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${cls}`}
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
                  <CheckCircle2 className="w-5 h-5 text-[#4A7C59] shrink-0" />
                )}
                {isAnswered && isThisSelected && !isThisCorrect && (
                  <XCircle className="w-5 h-5 text-[#C83E2B] shrink-0" />
                )}
              </button>
            )
          })}
        </div>

        {isAnswered && (
          <div className="mt-4 pt-4 border-t border-[#EFE9DC]">
            <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
              <div
                className={`text-sm font-bold ${
                  isCorrect ? 'text-[#3F6A4A]' : 'text-[#B53322]'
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
                className="px-4 py-2 rounded-xl bg-[#1F3A5F] hover:bg-[#1F1C18] text-white font-semibold text-sm transition cursor-pointer shadow-xs shrink-0"
              >
                {index + 1 < questions.length ? 'Câu tiếp theo →' : 'Xem kết quả'}
              </button>
            </div>

            <div className="rounded-xl bg-[#FCF7EB] border border-[#E9D5A3] px-3.5 py-2.5 text-xs sm:text-sm text-[#6B4410] mb-2.5">
              <span className="font-bold text-[#8E5D12] inline-flex items-center gap-1 mr-1.5">
                <Lightbulb className="w-3.5 h-3.5" />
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
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] hover:border-[#1F3A5F] text-xs cursor-pointer"
                >
                  <span className="font-jp font-bold text-[#1F1C18]">{rw.word}</span>
                  <span className="font-jp text-[#5B554C]">({rw.reading})</span>
                  <span className="text-[#C83E2B] font-medium">{rw.meaning}</span>
                  <Volume2 className="w-3 h-3 text-[#1F3A5F]" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
