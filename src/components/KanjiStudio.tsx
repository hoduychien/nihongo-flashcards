import { useEffect, useMemo, useState } from 'react'
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Layers,
  Lightbulb,
  PenTool,
  Plus,
  Search,
  Volume2,
  X,
} from 'lucide-react'
import type { KanjiDeck, KanjiItem, KanjiProgress } from '../types/kanji'
import type { Topic, VocabItem } from '../types/vocab'
import { KanjiFlashcardDeck } from './KanjiFlashcardDeck'
import { KanjiQuizMode } from './KanjiQuizMode'
import { KanjiWritingPad } from './KanjiWritingPad'
import { AppSelect } from './AppSelect'
import { ProgressRing } from './ProgressRing'
import { speakJapanese } from '../utils/speech'

type KanjiTab = 'explore' | 'write' | 'flashcards' | 'quiz'

interface KanjiStudioProps {
  decks: KanjiDeck[]
  topics: Topic[]
  activeTopicId?: string | null
  progress: KanjiProgress
  onToggleMastered: (id: string, value?: boolean) => void
  onToggleBookmark: (id: string) => void
  onAddCustomKanji: (item: KanjiItem) => void
}

export function KanjiStudio({
  decks,
  topics,
  activeTopicId,
  progress,
  onToggleMastered,
  onToggleBookmark,
  onAddCustomKanji,
}: KanjiStudioProps) {
  const matchedDeck = decks.find((d) => d.topicId === activeTopicId) ?? decks[0]
  const [selectedDeckId, setSelectedDeckId] = useState(matchedDeck?.id ?? '')

  useEffect(() => {
    const byTopic = decks.find((d) => d.topicId === activeTopicId)
    if (byTopic) {
      setSelectedDeckId(byTopic.id)
      setSelectedCategory('Tất cả')
      setDetailKanjiId(null)
    }
  }, [activeTopicId, decks])
  const [activeTab, setActiveTab] = useState<KanjiTab>('explore')
  const [selectedCategory, setSelectedCategory] = useState<string>('Tất cả')
  const [searchQuery, setSearchQuery] = useState('')
  const [onlyBookmarked, setOnlyBookmarked] = useState(false)
  const [detailKanjiId, setDetailKanjiId] = useState<string | null>(null)
  const [writingKanjiId, setWritingKanjiId] = useState<string | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)

  const activeDeck = decks.find((d) => d.id === selectedDeckId) ?? decks[0]
  const allItems = useMemo(() => activeDeck?.items ?? [], [activeDeck])

  // Categories list
  const categories = useMemo(() => {
    const set = new Set<string>()
    for (const item of allItems) set.add(item.category)
    return ['Tất cả', ...Array.from(set)]
  }, [allItems])

  // Filtered Kanji items
  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return allItems.filter((item) => {
      if (selectedCategory !== 'Tất cả' && item.category !== selectedCategory) return false
      if (onlyBookmarked && !progress.bookmarked[item.id]) return false
      if (!q) return true
      return (
        item.kanji.includes(q) ||
        item.hanViet.toLowerCase().includes(q) ||
        item.onyomi.toLowerCase().includes(q) ||
        item.kunyomi.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.mnemonic.toLowerCase().includes(q)
      )
    })
  }, [allItems, selectedCategory, onlyBookmarked, searchQuery, progress.bookmarked])

  const masteredCount = allItems.filter((k) => progress.mastered[k.id]).length
  const pct = allItems.length > 0 ? Math.round((masteredCount / allItems.length) * 100) : 0

  const detailIndex = detailKanjiId
    ? filteredItems.findIndex((k) => k.id === detailKanjiId)
    : -1
  const detailKanji = detailIndex >= 0 ? filteredItems[detailIndex] : null

  // Cross-reference vocabulary from all Topics (Minna N5, etc.) containing this Kanji
  const matchedTopicVocab = useMemo(() => {
    if (!detailKanji) return []
    const hits: { vocab: VocabItem; lessonTitle: string }[] = []
    const seen = new Set(detailKanji.relatedWords.map((rw) => rw.word))
    for (const topic of topics) {
      for (const lesson of topic.lessons) {
        for (const v of lesson.vocab) {
          if (v.kanji.includes(detailKanji.kanji) && !seen.has(v.kanji)) {
            seen.add(v.kanji)
            hits.push({ vocab: v, lessonTitle: lesson.title })
          }
        }
      }
    }
    return hits.slice(0, 6)
  }, [detailKanji, topics])

  return (
    <div className="max-w-[1040px] mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-6">
      {/* Notion Page Header + Database View Underline Tabs */}
      <header className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="min-w-0 space-y-1">
            <h1 className="font-display text-2xl sm:text-[34px] font-bold text-[var(--ink-primary)] tracking-[-0.03em]">
              {activeDeck?.title}
            </h1>
            <p className="font-editorial text-[16px] text-[var(--ink-secondary)] max-w-2xl leading-[1.55]">
              {activeDeck?.description}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 self-start sm:self-center">
            <ProgressRing percent={pct} size={52} strokeWidth={4.5} showLabel />
            <div className="text-xs leading-snug">
              <div className="font-semibold text-[var(--ink-primary)] tabular-nums">
                {masteredCount}/{allItems.length} chữ
              </div>
              <div className="text-[var(--ink-tertiary)]">Đã thuộc</div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-0.5">
          <div className="inline-flex flex-wrap items-center gap-1">
            {(
              [
                { id: 'explore', label: `Bảng Kanji (${filteredItems.length})`, icon: BookOpen },
                { id: 'write', label: 'Tập viết', icon: PenTool },
                { id: 'flashcards', label: 'Flashcards', icon: Layers },
                { id: 'quiz', label: 'Quiz', icon: HelpCircle },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2.5 border-b-2 text-[13.5px] font-semibold transition cursor-pointer -mb-px ${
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
                  {tab.label}
                </button>
              )
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2 pb-2">
            {decks.length > 1 && (
              <AppSelect
                ariaLabel="Chọn bộ Kanji"
                value={selectedDeckId}
                minWidth={220}
                options={decks.map((d) => ({
                  value: d.id,
                  label: d.title,
                  badge: `${d.items.length} chữ`,
                }))}
                onChange={(nextId) => {
                  setSelectedDeckId(nextId)
                  setSelectedCategory('Tất cả')
                }}
              />
            )}

            <button
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-semibold transition cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Thêm Kanji
            </button>
          </div>
        </div>
      </header>

      {/* Category Pills & Search */}
      <div className="space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => {
            const active = selectedCategory === cat
            const count =
              cat === 'Tất cả'
                ? allItems.length
                : allItems.filter((k) => k.category === cat).length
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-full text-xs font-semibold border transition cursor-pointer ${
                  active
                    ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                    : 'bg-[var(--surface-card)] text-[var(--ink-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {cat} <span className="opacity-75">({count})</span>
              </button>
            )
          })}
        </div>

        {activeTab === 'explore' && (
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[var(--ink-tertiary)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm theo Kanji, Hán Việt, Onyomi, Kunyomi, nghĩa..."
                className="w-full pl-9 pr-3.5 py-2 rounded-[8px] bg-[var(--surface-card)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none text-sm text-[var(--ink-primary)]"
              />
            </div>

            <button
              onClick={() => setOnlyBookmarked((b) => !b)}
              className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-[8px] text-xs font-semibold border transition cursor-pointer ${
                onlyBookmarked
                  ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]'
                  : 'bg-[var(--surface-card)] border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              Chỉ chữ đã đánh dấu
            </button>
          </div>
        )}
      </div>

      {/* TAB 1: EXPLORE KANJI GRID */}
      {activeTab === 'explore' && (
        <>
          {filteredItems.length === 0 ? (
            <div className="notion-card p-10 text-center text-sm text-[var(--ink-secondary)]">
              Không tìm thấy chữ Kanji nào phù hợp.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
              {filteredItems.map((item) => {
                const isMastered = Boolean(progress.mastered[item.id])
                const isBookmarked = Boolean(progress.bookmarked[item.id])

                return (
                  <button
                    key={item.id}
                    onClick={() => setDetailKanjiId(item.id)}
                    className={`group relative text-left rounded-[12px] border p-4 transition-colors cursor-pointer flex flex-col justify-between ${
                      isMastered
                        ? 'bg-[var(--success-soft)] border-[var(--success-border)]'
                        : 'bg-[var(--surface-card)] border-[var(--border-subtle)] hover:border-[var(--accent)]'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mb-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                        {item.hanViet}
                      </span>
                      <div className="flex items-center gap-1">
                        {isBookmarked && (
                          <Bookmark className="w-3.5 h-3.5 text-[var(--warning)]" fill="currentColor" />
                        )}
                        {isMastered && <CheckCircle2 className="w-4 h-4 text-[var(--success)]" />}
                      </div>
                    </div>

                    <div className="text-center my-2">
                      <div className="font-mincho text-5xl font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent)] group-hover:scale-105 transition-transform leading-tight">
                        {item.kanji}
                      </div>
                    </div>

                    <div className="mt-2 pt-2 border-t border-[var(--border-subtle)] text-center">
                      <div className="text-xs font-bold text-[var(--ink-primary)] line-clamp-1">
                        {item.meaning}
                      </div>
                      <div className="font-jp text-[11px] text-[var(--ink-secondary)] truncate mt-0.5">
                        {item.onyomi !== '—' ? item.onyomi : item.kunyomi}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          )}
        </>
      )}

      {/* TAB 2: KANJI WRITING PRACTICE (iPad / Touch / Apple Pencil) */}
      {activeTab === 'write' && (
        <KanjiWritingPad
          items={filteredItems}
          initialKanjiId={writingKanjiId}
          progress={progress}
          onToggleMastered={onToggleMastered}
          onToggleBookmark={onToggleBookmark}
        />
      )}

      {/* TAB 3: KANJI FLASHCARDS */}
      {activeTab === 'flashcards' && (
        <KanjiFlashcardDeck
          items={filteredItems}
          mastered={progress.mastered}
          onToggleMastered={onToggleMastered}
        />
      )}

      {/* TAB 3: KANJI QUIZ */}
      {activeTab === 'quiz' && (
        <KanjiQuizMode
          items={filteredItems}
          onMarkMastered={(id, val) => onToggleMastered(id, val)}
        />
      )}

      {/* DETAIL MODAL */}
      {detailKanji && (
        <div
          onClick={() => setDetailKanjiId(null)}
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="notion-focus-stage rounded-[12px] max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
          >
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 mb-5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                  {detailKanji.category}
                </span>
                <span className="text-xs text-[var(--ink-tertiary)] tabular-nums">
                  {detailIndex + 1} / {filteredItems.length}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  onClick={() => onToggleBookmark(detailKanji.id)}
                  className={`p-2 rounded-[8px] transition cursor-pointer ${
                    progress.bookmarked[detailKanji.id]
                      ? 'bg-[var(--warning-soft)] text-[var(--warning)]'
                      : 'text-[var(--ink-tertiary)] hover:bg-[var(--surface-subtle)]'
                  }`}
                  title="Đánh dấu ôn lại"
                >
                  <Bookmark
                    className="w-4 h-4"
                    fill={progress.bookmarked[detailKanji.id] ? 'currentColor' : 'none'}
                  />
                </button>
                <button
                  onClick={() => {
                    setWritingKanjiId(detailKanji.id)
                    setDetailKanjiId(null)
                    setActiveTab('write')
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] text-xs font-semibold bg-[var(--accent-soft)] hover:brightness-95 text-[var(--accent)] transition cursor-pointer"
                  title="Mở bảng tập viết cho chữ Kanji này"
                >
                  <PenTool className="w-3.5 h-3.5" />
                  Tập viết
                </button>
                <button
                  onClick={() => onToggleMastered(detailKanji.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] text-xs font-semibold transition cursor-pointer ${
                    progress.mastered[detailKanji.id]
                      ? 'bg-[var(--success)] text-white'
                      : 'bg-[var(--success-soft)] text-[var(--success)]'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {progress.mastered[detailKanji.id] ? 'Đã thuộc' : 'Đánh dấu thuộc'}
                </button>
                <button
                  onClick={() => setDetailKanjiId(null)}
                  className="p-2 rounded-[8px] text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Kanji Hero + Readings */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-6">
              <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-[12px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
                <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-[var(--border-strong)]" />
                <div className="absolute inset-y-0 left-1/2 border-l border-dashed border-[var(--border-strong)]" />
                <span className="relative font-mincho text-7xl sm:text-8xl font-bold text-[var(--ink-primary)]">
                  {detailKanji.kanji}
                </span>
              </div>

              <div className="flex-1 text-center sm:text-left">
                <div className="inline-flex items-center gap-2 mb-1.5">
                  <span className="inline-flex items-center justify-center text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[var(--accent)] text-white">
                    Hán Việt: {detailKanji.hanViet}
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--accent)] tracking-[-0.02em] mb-3">
                  {detailKanji.meaning}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left">
                  <div className="notion-callout px-3.5 py-2.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-tertiary)]">
                      Onyomi (Âm On)
                    </div>
                    <div className="font-jp text-sm font-semibold text-[var(--ink-primary)] mt-0.5">
                      {detailKanji.onyomi}
                    </div>
                  </div>
                  <div className="notion-callout px-3.5 py-2.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-tertiary)]">
                      Kunyomi (Âm Kun)
                    </div>
                    <div className="font-jp text-sm font-semibold text-[var(--ink-primary)] mt-0.5">
                      {detailKanji.kunyomi}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mnemonic & Radicals */}
            <div className="rounded-[8px] bg-[var(--warning-soft)] border border-[var(--border-subtle)] p-4 sm:p-5 mb-6">
              <div className="flex items-center gap-2 text-sm font-bold text-[var(--ink-primary)] mb-1.5">
                <Lightbulb className="w-4 h-4 text-[var(--warning)]" />
                Cách nhớ & Phân tích bộ thủ
              </div>
              <div className="text-xs font-semibold text-[var(--ink-primary)] bg-[var(--surface-card)]/80 inline-block px-2.5 py-1 rounded-[6px] border border-[var(--border-subtle)] mb-2">
                Cấu tạo: {detailKanji.components}
              </div>
              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">{detailKanji.mnemonic}</p>
            </div>

            {/* Curated Related Vocabulary */}
            <div className="mb-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--ink-tertiary)] mb-2.5">
                Từ vựng tiêu biểu chứa chữ「{detailKanji.kanji}」
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {detailKanji.relatedWords.map((rw, idx) => (
                  <button
                    key={idx}
                    onClick={() => speakJapanese(rw.word)}
                    className="text-left rounded-[8px] bg-[var(--surface-canvas)] hover:bg-[var(--accent-soft)] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] p-3.5 transition cursor-pointer group"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-jp font-bold text-base text-[var(--ink-primary)]">
                        {rw.word}
                      </span>
                      <Volume2 className="w-4 h-4 text-[var(--ink-tertiary)] group-hover:text-[var(--accent)]" />
                    </div>
                    <div className="font-jp text-xs text-[var(--ink-secondary)] mt-0.5">{rw.reading}</div>
                    <div className="text-xs font-semibold text-[var(--accent)] mt-1">{rw.meaning}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Auto-matched Minna N5 Vocabulary */}
            {matchedTopicVocab.length > 0 && (
              <div className="mb-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--ink-tertiary)] mb-2.5">
                  Từ vựng mở rộng trong giáo trình Minna N5
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {matchedTopicVocab.map(({ vocab, lessonTitle }) => (
                    <button
                      key={vocab.id}
                      onClick={() => speakJapanese(vocab.hiragana || vocab.kanji)}
                      className="text-left rounded-[8px] bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)] border border-[var(--border-subtle)] px-3.5 py-2.5 flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2 flex-wrap">
                          <span className="font-jp font-bold text-sm text-[var(--ink-primary)]">
                            {vocab.kanji}
                          </span>
                          <span className="font-jp text-xs text-[var(--ink-secondary)]">{vocab.hiragana}</span>
                        </div>
                        <div className="text-xs text-[var(--ink-secondary)] truncate">{vocab.meaning}</div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[var(--surface-subtle)] text-[var(--ink-secondary)]">
                          {lessonTitle}
                        </span>
                        <Volume2 className="w-3.5 h-3.5 text-[var(--accent)]" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Prev / Next Navigation (Symmetric Equal Widths Preserved) */}
            <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center sm:justify-between pt-4 border-t border-[var(--border-subtle)]">
              <button
                onClick={() => {
                  const prevIdx =
                    (detailIndex - 1 + filteredItems.length) % filteredItems.length
                  setDetailKanjiId(filteredItems[prevIdx].id)
                }}
                className="w-full sm:w-[10.5rem] min-h-10 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-[8px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] hover:bg-[var(--surface-subtle)] text-xs font-semibold text-[var(--ink-primary)] whitespace-nowrap transition cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 shrink-0" />
                Chữ trước
              </button>
              <button
                onClick={() => {
                  const nextIdx = (detailIndex + 1) % filteredItems.length
                  setDetailKanjiId(filteredItems[nextIdx].id)
                }}
                className="w-full sm:w-[10.5rem] min-h-10 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-xs font-semibold text-white whitespace-nowrap transition cursor-pointer"
              >
                Chữ tiếp theo
                <ChevronRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADD CUSTOM KANJI MODAL */}
      {showAddModal && (
        <AddKanjiModal
          onClose={() => setShowAddModal(false)}
          onSave={(newItem) => {
            onAddCustomKanji(newItem)
            setShowAddModal(false)
          }}
        />
      )}
    </div>
  )
}

function AddKanjiModal({
  onClose,
  onSave,
}: {
  onClose: () => void
  onSave: (item: KanjiItem) => void
}) {
  const [kanji, setKanji] = useState('')
  const [hanViet, setHanViet] = useState('')
  const [onyomi, setOnyomi] = useState('')
  const [kunyomi, setKunyomi] = useState('')
  const [meaning, setMeaning] = useState('')
  const [category, setCategory] = useState('Mở rộng')
  const [components, setComponents] = useState('')
  const [mnemonic, setMnemonic] = useState('')
  const [relWord, setRelWord] = useState('')
  const [relReading, setRelReading] = useState('')
  const [relMeaning, setRelMeaning] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!kanji.trim() || !hanViet.trim() || !meaning.trim()) return
    onSave({
      id: `custom-kanji-${Date.now()}`,
      kanji: kanji.trim(),
      hanViet: hanViet.trim(),
      onyomi: onyomi.trim() || '—',
      kunyomi: kunyomi.trim() || '—',
      meaning: meaning.trim(),
      category: category.trim() || 'Mở rộng',
      components: components.trim() || 'Chữ tự thêm',
      mnemonic: mnemonic.trim() || 'Ghi chú cách nhớ cá nhân.',
      relatedWords:
        relWord.trim() && relMeaning.trim()
          ? [{ word: relWord.trim(), reading: relReading.trim() || relWord.trim(), meaning: relMeaning.trim() }]
          : [],
    })
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4">
      <div className="notion-focus-stage rounded-[12px] max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)] tracking-[-0.015em]">Thêm chữ Kanji mới</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-[8px] text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-3 gap-2.5">
            <div>
              <label className="block text-xs font-semibold text-[var(--ink-secondary)] mb-1">Kanji *</label>
              <input
                required
                value={kanji}
                onChange={(e) => setKanji(e.target.value)}
                placeholder="VD: 駅"
                className="w-full px-3 py-2 rounded-[8px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none font-jp text-lg text-center text-[var(--ink-primary)]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--ink-secondary)] mb-1">Hán Việt *</label>
              <input
                required
                value={hanViet}
                onChange={(e) => setHanViet(e.target.value)}
                placeholder="VD: Dịch"
                className="w-full px-3 py-2 rounded-[8px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none text-sm text-[var(--ink-primary)]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--ink-secondary)] mb-1">Nhóm</label>
              <input
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="N4, Đời sống..."
                className="w-full px-3 py-2 rounded-[8px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none text-sm text-[var(--ink-primary)]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--ink-secondary)] mb-1">Nghĩa *</label>
            <input
              required
              value={meaning}
              onChange={(e) => setMeaning(e.target.value)}
              placeholder="VD: Nhà ga"
              className="w-full px-3 py-2 rounded-[8px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none text-sm text-[var(--ink-primary)]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-semibold text-[var(--ink-secondary)] mb-1">Onyomi</label>
              <input
                value={onyomi}
                onChange={(e) => setOnyomi(e.target.value)}
                placeholder="VD: エキ"
                className="w-full px-3 py-2 rounded-[8px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none font-jp text-sm text-[var(--ink-primary)]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--ink-secondary)] mb-1">Kunyomi</label>
              <input
                value={kunyomi}
                onChange={(e) => setKunyomi(e.target.value)}
                placeholder="VD: —"
                className="w-full px-3 py-2 rounded-[8px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none font-jp text-sm text-[var(--ink-primary)]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--ink-secondary)] mb-1">
              Phân tích bộ thủ
            </label>
            <input
              value={components}
              onChange={(e) => setComponents(e.target.value)}
              placeholder="VD: 馬 (Mã - ngựa) + 尺 (Xích - thước đo)"
              className="w-full px-3 py-2 rounded-[8px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none text-sm text-[var(--ink-primary)]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--ink-secondary)] mb-1">
              Cách nhớ (Mnemonic)
            </label>
            <textarea
              rows={2}
              value={mnemonic}
              onChange={(e) => setMnemonic(e.target.value)}
              placeholder="Câu chuyện hình tượng giúp nhớ nhanh chữ Kanji này..."
              className="w-full px-3 py-2 rounded-[8px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none text-sm text-[var(--ink-primary)]"
            />
          </div>

          <div className="pt-2 border-t border-[var(--border-subtle)]">
            <div className="text-xs font-bold text-[var(--accent)] mb-2">Từ vựng liên quan (tùy chọn)</div>
            <div className="grid grid-cols-3 gap-2">
              <input
                value={relWord}
                onChange={(e) => setRelWord(e.target.value)}
                placeholder="Từ (VD: 駅前)"
                className="px-2.5 py-2 rounded-[8px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none font-jp text-xs text-[var(--ink-primary)]"
              />
              <input
                value={relReading}
                onChange={(e) => setRelReading(e.target.value)}
                placeholder="Đọc (えきまえ)"
                className="px-2.5 py-2 rounded-[8px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none font-jp text-xs text-[var(--ink-primary)]"
              />
              <input
                value={relMeaning}
                onChange={(e) => setRelMeaning(e.target.value)}
                placeholder="Nghĩa (Trước ga)"
                className="px-2.5 py-2 rounded-[8px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none text-xs text-[var(--ink-primary)]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:justify-end pt-3">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-[9.5rem] min-h-10 inline-flex items-center justify-center px-4 py-2 rounded-[8px] text-sm font-semibold text-[var(--ink-secondary)] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] hover:bg-[var(--surface-subtle)] whitespace-nowrap transition cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="w-full sm:w-[9.5rem] min-h-10 inline-flex items-center justify-center px-4 py-2 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold whitespace-nowrap transition cursor-pointer"
            >
              Lưu chữ Kanji
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
