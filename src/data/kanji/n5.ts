import type { KanjiDeck } from '../../types/kanji'
import { buildKanjiItems, N5_KANJI_PART1_RAW } from './n5-part1'
import { N5_KANJI_PART2_RAW } from './n5-part2'

export const KANJI_N5_DECK: KanjiDeck = {
  id: 'kanji-jlpt-n5',
  topicId: 'minna-no-nihongo-n5',
  title: '103 Chữ Kanji N5 Cơ Bản',
  level: 'JLPT N5',
  description:
    'Trọn bộ 103 chữ Hán N5 đầy đủ âm Hán Việt, Onyomi, Kunyomi, phân tích bộ thủ, câu chuyện cách nhớ trực quan và từ vựng liên quan kèm phát âm.',
  accentColor: '#2B3A67',
  items: buildKanjiItems('kanji-n5', [...N5_KANJI_PART1_RAW, ...N5_KANJI_PART2_RAW]),
}
