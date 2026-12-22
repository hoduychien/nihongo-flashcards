import { useEffect, useMemo, useRef, useState } from 'react'
import {
  CheckCircle2,
  Flame,
  Layers,
  RotateCcw,
  Shuffle,
  Timer,
  Trophy,
  Volume2,
  XCircle,
} from 'lucide-react'
import type { VocabItem } from '../types/vocab'
import { StickerImage } from './StickerImage'
import { prefetchJapanese, speakJapanese } from '../utils/speech'
import { getVocabReadings } from '../utils/romaji'

interface VocabMatchGameProps {
  vocab: VocabItem[]
  mastered: Record<string, boolean>
  showIllustration?: boolean
  showRomaji?: boolean
  onToggleMastered: (vocabId: string, value?: boolean) => void
}

type MatchMode = 'jp-vi' | 'kanji-kana'
type PairCountOption = 6 | 8 | 10

interface MatchTile {
  tileId: string
  pairKey: string
  vocabId: string
  side: 'prompt' | 'answer'
  primaryText: string
  secondaryText?: string
  romajiText?: string
  audioText: string
  sticker?: string
  meaningAlt: string
  kanjiHint?: string
  hiraganaHint?: string
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function normalizeKey(text: string): string {
  return text.trim().toLowerCase().replace(/\s+/g, ' ')
}

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return m > 0 ? `${m}:${String(s).padStart(2, '0')}` : `${s}s`
}

