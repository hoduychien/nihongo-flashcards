import { useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-7">
      {/* Top Breadcrumb */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#5B554C] hover:text-[#1F1C18] mb-4 transition cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Quay lại Thư viện Chủ đề
      </button>

      {/* Topic Header */}
      <div className="relative overflow-hidden rounded-3xl bg-[#FFFDF9] bg-seigaiha border border-[#DDD4C3] shadow-[0_6px_24px_rgba(31,28,24,0.04)] mb-6">
        <div
          className="h-[3px] w-full"
          style={{ backgroundColor: topic.accentColor || '#1F3A5F' }}
        />
        <div className="p-5 sm:p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-[#F3ECE0]/80 flex items-center justify-center shrink-0">
                <StickerImage sticker={topic.sticker} alt={topic.title} size="lg" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded text-white"
                    style={{ backgroundColor: topic.accentColor || '#1F3A5F' }}
                  >
                    {topic.level}
                  </span>
                  <span className="text-xs font-medium text-[#8A8275]">
                    {topic.lessons.length} bài • {totalVocab} từ vựng
                    {totalGrammar > 0 ? ` • ${totalGrammar} mẫu ngữ pháp` : ''}
                  </span>
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1F1C18]">
                  {topic.title}
                </h1>
                <p className="text-xs sm:text-sm text-[#5B554C] mt-1 max-w-2xl">
                  {topic.description}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:items-end gap-1.5 shrink-0 min-w-[190px]">
              <div className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#3F6A4A]">
                <CheckCircle2 className="w-4 h-4 text-[#4A7C59]" />
                Đã thuộc {masteredVocab}/{totalVocab} ({pct}%)
              </div>
              <div className="w-full sm:w-48 h-2 rounded-full bg-[#EFE9DC] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#4A7C59] transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Primary Actions + Search Bar */}
          <div className="mt-5 pt-4 border-t border-[#EAE2D3] flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {nextLessonToStudy && (
                <button
                  type="button"
                  onClick={() => onSelectLesson(nextLessonToStudy.id)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#C83E2B] hover:bg-[#A83020] text-[#FFFDF9] text-sm font-semibold transition cursor-pointer shadow-xs"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Học tiếp: {nextLessonToStudy.title}</span>
                </button>
              )}

              {totalGrammar > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveView((v) => (v === 'grammar-summary' ? 'lessons' : 'grammar-summary'))
                    setSearchQuery('')
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold border transition cursor-pointer ${
                    activeView === 'grammar-summary'
                      ? 'bg-[#1F3A5F] text-[#FFFDF9] border-[#1F3A5F] shadow-xs'
                      : 'bg-[#EDF2F8] hover:bg-[#DCE6F2] text-[#1F3A5F] border-[#C8D6E8]'
                  }`}
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Tổng hợp Ngữ pháp ({totalGrammar})</span>
                </button>
              )}

              {onOpenGrammarPractice && grammarExerciseCount > 0 && (
                <button
                  type="button"
                  onClick={onOpenGrammarPractice}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFFDF9] hover:bg-[#FDF1EE] text-[#C83E2B] border border-[#F2C9C0] text-sm font-semibold transition cursor-pointer"
                >
                  <Puzzle className="w-4 h-4" />
                  <span>Ghép câu ({grammarExerciseCount})</span>
                </button>
              )}

              {onOpenKanji && !topic.hideKanji && (
                <button
                  type="button"
                  onClick={onOpenKanji}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#EDF2F8] hover:bg-[#DCE6F2] text-[#1F3A5F] border border-[#C8D6E8] text-sm font-semibold transition cursor-pointer"
                >
                  <Languages className="w-4 h-4" />
                  <span>Học Kanji</span>
                </button>
              )}

              {onAddLesson && (
                <button
                  onClick={onAddLesson}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1F3A5F] hover:bg-[#162B47] text-[#FFFDF9] text-sm font-semibold transition cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Thêm bài
                </button>
              )}
            </div>

            <div className="relative flex-1 lg:max-w-sm">
              <Search className="w-4 h-4 text-[#8A8275] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  activeView === 'grammar-summary'
                    ? 'Tìm mẫu ngữ pháp, trợ từ, nghĩa, ví dụ...'
                    : 'Tìm từ vựng trong chủ đề...'
                }
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] focus:border-[#C83E2B] focus:bg-[#FFFDF9] focus:outline-none text-sm text-[#1F1C18] placeholder:text-[#8A8275] transition"
              />
            </div>
          </div>
        </div>
      </div>

      {/* VIEW: GRAMMAR SUMMARY COMPENDIUM */}
      {activeView === 'grammar-summary' ? (
        <div ref={grammarTopRef} className="@container space-y-5 scroll-mt-20">
          {/* Header & Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-lg font-bold text-[#1F1C18] flex items-center gap-2">
                <span className="w-1 h-5 rounded-full bg-[#1F3A5F]" />
                <GraduationCap className="w-4 h-4 text-[#1F3A5F]" />
                Tổng hợp Ngữ pháp
                <span className="font-mincho text-xs text-[#8A8275] font-normal hidden sm:inline">
                  文法まとめ
                </span>
              </h2>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#EDF2F8] text-[#1F3A5F] border border-[#C8D6E8]">
                {filteredGrammarCount} mẫu câu
                {showExtraTables && filteredTablesCount > 0 ? ` • ${filteredTablesCount} bảng tóm tắt` : ''}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowExtraTables((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                  showExtraTables
                    ? 'bg-[#FBF4E4] border-[#E9D5A3] text-[#8E5D12]'
                    : 'bg-[#FFFDF9] border-[#DDD4C3] text-[#5B554C] hover:bg-[#F7F3EA]'
                }`}
              >
                <Table2 className="w-3.5 h-3.5" />
                Bảng tóm tắt
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveView('lessons')
                  setSearchQuery('')
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#FFFDF9] hover:bg-[#F7F3EA] border border-[#DDD4C3] text-[#3D3831] transition cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Danh sách bài học
              </button>
            </div>
          </div>

          {/* Compact Selector Bar (Mobile / iPad with sidebar open: container < 860px) */}
          <div className="@[860px]:hidden rounded-2xl bg-[#FFFDF9] border border-[#DDD4C3] p-3 flex items-center gap-2 shadow-[0_2px_8px_rgba(31,28,24,0.03)]">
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
                  className="p-2 rounded-xl bg-[#F7F3EA] hover:bg-[#EFE9DC] border border-[#DDD4C3] text-[#3D3831] transition cursor-pointer"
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
                  className="p-2 rounded-xl bg-[#F7F3EA] hover:bg-[#EFE9DC] border border-[#DDD4C3] text-[#3D3831] transition cursor-pointer"
                  title="Phần tiếp theo"
                  aria-label="Phần tiếp theo"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* 2-Column Editorial Handbook Layout on Wide Screens (>= 860px container) */}
          <div className="grid grid-cols-1 @[860px]:grid-cols-[248px_minmax(0,1fr)] gap-5 items-start">
            {/* Left Sticky Table of Contents (Desktop / Wide iPad) */}
            <aside className="hidden @[860px]:block sticky top-20 rounded-2xl bg-[#FFFDF9] border border-[#DDD4C3] shadow-[0_3px_14px_rgba(31,28,24,0.03)] overflow-hidden">
              <div className="px-3.5 py-2.5 bg-[#FAF6EE] border-b border-[#EAE2D3] flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#5B554C]">
                  <List className="w-3.5 h-3.5 text-[#1F3A5F]" />
                  Mục lục ({grammarUnits.length})
                </span>
                {selectedGrammarLessonId !== 'all' && (
                  <button
                    type="button"
                    onClick={() => handleSelectGrammarUnit('all')}
                    className="text-[11px] font-semibold text-[#C83E2B] hover:underline cursor-pointer"
                  >
                    Xem hết
                  </button>
                )}
              </div>

              <nav className="p-2 space-y-0.5 max-h-[calc(100vh-11rem)] overflow-y-auto washi-scroll">
                <button
                  type="button"
                  onClick={() => handleSelectGrammarUnit('all')}
                  className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-left text-xs font-semibold transition cursor-pointer ${
                    selectedGrammarLessonId === 'all'
                      ? 'bg-[#1F3A5F] text-white'
                      : 'text-[#3D3831] hover:bg-[#F7F3EA]'
                  }`}
                >
                  <span>Tất cả ({grammarUnits.length} {hasStandaloneGrammar ? 'phần' : 'bài'})</span>
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                      selectedGrammarLessonId === 'all'
                        ? 'bg-white/20 text-white'
                        : 'bg-[#EFE9DC] text-[#5B554C]'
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
                      className={`w-full flex items-start gap-2 px-2.5 py-2 rounded-xl text-left transition cursor-pointer ${
                        active
                          ? 'bg-[#EDF2F8] text-[#1F3A5F] ring-1 ring-[#C8D6E8]'
                          : 'text-[#3D3831] hover:bg-[#F7F3EA]'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-md font-display font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5 ${
                          active
                            ? 'bg-[#1F3A5F] text-white'
                            : 'bg-[#F3ECE0] text-[#5B554C]'
                        }`}
                      >
                        {String(unit.order).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-xs font-bold truncate">{unit.title}</span>
                          <span className="text-[10px] font-semibold text-[#8A8275] shrink-0">
                            {unit.grammar.length}
                          </span>
                        </div>
                        {unit.subtitle && (
                          <p className="text-[11px] text-[#8A8275] line-clamp-1 mt-0.5 leading-snug">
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
                <div className="rounded-2xl bg-[#FFFDF9] border border-[#DDD4C3] p-10 text-center text-sm text-[#5B554C]">
                  Không tìm thấy mẫu ngữ pháp nào khớp với "{searchQuery}".
                </div>
              ) : (
                <div className="space-y-7">
                  {filteredGrammarUnits.map(({ unit, grammar, extras }) => (
                    <section key={unit.id} className="space-y-3.5">
                      {/* Section Group Header */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#DDD4C3]">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-8 h-8 rounded-lg bg-[#1F3A5F] text-white font-display font-bold text-xs flex items-center justify-center shrink-0">
                            {String(unit.order).padStart(2, '0')}
                          </span>
                          <div className="min-w-0">
                            <h3 className="font-display font-bold text-base text-[#1F1C18] leading-snug">
                              {unit.title}
                            </h3>
                            {unit.subtitle && (
                              <p className="text-xs text-[#5B554C] truncate">{unit.subtitle}</p>
                            )}
                          </div>
                        </div>

                        {unit.lessonId && (
                          <button
                            type="button"
                            onClick={() => onSelectLesson(unit.lessonId!)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#F7F3EA] hover:bg-[#EFE9DC] border border-[#DDD4C3] text-xs font-semibold text-[#1F3A5F] transition cursor-pointer shrink-0"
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
                      className="rounded-3xl bg-[#FFFDF9] border border-[#DDD4C3] p-5 sm:p-6 shadow-[0_3px_14px_rgba(31,28,24,0.03)]"
                    >
                      <div className="flex flex-wrap items-start gap-3 mb-3">
                        <span className="w-7 h-7 rounded-lg bg-[#EDF2F8] text-[#1F3A5F] border border-[#C8D6E8] font-bold text-xs flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-jp text-base sm:text-lg font-bold text-[#1F3A5F] leading-snug">
                            {g.pattern}
                          </h4>
                          <div className="text-sm font-semibold text-[#C83E2B] mt-0.5">
                            {g.meaning}
                          </div>
                        </div>
                      </div>

                      {g.explanation && (
                        <p className="text-sm text-[#3D3831] leading-relaxed mb-3 pl-0 sm:pl-10">
                          {g.explanation}
                        </p>
                      )}

                      {g.note && (
                        <div className="sm:ml-10 mb-3.5 rounded-xl bg-[#FCF7EB] border border-[#E9D5A3] px-3.5 py-2.5 flex items-start gap-2 text-xs sm:text-sm text-[#7A4F0F]">
                          <AlertCircle className="w-4 h-4 text-[#B87A1E] shrink-0 mt-0.5" />
                          <div>
                            <strong>Lưu ý:</strong> {g.note}
                          </div>
                        </div>
                      )}

                      {g.examples && g.examples.length > 0 && (
                        <div className="sm:ml-10 space-y-2">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-[#5B554C]">
                            Ví dụ minh họa
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                            {g.examples.map((ex, eIdx) => (
                              <div
                                key={eIdx}
                                className="rounded-2xl bg-[#F7F3EA] border border-[#EAE2D3] p-3 flex items-start justify-between gap-2.5"
                              >
                                <div className="min-w-0">
                                  <p className="font-jp text-sm font-semibold text-[#1F1C18]">
                                    {ex.japanese}
                                  </p>
                                  <p className="font-jp text-xs text-[#5B554C] mt-0.5">
                                    {ex.reading}
                                  </p>
                                  {showRomaji && ex.reading && (
                                    <p className="text-[11px] italic text-[#8A8275] mt-0.5">
                                      {kanaToRomaji(ex.reading)}
                                    </p>
                                  )}
                                  <p className="text-xs text-[#3D3831] mt-1.5 pt-1.5 border-t border-[#E5DEC9]">
                                    {ex.vietnamese}
                                  </p>
                                </div>
                                <button
                                  type="button"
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
                    </article>
                  ))}

                  {/* Extra Summary / Conjugation Tables */}
                  {showExtraTables &&
                    extras.map((extra, tIdx) => (
                      <div
                        key={`${unit.id}-t-${tIdx}`}
                        className="rounded-3xl bg-[#FFFDF9] border border-[#DDD4C3] overflow-hidden shadow-xs"
                      >
                        <div className="px-5 py-3.5 bg-[#FBF4E4] border-b border-[#E9D5A3]">
                          <h4 className="font-bold text-[#7A4F0F] text-sm">{extra.title}</h4>
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="border-b border-[#EAE2D3] text-[11px] uppercase tracking-wider text-[#5B554C] bg-[#FAF6EE]">
                                <th className="py-2.5 px-5 font-semibold w-1/3">
                                  {extra.headers[0]}
                                </th>
                                <th className="py-2.5 px-5 font-semibold w-2/3">
                                  {extra.headers[1]}
                                </th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#EFE9DC] text-xs sm:text-sm">
                              {extra.rows.map(([col1, col2], rIdx) => (
                                <tr key={rIdx} className="hover:bg-[#F7F3EA]/70">
                                  <td className="py-3 px-5 font-semibold text-[#1F1C18] font-jp">
                                    {col1}
                                  </td>
                                  <td className="py-3 px-5 font-jp text-[#1F3A5F] font-medium">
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

              {/* Bottom Prev / Next bar when viewing a single filtered section */}
              {selectedGrammarLessonId !== 'all' && grammarUnits.length > 1 && (
                <div className="mt-6 pt-4 border-t border-[#DDD4C3] flex items-center justify-between gap-2">
                  {(() => {
                    const idx = grammarUnits.findIndex((u) => u.id === selectedGrammarLessonId)
                    const prev = grammarUnits[(idx - 1 + grammarUnits.length) % grammarUnits.length]
                    const next = grammarUnits[(idx + 1) % grammarUnits.length]
                    return (
                      <>
                        <button
                          type="button"
                          onClick={() => prev && handleSelectGrammarUnit(prev.id)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFFDF9] hover:bg-[#F7F3EA] border border-[#DDD4C3] text-xs font-semibold text-[#3D3831] transition cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                          {prev?.title}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSelectGrammarUnit('all')}
                          className="text-xs font-semibold text-[#5B554C] hover:text-[#1F3A5F] transition cursor-pointer"
                        >
                          Xem tất cả
                        </button>
                        <button
                          type="button"
                          onClick={() => next && handleSelectGrammarUnit(next.id)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1F3A5F] hover:bg-[#162B47] text-xs font-semibold text-white transition cursor-pointer"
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
            <h2 className="font-display text-base font-bold text-[#1F1C18]">
              Kết quả tìm kiếm ({searchResults.length})
            </h2>
            <button
              onClick={() => setSearchQuery('')}
              className="text-xs font-semibold text-[#C83E2B] hover:underline cursor-pointer"
            >
              Xóa tìm kiếm
            </button>
          </div>

          {searchResults.length === 0 ? (
            <div className="rounded-2xl bg-[#FFFDF9] border border-[#DDD4C3] p-10 text-center text-sm text-[#5B554C]">
              Không tìm thấy từ vựng nào khớp với "{searchQuery}".
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {searchResults.map((item, idx) => (
                <div
                  key={`${item.lessonId}-${idx}`}
                  onClick={() => onSelectLesson(item.lessonId)}
                  className="group rounded-2xl bg-[#FFFDF9] border border-[#DDD4C3] hover:border-[#C83E2B]/50 p-4 flex items-start gap-3.5 cursor-pointer transition shadow-2xs"
                >
                  <div className="w-12 h-12 rounded-full bg-[#F3ECE0]/75 flex items-center justify-center shrink-0">
                    <StickerImage sticker={item.sticker} alt={item.meaning} size="sm" className="w-10 h-10" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span className="font-mincho font-bold text-lg text-[#1F1C18]">
                          {item.kanji}
                        </span>
                        <span className="font-jp text-xs text-[#5B554C]">
                          {item.hiragana}
                        </span>
                      </div>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#FBF4E4] text-[#8E5D12] border border-[#E9D5A3] shrink-0">
                        {item.lessonTitle}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-[#C83E2B] mt-0.5">
                      {item.meaning}
                    </div>
                    <div className="mt-2 text-xs text-[#5B554C] bg-[#F7F3EA] rounded-lg p-2">
                      <span className="font-jp text-[#1F1C18]">{item.exampleJa}</span>
                      <div className="text-[#5B554C] mt-0.5">{item.exampleVi}</div>
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      speakJapanese(item.hiragana || item.kanji)
                    }}
                    className="p-2 rounded-lg text-[#5B554C] hover:text-[#C83E2B] hover:bg-[#F7F3EA] cursor-pointer"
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
        /* Lessons Grid with Quick Status Filter */
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="font-display text-lg font-bold text-[#1F1C18] flex items-center gap-2">
              <span className="w-1 h-5 rounded-full bg-[#C83E2B]" />
              <BookOpen className="w-4 h-4 text-[#1F3A5F]" />
              Danh sách bài học
              <span className="font-mincho text-xs text-[#8A8275] font-normal hidden sm:inline">
                レッスン一覧
              </span>
            </h2>

            {topic.lessons.length > 0 && (
              <div className="flex items-center gap-1 bg-[#FFFDF9] p-1 rounded-xl border border-[#DDD4C3]">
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
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      lessonFilter === f.id
                        ? 'bg-[#1F3A5F] text-[#FFFDF9]'
                        : 'text-[#5B554C] hover:text-[#1F1C18]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {filteredLessons.length === 0 ? (
            <div className="rounded-2xl bg-[#FFFDF9] border border-dashed border-[#D1C6B3] p-10 text-center">
              <p className="text-[#5B554C] text-sm mb-3">
                {topic.lessons.length === 0
                  ? 'Chủ đề này chưa có bài học nào. Hãy tạo bài học đầu tiên!'
                  : 'Không có bài học nào khớp bộ lọc hiện tại.'}
              </p>
              {topic.lessons.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setLessonFilter('all')}
                  className="px-4 py-2 rounded-xl bg-[#1F3A5F] text-white text-xs font-semibold cursor-pointer"
                >
                  Xem tất cả bài học
                </button>
              ) : onAddLesson ? (
                <button
                  onClick={onAddLesson}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#C83E2B] text-white text-sm font-semibold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Tạo bài học đầu tiên
                </button>
              ) : null}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredLessons.map((lesson) => {
                const total = lesson.vocab.length
                const mastered = lesson.vocab.filter((v) => progress.mastered[v.id]).length
                const lessonPct = total > 0 ? Math.round((mastered / total) * 100) : 0
                const isLastStudied =
                  progress.lastStudied?.topicId === topic.id &&
                  progress.lastStudied?.lessonId === lesson.id

                return (
                  <button
                    key={lesson.id}
                    onClick={() => onSelectLesson(lesson.id)}
                    className={`group text-left rounded-2xl bg-[#FFFDF9] border p-4 shadow-[0_2px_10px_rgba(31,28,24,0.025)] hover:shadow-[0_8px_24px_rgba(31,28,24,0.065)] transition-all cursor-pointer flex flex-col justify-between ${
                      isLastStudied
                        ? 'border-[#C83E2B]/70 ring-1 ring-[#C83E2B]/15'
                        : 'border-[#DDD4C3] hover:border-[#C83E2B]/55'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2.5 mb-3">
                      <div className="flex items-start gap-3 min-w-0">
                        <span
                          className={`w-9 h-9 rounded-lg font-display font-bold text-sm flex items-center justify-center shrink-0 border transition ${
                            lessonPct === 100 && total > 0
                              ? 'bg-[#EEF5F0] border-[#BDD6C4] text-[#3F6A4A]'
                              : 'bg-[#F7F3EA] border-[#E5DEC9] text-[#1F3A5F] group-hover:bg-[#C83E2B] group-hover:text-white group-hover:border-[#C83E2B]'
                          }`}
                        >
                          {String(lesson.lessonNumber).padStart(2, '0')}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <h3 className="font-display font-bold text-[15px] text-[#1F1C18] group-hover:text-[#C83E2B] transition truncate">
                              {lesson.title}
                            </h3>
                            {isLastStudied && (
                              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#FDF1EE] text-[#C83E2B] border border-[#F2C9C0] shrink-0">
                                Đang học
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[#5B554C] line-clamp-2 mt-0.5 leading-snug">
                            {lesson.subtitle || 'Từ vựng & ngữ pháp'}
                          </p>
                        </div>
                      </div>

                      {lessonPct === 100 && total > 0 && (
                        <CheckCircle2 className="w-4 h-4 text-[#4A7C59] shrink-0 mt-0.5" />
                      )}
                    </div>

                    <div className="pt-2.5 border-t border-[#F1EBE0]">
                      <div className="flex items-center justify-between text-[11px] text-[#8A8275] mb-1.5">
                        <span>
                          {total} từ
                          {lesson.grammar.length > 0 ? ` • ${lesson.grammar.length} ngữ pháp` : ''}
                        </span>
                        <span className="font-semibold text-[#3F6A4A]">
                          {mastered}/{total} ({lessonPct}%)
                        </span>
                      </div>
                      <div className="h-1 w-full rounded-full bg-[#EFE9DC] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#4A7C59] transition-all"
                          style={{ width: `${lessonPct}%` }}
                        />
                      </div>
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
