import type { Lesson, Topic } from '../../../types/vocab'
import { TONG_HOP_LESSON_META } from './meta'
import { getTongHopVocab } from './vocab'

const LESSON_NUMS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const

const lessons: Lesson[] = LESSON_NUMS.map((num) => {
  const meta = TONG_HOP_LESSON_META[num]
  return {
    id: `tong-hop-n5-bai-${num}`,
    lessonNumber: num,
    title: meta.title,
    subtitle: meta.subtitle,
    grammar: meta.grammar,
    grammarExtras: meta.grammarExtras,
    kaiwa: meta.kaiwa,
    vocab: getTongHopVocab(num),
  }
})

export const TONG_HOP_N5_TOPIC: Topic = {
  id: 'tong-hop-n5',
  title: 'Tổng hợp',
  subtitle: 'Kho tài liệu N5: 730 từ vựng, 189 phó từ, 64 từ láy, ngữ pháp, cách đếm & Kanji — 10 bài',
  level: 'N5',
  description:
    'Biên soạn trọn bộ từ Kho tài liệu N5: 730 từ vựng Mimi Kara (Danh từ, Động từ, Tính từ kèm Hán Việt), 189 phó từ, 64 từ láy tượng thanh/tượng hình, Tự động từ – Tha động từ, bảng cách đếm 1→10 và cẩm nang Kanji cơ bản.',
  sticker: 'fluent-emoji-flat:books',
  accentColor: '#7C3AED',
  lessons,
}
