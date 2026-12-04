import type { KanjiDeck } from '../../types/kanji'
import { KANJI_N5_DECK } from './n5'
import { KANJI_MARUGOTO_A1_DECK } from './marugoto-a1'
import { KANJI_COUNTERS_DECK } from './counters'

/**
 * BUILT-IN KANJI DECKS REGISTRY
 * ---------------------------------------------------------
 * Để mở rộng thêm bộ Kanji N4, N3, N2:
 * Tạo file mới trong `src/data/kanji/` và thêm vào mảng `BUILTIN_KANJI_DECKS`.
 */
export const BUILTIN_KANJI_DECKS: KanjiDeck[] = [
  KANJI_N5_DECK,
  KANJI_MARUGOTO_A1_DECK,
  KANJI_COUNTERS_DECK,
]
