import { useRef } from 'react'
import {
  BookOpen,
  Download,
  FolderPlus,
  Sparkles,
  Trash2,
  Upload,
  ArrowRight,
  CheckCircle2,
  Layers,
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
          (item) => item && typeof item.id === 'string' && typeof item.title === 'string' && Array.isArray(item.lessons),
        )
        if (valid.length === 0) {
          alert('File JSON không đúng định dạng Topic. Vui lòng xuất thử 1 file mẫu để xem cấu trúc.')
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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-white border border-[#E7E2D8] p-6 sm:p-9 shadow-[0_8px_30px_rgba(30,41,59,0.04)] mb-10">
        <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-[#D94F3D]/8 blur-2xl pointer-events-none" />
        <div className="absolute right-24 -bottom-16 w-48 h-48 rounded-full bg-[#2B3A67]/6 blur-2xl pointer-events-none" />

        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF3E8] border border-[#EFE2CE] text-[#B45309] text-xs font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Học từ vựng theo chủ đề • Gắn liền ngữ pháp • Sticker sinh động
            </div>
            <h1 className="text-2xl sm:text-4xl font-bold text-[#1E293B] tracking-tight leading-tight mb-3">
              Nihongo Studio{' '}
              <span className="font-jp text-[#D94F3D] font-bold">日本語</span>
            </h1>
            <p className="text-[#475569] text-sm sm:text-base leading-relaxed">
              Mỗi chủ đề được chia thành từng bài học riêng biệt với thẻ Flashcard 3D, ví dụ câu áp dụng đúng ngữ pháp từng bài, phát âm tiếng Nhật chuẩn và hình ảnh sticker trực quan. Bạn có thể tự do mở rộng thêm chủ đề mới bất cứ lúc nào.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="flex sm:flex-row gap-3 shrink-0">
            <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E2D8] px-4 py-3.5 min-w-[116px]">
              <div className="text-xs text-[#64748B] font-medium mb-1">Tổng từ vựng</div>
              <div className="text-2xl font-bold text-[#1E293B]">{totalVocab}</div>
            </div>
            <div className="rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] px-4 py-3.5 min-w-[116px]">
              <div className="text-xs text-[#047857] font-medium mb-1 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Đã thuộc
              </div>
              <div className="text-2xl font-bold text-[#065F46]">{totalMastered}</div>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="relative mt-6 pt-6 border-t border-[#F1EDE6] flex flex-wrap items-center gap-3">
          <button
            onClick={onOpenAddTopic}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D94F3D] hover:bg-[#C24130] text-white text-sm font-semibold shadow-sm transition cursor-pointer"
          >
            <FolderPlus className="w-4 h-4" />
            Thêm chủ đề mới
          </button>

          <button
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#FAF8F5] text-[#334155] border border-[#E2DCD0] text-sm font-medium transition cursor-pointer"
          >
            <Upload className="w-4 h-4" />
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
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#FAF8F5] text-[#334155] border border-[#E2DCD0] text-sm font-medium transition cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Export JSON mẫu
          </button>
        </div>
      </section>

      {/* Topics Grid */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <Layers className="w-5 h-5 text-[#2B3A67]" />
          <h2 className="text-xl font-bold text-[#1E293B]">Thư viện Chủ đề</h2>
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#EFECE6] text-[#475569]">
            {topics.length} chủ đề
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {topics.map((topic) => {
          const vocabIds = topic.lessons.flatMap((l) => l.vocab.map((v) => v.id))
          const masteredCount = vocabIds.filter((id) => progress.mastered[id]).length
          const pct = vocabIds.length > 0 ? Math.round((masteredCount / vocabIds.length) * 100) : 0

          return (
            <div
              key={topic.id}
              onClick={() => onSelectTopic(topic.id)}
              className="group relative rounded-3xl bg-white border border-[#E7E2D8] hover:border-[#D94F3D]/50 p-6 shadow-[0_4px_20px_rgba(30,41,59,0.03)] hover:shadow-[0_12px_32px_rgba(30,41,59,0.08)] transition-all duration-200 cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-[#FAF8F5] border border-[#EDE8DF] flex items-center justify-center p-2.5 group-hover:scale-105 transition-transform">
                      <StickerImage sticker={topic.sticker} alt={topic.title} size="md" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full text-white"
                          style={{ backgroundColor: topic.accentColor || '#2B3A67' }}
                        >
                          {topic.level}
                        </span>
                        {topic.isCustom && (
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#EEF2FF] text-[#4338CA]">
                            Tự thêm
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#1E293B] group-hover:text-[#D94F3D] transition-colors">
                        {topic.title}
                      </h3>
                      <p className="text-xs text-[#64748B]">{topic.subtitle}</p>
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
                      className="p-2 rounded-xl text-[#94A3B8] hover:text-[#DC2626] hover:bg-[#FEF2F2] transition cursor-pointer"
                      title="Xóa chủ đề tùy chỉnh"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <p className="text-sm text-[#475569] leading-relaxed mb-5 line-clamp-2">
                  {topic.description}
                </p>
              </div>

              <div>
                {/* Progress Bar */}
                <div className="flex items-center justify-between text-xs font-medium text-[#64748B] mb-1.5">
                  <span className="flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    {topic.lessons.length} bài học • {vocabIds.length} từ vựng
                  </span>
                  <span className="text-[#065F46] font-semibold">
                    {masteredCount}/{vocabIds.length} ({pct}%)
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-[#F1EDE6] overflow-hidden mb-4">
                  <div
                    className="h-full rounded-full bg-[#10B981] transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="flex items-center justify-end text-sm font-semibold text-[#D94F3D] group-hover:gap-2 gap-1 transition-all">
                  Mở danh sách bài học
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          )
        })}

        {/* Add New Topic Card */}
        <button
          onClick={onOpenAddTopic}
          className="rounded-3xl border-2 border-dashed border-[#DDD6C9] hover:border-[#D94F3D] bg-[#FAF8F5]/60 hover:bg-white p-8 flex flex-col items-center justify-center text-center gap-3 transition-all cursor-pointer min-h-[220px] group"
        >
          <div className="w-14 h-14 rounded-2xl bg-white border border-[#E7E2D8] group-hover:border-[#D94F3D]/40 flex items-center justify-center text-[#64748B] group-hover:text-[#D94F3D] transition">
            <FolderPlus className="w-6 h-6" />
          </div>
          <div>
            <div className="font-bold text-[#1E293B] group-hover:text-[#D94F3D] transition">
              Tạo chủ đề mới
            </div>
            <p className="text-xs text-[#64748B] mt-1 max-w-xs">
              Thêm chủ đề JLPT N4, Kanji, Giao tiếp, hoặc chuyên ngành IT của riêng bạn.
            </p>
          </div>
        </button>
      </div>
    </div>
  )
}
