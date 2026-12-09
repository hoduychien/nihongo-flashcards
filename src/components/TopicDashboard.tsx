import { useRef } from 'react'
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Download,
  FolderPlus,
  Layers,
  Trash2,
  Upload,
} from 'lucide-react'
import type { LearningProgress, Topic } from '../types/vocab'
import { StickerImage } from './StickerImage'

interface TopicDashboardProps {
  topics: Topic[]
  progress: LearningProgress
  onSelectTopic: (topicId: string) => void
  onOpenAddTopic: () => void
  onDeleteCustomTopic: (topicId: string) => void
  onImportTopics: (imported: Topic[]) => void
  onExportTopics: () => void
}

const KANJI_INDEX = ['〇一', '〇二', '〇三', '〇四', '〇五', '〇六', '〇七', '〇八', '〇九', '一〇']

export function TopicDashboard({
  topics,
  progress,
  onSelectTopic,
  onOpenAddTopic,
  onDeleteCustomTopic,
  onImportTopics,
  onExportTopics,
}: TopicDashboardProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const totalVocab = topics.reduce(
    (sum, t) => sum + t.lessons.reduce((s, l) => s + l.vocab.length, 0),
    0,
  )
  const totalMastered = Object.values(progress.mastered).filter(Boolean).length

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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7 sm:py-9">
      {/* Japanese Washi & Seigaiha Editorial Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-[#FFFDF9] bg-seigaiha border border-[#DDD4C3] shadow-[0_6px_28px_rgba(31,28,24,0.045)] mb-9">
        {/* Top traditional vermilion-indigo trim */}
        <div className="h-[3px] w-full bg-gradient-to-r from-[#C83E2B] via-[#C83E2B]/70 to-[#1F3A5F]" />

        <div className="relative p-6 sm:p-8 lg:p-9">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            {/* Left Copy */}
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBF4E4] border border-[#E9D5A3] text-[#8E5D12] text-xs font-semibold mb-4">
                <BookOpen className="w-3.5 h-3.5" />
                Từ vựng • Ngữ pháp • Ghép câu • Kaiwa • Kanji
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1F1C18] tracking-tight leading-tight mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span>Nihongo Studio</span>
                <span className="font-mincho text-[#C83E2B] font-bold text-2xl sm:text-3xl">
                  日本語
                </span>
              </h1>

              <p className="text-[#5B554C] text-sm sm:text-[15px] leading-relaxed">
                Không gian học tiếng Nhật tinh gọn mang phong cách Nhật Bản: thẻ Flashcard 3D dạng giấy Washi, ví dụ ngữ pháp theo bài, luyện ghép câu phản xạ, phát âm bản xứ và tra cứu Kanji trực quan.
              </p>
            </div>

            {/* Right: Japanese Stationery Stats + Vertical Calligraphy Stamp */}
            <div className="flex items-stretch gap-3.5 shrink-0">
              <div className="flex sm:flex-row gap-3">
                <div className="rounded-2xl bg-[#FFFDF9]/95 border border-[#DDD4C3] border-t-[3px] border-t-[#1F3A5F] px-4 py-3.5 min-w-[120px] shadow-2xs">
                  <div className="text-[11px] uppercase tracking-wider text-[#8A8275] font-semibold mb-1">
                    Tổng từ vựng
                  </div>
                  <div className="font-mincho text-2xl sm:text-3xl font-bold text-[#1F1C18]">
                    {totalVocab}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#FFFDF9]/95 border border-[#BDD6C4] border-t-[3px] border-t-[#3F6A4A] px-4 py-3.5 min-w-[120px] shadow-2xs">
                  <div className="text-[11px] uppercase tracking-wider text-[#3F6A4A] font-semibold mb-1 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Đã thuộc
                  </div>
                  <div className="font-mincho text-2xl sm:text-3xl font-bold text-[#2F5238]">
                    {totalMastered}
                  </div>
                </div>
              </div>

              {/* Authentic Vertical Japanese Accent (Tategaki + Hanko Seal) */}
              <div
                aria-hidden="true"
                className="hidden sm:flex flex-col items-center justify-between pl-3.5 ml-0.5 border-l border-[#E5DEC9] py-0.5 select-none"
              >
                <span className="jp-vertical font-mincho text-[11px] font-medium text-[#8A8275] leading-none">
                  日々の積み重ね
                </span>
                <span className="jp-hanko text-[11px] font-bold leading-none w-5 h-5 flex items-center justify-center rounded-[2px] mt-2">
                  学
                </span>
              </div>
            </div>
          </div>

          {/* Action Bar */}
          <div className="mt-6 pt-5 border-t border-[#EAE2D3] flex flex-wrap items-center gap-2.5">
            <button
              onClick={onOpenAddTopic}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#C83E2B] hover:bg-[#A83020] text-[#FFFDF9] text-sm font-semibold shadow-xs transition cursor-pointer"
            >
              <FolderPlus className="w-4 h-4" />
              Thêm chủ đề mới
            </button>

            <button
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FFFDF9] hover:bg-[#F7F3EA] text-[#3D3831] border border-[#DDD4C3] text-sm font-medium transition cursor-pointer"
            >
              <Upload className="w-4 h-4 text-[#5B554C]" />
              Import JSON
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              className="hidden"
              onChange={handleFileChange}
            />

            <button
              onClick={onExportTopics}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FFFDF9] hover:bg-[#F7F3EA] text-[#3D3831] border border-[#DDD4C3] text-sm font-medium transition cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#5B554C]" />
              Export JSON mẫu
            </button>
          </div>
        </div>
      </section>

      {/* Section Title with Japanese Subtitle */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <span className="w-1 h-6 rounded-full bg-[#C83E2B]" />
          <Layers className="w-4.5 h-4.5 text-[#1F3A5F]" />
          <h2 className="font-display text-xl font-bold text-[#1F1C18]">
            Thư viện Chủ đề
          </h2>
          <span className="font-mincho text-xs text-[#8A8275] hidden sm:inline">
            学習テーマ
          </span>
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#EFE9DC] text-[#5B554C] border border-[#E5DEC9]">
            {topics.length} chủ đề
          </span>
        </div>
      </div>

      {/* Topics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {topics.map((topic, idx) => {
          const vocabIds = topic.lessons.flatMap((l) => l.vocab.map((v) => v.id))
          const masteredCount = vocabIds.filter((id) => progress.mastered[id]).length
          const pct =
            vocabIds.length > 0 ? Math.round((masteredCount / vocabIds.length) * 100) : 0
          const kanjiNo = KANJI_INDEX[idx] ?? String(idx + 1).padStart(2, '0')

          return (
            <div
              key={topic.id}
              onClick={() => onSelectTopic(topic.id)}
              className="group relative overflow-hidden rounded-3xl bg-[#FFFDF9] border border-[#DDD4C3] hover:border-[#C83E2B]/60 shadow-[0_3px_14px_rgba(31,28,24,0.03)] hover:shadow-[0_12px_30px_rgba(31,28,24,0.08)] transition-all duration-200 cursor-pointer flex flex-col justify-between"
            >
              {/* Subtle top pigment bar */}
              <div
                className="h-[3px] w-full opacity-80 group-hover:opacity-100 transition-opacity"
                style={{ backgroundColor: topic.accentColor || '#1F3A5F' }}
              />

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-3.5">
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-15 h-15 rounded-2xl bg-[#F7F3EA] border border-[#E5DEC9] flex items-center justify-center p-2.5 shrink-0 group-hover:scale-105 transition-transform">
                        <StickerImage sticker={topic.sticker} alt={topic.title} size="md" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded text-white"
                            style={{ backgroundColor: topic.accentColor || '#1F3A5F' }}
                          >
                            {topic.level}
                          </span>
                          {topic.isCustom && (
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#EDF2F8] text-[#1F3A5F] border border-[#C8D6E8]">
                              Tự thêm
                            </span>
                          )}
                        </div>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-[#1F1C18] group-hover:text-[#C83E2B] transition-colors truncate">
                          {topic.title}
                        </h3>
                        <p className="text-xs text-[#8A8275] line-clamp-1">{topic.subtitle}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <span
                        aria-hidden="true"
                        className="font-mincho text-sm font-semibold text-[#D1C6B3] group-hover:text-[#C83E2B]/60 transition-colors select-none"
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

                  <p className="text-sm text-[#5B554C] leading-relaxed mb-5 line-clamp-2">
                    {topic.description}
                  </p>
                </div>

                <div>
                  {/* Progress Bar */}
                  <div className="flex items-center justify-between text-xs font-medium text-[#5B554C] mb-1.5">
                    <span className="flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-[#8A8275]" />
                      {topic.lessons.length} bài học • {vocabIds.length} từ vựng
                    </span>
                    <span className="text-[#3F6A4A] font-semibold">
                      {masteredCount}/{vocabIds.length} ({pct}%)
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#EFE9DC] overflow-hidden mb-4">
                    <div
                      className="h-full rounded-full bg-[#4A7C59] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <div className="pt-3 border-t border-[#F1EBE0] flex items-center justify-between text-sm font-semibold">
                    <span className="font-mincho text-[11px] text-[#8A8275]">
                      {topic.isKanaStudio ? '五十音図' : '一覧を開く'}
                    </span>
                    <span className="inline-flex items-center text-[#C83E2B] group-hover:gap-2 gap-1 transition-all">
                      {topic.isKanaStudio ? 'Mở bảng chữ cái' : 'Mở danh sách bài học'}
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )
        })}

        {/* Add New Topic Card */}
        <button
          onClick={onOpenAddTopic}
          className="rounded-3xl border border-dashed border-[#CBBFA9] hover:border-[#C83E2B] bg-[#FFFDF9]/55 hover:bg-[#FFFDF9] p-8 flex flex-col items-center justify-center text-center gap-3 transition-all cursor-pointer min-h-[220px] group"
        >
          <div className="w-13 h-13 rounded-2xl bg-[#F7F3EA] border border-[#DDD4C3] group-hover:border-[#C83E2B]/50 flex items-center justify-center text-[#5B554C] group-hover:text-[#C83E2B] transition">
            <FolderPlus className="w-6 h-6" />
          </div>
          <div>
            <div className="font-display font-bold text-[#1F1C18] group-hover:text-[#C83E2B] transition">
              Tạo chủ đề mới
            </div>
            <p className="text-xs text-[#8A8275] mt-1 max-w-xs">
              Thêm chủ đề JLPT N4, Kanji, Giao tiếp, hoặc chuyên ngành IT của riêng bạn.
            </p>
          </div>
        </button>
      </div>
    </div>
  )
}
