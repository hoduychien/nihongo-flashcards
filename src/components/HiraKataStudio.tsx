import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Filter,
  Flame,
  Grid3X3,
  HelpCircle,
  Keyboard,
  Layers,
  Lightbulb,
  Puzzle,
  RotateCcw,
  Shuffle,
  Timer,
  Trophy,
  Type,
  Volume2,
  XCircle,
} from 'lucide-react'
import type { LearningProgress } from '../types/vocab'
import {
  HIRAGANA_CHARS,
  KANA_ROWS,
  KATAKANA_CHARS,
  type KanaChar,
  type KanaGroup,
} from '../data/topics/hira-kata'
import {
  prefetchJapanese,
  speakJapanese,
  type JapaneseVoiceId,
} from '../utils/speech'
import { ProgressRing } from './ProgressRing'

type StudioMode = 'review' | 'study' | 'quiz' | 'match'
type ScriptFilter = 'hiragana' | 'katakana' | 'both'
type QuizSubMode = 'kana-to-romaji' | 'romaji-to-kana' | 'audio-to-kana' | 'type-romaji'

interface HiraKataStudioProps {
  progress: LearningProgress
  showRomaji: boolean
  voice: JapaneseVoiceId
  onToggleVoice: () => void
  onToggleRomaji: () => void
  onToggleMastered: (id: string, value?: boolean) => void
  onBack: () => void
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function HiraKataStudio({
  progress,
  showRomaji,
  voice,
  onToggleVoice,
  onToggleRomaji,
  onToggleMastered,
  onBack,
}: HiraKataStudioProps) {
  const [mode, setMode] = useState<StudioMode>('review')
  const [scriptFilter, setScriptFilter] = useState<ScriptFilter>('hiragana')
  const [activeGroups, setActiveGroups] = useState<Record<KanaGroup, boolean>>({
    basic: true,
    dakuten: false,
    yoon: false,
  })
  const [selectedRows, setSelectedRows] = useState<string[]>([]) // empty = all rows in active groups
  const [inspectedChar, setInspectedChar] = useState<KanaChar | null>(HIRAGANA_CHARS[0])

  const toggleGroup = (g: KanaGroup) => {
    setActiveGroups((prev) => {
      const next = { ...prev, [g]: !prev[g] }
      // Ensure at least one group stays enabled
      if (!next.basic && !next.dakuten && !next.yoon) return prev
      return next
    })
    setSelectedRows([])
  }

  const availableRows = useMemo(
    () => KANA_ROWS.filter((r) => activeGroups[r.group]),
    [activeGroups],
  )

  const toggleRow = (rowId: string) => {
    setSelectedRows((prev) =>
      prev.includes(rowId) ? prev.filter((id) => id !== rowId) : [...prev, rowId],
    )
  }

  const activeChars = useMemo(() => {
    const pool =
      scriptFilter === 'hiragana'
        ? HIRAGANA_CHARS
        : scriptFilter === 'katakana'
          ? KATAKANA_CHARS
          : [...HIRAGANA_CHARS, ...KATAKANA_CHARS]
    return pool.filter((c) => {
      if (!activeGroups[c.group]) return false
      if (selectedRows.length > 0 && !selectedRows.includes(c.rowId)) return false
      return true
    })
  }, [scriptFilter, activeGroups, selectedRows])

  const masteredInPool = useMemo(
    () => activeChars.filter((c) => progress.mastered[c.id]).length,
    [activeChars, progress.mastered],
  )
  const poolPct =
    activeChars.length > 0 ? Math.round((masteredInPool / activeChars.length) * 100) : 0

  const modeTabs: { id: StudioMode; label: string; desc: string; icon: typeof Grid3X3 }[] = [
    { id: 'review', label: 'Review', desc: 'Bảng chữ cái', icon: Grid3X3 },
    { id: 'study', label: 'Study', desc: 'Flashcards 3D', icon: Layers },
    { id: 'quiz', label: 'Quiz', desc: 'Trắc nghiệm & Gõ', icon: HelpCircle },
    { id: 'match', label: 'Match', desc: 'Ghép cặp', icon: Puzzle },
  ]

  return (
    <div className="max-w-[1040px] mx-auto px-4 sm:px-8 py-6 sm:py-8">
      {/* Top Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-nav)] hover:text-[var(--ink-primary)] transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Trang chủ
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToggleVoice}
            title="Đổi giọng đọc (Nanami Nữ / Keita Nam)"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] text-xs font-semibold bg-[var(--surface-card)] border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>{voice === 'nanami' ? 'Nanami (Nữ)' : 'Keita (Nam)'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleRomaji}
            aria-pressed={showRomaji}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] text-xs font-semibold border transition cursor-pointer ${
              showRomaji
                ? 'bg-[var(--accent)] border-[var(--accent)] text-white'
                : 'bg-[var(--surface-card)] border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <Type className="w-3.5 h-3.5" />
            <span>Romaji</span>
          </button>
        </div>
      </div>

      {/* Notion Page Header + Database View Underline Tabs */}
      <header className="space-y-4 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)] px-2.5 py-0.5 text-xs font-semibold mb-1.5">
              Đang chọn {activeChars.length} ký tự
            </div>
            <h1 className="font-display text-2xl sm:text-[34px] font-bold text-[var(--ink-primary)] tracking-[-0.03em]">
              Hiragana & Katakana
            </h1>
          </div>

          <div className="flex items-center gap-3 shrink-0 self-start sm:self-center">
            <ProgressRing percent={poolPct} size={48} strokeWidth={4} showLabel />
            <div className="text-xs leading-snug">
              <div className="font-semibold text-[var(--ink-primary)] tabular-nums">
                {masteredInPool}/{activeChars.length} ký tự
              </div>
              <div className="text-[var(--ink-tertiary)]">Đã thuộc</div>
            </div>
          </div>
        </div>

        {/* Notion Database View Underline Tabs */}
        <div className="overflow-x-auto border-b border-[var(--border-subtle)] -mx-1 px-1">
          <div className="inline-flex items-center gap-1">
            {modeTabs.map((t) => {
              const Icon = t.icon
              const active = mode === t.id
              return (
                <button
                  key={t.id}
                  onClick={() => setMode(t.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2.5 border-b-2 text-[13.5px] font-semibold whitespace-nowrap transition cursor-pointer -mb-px ${
                    active
                      ? 'border-[var(--ink-primary)] text-[var(--ink-primary)]'
                      : 'border-transparent text-[var(--ink-nav)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 ${
                      active ? 'text-[var(--accent)]' : 'text-[var(--ink-tertiary)]'
                    }`}
                  />
                  {t.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Compact Filter Card */}
        <div className="notion-card p-4 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="grid grid-cols-3 p-0.5 rounded-[8px] bg-[var(--surface-subtle)] border border-[var(--border-subtle)] w-full sm:w-auto">
              {(
                [
                  { id: 'hiragana', label: 'Hiragana (あ)' },
                  { id: 'katakana', label: 'Katakana (ア)' },
                  { id: 'both', label: 'Cả hai' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setScriptFilter(opt.id)}
                  className={`inline-flex items-center justify-center px-3 py-1.5 rounded-[6px] text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                    scriptFilter === opt.id
                      ? 'bg-[var(--surface-card)] text-[var(--ink-primary)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-1.5 w-full sm:w-auto">
              {(
                [
                  { id: 'basic', label: 'Cơ bản (46)' },
                  { id: 'dakuten', label: 'Biến âm (25)' },
                  { id: 'yoon', label: 'Ảo âm (33)' },
                ] as const
              ).map((g) => {
                const on = activeGroups[g.id]
                return (
                  <button
                    key={g.id}
                    onClick={() => toggleGroup(g.id)}
                    className={`inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-[8px] text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                      on
                        ? 'bg-[var(--accent)] text-white'
                        : 'bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {on && <Check className="w-3 h-3 stroke-[2.75] shrink-0" />}
                    <span className="truncate">{g.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-2.5 border-t border-[var(--border-subtle)]">
            <span className="text-[11px] font-medium text-[var(--ink-tertiary)] mr-1">Hàng:</span>
            <button
              onClick={() => setSelectedRows([])}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                selectedRows.length === 0
                  ? 'bg-[var(--ink-primary)] text-[var(--surface-card)]'
                  : 'bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              Tất cả
            </button>
            {availableRows.map((row) => {
              const active = selectedRows.includes(row.rowId)
              const displayLabel =
                scriptFilter === 'katakana' ? row.labelKata : row.labelHira
              return (
                <button
                  key={row.rowId}
                  onClick={() => toggleRow(row.rowId)}
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold font-jp transition cursor-pointer ${
                    active
                      ? 'bg-[var(--accent)] text-white'
                      : 'bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:bg-[var(--surface-hover)]'
                  }`}
                  title={`Hàng ${row.romaji}`}
                >
                  {displayLabel}
                </button>
              )
            })}
          </div>
        </div>
      </header>

      {/* MODE 1: REVIEW (INTERACTIVE CHART) */}
      {mode === 'review' && (
        <KanaReviewGrid
          scriptFilter={scriptFilter}
          activeGroups={activeGroups}
          selectedRows={selectedRows}
          mastered={progress.mastered}
          showRomaji={showRomaji}
          inspectedChar={inspectedChar}
          onInspect={(ch) => {
            setInspectedChar(ch)
            speakJapanese(ch.kana)
          }}
          onToggleMastered={onToggleMastered}
          onStartPractice={(targetMode) => setMode(targetMode)}
        />
      )}

      {/* MODE 2: STUDY (3D FLASHCARDS) */}
      {mode === 'study' && (
        <KanaStudyDeck
          chars={activeChars}
          mastered={progress.mastered}
          showRomaji={showRomaji}
          onToggleMastered={onToggleMastered}
        />
      )}

      {/* MODE 3: QUIZ (MULTIPLE CHOICE + TYPING + AUDIO) */}
      {mode === 'quiz' && (
        <KanaQuizMode
          chars={activeChars}
          onMarkMastered={(id, val) => onToggleMastered(id, val)}
        />
      )}

      {/* MODE 4: MATCH (PAIR MATCHING GAME) */}
      {mode === 'match' && <KanaMatchGame chars={activeChars} />}
    </div>
  )
}

/* ============================================================================
 * SUB-COMPONENT 1: REVIEW CHART (Interactive Gojūon / Dakuten / Yōon Grid)
 * ============================================================================ */
function KanaReviewGrid({
  scriptFilter,
  activeGroups,
  selectedRows,
  mastered,
  showRomaji,
  inspectedChar,
  onInspect,
  onToggleMastered,
  onStartPractice,
}: {
  scriptFilter: ScriptFilter
  activeGroups: Record<KanaGroup, boolean>
  selectedRows: string[]
  mastered: Record<string, boolean>
  showRomaji: boolean
  inspectedChar: KanaChar | null
  onInspect: (ch: KanaChar) => void
  onToggleMastered: (id: string, value?: boolean) => void
  onStartPractice: (mode: StudioMode) => void
}) {
  const scriptsToRender: ('hiragana' | 'katakana')[] =
    scriptFilter === 'both' ? ['hiragana', 'katakana'] : [scriptFilter]

  const groupsToRender: { id: KanaGroup; title: string; cols: string[] }[] = [
    ...(activeGroups.basic
      ? [{ id: 'basic' as const, title: 'Bảng Cơ bản (Gojūon — 46 chữ)', cols: ['a', 'i', 'u', 'e', 'o'] }]
      : []),
    ...(activeGroups.dakuten
      ? [
          {
            id: 'dakuten' as const,
            title: 'Biến âm (Dakuten & Handakuten — 25 chữ)',
            cols: ['a', 'i', 'u', 'e', 'o'],
          },
        ]
      : []),
    ...(activeGroups.yoon
      ? [{ id: 'yoon' as const, title: 'Ảo âm / Âm ghép (Yōon — 33 chữ)', cols: ['ya', 'yu', 'yo'] }]
      : []),
  ]

  return (
    <div className="space-y-6">
      {/* Quick Inspector Card */}
      {inspectedChar && (
        <div className="notion-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => speakJapanese(inspectedChar.kana)}
              className="w-20 h-20 rounded-[10px] bg-[var(--surface-canvas)] hover:bg-[var(--accent-soft)] border border-[var(--border-subtle)] flex flex-col items-center justify-center shrink-0 transition cursor-pointer group"
              title="Nhấn để nghe phát âm"
            >
              <span className="font-jp text-4xl font-bold text-[var(--ink-primary)] group-hover:scale-105 transition">
                {inspectedChar.kana}
              </span>
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xl font-bold text-[var(--accent)] uppercase">
                  {inspectedChar.romaji}
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] font-semibold">
                  {inspectedChar.script === 'hiragana' ? 'Hiragana' : 'Katakana'}
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-[var(--surface-subtle)] text-[var(--ink-secondary)] font-jp font-semibold">
                  Tương ứng: {inspectedChar.counterpart}
                </span>
              </div>

              <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--ink-primary)]">
                <button
                  onClick={() => speakJapanese(inspectedChar.sampleWord)}
                  className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent)] hover:underline cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span className="font-jp">{inspectedChar.sampleWord}</span>
                  <span className="text-xs font-normal text-[var(--ink-secondary)]">
                    ({inspectedChar.sampleMeaning})
                  </span>
                </button>
              </div>

              {inspectedChar.mnemonic && (
                <div className="mt-1.5 inline-flex items-start gap-1.5 text-xs text-[var(--ink-primary)] bg-[var(--warning-soft)] border border-[var(--border-subtle)] px-2.5 py-1 rounded-[6px]">
                  <Lightbulb className="w-3.5 h-3.5 text-[var(--warning)] shrink-0 mt-0.5" />
                  <span>{inspectedChar.mnemonic}</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={() => speakJapanese(inspectedChar.kana)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[var(--surface-canvas)] hover:bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--ink-primary)] cursor-pointer"
            >
              <Volume2 className="w-4 h-4 text-[var(--accent)]" />
              Nghe
            </button>
            <button
              onClick={() => onToggleMastered(inspectedChar.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] text-xs font-semibold border transition cursor-pointer ${
                mastered[inspectedChar.id]
                  ? 'bg-[var(--success)] border-[var(--success)] text-white'
                  : 'bg-[var(--success-soft)] border-[var(--success-border)] text-[var(--success)]'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {mastered[inspectedChar.id] ? 'Đã thuộc ✓' : 'Đánh dấu thuộc'}
            </button>
            <button
              onClick={() => onStartPractice('quiz')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-semibold cursor-pointer"
            >
              Luyện Quiz ngay →
            </button>
          </div>
        </div>
      )}

      {/* Character Grids */}
      {scriptsToRender.map((sc) => {
        const source = sc === 'hiragana' ? HIRAGANA_CHARS : KATAKANA_CHARS
        return (
          <div key={sc} className="space-y-5">
            {scriptsToRender.length > 1 && (
              <h2 className="text-lg font-bold text-[#1F1C18] flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#C83E2B]" />
                {sc === 'hiragana' ? 'Hiragana (ひらがな)' : 'Katakana (カタカナ)'}
              </h2>
            )}

            {groupsToRender.map((grp) => {
              const rows = KANA_ROWS.filter(
                (r) =>
                  r.group === grp.id &&
                  (selectedRows.length === 0 || selectedRows.includes(r.rowId)),
              )
              if (rows.length === 0) return null

              const colCount = grp.cols.length

              return (
                <section
                  key={`${sc}-${grp.id}`}
                  className="notion-card p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <h3 className="text-sm sm:text-base font-bold text-[#1F1C18]">{grp.title}</h3>
                    <span className="text-xs text-[#8A8275]">
                      Nhấn vào chữ để nghe phát âm & xem mẹo nhớ
                    </span>
                  </div>

                  {/* Column Headers */}
                  <div
                    className={`grid gap-2 mb-2 pl-12 sm:pl-16 ${
                      colCount === 5 ? 'grid-cols-5' : 'grid-cols-3'
                    }`}
                  >
                    {grp.cols.map((col) => (
                      <div
                        key={col}
                        className="text-center text-[11px] font-bold uppercase tracking-wider text-[#8A8275]"
                      >
                        {col}
                      </div>
                    ))}
                  </div>

                  {/* Rows */}
                  <div className="space-y-2">
                    {rows.map((rowMeta) => {
                      const rowChars = source.filter(
                        (c) => c.group === grp.id && c.rowId === rowMeta.rowId,
                      )
                      const cells: (KanaChar | null)[] = Array(colCount).fill(null)
                      for (const c of rowChars) {
                        if (c.colIndex >= 0 && c.colIndex < colCount) {
                          cells[c.colIndex] = c
                        }
                      }

                      return (
                        <div key={rowMeta.rowId} className="flex items-center gap-2">
                          <div className="w-10 sm:w-14 text-right pr-1 text-xs font-bold text-[#8A8275] shrink-0 uppercase">
                            {rowMeta.romaji}
                          </div>
                          <div
                            className={`flex-1 grid gap-2 ${
                              colCount === 5 ? 'grid-cols-5' : 'grid-cols-3'
                            }`}
                          >
                            {cells.map((ch, idx) => {
                              if (!ch) {
                                return (
                                  <div
                                    key={idx}
                                    className="h-16 sm:h-20 rounded-[8px] bg-[var(--surface-canvas)] border border-dashed border-[var(--border-subtle)]"
                                  />
                                )
                              }
                              const isSelected = inspectedChar?.id === ch.id
                              const isMastered = Boolean(mastered[ch.id])

                              return (
                                <button
                                  key={ch.id}
                                  onClick={() => onInspect(ch)}
                                  className={`relative h-16 sm:h-20 rounded-[8px] border flex flex-col items-center justify-center transition cursor-pointer group ${
                                    isSelected
                                      ? 'bg-[var(--accent-soft)] border-[var(--accent)] ring-2 ring-[var(--accent)]/20'
                                      : isMastered
                                        ? 'bg-[var(--success-soft)] border-[var(--success-border)]'
                                        : 'bg-[var(--surface-canvas)] border-[var(--border-subtle)] hover:bg-[var(--surface-card)] hover:border-[var(--accent)]'
                                  }`}
                                >
                                  {isMastered && (
                                    <span
                                      className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[var(--success)]"
                                      title="Đã thuộc"
                                    />
                                  )}
                                  <span className="font-jp text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] group-hover:scale-105 transition leading-none">
                                    {ch.kana}
                                  </span>
                                  {showRomaji && (
                                    <span className="text-[11px] sm:text-xs font-semibold text-[var(--ink-secondary)] mt-1">
                                      {ch.romaji}
                                    </span>
                                  )}
                                </button>
                              )
                            })}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </section>
              )
            })}
          </div>
        )
      })}
    </div>
  )
}

/* ============================================================================
 * SUB-COMPONENT 2: STUDY MODE (3D Flashcards)
 * ============================================================================ */
function KanaStudyDeck({
  chars,
  mastered,
  showRomaji,
  onToggleMastered,
}: {
  chars: KanaChar[]
  mastered: Record<string, boolean>
  showRomaji: boolean
  onToggleMastered: (id: string, value?: boolean) => void
}) {
  const [onlyUnmastered, setOnlyUnmastered] = useState(false)
  const [order, setOrder] = useState<string[]>(() => chars.map((c) => c.id))
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)

  useEffect(() => {
    setOrder(chars.map((c) => c.id))
    setIndex(0)
    setFlipped(false)
  }, [chars])

  const cards = useMemo(() => {
    const map = new Map(chars.map((c) => [c.id, c]))
    const list = order.map((id) => map.get(id)).filter((c): c is KanaChar => Boolean(c))
    return onlyUnmastered ? list.filter((c) => !mastered[c.id]) : list
  }, [chars, order, onlyUnmastered, mastered])

  const safeIdx = Math.min(index, Math.max(0, cards.length - 1))
  const current = cards[safeIdx]

  // Prefetch current and next Kana flashcard audio
  useEffect(() => {
    if (!current) return
    const nextCard = cards[(safeIdx + 1) % cards.length]
    prefetchJapanese([current.kana, current.sampleWord, nextCard?.kana])
  }, [current, cards, safeIdx])

  const goNext = useCallback(() => {
    if (cards.length === 0) return
    setFlipped(false)
    setIndex((i) => (i + 1) % cards.length)
  }, [cards.length])

  const goPrev = useCallback(() => {
    if (cards.length === 0) return
    setFlipped(false)
    setIndex((i) => (i - 1 + cards.length) % cards.length)
  }, [cards.length])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      if (e.code === 'Space') {
        e.preventDefault()
        setFlipped((f) => !f)
      } else if (e.key === 'ArrowRight') {
        goNext()
      } else if (e.key === 'ArrowLeft') {
        goPrev()
      } else if (e.key.toLowerCase() === 'a' && current) {
        speakJapanese(current.kana)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [goNext, goPrev, current])

  if (cards.length === 0) {
    return (
      <div className="max-w-xl mx-auto notion-card p-12 text-center">
        <div className="w-14 h-14 mx-auto mb-4 rounded-[12px] bg-[var(--success-soft)] flex items-center justify-center">
          <CheckCircle2 className="w-7 h-7 text-[var(--success)]" />
        </div>
        <h3 className="font-display text-lg font-bold text-[var(--ink-primary)] mb-1">
          Tuyệt vời! Bạn đã thuộc tất cả chữ cái đang chọn 🎉
        </h3>
        <button
          onClick={() => setOnlyUnmastered(false)}
          className="mt-4 px-4 py-2 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold cursor-pointer"
        >
          Xem lại toàn bộ thẻ
        </button>
      </div>
    )
  }

  const isMastered = Boolean(mastered[current.id])

  return (
    <div className="max-w-xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="text-sm font-semibold text-[#5B554C]">
          Thẻ <span className="text-[#1F1C18]">{safeIdx + 1}</span> / {cards.length}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setOnlyUnmastered((v) => !v)
              setIndex(0)
              setFlipped(false)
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
            onClick={() => {
              setOrder((prev) => shuffle(prev))
              setIndex(0)
              setFlipped(false)
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#FFFDF9] border border-[#DDD4C3] text-[#5B554C] hover:text-[#1F1C18] cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Trộn thẻ
          </button>
        </div>
      </div>

      {/* 3D Card */}
      <div
        onClick={() => setFlipped((f) => !f)}
        className="perspective-1000 w-full h-[360px] cursor-pointer select-none"
      >
        <div
          className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${
            flipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* FRONT */}
          <div className="absolute inset-0 backface-hidden notion-focus-stage rounded-[12px] p-7 flex flex-col items-center justify-between">
            <div className="w-full flex items-center justify-between">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[var(--surface-subtle)] text-[var(--ink-secondary)]">
                {current.script === 'hiragana' ? 'Hiragana' : 'Katakana'} • {current.rowLabel}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  speakJapanese(current.kana)
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[var(--accent-soft)] hover:brightness-95 text-[var(--accent)] text-xs font-semibold cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                Nghe (A)
              </button>
            </div>

            <div className="my-auto text-center">
              <div className="font-jp text-8xl sm:text-9xl font-bold text-[var(--ink-primary)] leading-none">
                {current.kana}
              </div>
              {showRomaji && (
                <div className="mt-4 text-base font-semibold text-[var(--ink-tertiary)]">
                  {current.romaji}
                </div>
              )}
            </div>

            <div className="text-xs text-[var(--ink-tertiary)] flex items-center gap-1.5">
              <RotateCcw className="w-3.5 h-3.5" />
              Nhấn Space hoặc chạm vào thẻ để lật xem cách đọc & mẹo nhớ
            </div>
          </div>

          {/* BACK */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 notion-focus-stage rounded-[12px] p-7 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="font-jp text-2xl font-bold text-[var(--ink-primary)]">
                {current.kana}
                <span className="text-sm font-medium text-[var(--ink-tertiary)] ml-2">
                  ({current.script === 'hiragana' ? 'Katakana' : 'Hiragana'}: {current.counterpart})
                </span>
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  speakJapanese(current.kana)
                }}
                className="p-2 rounded-[8px] bg-[var(--accent-soft)] hover:brightness-95 text-[var(--accent)] cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>

            <div className="text-center my-2">
              <div className="text-xs uppercase tracking-wider text-[var(--ink-tertiary)] font-semibold mb-1">
                Phiên âm Romaji
              </div>
              <div className="text-5xl font-bold text-[var(--accent)]">{current.romaji}</div>
            </div>

            <div className="space-y-2.5">
              {current.mnemonic && (
                <div className="rounded-[8px] bg-[var(--warning-soft)] border border-[var(--border-subtle)] px-3.5 py-2.5 text-xs text-[var(--ink-primary)] flex items-start gap-2">
                  <Lightbulb className="w-4 h-4 text-[var(--warning)] shrink-0 mt-0.5" />
                  <span>{current.mnemonic}</span>
                </div>
              )}
              <div className="notion-callout px-3.5 py-2.5 flex items-center justify-between gap-2">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-tertiary)]">
                    Từ ví dụ
                  </div>
                  <div className="font-jp text-base font-bold text-[var(--ink-primary)]">
                    {current.sampleWord}{' '}
                    <span className="font-sans text-xs font-normal text-[var(--ink-secondary)]">
                      — {current.sampleMeaning}
                    </span>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    speakJapanese(current.sampleWord)
                  }}
                  className="p-2 rounded-[8px] bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:bg-[var(--accent-soft)] text-[var(--accent)] cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Controls — Symmetric Equal Sizing Across All Devices */}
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
            isMastered
              ? 'bg-[var(--success)] text-white'
              : 'bg-[var(--success-soft)] hover:brightness-95 text-[var(--success)]'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{isMastered ? 'Đã thuộc ✓' : 'Đã thuộc'}</span>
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

/* ============================================================================
 * SUB-COMPONENT 3: QUIZ MODE (Multiple Choice + Audio + Typing Romaji)
 * ============================================================================ */
function KanaQuizMode({
  chars,
  onMarkMastered,
}: {
  chars: KanaChar[]
  onMarkMastered: (id: string, value: boolean) => void
}) {
  const [subMode, setSubMode] = useState<QuizSubMode>('kana-to-romaji')
  const [seed, setSeed] = useState(0)
  const [index, setIndex] = useState(0)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [typedValue, setTypedValue] = useState('')
  const [typedResult, setTypedResult] = useState<'correct' | 'wrong' | null>(null)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const questions = useMemo(() => {
    void seed
    const pool = shuffle(chars).slice(0, Math.min(20, chars.length))
    return pool.map((target) => {
      // Avoid duplicate romaji options (e.g. じ and ぢ both "ji")
      const others = shuffle(
        chars.filter((c) => c.id !== target.id && c.romaji !== target.romaji),
      ).slice(0, 3)
      const options = shuffle([target, ...others])
      return { target, options }
    })
  }, [chars, seed])

  const restart = (nextMode?: QuizSubMode) => {
    if (nextMode) setSubMode(nextMode)
    setSeed((s) => s + 1)
    setIndex(0)
    setSelectedId(null)
    setTypedValue('')
    setTypedResult(null)
    setScore(0)
    setStreak(0)
  }

  const currentQ = questions[index]

  // Prefetch current and next Kana quiz audio
  useEffect(() => {
    if (!currentQ) return
    const nextQ = questions[index + 1]
    prefetchJapanese([currentQ.target.kana, nextQ?.target.kana])
  }, [currentQ, questions, index])

  // Auto-play audio in audio-to-kana mode
  useEffect(() => {
    if (subMode === 'audio-to-kana' && currentQ && selectedId === null) {
      speakJapanese(currentQ.target.kana)
    }
  }, [subMode, currentQ, selectedId])

  // Auto-focus typing input
  useEffect(() => {
    if (subMode === 'type-romaji' && typedResult === null) {
      inputRef.current?.focus()
    }
  }, [subMode, index, typedResult])

  if (chars.length < 4) {
    return (
      <div className="max-w-xl mx-auto notion-card p-10 text-center text-sm text-[var(--ink-secondary)]">
        Vui lòng chọn ít nhất 4 ký tự để tạo bài luyện tập Quiz.
      </div>
    )
  }

  if (index >= questions.length) {
    const pct = Math.round((score / questions.length) * 100)
    return (
      <div className="max-w-lg mx-auto notion-card p-8 sm:p-10 text-center">
        <div className="w-14 h-14 mx-auto rounded-[12px] bg-[var(--warning-soft)] flex items-center justify-center mb-4">
          <Trophy className="w-7 h-7 text-[var(--warning)]" />
        </div>
        <h3 className="font-display text-2xl font-bold text-[var(--ink-primary)] mb-2">Hoàn thành lượt Quiz!</h3>
        <p className="text-sm text-[var(--ink-secondary)] mb-6">
          Bạn trả lời đúng <strong className="text-[var(--success)]">{score}/{questions.length}</strong> câu ({pct}%).
        </p>
        <button
          onClick={() => restart()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Làm lượt mới
        </button>
      </div>
    )
  }

  const isAnswered = subMode === 'type-romaji' ? typedResult !== null : selectedId !== null
  const isCorrect =
    subMode === 'type-romaji'
      ? typedResult === 'correct'
      : selectedId === currentQ.target.id

  const handleChoose = (optId: string) => {
    if (isAnswered) return
    setSelectedId(optId)
    speakJapanese(currentQ.target.kana)
    if (optId === currentQ.target.id) {
      setScore((s) => s + 1)
      setStreak((st) => st + 1)
      onMarkMastered(currentQ.target.id, true)
    } else {
      setStreak(0)
    }
  }

  const handleTypeSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (typedResult !== null) {
      handleNext()
      return
    }
    const clean = typedValue.trim().toLowerCase()
    if (!clean) return
    const accepted = [currentQ.target.romaji, ...(currentQ.target.altRomaji ?? [])]
    const ok = accepted.includes(clean)
    setTypedResult(ok ? 'correct' : 'wrong')
    speakJapanese(currentQ.target.kana)
    if (ok) {
      setScore((s) => s + 1)
      setStreak((st) => st + 1)
      onMarkMastered(currentQ.target.id, true)
    } else {
      setStreak(0)
    }
  }

  const handleNext = () => {
    setSelectedId(null)
    setTypedValue('')
    setTypedResult(null)
    setIndex((i) => i + 1)
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Top Bar */}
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

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 bg-[var(--surface-subtle)] border border-[var(--border-subtle)] p-1 rounded-[8px] w-full sm:w-auto">
          {(
            [
              { id: 'kana-to-romaji', label: 'Kana → Romaji' },
              { id: 'romaji-to-kana', label: 'Romaji → Kana' },
              { id: 'audio-to-kana', label: 'Nghe → Chữ' },
              { id: 'type-romaji', label: 'Gõ Romaji' },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              onClick={() => restart(m.id)}
              className={`inline-flex items-center justify-center px-2.5 py-1.5 rounded-[6px] text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                subMode === m.id
                  ? 'bg-[var(--surface-card)] text-[var(--ink-primary)]'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Question Card */}
      <div className="notion-focus-stage rounded-[12px] p-6 sm:p-8">
        <div className="flex flex-col items-center text-center mb-7">
          {subMode === 'audio-to-kana' ? (
            <button
              onClick={() => speakJapanese(currentQ.target.kana)}
              className="w-24 h-24 rounded-[12px] bg-[var(--accent-soft)] hover:brightness-95 border border-[var(--accent-border)] flex flex-col items-center justify-center text-[var(--accent)] transition cursor-pointer"
            >
              <Volume2 className="w-10 h-10 mb-1" />
              <span className="text-[11px] font-bold">Nghe lại</span>
            </button>
          ) : subMode === 'romaji-to-kana' ? (
            <>
              <div className="text-xs uppercase tracking-wider text-[#8A8275] font-semibold mb-1">
                Chọn chữ {currentQ.target.script === 'hiragana' ? 'Hiragana' : 'Katakana'} đúng
              </div>
              <div className="text-5xl sm:text-6xl font-bold text-[#1F1C18]">
                {currentQ.target.romaji}
              </div>
            </>
          ) : (
            <>
              <div className="font-jp text-7xl sm:text-8xl font-bold text-[#1F1C18] leading-none">
                {currentQ.target.kana}
              </div>
              <button
                onClick={() => speakJapanese(currentQ.target.kana)}
                className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F3EA] hover:bg-[#FBF4E4] text-[#1F3A5F] text-xs font-semibold border border-[#DDD4C3] cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Nghe phát âm
              </button>
            </>
          )}
        </div>

        {/* Typing Mode vs Multiple Choice */}
        {subMode === 'type-romaji' ? (
          <form onSubmit={handleTypeSubmit} className="max-w-sm mx-auto space-y-3">
            <div className="relative">
              <Keyboard className="w-4 h-4 text-[#8A8275] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                ref={inputRef}
                type="text"
                value={typedValue}
                onChange={(e) => setTypedValue(e.target.value)}
                disabled={typedResult !== null}
                placeholder="Gõ Romaji rồi nhấn Enter..."
                autoComplete="off"
                className={`w-full pl-10 pr-4 py-3 rounded-xl border-2 text-center text-lg font-bold focus:outline-none transition ${
                  typedResult === 'correct'
                    ? 'bg-[#EEF5F0] border-[#4A7C59] text-[#2F5238]'
                    : typedResult === 'wrong'
                      ? 'bg-[#FDF1EE] border-[#C83E2B] text-[#8C2417]'
                      : 'bg-[#F7F3EA] border-[#DDD4C3] focus:border-[#1F3A5F] text-[#1F1C18]'
                }`}
              />
            </div>
            {typedResult === null && (
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#C83E2B] hover:bg-[#A83020] text-white text-sm font-semibold cursor-pointer"
              >
                Kiểm tra (Enter)
              </button>
            )}
          </form>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {currentQ.options.map((opt) => {
              const isSelected = selectedId === opt.id
              const isRight = opt.id === currentQ.target.id

              let cls =
                'bg-[#F7F3EA] hover:bg-[#EFE9DC] border-[#DDD4C3] text-[#1F1C18]'
              if (isAnswered) {
                if (isRight) cls = 'bg-[#EEF5F0] border-[#4A7C59] text-[#2F5238]'
                else if (isSelected) cls = 'bg-[#FDF1EE] border-[#C83E2B] text-[#8C2417]'
                else cls = 'bg-[#F7F3EA] border-[#DDD4C3] text-[#8A8275] opacity-60'
              }

              return (
                <button
                  key={opt.id}
                  onClick={() => handleChoose(opt.id)}
                  disabled={isAnswered}
                  className={`p-5 rounded-2xl border-2 text-center transition flex items-center justify-center gap-2 cursor-pointer disabled:cursor-default ${cls}`}
                >
                  {subMode === 'kana-to-romaji' ? (
                    <span className="text-2xl font-bold">{opt.romaji}</span>
                  ) : (
                    <span className="font-jp text-3xl font-bold">{opt.kana}</span>
                  )}
                </button>
              )
            })}
          </div>
        )}

        {/* Feedback */}
        {isAnswered && (
          <div className="mt-6 pt-5 border-t border-[#EFE9DC]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div
                className={`text-sm font-bold ${
                  isCorrect ? 'text-[#3F6A4A]' : 'text-[#B53322]'
                }`}
              >
                {isCorrect
                  ? 'Chính xác! 🎉'
                  : `Chưa đúng — Đáp án: ${currentQ.target.kana} (${currentQ.target.romaji})`}
              </div>
              <span className="text-xs text-[#5B554C] font-jp">
                Ví dụ: <strong>{currentQ.target.sampleWord}</strong> ({currentQ.target.sampleMeaning})
              </span>
            </div>

            <button
              onClick={handleNext}
              className="w-full py-3 rounded-xl bg-[#1F3A5F] hover:bg-[#1F1C18] text-white font-semibold text-sm transition cursor-pointer"
            >
              {index + 1 < questions.length ? 'Câu tiếp theo →' : 'Xem kết quả'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

/* ============================================================================
 * SUB-COMPONENT 4: MATCH MODE (hirakata.io style Pair Matching Game)
 * ============================================================================ */
interface MatchTile {
  tileId: string
  charId: string
  romajiKey: string
  kind: 'kana' | 'romaji'
  label: string
  kanaForAudio: string
}

function KanaMatchGame({ chars }: { chars: KanaChar[] }) {
  const [round, setRound] = useState(0)
  const [matchedKeys, setMatchedKeys] = useState<Set<string>>(new Set())
  const [selectedTileId, setSelectedTileId] = useState<string | null>(null)
  const [wrongPair, setWrongPair] = useState<[string, string] | null>(null)
  const [mistakes, setMistakes] = useState(0)
  const [elapsedSec, setElapsedSec] = useState(0)

  const pairCount = Math.min(6, chars.length)

  const tiles = useMemo<MatchTile[]>(() => {
    void round
    // Pick unique romaji characters so pairs are unambiguous
    const picked: KanaChar[] = []
    const usedRomaji = new Set<string>()
    for (const c of shuffle(chars)) {
      if (usedRomaji.has(c.romaji)) continue
      usedRomaji.add(c.romaji)
      picked.push(c)
      if (picked.length >= pairCount) break
    }
    const list: MatchTile[] = []
    for (const c of picked) {
      list.push({
        tileId: `k-${c.id}`,
        charId: c.id,
        romajiKey: c.romaji,
        kind: 'kana',
        label: c.kana,
        kanaForAudio: c.kana,
      })
      list.push({
        tileId: `r-${c.id}`,
        charId: c.id,
        romajiKey: c.romaji,
        kind: 'romaji',
        label: c.romaji,
        kanaForAudio: c.kana,
      })
    }
    return shuffle(list)
  }, [chars, pairCount, round])

  const totalPairs = tiles.length / 2
  const isFinished = totalPairs > 0 && matchedKeys.size >= totalPairs

  // Reset on filter change
  useEffect(() => {
    setMatchedKeys(new Set())
    setSelectedTileId(null)
    setWrongPair(null)
    setMistakes(0)
    setElapsedSec(0)
  }, [chars, round])

  // Live timer
  useEffect(() => {
    if (isFinished || totalPairs === 0) return
    const timer = window.setInterval(() => {
      setElapsedSec((s) => s + 1)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [isFinished, totalPairs])

  const handleTileClick = (tile: MatchTile) => {
    if (matchedKeys.has(tile.romajiKey) || wrongPair) return
    if (selectedTileId === tile.tileId) {
      setSelectedTileId(null)
      return
    }
    if (!selectedTileId) {
      setSelectedTileId(tile.tileId)
      if (tile.kind === 'kana') speakJapanese(tile.kanaForAudio)
      return
    }

    const first = tiles.find((t) => t.tileId === selectedTileId)
    if (!first) return

    // Clicking another tile of the same kind switches selection
    if (first.kind === tile.kind) {
      setSelectedTileId(tile.tileId)
      if (tile.kind === 'kana') speakJapanese(tile.kanaForAudio)
      return
    }

    // Check match
    if (first.romajiKey === tile.romajiKey) {
      speakJapanese(tile.kanaForAudio)
      setMatchedKeys((prev) => new Set(prev).add(tile.romajiKey))
      setSelectedTileId(null)
    } else {
      setMistakes((m) => m + 1)
      setWrongPair([first.tileId, tile.tileId])
      window.setTimeout(() => {
        setWrongPair(null)
        setSelectedTileId(null)
      }, 450)
    }
  }

  if (totalPairs < 2) {
    return (
      <div className="max-w-xl mx-auto notion-card p-10 text-center text-sm text-[var(--ink-secondary)]">
        Vui lòng chọn ít nhất 2 ký tự để chơi chế độ Ghép cặp (Match).
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-4 text-sm font-semibold text-[#5B554C]">
          <span className="inline-flex items-center gap-1.5">
            <Timer className="w-4 h-4 text-[#1F3A5F]" />
            {elapsedSec}s
          </span>
          <span>
            Đã ghép: <strong className="text-[#3F6A4A]">{matchedKeys.size}</strong>/{totalPairs}
          </span>
          <span>
            Lỗi: <strong className="text-[#C83E2B]">{mistakes}</strong>
          </span>
        </div>

        <button
          onClick={() => setRound((r) => r + 1)}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#FFFDF9] border border-[#DDD4C3] hover:bg-[#F7F3EA] text-xs font-semibold text-[#3D3831] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Ván mới
        </button>
      </div>

      {isFinished ? (
        <div className="notion-card p-10 text-center">
          <div className="w-14 h-14 mx-auto rounded-[12px] bg-[var(--success-soft)] flex items-center justify-center mb-4">
            <Trophy className="w-7 h-7 text-[var(--success)]" />
          </div>
          <h3 className="font-display text-2xl font-bold text-[var(--ink-primary)] mb-2">Xuất sắc! Hoàn thành bảng ghép cặp 🎉</h3>
          <p className="text-sm text-[var(--ink-secondary)] mb-6">
            Thời gian: <strong className="text-[var(--ink-primary)]">{elapsedSec} giây</strong> • Số lần sai:{' '}
            <strong className="text-[var(--danger)]">{mistakes}</strong>
          </p>
          <button
            onClick={() => setRound((r) => r + 1)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Chơi ván tiếp theo
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {tiles.map((tile) => {
            const isMatched = matchedKeys.has(tile.romajiKey)
            const isSelected = selectedTileId === tile.tileId
            const isWrong = wrongPair?.includes(tile.tileId)

            return (
              <button
                key={tile.tileId}
                onClick={() => handleTileClick(tile)}
                disabled={isMatched}
                className={`h-24 sm:h-28 rounded-[12px] border flex flex-col items-center justify-center transition-all cursor-pointer disabled:cursor-default ${
                  isMatched
                    ? 'bg-[var(--success-soft)] border-[var(--success-border)] text-[var(--success)] opacity-45 scale-95'
                    : isWrong
                      ? 'bg-[var(--danger-soft)] border-[var(--danger)] text-[var(--danger)]'
                      : isSelected
                        ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)] -translate-y-0.5'
                        : 'bg-[var(--surface-card)] border-[var(--border-subtle)] hover:border-[var(--accent)] text-[var(--ink-primary)]'
                }`}
              >
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#8A8275] mb-1">
                  {tile.kind === 'kana' ? 'Kana' : 'Romaji'}
                </span>
                <span
                  className={
                    tile.kind === 'kana'
                      ? 'font-jp text-3xl sm:text-4xl font-bold'
                      : 'text-xl sm:text-2xl font-bold'
                  }
                >
                  {tile.label}
                </span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
