import { useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  ChevronDown,
  Download,
  Grid3X3,
  Kanban,
  Languages,
  Play,
  Puzzle,
  Table2,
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

const NOTION_HERO_AVATARS = [
  { src: '/stickers/irasutoya/student.png', alt: 'Học viên', border: '#097fe8', bg: '#e6f3fe' },
  { src: '/stickers/irasutoya/notebook.png', alt: 'Sổ tay', border: '#111111', bg: '#ffffff' },
  { src: '/stickers/irasutoya/cherry-blossom.png', alt: 'Hoa anh đào', border: '#f64932', bg: '#ffe2dd' },
  { src: '/stickers/irasutoya/teacher.png', alt: 'Giáo viên', border: '#ffb110', bg: '#fef4d6' },
  { src: '/stickers/irasutoya/pencil.png', alt: 'Ghi chép', border: '#111111', bg: '#ffffff' },
  { src: '/stickers/irasutoya/books.png', alt: 'Giáo trình', border: '#62aef0', bg: '#e6f3fe' },
  { src: '/stickers/irasutoya/mount-fuji.png', alt: 'Núi Phú Sĩ', border: '#f64932', bg: '#ffffff' },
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
  const [boardView, setBoardView] = useState<'board' | 'table'>('board')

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

  const getTopicStats = (topic: Topic) => {
    const vocabIds = topic.lessons.flatMap((l) => l.vocab.map((v) => v.id))
    const masteredCount = vocabIds.filter((id) => progress.mastered[id]).length
    const pct = vocabIds.length > 0 ? Math.round((masteredCount / vocabIds.length) * 100) : 0
    return { total: vocabIds.length, masteredCount, pct }
  }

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

  const primaryBoardTopics = courseTopics.slice(0, 2)
  const secondaryBoardTopics = courseTopics.slice(2, 4)

  return (
    <div className="max-w-[1080px] mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-12">
      {/* SECTION 1: 100% Notion-Style Centered Hero */}
      <section className="text-center space-y-6 pt-2">
        {/* 7 Overlapping Notion Character Avatars */}
        <div className="flex items-center justify-center -space-x-2">
          {NOTION_HERO_AVATARS.map((avatar, idx) => (
            <div
              key={avatar.src}
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center p-1.5 border-2 shrink-0 transition-transform hover:-translate-y-1 hover:z-10"
              style={{
                borderColor: avatar.border,
                backgroundColor: avatar.bg,
                zIndex: NOTION_HERO_AVATARS.length - idx,
              }}
              title={avatar.alt}
            >
              <img
                src={avatar.src}
                alt={avatar.alt}
                className="w-full h-full object-contain"
                loading="eager"
              />
            </div>
          ))}
        </div>

        {/* Giant Tight-Tracked Headline with Signature Peach + Orange Dot Pill */}
        <div className="space-y-4 max-w-3xl mx-auto">
          <h1 className="font-display text-4xl sm:text-[52px] lg:text-[58px] font-bold text-[var(--ink-primary)] tracking-[-0.045em] leading-[1.08]">
            Học tiếng Nhật và
            <br />
            ghi nhớ
            <span className="inline-flex items-center gap-2 sm:gap-2.5 rounded-full bg-[var(--notion-pill-peach-bg)] text-[#111111] px-4 sm:px-5 py-0.5 mx-2 align-baseline">
              <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[var(--notion-pill-peach-dot)] shrink-0" />
              <span>Hiệu quả</span>
            </span>
            mỗi ngày.
          </h1>

          <p className="text-[15px] sm:text-[17px] text-[var(--ink-secondary)] max-w-2xl mx-auto leading-relaxed">
            {resumeTarget
              ? `Đang học dở ${resumeTarget.topic.title} — ${resumeTarget.lesson.title} (${resumeTarget.masteredInLesson}/${resumeTarget.lesson.vocab.length} từ đã thuộc).`
              : 'Từ vựng minh họa, Flashcards 3D, ngữ pháp, luyện ghép câu và Kanji — tất cả trong một không gian sổ tay.'}
          </p>
        </div>

        {/* Centered Equalized Primary Blue + Sky Tint CTA Pair */}
        <div className="grid grid-cols-2 sm:inline-grid gap-2.5 w-full sm:w-auto max-w-md mx-auto pt-1">
          {resumeTarget ? (
            <>
              <button
                type="button"
                onClick={() => onContinueLesson(resumeTarget.topic.id, resumeTarget.lesson.id)}
                className="w-full min-h-11 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[6px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold whitespace-nowrap transition cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                <span>Tiếp tục bài học</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectTopic(resumeTarget.topic.id)}
                className="w-full min-h-11 inline-flex items-center justify-center px-5 py-2.5 rounded-[6px] bg-[var(--accent-soft)] hover:brightness-95 text-[var(--accent)] text-sm font-semibold whitespace-nowrap transition cursor-pointer"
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
                  className="w-full min-h-11 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[6px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold whitespace-nowrap transition cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                  <span>Bắt đầu học ngay</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onOpenGrammarPractice(null)}
                className="w-full min-h-11 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[6px] bg-[var(--accent-soft)] hover:brightness-95 text-[var(--accent)] text-sm font-semibold whitespace-nowrap transition cursor-pointer"
              >
                <Puzzle className="w-4 h-4 shrink-0" />
                <span>Luyện ghép câu</span>
              </button>
            </>
          )}
        </div>
      </section>

      {/* SECTION 2: Authentic Framed Notion Workspace Window ("Nihongo HQ") */}
      <section className="notion-window overflow-hidden">
        {/* macOS / Notion Window Titlebar */}
        <div className="h-9 px-3.5 bg-[var(--surface-sidebar)] border-b border-[var(--border-subtle)] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-[#e5e5e3] dark:bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#e5e5e3] dark:bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#e5e5e3] dark:bg-white/15" />
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-t-[6px] bg-[var(--surface-card)] border-x border-t border-[var(--border-subtle)] text-[11px] font-semibold text-[var(--ink-primary)] -mb-px truncate">
              <span className="w-4 h-4 rounded-[3px] border border-[var(--ink-primary)] text-[9px] font-extrabold inline-flex items-center justify-center shrink-0">
                日
              </span>
              <span className="truncate">Nihongo HQ</span>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-[11px] text-[var(--ink-tertiary)] tabular-nums shrink-0">
            <span>
              Từ vựng: <strong className="text-[var(--ink-primary)]">{totalMastered.toLocaleString('vi-VN')}/{totalVocab.toLocaleString('vi-VN')}</strong>
            </span>
            <span>·</span>
            <span>
              Kanji: <strong className="text-[var(--ink-primary)]">{masteredKanji}/{totalKanji}</strong>
            </span>
          </div>
        </div>

        {/* Workspace Split Body */}
        <div className="grid grid-cols-1 md:grid-cols-[204px_minmax(0,1fr)]">
          {/* Left Mini Sidebar Inside Window */}
          <div className="hidden md:flex flex-col justify-between p-3 bg-[var(--surface-sidebar)] border-r border-[var(--border-subtle)] text-xs space-y-5">
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="px-2 text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-tertiary)]">
                  Công cụ luyện tập
                </div>
                {kanaTopic && (
                  <button
                    type="button"
                    onClick={() => onSelectTopic(kanaTopic.id)}
                    className="w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-[5px] text-[var(--ink-charcoal)] dark:text-[var(--ink-secondary)] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition cursor-pointer text-left"
                  >
                    <span className="inline-flex items-center gap-2 min-w-0">
                      <Grid3X3 className="w-3.5 h-3.5 text-[#9a6700] dark:text-[#f7c948] shrink-0" />
                      <span className="truncate font-medium">Hiragana & Kata</span>
                    </span>
                    <span className="text-[10px] text-[var(--ink-tertiary)] tabular-nums">208</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onOpenGrammarPractice(null)}
                  className="w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-[5px] text-[var(--ink-charcoal)] dark:text-[var(--ink-secondary)] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition cursor-pointer text-left"
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <Puzzle className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                    <span className="truncate font-medium">Ghép câu</span>
                  </span>
                  <span className="text-[10px] text-[var(--ink-tertiary)] tabular-nums">
                    {totalGrammarCount}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenKanji(null)}
                  className="w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-[5px] text-[var(--ink-charcoal)] dark:text-[var(--ink-secondary)] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition cursor-pointer text-left"
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <Languages className="w-3.5 h-3.5 text-[#e03e3e] shrink-0" />
                    <span className="truncate font-medium">Kho Kanji</span>
                  </span>
                  <span className="text-[10px] text-[var(--ink-tertiary)] tabular-nums">
                    {totalKanji}
                  </span>
                </button>
              </div>

              <div className="space-y-1">
                <div className="px-2 text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-tertiary)]">
                  Trang JLPT N5
                </div>
                {courseTopics.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onSelectTopic(t.id)}
                    className="w-full flex items-center gap-2 px-2 py-1.5 rounded-[5px] text-[var(--ink-charcoal)] dark:text-[var(--ink-secondary)] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition cursor-pointer text-left"
                  >
                    <StickerImage sticker={t.sticker} alt={t.title} size="xs" />
                    <span className="truncate font-medium">{t.title}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[var(--border-subtle)] px-1 space-y-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-[var(--ink-tertiary)]">Tiến độ N5</span>
                <span className="font-semibold text-[var(--ink-primary)] tabular-nums">{vocabPct}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-black/[0.06] dark:bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[var(--accent)] transition-all duration-500"
                  style={{ width: `${vocabPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Right Main Notion Document / Kanban Area Inside Window */}
          <div className="p-5 sm:p-6 bg-[var(--surface-card)] space-y-5">
            {/* Document Header */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-9 h-9 rounded-[8px] border-2 border-[var(--ink-primary)] bg-[var(--surface-card)] text-[var(--ink-primary)] font-extrabold text-sm flex items-center justify-center shrink-0">
                  日
                </span>
                <div className="min-w-0">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--ink-primary)] tracking-[-0.025em] leading-tight">
                    Nihongo HQ
                  </h2>
                  <p className="text-xs text-[var(--ink-tertiary)]">
                    Không gian học tập &amp; theo dõi tiến độ JLPT
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <ProgressRing percent={vocabPct} size={40} strokeWidth={3.5} showLabel />
                <div className="text-xs leading-snug">
                  <div className="font-semibold text-[var(--ink-primary)] tabular-nums">
                    {totalMastered.toLocaleString('vi-VN')}/{totalVocab.toLocaleString('vi-VN')}
                  </div>
                  <div className="text-[11px] text-[var(--ink-tertiary)]">Từ đã thuộc</div>
                </div>
              </div>
            </div>

            {/* Notion Database View Tabs + Blue Action Button */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
              <div className="inline-flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setBoardView('board')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[5px] text-xs font-semibold transition cursor-pointer ${
                    boardView === 'board'
                      ? 'bg-[var(--surface-subtle)] text-[var(--ink-primary)]'
                      : 'text-[var(--ink-tertiary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]/60'
                  }`}
                >
                  <Kanban className="w-3.5 h-3.5" />
                  Bảng học tập
                </button>
                <button
                  type="button"
                  onClick={() => setBoardView('table')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[5px] text-xs font-semibold transition cursor-pointer ${
                    boardView === 'table'
                      ? 'bg-[var(--surface-subtle)] text-[var(--ink-primary)]'
                      : 'text-[var(--ink-tertiary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]/60'
                  }`}
                >
                  <Table2 className="w-3.5 h-3.5" />
                  Danh sách nhanh
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  resumeTarget
                    ? onContinueLesson(resumeTarget.topic.id, resumeTarget.lesson.id)
                    : defaultTopic && onSelectTopic(defaultTopic.id)
                }
                className="inline-flex items-center gap-1 px-3 py-1 rounded-[5px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-semibold transition cursor-pointer"
              >
                <Play className="w-3 h-3 fill-current" />
                Học tiếp
              </button>
            </div>

            {/* BOARD VIEW: 4-Column Colored-Pill Notion Kanban (matching screenshot) */}
            {boardView === 'board' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {/* Col 1: Purple Pill — Nền tảng */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 px-1">
                    <span
                      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold"
                      style={{
                        backgroundColor: 'var(--notion-pill-purple-bg)',
                        color: 'var(--notion-pill-purple-fg)',
                      }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      Nền tảng
                    </span>
                    <span className="text-[11px] text-[var(--ink-tertiary)] tabular-nums">
                      {kanaTopic ? 2 : 1}
                    </span>
                  </div>

                  {kanaTopic && (
                    <button
                      type="button"
                      onClick={() => onSelectTopic(kanaTopic.id)}
                      className="w-full text-left rounded-[8px] border border-[var(--border-subtle)] bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)] p-3 space-y-1.5 transition cursor-pointer"
                    >
                      <div className="text-[13px] font-semibold text-[var(--ink-primary)] leading-snug">
                        Hiragana &amp; Katakana
                      </div>
                      <div className="text-[11px] text-[var(--ink-tertiary)]">
                        208 ký tự · Bảng chữ cái &amp; Quiz
                      </div>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onOpenKanji(null)}
                    className="w-full text-left rounded-[8px] border border-[var(--border-subtle)] bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)] p-3 space-y-1.5 transition cursor-pointer"
                  >
                    <div className="text-[13px] font-semibold text-[var(--ink-primary)] leading-snug">
                      Kho Kanji tập viết
                    </div>
                    <div className="text-[11px] text-[var(--ink-tertiary)] tabular-nums">
                      {masteredKanji}/{totalKanji} chữ đã thuộc
                    </div>
                  </button>
                </div>

                {/* Col 2: Yellow Pill — Đang học */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 px-1">
                    <span
                      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold"
                      style={{
                        backgroundColor: 'var(--notion-pill-yellow-bg)',
                        color: 'var(--notion-pill-yellow-fg)',
                      }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      Đang học
                    </span>
                    <span className="text-[11px] text-[var(--ink-tertiary)] tabular-nums">2</span>
                  </div>

                  {resumeTarget ? (
                    <button
                      type="button"
                      onClick={() => onContinueLesson(resumeTarget.topic.id, resumeTarget.lesson.id)}
                      className="w-full text-left rounded-[8px] border border-[var(--border-subtle)] bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)] p-3 space-y-1.5 transition cursor-pointer"
                    >
                      <div className="text-[13px] font-semibold text-[var(--ink-primary)] leading-snug line-clamp-1">
                        {resumeTarget.lesson.title}
                      </div>
                      <div className="text-[11px] text-[var(--ink-tertiary)] truncate">
                        {resumeTarget.topic.title} · {resumeTarget.lessonPct}%
                      </div>
                    </button>
                  ) : defaultTopic ? (
                    <button
                      type="button"
                      onClick={() => onSelectTopic(defaultTopic.id)}
                      className="w-full text-left rounded-[8px] border border-[var(--border-subtle)] bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)] p-3 space-y-1.5 transition cursor-pointer"
                    >
                      <div className="text-[13px] font-semibold text-[var(--ink-primary)] leading-snug line-clamp-1">
                        {defaultTopic.title}
                      </div>
                      <div className="text-[11px] text-[var(--ink-tertiary)]">
                        Bắt đầu bài 1 ngay hôm nay
                      </div>
                    </button>
                  ) : null}

                  <button
                    type="button"
                    onClick={() => onOpenGrammarPractice(null)}
                    className="w-full text-left rounded-[8px] border border-[var(--border-subtle)] bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)] p-3 space-y-1.5 transition cursor-pointer"
                  >
                    <div className="text-[13px] font-semibold text-[var(--ink-primary)] leading-snug">
                      Luyện ghép câu
                    </div>
                    <div className="text-[11px] text-[var(--ink-tertiary)] tabular-nums">
                      {totalGrammarCount.toLocaleString('vi-VN')} câu · Chọn thẻ &amp; Gõ tay
                    </div>
                  </button>
                </div>

                {/* Col 3: Blue Pill — Giáo trình */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 px-1">
                    <span
                      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold"
                      style={{
                        backgroundColor: 'var(--notion-pill-blue-bg)',
                        color: 'var(--notion-pill-blue-fg)',
                      }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      Giáo trình
                    </span>
                    <span className="text-[11px] text-[var(--ink-tertiary)] tabular-nums">
                      {primaryBoardTopics.length}
                    </span>
                  </div>

                  {primaryBoardTopics.map((topic) => {
                    const stats = getTopicStats(topic)
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => onSelectTopic(topic.id)}
                        className="w-full text-left rounded-[8px] border border-[var(--border-subtle)] bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)] p-3 space-y-1.5 transition cursor-pointer"
                      >
                        <div className="text-[13px] font-semibold text-[var(--ink-primary)] leading-snug truncate">
                          {topic.title}
                        </div>
                        <div className="text-[11px] text-[var(--ink-tertiary)] tabular-nums">
                          {topic.lessons.length} bài · {stats.pct}% thuộc
                        </div>
                      </button>
                    )
                  })}
                </div>

                {/* Col 4: Green Pill — Tổng hợp */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 px-1">
                    <span
                      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold"
                      style={{
                        backgroundColor: 'var(--notion-pill-green-bg)',
                        color: 'var(--notion-pill-green-fg)',
                      }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      Tổng hợp
                    </span>
                    <span className="text-[11px] text-[var(--ink-tertiary)] tabular-nums">
                      {secondaryBoardTopics.length}
                    </span>
                  </div>

                  {secondaryBoardTopics.map((topic) => {
                    const stats = getTopicStats(topic)
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => onSelectTopic(topic.id)}
                        className="w-full text-left rounded-[8px] border border-[var(--border-subtle)] bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)] p-3 space-y-1.5 transition cursor-pointer"
                      >
                        <div className="text-[13px] font-semibold text-[var(--ink-primary)] leading-snug truncate">
                          {topic.title}
                        </div>
                        <div className="text-[11px] text-[var(--ink-tertiary)] tabular-nums">
                          {topic.lessons.length} bài · {stats.pct}% thuộc
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            ) : (
              /* TABLE VIEW: Authentic Notion Database Table */
              <div className="overflow-x-auto border border-[var(--border-subtle)] rounded-[8px]">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[var(--surface-sidebar)] border-b border-[var(--border-subtle)] text-[var(--ink-tertiary)]">
                      <th className="py-2 px-3 font-semibold">Giáo trình</th>
                      <th className="py-2 px-3 font-semibold">Cấp độ</th>
                      <th className="py-2 px-3 font-semibold">Số bài</th>
                      <th className="py-2 px-3 font-semibold text-right">Tiến độ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)]">
                    {courseTopics.map((topic) => {
                      const stats = getTopicStats(topic)
                      return (
                        <tr
                          key={topic.id}
                          onClick={() => onSelectTopic(topic.id)}
                          className="hover:bg-[var(--surface-subtle)] transition cursor-pointer"
                        >
                          <td className="py-2.5 px-3 font-semibold text-[var(--ink-primary)]">
                            <div className="flex items-center gap-2">
                              <StickerImage sticker={topic.sticker} alt={topic.title} size="xs" />
                              <span className="truncate">{topic.title}</span>
                            </div>
                          </td>
                          <td className="py-2.5 px-3">
                            <span className="inline-flex items-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)] px-2 py-0.5 text-[10px] font-semibold">
                              {topic.level}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-[var(--ink-secondary)] tabular-nums">
                            {topic.lessons.length} bài
                          </td>
                          <td className="py-2.5 px-3 text-right font-semibold text-[var(--ink-primary)] tabular-nums">
                            {stats.masteredCount}/{stats.total} ({stats.pct}%)
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 3: Full Notion Curriculum Gallery */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-bold text-[var(--ink-primary)] tracking-[-0.025em]">
              Giáo trình theo cấp độ
            </h2>
            <p className="text-sm text-[var(--ink-secondary)]">
              Chọn bộ tài liệu để học từ vựng, Flashcards, ngữ pháp và bài tập tương tác.
            </p>
          </div>

          <div className="inline-grid grid-cols-2 gap-2 self-start sm:self-auto shrink-0">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-[6px] border border-[var(--border-subtle)] bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)] text-xs font-semibold text-[var(--ink-primary)] whitespace-nowrap transition cursor-pointer"
              title="Nhập chủ đề từ file JSON"
            >
              <Upload className="w-3.5 h-3.5 shrink-0 text-[var(--ink-secondary)]" />
              <span>Import</span>
            </button>

            <button
              type="button"
              onClick={onExportTopics}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-[6px] border border-[var(--border-subtle)] bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)] text-xs font-semibold text-[var(--ink-primary)] whitespace-nowrap transition cursor-pointer"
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
                    <span className="rounded-full bg-[var(--surface-subtle)] px-2.5 py-0.5 text-xs font-semibold text-[var(--ink-secondary)] tabular-nums">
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
                      const { total, masteredCount, pct } = getTopicStats(topic)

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
                                    <span
                                      className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold"
                                      style={{
                                        backgroundColor: 'var(--notion-pill-blue-bg)',
                                        color: 'var(--notion-pill-blue-fg)',
                                      }}
                                    >
                                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                                      {topic.level}
                                    </span>
                                    <span className="text-xs text-[var(--ink-tertiary)] tabular-nums">
                                      {topic.lessons.length} bài · {masteredCount}/{total} từ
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
                                    className="p-1.5 rounded-[6px] text-[var(--ink-tertiary)] hover:text-[var(--danger)] hover:bg-[var(--danger-soft)] transition cursor-pointer"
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
                                className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-[6px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] whitespace-nowrap transition cursor-pointer"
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
                                  className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-[6px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] whitespace-nowrap transition cursor-pointer"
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
