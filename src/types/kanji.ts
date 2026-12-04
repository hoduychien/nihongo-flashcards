export interface KanjiRelatedWord {
  word: string
  reading: string
  meaning: string
}

export interface KanjiItem {
  id: string
  kanji: string
  hanViet: string
  onyomi: string
  kunyomi: string
  meaning: string
  /** Bộ thủ / thành phần chiết tự (VD: "宀 (Miên - mái nhà) + 女 (Nữ - phụ nữ)") */
  components: string
  /** Cách nhớ / câu chuyện hình tượng dễ nhớ */
  mnemonic: string
  /** Nhóm chủ đề để dễ chia bài học (VD: "Số đếm & Thời gian", "Thiên nhiên", "Đời sống"...) */
  category: string
  /** Các từ vựng tiêu biểu chứa chữ Kanji này */
  relatedWords: KanjiRelatedWord[]
}

export interface KanjiDeck {
  id: string
  /** Optional linked topic ID so clicking Topic -> Kanji opens this deck directly */
  topicId?: string
  title: string
  level: string
  description: string
  accentColor: string
  isCustom?: boolean
  items: KanjiItem[]
}

export interface KanjiProgress {
  mastered: Record<string, boolean>
  bookmarked: Record<string, boolean>
}
