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
      } else if (e.key === '1' && current) {
        onToggleMastered(current.id, false)
        goNext()
      } else if (e.key === '2' && current) {
        onToggleMastered(current.id, true)
        goNext()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [goNext, goPrev, current, slowMode, onToggleMastered])

  if (vocab.length === 0) {
    return (
      <div className="rounded-3xl bg-[#FFFDF9] border border-[#DDD4C3] p-12 text-center text-[#5B554C]">
        Bài học này chưa có từ vựng để lật thẻ.
      </div>
    )
  }

  if (cards.length === 0) {
    return (
      <div className="rounded-3xl bg-[#FFFDF9] border border-[#DDD4C3] p-12 text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[#EEF5F0] flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8 text-[#4A7C59]" />
        </div>
        <h3 className="text-lg font-bold text-[#1F1C18] mb-1">
          Tuyệt vời! Bạn đã thuộc tất cả từ vựng bài này 🎉
        </h3>
        <p className="text-sm text-[#5B554C] mb-5">
          Tắt bộ lọc "Chưa thuộc" để ôn lại toàn bộ bộ thẻ.
        </p>
        <button
          onClick={() => setOnlyUnmastered(false)}
          className="px-4 py-2 rounded-xl bg-[#C83E2B] text-white text-sm font-semibold cursor-pointer"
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
        <div className="text-sm font-semibold text-[#5B554C]">
          Thẻ <span className="text-[#1F1C18]">{safeIndex + 1}</span> / {cards.length}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSlowMode((s) => !s)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
              slowMode
                ? 'bg-[#EDF2F8] border-[#C8D6E8] text-[#1F3A5F]'
                : 'bg-[#FFFDF9] border-[#DDD4C3] text-[#5B554C] hover:text-[#1F1C18]'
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
                ? 'bg-[#FBF4E4] border-[#E9D5A3] text-[#7A4F0F]'
                : 'bg-[#FFFDF9] border-[#DDD4C3] text-[#5B554C] hover:text-[#1F1C18]'
            }`}
          >
            <Filter className="w-3.5 h-3.5" />
            Chỉ từ chưa thuộc
          </button>

          <button
            onClick={handleShuffle}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#FFFDF9] border border-[#DDD4C3] text-[#5B554C] hover:text-[#1F1C18] transition cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Trộn thẻ
          </button>
        </div>
      </div>

      {/* 3D Flip Card */}
      <div
        onClick={() => setIsFlipped((f) => !f)}
        className="perspective-1000 w-full h-[340px] sm:h-[365px] cursor-pointer select-none"
      >
        <div
          className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* FRONT — Japanese Washi Karuta Stationery Card */}
          <div className="absolute inset-0 backface-hidden rounded-3xl washi-karuta bg-kumiko p-7 sm:p-10 flex flex-col items-center justify-between">
            <div className="w-full flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8A8275] flex items-center gap-2">
                <span className="jp-hanko text-[10px] font-bold leading-none px-1 py-0.5 rounded-[2px]">
                  表
                </span>
                Mặt trước • Nhấn để lật
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  speakJapanese(currentHiragana || current.kanji, slowMode ? 0.7 : 0.95)
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F7F3EA] hover:bg-[#FBF4E4] text-[#1F3A5F] text-xs font-semibold border border-[#DDD4C3] transition cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                Nghe (A)
              </button>
            </div>

            <div className="flex flex-col items-center text-center my-auto">
              {showIllustration && (
                <div className="w-22 h-22 rounded-2xl bg-[#F7F3EA] border border-[#E5DEC9] flex items-center justify-center p-3 mb-5">
                  <StickerImage sticker={current.sticker} alt={current.meaning} size="lg" />
                </div>
              )}
              <div className="font-mincho text-4xl sm:text-5xl font-bold text-[#1F1C18] tracking-wide mb-2">
                {current.kanji}
              </div>
              {currentHiragana && currentHiragana !== current.kanji && (
                <div className="font-jp text-lg text-[#5B554C] font-medium">
                  {currentHiragana}
                </div>
              )}
              {showRomaji && currentRomaji && (
                <div className="text-sm text-[#8A8275] font-medium mt-1">
                  {currentRomaji}
                </div>
              )}
            </div>

            <div className="text-xs text-[#8A8275] flex items-center gap-1.5">
              <RotateCcw className="w-3.5 h-3.5" />
              Nhấn Space hoặc chạm vào thẻ để xem nghĩa & ví dụ ngữ pháp
            </div>
          </div>

          {/* BACK — Vermilion-accented Washi Back */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl washi-karuta border-[#C83E2B]/40 p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                {showIllustration && (
                  <StickerImage sticker={current.sticker} alt={current.meaning} size="sm" />
                )}
                <div>
                  <div className="font-mincho font-bold text-lg text-[#1F1C18] leading-tight">
                    {current.kanji}
                  </div>
                  <div className="font-jp text-xs text-[#5B554C]">
                    {currentHiragana}
                    {showRomaji && currentRomaji ? ` (${currentRomaji})` : ''}
                  </div>
                </div>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded bg-[#FBF4E4] text-[#8E5D12] border border-[#E9D5A3]">
                {current.example.grammarPoint}
              </span>
            </div>

            <div className="text-center my-3">
              <div className="text-[11px] uppercase tracking-[0.14em] text-[#8A8275] font-semibold mb-1">
                Nghĩa tiếng Việt
              </div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-[#C83E2B]">
                {current.meaning}
              </div>
            </div>

            <div className="rounded-2xl bg-[#FFFDF9] border border-[#DDD4C3] p-4">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#1F3A5F]">
                  Ví dụ câu áp dụng ngữ pháp
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    speakJapanese(current.example.japanese, slowMode ? 0.7 : 0.95)
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F7F3EA] hover:bg-[#FBF4E4] text-[#1F3A5F] text-xs font-semibold transition cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Đọc câu
                </button>
              </div>
              <div className="font-jp text-base sm:text-lg font-semibold text-[#1F1C18]">
                {current.example.japanese}
              </div>
              <div className="font-jp text-xs text-[#5B554C] mt-0.5">
                {current.example.reading}
              </div>
              {showRomaji && current.example.reading && (
                <div className="text-[11px] italic text-[#8A8275] mt-0.5">
                  {kanaToRomaji(current.example.reading)}
                </div>
              )}
              <div className="text-sm text-[#3D3831] mt-2 pt-2 border-t border-[#EFE9DC]">
                {current.example.vietnamese}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation & Mastery Buttons */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5">
        <button
          onClick={goPrev}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FFFDF9] border border-[#DDD4C3] hover:bg-[#F7F3EA] text-sm font-semibold text-[#3D3831] transition cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          Trước
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              onToggleMastered(current.id, false)
              goNext()
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FDF1EE] hover:bg-[#FAE3DC] text-[#9F2B1C] border border-[#F2C9C0] text-sm font-semibold transition cursor-pointer"
            title="Phím tắt: 1"
          >
            <XCircle className="w-4 h-4" />
            <span>Chưa thuộc</span>
            <kbd className="hidden sm:inline text-[10px] px-1 py-0.5 rounded bg-white/70 border border-[#F2C9C0] font-mono">1</kbd>
          </button>
          <button
            onClick={() => {
              onToggleMastered(current.id, true)
              goNext()
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold transition cursor-pointer ${
              isCurrentMastered
                ? 'bg-[#3F6A4A] text-white'
                : 'bg-[#EEF5F0] hover:bg-[#DCECE0] text-[#3F6A4A] border border-[#BDD6C4]'
            }`}
            title="Phím tắt: 2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isCurrentMastered ? 'Đã thuộc ✓' : 'Đã thuộc'}</span>
            <kbd className={`hidden sm:inline text-[10px] px-1 py-0.5 rounded font-mono ${isCurrentMastered ? 'bg-white/20 text-white' : 'bg-white/70 border border-[#BDD6C4]'}`}>2</kbd>
          </button>
        </div>

        <button
          onClick={goNext}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FFFDF9] border border-[#DDD4C3] hover:bg-[#F7F3EA] text-sm font-semibold text-[#3D3831] transition cursor-pointer"
        >
          Tiếp
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
