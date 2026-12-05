import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Filter,
  RotateCcw,
  Shuffle,
  Volume2,
  XCircle,
} from 'lucide-react'
import type { VocabItem } from '../types/vocab'
import { StickerImage } from './StickerImage'
import { prefetchJapanese, speakJapanese } from '../utils/speech'
import { getVocabReadings, kanaToRomaji } from '../utils/romaji'

interface FlashcardDeckProps {
  vocab: VocabItem[]
  mastered: Record<string, boolean>
  showIllustration?: boolean
  showRomaji?: boolean
  onToggleMastered: (vocabId: string, value?: boolean) => void
}

export function FlashcardDeck({
  vocab,
  mastered,
  showIllustration = true,
  showRomaji = true,
  onToggleMastered,
}: FlashcardDeckProps) {
  const [onlyUnmastered, setOnlyUnmastered] = useState(false)
  const [deckOrder, setDeckOrder] = useState<string[]>(() => vocab.map((v) => v.id))
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [slowMode, setSlowMode] = useState(false)

  useEffect(() => {
    setDeckOrder(vocab.map((v) => v.id))
    setCurrentIndex(0)
    setIsFlipped(false)
  }, [vocab])

  const cards = useMemo(() => {
    const map = new Map(vocab.map((v) => [v.id, v]))
    const ordered = deckOrder.map((id) => map.get(id)).filter((v): v is VocabItem => Boolean(v))
    if (onlyUnmastered) {
      return ordered.filter((v) => !mastered[v.id])
    }
    return ordered
  }, [vocab, deckOrder, onlyUnmastered, mastered])

  const safeIndex = Math.min(currentIndex, Math.max(0, cards.length - 1))
  const current = cards[safeIndex]

  // Prefetch current card word + example + next card word for 0ms instant playback
  useEffect(() => {
    if (!current) return
    const nextCard = cards[(safeIndex + 1) % cards.length]
    const curReading = getVocabReadings(current.kanji, current.hiragana).cleanHiragana
    const nextReading = nextCard
      ? getVocabReadings(nextCard.kanji, nextCard.hiragana).cleanHiragana
      : undefined
    prefetchJapanese([
      curReading || current.kanji,
      current.example.japanese,
      nextReading || nextCard?.kanji,
    ])
  }, [current, cards, safeIndex])

  const goNext = useCallback(() => {
    if (cards.length === 0) return
    setIsFlipped(false)
    setCurrentIndex((i) => (i + 1) % cards.length)
  }, [cards.length])

  const goPrev = useCallback(() => {
    if (cards.length === 0) return
    setIsFlipped(false)
    setCurrentIndex((i) => (i - 1 + cards.length) % cards.length)
  }, [cards.length])

  const handleShuffle = () => {
    const ids = [...deckOrder]
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[ids[i], ids[j]] = [ids[j], ids[i]]
    }
    setDeckOrder(ids)
    setCurrentIndex(0)
    setIsFlipped(false)
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      if (e.code === 'Space') {
        e.preventDefault()
        setIsFlipped((f) => !f)
      } else if (e.key === 'ArrowRight') {
        goNext()
      } else if (e.key === 'ArrowLeft') {
        goPrev()
      } else if (e.key.toLowerCase() === 'a' && current) {
        const { cleanHiragana } = getVocabReadings(current.kanji, current.hiragana)
        speakJapanese(cleanHiragana || current.kanji, slowMode ? 0.7 : 0.95)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [goNext, goPrev, current, slowMode])

  if (vocab.length === 0) {
    return (
      <div className="rounded-3xl bg-white border border-[#E7E2D8] p-12 text-center text-[#64748B]">
        Bài học này chưa có từ vựng để lật thẻ.
      </div>
    )
  }

  if (cards.length === 0) {
    return (
      <div className="rounded-3xl bg-white border border-[#E7E2D8] p-12 text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[#ECFDF5] flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8 text-[#10B981]" />
        </div>
        <h3 className="text-lg font-bold text-[#1E293B] mb-1">
          Tuyệt vời! Bạn đã thuộc tất cả từ vựng bài này 🎉
        </h3>
        <p className="text-sm text-[#64748B] mb-5">
          Tắt bộ lọc "Chưa thuộc" để ôn lại toàn bộ bộ thẻ.
        </p>
        <button
          onClick={() => setOnlyUnmastered(false)}
          className="px-4 py-2 rounded-xl bg-[#D94F3D] text-white text-sm font-semibold cursor-pointer"
        >
          Xem lại toàn bộ thẻ
        </button>
      </div>
    )
  }

  const isCurrentMastered = Boolean(mastered[current.id])
  const { cleanHiragana: currentHiragana, romaji: currentRomaji } = getVocabReadings(
    current.kanji,
    current.hiragana,
  )

  return (
    <div className="max-w-2xl mx-auto">
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="text-sm font-semibold text-[#475569]">
          Thẻ <span className="text-[#1E293B]">{safeIndex + 1}</span> / {cards.length}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSlowMode((s) => !s)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
              slowMode
                ? 'bg-[#EEF2FF] border-[#C7D2FE] text-[#4338CA]'
                : 'bg-white border-[#E2DCD0] text-[#64748B] hover:text-[#1E293B]'
            }`}
          >
            Tốc độ: {slowMode ? '0.7x (Chậm)' : '1.0x'}
          </button>

          <button
            onClick={() => {
              setOnlyUnmastered((v) => !v)
              setCurrentIndex(0)
              setIsFlipped(false)
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
              onlyUnmastered
                ? 'bg-[#FEF3C7] border-[#FDE68A] text-[#92400E]'
                : 'bg-white border-[#E2DCD0] text-[#64748B] hover:text-[#1E293B]'
            }`}
          >
            <Filter className="w-3.5 h-3.5" />
            Chỉ từ chưa thuộc
          </button>

          <button
            onClick={handleShuffle}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white border border-[#E2DCD0] text-[#64748B] hover:text-[#1E293B] transition cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Trộn thẻ
          </button>
        </div>
      </div>

      {/* 3D Flip Card */}
      <div
        onClick={() => setIsFlipped((f) => !f)}
        className="perspective-1000 w-full h-[380px] sm:h-[410px] cursor-pointer select-none"
      >
        <div
          className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* FRONT */}
          <div className="absolute inset-0 backface-hidden rounded-3xl bg-white border border-[#E7E2D8] shadow-[0_12px_36px_rgba(30,41,59,0.06)] p-7 sm:p-10 flex flex-col items-center justify-between">
            <div className="w-full flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                Mặt trước • Nhấn để lật
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  speakJapanese(currentHiragana || current.kanji, slowMode ? 0.7 : 0.95)
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF8F5] hover:bg-[#FAF3E8] text-[#2B3A67] text-xs font-semibold border border-[#E7E2D8] transition cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                Nghe (A)
              </button>
            </div>

            <div className="flex flex-col items-center text-center my-auto">
              {showIllustration && (
                <div className="w-24 h-24 rounded-3xl bg-[#FAF8F5] border border-[#EDE8DF] flex items-center justify-center p-3 mb-5">
                  <StickerImage sticker={current.sticker} alt={current.meaning} size="lg" />
                </div>
              )}
              <div className="font-jp text-4xl sm:text-5xl font-bold text-[#1E293B] tracking-wide mb-2">
                {current.kanji}
              </div>
              {currentHiragana && currentHiragana !== current.kanji && (
                <div className="font-jp text-lg text-[#64748B] font-medium">
                  {currentHiragana}
                </div>
              )}
              {showRomaji && currentRomaji && (
                <div className="text-sm text-[#94A3B8] font-medium mt-1">
                  {currentRomaji}
                </div>
              )}
            </div>

            <div className="text-xs text-[#94A3B8] flex items-center gap-1.5">
              <RotateCcw className="w-3.5 h-3.5" />
              Nhấn Space hoặc chạm vào thẻ để xem nghĩa & ví dụ ngữ pháp
            </div>
          </div>

          {/* BACK */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-[#FFFDF9] border-2 border-[#D94F3D]/30 shadow-[0_12px_36px_rgba(30,41,59,0.08)] p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                {showIllustration && (
                  <StickerImage sticker={current.sticker} alt={current.meaning} size="sm" />
                )}
                <div>
                  <div className="font-jp font-bold text-lg text-[#1E293B] leading-tight">
                    {current.kanji}
                  </div>
                  <div className="font-jp text-xs text-[#64748B]">
                    {currentHiragana}
                    {showRomaji && currentRomaji ? ` (${currentRomaji})` : ''}
                  </div>
                </div>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#FAF3E8] text-[#B45309] border border-[#EFE2CE]">
                {current.example.grammarPoint}
              </span>
            </div>

            <div className="text-center my-3">
              <div className="text-xs uppercase tracking-wider text-[#94A3B8] font-semibold mb-1">
                Nghĩa tiếng Việt
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-[#D94F3D]">
                {current.meaning}
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-[#E7E2D8] p-4">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#2B3A67]">
                  Ví dụ câu áp dụng ngữ pháp
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    speakJapanese(current.example.japanese, slowMode ? 0.7 : 0.95)
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF8F5] hover:bg-[#FAF3E8] text-[#2B3A67] text-xs font-semibold transition cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Đọc câu
                </button>
              </div>
              <div className="font-jp text-base sm:text-lg font-semibold text-[#1E293B]">
                {current.example.japanese}
              </div>
              <div className="font-jp text-xs text-[#64748B] mt-0.5">
                {current.example.reading}
              </div>
              {showRomaji && current.example.reading && (
                <div className="text-[11px] italic text-[#94A3B8] mt-0.5">
                  {kanaToRomaji(current.example.reading)}
                </div>
              )}
              <div className="text-sm text-[#334155] mt-2 pt-2 border-t border-[#F1EDE6]">
                {current.example.vietnamese}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation & Mastery Buttons */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={goPrev}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-[#E2DCD0] hover:bg-[#FAF8F5] text-sm font-semibold text-[#334155] transition cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          Trước
        </button>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => {
              onToggleMastered(current.id, false)
              goNext()
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#B91C1C] border border-[#FECACA] text-sm font-semibold transition cursor-pointer"
          >
            <XCircle className="w-4 h-4" />
            Chưa thuộc
          </button>
          <button
            onClick={() => {
              onToggleMastered(current.id, true)
              goNext()
            }}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer ${
              isCurrentMastered
                ? 'bg-[#059669] text-white'
                : 'bg-[#ECFDF5] hover:bg-[#D1FAE5] text-[#047857] border border-[#A7F3D0]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isCurrentMastered ? 'Đã thuộc ✓' : 'Đánh dấu đã thuộc'}
          </button>
        </div>

        <button
          onClick={goNext}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-[#E2DCD0] hover:bg-[#FAF8F5] text-sm font-semibold text-[#334155] transition cursor-pointer"
        >
          Tiếp
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
