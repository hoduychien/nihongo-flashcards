import { useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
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
  const kanjiPct = totalKanji > 0 ? Math.round((masteredKanji / totalKanji) * 100) : 0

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
    return { topic, lesson }
  }, [progress.lastStudied, topics])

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
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
      {/* Open-Canvas Hero Header (Apple / Things 3 style) */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] tracking-tight">
            Nihongo Studio
          </h1>
          <p className="text-sm text-[var(--ink-secondary)]">
            Đã thuộc{' '}
            <span className="font-semibold text-[var(--ink-primary)] tabular-nums">
              {totalMastered.toLocaleString('vi-VN')}/{totalVocab.toLocaleString('vi-VN')}
            </span>{' '}
            từ vựng ({vocabPct}%) ·{' '}
            <span className="font-semibold text-[var(--ink-primary)] tabular-nums">
              {masteredKanji}/{totalKanji}
            </span>{' '}
            Kanji
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {resumeTarget ? (
            <button
              type="button"
              onClick={() => onContinueLesson(resumeTarget.topic.id, resumeTarget.lesson.id)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold shadow-sm transition cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current shrink-0" />
              <span className="truncate max-w-[240px]">
                Tiếp tục · {resumeTarget.lesson.title}
              </span>
            </button>
          ) : defaultTopic ? (
            <button
              type="button"
              onClick={() => onSelectTopic(defaultTopic.id)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold shadow-sm transition cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current shrink-0" />
              <span>Bắt đầu học</span>
            </button>
          ) : null}
        </div>
      </section>

      {/* Quick Study Shortcuts — Clean Elevated White Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {kanaTopic && (
          <button
            type="button"
            onClick={() => onSelectTopic(kanaTopic.id)}
            className="group apple-card-interactive rounded-2xl p-4 text-left flex items-center justify-between gap-3 cursor-pointer"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[var(--surface-subtle)] flex items-center justify-center text-[var(--ink-primary)] group-hover:text-[var(--accent)] transition shrink-0">
                <Grid3X3 className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[var(--ink-primary)] truncate">
                  Hiragana & Katakana
                </div>
                <div className="text-xs text-[var(--ink-tertiary)] mt-0.5">
                  208 ký tự bảng chữ cái
                </div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[var(--ink-tertiary)] group-hover:text-[var(--ink-primary)] group-hover:translate-x-0.5 transition shrink-0" />
          </button>
        )}

        <button
          type="button"
          onClick={() => onOpenGrammarPractice(null)}
          className="group apple-card-interactive rounded-2xl p-4 text-left flex items-center justify-between gap-3 cursor-pointer"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[var(--surface-subtle)] flex items-center justify-center text-[var(--ink-primary)] group-hover:text-[var(--accent)] transition shrink-0">
              <Puzzle className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-[var(--ink-primary)] truncate">
                Luyện ghép câu
              </div>
              <div className="text-xs text-[var(--ink-tertiary)] mt-0.5">
                {totalGrammarCount.toLocaleString('vi-VN')} câu ngữ pháp
              </div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[var(--ink-tertiary)] group-hover:text-[var(--ink-primary)] group-hover:translate-x-0.5 transition shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => onOpenKanji(null)}
          className="group apple-card-interactive rounded-2xl p-4 text-left flex items-center justify-between gap-3 cursor-pointer"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[var(--surface-subtle)] flex items-center justify-center text-[var(--ink-primary)] group-hover:text-[var(--accent)] transition shrink-0">
              <Languages className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-[var(--ink-primary)] truncate">
                Kho Kanji
              </div>
              <div className="text-xs text-[var(--ink-tertiary)] mt-0.5">
                {masteredKanji}/{totalKanji} chữ ({kanjiPct}%)
              </div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[var(--ink-tertiary)] group-hover:text-[var(--ink-primary)] group-hover:translate-x-0.5 transition shrink-0" />
        </button>
      </section>

      {/* Curriculum by JLPT Level — Direct on Canvas (No Nested Container Boxes) */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              Giáo trình
            </h2>

            {levelGroups.length > 1 && (
              <div className="flex items-center gap-1 ml-2">
                <button
                  type="button"
                  onClick={() => setSelectedLevel('ALL')}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                    activeFilterLevel === 'ALL'
                      ? 'bg-[var(--ink-primary)] text-[var(--surface-card)]'
                      : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)]'
                  }`}
                >
                  Tất cả
                </button>
                {levelGroups.map((group) => (
                  <button
                    key={group.meta.id}
                    type="button"
                    onClick={() => setSelectedLevel(group.meta.id)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                      activeFilterLevel === group.meta.id
                        ? 'bg-[var(--ink-primary)] text-[var(--surface-card)]'
                        : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)]'
                    }`}
                  >
                    {group.meta.title}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[var(--ink-tertiary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] transition cursor-pointer"
              title="Nhập chủ đề từ file JSON"
            >
              <Upload className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Import</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              className="hidden"
              onChange={handleFileChange}
            />

            <button
              type="button"
              onClick={onExportTopics}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[var(--ink-tertiary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] transition cursor-pointer"
              title="Xuất file JSON mẫu"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Export</span>
            </button>
          </div>
        </div>

        <div className="space-y-8">
          {visibleLevelGroups.map((group) => {
            const groupMastery = getJlptGroupMastery(group, progress)
            const isCollapsed = Boolean(collapsedLevels[group.meta.id])

            return (
              <div key={group.meta.id} className="space-y-3.5">
                {/* Clean Open-Canvas Level Header */}
                <button
                  type="button"
                  onClick={() => toggleLevelGroup(group.meta.id)}
                  aria-expanded={!isCollapsed}
                  className="w-full flex flex-wrap items-center justify-between gap-3 py-1 text-left group cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-md text-xs font-bold bg-[var(--accent-soft)] text-[var(--accent)]">
                      {group.meta.shortLabel}
                    </span>
                    <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                      {group.meta.title}
                    </h3>
                    <span className="text-xs text-[var(--ink-tertiary)]">
                      {group.topics.length} giáo trình · {group.totalLessons} bài ·{' '}
                      {group.totalVocab.toLocaleString('vi-VN')} từ
                    </span>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="hidden sm:flex items-center gap-2.5">
                      <span className="text-xs font-medium text-[var(--ink-tertiary)] tabular-nums">
                        {groupMastery.pct}%
                      </span>
                      <div className="w-24 h-1.5 rounded-full bg-[var(--surface-subtle)] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
                          style={{ width: `${groupMastery.pct}%` }}
                        />
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[var(--ink-tertiary)] group-hover:text-[var(--ink-primary)] transition-transform duration-200 ${
                        isCollapsed ? '-rotate-90' : ''
                      }`}
                    />
                  </div>
                </button>

                {/* Floating Pure-White Course Cards */}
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
                          className="group apple-card-interactive rounded-2xl p-5 cursor-pointer flex flex-col justify-between gap-4"
                        >
                          <div className="space-y-3">
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-center gap-3.5 min-w-0">
                                <div className="w-11 h-11 rounded-xl bg-[var(--surface-subtle)] flex items-center justify-center shrink-0">
                                  <StickerImage
                                    sticker={topic.sticker}
                                    alt={topic.title}
                                    size="sm"
                                  />
                                </div>
                                <div className="min-w-0">
                                  <h4 className="font-display text-base font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent)] transition-colors truncate">
                                    {topic.title}
                                  </h4>
                                  <div className="text-xs text-[var(--ink-tertiary)] mt-0.5 flex items-center gap-1.5">
                                    <span>
                                      {topic.lessons.length} bài · {vocabIds.length} từ
                                    </span>
                                    {topic.isCustom && (
                                      <span className="text-[11px] font-medium text-[var(--accent)]">
                                        · Tự thêm
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>

                              {topic.isCustom && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    if (confirm(`Xóa chủ đề "${topic.title}"?`)) {
                                      onDeleteCustomTopic(topic.id)
                                    }
                                  }}
                                  className="p-1.5 rounded-lg text-[var(--ink-tertiary)] hover:text-[var(--accent)] hover:bg-[var(--accent-soft)] transition cursor-pointer shrink-0"
                                  title="Xóa chủ đề tùy chỉnh"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                            </div>

                            <p className="text-[13px] text-[var(--ink-secondary)] leading-relaxed line-clamp-2">
                              {topic.description}
                            </p>
                          </div>

                          <div className="space-y-3">
                            {/* Subtle Progress Bar */}
                            <div className="space-y-1.5">
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-[var(--ink-tertiary)] tabular-nums">
                                  {masteredCount}/{vocabIds.length} từ
                                </span>
                                <span className="font-semibold text-[var(--ink-primary)] tabular-nums">
                                  {pct}%
                                </span>
                              </div>
                              <div className="h-1.5 w-full rounded-full bg-[var(--surface-subtle)] overflow-hidden">
                                <div
                                  className="h-full rounded-full transition-all duration-300"
                                  style={{
                                    width: `${pct}%`,
                                    backgroundColor:
                                      pct === 100 ? 'var(--success)' : 'var(--accent)',
                                  }}
                                />
                              </div>
                            </div>

                            {/* Quiet Action Footer */}
                            <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                              <div className="flex items-center gap-3">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    onOpenGrammarPractice(topic.id)
                                  }}
                                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition cursor-pointer"
                                >
                                  <Puzzle className="w-3.5 h-3.5" />
                                  Ghép câu
                                </button>

                                {!topic.hideKanji && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      onOpenKanji(topic.id)
                                    }}
                                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition cursor-pointer"
                                  >
                                    <Languages className="w-3.5 h-3.5" />
                                    Kanji
                                  </button>
                                )}
                              </div>

                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] group-hover:gap-1.5 transition-all">
                                Mở bài học
                                <ArrowRight className="w-3.5 h-3.5" />
                              </span>
                            </div>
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

        {/* Minimal Upcoming Levels Note */}
        {activeFilterLevel === 'ALL' && upcomingLevels.length > 0 && (
          <div className="pt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--ink-tertiary)]">
            <span>Cấp độ mở rộng tiếp theo:</span>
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
