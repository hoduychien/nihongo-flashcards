import type { GrammarExercise } from '../../utils/sentenceBuilder'

type RawKanaEx = [
  lessonNumber: number,
  vietnamese: string,
  chunks: string[],
  grammarPoint: string,
  explanation: string,
]

// Pure Hiragana & Katakana beginner sentence-building exercises
const RAW_HIRA_KATA: RawKanaEx[] = [
  // Lesson 1: Hiragana Cơ bản
  [1, 'Tôi là học sinh.', ['わたし', 'は', 'せいと', 'です'], 'Hiragana cơ bản · N は N です', 'Trợ từ chủ đề は đọc là "wa" (わ).'],
  [1, 'Đây là quả táo đỏ.', ['これ', 'は', 'あかい', 'りんご', 'です'], 'Hiragana cơ bản · これ は', 'あかい = màu đỏ; りんご = quả táo.'],
  [1, 'Tôi thích hoa anh đào.', ['わたし', 'は', 'さくら', 'が', 'すきです'], 'Hiragana cơ bản · ～が すきです', 'さくら = hoa anh đào; すき = thích.'],
  [1, 'Bầu trời hôm nay rất xanh.', ['きょう', 'の', 'そら', 'は', 'あおい', 'です'], 'Hiragana cơ bản · N の N', 'そら = bầu trời; あおい = màu xanh da trời.'],
  [1, 'Con chó và con mèo đang ở đây.', ['いぬ', 'と', 'ねこ', 'が', 'ここに', 'います'], 'Hiragana cơ bản · N1 と N2', 'いぬ = chó, ねこ = mèo, と = và.'],

  // Lesson 2: Hiragana Biến âm (Dakuten & Handakuten)
  [2, 'Tôi uống nước mỗi ngày.', ['まいにち', 'みず', 'を', 'のみます'], 'Biến âm (ず) · N を のみます', 'みず (nước) có âm đục ず; を đánh dấu tân ngữ.'],
  [2, 'Tôi đi đến trường đại học.', ['わたし', 'は', 'だいがく', 'へ', 'いきます'], 'Biến âm (だ・が) · ～へ いきます', 'だいがく = đại học (có âm đục だ và が).'],
  [2, 'Buổi tối tôi ăn cơm ngon.', ['よる', 'おいしい', 'ごはん', 'を', 'たべます'], 'Biến âm (ご・べ) · N を たべます', 'ごはん (cơm), たべます (ăn).'],
  [2, 'Chiếc cặp này là của bạn.', ['この', 'かばん', 'は', 'あなた', 'の', 'です'], 'Biến âm (ば) · この N', 'かばん = cặp/túi xách.'],
  [2, 'Tôi có cây bút chì màu trắng.', ['しろい', 'えんぴつ', 'が', 'あります'], 'Bán đục (ぴ) · N が あります', 'えんぴつ = bút chì (có bán đục ぴ).'],

  // Lesson 3: Hiragana Ảo âm (Yōon: ゃ・ゅ・ょ)
  [3, 'Tôi học tiếng Nhật ở thư viện.', ['としょかん', 'で', 'にほんご', 'を', 'べんきょうします'], 'Ảo âm (しょ・きょ)', 'としょかん (thư viện), べんきょう (học tập).'],
  [3, 'Sở thích của tôi là chụp ảnh.', ['しゅみ', 'は', 'しゃしん', 'です'], 'Ảo âm (しゅ・しゃ)', 'しゅみ (sở thích), しゃしん (ảnh).'],
  [3, 'Hôm nay tôi uống sữa tươi.', ['きょう', 'ぎゅうにゅう', 'を', 'のみます'], 'Ảo âm (きょ・ぎゅ・にゅ)', 'きょう (hôm nay), ぎゅうにゅう (sữa tươi).'],
  [3, 'Bệnh viện nằm ở gần nhà ga.', ['びょういん', 'は', 'えき', 'の', 'ちかくです'], 'Ảo âm (びょ)', 'びょういん = bệnh viện.'],
  [3, 'Chủ nhật tuần này tôi đi Kyoto.', ['こんしゅう', 'きょうと', 'へ', 'いきます'], 'Ảo âm (しゅ・きょ)', 'こんしゅう (tuần này), きょうと (Kyoto).'],

  // Lesson 4: Katakana Cơ bản
  [4, 'Tôi uống cà phê nóng mỗi sáng.', ['まいあさ', 'コーヒー', 'を', 'のみます'], 'Katakana cơ bản (コーヒー)', 'コーヒー = cà phê (dấu ー kéo dài nguyên âm).'],
  [4, 'Tôi thích ăn kem và bánh ngọt.', ['アイスクリーム', 'と', 'ケーキ', 'が', 'すきです'], 'Katakana cơ bản (ケーキ)', 'アイスクリーム (kem), ケーキ (bánh kem).'],
  [4, 'Chiếc máy ảnh này rất mới.', ['この', 'カメラ', 'は', 'あたらしい', 'です'], 'Katakana cơ bản (カメラ)', 'カメラ = máy ảnh.'],
  [4, 'Tôi xem tivi cùng gia đình.', ['かぞく', 'と', 'テレビ', 'を', 'みます'], 'Katakana cơ bản (テレビ)', 'テレビ = tivi.'],
  [4, 'Đây là khách sạn lớn.', ['これ', 'は', 'おおきい', 'ホテル', 'です'], 'Katakana cơ bản (ホテル)', 'ホテル = khách sạn.'],

  // Lesson 5 & 6: Katakana Biến âm & Ảo âm
  [5, 'Tôi đi làm bằng xe buýt.', ['バス', 'で', 'かいしゃ', 'へ', 'いきます'], 'Katakana biến âm (バ)', 'バス = xe buýt.'],
  [5, 'Tôi ăn bánh mì và uống nước cam.', ['パン', 'を', 'たべて', 'ジュース', 'を', 'のみます'], 'Katakana bán đục & ảo âm (パ・ジュ)', 'パン (bánh mì), ジュース (nước ép).'],
  [5, 'Tôi học tiếng Nhật bằng máy tính.', ['パソコン', 'で', 'にほんご', 'を', 'べんきょうします'], 'Katakana bán đục (パ)', 'パソコン = máy tính cá nhân.'],
  [6, 'Chiếc áo sơ mi này màu xanh.', ['この', 'シャツ', 'は', 'あおい', 'です'], 'Katakana ảo âm (シャ)', 'シャツ = áo sơ mi.'],
  [6, 'Sở thích của tôi là chơi bóng đá.', ['しゅみ', 'は', 'サッカー', 'です'], 'Katakana âm ngắt (ッ)', 'サッカー = bóng đá (ッ tạo âm ngắt kéo dài phụ âm k).'],
]

export const HIRA_KATA_GRAMMAR_EXERCISES: GrammarExercise[] = RAW_HIRA_KATA.map(
  ([lessonNumber, vietnamese, chunks, grammarPoint, explanation], idx) => ({
    id: `curated-hirakata-l${lessonNumber}-${idx + 1}`,
    topicId: 'hira-kata',
    lessonNumber,
    vietnamese,
    chunks,
    japanese: chunks.join('') + '。',
    reading: chunks.join(' ') + '。',
    grammarPoint,
    explanation,
    curated: true,
  }),
)
