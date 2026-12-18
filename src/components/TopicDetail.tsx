import { useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Languages,
  List,
  Play,
  Plus,
  Puzzle,
  Search,
  Table2,
  Volume2,
} from 'lucide-react'
import type {
  GrammarExtraTable,
  GrammarPoint,
  LearningProgress,
  Topic,
} from '../types/vocab'
import { AppSelect } from './AppSelect'
import { ProgressRing } from './ProgressRing'
import { StickerImage } from './StickerImage'
import { speakJapanese } from '../utils/speech'
import { kanaToRomaji } from '../utils/romaji'
import { CURATED_GRAMMAR_EXERCISES } from '../data/grammarExercises'
import { buildGrammarExercisePool } from '../utils/sentenceBuilder'

export type TopicView = 'lessons' | 'grammar-summary'

interface TopicDetailProps {
  topic: Topic
  progress: LearningProgress
  showRomaji?: boolean
  activeView?: TopicView
  onViewChange?: (view: TopicView) => void
  onBack: () => void
  onSelectLesson: (lessonId: string) => void
  onOpenGrammarPractice?: () => void
  onOpenKanji?: () => void
  onAddLesson?: () => void
}

type LessonFilter = 'all' | 'incomplete' | 'done'

interface GrammarUnit {
  id: string
  order: number
  title: string
  subtitle?: string
  lessonId: string | null
  grammar: GrammarPoint[]
  grammarExtras?: GrammarExtraTable[]
}

function normalizeSearch(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
}

