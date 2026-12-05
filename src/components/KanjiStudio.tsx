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
  Plus,
  Search,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react'
import type { KanjiDeck, KanjiItem, KanjiProgress } from '../types/kanji'
import type { Topic, VocabItem } from '../types/vocab'
import { KanjiFlashcardDeck } from './KanjiFlashcardDeck'
import { KanjiQuizMode } from './KanjiQuizMode'
import { AppSelect } from './AppSelect'
import { speakJapanese } from '../utils/speech'

type KanjiTab = 'explore' | 'flashcards' | 'quiz'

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
      <section className="rounded-3xl bg-white border border-[#E7E2D8] p-6 sm:p-8 shadow-[0_6px_24px_rgba(30,41,59,0.04)] mb-7">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF2FF] border border-[#C7D2FE] text-[#3730A3] text-xs font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Học Kanji qua Chiết tự • Hình tượng cách nhớ • Từ vựng liên quan
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1E293B] flex items-center gap-2.5 flex-wrap">
              <span>{activeDeck?.title}</span>
              <span className="font-jp text-[#D94F3D]">漢字</span>
            </h1>
            <p className="text-sm text-[#475569] mt-1.5 max-w-2xl">
              {activeDeck?.description}
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-2 shrink-0 min-w-[200px]">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#065F46]">
              <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
              Đã thuộc {masteredCount}/{allItems.length} chữ ({pct}%)
            </div>
            <div className="w-full sm:w-52 h-2.5 rounded-full bg-[#F1EDE6] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#10B981] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Deck switcher (if multiple decks) + Tabs + Add Kanji */}
        <div className="mt-6 pt-5 border-t border-[#F1EDE6] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'explore', label: `Bảng Kanji (${filteredItems.length})`, icon: BookOpen },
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
                      ? 'bg-[#2B3A67] text-white shadow-xs'
                      : 'bg-[#FAF8F5] text-[#475569] hover:text-[#1E293B] hover:bg-[#F1EDE6]'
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
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#D94F3D] hover:bg-[#C24130] text-white text-xs font-semibold transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Thêm chữ Kanji
            </button>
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
                    ? 'bg-[#1E293B] text-white border-[#1E293B]'
                    : 'bg-white text-[#475569] border-[#E2DCD0] hover:border-[#2B3A67]'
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
              <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm theo Kanji, Hán Việt, Onyomi, Kunyomi, nghĩa..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-white border border-[#E2DCD0] focus:border-[#2B3A67] focus:outline-none text-sm"
              />
            </div>

            <button
              onClick={() => setOnlyBookmarked((b) => !b)}
              className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                onlyBookmarked
                  ? 'bg-[#FEF3C7] border-[#FDE68A] text-[#92400E]'
                  : 'bg-white border-[#E2DCD0] text-[#475569] hover:text-[#1E293B]'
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
            <div className="rounded-2xl bg-white border border-[#E7E2D8] p-10 text-center text-sm text-[#64748B]">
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
                        ? 'bg-[#FCFFFD] border-[#A7F3D0] hover:border-[#10B981]'
                        : 'bg-white border-[#E7E2D8] hover:border-[#2B3A67] hover:shadow-[0_8px_24px_rgba(30,41,59,0.07)]'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mb-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#FAF3E8] text-[#B45309]">
                        {item.hanViet}
                      </span>
                      <div className="flex items-center gap-1">
                        {isBookmarked && (
                          <Bookmark className="w-3.5 h-3.5 text-[#D97706]" fill="currentColor" />
                        )}
                        {isMastered && <CheckCircle2 className="w-4 h-4 text-[#10B981]" />}
                      </div>
                    </div>

                    <div className="text-center my-2">
                      <div className="font-jp text-5xl font-bold text-[#1E293B] group-hover:text-[#2B3A67] group-hover:scale-105 transition-transform leading-tight">
                        {item.kanji}
                      </div>
                    </div>

                    <div className="mt-2 pt-2 border-t border-[#F4F1EA] text-center">
                      <div className="text-xs font-bold text-[#D94F3D] line-clamp-1">
                        {item.meaning}
                      </div>
                      <div className="font-jp text-[11px] text-[#64748B] truncate mt-0.5">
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

      {/* TAB 2: KANJI FLASHCARDS */}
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
            className="bg-white rounded-3xl border border-[#E7E2D8] max-w-2xl w-full p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#FAF3E8] text-[#B45309] border border-[#EFE2CE]">
                  {detailKanji.category}
                </span>
                <span className="text-xs text-[#94A3B8]">
                  {detailIndex + 1} / {filteredItems.length}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => onToggleBookmark(detailKanji.id)}
                  className={`p-2 rounded-xl transition cursor-pointer ${
                    progress.bookmarked[detailKanji.id]
                      ? 'bg-[#FEF3C7] text-[#D97706]'
                      : 'text-[#94A3B8] hover:bg-[#FAF8F5]'
                  }`}
                  title="Đánh dấu ôn lại"
                >
                  <Bookmark
                    className="w-4 h-4"
                    fill={progress.bookmarked[detailKanji.id] ? 'currentColor' : 'none'}
                  />
                </button>
                <button
                  onClick={() => onToggleMastered(detailKanji.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                    progress.mastered[detailKanji.id]
                      ? 'bg-[#059669] text-white'
                      : 'bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {progress.mastered[detailKanji.id] ? 'Đã thuộc' : 'Đánh dấu thuộc'}
                </button>
                <button
                  onClick={() => setDetailKanjiId(null)}
                  className="p-2 rounded-xl text-[#64748B] hover:bg-[#FAF8F5] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Kanji Hero + Readings */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-6">
              <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-3xl bg-[#FAF8F5] border-2 border-[#E2DCD0] flex items-center justify-center shrink-0">
                <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-[#DDD6C9]" />
                <div className="absolute inset-y-0 left-1/2 border-l border-dashed border-[#DDD6C9]" />
                <span className="relative font-jp text-7xl sm:text-8xl font-bold text-[#1E293B]">
                  {detailKanji.kanji}
                </span>
              </div>

              <div className="flex-1 text-center sm:text-left">
                <div className="inline-flex items-center gap-2 mb-1.5">
                  <span className="inline-flex items-center justify-center text-xs font-bold uppercase tracking-wider leading-none px-3 pt-[7px] pb-[6px] rounded-full bg-[#2B3A67] text-white">
                    Hán Việt: {detailKanji.hanViet}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#D94F3D] mb-3">
                  {detailKanji.meaning}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left">
                  <div className="rounded-xl bg-[#FAF8F5] border border-[#EFECE6] px-3.5 py-2.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                      Onyomi (Âm On)
                    </div>
                    <div className="font-jp text-sm font-semibold text-[#1E293B] mt-0.5">
                      {detailKanji.onyomi}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#FAF8F5] border border-[#EFECE6] px-3.5 py-2.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                      Kunyomi (Âm Kun)
                    </div>
                    <div className="font-jp text-sm font-semibold text-[#1E293B] mt-0.5">
                      {detailKanji.kunyomi}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mnemonic & Radicals */}
            <div className="rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] p-4 sm:p-5 mb-6">
              <div className="flex items-center gap-2 text-sm font-bold text-[#B45309] mb-1.5">
                <Lightbulb className="w-4 h-4" />
                Cách nhớ & Phân tích bộ thủ
              </div>
              <div className="text-xs font-semibold text-[#92400E] bg-white/70 inline-block px-2.5 py-1 rounded-lg border border-[#FDE68A] mb-2">
                Cấu tạo: {detailKanji.components}
              </div>
              <p className="text-sm text-[#78350F] leading-relaxed">{detailKanji.mnemonic}</p>
            </div>

            {/* Curated Related Vocabulary */}
            <div className="mb-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-2.5">
                Từ vựng tiêu biểu chứa chữ「{detailKanji.kanji}」
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {detailKanji.relatedWords.map((rw, idx) => (
                  <button
                    key={idx}
                    onClick={() => speakJapanese(rw.word)}
                    className="text-left rounded-2xl bg-[#FAF8F5] hover:bg-[#FAF3E8] border border-[#E7E2D8] p-3.5 transition cursor-pointer group"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-jp font-bold text-base text-[#1E293B]">
                        {rw.word}
                      </span>
                      <Volume2 className="w-4 h-4 text-[#94A3B8] group-hover:text-[#2B3A67]" />
                    </div>
                    <div className="font-jp text-xs text-[#64748B] mt-0.5">{rw.reading}</div>
                    <div className="text-xs font-semibold text-[#D94F3D] mt-1">{rw.meaning}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Auto-matched Minna N5 Vocabulary */}
            {matchedTopicVocab.length > 0 && (
              <div className="mb-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-2.5">
                  Từ vựng mở rộng trong giáo trình Minna N5
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {matchedTopicVocab.map(({ vocab, lessonTitle }) => (
                    <button
                      key={vocab.id}
                      onClick={() => speakJapanese(vocab.hiragana || vocab.kanji)}
                      className="text-left rounded-xl bg-white hover:bg-[#FAF8F5] border border-[#E7E2D8] px-3.5 py-2.5 flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2 flex-wrap">
                          <span className="font-jp font-bold text-sm text-[#1E293B]">
                            {vocab.kanji}
                          </span>
                          <span className="font-jp text-xs text-[#64748B]">{vocab.hiragana}</span>
                        </div>
                        <div className="text-xs text-[#475569] truncate">{vocab.meaning}</div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#F1EDE6] text-[#64748B]">
                          {lessonTitle}
                        </span>
                        <Volume2 className="w-3.5 h-3.5 text-[#2B3A67]" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Prev / Next Navigation */}
            <div className="flex items-center justify-between pt-4 border-t border-[#F1EDE6]">
              <button
                onClick={() => {
                  const prevIdx =
                    (detailIndex - 1 + filteredItems.length) % filteredItems.length
                  setDetailKanjiId(filteredItems[prevIdx].id)
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FAF8F5] hover:bg-[#F1EDE6] text-xs font-semibold text-[#334155] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Chữ trước
              </button>
              <button
                onClick={() => {
                  const nextIdx = (detailIndex + 1) % filteredItems.length
                  setDetailKanjiId(filteredItems[nextIdx].id)
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2B3A67] hover:bg-[#1E293B] text-xs font-semibold text-white cursor-pointer"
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
      <div className="bg-white rounded-3xl border border-[#E7E2D8] max-w-lg w-full p-6 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-[#1E293B]">Thêm chữ Kanji mới</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#64748B] hover:bg-[#FAF8F5] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-3 gap-2.5">
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">Kanji *</label>
              <input
                required
                value={kanji}
                onChange={(e) => setKanji(e.target.value)}
                placeholder="VD: 駅"
                className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] font-jp text-lg text-center"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">Hán Việt *</label>
              <input
                required
                value={hanViet}
                onChange={(e) => setHanViet(e.target.value)}
                placeholder="VD: Dịch"
                className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">Nhóm</label>
              <input
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="N4, Đời sống..."
                className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">Nghĩa *</label>
            <input
              required
              value={meaning}
              onChange={(e) => setMeaning(e.target.value)}
              placeholder="VD: Nhà ga"
              className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">Onyomi</label>
              <input
                value={onyomi}
                onChange={(e) => setOnyomi(e.target.value)}
                placeholder="VD: エキ"
                className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] font-jp text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">Kunyomi</label>
              <input
                value={kunyomi}
                onChange={(e) => setKunyomi(e.target.value)}
                placeholder="VD: —"
                className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] font-jp text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">
              Phân tích bộ thủ
            </label>
            <input
              value={components}
              onChange={(e) => setComponents(e.target.value)}
              placeholder="VD: 馬 (Mã - ngựa) + 尺 (Xích - thước đo)"
              className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">
              Cách nhớ (Mnemonic)
            </label>
            <textarea
              rows={2}
              value={mnemonic}
              onChange={(e) => setMnemonic(e.target.value)}
              placeholder="Câu chuyện hình tượng giúp nhớ nhanh chữ Kanji này..."
              className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] text-sm"
            />
          </div>

          <div className="pt-2 border-t border-[#F1EDE6]">
            <div className="text-xs font-bold text-[#2B3A67] mb-2">Từ vựng liên quan (tùy chọn)</div>
            <div className="grid grid-cols-3 gap-2">
              <input
                value={relWord}
                onChange={(e) => setRelWord(e.target.value)}
                placeholder="Từ (VD: 駅前)"
                className="px-2.5 py-2 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] font-jp text-xs"
              />
              <input
                value={relReading}
                onChange={(e) => setRelReading(e.target.value)}
                placeholder="Đọc (えきまえ)"
                className="px-2.5 py-2 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] font-jp text-xs"
              />
              <input
                value={relMeaning}
                onChange={(e) => setRelMeaning(e.target.value)}
                placeholder="Nghĩa (Trước ga)"
                className="px-2.5 py-2 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] text-xs"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm text-[#64748B] hover:bg-[#FAF8F5] cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#D94F3D] text-white text-sm font-semibold cursor-pointer"
            >
              Lưu chữ Kanji
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
