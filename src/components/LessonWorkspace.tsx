import { useMemo, useState } from 'react'
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Bookmark,
  CheckCircle2,
  GraduationCap,
  HelpCircle,
  Image,
  ImageOff,
  Layers,
  MessageSquare,
  Plus,
  Puzzle,
  Search,
  Type,
  Volume2,
} from 'lucide-react'
import type { LearningProgress, Lesson, Topic } from '../types/vocab'
import type { DisplaySettings } from '../utils/storage'
import type { LessonTab } from '../utils/urlState'
import { StickerImage } from './StickerImage'
import { FlashcardDeck } from './FlashcardDeck'
import { QuizMode } from './QuizMode'
import { KaiwaPractice } from './KaiwaPractice'
import { GrammarPractice } from './GrammarPractice'
import { AppSelect } from './AppSelect'
import { CURATED_GRAMMAR_EXERCISES } from '../data/grammarExercises'
import { buildGrammarExercisePool } from '../utils/sentenceBuilder'
import { speakJapanese, type JapaneseVoiceId } from '../utils/speech'
import { getVocabReadings, kanaToRomaji } from '../utils/romaji'

interface LessonWorkspaceProps {
  topic: Topic
  lesson: Lesson
  activeTab: LessonTab
  onTabChange: (tab: LessonTab) => void
  progress: LearningProgress
  displaySettings: DisplaySettings
  voice: JapaneseVoiceId
  onToggleVoice: () => void
  onToggleIllustration: () => void
  onToggleRomaji: () => void
  onBackToTopic: () => void
  onSelectLesson: (lessonId: string) => void
  onToggleMastered: (vocabId: string, value?: boolean) => void
  onToggleBookmark: (vocabId: string) => void
  onAddVocab?: () => void
}

