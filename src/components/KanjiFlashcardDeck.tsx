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
      <div className="notion-card p-12 text-center text-[var(--ink-secondary)]">
        Không có chữ Kanji nào trong bộ lọc hiện tại.
      </div>
    )
  }

  if (cards.length === 0) {
    return (
      <div className="notion-card p-12 text-center">
        <div className="w-14 h-14 mx-auto mb-4 rounded-[12px] bg-[var(--success-soft)] flex items-center justify-center">
          <CheckCircle2 className="w-7 h-7 text-[var(--success)]" />
        </div>
        <h3 className="text-lg font-bold text-[var(--ink-primary)] mb-1">
          Xuất sắc! Bạn đã thuộc tất cả chữ Kanji trong nhóm này 🎉
        </h3>
        <button
          onClick={() => setOnlyUnmastered(false)}
          className="mt-4 px-4 py-2 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold transition cursor-pointer"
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
        <div className="text-sm font-semibold text-[var(--ink-secondary)]">
          Thẻ <span className="text-[var(--ink-primary)] tabular-nums">{safeIndex + 1}</span> / {cards.length}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setOnlyUnmastered((v) => !v)
              setCurrentIndex(0)
              setIsFlipped(false)
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] text-xs font-semibold border transition cursor-pointer ${
              onlyUnmastered
                ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]'
                : 'bg-[var(--surface-card)] border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <Filter className="w-3.5 h-3.5" />
            Chỉ chữ chưa thuộc
          </button>
          <button
            onClick={handleShuffle}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] text-xs font-semibold bg-[var(--surface-card)] border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition cursor-pointer"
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
          {/* FRONT */}
          <div className="absolute inset-0 backface-hidden notion-focus-stage rounded-[12px] p-7 sm:p-10 flex flex-col items-center justify-between">
            <div className="w-full flex items-center justify-between">
              <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-[var(--surface-subtle)] text-[var(--ink-secondary)]">
                {current.category}
              </span>
              <span className="text-xs font-medium text-[var(--ink-tertiary)]">
                Mặt trước · Kanji
              </span>
            </div>

            {/* Kanji in clean writing grid box */}
            <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-[12px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] flex items-center justify-center">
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
          <div className="absolute inset-0 backface-hidden rotate-y-180 notion-focus-stage rounded-[12px] p-6 sm:p-7 flex flex-col justify-between overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-16 h-16 rounded-[10px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] flex items-center justify-center font-mincho text-4xl font-bold text-[var(--ink-primary)] shrink-0">
                  {current.kanji}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[var(--accent)] text-white">
                      {current.hanViet}
                    </span>
                    <span className="text-lg font-bold text-[var(--accent)]">{current.meaning}</span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                    <span className="text-[var(--ink-secondary)]">
                      <strong className="text-[var(--ink-primary)]">On:</strong>{' '}
                      <span className="font-jp">{current.onyomi}</span>
                    </span>
                    <span className="text-[var(--ink-secondary)]">
                      <strong className="text-[var(--ink-primary)]">Kun:</strong>{' '}
                      <span className="font-jp">{current.kunyomi}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Mnemonic */}
            <div className="rounded-[8px] bg-[var(--warning-soft)] border border-[var(--border-subtle)] p-3.5 my-3">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--ink-primary)] mb-1">
                <Lightbulb className="w-3.5 h-3.5 text-[var(--warning)]" />
                Cách nhớ • {current.components}
              </div>
              <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                {current.mnemonic}
              </p>
            </div>

            {/* Related Words */}
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-tertiary)] mb-2">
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
                    className="text-left rounded-[8px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] hover:border-[var(--accent)] p-2.5 transition cursor-pointer group"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-jp font-bold text-sm text-[var(--ink-primary)]">{rw.word}</span>
                      <Volume2 className="w-3.5 h-3.5 text-[var(--ink-tertiary)] group-hover:text-[var(--accent)]" />
                    </div>
                    <div className="font-jp text-[11px] text-[var(--ink-secondary)]">{rw.reading}</div>
                    <div className="text-xs font-medium text-[var(--accent)] mt-0.5">{rw.meaning}</div>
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
          className="order-3 sm:order-1 min-h-11 w-full bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:bg-[var(--surface-subtle)] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-[8px] text-sm font-medium text-[var(--ink-primary)] whitespace-nowrap transition cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 shrink-0" />
          <span>Trước</span>
        </button>

        <button
          onClick={() => {
            onToggleMastered(current.id, false)
            goNext()
          }}
          className="order-1 sm:order-2 min-h-11 w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-[8px] bg-[var(--danger-soft)] hover:brightness-95 text-[var(--danger)] text-sm font-semibold whitespace-nowrap transition cursor-pointer"
        >
          <XCircle className="w-4 h-4 shrink-0" />
          <span>Chưa thuộc</span>
        </button>

        <button
          onClick={() => {
            onToggleMastered(current.id, true)
            goNext()
          }}
          className={`order-2 sm:order-3 min-h-11 w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-[8px] text-sm font-semibold whitespace-nowrap transition cursor-pointer ${
            isCurrentMastered
              ? 'bg-[var(--success)] text-white'
              : 'bg-[var(--success-soft)] hover:brightness-95 text-[var(--success)]'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{isCurrentMastered ? 'Đã thuộc ✓' : 'Đã thuộc'}</span>
        </button>

        <button
          onClick={goNext}
          className="order-4 sm:order-4 min-h-11 w-full bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:bg-[var(--surface-subtle)] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-[8px] text-sm font-medium text-[var(--ink-primary)] whitespace-nowrap transition cursor-pointer"
        >
          <span>Tiếp</span>
          <ChevronRight className="w-4 h-4 shrink-0" />
        </button>
      </div>
    </div>
  )
}
