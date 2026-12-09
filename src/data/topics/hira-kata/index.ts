import type { Lesson, Topic, VocabItem } from '../../../types/vocab'

export type KanaScript = 'hiragana' | 'katakana'
export type KanaGroup = 'basic' | 'dakuten' | 'yoon'

export interface KanaChar {
  id: string
  kana: string
  counterpart: string
  romaji: string
  /** Alternative accepted romaji spellings for typing quiz (e.g. si/shi, ti/chi, hu/fu) */
  altRomaji?: string[]
  script: KanaScript
  group: KanaGroup
  rowId: string
  rowLabel: string
  /** 0..4 for a,i,u,e,o (basic/dakuten) or 0..2 for ya,yu,yo (yoon) */
  colIndex: number
  sampleWord: string
  sampleReading: string
  sampleMeaning: string
  mnemonic?: string
}

export interface KanaRowMeta {
  rowId: string
  labelHira: string
  labelKata: string
  romaji: string
  group: KanaGroup
}

export const KANA_ROWS: KanaRowMeta[] = [
  // Basic (Gojūon - 46)
  { rowId: 'a', labelHira: 'あ', labelKata: 'ア', romaji: 'a', group: 'basic' },
  { rowId: 'ka', labelHira: 'か', labelKata: 'カ', romaji: 'ka', group: 'basic' },
  { rowId: 'sa', labelHira: 'さ', labelKata: 'サ', romaji: 'sa', group: 'basic' },
  { rowId: 'ta', labelHira: 'た', labelKata: 'タ', romaji: 'ta', group: 'basic' },
  { rowId: 'na', labelHira: 'な', labelKata: 'ナ', romaji: 'na', group: 'basic' },
  { rowId: 'ha', labelHira: 'は', labelKata: 'ハ', romaji: 'ha', group: 'basic' },
  { rowId: 'ma', labelHira: 'ま', labelKata: 'マ', romaji: 'ma', group: 'basic' },
  { rowId: 'ya', labelHira: 'や', labelKata: 'ヤ', romaji: 'ya', group: 'basic' },
  { rowId: 'ra', labelHira: 'ら', labelKata: 'ラ', romaji: 'ra', group: 'basic' },
  { rowId: 'wa', labelHira: 'わ・ん', labelKata: 'ワ・ン', romaji: 'wa-n', group: 'basic' },
  // Dakuten & Handakuten (25)
  { rowId: 'ga', labelHira: 'が', labelKata: 'ガ', romaji: 'ga', group: 'dakuten' },
  { rowId: 'za', labelHira: 'ざ', labelKata: 'ザ', romaji: 'za', group: 'dakuten' },
  { rowId: 'da', labelHira: 'だ', labelKata: 'ダ', romaji: 'da', group: 'dakuten' },
  { rowId: 'ba', labelHira: 'ば', labelKata: 'バ', romaji: 'ba', group: 'dakuten' },
  { rowId: 'pa', labelHira: 'ぱ', labelKata: 'パ', romaji: 'pa', group: 'dakuten' },
  // Yōon (Combinations - 33)
  { rowId: 'kya', labelHira: 'きゃ', labelKata: 'キャ', romaji: 'kya', group: 'yoon' },
  { rowId: 'sha', labelHira: 'しゃ', labelKata: 'シャ', romaji: 'sha', group: 'yoon' },
  { rowId: 'cha', labelHira: 'ちゃ', labelKata: 'チャ', romaji: 'cha', group: 'yoon' },
  { rowId: 'nya', labelHira: 'にゃ', labelKata: 'ニャ', romaji: 'nya', group: 'yoon' },
  { rowId: 'hya', labelHira: 'ひゃ', labelKata: 'ヒャ', romaji: 'hya', group: 'yoon' },
  { rowId: 'mya', labelHira: 'みゃ', labelKata: 'ミャ', romaji: 'mya', group: 'yoon' },
  { rowId: 'rya', labelHira: 'りゃ', labelKata: 'リャ', romaji: 'rya', group: 'yoon' },
  { rowId: 'gya', labelHira: 'ぎゃ', labelKata: 'ギャ', romaji: 'gya', group: 'yoon' },
  { rowId: 'ja', labelHira: 'じゃ', labelKata: 'ジャ', romaji: 'ja', group: 'yoon' },
  { rowId: 'bya', labelHira: 'びゃ', labelKata: 'ビャ', romaji: 'bya', group: 'yoon' },
  { rowId: 'pya', labelHira: 'ぴゃ', labelKata: 'ピャ', romaji: 'pya', group: 'yoon' },
]

