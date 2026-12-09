import type { GrammarExercise } from '../../utils/sentenceBuilder'

type RawJn5vEx = [
  lessonNumber: number,
  vietnamese: string,
  chunks: string[],
  reading: string,
  grammarPoint: string,
  explanation?: string,
]

const RAW_JN5V: RawJn5vEx[] = [
  // Bài 1–2 (lessonNumber: 1)
  [1, 'Tôi là sinh viên của lớp tiếng Nhật.', ['わたし', 'は', 'にほんご', 'の', 'がくせい', 'です'], 'わたしは にほんごの がくせいです。', 'N1 は N2 の N3 です', 'Trợ từ の nối lớp tiếng Nhật với sinh viên.'],
  [1, 'Tôi viết chữ Hiragana vào vở bằng bút.', ['ペン', 'で', 'ノート', 'に', 'ひらがな', 'を', 'かきます'], 'ペンで ノートに ひらがなを かきます。', 'Công cụ で + Nơi viết に + N を かきます', 'Dùng で cho bút (công cụ) và に cho đích đến của chữ viết (vở).'],
  [1, 'Trong phòng học có bàn, ghế và bảng trắng.', ['きょうしつ', 'に', 'つくえ', 'と', 'いす', 'が', 'あります'], 'きょうしつに つくえと いすが あります。', '[Nơi] に N1 と N2 が あります', 'Phòng học là nơi tồn tại của bàn và ghế nên dùng trợ từ に.'],

  // Bài 3 (lessonNumber: 3)
  [3, 'Tôi tên là An, là sinh viên đại học FPT.', ['わたし', 'は', 'アン', 'です。', 'がくせい', 'です'], 'わたしは アンです。がくせいです。', 'Giới thiệu tên & nghề nghiệp', 'Câu giới thiệu ngắn gọn, lịch sự bằng đuôi です.'],
  [3, 'Anh Nam không phải là nhân viên ngân hàng.', ['ナムさん', 'は', 'ぎんこういん', 'じゃありません'], 'ナムさんは ぎんこういんじゃありません。', 'Phủ định danh từ (じゃありません)', 'じゃありません = không phải là.'],
  [3, 'Chị Hương cũng là giáo viên tiếng Nhật phải không?', ['フオンさん', 'も', 'にほんご', 'の', 'せんせい', 'ですか'], 'フオンさんも にほんごの せんせいですか。', 'N1 も N2 ですか', 'も thay thế cho は khi mang nghĩa "cũng".'],

  // Bài 4 (lessonNumber: 4)
  [4, 'Tôi đang sống ở thành phố Hồ Chí Minh cùng gia đình.', ['かぞく', 'と', 'ホーチミン', 'に', 'すんでいます'], 'かぞくと ホーチミンに すんでいます。', '[Người] と [Nơi] に すんでいます', 'と chỉ người sống cùng; に chỉ địa điểm sinh sống.'],
  [4, 'Nhà tôi có nuôi hai con chó và một con mèo.', ['いえ', 'に', 'いぬ', 'と', 'ねこ', 'が', 'います'], 'いえに いぬと ねこが います。', 'Thú cưng (います)', 'Động vật dùng động từ tồn tại います.'],
  [4, 'Em gái tôi có thể nói tiếng Anh và tiếng Nhật.', ['いもうと', 'は', 'えいご', 'と', 'にほんご', 'が', 'できます'], 'いもうとは えいごと にほんごが できます。', '[Ngôn ngữ] が できます', 'できます đi với trợ từ が.'],

  // Bài 5 (lessonNumber: 5)
  [5, 'Mỗi ngày tôi học bài ở thư viện của trường.', ['まいにち', 'がっこう', 'の', 'としょかん', 'で', 'べんきょうします'], 'まいにち がっこうの としょかんで べんきょうします。', '[Địa điểm] で Vます', 'Nơi diễn ra hành động học tập dùng trợ từ で.'],
  [5, 'Bệnh viện nằm ở gần công viên.', ['びょういん', 'は', 'こうえん', 'の', 'ちかく', 'に', 'あります'], 'びょういんは こうえんの ちかくに あります。', 'N1 は N2 の ちかくに あります', 'ちかく = gần, lân cận.'],
  [5, 'Cuối tuần tôi đi siêu thị cùng mẹ.', ['しゅうまつ', 'はは', 'と', 'スーパー', 'へ', 'いきます'], 'しゅうまつ ははと スーパーへ いきます。', '[Người] と [Địa điểm] へ いきます', 'へ chỉ hướng đi tới siêu thị.'],

  // Bài 6 (lessonNumber: 6)
  [6, 'Buổi trưa tôi ăn phở ở nhà hàng gần công ty.', ['ひる', 'レストラン', 'で', 'フォー', 'を', 'たべます'], 'ひる レストランで フォーを たべます。', '[Địa điểm] で N を たべます', 'Trợ từ で chỉ nơi ăn, を chỉ món ăn.'],
  [6, 'Tôi thích ăn sushi và uống trà xanh.', ['すし', 'と', 'おちゃ', 'が', 'すき', 'です'], 'すしと おちゃが すきです。', 'N1 と N2 が すきです', 'すきです luôn đi với trợ từ が.'],
  [6, 'Tôi không uống bia nhưng tôi uống nước ép hoa quả.', ['ビール', 'は', 'のみません', 'が、', 'ジュース', 'は', 'のみます'], 'ビールは のみませんが、ジュースは のみます。', 'Đối lập bằng は ～が、は ～', 'So sánh đồ uống không dùng và có dùng.'],

  // Bài 7 (lessonNumber: 7)
  [7, 'Hôm nay là ngày 14 tháng 9.', ['きょう', 'は', 'くがつ', 'じゅうよっか', 'です'], 'きょうは くがつ じゅうよっかです。', 'Ngày tháng đặc biệt (14日 = じゅうよっか)', 'Tháng 9 = くがつ; ngày 14 = じゅうよっか.'],
  [7, 'Tháng sau tôi sẽ đi du lịch Đà Nẵng.', ['らいげつ', 'ダナン', 'へ', 'りょこう', 'に', 'いきます'], 'らいげつ ダナンへ りょこうに いきます。', 'らいげつ + [Nơi] へ りょこうに いきます', 'らいげつ là thời gian tương đối nên không dùng に.'],
  [7, 'Hôm qua tôi đã gặp bạn ở quán cà phê.', ['きのう', 'きっさてん', 'で', 'ともだち', 'に', 'あいました'], 'きのう きっさてんで ともだちに あいました。', '[Người] に あいます', 'Động từ gặp gỡ (あいます) đi với trợ từ に sau người được gặp.'],

  // Bài 8 (lessonNumber: 8)
  [8, 'Mỗi sáng tôi dậy lúc 6 giờ 15 phút.', ['まいあさ', 'ろくじ', 'じゅうごふん', 'に', 'おきます'], 'まいあさ ろくじ じゅうごふんに おきます。', '[Giờ phút] に おきます', '15 phút = じゅうごふん; đặt に sau cụm giờ phút.'],
  [8, 'Bây giờ là 9 giờ rưỡi tối.', ['いま', 'よる', 'くじはん', 'です'], 'いま よる くじはんです。', '9 giờ = くじ', 'Chú ý 9 giờ đọc là くじ (không đọc きゅうじ).'],
  [8, 'Từ 7 giờ đến 8 giờ tôi ăn tối và xem tivi.', ['しちじ', 'から', 'はちじ', 'まで', 'ばんごはんをたべます'], 'しちじから はちじまで ばんごはんを たべます。', '～から ～まで Vます', '7 giờ đọc là しちじ.'],

  // Bài 9 (lessonNumber: 9)
  [9, 'Từ thứ Hai đến thứ Sáu tôi làm việc ở công ty.', ['げつようび', 'から', 'きんようび', 'まで', 'かいしゃではたらきます'], 'げつようびから きんようびまで かいしゃで はたらきます。', 'Thứ trong tuần (～から ～まで)', 'Từ thứ Hai đến thứ Sáu = げつようびから きんようびまで.'],
  [9, 'Thứ Bảy và Chủ nhật công ty nghỉ.', ['どようび', 'と', 'にちようび', 'は', 'やすみ', 'です'], 'どようびと にちようびは やすみです。', 'Ngày nghỉ cuối tuần', 'どようび (Thứ 7), にちようび (Chủ nhật).'],
  [9, 'Thứ Năm tôi học tiếng Nhật 2 tiếng đồng hồ.', ['もくようび', 'に', 'にじかん', 'にほんご', 'を', 'べんきょうします'], 'もくようびに にじかん にほんごを べんきょうします。', 'Khoảng thời gian (～じかん)', 'にじかん (2 tiếng) là khoảng thời gian nên không thêm に sau nó.'],

  // Bài 10 (lessonNumber: 10)
  [10, 'Mỗi tối tôi nghe nhạc và đọc sách trước khi ngủ.', ['まいばん', 'おんがく', 'を', 'きいて、', 'ほん', 'を', 'よみます'], 'まいばん おんがくを きいて、ほんを よみます。', 'Nối hành động bằng thể て', 'ききます → きいて.'],
  [10, 'Tôi gửi email cho thầy giáo bằng máy tính.', ['パソコン', 'で', 'せんせい', 'に', 'メール', 'を', 'おくります'], 'パソコンで せんせいに メールを おくります。', '[Công cụ] で [Người] に N を おくります', 'パソコンで (bằng máy tính), せんせいに (cho thầy giáo).'],
  [10, 'Bạn đã làm xong bài tập về nhà chưa?', ['もう', 'しゅくだい', 'を', 'しましたか'], 'もう しゅくだいを しましたか。', 'もう Vましたか', 'もう = đã ~ chưa (trong câu hỏi quá khứ).'],

  // Bài 11 (lessonNumber: 11 — Tính từ & Sở thích)
  [11, 'Ký túc xá mới vừa rộng vừa rất sạch sẽ.', ['あたらしい', 'りょう', 'は', 'ひろくて', 'とても', 'きれいです'], 'あたらしい りょうは ひろくて とても きれいです。', 'Nối tính từ (ひろくて きれい)', 'ひろい → ひろくて.'],
  [11, 'Món ăn Nhật ngon nhưng hơi đắt một chút.', ['にほん', 'の', 'りょうり', 'は', 'おいしいですが、', 'ちょっとたかいです'], 'にほんの りょうりは おいしいですが、ちょっと たかいです。', 'Adj1 ですが、Adj2 です', 'Dùng ですが nối hai nhận xét trái chiều.'],
  [11, 'Tôi rất thích xem phim hoạt hình Nhật Bản.', ['にほん', 'の', 'アニメ', 'を', 'みるのが', 'だいすきです'], 'にほんの アニメを みるのが だいすきです。', 'Vるのが だいすきです', 'みるのが = việc xem (phim hoạt hình).'],

  // Bài 12 (lessonNumber: 12)
  [12, 'Mùa xuân ở Nhật Bản hoa anh đào rất đẹp.', ['はる', 'の', 'にほん', 'は', 'さくら', 'が', 'きれいです'], 'はるの にほんは さくらが きれいです。', 'Mùa & lễ hội', 'Chủ đề はるの にほん + đặc điểm さくらが きれいです.'],
  [12, 'Tháng 8 ở thành phố có lễ hội pháo hoa lớn.', ['はちがつ', 'に', 'まち', 'で', 'はなびたいかい', 'が', 'あります'], 'はちがつに まちで はなびたいかいが あります。', '[Thời gian] に [Nơi] で [Sự kiện] があります', 'Sự kiện diễn ra tại địa điểm nào phải dùng trợ từ で.'],
  [12, 'Cuối tuần này cùng đi lễ hội mùa hè nhé?', ['こんしゅうまつ', 'いっしょに', 'なつまつり', 'へ', 'いきませんか'], 'こんしゅうまつ いっしょに なつまつりへ いきませんか。', 'Rủ đi lễ hội (いっしょに Vませんか)', 'Lời mời đi chơi lịch sự.'],

  // Bài 13 (lessonNumber: 13)
  [13, 'Tôi đi đến trường bằng xe buýt mất 30 phút.', ['バス', 'で', 'がっこう', 'まで', 'さんじゅっぷん', 'かかります'], 'バスで がっこうまで さんじゅっぷん かかります。', '[Phương tiện] で [Nơi] まで [Thời lượng] かかります', '30 phút = さんじゅっぷん (hoặc はん).'],
  [13, 'Hãy rẽ phải ở đèn giao thông thứ hai.', ['ふたつめ', 'の', 'しんごう', 'を', 'みぎ', 'へ', 'まがってください'], 'ふたつめの しんごうを みぎへ まがってください。', 'Chỉ đường (～を みぎへ まがってください)', 'ふたつめ = thứ hai.'],
  [13, 'Từ đây đến nhà ga đi tàu điện rất tiện lợi.', ['ここから', 'えき', 'まで', 'でんしゃ', 'が', 'べんりです'], 'ここから えきまで でんしゃが べんりです。', 'ここから N まで', 'べんり (tiện lợi) là tính từ đuôi な.'],

  // Bài 14 (lessonNumber: 14)
  [14, 'Cửa hàng bách hóa mở cửa đến 9 giờ tối.', ['デパート', 'は', 'よる', 'くじ', 'まで', 'あいています'], 'デパートは よる くじまで あいています。', 'あいています (Đang mở cửa)', 'Diễn tả trạng thái đang mở cửa của cửa hàng.'],
  [14, 'Quán cà phê nằm ở tầng hai của tòa nhà này.', ['きっさてん', 'は', 'この', 'ビル', 'の', 'にかい', 'です'], 'きっさてんは この ビルの にかいです。', 'Tầng lầu (～かい)', 'Tầng 2 = にかい; chú ý tầng 3 = さんがい.'],
  [14, 'Trước nhà ga có rất nhiều nhà hàng ngon.', ['えき', 'の', 'まえ', 'に', 'おいしい', 'レストラン', 'が', 'たくさんあります'], 'えきの まえに おいしい レストランが たくさん あります。', 'Vị trí + たくさんあります', 'おいしい đứng trước bổ nghĩa trực tiếp cho レストラン.'],

  // Bài 15 (lessonNumber: 15)
  [15, 'Tôi muốn mua bánh ngọt làm quà cho bạn bè.', ['ともだち', 'に', 'おかし', 'を', 'かいたい', 'です'], 'ともだちに おかしを かいたいです。', '[Người] に N を かいたいです', 'Diễn tả dự định mua quà cho ai.'],
  [15, 'Tôi đã nhận được bưu thiếp từ người bạn Nhật.', ['にほんじん', 'の', 'ともだち', 'から', 'はがき', 'を', 'もらいました'], 'にほんじんの ともだちから はがきを もらいました。', '[Người] から N を もらいました', 'もらいました đi với に hoặc から.'],
  [15, 'Cái móc khóa này vừa đẹp vừa rẻ quá nhỉ!', ['この', 'キーホルダー', 'は', 'きれいで', 'やすい', 'ですね'], 'この キーホルダーは きれいで やすいですね。', 'Adj-な(で) + Adj', 'Tính từ đuôi な nối câu bằng で (きれい → きれいで).'],

  // Bài 16 (lessonNumber: 16)
  [16, 'Tôi muốn thử chiếc áo khoác màu đen này.', ['この', 'くろい', 'コート', 'を', 'きてみても', 'いいですか'], 'この くろい コートを きてみても いいですか。', 'Vてみても いいですか (Thử làm ~)', 'Vてみます = thử làm gì (mặc thử áo = きてみます).'],
  [16, 'Đôi giày màu đỏ này giá 4.800 yên.', ['この', 'あかい', 'くつ', 'は', 'よんせんはっぴゃくえん', 'です'], 'この あかい くつは よんせんはっぴゃくえんです。', 'Màu sắc & Giá tiền', '800 yên biến âm thành はっぴゃくえん.'],
  [16, 'Tôi thanh toán bằng thẻ tín dụng có được không?', ['カード', 'で', 'はらっても', 'いいですか'], 'カードで はらっても いいですか。', '[Phương thức] で はらいます', 'Trả bằng thẻ dùng カードで.'],

  // Bài 17 (lessonNumber: 17)
  [17, 'Chủ nhật tuần trước tôi đã đi dạo ở công viên.', ['せんしゅう', 'の', 'にちようび', 'こうえん', 'を', 'さんぽしました'], 'せんしゅうの にちようび こうえんを さんぽしました。', '[Nơi đi dạo] を さんぽします', 'Động từ di chuyển qua không gian (さんぽします, あるきます) dùng trợ từ を!'],
  [17, 'Bữa tiệc sinh nhật hôm qua đã rất náo nhiệt.', ['きのう', 'の', 'パーティー', 'は', 'とても', 'にぎやかでした'], 'きのうの パーティーは とても にぎやかでした。', 'Quá khứ Adj-な (でした)', 'にぎやか là tính từ đuôi な → quá khứ là にぎやかでした.'],
  [17, 'Vì hơi mệt nên tối qua tôi đã đi ngủ sớm.', ['ちょっと', 'つかれました', 'から、', 'はやく', 'ねました'], 'ちょっと つかれましたから、はやく ねました。', 'Lý do ～から、～ました', 'はやく (sớm) bổ nghĩa cho động từ ねました.'],

  // Bài 18 (lessonNumber: 18)
  [18, 'Trước khi đi du lịch tôi phải chuẩn bị hộ chiếu.', ['りょこう', 'の', 'まえに、', 'パスポート', 'を', 'じゅんびします'], 'りょこうの まえに、パスポートを じゅんびします。', 'N の まえに', 'Danh từ đứng trước まえに phải có trợ từ の.'],
  [18, 'Tôi muốn đi Kyoto ngắm chùa cổ vào mùa thu.', ['あき', 'に', 'きょうと', 'へ', 'おてら', 'を', 'みにいきたいです'], 'あきに きょうとへ おてらを みに いきたいです。', 'V(bỏ ます) に いきたいです', 'みに いきます = đi để xem/ngắm.'],
  [18, 'Tôi đã đặt phòng khách sạn qua mạng rồi.', ['インターネット', 'で', 'ホテル', 'を', 'よやくしました'], 'インターネットで ホテルを よやくしました。', '[Phương tiện] で よやくします', 'Dùng で sau インターネット (qua mạng).'],

  // Bài 19 (lessonNumber: 19 — Trợ từ đếm)
  [19, 'Cho tôi ba cây bút chì và hai quyển vở.', ['えんぴつ', 'を', 'さんぼん', 'と', 'ノート', 'を', 'にさつ', 'ください'], 'えんぴつを さんぼんと ノートを にさつ ください。', 'Đếm vật dài (～本) & Sách vở (～冊)', '3 cây bút = さんぼん (biến âm ぼん); 2 quyển vở = にさつ.'],
  [19, 'Trong văn phòng có năm chiếc máy tính.', ['じむしょ', 'に', 'パソコン', 'が', 'ごだい', 'あります'], 'じむしょに パソコンが ごだい あります。', 'Đếm máy móc (～台)', '～だい không biến âm: ごだい = 5 chiếc máy.'],
  [19, 'Tôi đã mua sáu con tem loại 100 yên.', ['ひゃくえん', 'の', 'きって', 'を', 'ろくまい', 'かいました'], 'ひゃくえんの きってを ろくまい かいました。', 'Đếm vật mỏng (～枚)', '～まい dùng cho tem, giấy, áo, đĩa và không có biến âm.'],
]

export const JN5V_GRAMMAR_EXERCISES: GrammarExercise[] = RAW_JN5V.map(
  ([lessonNumber, vietnamese, chunks, reading, grammarPoint, explanation], idx) => ({
    id: `curated-jn5v-l${lessonNumber}-${idx + 1}`,
    topicId: 'jn5v-hcm26-08',
    lessonNumber,
    vietnamese,
    chunks,
    japanese: chunks.join('') + (reading.endsWith('？') ? '？' : '。'),
    reading,
    grammarPoint,
    explanation,
    curated: true,
  }),
)
