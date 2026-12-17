import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Filter,
  Lightbulb,
  RotateCcw,
  Shuffle,
  Volume2,
  XCircle,
} from 'lucide-react'
import type { KanjiItem } from '../types/kanji'
import { speakJapanese } from '../utils/speech'

interface KanjiFlashcardDeckProps {
  items: KanjiItem[]
  mastered: Record<string, boolean>
  onToggleMastered: (id: string, value?: boolean) => void
}

export function KanjiFlashcardDeck({
  items,
  mastered,
  onToggleMastered,
}: KanjiFlashcardDeckProps) {
  const [onlyUnmastered, setOnlyUnmastered] = useState(false)
  const [deckOrder, setDeckOrder] = useState<string[]>(() => items.map((k) => k.id))
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)

  useEffect(() => {
    setDeckOrder(items.map((k) => k.id))
    setCurrentIndex(0)
    setIsFlipped(false)
  }, [items])

  const cards = useMemo(() => {
    const map = new Map(items.map((k) => [k.id, k]))
    const ordered = deckOrder.map((id) => map.get(id)).filter((k): k is KanjiItem => Boolean(k))
    return onlyUnmastered ? ordered.filter((k) => !mastered[k.id]) : ordered
  }, [items, deckOrder, onlyUnmastered, mastered])

  const safeIndex = Math.min(currentIndex, Math.max(0, cards.length - 1))
  const current = cards[safeIndex]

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
        const firstWord = current.relatedWords[0]?.word || current.kanji
        speakJapanese(firstWord)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [goNext, goPrev, current])

  if (items.length === 0) {
    return (
      <div className="rounded-3xl bg-[#FFFDF9] border border-[#DDD4C3] p-12 text-center text-[#5B554C]">
        Không có chữ Kanji nào trong bộ lọc hiện tại.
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
          Xuất sắc! Bạn đã thuộc tất cả chữ Kanji trong nhóm này 🎉
        </h3>
        <button
          onClick={() => setOnlyUnmastered(false)}
          className="mt-4 px-4 py-2 rounded-xl bg-[#1F3A5F] text-white text-sm font-semibold cursor-pointer"
        >
          Ôn lại toàn bộ thẻ
        </button>
      </div>
    )
  }

  const isCurrentMastered = Boolean(mastered[current.id])

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="text-sm font-semibold text-[#5B554C]">
          Thẻ <span className="text-[#1F1C18]">{safeIndex + 1}</span> / {cards.length}
        </div>
        <div className="flex items-center gap-2">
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
            Chỉ chữ chưa thuộc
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

      {/* 3D Card */}
      <div
        onClick={() => setIsFlipped((f) => !f)}
        className="perspective-1000 w-full h-[430px] sm:h-[450px] cursor-pointer select-none"
      >
        <div
          className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* FRONT — Clean Apple Focus Card */}
          <div className="absolute inset-0 backface-hidden rounded-[28px] apple-card-focus p-7 sm:p-10 flex flex-col items-center justify-between">
            <div className="w-full flex items-center justify-between">
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-[var(--surface-subtle)] text-[var(--ink-secondary)]">
                {current.category}
              </span>
              <span className="text-xs font-medium text-[var(--ink-tertiary)]">
                Mặt trước · Kanji
              </span>
            </div>

            {/* Kanji in clean writing grid box */}
            <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-default)] flex items-center justify-center">
              <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-[var(--border-strong)] pointer-events-none" />
              <div className="absolute inset-y-0 left-1/2 border-l border-dashed border-[var(--border-strong)] pointer-events-none" />
              <span className="relative font-mincho text-8xl sm:text-9xl font-bold text-[var(--ink-primary)] leading-none">
                {current.kanji}
              </span>
            </div>

            <div className="text-xs text-[var(--ink-tertiary)] flex items-center gap-1.5">
              <RotateCcw className="w-3.5 h-3.5" />
              Nhấn Space hoặc chạm thẻ để xem Hán Việt & cách nhớ
            </div>
          </div>

          {/* BACK */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-[28px] apple-card-focus p-6 sm:p-7 flex flex-col justify-between overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-16 h-16 rounded-2xl bg-[#F7F3EA] border border-[#DDD4C3] flex items-center justify-center font-mincho text-4xl font-bold text-[#1F1C18] shrink-0">
                  {current.kanji}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#1F3A5F] text-white">
                      {current.hanViet}
                    </span>
                    <span className="text-lg font-bold text-[#C83E2B]">{current.meaning}</span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                    <span className="text-[#5B554C]">
                      <strong className="text-[#1F1C18]">On:</strong>{' '}
                      <span className="font-jp">{current.onyomi}</span>
                    </span>
                    <span className="text-[#5B554C]">
                      <strong className="text-[#1F1C18]">Kun:</strong>{' '}
                      <span className="font-jp">{current.kunyomi}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Mnemonic */}
            <div className="rounded-2xl bg-[#FCF7EB] border border-[#E9D5A3] p-3.5 my-3">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#8E5D12] mb-1">
                <Lightbulb className="w-3.5 h-3.5" />
                Cách nhớ • {current.components}
              </div>
              <p className="text-xs sm:text-sm text-[#6B4410] leading-relaxed">
                {current.mnemonic}
              </p>
            </div>

            {/* Related Words */}
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#5B554C] mb-2">
                Từ vựng liên quan
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {current.relatedWords.map((rw, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      speakJapanese(rw.word)
                    }}
                    className="text-left rounded-xl bg-[#FFFDF9] border border-[#DDD4C3] hover:border-[#1F3A5F] p-2.5 transition cursor-pointer group"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-jp font-bold text-sm text-[#1F1C18]">{rw.word}</span>
                      <Volume2 className="w-3.5 h-3.5 text-[#8A8275] group-hover:text-[#1F3A5F]" />
                    </div>
                    <div className="font-jp text-[11px] text-[#5B554C]">{rw.reading}</div>
                    <div className="text-xs font-medium text-[#C83E2B] mt-0.5">{rw.meaning}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls — Symmetric Equal Sizing Across All Devices */}
      <div className="mt-5 grid grid-cols-2 sm:grid-cols-[7.25rem_minmax(0,1fr)_minmax(0,1fr)_7.25rem] gap-2.5 items-stretch">
        <button
          onClick={goPrev}
          className="order-3 sm:order-1 min-h-11 w-full apple-card hover:bg-[var(--surface-subtle)] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-full text-sm font-medium text-[var(--ink-primary)] whitespace-nowrap transition cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 shrink-0" />
          <span>Trước</span>
        </button>

        <button
          onClick={() => {
            onToggleMastered(current.id, false)
            goNext()
          }}
          className="order-1 sm:order-2 min-h-11 w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-full bg-[var(--accent-soft)] hover:bg-[var(--accent)]/15 text-[var(--accent)] text-sm font-semibold whitespace-nowrap transition cursor-pointer"
        >
          <XCircle className="w-4 h-4 shrink-0" />
          <span>Chưa thuộc</span>
        </button>

        <button
          onClick={() => {
            onToggleMastered(current.id, true)
            goNext()
          }}
          className={`order-2 sm:order-3 min-h-11 w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition cursor-pointer ${
            isCurrentMastered
              ? 'bg-[var(--success)] text-white'
              : 'bg-[var(--success-soft)] hover:bg-[var(--success)]/15 text-[var(--success)]'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{isCurrentMastered ? 'Đã thuộc ✓' : 'Đã thuộc'}</span>
        </button>

        <button
          onClick={goNext}
          className="order-4 sm:order-4 min-h-11 w-full apple-card hover:bg-[var(--surface-subtle)] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-full text-sm font-medium text-[var(--ink-primary)] whitespace-nowrap transition cursor-pointer"
        >
          <span>Tiếp</span>
          <ChevronRight className="w-4 h-4 shrink-0" />
        </button>
      </div>
    </div>
  )
}
