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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-[#FFFDF9] bg-seigaiha border border-[#DDD4C3] shadow-[0_6px_24px_rgba(31,28,24,0.04)] mb-7">
        <div className="h-[3px] w-full bg-gradient-to-r from-[#1F3A5F] via-[#1F3A5F]/70 to-[#C83E2B]" />
        <div className="p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EDF2F8] border border-[#C8D6E8] text-[#1F3A5F] text-xs font-semibold mb-3">
                <BookOpen className="w-3.5 h-3.5" />
                Học Kanji qua Chiết tự • Hình tượng cách nhớ • Từ vựng liên quan
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1F1C18] flex items-center gap-2.5 flex-wrap">
                <span>{activeDeck?.title}</span>
                <span className="font-mincho text-[#C83E2B]">漢字</span>
              </h1>
              <p className="text-sm text-[#5B554C] mt-1.5 max-w-2xl">
                {activeDeck?.description}
              </p>
            </div>

          <div className="flex flex-col sm:items-end gap-2 shrink-0 min-w-[200px]">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#2F5238]">
              <CheckCircle2 className="w-4 h-4 text-[#4A7C59]" />
              Đã thuộc {masteredCount}/{allItems.length} chữ ({pct}%)
            </div>
            <div className="w-full sm:w-52 h-2.5 rounded-full bg-[#EFE9DC] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#4A7C59] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Deck switcher (if multiple decks) + Tabs + Add Kanji */}
        <div className="mt-6 pt-5 border-t border-[#EFE9DC] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'explore', label: `Bảng Kanji (${filteredItems.length})`, icon: BookOpen },
                { id: 'write', label: 'Tập viết', icon: PenTool },
                { id: 'flashcards', label: 'Flashcards 3D', icon: Layers },
                { id: 'quiz', label: 'Luyện tập Quiz', icon: HelpCircle },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-[#1F3A5F] text-white shadow-xs'
                      : 'bg-[#F7F3EA] text-[#5B554C] hover:text-[#1F1C18] hover:bg-[#EFE9DC]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              )
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {decks.length > 1 && (
              <AppSelect
                ariaLabel="Chọn bộ Kanji"
                value={selectedDeckId}
                minWidth={230}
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
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#C83E2B] hover:bg-[#A83020] text-[#FFFDF9] text-xs font-semibold transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Thêm chữ Kanji
            </button>
          </div>
        </div>
        </div>
      </section>

      {/* Category Pills & Search */}
      <div className="mb-6 space-y-3">
        <div className="flex flex-wrap gap-2">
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
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                  active
                    ? 'bg-[#1F1C18] text-white border-[#1F1C18]'
                    : 'bg-[#FFFDF9] text-[#5B554C] border-[#DDD4C3] hover:border-[#1F3A5F]'
                }`}
              >
                {cat} <span className="opacity-70">({count})</span>
              </button>
            )
          })}
        </div>

        {activeTab === 'explore' && (
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#8A8275] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm theo Kanji, Hán Việt, Onyomi, Kunyomi, nghĩa..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#FFFDF9] border border-[#DDD4C3] focus:border-[#1F3A5F] focus:outline-none text-sm"
              />
            </div>

            <button
              onClick={() => setOnlyBookmarked((b) => !b)}
              className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                onlyBookmarked
                  ? 'bg-[#FBF4E4] border-[#E9D5A3] text-[#7A4F0F]'
                  : 'bg-[#FFFDF9] border-[#DDD4C3] text-[#5B554C] hover:text-[#1F1C18]'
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
            <div className="rounded-2xl bg-[#FFFDF9] border border-[#DDD4C3] p-10 text-center text-sm text-[#5B554C]">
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
                    className={`group relative text-left rounded-2xl border p-4 transition-all cursor-pointer flex flex-col justify-between ${
                      isMastered
                        ? 'bg-[#F6FAF7] border-[#BDD6C4] hover:border-[#4A7C59]'
                        : 'bg-[#FFFDF9] border-[#DDD4C3] hover:border-[#1F3A5F] hover:shadow-[0_8px_24px_rgba(31,28,24,0.07)]'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mb-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#FBF4E4] text-[#8E5D12]">
                        {item.hanViet}
                      </span>
                      <div className="flex items-center gap-1">
                        {isBookmarked && (
                          <Bookmark className="w-3.5 h-3.5 text-[#B87A1E]" fill="currentColor" />
                        )}
                        {isMastered && <CheckCircle2 className="w-4 h-4 text-[#4A7C59]" />}
                      </div>
                    </div>

                    <div className="text-center my-2">
                      <div className="font-jp text-5xl font-bold text-[#1F1C18] group-hover:text-[#1F3A5F] group-hover:scale-105 transition-transform leading-tight">
                        {item.kanji}
                      </div>
                    </div>

                    <div className="mt-2 pt-2 border-t border-[#EFE9DC] text-center">
                      <div className="text-xs font-bold text-[#C83E2B] line-clamp-1">
                        {item.meaning}
                      </div>
                      <div className="font-jp text-[11px] text-[#5B554C] truncate mt-0.5">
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
            className="bg-[#FFFDF9] rounded-3xl border border-[#DDD4C3] max-w-2xl w-full p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 mb-5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#FBF4E4] text-[#8E5D12] border border-[#E9D5A3]">
                  {detailKanji.category}
                </span>
                <span className="text-xs text-[#8A8275]">
                  {detailIndex + 1} / {filteredItems.length}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  onClick={() => onToggleBookmark(detailKanji.id)}
                  className={`p-2 rounded-xl transition cursor-pointer ${
                    progress.bookmarked[detailKanji.id]
                      ? 'bg-[#FBF4E4] text-[#B87A1E]'
                      : 'text-[#8A8275] hover:bg-[#F7F3EA]'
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
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#FDF1EE] hover:bg-[#FAE3DD] text-[#C83E2B] border border-[#F2C9C0] transition cursor-pointer"
                  title="Mở bảng tập viết cho chữ Kanji này"
                >
                  <PenTool className="w-3.5 h-3.5" />
                  Tập viết
                </button>
                <button
                  onClick={() => onToggleMastered(detailKanji.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                    progress.mastered[detailKanji.id]
                      ? 'bg-[#3F6A4A] text-white'
                      : 'bg-[#EEF5F0] text-[#3F6A4A] border border-[#BDD6C4]'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {progress.mastered[detailKanji.id] ? 'Đã thuộc' : 'Đánh dấu thuộc'}
                </button>
                <button
                  onClick={() => setDetailKanjiId(null)}
                  className="p-2 rounded-xl text-[#5B554C] hover:bg-[#F7F3EA] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Kanji Hero + Readings */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-6">
              <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-3xl bg-[#F7F3EA] border-2 border-[#DDD4C3] flex items-center justify-center shrink-0">
                <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-[#D1C6B3]" />
                <div className="absolute inset-y-0 left-1/2 border-l border-dashed border-[#D1C6B3]" />
                <span className="relative font-jp text-7xl sm:text-8xl font-bold text-[#1F1C18]">
                  {detailKanji.kanji}
                </span>
              </div>

              <div className="flex-1 text-center sm:text-left">
                <div className="inline-flex items-center gap-2 mb-1.5">
                  <span className="inline-flex items-center justify-center text-xs font-bold uppercase tracking-wider leading-none px-3 pt-[7px] pb-[6px] rounded-full bg-[#1F3A5F] text-white">
                    Hán Việt: {detailKanji.hanViet}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#C83E2B] mb-3">
                  {detailKanji.meaning}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left">
                  <div className="rounded-xl bg-[#F7F3EA] border border-[#EAE2D3] px-3.5 py-2.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#5B554C]">
                      Onyomi (Âm On)
                    </div>
                    <div className="font-jp text-sm font-semibold text-[#1F1C18] mt-0.5">
                      {detailKanji.onyomi}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#F7F3EA] border border-[#EAE2D3] px-3.5 py-2.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#5B554C]">
                      Kunyomi (Âm Kun)
                    </div>
                    <div className="font-jp text-sm font-semibold text-[#1F1C18] mt-0.5">
                      {detailKanji.kunyomi}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mnemonic & Radicals */}
            <div className="rounded-2xl bg-[#FCF7EB] border border-[#E9D5A3] p-4 sm:p-5 mb-6">
              <div className="flex items-center gap-2 text-sm font-bold text-[#8E5D12] mb-1.5">
                <Lightbulb className="w-4 h-4" />
                Cách nhớ & Phân tích bộ thủ
              </div>
              <div className="text-xs font-semibold text-[#7A4F0F] bg-[#FFFDF9]/70 inline-block px-2.5 py-1 rounded-lg border border-[#E9D5A3] mb-2">
                Cấu tạo: {detailKanji.components}
              </div>
              <p className="text-sm text-[#6B4410] leading-relaxed">{detailKanji.mnemonic}</p>
            </div>

            {/* Curated Related Vocabulary */}
            <div className="mb-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#5B554C] mb-2.5">
                Từ vựng tiêu biểu chứa chữ「{detailKanji.kanji}」
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {detailKanji.relatedWords.map((rw, idx) => (
                  <button
                    key={idx}
                    onClick={() => speakJapanese(rw.word)}
                    className="text-left rounded-2xl bg-[#F7F3EA] hover:bg-[#FBF4E4] border border-[#DDD4C3] p-3.5 transition cursor-pointer group"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-jp font-bold text-base text-[#1F1C18]">
                        {rw.word}
                      </span>
                      <Volume2 className="w-4 h-4 text-[#8A8275] group-hover:text-[#1F3A5F]" />
                    </div>
                    <div className="font-jp text-xs text-[#5B554C] mt-0.5">{rw.reading}</div>
                    <div className="text-xs font-semibold text-[#C83E2B] mt-1">{rw.meaning}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Auto-matched Minna N5 Vocabulary */}
            {matchedTopicVocab.length > 0 && (
              <div className="mb-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#5B554C] mb-2.5">
                  Từ vựng mở rộng trong giáo trình Minna N5
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {matchedTopicVocab.map(({ vocab, lessonTitle }) => (
                    <button
                      key={vocab.id}
                      onClick={() => speakJapanese(vocab.hiragana || vocab.kanji)}
                      className="text-left rounded-xl bg-[#FFFDF9] hover:bg-[#F7F3EA] border border-[#DDD4C3] px-3.5 py-2.5 flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2 flex-wrap">
                          <span className="font-jp font-bold text-sm text-[#1F1C18]">
                            {vocab.kanji}
                          </span>
                          <span className="font-jp text-xs text-[#5B554C]">{vocab.hiragana}</span>
                        </div>
                        <div className="text-xs text-[#5B554C] truncate">{vocab.meaning}</div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#EFE9DC] text-[#5B554C]">
                          {lessonTitle}
                        </span>
                        <Volume2 className="w-3.5 h-3.5 text-[#1F3A5F]" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Prev / Next Navigation */}
            <div className="flex items-center justify-between pt-4 border-t border-[#EFE9DC]">
              <button
                onClick={() => {
                  const prevIdx =
                    (detailIndex - 1 + filteredItems.length) % filteredItems.length
                  setDetailKanjiId(filteredItems[prevIdx].id)
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F7F3EA] hover:bg-[#EFE9DC] text-xs font-semibold text-[#3D3831] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Chữ trước
              </button>
              <button
                onClick={() => {
                  const nextIdx = (detailIndex + 1) % filteredItems.length
                  setDetailKanjiId(filteredItems[nextIdx].id)
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1F3A5F] hover:bg-[#1F1C18] text-xs font-semibold text-white cursor-pointer"
              >
                Chữ tiếp theo
                <ChevronRight className="w-4 h-4" />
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
      <div className="bg-[#FFFDF9] rounded-3xl border border-[#DDD4C3] max-w-lg w-full p-6 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-[#1F1C18]">Thêm chữ Kanji mới</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#5B554C] hover:bg-[#F7F3EA] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-3 gap-2.5">
            <div>
              <label className="block text-xs font-semibold text-[#5B554C] mb-1">Kanji *</label>
              <input
                required
                value={kanji}
                onChange={(e) => setKanji(e.target.value)}
                placeholder="VD: 駅"
                className="w-full px-3 py-2 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] font-jp text-lg text-center"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5B554C] mb-1">Hán Việt *</label>
              <input
                required
                value={hanViet}
                onChange={(e) => setHanViet(e.target.value)}
                placeholder="VD: Dịch"
                className="w-full px-3 py-2 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5B554C] mb-1">Nhóm</label>
              <input
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="N4, Đời sống..."
                className="w-full px-3 py-2 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#5B554C] mb-1">Nghĩa *</label>
            <input
              required
              value={meaning}
              onChange={(e) => setMeaning(e.target.value)}
              placeholder="VD: Nhà ga"
              className="w-full px-3 py-2 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-semibold text-[#5B554C] mb-1">Onyomi</label>
              <input
                value={onyomi}
                onChange={(e) => setOnyomi(e.target.value)}
                placeholder="VD: エキ"
                className="w-full px-3 py-2 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] font-jp text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5B554C] mb-1">Kunyomi</label>
              <input
                value={kunyomi}
                onChange={(e) => setKunyomi(e.target.value)}
                placeholder="VD: —"
                className="w-full px-3 py-2 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] font-jp text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#5B554C] mb-1">
              Phân tích bộ thủ
            </label>
            <input
              value={components}
              onChange={(e) => setComponents(e.target.value)}
              placeholder="VD: 馬 (Mã - ngựa) + 尺 (Xích - thước đo)"
              className="w-full px-3 py-2 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#5B554C] mb-1">
              Cách nhớ (Mnemonic)
            </label>
            <textarea
              rows={2}
              value={mnemonic}
              onChange={(e) => setMnemonic(e.target.value)}
              placeholder="Câu chuyện hình tượng giúp nhớ nhanh chữ Kanji này..."
              className="w-full px-3 py-2 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] text-sm"
            />
          </div>

          <div className="pt-2 border-t border-[#EFE9DC]">
            <div className="text-xs font-bold text-[#1F3A5F] mb-2">Từ vựng liên quan (tùy chọn)</div>
            <div className="grid grid-cols-3 gap-2">
              <input
                value={relWord}
                onChange={(e) => setRelWord(e.target.value)}
                placeholder="Từ (VD: 駅前)"
                className="px-2.5 py-2 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] font-jp text-xs"
              />
              <input
                value={relReading}
                onChange={(e) => setRelReading(e.target.value)}
                placeholder="Đọc (えきまえ)"
                className="px-2.5 py-2 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] font-jp text-xs"
              />
              <input
                value={relMeaning}
                onChange={(e) => setRelMeaning(e.target.value)}
                placeholder="Nghĩa (Trước ga)"
                className="px-2.5 py-2 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] text-xs"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm text-[#5B554C] hover:bg-[#F7F3EA] cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#C83E2B] text-white text-sm font-semibold cursor-pointer"
            >
              Lưu chữ Kanji
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
