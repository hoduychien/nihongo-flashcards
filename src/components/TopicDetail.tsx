import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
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
  onAddLesson?: () => void
}

export function TopicDetail({
  topic,
  progress,
  onBack,
  onSelectLesson,
  onOpenGrammarPractice,
  onAddLesson,
}: TopicDetailProps) {
  const [searchQuery, setSearchQuery] = useState('')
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

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Top Breadcrumb */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-[#64748B] hover:text-[#1E293B] mb-6 transition cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Quay lại Thư viện Chủ đề
      </button>

      {/* Topic Header */}
      <div className="rounded-3xl bg-white border border-[#E7E2D8] p-6 sm:p-8 shadow-[0_6px_24px_rgba(30,41,59,0.04)] mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#FAF8F5] border border-[#EDE8DF] flex items-center justify-center p-3 shrink-0">
              <StickerImage sticker={topic.sticker} alt={topic.title} size="lg" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full text-white"
                  style={{ backgroundColor: topic.accentColor || '#2B3A67' }}
                >
                  {topic.level}
                </span>
                <span className="text-xs font-medium text-[#64748B]">
                  {topic.lessons.length} bài • {totalVocab} từ vựng
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#1E293B]">
                {topic.title}
              </h1>
              <p className="text-sm text-[#475569] mt-1 max-w-2xl">
                {topic.description}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:items-end gap-2 shrink-0 min-w-[200px]">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#065F46]">
              <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
              Đã thuộc {masteredVocab}/{totalVocab} từ ({pct}%)
            </div>
            <div className="w-full sm:w-52 h-2.5 rounded-full bg-[#F1EDE6] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#10B981] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Search Bar + Add Lesson */}
        <div className="mt-6 pt-6 border-t border-[#F1EDE6] flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1 max-w-xl">
            <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm nhanh từ vựng (Kanji, Hiragana, nghĩa tiếng Việt)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] focus:border-[#D94F3D] focus:bg-white focus:outline-none text-sm transition"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {onOpenGrammarPractice && grammarExerciseCount > 0 && (
              <button
                type="button"
                onClick={onOpenGrammarPractice}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#D94F3D] hover:bg-[#C24130] text-white text-sm font-semibold transition cursor-pointer shrink-0 shadow-xs"
              >
                <Puzzle className="w-4 h-4" />
                <span>Bài tập ghép câu ({grammarExerciseCount})</span>
              </button>
            )}

            {onAddLesson && (
              <button
                onClick={onAddLesson}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#2B3A67] hover:bg-[#1E293B] text-white text-sm font-semibold transition cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
                Thêm bài học mới
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Search Results Overlay List */}
      {searchQuery.trim() ? (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-[#1E293B]">
              Kết quả tìm kiếm ({searchResults.length})
            </h2>
            <button
              onClick={() => setSearchQuery('')}
              className="text-xs font-semibold text-[#D94F3D] hover:underline cursor-pointer"
            >
              Xóa tìm kiếm
            </button>
          </div>

          {searchResults.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#E7E2D8] p-10 text-center text-sm text-[#64748B]">
              Không tìm thấy từ vựng nào khớp với "{searchQuery}".
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {searchResults.map((item, idx) => (
                <div
                  key={`${item.lessonId}-${idx}`}
                  onClick={() => onSelectLesson(item.lessonId)}
                  className="rounded-2xl bg-white border border-[#E7E2D8] hover:border-[#D94F3D]/50 p-4 flex items-start gap-4 cursor-pointer transition shadow-xs"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] border border-[#EDE8DF] flex items-center justify-center shrink-0">
                    <StickerImage sticker={item.sticker} alt={item.meaning} size="sm" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span className="font-jp font-bold text-lg text-[#1E293B]">
                          {item.kanji}
                        </span>
                        <span className="font-jp text-xs text-[#64748B]">
                          {item.hiragana}
                        </span>
                      </div>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#FAF3E8] text-[#B45309] shrink-0">
                        {item.lessonTitle}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-[#D94F3D] mt-0.5">
                      {item.meaning}
                    </div>
                    <div className="mt-2 text-xs text-[#475569] bg-[#FAF8F5] rounded-lg p-2">
                      <span className="font-jp text-[#1E293B]">{item.exampleJa}</span>
                      <div className="text-[#64748B] mt-0.5">{item.exampleVi}</div>
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      speakJapanese(item.hiragana || item.kanji)
                    }}
                    className="p-2 rounded-lg text-[#64748B] hover:text-[#D94F3D] hover:bg-[#FAF8F5] cursor-pointer"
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
        /* Lessons Grid */
        <div>
          <h2 className="text-lg font-bold text-[#1E293B] mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#2B3A67]" />
            Danh sách bài học
          </h2>

          {topic.lessons.length === 0 ? (
            <div className="rounded-3xl bg-white border border-dashed border-[#DDD6C9] p-12 text-center">
              <p className="text-[#64748B] text-sm mb-4">
                Chủ đề này chưa có bài học nào. Hãy tạo bài học đầu tiên!
              </p>
              {onAddLesson && (
                <button
                  onClick={onAddLesson}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D94F3D] text-white text-sm font-semibold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Tạo bài học đầu tiên
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {topic.lessons.map((lesson) => {
                const total = lesson.vocab.length
                const mastered = lesson.vocab.filter((v) => progress.mastered[v.id]).length
                const lessonPct = total > 0 ? Math.round((mastered / total) * 100) : 0
                const previewStickers = lesson.vocab.slice(0, 3)

                return (
                  <button
                    key={lesson.id}
                    onClick={() => onSelectLesson(lesson.id)}
                    className="group text-left rounded-2xl bg-white border border-[#E7E2D8] hover:border-[#D94F3D]/60 p-5 shadow-[0_2px_12px_rgba(30,41,59,0.03)] hover:shadow-[0_10px_28px_rgba(30,41,59,0.07)] transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2.5">
                          <span className="w-9 h-9 rounded-xl bg-[#FAF3E8] border border-[#EFE2CE] text-[#B45309] font-bold text-sm flex items-center justify-center group-hover:bg-[#D94F3D] group-hover:text-white group-hover:border-[#D94F3D] transition">
                            {lesson.lessonNumber}
                          </span>
                          <div>
                            <h3 className="font-bold text-[#1E293B] group-hover:text-[#D94F3D] transition">
                              {lesson.title}
                            </h3>
                            <p className="text-xs text-[#64748B] line-clamp-1">
                              {lesson.subtitle || 'Từ vựng & ngữ pháp'}
                            </p>
                          </div>
                        </div>

                        {lessonPct === 100 && total > 0 && (
                          <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0" />
                        )}
                      </div>

                      {/* Preview stickers strip */}
                      {previewStickers.length > 0 && (
                        <div className="flex items-center gap-2 my-3">
                          {previewStickers.map((v) => (
                            <div
                              key={v.id}
                              className="w-9 h-9 rounded-xl bg-[#FAF8F5] border border-[#F0EBE1] flex items-center justify-center p-1.5"
                              title={`${v.kanji} — ${v.meaning}`}
                            >
                              <StickerImage sticker={v.sticker} alt={v.meaning} size="sm" className="w-6 h-6" />
                            </div>
                          ))}
                          {total > 3 && (
                            <span className="text-[11px] font-medium text-[#94A3B8] ml-1">
                              +{total - 3} từ
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-[#F4F1EA]">
                      <div className="flex items-center justify-between text-xs text-[#64748B] mb-1.5">
                        <span className="flex items-center gap-1">
                          <BookOpen className="w-3 h-3 text-[#D94F3D]" />
                          {total} từ
                          {lesson.grammar.length > 0 ? ` • ${lesson.grammar.length} ngữ pháp` : ''}
                        </span>
                        <span className="font-semibold text-[#065F46]">
                          {mastered}/{total}
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-[#F1EDE6] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#10B981] transition-all"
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
