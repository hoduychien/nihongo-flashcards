import type { Lesson, Topic, VocabItem } from '../../../types/vocab'
import { MARUGOTO_N5_GRAMMAR } from './grammar'
import { MARUGOTO_N5_KAIWA } from './kaiwa'
import { MARUGOTO_LESSONS_01_09 } from './lessons-01-09'
import { MARUGOTO_LESSONS_10_18 } from './lessons-10-18'

const ALL_MARUGOTO_VOCAB: Record<number, VocabItem[]> = {
  ...MARUGOTO_LESSONS_01_09,
  ...MARUGOTO_LESSONS_10_18,
}

// Marugoto A1 has 17 lesson units (Bài 1-2 combined, then Bài 3 through Bài 18)
const LESSON_NUMBERS = [1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]

const lessons: Lesson[] = LESSON_NUMBERS.map((num) => {
  const meta = MARUGOTO_N5_GRAMMAR[num]
  return {
    id: `marugoto-n5-bai-${num}`,
    lessonNumber: num,
    title: meta.title,
    subtitle: meta.subtitle,
    grammar: meta.grammar,
    grammarExtras: meta.grammarExtras,
    kaiwa: MARUGOTO_N5_KAIWA[num],
    vocab: ALL_MARUGOTO_VOCAB[num] ?? [],
  }
})

export const MARUGOTO_N5_TOPIC: Topic = {
  id: 'marugoto-a1-n5',
  title: 'Marugoto A1 (N5)',
  subtitle: 'Ngôn ngữ & Văn hóa Nhật Bản — 9 chủ đề (18 bài)',
  level: 'JLPT N5 • A1',
  description:
    'Giáo trình Marugoto Nhập môn A1 (Japan Foundation) gồm 9 chủ đề thực tế (18 bài), từ vựng giao tiếp đời sống, ngữ pháp Rikai, hội thoại Katsudou và danh sách Kanji A1 chuẩn.',
  sticker: 'fluent-emoji-flat:cherry-blossom',
  accentColor: '#C82678',
  lessons,
}