// Tuple: [hira, kata, romaji, group, rowId, colIndex, sampleHira, sampleKata, meaning, mnemonic?, altRomaji?]
type RawKanaTuple = [
  string,
  string,
  string,
  KanaGroup,
  string,
  number,
  string,
  string,
  string,
  string?,
  string[]?,
]

const RAW_KANA: RawKanaTuple[] = [
  // === BASIC (46) ===
  // a-row
  ['あ', 'ア', 'a', 'basic', 'a', 0, 'あめ', 'アイス', 'mưa / kem', 'Giống quả táo (Apple) có cuống ở trên'],
  ['い', 'イ', 'i', 'basic', 'a', 1, 'いぬ', 'イス', 'chó / ghế', 'Hai nét song song như chữ "i" đôi'],
  ['う', 'ウ', 'u', 'basic', 'a', 2, 'うみ', 'ウール', 'biển / len', 'Nét cong giống hình người cúi đầu nói "ư"'],
  ['え', 'エ', 'e', 'basic', 'a', 3, 'えき', 'エレベーター', 'ga tàu / thang máy', 'Giống chữ Z cách điệu hay người đang chạy'],
  ['お', 'オ', 'o', 'basic', 'a', 4, 'おちゃ', 'オレンジ', 'trà / cam', 'Vòng tròn bụng to như chữ "o"'],
  // ka-row
  ['か', 'カ', 'ka', 'basic', 'ka', 0, 'かさ', 'カメラ', 'ô (dù) / máy ảnh', 'Giống lưỡi dao cắt (Ka-tana)'],
  ['き', 'キ', 'ki', 'basic', 'ka', 1, 'きって', 'キッチン', 'tem thư / nhà bếp', 'Giống chiếc chìa khóa (Key)'],
  ['く', 'ク', 'ku', 'basic', 'ka', 2, 'くつ', 'クラス', 'giày / lớp học', 'Giống mỏ chim cúc-cu (<)'],
  ['け', 'ケ', 'ke', 'basic', 'ka', 3, 'けさ', 'ケーキ', 'sáng nay / bánh kem', 'Giống cánh cửa két sắt mở hé'],
  ['こ', 'コ', 'ko', 'basic', 'ka', 4, 'こども', 'コーヒー', 'trẻ em / cà phê', 'Hai nét ngang như 2 đồng xu (Coin)'],
  // sa-row
  ['さ', 'サ', 'sa', 'basic', 'sa', 0, 'さかな', 'サラダ', 'cá / salad', 'Ngược với き, chỉ có 1 nét ngang'],
  ['し', 'シ', 'shi', 'basic', 'sa', 1, 'しろ', 'シャツ', 'màu trắng / áo sơ mi', 'Giống chiếc lưỡi câu cá (S-hi)', ['si']],
  ['す', 'ス', 'su', 'basic', 'sa', 2, 'すし', 'スーパー', 'sushi / siêu thị', 'Nét xoắn xuống như sợi mì Soba/Sushi'],
  ['せ', 'セ', 'se', 'basic', 'sa', 3, 'せんせい', 'セーター', 'giáo viên / áo len', 'Giống người ngồi trên ghế (Seat)'],
  ['そ', 'ソ', 'so', 'basic', 'sa', 4, 'そら', 'ソファ', 'bầu trời / ghế sofa', 'Nét ziczac như đường khâu (Sew)'],
  // ta-row
  ['た', 'タ', 'ta', 'basic', 'ta', 0, 'たまご', 'タクシー', 'trứng / taxi', 'Nhìn giống chữ "ta" viết liền'],
  ['ち', 'チ', 'chi', 'basic', 'ta', 1, 'ちず', 'チーズ', 'bản đồ / phô mai', 'Giống số 5 — 5 ngón tay "chi"', ['ti']],
  ['つ', 'ツ', 'tsu', 'basic', 'ta', 2, 'つき', 'ツアー', 'mặt trăng / tour du lịch', 'Giống con sóng thần (Tsunami)', ['tu']],
  ['て', 'テ', 'te', 'basic', 'ta', 3, 'てがみ', 'テレビ', 'thư / tivi', 'Giống lòng bàn tay (Te = tay)'],
  ['と', 'ト', 'to', 'basic', 'ta', 4, 'とけい', 'トイレ', 'đồng hồ / nhà vệ sinh', 'Giống ngón chân cái (Toe)'],
  // na-row
  ['な', 'ナ', 'na', 'basic', 'na', 0, 'なつ', 'ナイフ', 'mùa hè / dao', 'Nút thắt chữ thập bên trái'],
  ['に', 'ニ', 'ni', 'basic', 'na', 1, 'にく', 'ニュース', 'thịt / tin tức', 'Giống đầu gối (Knee) có 2 vạch ngang'],
  ['ぬ', 'ヌ', 'nu', 'basic', 'na', 2, 'ぬの', 'ヌードル', 'vải / mì', 'Cuộn tròn như sợi mì (Noodles)'],
  ['ね', 'ネ', 'ne', 'basic', 'na', 3, 'ねこ', 'ネクタイ', 'mèo / cà vạt', 'Đuôi mèo cuộn lại (Neko = mèo)'],
  ['の', 'ノ', 'no', 'basic', 'na', 4, 'のみもの', 'ノート', 'đồ uống / vở', 'Giống biển báo cấm "No"'],
  // ha-row
  ['は', 'ハ', 'ha', 'basic', 'ha', 0, 'はな', 'ハンバーガー', 'hoa / hamburger', 'Chữ H có cái nút cười "ha ha"'],
  ['ひ', 'ヒ', 'hi', 'basic', 'ha', 1, 'ひと', 'ヒント', 'người / gợi ý', 'Giống miệng đang cười "hi hi"'],
  ['ふ', 'フ', 'fu', 'basic', 'ha', 2, 'ふね', 'フォーク', 'thuyền / nĩa', 'Giống ngọn núi Phú Sĩ (Mt. Fuji)', ['hu']],
  ['へ', 'ヘ', 'he', 'basic', 'ha', 3, 'へや', 'ヘルメット', 'căn phòng / mũ bảo hiểm', 'Giống mũi tên hướng lên (Hiragana & Katakana giống nhau!)'],
  ['ほ', 'ホ', 'ho', 'basic', 'ha', 4, 'ほん', 'ホテル', 'sách / khách sạn', 'Giống は nhưng đội thêm chiếc mũ ngang ở trên'],
  // ma-row
  ['ま', 'マ', 'ma', 'basic', 'ma', 0, 'まど', 'マスク', 'cửa sổ / khẩu trang', 'Hai nét ngang xuyên qua cột buồm (Mast)'],
  ['み', 'ミ', 'mi', 'basic', 'ma', 1, 'みず', 'ミルク', 'nước / sữa', 'Giống số 21 — "mi" 21 tuổi'],
  ['む', 'ム', 'mu', 'basic', 'ma', 2, 'むし', 'ムード', 'côn trùng / tâm trạng', 'Giống mặt chú bò kêu "muuu"'],
  ['め', 'メ', 'me', 'basic', 'ma', 3, 'めがね', 'メモ', 'kính mắt / ghi chú', 'Giống đôi mắt (Me = mắt), không có vòng đuôi như ぬ'],
  ['も', 'モ', 'mo', 'basic', 'ma', 4, 'もり', 'モデル', 'rừng / người mẫu', 'Lưỡi câu し có thêm 2 nét ngang để câu nhiều hơn (More)'],
  // ya-row
  ['や', 'ヤ', 'ya', 'basic', 'ya', 0, 'やま', 'ヤシ', 'núi / cây dừa', 'Giống đầu chú bò Tây Tạng (Yak)'],
  ['ゆ', 'ユ', 'yu', 'basic', 'ya', 2, 'ゆき', 'ユニフォーム', 'tuyết / đồng phục', 'Giống chú cá đang bơi'],
  ['よ', 'ヨ', 'yo', 'basic', 'ya', 4, 'よる', 'ヨガ', 'ban đêm / yoga', 'Giống cái móc câu có tay cầm'],
  // ra-row
  ['ら', 'ラ', 'ra', 'basic', 'ra', 0, 'らいねん', 'ラーメン', 'năm sau / mì ramen', 'Giống số 5 có chấm ở trên'],
  ['り', 'リ', 'ri', 'basic', 'ra', 1, 'りんご', 'リスト', 'táo / danh sách', 'Hai nét thẳng đứng như bờ sông (River)'],
  ['る', 'ル', 'ru', 'basic', 'ra', 2, 'るす', 'ルール', 'vắng nhà / quy tắc', 'Giống số 3 có vòng tròn ở cuối (như chiếc nhẫn Ruby)'],
  ['れ', 'レ', 're', 'basic', 'ra', 3, 'れいぞうこ', 'レストラン', 'tủ lạnh / nhà hàng', 'Đuôi hất ra ngoài (khác với ね có vòng tròn)'],
  ['ろ', 'ロ', 'ro', 'basic', 'ra', 4, 'ろく', 'ロボット', 'số 6 / robot', 'Giống る nhưng không có vòng tròn ở cuối'],
  // wa-n row
  ['わ', 'ワ', 'wa', 'basic', 'wa', 0, 'わたし', 'ワイン', 'tôi / rượu vang', 'Bụng tròn giống thiên nga (s-wa-n)'],
  ['を', 'ヲ', 'wo', 'basic', 'wa', 4, 'ほんを よむ', 'ヲタク', 'trợ từ を / otaku', 'Trợ từ đánh dấu tân ngữ (thường đọc là "o")', ['o']],
  ['ん', 'ン', 'n', 'basic', 'wa', 2, 'にほん', 'パン', 'Nhật Bản / bánh mì', 'Giống chữ "n" viết tay!', ['nn']],

  // === DAKUTEN & HANDAKUTEN (25) ===
  // ga-row
  ['が', 'ガ', 'ga', 'dakuten', 'ga', 0, 'がっこう', 'ガス', 'trường học / khí gas', 'か + tenten (゛) → ga'],
  ['ぎ', 'ギ', 'gi', 'dakuten', 'ga', 1, 'ぎんこう', 'ギター', 'ngân hàng / đàn guitar', 'き + tenten (゛) → gi'],
  ['ぐ', 'グ', 'gu', 'dakuten', 'ga', 2, 'ぐあい', 'グループ', 'tình trạng / nhóm', 'く + tenten (゛) → gu'],
  ['げ', 'ゲ', 'ge', 'dakuten', 'ga', 3, 'げんき', 'ゲーム', 'khỏe mạnh / trò chơi', 'け + tenten (゛) → ge'],
  ['ご', 'ゴ', 'go', 'dakuten', 'ga', 4, 'ごはん', 'ゴルフ', 'cơm / golf', 'こ + tenten (゛) → go'],
  // za-row
  ['ざ', 'ザ', 'za', 'dakuten', 'za', 0, 'ざっし', 'デザイン', 'tạp chí / thiết kế', 'さ + tenten (゛) → za'],
  ['じ', 'ジ', 'ji', 'dakuten', 'za', 1, 'じかん', 'ジュース', 'thời gian / nước ép', 'し + tenten (゛) → ji', ['zi']],
  ['ず', 'ズ', 'zu', 'dakuten', 'za', 2, 'ちず', 'ズボン', 'bản đồ / quần dài', 'す + tenten (゛) → zu'],
  ['ぜ', 'ゼ', 'ze', 'dakuten', 'za', 3, 'ぜんぶ', 'ゼロ', 'toàn bộ / số 0', 'せ + tenten (゛) → ze'],
  ['ぞ', 'ゾ', 'zo', 'dakuten', 'za', 4, 'かぞく', 'リゾート', 'gia đình / khu nghỉ dưỡng', 'そ + tenten (゛) → zo'],
  // da-row
  ['だ', 'ダ', 'da', 'dakuten', 'da', 0, 'だいがく', 'ダンス', 'đại học / khiêu vũ', 'た + tenten (゛) → da'],
  ['ぢ', 'ヂ', 'ji', 'dakuten', 'da', 1, 'はなぢ', 'チヂミ', 'chảy máu cam / bánh xèo Hàn', 'ち + tenten (゛) → ji (hiếm dùng)', ['di', 'dji']],
  ['づ', 'ヅ', 'zu', 'dakuten', 'da', 2, 'つづく', 'カンヅメ', 'tiếp tục / đồ hộp', 'つ + tenten (゛) → zu (hiếm dùng)', ['du', 'dzu']],
  ['で', 'デ', 'de', 'dakuten', 'da', 3, 'でんしゃ', 'デパート', 'tàu điện / trung tâm thương mại', 'て + tenten (゛) → de'],
  ['ど', 'ド', 'do', 'dakuten', 'da', 4, 'どようび', 'ドア', 'thứ Bảy / cửa', 'と + tenten (゛) → do'],
  // ba-row
  ['ば', 'バ', 'ba', 'dakuten', 'ba', 0, 'ばんごはん', 'バス', 'bữa tối / xe buýt', 'は + tenten (゛) → ba'],
  ['び', 'ビ', 'bi', 'dakuten', 'ba', 1, 'びょういん', 'ビール', 'bệnh viện / bia', 'ひ + tenten (゛) → bi'],
  ['ぶ', 'ブ', 'bu', 'dakuten', 'ba', 2, 'ぶたにく', 'ブログ', 'thịt heo / blog', 'ふ + tenten (゛) → bu'],
  ['べ', 'ベ', 'be', 'dakuten', 'ba', 3, 'べんきょう', 'ベッド', 'học tập / giường', 'へ + tenten (゛) → be'],
  ['ぼ', 'ボ', 'bo', 'dakuten', 'ba', 4, 'ぼうし', 'ボール', 'mũ / quả bóng', 'ほ + tenten (゛) → bo'],
  // pa-row
  ['ぱ', 'パ', 'pa', 'dakuten', 'pa', 0, 'いっぱい', 'パン', 'đầy / bánh mì', 'は + maru (゜) → pa'],
  ['ぴ', 'ピ', 'pi', 'dakuten', 'pa', 1, 'えんぴつ', 'ピザ', 'bút chì / pizza', 'ひ + maru (゜) → pi'],
  ['ぷ', 'プ', 'pu', 'dakuten', 'pa', 2, 'きっぷ', 'プール', 'vé tàu / hồ bơi', 'ふ + maru (゜) → pu'],
  ['ぺ', 'ペ', 'pe', 'dakuten', 'pa', 3, 'ぺらぺら', 'ペン', 'trôi chảy / bút mực', 'へ + maru (゜) → pe'],
  ['ぽ', 'ポ', 'po', 'dakuten', 'pa', 4, 'さんぽ', 'ポスト', 'đi dạo / hòm thư', 'ほ + maru (゜) → po'],

  // === YŌON / COMBINATIONS (33) ===
  // kya
  ['きゃ', 'キャ', 'kya', 'yoon', 'kya', 0, 'おきゃくさん', 'キャンプ', 'khách hàng / cắm trại'],
  ['きゅ', 'キュ', 'kyu', 'yoon', 'kya', 1, 'きゅう', 'キュー', 'số 9 / hàng chờ'],
  ['きょ', 'キョ', 'kyo', 'yoon', 'kya', 2, 'きょう', 'キョウト', 'hôm nay / Kyoto'],
  // sha
  ['しゃ', 'シャ', 'sha', 'yoon', 'sha', 0, 'しゃしん', 'シャツ', 'ảnh chụp / áo sơ mi', undefined, ['sya']],
  ['しゅ', 'シュ', 'shu', 'yoon', 'sha', 1, 'しゅみ', 'シューズ', 'sở thích / giày', undefined, ['syu']],
  ['しょ', 'ショ', 'sho', 'yoon', 'sha', 2, 'しょくどう', 'ショップ', 'nhà ăn / cửa hàng', undefined, ['syo']],
  // cha
  ['ちゃ', 'チャ', 'cha', 'yoon', 'cha', 0, 'おちゃ', 'チャンス', 'trà / cơ hội', undefined, ['tya']],
  ['ちゅ', 'チュ', 'chu', 'yoon', 'cha', 1, 'ちゅうごく', 'チューリップ', 'Trung Quốc / hoa tulip', undefined, ['tyu']],
  ['ちょ', 'チョ', 'cho', 'yoon', 'cha', 2, 'ちょっと', 'チョコレート', 'một chút / sô-cô-la', undefined, ['tyo']],
  // nya
  ['にゃ', 'ニャ', 'nya', 'yoon', 'nya', 0, 'にゃんこ', 'ニャー', 'mèo con / tiếng mèo kêu'],
  ['にゅ', 'ニュ', 'nyu', 'yoon', 'nya', 1, 'ぎゅうにゅう', 'ニュース', 'sữa bò / tin tức'],
  ['にょ', 'ニョ', 'nyo', 'yoon', 'nya', 2, 'にょうぼう', 'ニョッキ', 'vợ / mì gnocchi'],
  // hya
  ['ひゃ', 'ヒャ', 'hya', 'yoon', 'hya', 0, 'ひゃく', 'ヒャク', 'một trăm (100)'],
  ['ひゅ', 'ヒュ', 'hyu', 'yoon', 'hya', 1, 'ひゅうが', 'ヒューマン', 'Hyuga / con người'],
  ['ひょ', 'ヒョ', 'hyo', 'yoon', 'hya', 2, 'ひょう', 'ヒョウ', 'bảng biểu / con báo'],
  // mya
  ['みゃ', 'ミャ', 'mya', 'yoon', 'mya', 0, 'みゃく', 'ミャンマー', 'mạch đập / Myanmar'],
  ['みゅ', 'ミュ', 'myu', 'yoon', 'mya', 1, 'みゅーじっく', 'ミュージック', 'âm nhạc'],
  ['みょ', 'ミョ', 'myo', 'yoon', 'mya', 2, 'みょうじ', 'ミョウガ', 'họ (tên) / gừng Nhật'],
  // rya
  ['りゃ', 'リャ', 'rya', 'yoon', 'rya', 0, 'りゃくご', 'リャマ', 'từ viết tắt / lạc đà llama'],
  ['りゅ', 'リュ', 'ryu', 'yoon', 'rya', 1, 'りゅうがくせい', 'リュック', 'du học sinh / ba lô'],
  ['りょ', 'リョ', 'ryo', 'yoon', 'rya', 2, 'りょこう', 'リョコウ', 'du lịch'],
  // gya
  ['ぎゃ', 'ギャ', 'gya', 'yoon', 'gya', 0, 'ぎゃく', 'ギャラリー', 'ngược lại / phòng trưng bày'],
  ['ぎゅ', 'ギュ', 'gyu', 'yoon', 'gya', 1, 'ぎゅうにく', 'ギュウ', 'thịt bò'],
  ['ぎょ', 'ギョ', 'gyo', 'yoon', 'gya', 2, 'じゅぎょう', 'ギョーザ', 'giờ học / há cảo'],
  // ja
  ['じゃ', 'ジャ', 'ja', 'yoon', 'ja', 0, 'じゃがいも', 'ジャズ', 'khoai tây / nhạc jazz', undefined, ['zya', 'jya']],
  ['じゅ', 'ジュ', 'ju', 'yoon', 'ja', 1, 'じゅう', 'ジュース', 'số 10 / nước ép', undefined, ['zyu', 'jyu']],
  ['じょ', 'ジョ', 'jo', 'yoon', 'ja', 2, 'じょうず', 'ジョギング', 'giỏi / chạy bộ', undefined, ['zyo', 'jyo']],
  // bya
  ['びゃ', 'ビャ', 'bya', 'yoon', 'bya', 0, 'さんびゃく', 'ビャクヤ', '300 / đêm trắng'],
  ['びゅ', 'ビュ', 'byu', 'yoon', 'bya', 1, 'びゅー', 'ビュッフェ', 'tầm nhìn / tiệc buffet'],
  ['びょ', 'ビョ', 'byo', 'yoon', 'bya', 2, 'びょういん', 'ビョウ', 'bệnh viện / giây'],
  // pya
  ['ぴゃ', 'ピャ', 'pya', 'yoon', 'pya', 0, 'ろっぴゃく', 'ピャオ', '600'],
  ['ぴゅ', 'ピュ', 'pyu', 'yoon', 'pya', 1, 'こんぴゅーた', 'コンピュータ', 'máy tính'],
  ['ぴょ', 'ピョ', 'pyo', 'yoon', 'pya', 2, 'はっぴょう', 'ピョン', 'phát biểu / nhảy bật'],
]

