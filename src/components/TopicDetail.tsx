import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Languages,
  Play,
  Plus,
  Puzzle,
  Search,
  Volume2,
} from 'lucide-react'
import type { LearningProgress, Topic } from '../types/vocab'
import { StickerImage } from './StickerImage'
import { speakJapanese } from '../utils/speech'
import { CURATED_GRAMMAR_EXERCISES } from '../data/grammarExercises'
import { buildGrammarExercisePool } from '../utils/sentenceBuilder'

interface TopicDetailProps {
  topic: Topic
  progress: LearningProgress
  onBack: () => void
  onSelectLesson: (lessonId: string) => void
  onOpenGrammarPractice?: () => void
  onOpenKanji?: () => void
  onAddLesson?: () => void
}

type LessonFilter = 'all' | 'incomplete' | 'done'

export function TopicDetail({
  topic,
  progress,
  onBack,
  onSelectLesson,
  onOpenGrammarPractice,
  onOpenKanji,
  onAddLesson,
}: TopicDetailProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [lessonFilter, setLessonFilter] = useState<LessonFilter>('all')

  const grammarExerciseCount = useMemo(
    () => buildGrammarExercisePool([topic], CURATED_GRAMMAR_EXERCISES, topic.id).length,
    [topic],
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
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#F7F3EA] border border-[#E5DEC9] flex items-center justify-center p-2.5 shrink-0">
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
                placeholder="Tìm từ vựng trong chủ đề..."
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] focus:border-[#C83E2B] focus:bg-[#FFFDF9] focus:outline-none text-sm text-[#1F1C18] placeholder:text-[#8A8275] transition"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Search Results Overlay List */}
      {searchQuery.trim() ? (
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
                  className="rounded-2xl bg-[#FFFDF9] border border-[#DDD4C3] hover:border-[#C83E2B]/50 p-4 flex items-start gap-3.5 cursor-pointer transition shadow-2xs"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#F7F3EA] border border-[#E5DEC9] flex items-center justify-center shrink-0">
                    <StickerImage sticker={item.sticker} alt={item.meaning} size="sm" />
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
