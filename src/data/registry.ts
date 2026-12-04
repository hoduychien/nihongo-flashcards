import type { Topic } from '../types/vocab'
import { MINNA_N5_TOPIC } from './topics/minna-n5'

/**
 * BUILT-IN TOPICS REGISTRY
 * ---------------------------------------------------------
 * Để mở rộng dự án (thêm chủ đề mới như N4, Kanji, Giao tiếp, IT...):
 * 1. Tạo thư mục mới trong `src/data/topics/<ten-chu-de>/index.ts` xuất ra object kiểu `Topic`.
 * 2. Import và thêm vào mảng `BUILTIN_TOPICS` bên dưới.
 *
 * Ngoài ra, người dùng cũng có thể thêm trực tiếp Chủ đề / Bài học / Từ vựng mới
 * ngay trên giao diện website và Xuất/Nhập (Export/Import) dưới dạng file JSON.
 */
export const BUILTIN_TOPICS: Topic[] = [
  MINNA_N5_TOPIC,
]
