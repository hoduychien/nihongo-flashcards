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
      <div className="rounded-3xl bg-white border border-[#E7E2D8] p-12 text-center text-[#64748B]">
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
      <div className="max-w-lg mx-auto rounded-3xl bg-white border border-[#E7E2D8] p-8 sm:p-10 text-center shadow-sm">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#FEF3C7] flex items-center justify-center mb-4">
          <Trophy className="w-8 h-8 text-[#D97706]" />
        </div>
        <h3 className="text-2xl font-bold text-[#1E293B] mb-2">Hoàn thành Quiz Kanji!</h3>
        <p className="text-sm text-[#64748B] mb-6">
          Bạn trả lời đúng <strong className="text-[#065F46]">{score}/{questions.length}</strong> câu ({accuracy}%).
        </p>
        <button
          onClick={() => restart()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2B3A67] hover:bg-[#1E293B] text-white text-sm font-semibold transition cursor-pointer"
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
        <div className="flex items-center gap-3 text-sm font-semibold text-[#475569]">
          <span>
            Câu <strong className="text-[#1E293B]">{index + 1}</strong>/{questions.length}
          </span>
          <span className="inline-flex items-center gap-1 text-[#D97706]">
            <Flame className="w-4 h-4" />
            Chuỗi: {streak}
          </span>
        </div>

        <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-[#E2DCD0]">
          <button
            onClick={() => restart('kanji-to-meaning')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
              direction === 'kanji-to-meaning'
                ? 'bg-[#2B3A67] text-white'
                : 'text-[#64748B] hover:text-[#1E293B]'
            }`}
          >
            Kanji → Hán Việt / Nghĩa
          </button>
          <button
            onClick={() => restart('meaning-to-kanji')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
              direction === 'meaning-to-kanji'
                ? 'bg-[#2B3A67] text-white'
                : 'text-[#64748B] hover:text-[#1E293B]'
            }`}
          >
            Nghĩa → Kanji
          </button>
        </div>
      </div>

      <div className="rounded-3xl bg-white border border-[#E7E2D8] p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col items-center text-center mb-7">
          {direction === 'kanji-to-meaning' ? (
            <div className="relative w-32 h-32 rounded-3xl bg-[#FAF8F5] border-2 border-[#E2DCD0] flex items-center justify-center">
              <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-[#DDD6C9]" />
              <div className="absolute inset-y-0 left-1/2 border-l border-dashed border-[#DDD6C9]" />
              <span className="relative font-jp text-7xl font-bold text-[#1E293B]">
                {q.target.kanji}
              </span>
            </div>
          ) : (
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#2B3A67] text-white mb-2">
                {q.target.hanViet}
              </span>
              <div className="text-2xl sm:text-3xl font-bold text-[#1E293B]">
                {q.target.meaning}
              </div>
              <div className="text-xs text-[#64748B] mt-1 font-jp">
                On: {q.target.onyomi} • Kun: {q.target.kunyomi}
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {q.options.map((opt) => {
            const isThisSelected = selectedId === opt.id
            const isThisCorrect = opt.id === q.target.id

            let cls = 'bg-[#FAF8F5] hover:bg-[#F3EFE8] border-[#E7E2D8] text-[#1E293B]'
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
                  <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0" />
                )}
                {isAnswered && isThisSelected && !isThisCorrect && (
                  <XCircle className="w-5 h-5 text-[#EF4444] shrink-0" />
                )}
              </button>
            )
          })}
        </div>

        {isAnswered && (
          <div className="mt-4 pt-4 border-t border-[#F1EDE6]">
            <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
              <div
                className={`text-sm font-bold ${
                  isCorrect ? 'text-[#059669]' : 'text-[#DC2626]'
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
                className="px-4 py-2 rounded-xl bg-[#2B3A67] hover:bg-[#1E293B] text-white font-semibold text-sm transition cursor-pointer shadow-xs shrink-0"
              >
                {index + 1 < questions.length ? 'Câu tiếp theo →' : 'Xem kết quả'}
              </button>
            </div>

            <div className="rounded-xl bg-[#FFFBEB] border border-[#FDE68A] px-3.5 py-2.5 text-xs sm:text-sm text-[#78350F] mb-2.5">
              <span className="font-bold text-[#B45309] inline-flex items-center gap-1 mr-1.5">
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
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#FAF8F5] border border-[#E7E2D8] hover:border-[#2B3A67] text-xs cursor-pointer"
                >
                  <span className="font-jp font-bold text-[#1E293B]">{rw.word}</span>
                  <span className="font-jp text-[#64748B]">({rw.reading})</span>
                  <span className="text-[#D94F3D] font-medium">{rw.meaning}</span>
                  <Volume2 className="w-3 h-3 text-[#2B3A67]" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
