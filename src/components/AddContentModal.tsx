import { useState } from 'react'
import { X } from 'lucide-react'
import type { Lesson, VocabItem } from '../types/vocab'
import { StickerImage } from './StickerImage'
import { SvglPicker } from './SvglPicker'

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
      <div className="notion-focus-stage rounded-[12px] max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)] tracking-[-0.015em]">Thêm bài học mới</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-[8px] text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--ink-secondary)] mb-1">
              Tên bài học *
            </label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-[8px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:bg-[var(--surface-card)] focus:outline-none text-sm text-[var(--ink-primary)]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[var(--ink-secondary)] mb-1">
              Chủ điểm bài học
            </label>
            <input
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="VD: Thể khả năng & giao tiếp văn phòng"
              className="w-full px-3.5 py-2.5 rounded-[8px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:bg-[var(--surface-card)] focus:outline-none text-sm text-[var(--ink-primary)]"
            />
          </div>
          <div className="grid grid-cols-1 gap-3 pt-2 border-t border-[var(--border-subtle)]">
            <div className="text-xs font-semibold text-[var(--ink-secondary)]">
              Mẫu ngữ pháp đầu tiên (tùy chọn)
            </div>
            <input
              value={grammarPattern}
              onChange={(e) => setGrammarPattern(e.target.value)}
              placeholder="Mẫu câu (VD: Vることができます)"
              className="w-full px-3.5 py-2 rounded-[8px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none text-sm font-jp text-[var(--ink-primary)]"
            />
            <input
              value={grammarMeaning}
              onChange={(e) => setGrammarMeaning(e.target.value)}
              placeholder="Ý nghĩa (VD: Có thể làm gì)"
              className="w-full px-3.5 py-2 rounded-[8px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none text-sm text-[var(--ink-primary)]"
            />
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:justify-end pt-3">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-[9.5rem] min-h-10 inline-flex items-center justify-center px-4 py-2 rounded-[8px] text-sm font-semibold text-[var(--ink-secondary)] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] hover:bg-[var(--surface-subtle)] whitespace-nowrap transition cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="w-full sm:w-[9.5rem] min-h-10 inline-flex items-center justify-center px-4 py-2 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold whitespace-nowrap transition cursor-pointer"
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
  const [sticker, setSticker] = useState('fluent-emoji:memo')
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
      sticker: sticker.trim() || 'fluent-emoji:memo',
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
      <div className="notion-focus-stage rounded-[12px] max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)] tracking-[-0.015em]">Thêm từ vựng mới</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-[8px] text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[var(--ink-secondary)] mb-1">
                Kanji / Từ vựng *
              </label>
              <input
                required
                value={kanji}
                onChange={(e) => setKanji(e.target.value)}
                placeholder="VD: 勉強"
                className="w-full px-3 py-2 rounded-[8px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none font-jp text-sm text-[var(--ink-primary)]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--ink-secondary)] mb-1">
                Hiragana
              </label>
              <input
                value={hiragana}
                onChange={(e) => setHiragana(e.target.value)}
                placeholder="VD: べんきょう"
                className="w-full px-3 py-2 rounded-[8px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none font-jp text-sm text-[var(--ink-primary)]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--ink-secondary)] mb-1">
              Nghĩa tiếng Việt *
            </label>
            <input
              required
              value={meaning}
              onChange={(e) => setMeaning(e.target.value)}
              placeholder="VD: Học tập"
              className="w-full px-3 py-2 rounded-[8px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none text-sm text-[var(--ink-primary)]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--ink-secondary)] mb-1">
              Sticker / Icon URL (svgl.app, Flaticon hoặc Iconify)
            </label>
            <div className="flex items-center gap-3 mb-2">
              <StickerImage sticker={sticker} alt="Preview" size="sm" />
              <input
                value={sticker}
                onChange={(e) => setSticker(e.target.value)}
                placeholder="https://svgl.app/library/... hoặc Flaticon URL"
                className="flex-1 px-3 py-2 rounded-[8px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none text-xs text-[var(--ink-primary)]"
              />
            </div>
            <SvglPicker selectedUrl={sticker} onSelect={setSticker} />
          </div>

          <div className="pt-2 border-t border-[var(--border-subtle)] space-y-2.5">
            <div className="text-xs font-bold text-[var(--accent)]">Ví dụ câu & Ngữ pháp</div>
            <input
              value={grammarPoint}
              onChange={(e) => setGrammarPoint(e.target.value)}
              placeholder="Mẫu ngữ pháp áp dụng (VD: N を Vます)"
              className="w-full px-3 py-2 rounded-[8px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none text-xs font-jp text-[var(--ink-primary)]"
            />
            <input
              value={exampleJa}
              onChange={(e) => setExampleJa(e.target.value)}
              placeholder="Câu ví dụ tiếng Nhật (VD: 毎日日本語を勉強します。)"
              className="w-full px-3 py-2 rounded-[8px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none text-sm font-jp text-[var(--ink-primary)]"
            />
            <input
              value={exampleReading}
              onChange={(e) => setExampleReading(e.target.value)}
              placeholder="Cách đọc Hiragana (VD: まいにち にほんごを べんきょうします。)"
              className="w-full px-3 py-2 rounded-[8px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none text-xs font-jp text-[var(--ink-primary)]"
            />
            <input
              value={exampleVi}
              onChange={(e) => setExampleVi(e.target.value)}
              placeholder="Dịch nghĩa tiếng Việt"
              className="w-full px-3 py-2 rounded-[8px] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none text-sm text-[var(--ink-primary)]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:justify-end pt-3">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-[9.5rem] min-h-10 inline-flex items-center justify-center px-4 py-2 rounded-[8px] text-sm font-semibold text-[var(--ink-secondary)] bg-[var(--surface-canvas)] border border-[var(--border-subtle)] hover:bg-[var(--surface-subtle)] whitespace-nowrap transition cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="w-full sm:w-[9.5rem] min-h-10 inline-flex items-center justify-center px-4 py-2 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold whitespace-nowrap transition cursor-pointer"
            >
              Lưu từ vựng
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