const ROW_LABEL_MAP = new Map(KANA_ROWS.map((r) => [r.rowId, r]))

export const HIRAGANA_CHARS: KanaChar[] = RAW_KANA.map((row) => {
  const [hira, kata, romaji, group, rowId, colIndex, sampleHira, , meaning, mnemonic, altRomaji] = row
  const meta = ROW_LABEL_MAP.get(rowId)
  return {
    id: `hira-${group}-${rowId}-${colIndex}`,
    kana: hira,
    counterpart: kata,
    romaji,
    altRomaji,
    script: 'hiragana',
    group,
    rowId,
    rowLabel: meta ? `Hàng ${meta.labelHira}` : rowId,
    colIndex,
    sampleWord: sampleHira,
    sampleReading: sampleHira,
    sampleMeaning: meaning.split(' / ')[0] ?? meaning,
    mnemonic,
  }
})

export const KATAKANA_CHARS: KanaChar[] = RAW_KANA.map((row) => {
  const [hira, kata, romaji, group, rowId, colIndex, , sampleKata, meaning, mnemonic, altRomaji] = row
  const meta = ROW_LABEL_MAP.get(rowId)
  const meanings = meaning.split(' / ')
  return {
    id: `kata-${group}-${rowId}-${colIndex}`,
    kana: kata,
    counterpart: hira,
    romaji,
    altRomaji,
    script: 'katakana',
    group,
    rowId,
    rowLabel: meta ? `Hàng ${meta.labelKata}` : rowId,
    colIndex,
    sampleWord: sampleKata,
    sampleReading: sampleKata,
    sampleMeaning: meanings[1] ?? meanings[0] ?? meaning,
    mnemonic,
  }
})