export function TopicDetail({
  topic,
  progress,
  showRomaji = true,
  activeView: controlledView,
  onViewChange,
  onBack,
  onSelectLesson,
  onOpenGrammarPractice,
  onOpenKanji,
  onAddLesson,
}: TopicDetailProps) {
  const [internalView, setInternalView] = useState<TopicView>('lessons')
  const activeView = controlledView ?? internalView
  const setActiveView = (next: TopicView | ((prev: TopicView) => TopicView)) => {
    const resolved = typeof next === 'function' ? next(activeView) : next
    setInternalView(resolved)
    onViewChange?.(resolved)
  }

  const [searchQuery, setSearchQuery] = useState('')
  const [lessonFilter, setLessonFilter] = useState<LessonFilter>('all')
  const [selectedGrammarLessonId, setSelectedGrammarLessonId] = useState<string>('all')
  const [showExtraTables, setShowExtraTables] = useState(true)
  const grammarTopRef = useRef<HTMLDivElement | null>(null)

  const handleSelectGrammarUnit = (unitId: string) => {
    setSelectedGrammarLessonId(unitId)
    grammarTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  useEffect(() => {
    setInternalView('lessons')
    setSearchQuery('')
    setSelectedGrammarLessonId('all')
  }, [topic.id])

  const grammarExerciseCount = useMemo(
    () => buildGrammarExercisePool([topic], CURATED_GRAMMAR_EXERCISES, topic.id).length,
    [topic],
  )

  const hasStandaloneGrammar = Boolean(topic.grammarSections && topic.grammarSections.length > 0)

  const grammarUnits = useMemo<GrammarUnit[]>(() => {
    if (topic.grammarSections && topic.grammarSections.length > 0) {
      return topic.grammarSections.map((sec) => ({
        id: sec.id,
        order: sec.order,
        title: sec.title,
        subtitle: sec.subtitle,
        lessonId: null,
        grammar: sec.grammar,
        grammarExtras: sec.grammarExtras,
      }))
    }
    return topic.lessons
      .filter((l) => l.grammar.length > 0 || (l.grammarExtras?.length ?? 0) > 0)
      .map((l) => ({
        id: l.id,
        order: l.lessonNumber,
        title: l.title,
        subtitle: l.subtitle,
        lessonId: l.id,
        grammar: l.grammar,
        grammarExtras: l.grammarExtras,
      }))
  }, [topic.grammarSections, topic.lessons])

  const totalGrammar = useMemo(
    () => grammarUnits.reduce((sum, u) => sum + u.grammar.length, 0),
    [grammarUnits],
  )

  const filteredGrammarUnits = useMemo(() => {
    const qNorm = normalizeSearch(searchQuery.trim())
    const qRaw = searchQuery.trim().toLowerCase()

    return grammarUnits
      .filter((u) => selectedGrammarLessonId === 'all' || u.id === selectedGrammarLessonId)
      .map((unit) => {
        if (!qNorm) {
          return {
            unit,
            grammar: unit.grammar,
            extras: unit.grammarExtras ?? [],
          }
        }

        const unitMatches =
          normalizeSearch(unit.title).includes(qNorm) ||
          normalizeSearch(unit.subtitle ?? '').includes(qNorm)

        if (unitMatches) {
          return {
            unit,
            grammar: unit.grammar,
            extras: unit.grammarExtras ?? [],
          }
        }

        const matchedGrammar = unit.grammar.filter((g) => {
          const haystack = [
            g.pattern,
            g.meaning,
            g.explanation ?? '',
            g.note ?? '',
            ...(g.examples?.flatMap((e) => [e.japanese, e.reading, e.vietnamese]) ?? []),
          ].join(' ')
          return (
            haystack.toLowerCase().includes(qRaw) || normalizeSearch(haystack).includes(qNorm)
          )
        })

        const matchedExtras = (unit.grammarExtras ?? []).filter((extra) => {
          const haystack = [
            extra.title,
            ...extra.headers,
            ...extra.rows.flat(),
          ].join(' ')
          return (
            haystack.toLowerCase().includes(qRaw) || normalizeSearch(haystack).includes(qNorm)
          )
        })

        return {
          unit,
          grammar: matchedGrammar,
          extras: matchedExtras,
        }
      })
      .filter((entry) => entry.grammar.length > 0 || (showExtraTables && entry.extras.length > 0))
  }, [grammarUnits, selectedGrammarLessonId, searchQuery, showExtraTables])

  const filteredGrammarCount = useMemo(
    () => filteredGrammarUnits.reduce((sum, entry) => sum + entry.grammar.length, 0),
    [filteredGrammarUnits],
  )

  const filteredTablesCount = useMemo(
    () => filteredGrammarUnits.reduce((sum, entry) => sum + entry.extras.length, 0),
    [filteredGrammarUnits],
  )

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return []
    const hits: {
      lessonId: string
      lessonTitle: string
      kanji: string
      hiragana: string
      meaning: string
      sticker: string
      exampleJa: string
      exampleVi: string
      grammarPoint: string
    }[] = []
    for (const lesson of topic.lessons) {
      for (const v of lesson.vocab) {
        if (
          v.kanji.toLowerCase().includes(q) ||
          v.hiragana.toLowerCase().includes(q) ||
          v.meaning.toLowerCase().includes(q) ||
          v.example.japanese.toLowerCase().includes(q)
        ) {
          hits.push({
            lessonId: lesson.id,
            lessonTitle: lesson.title,
            kanji: v.kanji,
            hiragana: v.hiragana,
            meaning: v.meaning,
            sticker: v.sticker,
            exampleJa: v.example.japanese,
            exampleVi: v.example.vietnamese,
            grammarPoint: v.example.grammarPoint,
          })
        }
      }
    }
    return hits.slice(0, 30)
  }, [searchQuery, topic.lessons])

  const totalVocab = topic.lessons.reduce((s, l) => s + l.vocab.length, 0)
  const masteredVocab = topic.lessons.reduce(
    (s, l) => s + l.vocab.filter((v) => progress.mastered[v.id]).length,
    0,
  )
  const pct = totalVocab > 0 ? Math.round((masteredVocab / totalVocab) * 100) : 0

  // Smart next lesson: last studied in this topic, or first incomplete lesson, or lesson 1
  const nextLessonToStudy = useMemo(() => {
    if (progress.lastStudied?.topicId === topic.id) {
      const found = topic.lessons.find((l) => l.id === progress.lastStudied?.lessonId)
      if (found) return found
    }
    const firstIncomplete = topic.lessons.find(
      (l) => l.vocab.some((v) => !progress.mastered[v.id]),
    )
    return firstIncomplete ?? topic.lessons[0] ?? null
  }, [topic, progress.lastStudied, progress.mastered])

  const filteredLessons = useMemo(() => {
    return topic.lessons.filter((l) => {
      const total = l.vocab.length
      const mastered = l.vocab.filter((v) => progress.mastered[v.id]).length
      const isDone = total > 0 && mastered === total
      if (lessonFilter === 'done') return isDone
      if (lessonFilter === 'incomplete') return !isDone
      return true
    })
  }, [topic.lessons, progress.mastered, lessonFilter])

  return (
    <div className="max-w-[1040px] mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-7">
      {/* Notion Page Header */}
      <header className="space-y-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-nav)] hover:text-[var(--ink-primary)] transition cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Trang chủ
        </button>

        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
          <div className="flex items-start gap-4 min-w-0">
            <StickerImage sticker={topic.sticker} alt={topic.title} size="lg" />
            <div className="min-w-0 space-y-1.5">
              <h1 className="font-display text-2xl sm:text-[34px] font-bold text-[var(--ink-primary)] tracking-[-0.03em] leading-[1.15]">
                {topic.title}
              </h1>
              <p className="font-editorial text-[16px] sm:text-[17px] text-[var(--ink-secondary)] max-w-2xl leading-[1.55]">
                {topic.description}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0 self-start sm:self-center">
            <ProgressRing percent={pct} size={54} strokeWidth={5} showLabel />
            <div className="text-xs leading-snug">
              <div className="font-semibold text-[var(--ink-primary)] tabular-nums">
                {masteredVocab}/{totalVocab} từ
              </div>
              <div className="text-[var(--ink-tertiary)]">Đã thuộc</div>
            </div>
          </div>
        </div>

        {/* Notion Document Properties Strip */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 py-2.5 border-y border-[var(--border-subtle)] text-xs text-[var(--ink-secondary)]">
          <div className="inline-flex items-center gap-1.5">
            <span className="text-[var(--ink-tertiary)]">Cấp độ</span>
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
          </div>
          <div className="inline-flex items-center gap-1.5 tabular-nums">
            <span className="text-[var(--ink-tertiary)]">Giáo trình</span>
            <span className="font-semibold text-[var(--ink-primary)]">{topic.lessons.length} bài</span>
          </div>
          <div className="inline-flex items-center gap-1.5 tabular-nums">
            <span className="text-[var(--ink-tertiary)]">Từ vựng</span>
            <span className="font-semibold text-[var(--ink-primary)]">
              {totalVocab.toLocaleString('vi-VN')} từ
            </span>
          </div>
          {totalGrammar > 0 && (
            <div className="inline-flex items-center gap-1.5 tabular-nums">
              <span className="text-[var(--ink-tertiary)]">Ngữ pháp</span>
              <span className="font-semibold text-[var(--ink-primary)]">{totalGrammar} mẫu</span>
            </div>
          )}
        </div>

        {/* Action Bar (Single Primary Notion Blue + Outlined Secondary + Search Input) */}
        <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
            {nextLessonToStudy && (
              <button
                type="button"
                onClick={() => onSelectLesson(nextLessonToStudy.id)}
                className="col-span-2 sm:col-span-1 min-h-10 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold whitespace-nowrap transition cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                <span>Học tiếp · {nextLessonToStudy.title}</span>
              </button>
            )}

            {totalGrammar > 0 && (
              <button
                type="button"
                onClick={() => {
                  setActiveView((v) => (v === 'grammar-summary' ? 'lessons' : 'grammar-summary'))
                  setSearchQuery('')
                }}
                className={`min-h-10 sm:min-w-[7.5rem] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-[8px] text-sm font-semibold whitespace-nowrap transition cursor-pointer ${
                  activeView === 'grammar-summary'
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]'
                    : 'bg-[var(--surface-card)] border border-[var(--border-subtle)] text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]'
                }`}
              >
                <GraduationCap className="w-4 h-4 shrink-0" />
                <span>Ngữ pháp ({totalGrammar})</span>
              </button>
            )}

            {onOpenGrammarPractice && grammarExerciseCount > 0 && (
              <button
                type="button"
                onClick={onOpenGrammarPractice}
                className="min-h-10 sm:min-w-[7.5rem] bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:bg-[var(--surface-subtle)] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-[8px] text-[var(--ink-primary)] text-sm font-semibold whitespace-nowrap transition cursor-pointer"
              >
                <Puzzle className="w-4 h-4 text-[var(--accent)] shrink-0" />
                <span>Ghép câu ({grammarExerciseCount})</span>
              </button>
            )}

            {onOpenKanji && !topic.hideKanji && (
              <button
                type="button"
                onClick={onOpenKanji}
                className="min-h-10 sm:min-w-[7.5rem] bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:bg-[var(--surface-subtle)] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-[8px] text-[var(--ink-primary)] text-sm font-semibold whitespace-nowrap transition cursor-pointer"
              >
                <Languages className="w-4 h-4 shrink-0" />
                <span>Kanji</span>
              </button>
            )}

            {onAddLesson && (
              <button
                onClick={onAddLesson}
                className="min-h-10 sm:min-w-[7.5rem] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[var(--accent-soft)] text-[var(--accent)] hover:brightness-95 text-sm font-semibold whitespace-nowrap transition cursor-pointer"
              >
                <Plus className="w-4 h-4 shrink-0" />
                Thêm bài
              </button>
            )}
          </div>

          <div className="relative flex-1 lg:max-w-xs">
            <Search className="w-4 h-4 text-[var(--ink-tertiary)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                activeView === 'grammar-summary'
                  ? 'Tìm mẫu ngữ pháp...'
                  : 'Tìm từ vựng trong giáo trình...'
              }
              className="w-full pl-9 pr-3.5 py-2 rounded-[8px] bg-[var(--surface-card)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-tertiary)] transition"
            />
          </div>
        </div>
      </header>

      {/* VIEW: GRAMMAR SUMMARY COMPENDIUM */}
      {activeView === 'grammar-summary' ? (
        <div ref={grammarTopRef} className="@container space-y-5 scroll-mt-20">
          {/* Header & Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="font-display text-lg font-bold text-[var(--ink-primary)] tracking-[-0.02em]">
                Tổng hợp Ngữ pháp
              </h2>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                {filteredGrammarCount} mẫu câu
                {showExtraTables && filteredTablesCount > 0 ? ` · ${filteredTablesCount} bảng` : ''}
              </span>
            </div>

            <div className="inline-grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setShowExtraTables((v) => !v)}
                className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-[8px] text-xs font-semibold border whitespace-nowrap transition cursor-pointer ${
                  showExtraTables
                    ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]'
                    : 'bg-[var(--surface-card)] border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)]'
                }`}
              >
                <Table2 className="w-3.5 h-3.5 shrink-0" />
                Bảng tóm tắt
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveView('lessons')
                  setSearchQuery('')
                }}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-[8px] text-xs font-semibold bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-[var(--ink-primary)] whitespace-nowrap transition cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                Danh sách bài
              </button>
            </div>
          </div>

          {/* Compact Selector Bar */}
          <div className="@[860px]:hidden notion-card p-3 flex items-center gap-2">
            <div className="flex-1 min-w-0">
              <AppSelect
                ariaLabel="Chọn phần ngữ pháp"
                value={selectedGrammarLessonId}
                onChange={handleSelectGrammarUnit}
                options={[
                  {
                    value: 'all',
                    label: `Tất cả (${grammarUnits.length} ${hasStandaloneGrammar ? 'phần' : 'bài'})`,
                    badge: `${totalGrammar} mẫu`,
                  },
                  ...grammarUnits.map((unit) => ({
                    value: unit.id,
                    label: unit.subtitle ? `${unit.title} — ${unit.subtitle}` : unit.title,
                    badge: `${unit.grammar.length} mẫu`,
                  })),
                ]}
              />
            </div>

            {selectedGrammarLessonId !== 'all' && grammarUnits.length > 1 && (
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const idx = grammarUnits.findIndex((u) => u.id === selectedGrammarLessonId)
                    const prev = grammarUnits[(idx - 1 + grammarUnits.length) % grammarUnits.length]
                    if (prev) handleSelectGrammarUnit(prev.id)
                  }}
                  className="p-2 rounded-[8px] bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-[var(--ink-primary)] transition cursor-pointer"
                  title="Phần trước"
                  aria-label="Phần trước"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const idx = grammarUnits.findIndex((u) => u.id === selectedGrammarLessonId)
                    const next = grammarUnits[(idx + 1) % grammarUnits.length]
                    if (next) handleSelectGrammarUnit(next.id)
                  }}
                  className="p-2 rounded-[8px] bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-[var(--ink-primary)] transition cursor-pointer"
                  title="Phần tiếp theo"
                  aria-label="Phần tiếp theo"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* 2-Column Editorial Handbook Layout */}
          <div className="grid grid-cols-1 @[860px]:grid-cols-[248px_minmax(0,1fr)] gap-5 items-start">
            {/* Left Sticky Table of Contents */}
            <aside className="hidden @[860px]:block sticky top-20 notion-card overflow-hidden">
              <div className="px-3.5 py-2.5 bg-[var(--surface-canvas)] border-b border-[var(--border-subtle)] flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--ink-secondary)]">
                  <List className="w-3.5 h-3.5 text-[var(--accent)]" />
                  Mục lục ({grammarUnits.length})
                </span>
                {selectedGrammarLessonId !== 'all' && (
                  <button
                    type="button"
                    onClick={() => handleSelectGrammarUnit('all')}
                    className="text-[11px] font-semibold text-[var(--accent)] hover:underline cursor-pointer"
                  >
                    Xem hết
                  </button>
                )}
              </div>

              <nav className="p-2 space-y-0.5 max-h-[calc(100vh-11rem)] overflow-y-auto washi-scroll">
                <button
                  type="button"
                  onClick={() => handleSelectGrammarUnit('all')}
                  className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-[8px] text-left text-xs font-semibold transition cursor-pointer ${
                    selectedGrammarLessonId === 'all'
                      ? 'bg-[var(--accent)] text-white'
                      : 'text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]'
                  }`}
                >
                  <span>Tất cả ({grammarUnits.length} {hasStandaloneGrammar ? 'phần' : 'bài'})</span>
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                      selectedGrammarLessonId === 'all'
                        ? 'bg-white/20 text-white'
                        : 'bg-[var(--surface-subtle)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {totalGrammar}
                  </span>
                </button>

                {grammarUnits.map((unit) => {
                  const active = selectedGrammarLessonId === unit.id
                  return (
                    <button
                      key={unit.id}
                      type="button"
                      onClick={() => handleSelectGrammarUnit(unit.id)}
                      className={`w-full flex items-start gap-2 px-2.5 py-2 rounded-[8px] text-left transition cursor-pointer ${
                        active
                          ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                          : 'text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-[6px] font-display font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5 ${
                          active
                            ? 'bg-[var(--accent)] text-white'
                            : 'bg-[var(--surface-subtle)] text-[var(--ink-secondary)]'
                        }`}
                      >
                        {String(unit.order).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-xs font-bold truncate">{unit.title}</span>
                          <span className="text-[10px] font-semibold text-[var(--ink-tertiary)] shrink-0">
                            {unit.grammar.length}
                          </span>
                        </div>
                        {unit.subtitle && (
                          <p className="text-[11px] text-[var(--ink-tertiary)] line-clamp-1 mt-0.5 leading-snug">
                            {unit.subtitle}
                          </p>
                        )}
                      </div>
                    </button>
                  )
                })}
              </nav>
            </aside>

            {/* Right Column: Grammar Sections Grouped by Unit */}
            <div className="min-w-0">
              {filteredGrammarUnits.length === 0 ? (
                <div className="notion-card p-10 text-center text-sm text-[var(--ink-secondary)]">
                  Không tìm thấy mẫu ngữ pháp nào khớp với "{searchQuery}".
                </div>
              ) : (
                <div className="space-y-7">
                  {filteredGrammarUnits.map(({ unit, grammar, extras }) => (
                    <section key={unit.id} className="space-y-3.5">
                      {/* Section Group Header */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-8 h-8 rounded-[8px] bg-[var(--accent)] text-white font-display font-bold text-xs flex items-center justify-center shrink-0">
                            {String(unit.order).padStart(2, '0')}
                          </span>
                          <div className="min-w-0">
                            <h3 className="font-display font-bold text-base text-[var(--ink-primary)] leading-snug">
                              {unit.title}
                            </h3>
                            {unit.subtitle && (
                              <p className="text-xs text-[var(--ink-secondary)] truncate">{unit.subtitle}</p>
                            )}
                          </div>
                        </div>

                        {unit.lessonId && (
                          <button
                            type="button"
                            onClick={() => onSelectLesson(unit.lessonId!)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[8px] bg-[var(--accent-soft)] hover:brightness-95 text-xs font-semibold text-[var(--accent)] transition cursor-pointer shrink-0"
                          >
                            Mở bài học
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                  {/* Grammar Pattern Cards */}
                  {grammar.map((g, idx) => (
                    <article
                      key={`${unit.id}-g-${idx}`}
                      className="notion-card p-5 sm:p-6"
                    >
                      <div className="flex flex-wrap items-start gap-3 mb-3">
                        <span className="w-7 h-7 rounded-[6px] bg-[var(--accent-soft)] text-[var(--accent)] font-bold text-xs flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-jp text-base sm:text-lg font-bold text-[var(--ink-primary)] leading-snug">
                            {g.pattern}
                          </h4>
                          <div className="text-sm font-semibold text-[var(--accent)] mt-0.5">
                            {g.meaning}
                          </div>
                        </div>
                      </div>

                      {g.explanation && (
                        <p className="text-sm text-[var(--ink-secondary)] leading-relaxed mb-3 pl-0 sm:pl-10">
                          {g.explanation}
                        </p>
                      )}

                      {g.note && (
                        <div className="sm:ml-10 mb-3.5 rounded-[8px] bg-[var(--warning-soft)] border border-[var(--border-subtle)] px-3.5 py-2.5 flex items-start gap-2 text-xs sm:text-sm text-[var(--ink-primary)]">
                          <AlertCircle className="w-4 h-4 text-[var(--warning)] shrink-0 mt-0.5" />
                          <div>
                            <strong>Lưu ý:</strong> {g.note}
                          </div>
                        </div>
                      )}

                      {g.examples && g.examples.length > 0 && (
                        <div className="sm:ml-10 space-y-2">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-tertiary)]">
                            Ví dụ minh họa
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                            {g.examples.map((ex, eIdx) => (
                              <div
                                key={eIdx}
                                className="notion-callout p-3 flex items-start justify-between gap-2.5"
                              >
                                <div className="min-w-0">
                                  <p className="font-jp text-sm font-semibold text-[var(--ink-primary)]">
                                    {ex.japanese}
                                  </p>
                                  <p className="font-jp text-xs text-[var(--ink-secondary)] mt-0.5">
                                    {ex.reading}
                                  </p>
                                  {showRomaji && ex.reading && (
                                    <p className="text-[11px] italic text-[var(--ink-tertiary)] mt-0.5">
                                      {kanaToRomaji(ex.reading)}
                                    </p>
                                  )}
                                  <p className="text-xs text-[var(--ink-secondary)] mt-1.5 pt-1.5 border-t border-[var(--border-subtle)]">
                                    {ex.vietnamese}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => speakJapanese(ex.japanese)}
                                  className="p-2 rounded-[8px] bg-[var(--surface-card)] border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] transition cursor-pointer shrink-0"
                                  title="Nghe ví dụ"
                                >
                                  <Volume2 className="w-4 h-4" />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </article>
                  ))}

                  {/* Extra Summary / Conjugation Tables */}
                  {showExtraTables &&
                    extras.map((extra, tIdx) => (
                      <div
                        key={`${unit.id}-t-${tIdx}`}
                        className="notion-card overflow-hidden"
                      >
                        <div className="px-5 py-3.5 bg-[var(--surface-canvas)] border-b border-[var(--border-subtle)]">
                          <h4 className="font-bold text-[var(--ink-primary)] text-sm">{extra.title}</h4>
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="border-b border-[var(--border-subtle)] text-[11px] uppercase tracking-wider text-[var(--ink-tertiary)] bg-[var(--surface-canvas)]">
                                <th className="py-2.5 px-5 font-semibold w-1/3">
                                  {extra.headers[0]}
                                </th>
                                <th className="py-2.5 px-5 font-semibold w-2/3">
                                  {extra.headers[1]}
                                </th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--border-subtle)] text-xs sm:text-sm">
                              {extra.rows.map(([col1, col2], rIdx) => (
                                <tr key={rIdx} className="hover:bg-[var(--surface-subtle)]/55">
                                  <td className="py-3 px-5 font-semibold text-[var(--ink-primary)] font-jp">
                                    {col1}
                                  </td>
                                  <td className="py-3 px-5 font-jp text-[var(--accent)] font-medium">
                                    {col2}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    ))}
                </section>
              ))}
                </div>
              )}

              {/* Bottom Prev / Next bar */}
              {selectedGrammarLessonId !== 'all' && grammarUnits.length > 1 && (
                <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                  {(() => {
                    const idx = grammarUnits.findIndex((u) => u.id === selectedGrammarLessonId)
                    const prev = grammarUnits[(idx - 1 + grammarUnits.length) % grammarUnits.length]
                    const next = grammarUnits[(idx + 1) % grammarUnits.length]
                    return (
                      <>
                        <button
                          type="button"
                          onClick={() => prev && handleSelectGrammarUnit(prev.id)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--ink-primary)] transition cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                          {prev?.title}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSelectGrammarUnit('all')}
                          className="text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--accent)] transition cursor-pointer"
                        >
                          Xem tất cả
                        </button>
                        <button
                          type="button"
                          onClick={() => next && handleSelectGrammarUnit(next.id)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-xs font-semibold text-white transition cursor-pointer"
                        >
                          {next?.title}
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </>
                    )
                  })()}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : searchQuery.trim() ? (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
              Kết quả tìm kiếm ({searchResults.length})
            </h2>
            <button
              onClick={() => setSearchQuery('')}
              className="text-xs font-semibold text-[var(--accent)] hover:underline cursor-pointer"
            >
              Xóa tìm kiếm
            </button>
          </div>

          {searchResults.length === 0 ? (
            <div className="notion-card p-10 text-center text-sm text-[var(--ink-secondary)]">
              Không tìm thấy từ vựng nào khớp với "{searchQuery}".
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {searchResults.map((item, idx) => (
                <div
                  key={`${item.lessonId}-${idx}`}
                  onClick={() => onSelectLesson(item.lessonId)}
                  className="group notion-card-interactive p-4 flex items-start gap-3.5 cursor-pointer"
                >
                  <StickerImage sticker={item.sticker} alt={item.meaning} size="md" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span className="font-mincho font-bold text-lg text-[var(--ink-primary)]">
                          {item.kanji}
                        </span>
                        <span className="font-jp text-xs text-[var(--ink-secondary)]">
                          {item.hiragana}
                        </span>
                      </div>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] shrink-0">
                        {item.lessonTitle}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-[var(--accent)] mt-0.5">
                      {item.meaning}
                    </div>
                    <div className="mt-2 text-xs text-[var(--ink-secondary)] notion-callout p-2">
                      <span className="font-jp text-[var(--ink-primary)]">{item.exampleJa}</span>
                      <div className="text-[var(--ink-secondary)] mt-0.5">{item.exampleVi}</div>
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      speakJapanese(item.hiragana || item.kanji)
                    }}
                    className="p-2 rounded-[8px] text-[var(--ink-tertiary)] hover:text-[var(--accent)] hover:bg-[var(--surface-subtle)] cursor-pointer"
                    title="Nghe phát âm"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* Notion Database Lesson List */
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-base font-bold text-[var(--ink-primary)] tracking-[-0.015em]">
              Danh sách bài học
            </h2>

            {topic.lessons.length > 0 && (
              <div className="inline-flex items-center p-1 rounded-[8px] bg-[var(--surface-subtle)] border border-[var(--border-subtle)]">
                {(
                  [
                    { id: 'all', label: `Tất cả (${topic.lessons.length})` },
                    { id: 'incomplete', label: 'Chưa xong' },
                    { id: 'done', label: 'Đã thuộc' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setLessonFilter(f.id)}
                    className={`px-3 py-1 rounded-[6px] text-xs font-semibold transition cursor-pointer ${
                      lessonFilter === f.id
                        ? 'bg-[var(--surface-card)] text-[var(--ink-primary)]'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {filteredLessons.length === 0 ? (
            <div className="notion-card p-10 text-center">
              <p className="text-[var(--ink-secondary)] text-sm mb-3">
                {topic.lessons.length === 0
                  ? 'Chủ đề này chưa có bài học nào. Hãy tạo bài học đầu tiên!'
                  : 'Không có bài học nào khớp bộ lọc hiện tại.'}
              </p>
              {topic.lessons.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setLessonFilter('all')}
                  className="px-4 py-2 rounded-[8px] bg-[var(--accent)] text-white text-xs font-semibold cursor-pointer"
                >
                  Xem tất cả bài học
                </button>
              ) : onAddLesson ? (
                <button
                  onClick={onAddLesson}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-[8px] bg-[var(--accent)] text-white text-sm font-semibold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Tạo bài học đầu tiên
                </button>
              ) : null}
            </div>
          ) : (
            <div className="notion-list divide-y divide-[var(--border-subtle)]">
              {filteredLessons.map((lesson) => {
                const total = lesson.vocab.length
                const mastered = lesson.vocab.filter((v) => progress.mastered[v.id]).length
                const lessonPct = total > 0 ? Math.round((mastered / total) * 100) : 0
                const isLastStudied =
                  progress.lastStudied?.topicId === topic.id &&
                  progress.lastStudied?.lessonId === lesson.id
                const isDone = total > 0 && mastered === total

                return (
                  <button
                    key={lesson.id}
                    onClick={() => onSelectLesson(lesson.id)}
                    className="group w-full text-left px-5 sm:px-6 py-4 hover:bg-[var(--surface-subtle)]/50 transition flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <ProgressRing
                        percent={lessonPct}
                        size={32}
                        strokeWidth={3}
                        color={lessonPct === 100 ? 'var(--success)' : 'var(--accent)'}
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-display font-semibold text-[15px] text-[var(--ink-primary)] group-hover:text-[var(--accent)] transition">
                            {lesson.title}
                          </span>
                          {lesson.subtitle && (
                            <span className="text-[13px] text-[var(--ink-secondary)] truncate">
                              {lesson.subtitle}
                            </span>
                          )}
                          {isLastStudied && (
                            <span
                              className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full shrink-0"
                              style={{
                                backgroundColor: 'var(--notion-pill-yellow-bg)',
                                color: 'var(--notion-pill-yellow-fg)',
                              }}
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-current" />
                              Đang học
                            </span>
                          )}
                          {isDone && !isLastStudied && (
                            <span
                              className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full shrink-0"
                              style={{
                                backgroundColor: 'var(--notion-pill-green-bg)',
                                color: 'var(--notion-pill-green-fg)',
                              }}
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-current" />
                              Hoàn thành
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-[var(--ink-tertiary)] mt-0.5 sm:hidden tabular-nums">
                          {mastered}/{total} từ
                          {lesson.grammar.length > 0 ? ` · ${lesson.grammar.length} ngữ pháp` : ''}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="hidden sm:flex items-center gap-3 text-xs text-[var(--ink-tertiary)] tabular-nums">
                        {lesson.grammar.length > 0 && <span>{lesson.grammar.length} ngữ pháp</span>}
                        <span className="font-medium text-[var(--ink-secondary)] min-w-[60px] text-right">
                          {mastered}/{total} từ
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[var(--ink-tertiary)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 transition" />
                    </div>
                  </button>
                )
              })}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
