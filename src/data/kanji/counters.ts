import type { KanjiDeck, KanjiItem } from '../../types/kanji'
import { buildKanjiItems, N5_KANJI_PART1_RAW, type RawKanjiTuple } from './n5-part1'
import { N5_KANJI_PART2_RAW } from './n5-part2'

const EXTRA_COUNTER_KANJI: RawKanjiTuple[] = [
  [
    '番', 'Phiên', 'バン', '—', 'Số thứ tự, lượt', 'Số thứ tự & Đếm vật',
    '釆 (Hạt gạo rơi) + 田 (Ruộng)',
    'Gieo hạt (釆) theo từng lượt trên ruộng (田) -> số thứ tự, lượt (番).',
    [['一番', 'いちばん', 'Số 1, nhất'], ['何番', 'なんばん', 'Số mấy'], ['二番目', 'にばんめ', 'Thứ hai']],
  ],
  [
    '個', 'Cá', 'コ', '—', 'Cái (đếm vật nhỏ)', 'Số thứ tự & Đếm vật',
    '亻 (Người) + 固 (Cứng chắc)',
    'Một người (亻) cầm một vật cứng nhỏ gọn (固) -> lượng từ đếm cái (個).',
    [['一個', 'いっこ', '1 cái'], ['三個', 'さんこ', '3 cái'], ['十個', 'じゅっこ', '10 cái']],
  ],
  [
    '歳', 'Tuế', 'サイ、セイ', 'とし', 'Tuổi', 'Đếm người & Tuổi',
    '止 (Dừng/bước) + 戈 (Vũ khí) + 少',
    'Mỗi năm bước qua (止) một mùa thu hoạch lại thêm một TUỔI (Tuế).',
    [['一歳', 'いっさい', '1 tuổi'], ['二十歳', 'はたち', '20 tuổi'], ['何歳', 'なんさい', 'Mấy tuổi']],
  ],
  [
    '枚', 'Mai', 'マイ', '—', 'Tờ, tấm, chiếc (vật mỏng)', 'Số thứ tự & Đếm vật',
    '木 (Gỗ) + 攵 (Đánh/tách)',
    'Bào tách thân gỗ (木) thành từng tấm mỏng phẳng -> lượng từ đếm vật mỏng (枚).',
    [['一枚', 'いちまい', '1 tờ/chiếc'], ['五枚', 'ごまい', '5 tờ'], ['何枚', 'なんまい', 'Mấy tờ']],
  ],
  [
    '冊', 'Sách', 'サツ、サク', '—', 'Quyển, cuốn (sách)', 'Số thứ tự & Đếm vật',
    'Các thẻ tre xếp song song buộc dây ngang',
    'Chữ tượng hình các thẻ tre cổ đại buộc dây thành một QUYỂN SÁCH (冊).',
    [['一冊', 'いっさつ', '1 quyển'], ['三冊', 'さんさつ', '3 quyển'], ['何冊', 'なんさつ', 'Mấy quyển']],
  ],
  [
    '台', 'Đài', 'ダイ、タイ', '—', 'Chiếc (máy móc, xe cộ)', 'Số thứ tự & Đếm vật',
    'ム (Bệ nâng) + 口 (Nền tảng)',
    'Bệ đặt kiên cố (Đài) nâng đỡ máy móc, xe cộ -> lượng từ đếm máy/xe (台).',
    [['一台', 'いちだい', '1 chiếc'], ['二台', 'にだい', '2 chiếc'], ['何台', 'なんだい', 'Mấy chiếc']],
  ],
  [
    '匹', 'Thất', 'ヒキ', '—', 'Con (động vật nhỏ)', 'Số thứ tự & Đếm vật',
    '匚 (Khung) + 儿 (Đôi chân)',
    'Con vật nhỏ chạy lăng xăng trong chuồng (匚) bằng chân (儿) -> lượng từ đếm thú nhỏ (匹).',
    [['一匹', 'いっぴき', '1 con'], ['三匹', 'さんびき', '3 con'], ['何匹', 'なんびき', 'Mấy con']],
  ],
  [
    '階', 'Giai', 'カイ', '—', 'Tầng lầu', 'Tầng, Lần & Ly chén',
    '阝 (Bậc đồi) + 皆 (Tất cả)',
    'Các bậc thang nối tiếp nhau (阝) đi lên các TẦNG lầu -> Giai.',
    [['一階', 'いっかい', 'Tầng 1'], ['三階', 'さんがい', 'Tầng 3'], ['何階', 'なんがい', 'Tầng mấy']],
  ],
  [
    '回', 'Hồi', 'カイ', 'まわ(る)', 'Lần, vòng quay', 'Tầng, Lần & Ly chén',
    '囗 (Vòng ngoài) + 口 (Vòng trong)',
    'Vòng tròn xoáy lặp lại nhiều vòng -> số LẦN (Hồi).',
    [['一回', 'いっかい', '1 lần'], ['三回', 'さんかい', '3 lần'], ['何回', 'なんかい', 'Mấy lần']],
  ],
  [
    '杯', 'Bôi', 'ハイ', 'さかずき', 'Ly, tách, chén, bát', 'Tầng, Lần & Ly chén',
    '木 (Gỗ) + 不 (Bất)',
    'Chiếc chén gỗ (木) dùng để uống trà, rượu -> lượng từ đếm LY, BÁT (杯).',
    [['一杯', 'いっぱい', '1 ly/bát'], ['三杯', 'さんばい', '3 ly'], ['何杯', 'なんばい', 'Mấy ly']],
  ],
]

const COUNTER_KANJI_GROUPS: [string, string[]][] = [
  ['Số cơ bản & Số lớn', ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '百', '千', '万']],
  ['Số thứ tự & Đếm vật', ['番', '個', '本', '枚', '冊', '台', '匹']],
  ['Đếm người & Tuổi', ['人', '歳']],
  ['Giờ, Ngày, Tháng, Năm', ['時', '分', '半', '日', '月', '年', '週']],
  ['Tầng, Lần, Ly & Tiền', ['階', '回', '杯', '円']],
]

const lookup = new Map<string, KanjiItem>()
for (const item of buildKanjiItems('c-base', [
  ...N5_KANJI_PART1_RAW,
  ...N5_KANJI_PART2_RAW,
  ...EXTRA_COUNTER_KANJI,
])) {
  lookup.set(item.kanji, item)
}

const counterKanjiItems: KanjiItem[] = []
let idx = 1
for (const [cat, chars] of COUNTER_KANJI_GROUPS) {
  for (const ch of chars) {
    const found = lookup.get(ch)
    if (found) {
      counterKanjiItems.push({
        ...found,
        id: `kanji-counters-${idx++}`,
        category: cat,
      })
    }
  }
}

export const KANJI_COUNTERS_DECK: KanjiDeck = {
  id: 'kanji-so-dem-luong-tu',
  topicId: 'so-dem-luong-tu-n5',
  title: '33 Chữ Kanji Số Đếm & Lượng Từ',
  level: 'JLPT N5',
  description:
    'Tổng hợp 33 chữ Kanji cốt lõi về số đếm, số thứ tự, lượng từ đếm vật, người, tuổi, giờ phút, ngày tháng, tầng lầu và tiền tệ.',
  accentColor: '#0D9488',
  items: counterKanjiItems,
}
