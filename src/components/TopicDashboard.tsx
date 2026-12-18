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

const HERO_AVATAR_MARKS = [
  { src: '/stickers/irasutoya/student.png', alt: 'Học viên', border: '#097fe8' },
  { src: '/stickers/irasutoya/teacher.png', alt: 'Giáo viên', border: '#f64932' },
  { src: '/stickers/irasutoya/books.png', alt: 'Giáo trình', border: '#ffb110' },
  { src: '/stickers/irasutoya/mount-fuji.png', alt: 'Núi Phú Sĩ', border: '#62aef0' },
  { src: '/stickers/irasutoya/cherry-blossom.png', alt: 'Hoa anh đào', border: '#f64932' },
] as const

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
    <div className="max-w-[1040px] mx-auto px-4 sm:px-8 py-8 sm:py-10 space-y-10">
      {/* Section 1: Editorial Notion Hero on Warm Paper Canvas */}
      <section className="space-y-5">
        {/* Decorative Notion Avatar Character Marks */}
        <div className="flex items-center gap-2.5">
          {HERO_AVATAR_MARKS.map((mark) => (
            <div
              key={mark.src}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white flex items-center justify-center p-1.5 border-2 shrink-0"
              style={{ borderColor: mark.border }}
              title={mark.alt}
            >
              <img
                src={mark.src}
                alt={mark.alt}
                className="w-full h-full object-contain"
                loading="eager"
              />
            </div>
          ))}
        </div>

        <div className="space-y-3 max-w-3xl">
          {resumeTarget ? (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-[#f6d5b8] text-[#000000] px-3 py-0.5 text-xs font-semibold">
                  Đang học dở
                </span>
                <span className="inline-flex items-center rounded-full bg-[var(--surface-card)] border border-[var(--border-subtle)] text-[var(--ink-secondary)] px-2.5 py-0.5 text-xs font-medium tabular-nums">
                  {resumeTarget.topic.title} · {resumeTarget.lessonPct}%
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-[40px] font-bold text-[var(--ink-primary)] tracking-[-0.035em] leading-[1.12]">
                {resumeTarget.lesson.title}
                {resumeTarget.lesson.subtitle && (
                  <span className="font-medium text-[var(--ink-secondary)] ml-2 text-2xl sm:text-[30px] tracking-[-0.02em]">
                    · {resumeTarget.lesson.subtitle}
                  </span>
                )}
              </h1>

              <p className="font-editorial text-[17px] sm:text-[18px] text-[var(--ink-secondary)] leading-[1.6]">
                Bạn đã ghi nhớ {resumeTarget.masteredInLesson}/{resumeTarget.lesson.vocab.length} từ
                trong bài này. Mở lại trang ghi chép để ôn Flashcards, Ngữ pháp và Quiz ngay.
              </p>
            </>
          ) : (
            <>
              <h1 className="font-display text-3xl sm:text-[42px] font-bold text-[var(--ink-primary)] tracking-[-0.036em] leading-[1.12]">
                Học tiếng Nhật trong một không gian
                <span className="inline-block rounded-full bg-[#f6d5b8] text-[#000000] px-3.5 py-0.5 mx-1.5 align-baseline">
                  sổ tay
                </span>
                thông minh.
              </h1>

              <p className="font-editorial text-[17px] sm:text-[18px] text-[var(--ink-secondary)] leading-[1.6]">
                Từ vựng có minh họa, Flashcards 3D, ngữ pháp hệ thống, luyện ghép câu và Kanji
                tập viết được sắp xếp mạch lạc như một trang tài liệu Notion.
              </p>
            </>
          )}
        </div>

        {/* Equalized Primary + Ghost CTA Pair (Single Chromatic Blue Primary CTA) */}
        <div className="grid grid-cols-2 sm:inline-grid gap-2.5 w-full sm:w-auto pt-1">
          {resumeTarget ? (
            <>
              <button
                type="button"
                onClick={() => onContinueLesson(resumeTarget.topic.id, resumeTarget.lesson.id)}
                className="w-full min-h-11 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold whitespace-nowrap transition cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                <span>Tiếp tục bài học</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectTopic(resumeTarget.topic.id)}
                className="w-full min-h-11 inline-flex items-center justify-center px-5 py-2.5 rounded-[8px] bg-[var(--accent-soft)] hover:brightness-95 text-[var(--accent)] text-sm font-semibold whitespace-nowrap transition cursor-pointer"
              >
                Xem danh sách bài
              </button>
            </>
          ) : (
            <>
              {defaultTopic && (
                <button
                  type="button"
                  onClick={() => onSelectTopic(defaultTopic.id)}
                  className="w-full min-h-11 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold whitespace-nowrap transition cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                  <span>Bắt đầu · {defaultTopic.title}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onOpenGrammarPractice(null)}
                className="w-full min-h-11 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] bg-[var(--accent-soft)] hover:brightness-95 text-[var(--accent)] text-sm font-semibold whitespace-nowrap transition cursor-pointer"
              >
                <Puzzle className="w-4 h-4 shrink-0" />
                <span>Luyện ghép câu</span>
              </button>
            </>
          )}
        </div>
      </section>

      {/* Section 2: Notion Bento — Midnight Ink Dark-Island Mastery + Rotating Accent Tools */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left 5 cols: Dark-Island Stats Card (#02093a) */}
        <div className="lg:col-span-5 rounded-[12px] bg-[#02093a] dark:bg-[#0d1538] border border-transparent dark:border-white/12 text-white p-6 flex flex-col justify-between gap-5">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-flex items-center rounded-full bg-white/12 text-white/90 px-2.5 py-0.5 text-[11px] font-semibold">
                Tiến độ tổng quan
              </span>
              <h2 className="font-display text-lg sm:text-xl font-bold tracking-[-0.02em] text-white">
                Kho tri thức của bạn
              </h2>
              <p className="text-xs text-white/70 leading-relaxed">
                Ghi nhớ đều mỗi ngày để hoàn thiện toàn bộ nền tảng JLPT.
              </p>
            </div>

            <ProgressRing
              percent={vocabPct}
              size={72}
              strokeWidth={6}
              showLabel
              color="#62aef0"
              trackColor="rgba(255, 255, 255, 0.16)"
              labelClassName="text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/12">
            <div>
              <div className="text-[11px] font-medium text-white/65">Từ vựng đã thuộc</div>
              <div className="text-base font-bold text-white tabular-nums mt-0.5">
                {totalMastered.toLocaleString('vi-VN')}
                <span className="text-xs font-normal text-white/60">
                  /{totalVocab.toLocaleString('vi-VN')}
                </span>
              </div>
            </div>
            <div>
              <div className="text-[11px] font-medium text-white/65">Kanji đã thuộc</div>
              <div className="text-base font-bold text-white tabular-nums mt-0.5">
                {masteredKanji}
                <span className="text-xs font-normal text-white/60">/{totalKanji}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right 7 cols: 3 Rotating Flat Accent Tool Cards (Marigold, Sky Tint, Coral) */}
        <div
          className={`lg:col-span-7 grid grid-cols-1 ${
            kanaTopic ? 'sm:grid-cols-3' : 'sm:grid-cols-2'
          } gap-3.5`}
        >
          {kanaTopic && (
            <button
              type="button"
              onClick={() => onSelectTopic(kanaTopic.id)}
              className="group rounded-[12px] bg-[#ffb110] hover:brightness-[0.97] text-[#000000] p-5 min-h-[152px] flex flex-col justify-between text-left transition cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <Grid3X3 className="w-5 h-5 text-[#000000] shrink-0" />
                <span className="rounded-full bg-black/10 text-[#000000] px-2.5 py-0.5 text-[11px] font-semibold tabular-nums">
                  208 ký tự
                </span>
              </div>
              <div className="space-y-1 pt-4">
                <div className="font-display text-base font-bold tracking-[-0.015em] text-[#000000]">
                  Hiragana & Katakana
                </div>
                <div className="text-xs text-[#000000]/75 flex items-center justify-between gap-1">
                  <span>Bảng chữ cái & biến âm</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </button>
          )}

          <button
            type="button"
            onClick={() => onOpenGrammarPractice(null)}
            className="group rounded-[12px] bg-[#e6f3fe] dark:bg-[#18293b] hover:brightness-[0.97] text-[#000000] dark:text-[#f6f5f4] p-5 min-h-[152px] flex flex-col justify-between text-left transition cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2 w-full">
              <Puzzle className="w-5 h-5 text-[#0075de] dark:text-[#6cb4f8] shrink-0" />
              <span className="rounded-full bg-[#0075de]/12 dark:bg-[#6cb4f8]/15 text-[#0075de] dark:text-[#6cb4f8] px-2.5 py-0.5 text-[11px] font-semibold tabular-nums">
                {totalGrammarCount.toLocaleString('vi-VN')} câu
              </span>
            </div>
            <div className="space-y-1 pt-4">
              <div className="font-display text-base font-bold tracking-[-0.015em]">
                Luyện ghép câu
              </div>
              <div className="text-xs text-[#615d59] dark:text-[#a8a5a0] flex items-center justify-between gap-1">
                <span>Ghép mảnh & gõ đáp án</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0075de] dark:text-[#6cb4f8] shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenKanji(null)}
            className="group rounded-[12px] bg-[#f64932] hover:brightness-[0.96] text-white p-5 min-h-[152px] flex flex-col justify-between text-left transition cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2 w-full">
              <Languages className="w-5 h-5 text-white shrink-0" />
              <span className="rounded-full bg-white/20 text-white px-2.5 py-0.5 text-[11px] font-semibold tabular-nums">
                {totalKanji} chữ
              </span>
            </div>
            <div className="space-y-1 pt-4">
              <div className="font-display text-base font-bold tracking-[-0.015em] text-white">
                Kho Kanji
              </div>
              <div className="text-xs text-white/85 flex items-center justify-between gap-1">
                <span>Luyện viết nét & âm Hán</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* Section 3: Curriculum Page Gallery (White 1px-Hairline 12px Cards) */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-bold text-[var(--ink-primary)] tracking-[-0.025em]">
              Giáo trình theo cấp độ
            </h2>
            <p className="font-editorial text-[15px] text-[var(--ink-secondary)]">
              Chọn bộ tài liệu để học từ vựng, Flashcards, ngữ pháp và bài tập tương tác.
            </p>
          </div>

          <div className="inline-grid grid-cols-2 gap-2 self-start sm:self-auto shrink-0">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)] text-xs font-semibold text-[var(--ink-primary)] whitespace-nowrap transition cursor-pointer"
              title="Nhập chủ đề từ file JSON"
            >
              <Upload className="w-3.5 h-3.5 shrink-0 text-[var(--ink-secondary)]" />
              <span>Import</span>
            </button>

            <button
              type="button"
              onClick={onExportTopics}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)] text-xs font-semibold text-[var(--ink-primary)] whitespace-nowrap transition cursor-pointer"
              title="Xuất file JSON mẫu"
            >
              <Download className="w-3.5 h-3.5 shrink-0 text-[var(--ink-secondary)]" />
              <span>Export</span>
            </button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>

        {levelGroups.length > 1 && (
          <div className="inline-flex items-center p-1 rounded-[8px] bg-[var(--surface-subtle)] border border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => setSelectedLevel('ALL')}
              className={`px-3.5 py-1.5 rounded-[6px] text-xs font-semibold transition cursor-pointer ${
                activeFilterLevel === 'ALL'
                  ? 'bg-[var(--surface-card)] text-[var(--ink-primary)]'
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
                className={`px-3.5 py-1.5 rounded-[6px] text-xs font-semibold transition cursor-pointer ${
                  activeFilterLevel === group.meta.id
                    ? 'bg-[var(--surface-card)] text-[var(--ink-primary)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {group.meta.title}
              </button>
            ))}
          </div>
        )}

        <div className="space-y-7">
          {visibleLevelGroups.map((group) => {
            const groupMastery = getJlptGroupMastery(group, progress)
            const isCollapsed = Boolean(collapsedLevels[group.meta.id])

            return (
              <div key={group.meta.id} className="space-y-4">
                <button
                  type="button"
                  onClick={() => toggleLevelGroup(group.meta.id)}
                  aria-expanded={!isCollapsed}
                  className="w-full flex items-center justify-between gap-3 py-1 text-left group cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <ProgressRing percent={groupMastery.pct} size={26} strokeWidth={3} />
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 min-w-0">
                      <h3 className="font-display text-lg font-bold text-[var(--ink-primary)] tracking-[-0.02em]">
                        {group.meta.title}
                      </h3>
                      <span className="text-xs text-[var(--ink-tertiary)]">
                        {group.topics.length} giáo trình · {group.totalLessons} bài ·{' '}
                        {group.totalVocab.toLocaleString('vi-VN')} từ
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="rounded-full bg-[var(--surface-card)] border border-[var(--border-subtle)] px-2.5 py-0.5 text-xs font-semibold text-[var(--ink-secondary)] tabular-nums">
                      {groupMastery.pct}%
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[var(--ink-tertiary)] group-hover:text-[var(--ink-primary)] transition-transform duration-200 ${
                        isCollapsed ? '-rotate-90' : ''
                      }`}
                    />
                  </div>
                </button>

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
                          className="group notion-card-interactive p-6 cursor-pointer flex flex-col justify-between gap-5"
                        >
                          <div className="space-y-3.5">
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-center gap-4 min-w-0">
                                <StickerImage
                                  sticker={topic.sticker}
                                  alt={topic.title}
                                  size="md"
                                />
                                <div className="min-w-0 space-y-1">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="inline-flex items-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)] px-2 py-0.5 text-[11px] font-semibold">
                                      {topic.level}
                                    </span>
                                    <span className="text-xs text-[var(--ink-tertiary)] tabular-nums">
                                      {topic.lessons.length} bài · {masteredCount}/{vocabIds.length} từ
                                    </span>
                                    {topic.isCustom && (
                                      <span className="inline-flex items-center rounded-full bg-[var(--surface-subtle)] text-[var(--ink-secondary)] px-2 py-0.5 text-[11px] font-medium">
                                        Tự thêm
                                      </span>
                                    )}
                                  </div>
                                  <h4 className="font-display text-[18px] font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent)] tracking-[-0.015em] transition-colors truncate">
                                    {topic.title}
                                  </h4>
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
                                    className="p-1.5 rounded-[8px] text-[var(--ink-tertiary)] hover:text-[var(--danger)] hover:bg-[var(--danger-soft)] transition cursor-pointer"
                                    title="Xóa chủ đề tùy chỉnh"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                )}
                              </div>
                            </div>

                            <p className="text-[14px] text-[var(--ink-slate)] leading-relaxed line-clamp-2">
                              {topic.description}
                            </p>
                          </div>

                          <div className="flex items-center justify-between gap-2 pt-4 border-t border-[var(--border-subtle)]">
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
                                className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--surface-canvas)] hover:bg-[var(--surface-subtle)] text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] whitespace-nowrap transition cursor-pointer"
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
                                  className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--surface-canvas)] hover:bg-[var(--surface-subtle)] text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] whitespace-nowrap transition cursor-pointer"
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
          <div className="pt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--ink-tertiary)]">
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