export const ALL_KANA_CHARS: KanaChar[] = [...HIRAGANA_CHARS, ...KATAKANA_CHARS]

function kanaToVocabItems(chars: KanaChar[]): VocabItem[] {
  return chars.map((c) => ({
    id: c.id,
    kanji: c.kana,
    hiragana: `${c.kana} (${c.romaji})`,
    meaning: `${c.romaji.toUpperCase()} — ${c.sampleWord} (${c.sampleMeaning})`,
    sticker: 'fluent-emoji-flat:memo',
    example: {
      japanese: c.sampleWord,
      reading: c.sampleReading,
      vietnamese: c.sampleMeaning,
      grammarPoint: c.script === 'hiragana' ? 'Hiragana' : 'Katakana',
    },
  }))
}

const KANA_LESSONS: Lesson[] = [
  {
    id: 'hira-kata-hiragana-basic',
    lessonNumber: 1,
    title: 'Hiragana Cơ bản (Gojūon)',
    subtitle: '46 chữ cái Hiragana nền tảng',
    grammar: [],
    vocab: kanaToVocabItems(HIRAGANA_CHARS.filter((c) => c.group === 'basic')),
  },
  {
    id: 'hira-kata-hiragana-dakuten',
    lessonNumber: 2,
    title: 'Hiragana Biến âm (Dakuten & Handakuten)',
    subtitle: '25 chữ cái âm đục & bán đục',
    grammar: [],
    vocab: kanaToVocabItems(HIRAGANA_CHARS.filter((c) => c.group === 'dakuten')),
  },
  {
    id: 'hira-kata-hiragana-yoon',
    lessonNumber: 3,
    title: 'Hiragana Ảo âm (Yōon)',
    subtitle: '33 âm ghép với ゃ・ゅ・ょ',
    grammar: [],
    vocab: kanaToVocabItems(HIRAGANA_CHARS.filter((c) => c.group === 'yoon')),
  },
  {
    id: 'hira-kata-katakana-basic',
    lessonNumber: 4,
    title: 'Katakana Cơ bản (Gojūon)',
    subtitle: '46 chữ cái Katakana nền tảng',
    grammar: [],
    vocab: kanaToVocabItems(KATAKANA_CHARS.filter((c) => c.group === 'basic')),
  },
  {
    id: 'hira-kata-katakana-dakuten',
    lessonNumber: 5,
    title: 'Katakana Biến âm (Dakuten & Handakuten)',
    subtitle: '25 chữ cái âm đục & bán đục',
    grammar: [],
    vocab: kanaToVocabItems(KATAKANA_CHARS.filter((c) => c.group === 'dakuten')),
  },
  {
    id: 'hira-kata-katakana-yoon',
    lessonNumber: 6,
    title: 'Katakana Ảo âm (Yōon)',
    subtitle: '33 âm ghép với ャ・ュ・ョ',
    grammar: [],
    vocab: kanaToVocabItems(KATAKANA_CHARS.filter((c) => c.group === 'yoon')),
  },
]

export const HIRA_KATA_TOPIC: Topic = {
  id: 'hira-kata',
  title: 'Hiragana & Katakana',
  subtitle: 'Bảng chữ cái Hiragana & Katakana — 208 ký tự (Review • Study • Quiz • Match)',
  level: 'Kana',
  description:
    'Học và luyện phản xạ trọn bộ bảng chữ cái Hiragana & Katakana (Cơ bản, Biến âm, Ảo âm) theo phong cách hirakata.io: Bảng tổng quan tương tác, Flashcards 3D, Trắc nghiệm & Gõ Romaji, Ghép cặp Match.',
  sticker: 'fluent-emoji-flat:books',
  accentColor: '#D94F3D',
  hideKanji: true,
  isKanaStudio: true,
  lessons: KANA_LESSONS,
}
