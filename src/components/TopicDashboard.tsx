import { useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  ChevronDown,
  Download,
  Grid3X3,
  Languages,
  Play,
  Puzzle,
  Trash2,
  Upload,
} from 'lucide-react'
import type { KanjiDeck, KanjiProgress } from '../types/kanji'
import type { LearningProgress, Topic } from '../types/vocab'
import { CURATED_GRAMMAR_EXERCISES } from '../data/grammarExercises'
import {
  JLPT_LEVEL_META,
  getJlptGroupMastery,
  groupTopicsByJlptLevel,
  type JlptLevelId,
} from '../utils/jlptLevels'
import { buildGrammarExercisePool } from '../utils/sentenceBuilder'
import { ProgressRing } from './ProgressRing'
import { StickerImage } from './StickerImage'

interface TopicDashboardProps {
  topics: Topic[]
  kanjiDecks: KanjiDeck[]
  progress: LearningProgress
  kanjiProgress: KanjiProgress
  onSelectTopic: (topicId: string) => void
  onContinueLesson: (topicId: string, lessonId: string) => void
  onOpenGrammarPractice: (topicId?: string | null) => void
  onOpenKanji: (topicId?: string | null) => void
  onDeleteCustomTopic: (topicId: string) => void
  onImportTopics: (imported: Topic[]) => void
  onExportTopics: () => void
}

