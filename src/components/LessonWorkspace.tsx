import { useMemo, useState } from 'react'
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Bookmark,
  CheckCircle2,
  GraduationCap,
  HelpCircle,
  Layers,
  MessageSquare,
  Plus,
  Puzzle,
  Search,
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
import { speakJapanese } from '../utils/speech'
import { getVocabReadings, kanaToRomaji } from '../utils/romaji'

interface LessonWorkspaceProps {
  topic: Topic
  lesson: Lesson
  activeTab: LessonTab
  onTabChange: (tab: LessonTab) => void
  progress: LearningProgress
  displaySettings: DisplaySettings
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
  onBackToTopic,
  onSelectLesson,
  onToggleMastered,
  onToggleBookmark,
  onAddVocab,
}: LessonWorkspaceProps) {
  const [filterText, setFilterText] = useState('')
  const [vocabFilter, setVocabFilter] = useState<'all' | 'unmastered' | 'bookmarked'>('all')

  const filteredVocab = useMemo(() => {
    const q = filterText.trim().toLowerCase()
    return lesson.vocab.filter((v) => {
      if (vocabFilter === 'bookmarked' && !progress.bookmarked[v.id]) return false
      if (vocabFilter === 'unmastered' && progress.mastered[v.id]) return false
      if (!q) return true
      return (
        v.kanji.toLowerCase().includes(q) ||
        v.hiragana.toLowerCase().includes(q) ||
        v.meaning.toLowerCase().includes(q) ||
        v.example.japanese.toLowerCase().includes(q) ||
        v.example.grammarPoint.toLowerCase().includes(q)
      )
    })
  }, [lesson.vocab, filterText, vocabFilter, progress.bookmarked, progress.mastered])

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
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onBackToTopic}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {topic.title}
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {prevLesson && (
            <button
              onClick={() => onSelectLesson(prevLesson.id)}
              className="px-3 py-2 rounded-xl bg-[var(--surface-card)] border border-[var(--border-default)] hover:bg-[var(--surface-subtle)] text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition cursor-pointer"
            >
              ← {prevLesson.title}
            </button>
          )}
          {topic.lessons.length > 1 && (
            <AppSelect
              ariaLabel="Chuyển bài học nhanh"
              value={lesson.id}
              minWidth={210}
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
              className="px-3 py-2 rounded-xl bg-[var(--surface-card)] border border-[var(--border-default)] hover:bg-[var(--surface-subtle)] text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition cursor-pointer"
            >
              {nextLesson.title} →
            </button>
          )}
        </div>
      </div>

      {/* Clean Apple Lesson Header Card + Crisp Underline Tabs */}
      <div className="apple-card rounded-2xl overflow-hidden">
        <div className="px-5 pt-5 pb-0">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[var(--accent-soft)] text-[var(--accent)]">
                  {topic.level}
                </span>
                <span className="text-xs text-[var(--ink-tertiary)]">
                  {lesson.vocab.length} từ vựng
                  {lesson.grammar.length > 0 ? ` · ${lesson.grammar.length} ngữ pháp` : ''}
                  {lesson.kaiwa ? ' · 1 Kaiwa' : ''}
                </span>
              </div>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-[var(--ink-primary)] truncate tracking-tight">
                {lesson.title}
                {lesson.subtitle && (
                  <span className="text-sm font-medium text-[var(--ink-secondary)] ml-2">
                    — {lesson.subtitle}
                  </span>
                )}
              </h1>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="text-right">
                <div className="text-xs font-semibold text-[var(--ink-primary)] tabular-nums">
                  {masteredCount}/{lesson.vocab.length} ({pct}%)
                </div>
                <div className="w-28 h-1.5 rounded-full bg-[var(--surface-subtle)] overflow-hidden mt-1">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: pct === 100 ? 'var(--success)' : 'var(--accent)',
                    }}
                  />
                </div>
              </div>
              {onAddVocab && (
                <button
                  onClick={onAddVocab}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--ink-primary)] text-[var(--surface-card)] text-xs font-semibold transition cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Thêm từ
                </button>
              )}
            </div>
          </div>

          <div className="border-t border-[var(--border-subtle)] flex items-center gap-1 overflow-x-auto -mx-1 px-1">
            {tabs.map((tab) => {
              const Icon = tab.icon
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`relative inline-flex items-center gap-1.5 px-3.5 py-3 text-[13px] font-semibold whitespace-nowrap transition cursor-pointer ${
                    active
                      ? 'text-[var(--accent)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                  {active && (
                    <span className="absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-[var(--accent)]" />
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* TAB 1: VOCABULARY LIST */}
      {activeTab === 'vocab' && (
        <div>
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between mb-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[var(--ink-tertiary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                placeholder="Lọc từ trong bài..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-[var(--surface-card)] border border-[var(--border-default)] focus:border-[var(--ink-primary)] focus:outline-none text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-tertiary)] transition"
              />
            </div>

            <div className="inline-flex items-center p-0.5 rounded-xl bg-[var(--surface-subtle)] self-start sm:self-auto">
              {(
                [
                  { id: 'all', label: `Tất cả (${lesson.vocab.length})` },
                  { id: 'unmastered', label: `Chưa thuộc (${lesson.vocab.length - masteredCount})` },
                  { id: 'bookmarked', label: 'Đánh dấu' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setVocabFilter(f.id)}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    vocabFilter === f.id
                      ? 'bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-2xs'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {f.id === 'bookmarked' && <Bookmark className="w-3 h-3" />}
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {filteredVocab.length === 0 ? (
            <div className="apple-card rounded-2xl p-10 text-center text-sm text-[var(--ink-secondary)]">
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
                    className={`group apple-card rounded-2xl p-5 transition-all flex flex-col justify-between ${
                      isMastered ? 'ring-1 ring-[var(--success)]/35' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5 min-w-0">
                        {displaySettings.showIllustration && (
                          <div className="w-12 h-12 rounded-xl bg-[var(--surface-subtle)] flex items-center justify-center shrink-0">
                            <StickerImage sticker={item.sticker} alt={item.meaning} size="sm" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="flex items-baseline gap-2 flex-wrap">
                            <h3 className="font-jp text-xl font-bold text-[var(--ink-primary)] leading-snug">
                              {item.kanji}
                            </h3>
                            {cleanHiragana && cleanHiragana !== item.kanji && (
                              <span className="font-jp text-sm text-[var(--ink-secondary)]">
                                {cleanHiragana}
                              </span>
                            )}
                          </div>
                          {displaySettings.showRomaji && romaji && (
                            <div className="text-xs text-[var(--ink-tertiary)] mt-0.5">
                              {romaji}
                            </div>
                          )}
                          <div className="text-[15px] font-semibold text-[var(--accent)] mt-1">
                            {item.meaning}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-0.5 shrink-0">
                        <button
                          onClick={() => speakJapanese(cleanHiragana || item.kanji)}
                          className="p-2 rounded-xl text-[var(--ink-tertiary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] transition cursor-pointer"
                          title="Nghe phát âm từ vựng"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onToggleBookmark(item.id)}
                          className={`p-2 rounded-xl transition cursor-pointer ${
                            isBookmarked
                              ? 'text-[var(--accent)] bg-[var(--accent-soft)]'
                              : 'text-[var(--ink-tertiary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]'
                          }`}
                          title="Đánh dấu để ôn lại"
                        >
                          <Bookmark className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} />
                        </button>
                        <button
                          onClick={() => onToggleMastered(item.id)}
                          className={`p-2 rounded-xl transition cursor-pointer ${
                            isMastered
                              ? 'text-[var(--success)] bg-[var(--success-soft)]'
                              : 'text-[var(--ink-tertiary)] hover:text-[var(--success)] hover:bg-[var(--surface-subtle)]'
                          }`}
                          title={isMastered ? 'Đã thuộc' : 'Đánh dấu đã thuộc'}
                        >
                          <CheckCircle2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-4 rounded-xl bg-[var(--surface-subtle)]/75 p-3.5 space-y-1">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-[11px] font-medium text-[var(--ink-tertiary)]">
                          {item.example.grammarPoint}
                        </span>
                        <button
                          onClick={() => speakJapanese(item.example.japanese)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--accent)] transition cursor-pointer shrink-0"
                          title="Nghe câu ví dụ"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          Đọc câu
                        </button>
                      </div>
                      <p className="font-jp text-sm sm:text-[15px] font-semibold text-[var(--ink-primary)]">
                        {item.example.japanese}
                      </p>
                      <p className="font-jp text-xs text-[var(--ink-secondary)]">
                        {item.example.reading}
                      </p>
                      {displaySettings.showRomaji && item.example.reading && (
                        <p className="text-[11px] text-[var(--ink-tertiary)]">
                          {kanaToRomaji(item.example.reading)}
                        </p>
                      )}
                      <p className="text-xs sm:text-sm text-[var(--ink-secondary)] pt-1.5 mt-1.5 border-t border-[var(--border-subtle)]">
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
            <div className="rounded-3xl bg-[#FFFDF9] border border-[#DDD4C3] p-10 text-center text-sm text-[#5B554C]">
              Chưa có nội dung ngữ pháp cho bài học này.
            </div>
          ) : (
            lesson.grammar.map((g, idx) => (
              <section
                key={idx}
                className="rounded-3xl bg-[#FFFDF9] border border-[#DDD4C3] p-6 shadow-[0_3px_14px_rgba(31,28,24,0.03)]"
              >
                {/* Pattern Header */}
                <div className="flex flex-wrap items-start gap-3 mb-3">
                  <span className="w-8 h-8 rounded-xl bg-[#1F3A5F] text-white font-bold text-sm flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-jp text-lg sm:text-xl font-bold text-[#1F3A5F] leading-snug">
                      {g.pattern}
                    </h3>
                    <div className="text-sm sm:text-base font-semibold text-[#C83E2B] mt-0.5">
                      {g.meaning}
                    </div>
                  </div>
                </div>

                {/* Explanation */}
                {g.explanation && (
                  <p className="text-sm text-[#3D3831] leading-relaxed mb-3 pl-0 sm:pl-11">
                    {g.explanation}
                  </p>
                )}

                {/* Important Note */}
                {g.note && (
                  <div className="sm:ml-11 mb-4 rounded-xl bg-[#FCF7EB] border border-[#E9D5A3] px-3.5 py-2.5 flex items-start gap-2 text-xs sm:text-sm text-[#7A4F0F]">
                    <AlertCircle className="w-4 h-4 text-[#B87A1E] shrink-0 mt-0.5" />
                    <div>
                      <strong>Lưu ý:</strong> {g.note}
                    </div>
                  </div>
                )}

                {/* Concrete Examples */}
                {g.examples && g.examples.length > 0 && (
                  <div className="sm:ml-11 space-y-2.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#5B554C]">
                      Ví dụ minh họa
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {g.examples.map((ex, eIdx) => (
                        <div
                          key={eIdx}
                          className="rounded-2xl bg-[#F7F3EA] border border-[#EAE2D3] p-3.5 flex items-start justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <p className="font-jp text-sm sm:text-[15px] font-semibold text-[#1F1C18]">
                              {ex.japanese}
                            </p>
                            <p className="font-jp text-xs text-[#5B554C] mt-0.5">
                              {ex.reading}
                            </p>
                            {displaySettings.showRomaji && ex.reading && (
                              <p className="text-[11px] italic text-[#8A8275] mt-0.5">
                                {kanaToRomaji(ex.reading)}
                              </p>
                            )}
                            <p className="text-xs sm:text-sm text-[#3D3831] mt-1.5 pt-1.5 border-t border-[#E5DEC9]">
                              {ex.vietnamese}
                            </p>
                          </div>
                          <button
                            onClick={() => speakJapanese(ex.japanese)}
                            className="p-2 rounded-xl bg-[#FFFDF9] border border-[#DDD4C3] text-[#1F3A5F] hover:text-[#C83E2B] hover:border-[#C83E2B]/40 transition cursor-pointer shrink-0"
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
              className="rounded-3xl bg-[#FFFDF9] border border-[#DDD4C3] overflow-hidden shadow-xs"
            >
              <div className="px-6 py-4 bg-[#FBF4E4] border-b border-[#E9D5A3]">
                <h3 className="font-bold text-[#7A4F0F] text-sm sm:text-base">
                  {extra.title}
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#EAE2D3] text-xs uppercase tracking-wider text-[#5B554C] bg-[#FAF6EE]">
                      <th className="py-3 px-6 font-semibold w-1/3">{extra.headers[0]}</th>
                      <th className="py-3 px-6 font-semibold w-2/3">{extra.headers[1]}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFE9DC] text-sm">
                    {extra.rows.map(([col1, col2], rIdx) => (
                      <tr key={rIdx} className="hover:bg-[#F7F3EA]/70">
                        <td className="py-3.5 px-6 font-semibold text-[#1F1C18] font-jp">
                          {col1}
                        </td>
                        <td className="py-3.5 px-6 font-jp text-[#1F3A5F] font-medium">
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
