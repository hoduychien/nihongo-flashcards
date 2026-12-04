import type { KanjiDeck, KanjiItem } from '../../types/kanji'
import { buildKanjiItems, N5_KANJI_PART1_RAW, type RawKanjiTuple } from './n5-part1'
import { N5_KANJI_PART2_RAW } from './n5-part2'

// 3 extra Kanji present in Marugoto Starter A1 Kanji List (肉, 卵, 京)
const MARUGOTO_EXTRA_KANJI: RawKanjiTuple[] = [
  [
    '肉', 'Nhục', 'ニク', '—', 'Thịt', 'Topic 3: Đồ ăn (たべもの)',
    '冂 (Khung bao) + 人 + 人 (Thớ thịt)',
    'Hình miếng THỊT có các đường vân thớ thịt xếp chồng lên nhau bên trong -> Nhục.',
    [['肉', 'にく', 'Thịt'], ['牛肉', 'ぎゅうにく', 'Thịt bò'], ['豚肉', 'ぶたにく', 'Thịt lợn']],
  ],
  [
    '卵', 'Noãn', 'ラン', 'たまご', 'Trứng', 'Topic 3: Đồ ăn (たべもの)',
    'Hai vỏ trứng tách đôi có hai chấm lòng đỏ bên trong',
    'Chữ tượng hình hai nửa quả TRỨNG (Noãn) với lòng đỏ ở giữa.',
    [['卵', 'たまご', 'Trứng'], ['生卵', 'なまたまご', 'Trứng sống'], ['ゆで卵', 'ゆでたまご', 'Trứng luộc']],
  ],
  [
    '京', 'Kinh', 'キョウ、ケイ', 'みやこ', 'Kinh đô', 'Topic 9: Ngày nghỉ 2 (やすみのひ 2)',
    '亠 (Mái cung điện) + 口 (Cửa thành) + 小 (Nền đài)',
    'Cung điện cao lớn nguy nga nằm ở KINH ĐÔ -> Đông Kinh (東京 = Tokyo), Kinh Đô (京都 = Kyoto).',
    [['東京', 'とうきょう', 'Tokyo'], ['京都', 'きょうと', 'Kyoto'], ['東京駅', 'とうきょうえき', 'Ga Tokyo']],
  ],
]

// Exact Topic 3 -> Topic 9 Kanji sequence from MarugotoStarterCompetencesKanjiList.pdf
const MARUGOTO_TOPIC_MAP: [string, string[]][] = [
  ['Topic 3: Đồ ăn (たべもの)', ['魚', '肉', '卵', '水', '食', '飲']],
  ['Topic 4: Nhà cửa (いえ)', ['大', '小', '新', '古']],
  ['Topic 5: Sinh hoạt (せいかつ)', ['時', '分', '半', '月', '火', '木', '金', '土', '日']],
  ['Topic 6: Ngày nghỉ 1 (やすみのひ 1)', ['言', '話', '読', '見', '聞', '書', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '年']],
  ['Topic 7: Phố phường (まち)', ['東', '西', '南', '北', '口']],
  ['Topic 8: Mua sắm (かいもの)', ['買', '円', '百', '千', '万']],
  ['Topic 9: Ngày nghỉ 2 (やすみのひ 2)', ['行', '来', '会', '休', '本', '京']],
]

const baseLookup = new Map<string, KanjiItem>()
for (const item of buildKanjiItems('m-base', [
  ...N5_KANJI_PART1_RAW,
  ...N5_KANJI_PART2_RAW,
  ...MARUGOTO_EXTRA_KANJI,
])) {
  baseLookup.set(item.kanji, item)
}

const marugotoItems: KanjiItem[] = []
let seq = 1
for (const [topicCategory, chars] of MARUGOTO_TOPIC_MAP) {
  for (const ch of chars) {
    const found = baseLookup.get(ch)
    if (found) {
      marugotoItems.push({
        ...found,
        id: `kanji-marugoto-a1-${seq++}`,
        category: topicCategory,
      })
    }
  }
}

export const KANJI_MARUGOTO_A1_DECK: KanjiDeck = {
  id: 'kanji-marugoto-a1',
  topicId: 'marugoto-a1-n5',
  title: '52 Chữ Kanji Marugoto A1 (N5)',
  level: 'JLPT N5 • A1',
  description:
    'Trọn bộ 52 chữ Kanji chuẩn sách Marugoto Nhập môn A1 (Rikai — Topic 3 đến Topic 9), kèm âm Hán Việt, On/Kun, cách nhớ bộ thủ và từ vựng liên quan.',
  accentColor: '#C82678',
  items: marugotoItems,
}
