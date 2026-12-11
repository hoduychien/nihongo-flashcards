import { useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Download,
  Grid3X3,
  Languages,
  Layers,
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

const KANJI_INDEX = ['〇一', '〇二', '〇三', '〇四', '〇五', '〇六', '〇七', '〇八', '〇九', '一〇']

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

  // Resolve last studied lesson for 1-click resume
  const resumeTarget = useMemo(() => {
    const last = progress.lastStudied
    if (!last) return null
    const topic = topics.find((t) => t.id === last.topicId)
    if (!topic) return null
    const lesson = topic.lessons.find((l) => l.id === last.lessonId)
    if (!lesson) return null
    return { topic, lesson }
  }, [progress.lastStudied, topics])

  const kanaTopic = useMemo(
    () => topics.find((t) => t.isKanaStudio) ?? null,
    [topics],
  )
  const courseTopics = useMemo(
    () => topics.filter((t) => !t.isKanaStudio),
    [topics],
  )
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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      {/* Compact Learning-First Japanese Washi Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-[#FFFDF9] bg-seigaiha border border-[#DDD4C3] shadow-[0_6px_26px_rgba(31,28,24,0.04)] mb-8">
        <div className="h-[3px] w-full bg-gradient-to-r from-[#C83E2B] via-[#C83E2B]/70 to-[#1F3A5F]" />

        <div className="relative p-6 sm:p-7">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            {/* Left Heading & Quick Launch Actions */}
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-2.5">
                <span className="jp-hanko text-[10px] font-bold leading-none px-1.5 py-0.5 rounded-[2px]">
                  学
                </span>
                <span className="font-mincho text-xs text-[#8A8275] tracking-wider">
                  日本語の学び舎
                </span>
                <span className="text-[#D1C6B3]">•</span>
                <span className="text-xs font-medium text-[#5B554C]">
                  Từ vựng • Ngữ pháp • Ghép câu • Kanji
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1F1C18] tracking-tight leading-snug mb-2 flex flex-wrap items-baseline gap-x-2.5">
                <span>Nihongo Studio</span>
                <span className="font-mincho text-[#C83E2B] text-xl sm:text-2xl">日本語</span>
              </h1>

              <p className="text-[#5B554C] text-sm leading-relaxed mb-5">
                Chọn nhanh chế độ học hoặc tiếp tục đúng bài bạn đang dở — đầy đủ thẻ Flashcard 3D, phát âm bản xứ và hơn {totalGrammarCount.toLocaleString('vi-VN')} câu ghép ngữ pháp.
              </p>

              {/* Primary Learning Launchers */}
              <div className="flex flex-wrap items-center gap-2.5">
                {resumeTarget ? (
                  <button
                    type="button"
                    onClick={() =>
                      onContinueLesson(resumeTarget.topic.id, resumeTarget.lesson.id)
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C83E2B] hover:bg-[#A83020] text-[#FFFDF9] text-sm font-semibold shadow-xs transition cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>
                      Tiếp tục: {resumeTarget.topic.title} · {resumeTarget.lesson.title}
                    </span>
                  </button>
                ) : defaultTopic ? (
                  <button
                    type="button"
                    onClick={() => onSelectTopic(defaultTopic.id)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C83E2B] hover:bg-[#A83020] text-[#FFFDF9] text-sm font-semibold shadow-xs transition cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Bắt đầu học: {defaultTopic.title}</span>
                  </button>
                ) : null}

                {kanaTopic && (
                  <button
                    type="button"
                    onClick={() => onSelectTopic(kanaTopic.id)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FBF4E4] hover:bg-[#F5E8C8] text-[#8E5D12] border border-[#E9D5A3] text-sm font-semibold transition cursor-pointer"
                  >
                    <Grid3X3 className="w-4 h-4" />
                    <span>Hiragana & Katakana</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onOpenGrammarPractice(null)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFFDF9] hover:bg-[#F7F3EA] text-[#1F1C18] border border-[#DDD4C3] hover:border-[#C83E2B]/50 text-sm font-semibold transition cursor-pointer"
                >
                  <Puzzle className="w-4 h-4 text-[#C83E2B]" />
                  <span>Ghép câu ({totalGrammarCount.toLocaleString('vi-VN')})</span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenKanji(null)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#EDF2F8] hover:bg-[#DCE6F2] text-[#1F3A5F] border border-[#C8D6E8] text-sm font-semibold transition cursor-pointer"
                >
                  <Languages className="w-4 h-4" />
                  <span>Kho Kanji ({totalKanji})</span>
                </button>
              </div>
            </div>

            {/* Right: Stationery Progress Slips + Vertical Calligraphy */}
            <div className="flex items-stretch gap-3.5 shrink-0">
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl bg-[#FFFDF9]/95 border border-[#DDD4C3] border-t-[3px] border-t-[#3F6A4A] px-3.5 py-3 min-w-[122px]">
                  <div className="text-[10px] uppercase tracking-wider text-[#3F6A4A] font-bold mb-1 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Từ vựng
                  </div>
                  <div className="font-display text-xl font-bold text-[#1F1C18] leading-none">
                    {totalMastered}
                    <span className="text-xs font-sans font-medium text-[#8A8275]">
                      /{totalVocab}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#EFE9DC] overflow-hidden mt-2">
                    <div
                      className="h-full rounded-full bg-[#4A7C59]"
                      style={{ width: `${vocabPct}%` }}
                    />
                  </div>
                </div>

                <div className="rounded-xl bg-[#FFFDF9]/95 border border-[#DDD4C3] border-t-[3px] border-t-[#1F3A5F] px-3.5 py-3 min-w-[122px]">
                  <div className="text-[10px] uppercase tracking-wider text-[#1F3A5F] font-bold mb-1 flex items-center gap-1">
                    <span className="font-mincho">漢</span>
                    Kanji
                  </div>
                  <div className="font-display text-xl font-bold text-[#1F1C18] leading-none">
                    {masteredKanji}
                    <span className="text-xs font-sans font-medium text-[#8A8275]">
                      /{totalKanji}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#EFE9DC] overflow-hidden mt-2">
                    <div
                      className="h-full rounded-full bg-[#1F3A5F]"
                      style={{
                        width: `${totalKanji > 0 ? Math.round((masteredKanji / totalKanji) * 100) : 0}%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Vertical Japanese Calligraphy Accent */}
              <div
                aria-hidden="true"
                className="hidden md:flex flex-col items-center justify-between pl-3.5 border-l border-[#E5DEC9] py-0.5 select-none"
              >
                <span className="jp-vertical font-mincho text-[11px] font-medium text-[#8A8275] leading-none">
                  日々の積み重ね
                </span>
                <span className="jp-hanko text-[10px] font-bold leading-none w-5 h-5 flex items-center justify-center rounded-[2px] mt-1.5">
                  和
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Header + Secondary Data Utilities (Import/Export) */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <span className="w-1 h-5 rounded-full bg-[#C83E2B]" />
          <Layers className="w-4 h-4 text-[#1F3A5F]" />
          <h2 className="font-display text-lg sm:text-xl font-bold text-[#1F1C18]">
            Lộ trình theo cấp độ
          </h2>
          <span className="font-mincho text-xs text-[#8A8275] hidden sm:inline">
            JLPT レベル別
          </span>
          <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#EFE9DC] text-[#5B554C] border border-[#E5DEC9]">
            {courseTopics.length} giáo trình
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#FFFDF9] hover:bg-[#F7F3EA] text-[#5B554C] border border-[#DDD4C3] text-xs font-medium transition cursor-pointer"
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
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#FFFDF9] hover:bg-[#F7F3EA] text-[#5B554C] border border-[#DDD4C3] text-xs font-medium transition cursor-pointer"
            title="Xuất file JSON mẫu"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export</span>
          </button>
        </div>
      </div>

      {/* Level Filter Pills (auto-activates when 2+ JLPT levels exist) */}
      {levelGroups.length > 1 && (
        <div className="flex flex-wrap items-center gap-2 mb-5">
          <button
            type="button"
            onClick={() => setSelectedLevel('ALL')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer border ${
              activeFilterLevel === 'ALL'
                ? 'bg-[#1F1C18] text-[#FFFDF9] border-[#1F1C18]'
                : 'bg-[#FFFDF9] hover:bg-[#F7F3EA] text-[#5B554C] border-[#DDD4C3]'
            }`}
          >
            <span>Tất cả cấp độ</span>
            <span className="text-[10px] opacity-80">({courseTopics.length})</span>
          </button>

          {levelGroups.map((group) => {
            const isSelected = activeFilterLevel === group.meta.id
            return (
              <button
                key={group.meta.id}
                type="button"
                onClick={() => setSelectedLevel(group.meta.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer border ${
                  isSelected
                    ? 'bg-[#1F1C18] text-[#FFFDF9] border-[#1F1C18]'
                    : 'bg-[#FFFDF9] hover:bg-[#F7F3EA] text-[#5B554C] border-[#DDD4C3]'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: group.meta.accentColor }}
                />
                <span>{group.meta.title}</span>
                <span className="text-[10px] opacity-80">({group.topics.length})</span>
              </button>
            )
          })}
        </div>
      )}

      {/* JLPT Level Grouped Sections */}
      <div className="space-y-6">
        {visibleLevelGroups.map((group) => {
          const groupMastery = getJlptGroupMastery(group, progress)
          const isCollapsed = Boolean(collapsedLevels[group.meta.id])

          return (
            <section
              key={group.meta.id}
              className="rounded-3xl bg-[#FAF6EE] border border-[#DDD4C3] overflow-hidden shadow-[0_3px_18px_rgba(31,28,24,0.03)]"
            >
              <div
                className="h-[2.5px] w-full"
                style={{ backgroundColor: group.meta.accentColor }}
              />

              {/* Collapsible Level Group Header with Aggregate Progress */}
              <button
                type="button"
                onClick={() => toggleLevelGroup(group.meta.id)}
                aria-expanded={!isCollapsed}
                className="w-full px-4 sm:px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 text-left hover:bg-[#F7F3EA] transition cursor-pointer"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className="w-11 h-11 rounded-2xl text-white font-display font-bold text-base flex items-center justify-center shrink-0 shadow-xs"
                    style={{ backgroundColor: group.meta.accentColor }}
                  >
                    {group.meta.shortLabel}
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#1F1C18] leading-tight">
                        {group.meta.title}
                      </h3>
                      <span className="font-mincho text-xs text-[#8A8275]">
                        {group.meta.jpLabel}
                      </span>
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-[#EFE9DC] text-[#5B554C] border border-[#E5DEC9] hidden sm:inline">
                        {group.meta.subtitle}
                      </span>
                    </div>
                    <div className="text-xs font-medium text-[#5B554C] mt-0.5">
                      {group.topics.length} giáo trình • {group.totalLessons} bài học •{' '}
                      {group.totalVocab.toLocaleString('vi-VN')} từ vựng
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3.5 shrink-0">
                  <div className="min-w-[144px] sm:min-w-[168px]">
                    <div className="flex items-center justify-between gap-2 text-[11px] mb-1">
                      <span className="font-medium text-[#8A8275]">
                        Tổng tiến độ {group.meta.shortLabel}
                      </span>
                      <span className="font-bold text-[#3F6A4A]">
                        {groupMastery.mastered}/{groupMastery.total} ({groupMastery.pct}%)
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#E5DEC9] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#4A7C59] transition-all duration-300"
                        style={{ width: `${groupMastery.pct}%` }}
                      />
                    </div>
                  </div>

                  <span className="w-8 h-8 rounded-xl bg-[#FFFDF9] border border-[#DDD4C3] flex items-center justify-center text-[#5B554C] shrink-0">
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isCollapsed ? '-rotate-90' : ''
                      }`}
                    />
                  </span>
                </div>
              </button>

              {/* Courses Grid inside JLPT Level */}
              {!isCollapsed && (
                <div className="px-4 sm:px-5 pb-5 pt-1 border-t border-[#EAE2D3]">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                    {group.topics.map((topic, idx) => {
                      const vocabIds = topic.lessons.flatMap((l) => l.vocab.map((v) => v.id))
                      const masteredCount = vocabIds.filter((id) => progress.mastered[id]).length
                      const pct =
                        vocabIds.length > 0
                          ? Math.round((masteredCount / vocabIds.length) * 100)
                          : 0
                      const kanjiNo = KANJI_INDEX[idx] ?? String(idx + 1).padStart(2, '0')

                      return (
                        <div
                          key={topic.id}
                          onClick={() => onSelectTopic(topic.id)}
                          className="group relative overflow-hidden rounded-2xl bg-[#FFFDF9] border border-[#DDD4C3] hover:border-[#C83E2B]/60 shadow-[0_2px_12px_rgba(31,28,24,0.03)] hover:shadow-[0_10px_28px_rgba(31,28,24,0.075)] transition-all duration-200 cursor-pointer flex flex-col justify-between"
                        >
                          <div
                            className="h-[3px] w-full opacity-85 group-hover:opacity-100 transition-opacity"
                            style={{ backgroundColor: topic.accentColor || '#1F3A5F' }}
                          />

                          <div className="p-5 flex-1 flex flex-col justify-between">
                            <div>
                              <div className="flex items-start justify-between gap-3 mb-3">
                                <div className="flex items-center gap-3.5 min-w-0">
                                  <div className="w-14 h-14 rounded-full bg-[#F3ECE0]/80 flex items-center justify-center shrink-0">
                                    <StickerImage
                                      sticker={topic.sticker}
                                      alt={topic.title}
                                      size="md"
                                    />
                                  </div>
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
                                      <span
                                        className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded text-white"
                                        style={{ backgroundColor: topic.accentColor || '#1F3A5F' }}
                                      >
                                        {topic.level}
                                      </span>
                                      <span className="text-[11px] font-medium text-[#8A8275]">
                                        {topic.lessons.length} bài • {vocabIds.length} từ
                                      </span>
                                      {topic.isCustom && (
                                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#EDF2F8] text-[#1F3A5F]">
                                          Tự thêm
                                        </span>
                                      )}
                                    </div>
                                    <h4 className="font-display text-lg font-bold text-[#1F1C18] group-hover:text-[#C83E2B] transition-colors truncate">
                                      {topic.title}
                                    </h4>
                                  </div>
                                </div>

                                <div className="flex items-center gap-1 shrink-0">
                                  <span
                                    aria-hidden="true"
                                    className="font-mincho text-sm font-semibold text-[#D1C6B3] group-hover:text-[#C83E2B]/65 transition-colors select-none"
                                  >
                                    {kanjiNo}
                                  </span>
                                  {topic.isCustom && (
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation()
                                        if (confirm(`Xóa chủ đề "${topic.title}"?`)) {
                                          onDeleteCustomTopic(topic.id)
                                        }
                                      }}
                                      className="p-1.5 rounded-lg text-[#8A8275] hover:text-[#C83E2B] hover:bg-[#FDF1EE] transition cursor-pointer"
                                      title="Xóa chủ đề tùy chỉnh"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  )}
                                </div>
                              </div>

                              <p className="text-xs sm:text-[13px] text-[#5B554C] leading-relaxed mb-4 line-clamp-2">
                                {topic.description}
                              </p>
                            </div>

                            <div>
                              {/* Slim Progress Line */}
                              <div className="flex items-center justify-between text-[11px] font-medium text-[#8A8275] mb-1">
                                <span>Tiến độ</span>
                                <span className="text-[#3F6A4A] font-semibold">
                                  {masteredCount}/{vocabIds.length} ({pct}%)
                                </span>
                              </div>
                              <div className="h-1.5 w-full rounded-full bg-[#EFE9DC] overflow-hidden mb-3.5">
                                <div
                                  className="h-full rounded-full bg-[#4A7C59] transition-all duration-300"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>

                              {/* Direct 1-Click Action Strip */}
                              <div className="pt-3 border-t border-[#F1EBE0] flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      onOpenGrammarPractice(topic.id)
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F7F3EA] hover:bg-[#FDF1EE] text-[#5B554C] hover:text-[#C83E2B] border border-[#E5DEC9] hover:border-[#F2C9C0] text-[11px] font-semibold transition cursor-pointer"
                                  >
                                    <Puzzle className="w-3 h-3" />
                                    Ghép câu
                                  </button>

                                  {!topic.hideKanji && (
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation()
                                        onOpenKanji(topic.id)
                                      }}
                                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#EDF2F8] hover:bg-[#DCE6F2] text-[#1F3A5F] border border-[#C8D6E8] text-[11px] font-semibold transition cursor-pointer"
                                    >
                                      <span className="font-mincho text-[10px]">漢</span>
                                      Kanji
                                    </button>
                                  )}
                                </div>

                                <span className="inline-flex items-center text-xs sm:text-sm font-semibold text-[#C83E2B] group-hover:gap-1.5 gap-1 transition-all">
                                  <BookOpen className="w-3.5 h-3.5" />
                                  Mở bài học
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </section>
          )
        })}
      </div>

      {/* Upcoming JLPT Levels Roadmap Strip */}
      {activeFilterLevel === 'ALL' && upcomingLevels.length > 0 && (
        <div className="mt-5 rounded-2xl bg-[#FFFDF9] border border-dashed border-[#D8CEBC] px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-xs font-bold text-[#1F1C18] flex items-center gap-2">
              <span>Lộ trình mở rộng tiếp theo</span>
              <span className="font-mincho text-[11px] font-normal text-[#8A8275]">
                今後のレベル
              </span>
            </div>
            <p className="text-[11px] text-[#8A8275] mt-0.5">
              Khi thêm giáo trình N4, N3, N2 hoặc N1 mới, hệ thống sẽ tự động gom nhóm theo từng cấp độ tương ứng.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            {upcomingLevels.map((lvl) => {
              const meta = JLPT_LEVEL_META[lvl]
              return (
                <span
                  key={lvl}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F7F3EA] border border-[#EAE2D3] text-[11px] font-semibold text-[#5B554C]"
                  title={`${meta.title} — ${meta.subtitle} (Sắp ra mắt)`}
                >
                  <span
                    className="w-2 h-2 rounded-full opacity-75"
                    style={{ backgroundColor: meta.accentColor }}
                  />
                  <span>{meta.title}</span>
                  <span className="font-mincho text-[10px] text-[#8A8275]">{meta.jpLabel}</span>
                </span>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
