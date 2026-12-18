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
      <div className="notion-card p-12 text-center text-[var(--ink-secondary)]">
        Bài học này chưa có từ vựng để lật thẻ.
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
          Tuyệt vời! Bạn đã thuộc tất cả từ vựng bài này 🎉
        </h3>
        <p className="text-sm text-[var(--ink-secondary)] mb-5">
          Tắt bộ lọc "Chưa thuộc" để ôn lại toàn bộ bộ thẻ.
        </p>
        <button
          onClick={() => setOnlyUnmastered(false)}
          className="px-4 py-2 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold transition cursor-pointer"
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
        <div className="text-sm font-semibold text-[var(--ink-secondary)]">
          Thẻ <span className="text-[var(--ink-primary)] tabular-nums">{safeIndex + 1}</span> / {cards.length}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSlowMode((s) => !s)}
            className={`px-3 py-1.5 rounded-[8px] text-xs font-semibold border transition cursor-pointer ${
              slowMode
                ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]'
                : 'bg-[var(--surface-card)] border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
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
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] text-xs font-semibold border transition cursor-pointer ${
              onlyUnmastered
                ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]'
                : 'bg-[var(--surface-card)] border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <Filter className="w-3.5 h-3.5" />
            Chỉ từ chưa thuộc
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

      {/* 3D Flip Card — Notion Focus Stage */}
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
          <div className="absolute inset-0 backface-hidden notion-focus-stage rounded-[12px] p-7 sm:p-10 flex flex-col items-center justify-between">
            <div className="w-full flex items-center justify-between">
              <span className="text-xs font-medium text-[var(--ink-tertiary)]">
                Mặt trước · Chạm để lật
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  speakJapanese(currentHiragana || current.kanji, slowMode ? 0.7 : 0.95)
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[var(--accent-soft)] hover:brightness-95 text-[var(--accent)] text-xs font-semibold transition cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Nghe (A)
              </button>
            </div>

            <div className="flex flex-col items-center text-center my-auto">
              {showIllustration && (
                <StickerImage
                  sticker={current.sticker}
                  alt={current.meaning}
                  wordHints={[current.id, current.kanji, currentHiragana]}
                  size="xl"
                  className="mb-4"
                />
              )}
              <div className="font-jp text-4xl sm:text-5xl font-bold text-[var(--ink-primary)] tracking-[-0.025em] mb-2">
                {current.kanji}
              </div>
              {currentHiragana && currentHiragana !== current.kanji && (
                <div className="font-jp text-lg text-[var(--ink-secondary)] font-medium">
                  {currentHiragana}
                </div>
              )}
              {showRomaji && currentRomaji && (
                <div className="text-sm text-[var(--ink-tertiary)] mt-1">
                  {currentRomaji}
                </div>
              )}
            </div>

            <div className="text-xs text-[var(--ink-tertiary)] flex items-center gap-1.5">
              <RotateCcw className="w-3.5 h-3.5" />
              Space hoặc chạm thẻ để lật
            </div>
          </div>

          {/* BACK */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 notion-focus-stage rounded-[12px] p-7 sm:p-9 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                {showIllustration && (
                  <StickerImage
                    sticker={current.sticker}
                    alt={current.meaning}
                    wordHints={[current.id, current.kanji, currentHiragana]}
                    size="sm"
                  />
                )}
                <div>
                  <div className="font-jp font-bold text-lg text-[var(--ink-primary)] leading-tight">
                    {current.kanji}
                  </div>
                  <div className="font-jp text-xs text-[var(--ink-secondary)]">
                    {currentHiragana}
                    {showRomaji && currentRomaji ? ` (${currentRomaji})` : ''}
                  </div>
                </div>
              </div>
              <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-[var(--surface-subtle)] text-[var(--ink-secondary)]">
                {current.example.grammarPoint}
              </span>
            </div>

            <div className="text-center my-2">
              <div className="font-display text-2xl sm:text-3xl font-bold text-[var(--accent)] tracking-[-0.02em]">
                {current.meaning}
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border-subtle)] space-y-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium text-[var(--ink-tertiary)]">Ví dụ</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    speakJapanese(current.example.japanese, slowMode ? 0.7 : 0.95)
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-[8px] bg-[var(--accent-soft)] hover:brightness-95 text-[var(--accent)] text-xs font-semibold transition cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Đọc câu
                </button>
              </div>
              <div className="font-jp text-base sm:text-lg font-semibold text-[var(--ink-primary)]">
                {current.example.japanese}
              </div>
              <div className="font-jp text-xs text-[var(--ink-secondary)]">
                {current.example.reading}
              </div>
              {showRomaji && current.example.reading && (
                <div className="text-[11px] text-[var(--ink-tertiary)]">
                  {kanaToRomaji(current.example.reading)}
                </div>
              )}
              <div className="text-sm text-[var(--ink-secondary)] pt-1.5">
                {current.example.vietnamese}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation & Mastery Bar — Symmetric Equal Sizing Across All Devices */}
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
          title="Phím tắt: 1"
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
          title="Phím tắt: 2"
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