export function VocabMatchGame({
  vocab,
  mastered,
  showIllustration = true,
  showRomaji = true,
  onToggleMastered,
}: VocabMatchGameProps) {
  const [matchMode, setMatchMode] = useState<MatchMode>('jp-vi')
  const [pairCount, setPairCount] = useState<PairCountOption>(6)
  const [onlyUnmastered, setOnlyUnmastered] = useState(false)
  const [round, setRound] = useState(0)
  const [shuffleTick, setShuffleTick] = useState(0)
  const [seenIds, setSeenIds] = useState<Set<string>>(() => new Set())
  const [matchedKeys, setMatchedKeys] = useState<Set<string>>(() => new Set())
  const [selectedTileId, setSelectedTileId] = useState<string | null>(null)
  const [wrongPair, setWrongPair] = useState<[string, string] | null>(null)
  const [mistakes, setMistakes] = useState(0)
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(0)
  const [elapsedSec, setElapsedSec] = useState(0)
  const [started, setStarted] = useState(false)
  const [roundVocab, setRoundVocab] = useState<VocabItem[]>([])
  const wrongTimerRef = useRef<number | null>(null)

  const kanjiKanaEligible = useMemo(
    () =>
      vocab.filter((v) => {
        const { cleanHiragana } = getVocabReadings(v.kanji, v.hiragana)
        return Boolean(cleanHiragana && cleanHiragana !== v.kanji)
      }),
    [vocab],
  )
  const canPlayKanjiKana = kanjiKanaEligible.length >= 2

  const activeMode: MatchMode =
    matchMode === 'kanji-kana' && canPlayKanjiKana ? 'kanji-kana' : 'jp-vi'

  const basePool = useMemo(
    () => (activeMode === 'kanji-kana' ? kanjiKanaEligible : vocab),
    [activeMode, kanjiKanaEligible, vocab],
  )

  const unmasteredPool = useMemo(
    () => basePool.filter((v) => !mastered[v.id]),
    [basePool, mastered],
  )

  const effectiveOnlyUnmastered = onlyUnmastered && unmasteredPool.length >= 2
  const pool = effectiveOnlyUnmastered ? unmasteredPool : basePool

  const resetRoundState = () => {
    if (wrongTimerRef.current !== null) {
      window.clearTimeout(wrongTimerRef.current)
      wrongTimerRef.current = null
    }
    setMatchedKeys(new Set())
    setSelectedTileId(null)
    setWrongPair(null)
    setMistakes(0)
    setStreak(0)
    setBestStreak(0)
    setElapsedSec(0)
    setStarted(false)
  }

  // Pick a fresh unambiguous set of pairs whenever lesson/mode/filter/round changes
  useEffect(() => {
    resetRoundState()
    const targetPairs = Math.min(pairCount, pool.length)
    if (targetPairs < 2) {
      setRoundVocab([])
      return
    }

    const unseen = pool.filter((v) => !seenIds.has(v.id))
    const orderedCandidates =
      unseen.length >= targetPairs
        ? shuffle(unseen)
        : [...shuffle(unseen), ...shuffle(pool.filter((v) => seenIds.has(v.id)))]

    const picked: VocabItem[] = []
    const usedSideA = new Set<string>()
    const usedSideB = new Set<string>()

    for (const item of orderedCandidates) {
      const { cleanHiragana } = getVocabReadings(item.kanji, item.hiragana)
      const sideA =
        activeMode === 'kanji-kana'
          ? normalizeKey(item.kanji)
          : normalizeKey(`${item.kanji}|${cleanHiragana}`)
      const sideB =
        activeMode === 'kanji-kana'
          ? normalizeKey(cleanHiragana)
          : normalizeKey(item.meaning)

      if (!sideA || !sideB) continue
      if (usedSideA.has(sideA) || usedSideB.has(sideB)) continue

      usedSideA.add(sideA)
      usedSideB.add(sideB)
      picked.push(item)
      if (picked.length >= targetPairs) break
    }

    setRoundVocab(picked)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vocab, activeMode, pairCount, effectiveOnlyUnmastered, round])

  // Clear seen history when switching to a completely different lesson
  useEffect(() => {
    setSeenIds(new Set())
  }, [vocab])

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (wrongTimerRef.current !== null) {
        window.clearTimeout(wrongTimerRef.current)
      }
    }
  }, [])

  // Prefetch audio for all words in the active round
  useEffect(() => {
    if (roundVocab.length === 0) return
    prefetchJapanese(
      roundVocab.map((v) => getVocabReadings(v.kanji, v.hiragana).cleanHiragana || v.kanji),
    )
  }, [roundVocab])

  const tiles = useMemo<MatchTile[]>(() => {
    void shuffleTick
    const list: MatchTile[] = []
    for (const item of roundVocab) {
      const { cleanHiragana, romaji } = getVocabReadings(item.kanji, item.hiragana)
      const audioText = cleanHiragana || item.kanji

      if (activeMode === 'kanji-kana') {
        list.push({
          tileId: `p-${item.id}`,
          pairKey: item.id,
          vocabId: item.id,
          side: 'prompt',
          primaryText: item.kanji,
          audioText,
          meaningAlt: item.meaning,
        })
        list.push({
          tileId: `a-${item.id}`,
          pairKey: item.id,
          vocabId: item.id,
          side: 'answer',
          primaryText: cleanHiragana,
          romajiText: showRomaji ? romaji : undefined,
          audioText,
          meaningAlt: item.meaning,
        })
      } else {
        list.push({
          tileId: `p-${item.id}`,
          pairKey: item.id,
          vocabId: item.id,
          side: 'prompt',
          primaryText: item.kanji,
          secondaryText:
            cleanHiragana && cleanHiragana !== item.kanji ? cleanHiragana : undefined,
          romajiText: showRomaji ? romaji : undefined,
          audioText,
          meaningAlt: item.meaning,
        })
        list.push({
          tileId: `a-${item.id}`,
          pairKey: item.id,
          vocabId: item.id,
          side: 'answer',
          primaryText: item.meaning,
          audioText,
          sticker: item.sticker,
          meaningAlt: item.meaning,
          kanjiHint: item.kanji,
          hiraganaHint: cleanHiragana,
        })
      }
    }
    return shuffle(list)
  }, [roundVocab, activeMode, showRomaji, shuffleTick])

  const totalPairs = roundVocab.length
  const isFinished = totalPairs > 0 && matchedKeys.size >= totalPairs
  const totalAttempts = totalPairs + mistakes
  const accuracy =
    totalAttempts > 0 ? Math.round((totalPairs / totalAttempts) * 100) : 100

  // Live timer begins on first interaction
  useEffect(() => {
    if (!started || isFinished || totalPairs === 0) return
    const timer = window.setInterval(() => {
      setElapsedSec((s) => s + 1)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [started, isFinished, totalPairs])

  const handleTileClick = (tile: MatchTile) => {
    if (matchedKeys.has(tile.pairKey) || wrongPair) return
    if (!started) setStarted(true)

    if (selectedTileId === tile.tileId) {
      setSelectedTileId(null)
      return
    }

    if (!selectedTileId) {
      setSelectedTileId(tile.tileId)
      if (tile.side === 'prompt') {
        speakJapanese(tile.audioText)
      }
      return
    }

    const first = tiles.find((t) => t.tileId === selectedTileId)
    if (!first) return

    // Clicking another tile on the same side smoothly switches selection
    if (first.side === tile.side) {
      setSelectedTileId(tile.tileId)
      if (tile.side === 'prompt') {
        speakJapanese(tile.audioText)
      }
      return
    }

    // Check pair match
    if (first.pairKey === tile.pairKey) {
      if (tile.side === 'prompt') {
        speakJapanese(tile.audioText)
      }
      const nextStreak = streak + 1
      setStreak(nextStreak)
      setBestStreak((b) => Math.max(b, nextStreak))
      setMatchedKeys((prev) => new Set(prev).add(tile.pairKey))
      setSelectedTileId(null)
    } else {
      setMistakes((m) => m + 1)
      setStreak(0)
      setWrongPair([first.tileId, tile.tileId])
      wrongTimerRef.current = window.setTimeout(() => {
        setWrongPair(null)
        setSelectedTileId(null)
        wrongTimerRef.current = null
      }, 480)
    }
  }

  const handleNextRound = () => {
    setSeenIds((prev) => {
      const next = new Set(prev)
      for (const item of roundVocab) next.add(item.id)
      // Reset once almost all words in the pool have been cycled through
      if (next.size >= pool.length) {
        return new Set()
      }
      return next
    })
    setRound((r) => r + 1)
  }

  const handleReplaySameBoard = () => {
    resetRoundState()
    setShuffleTick((t) => t + 1)
  }

  const handleMarkAllMastered = () => {
    for (const item of roundVocab) {
      if (!mastered[item.id]) {
        onToggleMastered(item.id, true)
      }
    }
  }

  const allRoundMastered =
    roundVocab.length > 0 && roundVocab.every((item) => Boolean(mastered[item.id]))

  const gridColsClass =
    totalPairs <= 6
      ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4'
      : totalPairs <= 8
        ? 'grid-cols-2 sm:grid-cols-4'
        : 'grid-cols-2 sm:grid-cols-4 lg:grid-cols-5'

  if (vocab.length < 2) {
    return (
      <div className="apple-card rounded-[24px] p-12 text-center text-sm text-[var(--ink-secondary)] max-w-xl mx-auto">
        Cần ít nhất 2 từ vựng trong bài để chơi game ghép thẻ.
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Top Controls Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {/* Match Mode Switch */}
          <div className="inline-flex items-center p-1 rounded-full bg-[var(--surface-subtle)] gap-0.5">
            <button
              type="button"
              onClick={() => setMatchMode('jp-vi')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer touch-manipulation ${
                activeMode === 'jp-vi'
                  ? 'bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-2xs'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              Nhật ↔ Việt
            </button>
            <button
              type="button"
              onClick={() => setMatchMode('kanji-kana')}
              disabled={!canPlayKanjiKana}
              title={
                canPlayKanjiKana
                  ? 'Ghép Kanji với cách đọc Hiragana'
                  : 'Cần ít nhất 2 từ có Kanji khác cách đọc'
              }
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer touch-manipulation disabled:opacity-40 disabled:cursor-not-allowed ${
                activeMode === 'kanji-kana'
                  ? 'bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-2xs'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              Kanji ↔ Đọc
            </button>
          </div>

          {/* Pair Count Selector */}
          <div className="inline-flex items-center p-1 rounded-full bg-[var(--surface-subtle)] gap-0.5">
            {([6, 8, 10] as const).map((count) => {
              const disabled = pool.length < count && count !== 6
              return (
                <button
                  key={count}
                  type="button"
                  onClick={() => setPairCount(count)}
                  disabled={disabled}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold tabular-nums whitespace-nowrap transition cursor-pointer touch-manipulation disabled:opacity-35 disabled:cursor-not-allowed ${
                    pairCount === count
                      ? 'bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-2xs'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {count} cặp
                </button>
              )
            })}
          </div>

          {/* Unmastered Filter */}
          {unmasteredPool.length >= 2 && unmasteredPool.length < basePool.length && (
            <button
              type="button"
              onClick={() => setOnlyUnmastered((v) => !v)}
              aria-pressed={effectiveOnlyUnmastered}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition cursor-pointer touch-manipulation ${
                effectiveOnlyUnmastered
                  ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]'
                  : 'bg-[var(--surface-card)] border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              Chưa thuộc ({unmasteredPool.length})
            </button>
          )}
        </div>

        {/* Live Stats + New Board */}
        <div className="flex flex-wrap items-center justify-between lg:justify-end gap-2.5">
          <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full apple-card text-xs font-semibold text-[var(--ink-secondary)] tabular-nums">
            <span className="inline-flex items-center gap-1 text-[var(--ink-primary)]">
              <Timer className="w-3.5 h-3.5 text-[var(--ink-tertiary)]" />
              {formatTime(elapsedSec)}
            </span>
            <span className="text-[var(--border-strong)]">·</span>
            <span>
              <strong className="text-[var(--success)]">{matchedKeys.size}</strong>/{totalPairs}
            </span>
            <span className="text-[var(--border-strong)]">·</span>
            <span>
              Lỗi: <strong className={mistakes > 0 ? 'text-[var(--accent)]' : 'text-[var(--ink-primary)]'}>{mistakes}</strong>
            </span>
            {streak >= 2 && (
              <>
                <span className="text-[var(--border-strong)]">·</span>
                <span className="inline-flex items-center gap-0.5 text-[var(--accent)]">
                  <Flame className="w-3.5 h-3.5" />
                  {streak}
                </span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={handleNextRound}
            className="h-9 inline-flex items-center gap-1.5 px-3.5 rounded-full apple-card hover:bg-[var(--surface-subtle)] text-xs font-semibold text-[var(--ink-primary)] whitespace-nowrap transition cursor-pointer touch-manipulation"
          >
            <Shuffle className="w-3.5 h-3.5 text-[var(--ink-tertiary)]" />
            Ván mới
          </button>
        </div>
      </div>

      {/* Main Board / Result */}
      {isFinished ? (
        <div className="apple-card-focus rounded-[24px] p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[var(--success-soft)] flex items-center justify-center">
              <Trophy className="w-7 h-7 text-[var(--success)]" />
            </div>
            <h3 className="font-display text-2xl font-bold text-[var(--ink-primary)] tracking-tight">
              Hoàn thành {totalPairs} cặp thẻ!
            </h3>
            <p className="text-sm text-[var(--ink-secondary)]">
              {mistakes === 0
                ? 'Không sai một lần nào — quá chuẩn!'
                : 'Tiếp tục chơi thêm ván mới để nhớ từ nhanh hơn nhé.'}
            </p>
          </div>

          {/* Result Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
            <div className="rounded-2xl bg-[var(--surface-subtle)] px-4 py-3 text-center">
              <div className="text-[11px] font-medium text-[var(--ink-tertiary)]">Thời gian</div>
              <div className="text-lg font-bold text-[var(--ink-primary)] tabular-nums mt-0.5">
                {formatTime(elapsedSec)}
              </div>
            </div>
            <div className="rounded-2xl bg-[var(--surface-subtle)] px-4 py-3 text-center">
              <div className="text-[11px] font-medium text-[var(--ink-tertiary)]">Độ chính xác</div>
              <div className="text-lg font-bold text-[var(--success)] tabular-nums mt-0.5">
                {accuracy}%
              </div>
            </div>
            <div className="rounded-2xl bg-[var(--surface-subtle)] px-4 py-3 text-center">
              <div className="text-[11px] font-medium text-[var(--ink-tertiary)]">Số lần sai</div>
              <div className="text-lg font-bold text-[var(--accent)] tabular-nums mt-0.5">
                {mistakes}
              </div>
            </div>
            <div className="rounded-2xl bg-[var(--surface-subtle)] px-4 py-3 text-center">
              <div className="text-[11px] font-medium text-[var(--ink-tertiary)]">Chuỗi đúng</div>
              <div className="text-lg font-bold text-[var(--ink-primary)] tabular-nums mt-0.5">
                {bestStreak}
              </div>
            </div>
          </div>

          {/* Matched Words Recap */}
          <div className="space-y-2.5 max-w-2xl mx-auto">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[var(--ink-secondary)]">
                Các từ vừa ghép ({roundVocab.length})
              </span>
              {!allRoundMastered && (
                <button
                  type="button"
                  onClick={handleMarkAllMastered}
                  className="text-xs font-semibold text-[var(--success)] hover:underline cursor-pointer touch-manipulation"
                >
                  Đánh dấu tất cả đã thuộc
                </button>
              )}
            </div>

            <div className="apple-grouped-list divide-y divide-[var(--border-subtle)]">
              {roundVocab.map((item) => {
                const { cleanHiragana, romaji } = getVocabReadings(item.kanji, item.hiragana)
                const isMastered = Boolean(mastered[item.id])
                return (
                  <div
                    key={item.id}
                    className="px-4 py-3 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {showIllustration && (
                        <StickerImage
                          sticker={item.sticker}
                          alt={item.meaning}
                          wordHints={[item.id, item.kanji, cleanHiragana]}
                          size="xs"
                        />
                      )}
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2 flex-wrap">
                          <span className="font-jp font-bold text-[var(--ink-primary)]">
                            {item.kanji}
                          </span>
                          {cleanHiragana && cleanHiragana !== item.kanji && (
                            <span className="font-jp text-xs text-[var(--ink-secondary)]">
                              {cleanHiragana}
                            </span>
                          )}
                          {showRomaji && romaji && (
                            <span className="text-[11px] text-[var(--ink-tertiary)]">
                              {romaji}
                            </span>
                          )}
                        </div>
                        <div className="text-xs font-medium text-[var(--accent)] truncate">
                          {item.meaning}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => speakJapanese(cleanHiragana || item.kanji)}
                        aria-label={`Nghe ${item.kanji}`}
                        className="w-9 h-9 rounded-full inline-flex items-center justify-center text-[var(--ink-tertiary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] transition cursor-pointer touch-manipulation"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleMastered(item.id)}
                        title={isMastered ? 'Đã thuộc' : 'Đánh dấu đã thuộc'}
                        className={`w-9 h-9 rounded-full inline-flex items-center justify-center transition cursor-pointer touch-manipulation ${
                          isMastered
                            ? 'text-[var(--success)] bg-[var(--success-soft)]'
                            : 'text-[var(--ink-tertiary)] hover:text-[var(--success)] hover:bg-[var(--surface-subtle)]'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Equal-sized Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-md mx-auto pt-1">
            <button
              type="button"
              onClick={handleReplaySameBoard}
              className="w-full min-h-11 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full apple-card hover:bg-[var(--surface-subtle)] text-sm font-semibold text-[var(--ink-primary)] whitespace-nowrap transition cursor-pointer touch-manipulation"
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              Chơi lại bộ này
            </button>
            <button
              type="button"
              onClick={handleNextRound}
              className="w-full min-h-11 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[var(--ink-primary)] hover:opacity-92 text-sm font-semibold text-[var(--surface-card)] whitespace-nowrap transition cursor-pointer touch-manipulation"
            >
              <Shuffle className="w-4 h-4 shrink-0" />
              Ván tiếp theo
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {!started && (
            <p className="text-center text-xs text-[var(--ink-tertiary)]">
              Chạm 2 thẻ tương ứng để ghép cặp. Đồng hồ sẽ bắt đầu đếm từ lần chạm đầu tiên.
            </p>
          )}

          <div className={`grid ${gridColsClass} gap-3`}>
            {tiles.map((tile) => {
              const isMatched = matchedKeys.has(tile.pairKey)
              const isSelected = selectedTileId === tile.tileId
              const isWrong = Boolean(wrongPair?.includes(tile.tileId))
              const isPrompt = tile.side === 'prompt'

              return (
                <button
                  key={tile.tileId}
                  type="button"
                  onClick={() => handleTileClick(tile)}
                  disabled={isMatched}
                  className={`relative min-h-[112px] sm:min-h-[124px] p-3.5 rounded-[20px] border flex flex-col items-center justify-center text-center gap-1 transition-all duration-150 select-none touch-manipulation cursor-pointer disabled:cursor-default ${
                    isMatched
                      ? 'bg-[var(--success-soft)] border-[var(--success-border)] text-[var(--success)] opacity-45 scale-[0.96]'
                      : isWrong
                        ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)] anim-wobble'
                        : isSelected
                          ? 'bg-[var(--ink-primary)] border-[var(--ink-primary)] text-[var(--surface-card)] shadow-[var(--shadow-card-hover)] -translate-y-0.5'
                          : 'apple-card-interactive border-[var(--border-subtle)] text-[var(--ink-primary)] active:scale-[0.97]'
                  }`}
                >
                  {/* Top-left subtle type badge */}
                  <span
                    className={`absolute top-2.5 left-3 text-[10px] font-semibold uppercase tracking-wide ${
                      isSelected
                        ? 'text-[var(--surface-card)]/65'
                        : isMatched
                          ? 'text-[var(--success)]/70'
                          : isWrong
                            ? 'text-[var(--accent)]/80'
                            : 'text-[var(--ink-tertiary)]'
                    }`}
                  >
                    {activeMode === 'kanji-kana'
                      ? isPrompt
                        ? 'Kanji'
                        : 'Đọc'
                      : isPrompt
                        ? 'JP'
                        : 'VI'}
                  </span>

                  {/* Top-right status icon */}
                  {isMatched && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--success)] absolute top-2.5 right-2.5" />
                  )}
                  {isWrong && (
                    <XCircle className="w-3.5 h-3.5 text-[var(--accent)] absolute top-2.5 right-2.5" />
                  )}
                  {!isMatched && !isWrong && isPrompt && (
                    <Volume2
                      className={`w-3.5 h-3.5 absolute top-2.5 right-2.5 ${
                        isSelected
                          ? 'text-[var(--surface-card)]/70'
                          : 'text-[var(--ink-tertiary)]/60'
                      }`}
                    />
                  )}

                  {/* Optional Irasutoya sticker on Vietnamese meaning cards */}
                  {showIllustration && tile.side === 'answer' && tile.sticker && (
                    <StickerImage
                      sticker={tile.sticker}
                      alt={tile.meaningAlt}
                      wordHints={[tile.vocabId, tile.kanjiHint, tile.hiraganaHint]}
                      size="xs"
                      className={`mt-2 mb-0.5 ${isMatched ? 'opacity-60' : ''}`}
                    />
                  )}

                  {/* Main card label */}
                  <span
                    className={`leading-snug break-words max-w-full ${
                      isPrompt || activeMode === 'kanji-kana'
                        ? 'font-jp text-lg sm:text-xl font-bold'
                        : 'text-[13px] sm:text-sm font-semibold'
                    } ${!showIllustration || tile.side !== 'answer' || !tile.sticker ? 'mt-2' : ''}`}
                  >
                    {tile.primaryText}
                  </span>

                  {/* Optional Hiragana subtitle (JP-VI mode when Kanji differs) */}
                  {tile.secondaryText && (
                    <span
                      className={`font-jp text-xs leading-tight max-w-full ${
                        isSelected
                          ? 'text-[var(--surface-card)]/80'
                          : 'text-[var(--ink-secondary)]'
                      }`}
                    >
                      {tile.secondaryText}
                    </span>
                  )}

                  {/* Optional Romaji subtitle */}
                  {tile.romajiText && (
                    <span
                      className={`text-[11px] leading-tight max-w-full ${
                        isSelected
                          ? 'text-[var(--surface-card)]/70'
                          : 'text-[var(--ink-tertiary)]'
                      }`}
                    >
                      {tile.romajiText}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Subtle footer hint when lesson has more words than one round */}
      {!isFinished && pool.length > totalPairs && (
        <div className="flex items-center justify-center gap-1.5 text-xs text-[var(--ink-tertiary)]">
          <Layers className="w-3.5 h-3.5" />
          <span>
            Đang lấy ngẫu nhiên {totalPairs}/{pool.length} từ — nhấn <strong>Ván mới</strong> để đổi sang bộ từ khác.
          </span>
        </div>
      )}
    </div>
  )
}
