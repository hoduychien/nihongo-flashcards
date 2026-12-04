import type { Lesson, Topic, VocabItem } from '../../../types/vocab'
import { MINNA_N5_GRAMMAR } from './grammar'
import { MINNA_N5_KAIWA } from './kaiwa'
import { LESSONS_01_05 } from './lessons-01-05'
import { LESSONS_06_10 } from './lessons-06-10'
import { LESSONS_11_15 } from './lessons-11-15'
import { LESSONS_16_20 } from './lessons-16-20'
import { LESSONS_21_25 } from './lessons-21-25'

const ALL_VOCAB_BY_LESSON: Record<number, VocabItem[]> = {
  ...LESSONS_01_05,
  ...LESSONS_06_10,
  ...LESSONS_11_15,
  ...LESSONS_16_20,
  ...LESSONS_21_25,
}

const lessons: Lesson[] = Array.from({ length: 25 }, (_, index) => {
  const num = index + 1
  const meta = MINNA_N5_GRAMMAR[num]
  return {
    id: `minna-n5-bai-${num}`,
    lessonNumber: num,
    title: meta.title,
    subtitle: meta.subtitle,
    grammar: meta.grammar,
    grammarExtras: meta.grammarExtras,
    kaiwa: MINNA_N5_KAIWA[num],
    vocab: ALL_VOCAB_BY_LESSON[num] ?? [],
  }
})

export const MINNA_N5_TOPIC: Topic = {
  id: 'minna-no-nihongo-n5',
  title: 'Minna no Nihongo 1 (N5)',
  subtitle: 'Từ vựng, Ngữ pháp & Kaiwa — 25 bài',
  level: 'JLPT N5',
  description:
    'Trọn bộ 25 bài Minna no Nihongo 1 đầy đủ từ vựng, giải thích ngữ pháp chi tiết kèm ví dụ câu, hội thoại Kaiwa luyện nói và sticker minh họa sinh động.',
  sticker: 'twemoji:flag-japan',
  accentColor: '#D94F3D',
  lessons,
}
