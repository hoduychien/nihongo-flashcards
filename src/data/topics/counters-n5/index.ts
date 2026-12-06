import type { Lesson, Topic } from '../../../types/vocab'
import { COUNTERS_META } from './meta'
import { COUNTERS_VOCAB } from './vocab'

const lessons: Lesson[] = [1, 2, 3, 4, 5, 6, 7, 8].map((num) => {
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
  subtitle: 'Số đếm, tuổi tác, tiền bạc, giờ, ngày tháng & lượng từ — 8 bài',
  level: 'JLPT N5',
  description:
    'Tài liệu thống kê đầy đủ mọi cách đọc liên quan đến số trong tiếng Nhật: số lớn, thập phân/phân số, tuổi tác (1→100), tiền bạc (1円→1億円), giờ phút (1→60), ngày tháng (1→31), thời lượng (tuần/tháng/năm) và đại bảng biến âm lượng từ.',
  sticker: 'fluent-emoji-flat:abacus',
  accentColor: '#0D9488',
  lessons,
}