export function LessonWorkspace({
  topic,
  lesson,
  activeTab,
  onTabChange,
  progress,
  displaySettings,
  voice,
  onToggleVoice,
  onToggleIllustration,
  onToggleRomaji,
  onBackToTopic,
  onSelectLesson,
  onToggleMastered,
  onToggleBookmark,
  onAddVocab,
}: LessonWorkspaceProps) {
  const [filterText, setFilterText] = useState('')
  const [showOnlyBookmarked, setShowOnlyBookmarked] = useState(false)

  const filteredVocab = useMemo(() => {
    const q = filterText.trim().toLowerCase()
    return lesson.vocab.filter((v) => {
      if (showOnlyBookmarked && !progress.bookmarked[v.id]) return false
      if (!q) return true
      return (
        v.kanji.toLowerCase().includes(q) ||
        v.hiragana.toLowerCase().includes(q) ||
        v.meaning.toLowerCase().includes(q) ||
        v.example.japanese.toLowerCase().includes(q) ||
        v.example.grammarPoint.toLowerCase().includes(q)
      )
    })
  }, [lesson.vocab, filterText, showOnlyBookmarked, progress.bookmarked])

  const masteredCount = lesson.vocab.filter((v) => progress.mastered[v.id]).length
  const pct =
    lesson.vocab.length > 0 ? Math.round((masteredCount / lesson.vocab.length) * 100) : 0

  const currentLessonIdx = topic.lessons.findIndex((l) => l.id === lesson.id)
  const prevLesson = currentLessonIdx > 0 ? topic.lessons[currentLessonIdx - 1] : null
  const nextLesson =
    currentLessonIdx >= 0 && currentLessonIdx < topic.lessons.length - 1
      ? topic.lessons[currentLessonIdx + 1]
      : null

  const grammarExerciseCount = useMemo(
    () =>
      buildGrammarExercisePool(
        [topic],
        CURATED_GRAMMAR_EXERCISES,
        topic.id,
        lesson.lessonNumber,
      ).length,
    [topic, lesson.lessonNumber],
  )

  const tabs: { id: LessonTab; label: string; icon: typeof BookOpen }[] = [
    { id: 'vocab', label: 'Từ vựng & Ví dụ', icon: BookOpen },
    { id: 'flashcards', label: 'Flashcards 3D', icon: Layers },
    ...(lesson.grammar.length > 0
      ? [{ id: 'grammar' as const, label: `Ngữ pháp (${lesson.grammar.length})`, icon: GraduationCap }]
      : []),
    ...(grammarExerciseCount > 0
      ? [{ id: 'grammar-practice' as const, label: `Ghép câu (${grammarExerciseCount})`, icon: Puzzle }]
      : []),
    ...(lesson.kaiwa
      ? [{ id: 'kaiwa' as const, label: 'Kaiwa (Luyện nói)', icon: MessageSquare }]
      : []),
    { id: 'quiz', label: 'Luyện tập Quiz', icon: HelpCircle },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <button
          onClick={onBackToTopic}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#64748B] hover:text-[#1E293B] transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {topic.title}
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {prevLesson && (
            <button
              onClick={() => onSelectLesson(prevLesson.id)}
              className="px-3 py-2 rounded-xl bg-white border border-[#E2DCD0] hover:bg-[#FAF8F5] text-xs font-semibold text-[#334155] cursor-pointer"
            >
              ← {prevLesson.title}
            </button>
          )}
          {topic.lessons.length > 1 && (
            <AppSelect
              ariaLabel="Chuyển bài học nhanh"
              value={lesson.id}
              minWidth={210}
              isSearchable
              placeholder="Chọn bài..."
              options={topic.lessons.map((l) => ({
                value: l.id,
                label: l.subtitle ? `${l.title} — ${l.subtitle}` : l.title,
                badge: `${l.vocab.length} từ`,
              }))}
              onChange={(nextId) => onSelectLesson(nextId)}
            />
          )}
          {nextLesson && (
            <button
              onClick={() => onSelectLesson(nextLesson.id)}
              className="px-3 py-2 rounded-xl bg-white border border-[#E2DCD0] hover:bg-[#FAF8F5] text-xs font-semibold text-[#334155] cursor-pointer"
            >
              {nextLesson.title} →
            </button>
          )}
        </div>
      </div>

      {/* Lesson Header Card */}
      <div className="rounded-3xl bg-white border border-[#E7E2D8] p-6 shadow-[0_4px_20px_rgba(30,41,59,0.03)] mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FAF3E8] text-[#B45309] border border-[#EFE2CE]">
                {topic.level}
              </span>
              <span className="text-xs text-[#64748B] font-medium">
                {lesson.vocab.length} từ vựng
                {lesson.grammar.length > 0 ? ` • ${lesson.grammar.length} ngữ pháp` : ''}
                {lesson.kaiwa ? ' • 1 bài Kaiwa' : ''}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1E293B]">
              {lesson.title}
              {lesson.subtitle && (
                <span className="text-base sm:text-lg font-medium text-[#64748B] ml-2.5">
                  — {lesson.subtitle}
                </span>
              )}
            </h1>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="text-right">
              <div className="text-xs font-semibold text-[#065F46]">
                Đã thuộc {masteredCount}/{lesson.vocab.length} ({pct}%)
              </div>
              <div className="w-36 h-2 rounded-full bg-[#F1EDE6] overflow-hidden mt-1">
                <div
                  className="h-full rounded-full bg-[#10B981] transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-6 pt-4 border-t border-[#F1EDE6] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-[#D94F3D] text-white shadow-xs'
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
            {/* Native Japanese Voice Toggle: Nanami (Female) / Keita (Male) */}
            <button
              type="button"
              onClick={onToggleVoice}
              title="Đổi giọng đọc bản xứ Nhật (Nanami Nữ / Keita Nam)"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border bg-[#FFF7ED] border-[#FED7AA] text-[#9A3412] hover:bg-[#FFEDD5] transition cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>{voice === 'nanami' ? 'Nanami (Nữ)' : 'Keita (Nam)'}</span>
            </button>

            {/* Display Toggles: Illustration & Romaji */}
            <button
              type="button"
              onClick={onToggleIllustration}
              aria-pressed={displaySettings.showIllustration}
              title={
                displaySettings.showIllustration
                  ? 'Đang bật hình minh họa — Nhấn để ẩn'
                  : 'Đang ẩn hình minh họa — Nhấn để bật'
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                displaySettings.showIllustration
                  ? 'bg-[#EEF2FF] border-[#C7D2FE] text-[#3730A3]'
                  : 'bg-[#FAF8F5] border-[#E2DCD0] text-[#94A3B8] hover:text-[#475569]'
              }`}
            >
              {displaySettings.showIllustration ? (
                <Image className="w-3.5 h-3.5" />
              ) : (
                <ImageOff className="w-3.5 h-3.5" />
              )}
              <span>Hình minh họa</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                  displaySettings.showIllustration
                    ? 'bg-[#3730A3]/10 text-[#3730A3]'
                    : 'bg-[#E2DCD0]/70 text-[#64748B]'
                }`}
              >
                {displaySettings.showIllustration ? 'Bật' : 'Tắt'}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleRomaji}
              aria-pressed={displaySettings.showRomaji}
              title={
                displaySettings.showRomaji
                  ? 'Đang bật phiên âm Romaji — Nhấn để ẩn'
                  : 'Đang ẩn phiên âm Romaji — Nhấn để bật'
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                displaySettings.showRomaji
                  ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                  : 'bg-[#FAF8F5] border-[#E2DCD0] text-[#94A3B8] hover:text-[#475569]'
              }`}
            >
              <Type className="w-3.5 h-3.5" />
              <span>Romaji</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                  displaySettings.showRomaji
                    ? 'bg-[#065F46]/10 text-[#065F46]'
                    : 'bg-[#E2DCD0]/70 text-[#64748B]'
                }`}
              >
                {displaySettings.showRomaji ? 'Bật' : 'Tắt'}
              </span>
            </button>

            {onAddVocab && (
              <button
                onClick={onAddVocab}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2B3A67] hover:bg-[#1E293B] text-white text-xs font-semibold transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Thêm từ vựng
              </button>
            )}
          </div>
        </div>
      </div>

      {/* TAB 1: VOCABULARY LIST */}
      {activeTab === 'vocab' && (
        <div>
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between mb-5">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                placeholder="Lọc từ trong bài hoặc theo mẫu ngữ pháp..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-white border border-[#E2DCD0] focus:border-[#D94F3D] focus:outline-none text-sm"
              />
            </div>

            <button
              onClick={() => setShowOnlyBookmarked((b) => !b)}
              className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                showOnlyBookmarked
                  ? 'bg-[#FEF3C7] border-[#FDE68A] text-[#92400E]'
                  : 'bg-white border-[#E2DCD0] text-[#475569] hover:text-[#1E293B]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              Chỉ từ đã đánh dấu
            </button>
          </div>

          {filteredVocab.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#E7E2D8] p-10 text-center text-sm text-[#64748B]">
              Không có từ vựng nào phù hợp với bộ lọc.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredVocab.map((item) => {
                const isMastered = Boolean(progress.mastered[item.id])
                const isBookmarked = Boolean(progress.bookmarked[item.id])
                const { cleanHiragana, romaji } = getVocabReadings(item.kanji, item.hiragana)

                return (
                  <article
                    key={item.id}
                    className={`rounded-2xl bg-white border p-5 transition-all flex flex-col justify-between ${
                      isMastered
                        ? 'border-[#A7F3D0] bg-[#FCFFFD]'
                        : 'border-[#E7E2D8] hover:border-[#D94F3D]/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5 min-w-0">
                        {displaySettings.showIllustration && (
                          <div className="w-14 h-14 rounded-2xl bg-[#FAF8F5] border border-[#EDE8DF] flex items-center justify-center p-2 shrink-0">
                            <StickerImage sticker={item.sticker} alt={item.meaning} size="md" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="flex items-baseline gap-2 flex-wrap">
                            <h3 className="font-jp text-xl font-bold text-[#1E293B] leading-snug">
                              {item.kanji}
                            </h3>
                            {cleanHiragana && cleanHiragana !== item.kanji && (
                              <span className="font-jp text-sm text-[#64748B]">
                                {cleanHiragana}
                              </span>
                            )}
                          </div>
                          {displaySettings.showRomaji && romaji && (
                            <div className="text-xs font-medium text-[#64748B] tracking-wide mt-0.5">
                              {romaji}
                            </div>
                          )}
                          <div className="text-base font-semibold text-[#D94F3D] mt-0.5">
                            {item.meaning}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => speakJapanese(cleanHiragana || item.kanji)}
                          className="p-2 rounded-xl text-[#475569] hover:text-[#2B3A67] hover:bg-[#FAF8F5] transition cursor-pointer"
                          title="Nghe phát âm từ vựng"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onToggleBookmark(item.id)}
                          className={`p-2 rounded-xl transition cursor-pointer ${
                            isBookmarked
                              ? 'text-[#D97706] bg-[#FEF3C7]'
                              : 'text-[#94A3B8] hover:text-[#D97706] hover:bg-[#FAF8F5]'
                          }`}
                          title="Đánh dấu để ôn lại"
                        >
                          <Bookmark className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} />
                        </button>
                        <button
                          onClick={() => onToggleMastered(item.id)}
                          className={`p-2 rounded-xl transition cursor-pointer ${
                            isMastered
                              ? 'text-[#059669] bg-[#ECFDF5]'
                              : 'text-[#94A3B8] hover:text-[#059669] hover:bg-[#FAF8F5]'
                          }`}
                          title={isMastered ? 'Đã thuộc' : 'Đánh dấu đã thuộc'}
                        >
                          <CheckCircle2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-4 rounded-xl bg-[#FAF8F5] border border-[#F0EBE1] p-3.5">
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="inline-flex items-center text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FAF3E8] text-[#B45309] border border-[#EFE2CE]">
                          Ngữ pháp: {item.example.grammarPoint}
                        </span>
                        <button
                          onClick={() => speakJapanese(item.example.japanese)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#2B3A67] hover:text-[#D94F3D] transition cursor-pointer shrink-0"
                          title="Nghe câu ví dụ"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          Đọc câu
                        </button>
                      </div>
                      <p className="font-jp text-sm sm:text-[15px] font-semibold text-[#1E293B]">
                        {item.example.japanese}
                      </p>
                      <p className="font-jp text-xs text-[#64748B] mt-0.5">
                        {item.example.reading}
                      </p>
                      {displaySettings.showRomaji && item.example.reading && (
                        <p className="text-[11px] italic text-[#94A3B8] mt-0.5">
                          {kanaToRomaji(item.example.reading)}
                        </p>
                      )}
                      <p className="text-xs sm:text-sm text-[#334155] mt-1.5 pt-1.5 border-t border-[#ECE7DD]">
                        {item.example.vietnamese}
                      </p>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: FLASHCARDS */}
      {activeTab === 'flashcards' && (
        <FlashcardDeck
          vocab={lesson.vocab}
          mastered={progress.mastered}
          showIllustration={displaySettings.showIllustration}
          showRomaji={displaySettings.showRomaji}
          onToggleMastered={onToggleMastered}
        />
      )}

      {/* TAB 3: DETAILED GRAMMAR */}
      {activeTab === 'grammar' && (
        <div className="space-y-5">
          {lesson.grammar.length === 0 ? (
            <div className="rounded-3xl bg-white border border-[#E7E2D8] p-10 text-center text-sm text-[#64748B]">
              Chưa có nội dung ngữ pháp cho bài học này.
            </div>
          ) : (
            lesson.grammar.map((g, idx) => (
              <section
                key={idx}
                className="rounded-3xl bg-white border border-[#E7E2D8] p-6 shadow-[0_3px_14px_rgba(30,41,59,0.03)]"
              >
                {/* Pattern Header */}
                <div className="flex flex-wrap items-start gap-3 mb-3">
                  <span className="w-8 h-8 rounded-xl bg-[#2B3A67] text-white font-bold text-sm flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-jp text-lg sm:text-xl font-bold text-[#2B3A67] leading-snug">
                      {g.pattern}
                    </h3>
                    <div className="text-sm sm:text-base font-semibold text-[#D94F3D] mt-0.5">
                      {g.meaning}
                    </div>
                  </div>
                </div>

                {/* Explanation */}
                {g.explanation && (
                  <p className="text-sm text-[#334155] leading-relaxed mb-3 pl-0 sm:pl-11">
                    {g.explanation}
                  </p>
                )}

                {/* Important Note */}
                {g.note && (
                  <div className="sm:ml-11 mb-4 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] px-3.5 py-2.5 flex items-start gap-2 text-xs sm:text-sm text-[#92400E]">
                    <AlertCircle className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                    <div>
                      <strong>Lưu ý:</strong> {g.note}
                    </div>
                  </div>
                )}

                {/* Concrete Examples */}
                {g.examples && g.examples.length > 0 && (
                  <div className="sm:ml-11 space-y-2.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                      Ví dụ minh họa
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {g.examples.map((ex, eIdx) => (
                        <div
                          key={eIdx}
                          className="rounded-2xl bg-[#FAF8F5] border border-[#EFECE6] p-3.5 flex items-start justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <p className="font-jp text-sm sm:text-[15px] font-semibold text-[#1E293B]">
                              {ex.japanese}
                            </p>
                            <p className="font-jp text-xs text-[#64748B] mt-0.5">
                              {ex.reading}
                            </p>
                            {displaySettings.showRomaji && ex.reading && (
                              <p className="text-[11px] italic text-[#94A3B8] mt-0.5">
                                {kanaToRomaji(ex.reading)}
                              </p>
                            )}
                            <p className="text-xs sm:text-sm text-[#334155] mt-1.5 pt-1.5 border-t border-[#EAE5DC]">
                              {ex.vietnamese}
                            </p>
                          </div>
                          <button
                            onClick={() => speakJapanese(ex.japanese)}
                            className="p-2 rounded-xl bg-white border border-[#E2DCD0] text-[#2B3A67] hover:text-[#D94F3D] hover:border-[#D94F3D]/40 transition cursor-pointer shrink-0"
                            title="Nghe ví dụ"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            ))
          )}

          {/* Extra Conjugation Tables (Bài 14, 17, 18, 19, 20) */}
          {lesson.grammarExtras?.map((extra, idx) => (
            <div
              key={idx}
              className="rounded-3xl bg-white border border-[#E7E2D8] overflow-hidden shadow-xs"
            >
              <div className="px-6 py-4 bg-[#FAF3E8] border-b border-[#EFE2CE]">
                <h3 className="font-bold text-[#92400E] text-sm sm:text-base">
                  {extra.title}
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#EFECE6] text-xs uppercase tracking-wider text-[#64748B] bg-[#FCFBF9]">
                      <th className="py-3 px-6 font-semibold w-1/3">{extra.headers[0]}</th>
                      <th className="py-3 px-6 font-semibold w-2/3">{extra.headers[1]}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3EFE8] text-sm">
                    {extra.rows.map(([col1, col2], rIdx) => (
                      <tr key={rIdx} className="hover:bg-[#FAF8F5]/70">
                        <td className="py-3.5 px-6 font-semibold text-[#1E293B] font-jp">
                          {col1}
                        </td>
                        <td className="py-3.5 px-6 font-jp text-[#2B3A67] font-medium">
                          {col2}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3B: GRAMMAR SENTENCE-BUILDING PRACTICE */}
      {activeTab === 'grammar-practice' && (
        <GrammarPractice
          topics={[topic]}
          initialTopicId={topic.id}
          initialLessonNumber={lesson.lessonNumber}
          mode="lesson"
          showRomaji={displaySettings.showRomaji}
        />
      )}

      {/* TAB 4: KAIWA SPEAKING */}
      {activeTab === 'kaiwa' && lesson.kaiwa && (
        <KaiwaPractice kaiwa={lesson.kaiwa} showRomaji={displaySettings.showRomaji} />
      )}

      {/* TAB 5: QUIZ */}
      {activeTab === 'quiz' && (
        <QuizMode
          vocab={lesson.vocab}
          showIllustration={displaySettings.showIllustration}
          showRomaji={displaySettings.showRomaji}
          onMarkMastered={(vocabId, value) => onToggleMastered(vocabId, value)}
        />
      )}
    </div>
  )
}
