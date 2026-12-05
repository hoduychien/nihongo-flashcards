import { useEffect, useMemo, useState } from 'react'
import { CheckCircle2, Flame, RotateCcw, Trophy, Volume2, XCircle } from 'lucide-react'
import type { VocabItem } from '../types/vocab'
import { StickerImage } from './StickerImage'
import { prefetchJapanese, speakJapanese } from '../utils/speech'
import { getVocabReadings, kanaToRomaji } from '../utils/romaji'

interface QuizModeProps {
  vocab: VocabItem[]
  showIllustration?: boolean
  showRomaji?: boolean
  onMarkMastered: (vocabId: string, value: boolean) => void
}

type QuizDirection = 'jp-to-vi' | 'vi-to-jp'

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function QuizMode({
  vocab,
  showIllustration = true,
  showRomaji = true,
  onMarkMastered,
}: QuizModeProps) {
  const [direction, setDirection] = useState<QuizDirection>('jp-to-vi')
  const [seed, setSeed] = useState(0)
  const [index, setIndex] = useState(0)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)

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

  if (vocab.length < 4) {
    return (
      <div className="rounded-3xl bg-white border border-[#E7E2D8] p-12 text-center text-[#64748B]">
        Cần ít nhất 4 từ vựng trong bài học để tạo bài kiểm tra trắc nghiệm.
      </div>
    )
  }

  const restart = (newDir?: QuizDirection) => {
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
  const isAnswered = selectedId !== null
  const isCorrect = selectedId === q.target.id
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

  const handleNext = () => {
    setSelectedId(null)
    setIndex((i) => i + 1)
  }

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

        <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-[#E2DCD0]">
          <button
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

      {/* Question Card */}
      <div className="rounded-3xl bg-white border border-[#E7E2D8] p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col items-center text-center mb-7">
          {showIllustration && (
            <div className="w-16 h-16 rounded-2xl bg-[#FAF8F5] border border-[#EDE8DF] flex items-center justify-center p-2.5 mb-4">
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

        {/* Options */}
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

        {/* Feedback & Example Sentence */}
        {isAnswered && (
          <div className="mt-6 pt-5 border-t border-[#F1EDE6]">
            <div
              className={`text-sm font-bold mb-2 ${
                isCorrect ? 'text-[#059669]' : 'text-[#DC2626]'
              }`}
            >
              {isCorrect ? 'Chính xác! 🎉' : `Chưa đúng — Đáp án: ${q.target.kanji} (${q.target.meaning})`}
            </div>
            <div className="rounded-xl bg-[#FAF8F5] p-3.5 text-sm mb-4">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#FAF3E8] text-[#B45309]">
                  {q.target.example.grammarPoint}
                </span>
                <button
                  onClick={() => speakJapanese(q.target.example.japanese)}
                  className="text-xs text-[#2B3A67] font-semibold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Nghe ví dụ
                </button>
              </div>
              <div className="font-jp font-semibold text-[#1E293B]">
                {q.target.example.japanese}
              </div>
              {showRomaji && q.target.example.reading && (
                <div className="text-[11px] italic text-[#94A3B8] mt-0.5">
                  {kanaToRomaji(q.target.example.reading)}
                </div>
              )}
              <div className="text-xs text-[#64748B] mt-0.5">{q.target.example.vietnamese}</div>
            </div>

            <button
              onClick={handleNext}
              className="w-full py-3 rounded-xl bg-[#2B3A67] hover:bg-[#1E293B] text-white font-semibold text-sm transition cursor-pointer"
            >
              {index + 1 < questions.length ? 'Câu tiếp theo →' : 'Xem kết quả'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
