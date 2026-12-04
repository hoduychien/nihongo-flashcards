import type { Lesson, Topic } from '../../../types/vocab'
import { COUNTERS_META } from './meta'
import { COUNTERS_VOCAB } from './vocab'

const lessons: Lesson[] = [1, 2, 3, 4, 5, 6, 7].map((num) => {
  const meta = COUNTERS_META[num]
  return {
    id: `counters-n5-bai-${num}`,
    lessonNumber: num,
    title: meta.title,
    subtitle: meta.subtitle,
    grammar: meta.grammar,
    grammarExtras: meta.grammarExtras,
    kaiwa: meta.kaiwa,
    vocab: COUNTERS_VOCAB[num] ?? [],
  }
})

export const COUNTERS_N5_TOPIC: Topic = {
  id: 'so-dem-luong-tu-n5',
  title: 'Số đếm & Lượng từ',
  subtitle: 'Số thứ tự, đếm vật, người, giờ, ngày tháng — 7 bài',
  level: 'JLPT N5',
  description:
    'Hệ thống đầy đủ các loại số đếm & lượng từ hay nhầm nhất trong tiếng Nhật: số lớn, số thứ tự, đếm vật (つ・こ・本・枚・冊・台・匹), đếm người/tuổi, giờ phút, ngày tháng, tầng lầu & ly chén kèm bảng quy tắc biến âm.',
  sticker: 'fluent-emoji-flat:abacus',
  accentColor: '#0D9488',
  lessons,
}
