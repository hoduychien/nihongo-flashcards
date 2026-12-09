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
  const [accentColor, setAccentColor] = useState('#1F3A5F')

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
      <div className="bg-[#FFFDF9] rounded-3xl border border-[#DDD4C3] max-w-lg w-full p-6 sm:p-7 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-[#1F1C18]">Thêm chủ đề mới</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#5B554C] hover:bg-[#F7F3EA] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#5B554C] mb-1">
              Tên chủ đề *
            </label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="VD: Minna no Nihongo 2 (N4), Tiếng Nhật IT..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] focus:border-[#C83E2B] focus:bg-[#FFFDF9] focus:outline-none text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#5B554C] mb-1">
                Trình độ / Nhãn
              </label>
              <input
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                placeholder="JLPT N4, Kanji..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] focus:border-[#C83E2B] focus:bg-[#FFFDF9] focus:outline-none text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5B554C] mb-1">
                Màu chủ đạo
              </label>
              <div className="flex items-center gap-2 pt-1">
                {['#C83E2B', '#1F3A5F', '#3F6A4A', '#B87A1E', '#7C3AED'].map((c) => (
                  <button
                    type="button"
                    key={c}
                    onClick={() => setAccentColor(c)}
                    className={`w-7 h-7 rounded-full cursor-pointer transition ${
                      accentColor === c ? 'ring-2 ring-offset-2 ring-[#1F1C18]' : ''
                    }`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#5B554C] mb-1">
              Phụ đề ngắn
            </label>
            <input
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="VD: 25 bài từ vựng & ngữ pháp sơ trung cấp"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] focus:border-[#C83E2B] focus:bg-[#FFFDF9] focus:outline-none text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#5B554C] mb-1">
              Mô tả
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Mô tả ngắn nội dung chủ đề..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] focus:border-[#C83E2B] focus:bg-[#FFFDF9] focus:outline-none text-sm"
            />
          </div>

          {/* Sticker picker + SVGL + Flaticon URL */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-[#5B554C]">
                Sticker / Icon minh họa
              </label>
              <div className="flex items-center gap-2">
                <a
                  href="https://svgl.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1F3A5F] hover:underline"
                >
                  svgl.app
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href="https://www.flaticon.com/stickers"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5B554C] hover:underline"
                >
                  Flaticon
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] flex items-center justify-center p-1.5 shrink-0">
                <StickerImage sticker={sticker} alt="Preview" size="sm" />
              </div>
              <input
                value={sticker}
                onChange={(e) => setSticker(e.target.value)}
                placeholder="Dán link SVG (svgl.app, Flaticon) hoặc chọn bên dưới..."
                className="flex-1 px-3 py-2 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] focus:border-[#C83E2B] focus:bg-[#FFFDF9] focus:outline-none text-xs"
              />
            </div>

            <div className="flex gap-1.5 mb-2">
              <button
                type="button"
                onClick={() => setStickerSource('quick')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer ${
                  stickerSource === 'quick'
                    ? 'bg-[#1F1C18] text-white'
                    : 'bg-[#F7F3EA] text-[#5B554C]'
                }`}
              >
                Sticker nhanh
              </button>
              <button
                type="button"
                onClick={() => setStickerSource('svgl')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer ${
                  stickerSource === 'svgl'
                    ? 'bg-[#1F3A5F] text-white'
                    : 'bg-[#F7F3EA] text-[#5B554C]'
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
                        ? 'border-[#C83E2B] bg-[#FBF4E4]'
                        : 'border-[#DDD4C3] bg-[#FFFDF9] hover:bg-[#F7F3EA]'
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

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#EFE9DC]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-medium text-[#5B554C] hover:bg-[#F7F3EA] cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#C83E2B] hover:bg-[#A83020] text-white text-sm font-semibold cursor-pointer"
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
      <div className="bg-[#FFFDF9] rounded-3xl border border-[#DDD4C3] max-w-md w-full p-6 shadow-xl">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-[#1F1C18]">Thêm bài học mới</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#5B554C] hover:bg-[#F7F3EA] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#5B554C] mb-1">
              Tên bài học *
            </label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] focus:border-[#C83E2B] focus:bg-[#FFFDF9] focus:outline-none text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#5B554C] mb-1">
              Chủ điểm bài học
            </label>
            <input
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="VD: Thể khả năng & giao tiếp văn phòng"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] focus:border-[#C83E2B] focus:bg-[#FFFDF9] focus:outline-none text-sm"
            />
          </div>
          <div className="grid grid-cols-1 gap-3 pt-2 border-t border-[#EFE9DC]">
            <div className="text-xs font-semibold text-[#5B554C]">
              Mẫu ngữ pháp đầu tiên (tùy chọn)
            </div>
            <input
              value={grammarPattern}
              onChange={(e) => setGrammarPattern(e.target.value)}
              placeholder="Mẫu câu (VD: Vることができます)"
              className="w-full px-3.5 py-2 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] text-sm font-jp"
            />
            <input
              value={grammarMeaning}
              onChange={(e) => setGrammarMeaning(e.target.value)}
              placeholder="Ý nghĩa (VD: Có thể làm gì)"
              className="w-full px-3.5 py-2 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] text-sm"
            />
          </div>
          <div className="flex items-center justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-medium text-[#5B554C] hover:bg-[#F7F3EA] cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#1F3A5F] text-white text-sm font-semibold cursor-pointer"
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
  const [sticker, setSticker] = useState('fluent-emoji-flat:memo')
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
      sticker: sticker.trim() || 'fluent-emoji-flat:memo',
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
      <div className="bg-[#FFFDF9] rounded-3xl border border-[#DDD4C3] max-w-lg w-full p-6 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-[#1F1C18]">Thêm từ vựng mới</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#5B554C] hover:bg-[#F7F3EA] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#5B554C] mb-1">
                Kanji / Từ vựng *
              </label>
              <input
                required
                value={kanji}
                onChange={(e) => setKanji(e.target.value)}
                placeholder="VD: 勉強"
                className="w-full px-3 py-2 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] font-jp text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5B554C] mb-1">
                Hiragana
              </label>
              <input
                value={hiragana}
                onChange={(e) => setHiragana(e.target.value)}
                placeholder="VD: べんきょう"
                className="w-full px-3 py-2 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] font-jp text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#5B554C] mb-1">
              Nghĩa tiếng Việt *
            </label>
            <input
              required
              value={meaning}
              onChange={(e) => setMeaning(e.target.value)}
              placeholder="VD: Học tập"
              className="w-full px-3 py-2 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#5B554C] mb-1">
              Sticker / Icon URL (svgl.app, Flaticon hoặc Iconify)
            </label>
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-10 h-10 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] flex items-center justify-center p-1 shrink-0">
                <StickerImage sticker={sticker} alt="Preview" size="sm" className="w-7 h-7" />
              </div>
              <input
                value={sticker}
                onChange={(e) => setSticker(e.target.value)}
                placeholder="https://svgl.app/library/... hoặc Flaticon URL"
                className="flex-1 px-3 py-2 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] text-xs"
              />
            </div>
            <SvglPicker selectedUrl={sticker} onSelect={setSticker} />
          </div>

          <div className="pt-2 border-t border-[#EFE9DC] space-y-2.5">
            <div className="text-xs font-bold text-[#1F3A5F]">Ví dụ câu & Ngữ pháp</div>
            <input
              value={grammarPoint}
              onChange={(e) => setGrammarPoint(e.target.value)}
              placeholder="Mẫu ngữ pháp áp dụng (VD: N を Vます)"
              className="w-full px-3 py-2 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] text-xs font-jp"
            />
            <input
              value={exampleJa}
              onChange={(e) => setExampleJa(e.target.value)}
              placeholder="Câu ví dụ tiếng Nhật (VD: 毎日日本語を勉強します。)"
              className="w-full px-3 py-2 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] text-sm font-jp"
            />
            <input
              value={exampleReading}
              onChange={(e) => setExampleReading(e.target.value)}
              placeholder="Cách đọc Hiragana (VD: まいにち にほんごを べんきょうします。)"
              className="w-full px-3 py-2 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] text-xs font-jp"
            />
            <input
              value={exampleVi}
              onChange={(e) => setExampleVi(e.target.value)}
              placeholder="Dịch nghĩa tiếng Việt"
              className="w-full px-3 py-2 rounded-xl bg-[#F7F3EA] border border-[#DDD4C3] text-sm"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-medium text-[#5B554C] hover:bg-[#F7F3EA] cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#C83E2B] text-white text-sm font-semibold cursor-pointer"
            >
              Lưu từ vựng
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
