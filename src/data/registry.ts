import type { Topic } from '../types/vocab'
import { MINNA_N5_TOPIC } from './topics/minna-n5'
import { MARUGOTO_N5_TOPIC } from './topics/marugoto-n5'
import { COUNTERS_N5_TOPIC } from './topics/counters-n5'
import { JN5V_HCM26_08_TOPIC } from './topics/jn5v-hcm26-08'
import { HIRA_KATA_TOPIC } from './topics/hira-kata'

/**
 * BUILT-IN TOPICS REGISTRY
 * ---------------------------------------------------------
 * Để mở rộng dự án (thêm chủ đề mới như N4, Kanji, Giao tiếp, IT...):
 * 1. Tạo thư mục mới trong `src/data/topics/<ten-chu-de>/index.ts` xuất ra object kiểu `Topic`.
 * 2. Import và thêm vào mảng `BUILTIN_TOPICS` bên dưới.
 */
export const BUILTIN_TOPICS: Topic[] = [
  HIRA_KATA_TOPIC,
  MINNA_N5_TOPIC,
  MARUGOTO_N5_TOPIC,
  COUNTERS_N5_TOPIC,
  JN5V_HCM26_08_TOPIC,
]