export function TopicDashboard({
  topics,
  kanjiDecks,
  progress,
  kanjiProgress,
  onSelectTopic,
  onContinueLesson,
  onOpenGrammarPractice,
  onOpenKanji,
  onDeleteCustomTopic,
  onImportTopics,
  onExportTopics,
}: TopicDashboardProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const totalVocab = useMemo(
    () => topics.reduce((sum, t) => sum + t.lessons.reduce((s, l) => s + l.vocab.length, 0), 0),
    [topics],
  )
  const totalMastered = Object.values(progress.mastered).filter(Boolean).length
  const vocabPct = totalVocab > 0 ? Math.round((totalMastered / totalVocab) * 100) : 0

  const totalKanji = useMemo(
    () => kanjiDecks.reduce((sum, d) => sum + d.items.length, 0),
    [kanjiDecks],
  )
  const masteredKanji = Object.values(kanjiProgress.mastered).filter(Boolean).length

  const totalGrammarCount = useMemo(
    () => buildGrammarExercisePool(topics, CURATED_GRAMMAR_EXERCISES).length,
    [topics],
  )

  const resumeTarget = useMemo(() => {
    const last = progress.lastStudied
    if (!last) return null
    const topic = topics.find((t) => t.id === last.topicId)
    if (!topic) return null
    const lesson = topic.lessons.find((l) => l.id === last.lessonId)
    if (!lesson) return null
    const masteredInLesson = lesson.vocab.filter((v) => progress.mastered[v.id]).length
    const lessonPct =
      lesson.vocab.length > 0 ? Math.round((masteredInLesson / lesson.vocab.length) * 100) : 0
    return { topic, lesson, masteredInLesson, lessonPct }
  }, [progress.lastStudied, progress.mastered, topics])

  const kanaTopic = useMemo(() => topics.find((t) => t.isKanaStudio) ?? null, [topics])
  const courseTopics = useMemo(() => topics.filter((t) => !t.isKanaStudio), [topics])
  const levelGroups = useMemo(() => groupTopicsByJlptLevel(topics), [topics])
  const [selectedLevel, setSelectedLevel] = useState<'ALL' | JlptLevelId>('ALL')
  const [collapsedLevels, setCollapsedLevels] = useState<Record<string, boolean>>({})

  const activeFilterLevel: 'ALL' | JlptLevelId =
    selectedLevel !== 'ALL' && !levelGroups.some((g) => g.meta.id === selectedLevel)
      ? 'ALL'
      : selectedLevel

  const visibleLevelGroups = useMemo(
    () =>
      activeFilterLevel === 'ALL'
        ? levelGroups
        : levelGroups.filter((g) => g.meta.id === activeFilterLevel),
    [levelGroups, activeFilterLevel],
  )

  const upcomingLevels = useMemo(
    () =>
      (['N5', 'N4', 'N3', 'N2', 'N1'] as JlptLevelId[]).filter(
        (lvl) => !levelGroups.some((g) => g.meta.id === lvl),
      ),
    [levelGroups],
  )

  const toggleLevelGroup = (levelId: JlptLevelId) => {
    setCollapsedLevels((prev) => ({ ...prev, [levelId]: !prev[levelId] }))
  }

  const defaultTopic = courseTopics[0] ?? topics[0]

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result))
        const list: Topic[] = Array.isArray(parsed) ? parsed : [parsed]
        const valid = list.filter(
          (item) =>
            item &&
            typeof item.id === 'string' &&
            typeof item.title === 'string' &&
            Array.isArray(item.lessons),
        )
        if (valid.length === 0) {
          alert(
            'File JSON không đúng định dạng Topic. Vui lòng xuất thử 1 file mẫu để xem cấu trúc.',
          )
          return
        }
        onImportTopics(valid.map((t) => ({ ...t, isCustom: true })))
      } catch {
        alert('Không thể đọc file JSON. Vui lòng kiểm tra lại định dạng.')
      } finally {
        e.target.value = ''
      }
    }
    reader.readAsText(file)
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-9">
      {/* Row 1: Asymmetric Bento Hero (Spotlight Resume + Activity Progress Ring) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left 8 cols: Spotlight Card */}
        <div className="lg:col-span-8 apple-card rounded-[26px] p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5 min-w-0">
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--accent)]">
                {resumeTarget ? 'Đang học dở' : 'Bắt đầu hôm nay'}
              </div>
              <h1 className="font-display text-2xl sm:text-[28px] font-bold text-[var(--ink-primary)] tracking-tight leading-tight">
                {resumeTarget
                  ? `${resumeTarget.lesson.title}${
                      resumeTarget.lesson.subtitle ? ` · ${resumeTarget.lesson.subtitle}` : ''
                    }`
                  : 'Nihongo Studio'}
              </h1>
              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                {resumeTarget
                  ? `${resumeTarget.topic.title} — đã thuộc ${resumeTarget.masteredInLesson}/${resumeTarget.lesson.vocab.length} từ trong bài này.`
                  : 'Từ vựng, Flashcards 3D, ngữ pháp, luyện ghép câu và Kanji trong một không gian gọn gàng.'}
              </p>
            </div>

            {resumeTarget && (
              <div className="hidden sm:block shrink-0">
                <ProgressRing
                  percent={resumeTarget.lessonPct}
                  size={56}
                  strokeWidth={5}
                  showLabel
                />
              </div>
            )}
          </div>

          <div
            className={
              resumeTarget
                ? 'grid grid-cols-2 sm:inline-grid gap-2.5 w-full sm:w-auto'
                : 'flex flex-wrap items-center gap-3'
            }
          >
            {resumeTarget ? (
              <button
                type="button"
                onClick={() => onContinueLesson(resumeTarget.topic.id, resumeTarget.lesson.id)}
                className="w-full min-h-11 inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold shadow-sm whitespace-nowrap transition cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                <span>Tiếp tục bài học</span>
              </button>
            ) : defaultTopic ? (
              <button
                type="button"
                onClick={() => onSelectTopic(defaultTopic.id)}
                className="min-h-11 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold shadow-sm whitespace-nowrap transition cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                <span>Bắt đầu · {defaultTopic.title}</span>
              </button>
            ) : null}

            {resumeTarget && (
              <button
                type="button"
                onClick={() => onSelectTopic(resumeTarget.topic.id)}
                className="w-full min-h-11 inline-flex items-center justify-center px-4 sm:px-5 py-2.5 rounded-full bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink-primary)] text-sm font-medium whitespace-nowrap transition cursor-pointer"
              >
                Xem danh sách bài
              </button>
            )}
          </div>
        </div>

        {/* Right 4 cols: Apple Activity-Style Overall Ring Card */}
        <div className="lg:col-span-4 apple-card rounded-[26px] p-6 flex flex-row lg:flex-col items-center justify-between lg:justify-center gap-5 text-left lg:text-center">
          <ProgressRing percent={vocabPct} size={84} strokeWidth={7} showLabel />

          <div className="flex-1 lg:flex-none w-full grid grid-cols-2 gap-3 lg:pt-2 lg:border-t lg:border-[var(--border-subtle)]">
            <div>
              <div className="text-[11px] font-medium text-[var(--ink-tertiary)]">Từ vựng</div>
              <div className="text-sm font-bold text-[var(--ink-primary)] tabular-nums mt-0.5">
                {totalMastered.toLocaleString('vi-VN')}
                <span className="font-normal text-[var(--ink-tertiary)]">
                  /{totalVocab.toLocaleString('vi-VN')}
                </span>
              </div>
            </div>
            <div>
              <div className="text-[11px] font-medium text-[var(--ink-tertiary)]">Kanji</div>
              <div className="text-sm font-bold text-[var(--ink-primary)] tabular-nums mt-0.5">
                {masteredKanji}
                <span className="font-normal text-[var(--ink-tertiary)]">/{totalKanji}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Row 2: Clean Floating Pill Dock (Quick Tools — zero bulky cards) */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div
          className={`grid grid-cols-1 ${
            kanaTopic ? 'sm:grid-cols-3' : 'sm:grid-cols-2'
          } gap-2.5 flex-1`}
        >
          {kanaTopic && (
            <button
              type="button"
              onClick={() => onSelectTopic(kanaTopic.id)}
              className="group apple-card-interactive min-h-11 w-full inline-flex items-center justify-between gap-2.5 px-4 py-2.5 rounded-full text-sm font-medium text-[var(--ink-primary)] whitespace-nowrap cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 min-w-0">
                <Grid3X3 className="w-4 h-4 text-[var(--ink-tertiary)] group-hover:text-[var(--accent)] transition shrink-0" />
                <span className="truncate">Hiragana & Katakana</span>
              </span>
              <span className="text-xs text-[var(--ink-tertiary)] tabular-nums shrink-0">208</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onOpenGrammarPractice(null)}
            className="group apple-card-interactive min-h-11 w-full inline-flex items-center justify-between gap-2.5 px-4 py-2.5 rounded-full text-sm font-medium text-[var(--ink-primary)] whitespace-nowrap cursor-pointer"
          >
            <span className="inline-flex items-center gap-2 min-w-0">
              <Puzzle className="w-4 h-4 text-[var(--ink-tertiary)] group-hover:text-[var(--accent)] transition shrink-0" />
              <span className="truncate">Luyện ghép câu</span>
            </span>
            <span className="text-xs text-[var(--ink-tertiary)] tabular-nums shrink-0">
              {totalGrammarCount.toLocaleString('vi-VN')}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onOpenKanji(null)}
            className="group apple-card-interactive min-h-11 w-full inline-flex items-center justify-between gap-2.5 px-4 py-2.5 rounded-full text-sm font-medium text-[var(--ink-primary)] whitespace-nowrap cursor-pointer"
          >
            <span className="inline-flex items-center gap-2 min-w-0">
              <Languages className="w-4 h-4 text-[var(--ink-tertiary)] group-hover:text-[var(--accent)] transition shrink-0" />
              <span className="truncate">Kho Kanji</span>
            </span>
            <span className="text-xs text-[var(--ink-tertiary)] tabular-nums shrink-0">{totalKanji}</span>
          </button>
        </div>

        <div className="inline-grid grid-cols-2 gap-1 self-end md:self-auto shrink-0">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-[var(--ink-tertiary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] whitespace-nowrap transition cursor-pointer"
            title="Nhập chủ đề từ file JSON"
          >
            <Upload className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">Import</span>
          </button>

          <button
            type="button"
            onClick={onExportTopics}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-[var(--ink-tertiary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] whitespace-nowrap transition cursor-pointer"
            title="Xuất file JSON mẫu"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">Export</span>
          </button>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          className="hidden"
          onChange={handleFileChange}
        />
      </section>

      {/* Row 3: Curriculum by JLPT Level */}
      <section className="space-y-6">
        {levelGroups.length > 1 && (
          <div className="inline-flex items-center p-1 rounded-full bg-[var(--surface-subtle)]">
            <button
              type="button"
              onClick={() => setSelectedLevel('ALL')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                activeFilterLevel === 'ALL'
                  ? 'bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-2xs'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              Tất cả cấp độ
            </button>
            {levelGroups.map((group) => (
              <button
                key={group.meta.id}
                type="button"
                onClick={() => setSelectedLevel(group.meta.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                  activeFilterLevel === group.meta.id
                    ? 'bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-2xs'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {group.meta.title}
              </button>
            ))}
          </div>
        )}

        <div className="space-y-8">
          {visibleLevelGroups.map((group) => {
            const groupMastery = getJlptGroupMastery(group, progress)
            const isCollapsed = Boolean(collapsedLevels[group.meta.id])

            return (
              <div key={group.meta.id} className="space-y-4">
                {/* Clean Open-Canvas JLPT Group Header */}
                <button
                  type="button"
                  onClick={() => toggleLevelGroup(group.meta.id)}
                  aria-expanded={!isCollapsed}
                  className="w-full flex items-center justify-between gap-3 py-1 text-left group cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <ProgressRing percent={groupMastery.pct} size={26} strokeWidth={3} />
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 min-w-0">
                      <h2 className="font-display text-lg font-bold text-[var(--ink-primary)] tracking-tight">
                        {group.meta.title}
                      </h2>
                      <span className="text-xs text-[var(--ink-tertiary)]">
                        {group.topics.length} giáo trình · {group.totalLessons} bài ·{' '}
                        {group.totalVocab.toLocaleString('vi-VN')} từ
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs font-semibold text-[var(--ink-secondary)] tabular-nums">
                      {groupMastery.pct}%
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[var(--ink-tertiary)] group-hover:text-[var(--ink-primary)] transition-transform duration-200 ${
                        isCollapsed ? '-rotate-90' : ''
                      }`}
                    />
                  </div>
                </button>

                {/* Spacious 2-Column Rounded-[24px] Apple Course Cards with Progress Rings */}
                {!isCollapsed && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {group.topics.map((topic) => {
                      const vocabIds = topic.lessons.flatMap((l) => l.vocab.map((v) => v.id))
                      const masteredCount = vocabIds.filter((id) => progress.mastered[id]).length
                      const pct =
                        vocabIds.length > 0
                          ? Math.round((masteredCount / vocabIds.length) * 100)
                          : 0

                      return (
                        <div
                          key={topic.id}
                          onClick={() => onSelectTopic(topic.id)}
                          className="group apple-card-interactive rounded-[24px] p-6 cursor-pointer flex flex-col justify-between gap-5"
                        >
                          <div className="space-y-3.5">
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-center gap-4 min-w-0">
                                <StickerImage
                                  sticker={topic.sticker}
                                  alt={topic.title}
                                  size="md"
                                />
                                <div className="min-w-0">
                                  <h3 className="font-display text-base sm:text-[17px] font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent)] transition-colors truncate">
                                    {topic.title}
                                  </h3>
                                  <div className="text-xs text-[var(--ink-tertiary)] mt-0.5 tabular-nums">
                                    {topic.lessons.length} bài · {masteredCount}/{vocabIds.length} từ
                                    {topic.isCustom ? ' · Tự thêm' : ''}
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-1.5 shrink-0">
                                <ProgressRing percent={pct} size={42} strokeWidth={3.5} showLabel />
                                {topic.isCustom && (
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      if (confirm(`Xóa chủ đề "${topic.title}"?`)) {
                                        onDeleteCustomTopic(topic.id)
                                      }
                                    }}
                                    className="p-1.5 rounded-full text-[var(--ink-tertiary)] hover:text-[var(--accent)] hover:bg-[var(--accent-soft)] transition cursor-pointer"
                                    title="Xóa chủ đề tùy chỉnh"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                )}
                              </div>
                            </div>

                            <p className="text-[13px] text-[var(--ink-secondary)] leading-relaxed line-clamp-2">
                              {topic.description}
                            </p>
                          </div>

                          <div className="flex items-center justify-between gap-2 pt-1">
                            <div
                              className={
                                !topic.hideKanji
                                  ? 'inline-grid grid-cols-2 gap-2'
                                  : 'flex items-center gap-2'
                              }
                            >
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  onOpenGrammarPractice(topic.id)
                                }}
                                className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] whitespace-nowrap transition cursor-pointer"
                              >
                                <Puzzle className="w-3.5 h-3.5 shrink-0" />
                                Ghép câu
                              </button>

                              {!topic.hideKanji && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    onOpenKanji(topic.id)
                                  }}
                                  className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] whitespace-nowrap transition cursor-pointer"
                                >
                                  <Languages className="w-3.5 h-3.5 shrink-0" />
                                  Kanji
                                </button>
                              )}
                            </div>

                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] group-hover:translate-x-0.5 transition-transform">
                              Vào học
                              <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Quiet Upcoming Roadmap Line */}
        {activeFilterLevel === 'ALL' && upcomingLevels.length > 0 && (
          <div className="pt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--ink-tertiary)]">
            <span>Sắp mở rộng:</span>
            {upcomingLevels.map((lvl, idx) => (
              <span key={lvl} className="font-medium text-[var(--ink-secondary)]">
                {JLPT_LEVEL_META[lvl].title}
                {idx < upcomingLevels.length - 1 ? ' ·' : ''}
              </span>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
