import { useState } from 'react'
import { X, ExternalLink } from 'lucide-react'
import type { Lesson, Topic, VocabItem } from '../types/vocab'
import { QUICK_STICKERS } from '../utils/stickers'
import { StickerImage } from './StickerImage'
import { SvglPicker } from './SvglPicker'

interface AddTopicModalProps {
  onClose: () => void
  onSave: (topic: Topic) => void
}

export function AddTopicModal({ onClose, onSave }: AddTopicModalProps) {
  const [title, setTitle] = useState('')
  const [subtitle, setSubtitle] = useState('')
  const [level, setLevel] = useState('JLPT N4')
  const [description, setDescription] = useState('')
  const [sticker, setSticker] = useState('fluent-emoji-flat:cherry-blossom')
  const [stickerSource, setStickerSource] = useState<'quick' | 'svgl'>('quick')
  const [accentColor, setAccentColor] = useState('#2B3A67')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    const id = `custom-topic-${Date.now()}`
    onSave({
      id,
      title: title.trim(),
      subtitle: subtitle.trim() || 'Chủ đề tự tạo',
      level: level.trim() || 'Custom',
      description:
        description.trim() || 'Chủ đề từ vựng tiếng Nhật mở rộng theo nhu cầu học tập.',
      sticker: sticker.trim() || 'fluent-emoji-flat:books',
      accentColor,
      isCustom: true,
      lessons: [
        {
          id: `${id}-bai-1`,
          lessonNumber: 1,
          title: 'Bài 1',
          subtitle: 'Bài học đầu tiên',
          grammar: [],
          vocab: [],
        },
      ],
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl border border-[#E7E2D8] max-w-lg w-full p-6 sm:p-7 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-[#1E293B]">Thêm chủ đề mới</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#64748B] hover:bg-[#FAF8F5] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">
              Tên chủ đề *
            </label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="VD: Minna no Nihongo 2 (N4), Tiếng Nhật IT..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] focus:border-[#D94F3D] focus:bg-white focus:outline-none text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">
                Trình độ / Nhãn
              </label>
              <input
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                placeholder="JLPT N4, Kanji..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] focus:border-[#D94F3D] focus:bg-white focus:outline-none text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">
                Màu chủ đạo
              </label>
              <div className="flex items-center gap-2 pt-1">
                {['#D94F3D', '#2B3A67', '#059669', '#D97706', '#7C3AED'].map((c) => (
                  <button
                    type="button"
                    key={c}
                    onClick={() => setAccentColor(c)}
                    className={`w-7 h-7 rounded-full cursor-pointer transition ${
                      accentColor === c ? 'ring-2 ring-offset-2 ring-[#1E293B]' : ''
                    }`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">
              Phụ đề ngắn
            </label>
            <input
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="VD: 25 bài từ vựng & ngữ pháp sơ trung cấp"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] focus:border-[#D94F3D] focus:bg-white focus:outline-none text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">
              Mô tả
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Mô tả ngắn nội dung chủ đề..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] focus:border-[#D94F3D] focus:bg-white focus:outline-none text-sm"
            />
          </div>

          {/* Sticker picker + SVGL + Flaticon URL */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-[#475569]">
                Sticker / Icon minh họa
              </label>
              <div className="flex items-center gap-2">
                <a
                  href="https://svgl.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2B3A67] hover:underline"
                >
                  svgl.app
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href="https://www.flaticon.com/stickers"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#64748B] hover:underline"
                >
                  Flaticon
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] border border-[#E7E2D8] flex items-center justify-center p-1.5 shrink-0">
                <StickerImage sticker={sticker} alt="Preview" size="sm" />
              </div>
              <input
                value={sticker}
                onChange={(e) => setSticker(e.target.value)}
                placeholder="Dán link SVG (svgl.app, Flaticon) hoặc chọn bên dưới..."
                className="flex-1 px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] focus:border-[#D94F3D] focus:bg-white focus:outline-none text-xs"
              />
            </div>

            <div className="flex gap-1.5 mb-2">
              <button
                type="button"
                onClick={() => setStickerSource('quick')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer ${
                  stickerSource === 'quick'
                    ? 'bg-[#1E293B] text-white'
                    : 'bg-[#FAF8F5] text-[#64748B]'
                }`}
              >
                Sticker nhanh
              </button>
              <button
                type="button"
                onClick={() => setStickerSource('svgl')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer ${
                  stickerSource === 'svgl'
                    ? 'bg-[#2B3A67] text-white'
                    : 'bg-[#FAF8F5] text-[#64748B]'
                }`}
              >
                Tìm logo trên svgl.app
              </button>
            </div>

            {stickerSource === 'quick' ? (
              <div className="flex flex-wrap gap-1.5">
                {QUICK_STICKERS.map((s) => (
                  <button
                    type="button"
                    key={s.value}
                    onClick={() => setSticker(s.value)}
                    className={`p-1.5 rounded-lg border transition cursor-pointer ${
                      sticker === s.value
                        ? 'border-[#D94F3D] bg-[#FAF3E8]'
                        : 'border-[#E7E2D8] bg-white hover:bg-[#FAF8F5]'
                    }`}
                    title={s.label}
                  >
                    <StickerImage sticker={s.value} alt={s.label} size="sm" className="w-6 h-6" />
                  </button>
                ))}
              </div>
            ) : (
              <SvglPicker selectedUrl={sticker} onSelect={setSticker} />
            )}
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#F1EDE6]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-medium text-[#64748B] hover:bg-[#FAF8F5] cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#D94F3D] hover:bg-[#C24130] text-white text-sm font-semibold cursor-pointer"
            >
              Tạo chủ đề
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

interface AddLessonModalProps {
  nextNumber: number
  onClose: () => void
  onSave: (lesson: Lesson) => void
}

export function AddLessonModal({ nextNumber, onClose, onSave }: AddLessonModalProps) {
  const [title, setTitle] = useState(`Bài ${nextNumber}`)
  const [subtitle, setSubtitle] = useState('')
  const [grammarPattern, setGrammarPattern] = useState('')
  const [grammarMeaning, setGrammarMeaning] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    onSave({
      id: `custom-lesson-${Date.now()}`,
      lessonNumber: nextNumber,
      title: title.trim(),
      subtitle: subtitle.trim() || undefined,
      grammar:
        grammarPattern.trim() && grammarMeaning.trim()
          ? [{ pattern: grammarPattern.trim(), meaning: grammarMeaning.trim() }]
          : [],
      vocab: [],
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl border border-[#E7E2D8] max-w-md w-full p-6 shadow-xl">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-[#1E293B]">Thêm bài học mới</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#64748B] hover:bg-[#FAF8F5] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">
              Tên bài học *
            </label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] focus:border-[#D94F3D] focus:bg-white focus:outline-none text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">
              Chủ điểm bài học
            </label>
            <input
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="VD: Thể khả năng & giao tiếp văn phòng"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] focus:border-[#D94F3D] focus:bg-white focus:outline-none text-sm"
            />
          </div>
          <div className="grid grid-cols-1 gap-3 pt-2 border-t border-[#F1EDE6]">
            <div className="text-xs font-semibold text-[#64748B]">
              Mẫu ngữ pháp đầu tiên (tùy chọn)
            </div>
            <input
              value={grammarPattern}
              onChange={(e) => setGrammarPattern(e.target.value)}
              placeholder="Mẫu câu (VD: Vることができます)"
              className="w-full px-3.5 py-2 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] text-sm font-jp"
            />
            <input
              value={grammarMeaning}
              onChange={(e) => setGrammarMeaning(e.target.value)}
              placeholder="Ý nghĩa (VD: Có thể làm gì)"
              className="w-full px-3.5 py-2 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] text-sm"
            />
          </div>
          <div className="flex items-center justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-medium text-[#64748B] hover:bg-[#FAF8F5] cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#2B3A67] text-white text-sm font-semibold cursor-pointer"
            >
              Thêm bài học
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

interface AddVocabModalProps {
  defaultGrammar?: string
  onClose: () => void
  onSave: (vocab: VocabItem) => void
}

export function AddVocabModal({ defaultGrammar, onClose, onSave }: AddVocabModalProps) {
  const [kanji, setKanji] = useState('')
  const [hiragana, setHiragana] = useState('')
  const [meaning, setMeaning] = useState('')
  const [sticker, setSticker] = useState('fluent-emoji-flat:sparkles')
  const [exampleJa, setExampleJa] = useState('')
  const [exampleReading, setExampleReading] = useState('')
  const [exampleVi, setExampleVi] = useState('')
  const [grammarPoint, setGrammarPoint] = useState(defaultGrammar || 'Mẫu câu tự do')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!kanji.trim() || !meaning.trim()) return
    onSave({
      id: `custom-vocab-${Date.now()}`,
      kanji: kanji.trim(),
      hiragana: hiragana.trim() || kanji.trim(),
      meaning: meaning.trim(),
      sticker: sticker.trim() || 'fluent-emoji-flat:sparkles',
      example: {
        japanese: exampleJa.trim() || `${kanji.trim()}です。`,
        reading: exampleReading.trim() || `${hiragana.trim() || kanji.trim()}です。`,
        vietnamese: exampleVi.trim() || meaning.trim(),
        grammarPoint: grammarPoint.trim() || 'Mẫu câu tự do',
      },
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl border border-[#E7E2D8] max-w-lg w-full p-6 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-[#1E293B]">Thêm từ vựng mới</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#64748B] hover:bg-[#FAF8F5] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">
                Kanji / Từ vựng *
              </label>
              <input
                required
                value={kanji}
                onChange={(e) => setKanji(e.target.value)}
                placeholder="VD: 勉強"
                className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] font-jp text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">
                Hiragana
              </label>
              <input
                value={hiragana}
                onChange={(e) => setHiragana(e.target.value)}
                placeholder="VD: べんきょう"
                className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] font-jp text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">
              Nghĩa tiếng Việt *
            </label>
            <input
              required
              value={meaning}
              onChange={(e) => setMeaning(e.target.value)}
              placeholder="VD: Học tập"
              className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">
              Sticker / Icon URL (svgl.app, Flaticon hoặc Iconify)
            </label>
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-[#E7E2D8] flex items-center justify-center p-1 shrink-0">
                <StickerImage sticker={sticker} alt="Preview" size="sm" className="w-7 h-7" />
              </div>
              <input
                value={sticker}
                onChange={(e) => setSticker(e.target.value)}
                placeholder="https://svgl.app/library/... hoặc Flaticon URL"
                className="flex-1 px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] text-xs"
              />
            </div>
            <SvglPicker selectedUrl={sticker} onSelect={setSticker} />
          </div>

          <div className="pt-2 border-t border-[#F1EDE6] space-y-2.5">
            <div className="text-xs font-bold text-[#2B3A67]">Ví dụ câu & Ngữ pháp</div>
            <input
              value={grammarPoint}
              onChange={(e) => setGrammarPoint(e.target.value)}
              placeholder="Mẫu ngữ pháp áp dụng (VD: N を Vます)"
              className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] text-xs font-jp"
            />
            <input
              value={exampleJa}
              onChange={(e) => setExampleJa(e.target.value)}
              placeholder="Câu ví dụ tiếng Nhật (VD: 毎日日本語を勉強します。)"
              className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] text-sm font-jp"
            />
            <input
              value={exampleReading}
              onChange={(e) => setExampleReading(e.target.value)}
              placeholder="Cách đọc Hiragana (VD: まいにち にほんごを べんきょうします。)"
              className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] text-xs font-jp"
            />
            <input
              value={exampleVi}
              onChange={(e) => setExampleVi(e.target.value)}
              placeholder="Dịch nghĩa tiếng Việt"
              className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E2DCD0] text-sm"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-medium text-[#64748B] hover:bg-[#FAF8F5] cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#D94F3D] text-white text-sm font-semibold cursor-pointer"
            >
              Lưu từ vựng
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
