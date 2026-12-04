import type { VocabItem } from '../../../types/vocab'
import type { RawVocabTuple } from '../minna-n5/helpers'

function buildMarugotoVocab(lessonNum: number, rows: RawVocabTuple[]): VocabItem[] {
  return rows.map((row, idx) => ({
    id: `marugoto-n5-l${lessonNum}-v${idx + 1}`,
    kanji: row[0],
    hiragana: row[1],
    meaning: row[2],
    sticker: row[3],
    example: {
      japanese: row[4],
      reading: row[5],
      vietnamese: row[6],
      grammarPoint: row[7],
    },
  }))
}

const M10: RawVocabTuple[] = [
  ['たんじょうび', 'たんじょうび', 'Sinh nhật', 'fluent-emoji-flat:birthday-cake', 'たんじょうびに パーティーを します。', 'たんじょうびに パーティーを します。', 'Tôi tổ chức tiệc vào ngày sinh nhật.', 'たんじょうびに N を あげます'],
  ['パーティー', 'パーティー', 'Bữa tiệc', 'fluent-emoji-flat:party-popper', 'どようびの パーティーは どうですか。', 'どようびの パーティーは どうですか。', 'Bữa tiệc thứ Bảy thì thế nào?', '[Thứ] は どうですか'],
  ['プレゼント', 'プレゼント', 'Quà tặng', 'fluent-emoji-flat:wrapped-gift', 'ともだちに プレゼントを あげます。', 'ともだちに プレゼントを あげます。', 'Tôi tặng quà cho bạn.', 'たんじょうびに N を あげます'],
  ['カード', 'カード', 'Thiệp', 'fluent-emoji-flat:love-letter', 'たんじょうび カードを もらいました。', 'たんじょうび カードを もらいました。', 'Tôi đã nhận được thiệp sinh nhật.', 'たんじょうびに N を あげます'],
  ['ケーキ', 'ケーキ', 'Bánh bông lan', 'fluent-emoji-flat:shortcake', 'いっしょに ケーキを 食べましょう。', 'いっしょに ケーキを たべましょう。', 'Chúng ta cùng ăn bánh bông lan nào.', 'たんじょうびに N を あげます'],
  ['コンサート', 'コンサート', 'Hòa nhạc', 'fluent-emoji-flat:musical-notes', 'にちようびに コンサートに 行きます。', 'にちようびに コンサートに いきます。', 'Chủ nhật tôi đi nghe hòa nhạc.', '[Thứ] は どうですか'],
  ['はくぶつかん', 'はくぶつかん', 'Bảo tàng', 'fluent-emoji-flat:classical-building', 'どようびに はくぶつかんへ 行きませんか。', 'どようびに はくぶつかんへ いきませんか。', 'Thứ Bảy cùng đi bảo tàng nhé?', '[Thứ] は どうですか'],
  ['びじゅつかん', 'びじゅつかん', 'Bảo tàng mỹ thuật', 'fluent-emoji-flat:framed-picture', 'びじゅつかんは 月よう日 やすみです。', 'びじゅつかんは げつようび やすみです。', 'Bảo tàng mỹ thuật nghỉ thứ Hai.', '[Thứ] は どうですか'],
  ['月よう日〜日よう日', 'げつようび〜にちようび', 'Thứ Hai đến Chủ nhật', 'fluent-emoji-flat:calendar', 'きんようびは だいじょうぶです。', 'きんようびは だいじょうぶです。', 'Thứ Sáu tôi rảnh (không vấn đề gì).', '[Thứ] は どうですか'],
]

const M11: RawVocabTuple[] = [
  ['しゅみ', 'しゅみ', 'Sở thích', 'fluent-emoji-flat:artist-palette', 'わたしの しゅみは どくしょです。', 'わたしの しゅみは どくしょです。', 'Sở thích của tôi là đọc sách.', 'しゅみは N です'],
  ['アニメ', 'アニメ', 'Phim hoạt hình', 'fluent-emoji-flat:television', 'どんな えいがが すきですか。アニメが すきです。', 'どんな えいがが すきですか。アニメが すきです。', 'Bạn thích phim gì? Tôi thích anime.', 'どんな N が すきですか'],
  ['マンガ', 'マンガ', 'Truyện tranh', 'fluent-emoji-flat:open-book', '日本の マンガを よく 読みます。', 'にほんの マンガを よく よみます。', 'Tôi thường đọc truyện tranh Nhật.', 'しゅみは N です'],
  ['サッカー', 'サッカー', 'Bóng đá', 'fluent-emoji-flat:soccer-ball', 'やすみのひに サッカーを します。', 'やすみのひに サッカーを します。', 'Ngày nghỉ tôi chơi bóng đá.', 'しゅみは N です'],
  ['じゅうどう', 'じゅうどう', 'Nhu đạo (Judo)', 'noto:people-wrestling', 'じゅうどうが できます。', 'じゅうどうが できます。', 'Tôi biết võ Judo.', 'しゅみは N です'],
  ['すいえい', 'すいえい', 'Bơi lội', 'fluent-emoji-flat:person-swimming', 'しゅみは すいえいと ジョギングです。', 'しゅみは すいえいと ジョギングです。', 'Sở thích là bơi lội và chạy bộ.', 'しゅみは N です'],
  ['カラオケ', 'カラオケ', 'Karaoke', 'fluent-emoji-flat:microphone', 'ともだちと よく カラオケに 行きます。', 'ともだちと よく カラオケに いきます。', 'Tôi hay đi hát karaoke với bạn.', 'しゅみは N です'],
  ['ギター / ピアノ', 'ギター / ピアノ', 'Đàn guitar / piano', 'fluent-emoji-flat:musical-keyboard', 'やすみのひに ギターを ひきます。', 'やすみのひに ギターを ひきます。', 'Ngày nghỉ tôi chơi đàn guitar.', 'しゅみは N です'],
  ['キャンプ', 'キャンプ', 'Cắm trại', 'fluent-emoji-flat:camping', 'やまへ キャンプに 行きます。', 'やまへ キャンプに いきます。', 'Tôi đi cắm trại trên núi.', 'しゅみは N です'],
  ['いけばな', 'いけばな', 'Nghệ thuật cắm hoa', 'fluent-emoji-flat:bouquet', 'いけばなを ならって います。', 'いけばなを ならって います。', 'Tôi đang học cắm hoa Ikebana.', 'しゅみは N です'],
  ['おりがみ', 'おりがみ', 'Nghệ thuật gấp giấy', 'fluent-emoji-flat:sparkles', 'こどもと おりがみを します。', 'こどもと おりがみを します。', 'Tôi gấp giấy origami cùng trẻ con.', 'しゅみは N です'],
  ['さどう', 'さどう', 'Trà đạo', 'fluent-emoji-flat:teacup-without-handle', '日本の さどうに きょうみが あります。', 'にほんの さどうに きょうみが あります。', 'Tôi hứng thú với trà đạo Nhật Bản.', 'どんな N が すきですか'],
  ['ぼんさい', 'ぼんさい', 'Cây cảnh Bonsai', 'fluent-emoji-flat:evergreen-tree', 'そふの しゅみは ぼんさいです。', 'そふの しゅみは ぼんさいです。', 'Sở thích của ông tôi là cây cảnh bonsai.', 'しゅみは N です'],
]

const M12: RawVocabTuple[] = [
  ['はなびたいかい', 'はなびたいかい', 'Lễ hội pháo hoa', 'fluent-emoji-flat:fireworks', '8月に はなびたいかいが あります。', 'はちがつに はなびたいかいが あります。', 'Tháng 8 có lễ hội pháo hoa.', '[Ngày/Tháng] に [Sự kiện] が あります'],
  ['まつり', 'まつり', 'Lễ hội', 'fluent-emoji-flat:red-paper-lantern', 'いっしょに なつまつりに 行きませんか。', 'いっしょに なつまつりに いきませんか。', 'Cùng đi lễ hội mùa hè nhé?', 'いっしょに いきませんか'],
  ['すもう', 'すもう', 'Võ Sumo', 'noto:people-wrestling', 'とうきょうで すもうを 見ました。', 'とうきょうで すもうを みました。', 'Tôi đã xem đấu Sumo ở Tokyo.', '[Ngày/Tháng] に [Sự kiện] が あります'],
  ['かぶき', 'かぶき', 'Kịch Kabuki', 'fluent-emoji-flat:performing-arts', 'かぶきの チケットを 買いました。', 'かぶきの チケットを かいました。', 'Tôi đã mua vé xem kịch Kabuki.', '[Ngày/Tháng] に [Sự kiện] が あります'],
  ['ポスター / チラシ', 'ポスター / チラシ', 'Áp phích / Tờ rơi', 'fluent-emoji-flat:rolled-up-newspaper', 'えきで イベントの ポスターを 見ました。', 'えきで イベントの ポスターを みました。', 'Tôi đã thấy áp phích sự kiện ở nhà ga.', '[Ngày/Tháng] に [Sự kiện] が あります'],
  ['おしょうがつ', 'おしょうがつ', 'Tết', 'fluent-emoji-flat:pine-decoration', 'おしょうがつに はつもうでに 行きます。', 'おしょうがつに はつもうでに いきます。', 'Dịp Tết tôi đi lễ chùa đầu năm.', '[Ngày/Tháng] に [Sự kiện] が あります'],
  ['はなみ', 'はなみ', 'Ngắm hoa anh đào', 'fluent-emoji-flat:cherry-blossom', 'はるに こうえんで はなみを しましょう。', 'はるに こうえんで はなみを しましょう。', 'Mùa xuân chúng ta cùng ngắm hoa ở công viên nào.', 'いっしょに いきませんか'],
  ['もみじがり', 'もみじがり', 'Ngắm lá đỏ mùa thu', 'fluent-emoji-flat:maple-leaf', 'あきに きょうとへ もみじがりに 行きたいです。', 'あきに きょうとへ もみじがりに いきたいです。', 'Mùa thu tôi muốn đi Kyoto ngắm lá đỏ.', 'いっしょに いきませんか'],
  ['ゆきまつり', 'ゆきまつり', 'Lễ hội tuyết', 'fluent-emoji-flat:snowflake', '2月に さっぽろで ゆきまつりが あります。', 'にがつに さっぽろで ゆきまつりが あります。', 'Tháng 2 có lễ hội tuyết ở Sapporo.', '[Ngày/Tháng] に [Sự kiện] が あります'],
  ['ゴールデンウィーク', 'ゴールデンウィーク', 'Tuần lễ vàng', 'fluent-emoji-flat:calendar', 'ゴールデンウィークに りょこうします。', 'ゴールデンウィークに りょこうします。', 'Tôi đi du lịch vào Tuần lễ vàng.', '[Ngày/Tháng] に [Sự kiện] が あります'],
]

const M13: RawVocabTuple[] = [
  ['じてんしゃ', 'じてんしゃ', 'Xe đạp', 'fluent-emoji-flat:bicycle', 'じてんしゃで えきまで 行きます。', 'じてんしゃで えきまで いきます。', 'Tôi đi xe đạp ra nhà ga.', '[Phương tiện] で 行きます'],
  ['バイク', 'バイク', 'Xe máy', 'fluent-emoji-flat:motorcycle', 'ベトナムでは バイクが おおいです。', 'ベトナムでは バイクが おおいです。', 'Ở Việt Nam có rất nhiều xe máy.', '[Phương tiện] で 行きます'],
  ['でんしゃ', 'でんしゃ', 'Tàu điện', 'fluent-emoji-flat:train', 'でんしゃに のって、とうきょうへ 行きます。', 'でんしゃに のって、とうきょうへ いきます。', 'Lên tàu điện đi Tokyo.', '[Phương tiện] で 行きます'],
  ['ちかてつ', 'ちかてつ', 'Tàu điện ngầm', 'fluent-emoji-flat:metro', 'ちかてつは はやくて べんりです。', 'ちかてつは はやくて べんりです。', 'Tàu điện ngầm vừa nhanh vừa tiện.', '[Phương tiện] で 行きます'],
  ['しんかんせん', 'しんかんせん', 'Tàu siêu tốc Shinkansen', 'fluent-emoji-flat:high-speed-train', 'しんかんせんで おおさかへ 行きます。', 'しんかんせんで おおさかへ いきます。', 'Tôi đi Osaka bằng tàu Shinkansen.', '[Phương tiện] で 行きます'],
  ['バスてい', 'バスてい', 'Trạm xe buýt', 'fluent-emoji-flat:bus-stop', 'バスていは えきの まえに あります。', 'バスていは えきの まえに あります。', 'Trạm xe buýt ở trước nhà ga.', '[Phương tiện] で 行きます'],
  ['東口 / 西口', 'ひがしぐち / にしぐち', 'Cổng phía Đông / Tây', 'fluent-emoji-flat:station', '東口を でて、まっすぐ 行って ください。', 'ひがしぐちを でて、まっすぐ いって ください。', 'Ra cửa Đông rồi đi thẳng.', 'まっすぐ いって、まがります'],
  ['南口 / 北口', 'みなみぐち / きたぐち', 'Cổng phía Nam / Bắc', 'fluent-emoji-flat:compass', '南口の まえで 会いましょう。', 'みなみぐちの まえで あいましょう。', 'Gặp nhau trước cổng Nam nhé.', 'まっすぐ いって、まがります'],
  ['しんごう', 'しんごう', 'Đèn giao thông', 'fluent-emoji-flat:vertical-traffic-light', 'つぎの しんごうを みぎに まがります。', 'つぎの しんごうを みぎに まがります。', 'Rẽ phải ở đèn giao thông tiếp theo.', 'まっすぐ いって、まがります'],
  ['ちかい / とおい', 'ちかい / とおい', 'Gần / Xa', 'fluent-emoji-flat:round-pushpin', 'がっこうは えきから ちかいです。', 'がっこうは えきから ちかいです。', 'Trường học gần nhà ga.', '[Phương tiện] で 行きます'],
  ['べんり（な） / ふべん（な）', 'べんり / ふべん', 'Tiện lợi / Bất tiện', 'fluent-emoji-flat:check-mark-button', 'でんしゃは とても べんりです。', 'でんしゃは とても べんりです。', 'Tàu điện rất tiện lợi.', '[Phương tiện] で 行きます'],
  ['らく（な）', 'らく', 'Thoải mái, dễ chịu', 'fluent-emoji-flat:relieved-face', 'タクシーは たかいですが、らくです。', 'タクシーは たかいですが、らくです。', 'Taxi tuy đắt nhưng thoải mái.', '[Phương tiện] で 行きます'],
]

const M14: RawVocabTuple[] = [
  ['まち', 'まち', 'Khu phố, thị trấn', 'fluent-emoji-flat:cityscape', 'このまちは あんぜんで しずかです。', 'このまちは あんぜんで しずかです。', 'Khu phố này an toàn và yên tĩnh.', '[Địa điểm] は Aくて / Aで、Bです'],
  ['おてら / じんじゃ', 'おてら / じんじゃ', 'Chùa / Đền thờ', 'fluent-emoji-flat:shinto-shrine', 'きょうとは おてらや じんじゃが おおいです。', 'きょうとは おてらや じんじゃが おおいです。', 'Kyoto có nhiều chùa và đền thờ.', '[Địa điểm] は Aくて / Aで、Bです'],
  ['ぎんこう / ゆうびんきょく', 'ぎんこう / ゆうびんきょく', 'Ngân hàng / Bưu điện', 'fluent-emoji-flat:bank', 'ぎんこうの となりに ゆうびんきょくが あります。', 'ぎんこうの となりに ゆうびんきょくが あります。', 'Bên cạnh ngân hàng có bưu điện.', '[Địa điểm] は Aくて / Aで、Bです'],
  ['こうばん', 'こうばん', 'Đồn cảnh sát', 'fluent-emoji-flat:police-car', 'みちが わからないとき、こうばんで 聞きます。', 'みちが わからないとき、こうばんで ききます。', 'Khi không biết đường tôi hỏi ở đồn cảnh sát.', '[Địa điểm] は Aくて / Aで、Bです'],
  ['としょかん', 'としょかん', 'Thư viện', 'fluent-emoji-flat:books', 'あたらしい としょかんは ひろくて きれいです。', 'あたらしい としょかんは ひろくて きれいです。', 'Thư viện mới vừa rộng vừa đẹp.', '[Địa điểm] は Aくて / Aで、Bです'],
  ['コンビニ', 'コンビニ', 'Cửa hàng tiện lợi', 'fluent-emoji-flat:convenience-store', 'いえの まえに コンビニが あります。', 'いえの まえに コンビニが あります。', 'Trước nhà có cửa hàng tiện lợi.', '[Địa điểm] は Aくて / Aで、Bです'],
  ['しょうてんがい', 'しょうてんがい', 'Khu phố mua sắm', 'fluent-emoji-flat:shopping-bags', 'しょうてんがいは いつも にぎやかです。', 'しょうてんがいは いつも にぎやかです。', 'Khu phố mua sắm lúc nào cũng nhộn nhịp.', '[Địa điểm] は Aくて / Aで、Bです'],
  ['えいぎょうじかん', 'えいぎょうじかん', 'Giờ mở cửa (kinh doanh)', 'fluent-emoji-flat:three-oclock', 'えいぎょうじかんは 10時から 8時までです。', 'えいぎょうじかんは じゅうじから はちじまでです。', 'Giờ mở cửa là từ 10 giờ đến 8 giờ.', 'えいぎょうじかんは ～から ～までです'],
  ['ていきゅうび', 'ていきゅうび', 'Ngày nghỉ định kỳ', 'fluent-emoji-flat:calendar', 'このみせの ていきゅうびは 火よう日です。', 'このみせの ていきゅうびは かようびです。', 'Ngày nghỉ định kỳ của quán này là thứ Ba.', 'ていきゅうびは ～です'],
  ['あんぜん（な） / あぶない', 'あんぜん / あぶない', 'An toàn / Nguy hiểm', 'fluent-emoji-flat:warning', 'よるの みちは すこし あぶないです。', 'よるの みちは すこし あぶないです。', 'Đường buổi tối hơi nguy hiểm.', '[Địa điểm] は Aくて / Aで、Bです'],
  ['こんで います', 'こんでいます', 'Đông đúc', 'fluent-emoji-flat:busts-in-silhouette', 'あさの でんしゃは いつも こんで います。', 'あさの でんしゃは いつも こんで います。', 'Tàu điện buổi sáng lúc nào cũng đông đúc.', '[Địa điểm] は Aくて / Aで、Bです'],
]

const M15: RawVocabTuple[] = [
  ['おみやげ', 'おみやげ', 'Quà lưu niệm', 'fluent-emoji-flat:wrapped-gift', 'かぞくに 日本の おみやげを 買います。', 'かぞくに にほんの おみやげを かいます。', 'Tôi mua quà lưu niệm Nhật cho gia đình.', '[Người] に N を 買います'],
  ['えはがき', 'えはがき', 'Bưu thiếp ảnh', 'fluent-emoji-flat:envelope', 'ふじさんの えはがきが ほしいです。', 'ふじさんの えはがきが ほしいです。', 'Tôi muốn có bưu thiếp ảnh núi Phú Sĩ.', 'N が ほしいです'],
  ['さいふ', 'さいふ', 'Ví tiền', 'fluent-emoji-flat:purse', 'あたらしい さいふが ほしいです。', 'あたらしい さいふが ほしいです。', 'Tôi muốn có một cái ví mới.', 'N が ほしいです'],
  ['はしおき', 'はしおき', 'Đồ kê đũa', 'fluent-emoji-flat:chopsticks', 'かわいい はしおきを おみやげに 買いました。', 'かわいい はしおきを おみやげに かいました。', 'Tôi đã mua đồ kê đũa dễ thương làm quà.', '[Người] に N を 買います'],
  ['でんしじしょ', 'でんしじしょ', 'Từ điển điện tử', 'fluent-emoji-flat:laptop', '日本語の でんしじしょが ほしいです。', 'にほんごの でんしじしょが ほしいです。', 'Tôi muốn có từ điển điện tử tiếng Nhật.', 'N が ほしいです'],
  ['ハンカチ', 'ハンカチ', 'Khăn tay', 'fluent-emoji-flat:sparkles', 'ははに きれいな ハンカチを あげます。', 'ははに きれいな ハンカチを あげます。', 'Tôi tặng khăn tay đẹp cho mẹ.', '[Người] に N を 買います'],
  ['ぬいぐるみ', 'ぬいぐるみ', 'Thú bông', 'fluent-emoji-flat:teddy-bear', 'いもうとに くまの ぬいぐるみを 買いました。', 'いもうとに くまの ぬいぐるみを かいました。', 'Tôi đã mua gấu bông cho em gái.', '[Người] に N を 買います'],
  ['おしゃれ（な） / かっこいい', 'おしゃれ / かっこいい', 'Hợp mốt / Phong cách', 'fluent-emoji-flat:sunglasses', 'このかばんは おしゃれで かっこいいですね。', 'このかばんは おしゃれで かっこいいですね。', 'Cái túi này thật hợp mốt và phong cách.', 'N が ほしいです'],
  ['かわいい / すてき（な）', 'かわいい / すてき', 'Dễ thương / Tuyệt vời', 'fluent-emoji-flat:smiling-face-with-hearts', 'わあ、すてきな ティーカップですね。', 'わあ、すてきな ティーカップですね。', 'Ôi, tách trà đẹp tuyệt vời quá nhỉ.', 'N が ほしいです'],
  ['にほんてき（な） / めずらしい', 'にほんてき / めずらしい', 'Đậm chất Nhật / Hiếm có', 'twemoji:flag-japan', 'はしおきは にほんてきで おみやげに いいです。', 'はしおきは にほんてきで おみやげに いいです。', 'Đồ kê đũa đậm chất Nhật, làm quà rất hợp.', '[Người] に N を 買います'],
]

const M16: RawVocabTuple[] = [
  ['ゆかた / きもの', 'ゆかた / きもの', 'Yukata / Kimono', 'fluent-emoji-flat:kimono', 'なつまつりに ゆかたを きます。', 'なつまつりに ゆかたを きます。', 'Tôi mặc yukata vào lễ hội mùa hè.', '[Màu sắc] の N'],
  ['ジャケット / コート', 'ジャケット / コート', 'Áo khoác ngắn / dài', 'fluent-emoji-flat:coat', 'くろい ジャケットの Mサイズは ありますか。', 'くろい ジャケットの エムサイズは ありますか。', 'Áo khoác đen có cỡ M không ạ?', '[Kích cỡ] は ありますか'],
  ['Tシャツ / シャツ', 'ティーシャツ / シャツ', 'Áo thun / Áo sơ mi', 'fluent-emoji-flat:t-shirt', 'しろい Tシャツを 2まい 買いました。', 'しろい ティーシャツを にまい かいました。', 'Tôi đã mua 2 cái áo thun trắng.', '[Màu sắc] の N'],
  ['ジーンズ / パンツ', 'ジーンズ / パンツ', 'Quần bò / Quần', 'fluent-emoji-flat:jeans', 'このジーンズは すこし きついです。', 'このジーンズは すこし きついです。', 'Chiếc quần bò này hơi chật một chút.', '[Kích cỡ] は ありますか'],
  ['くつ / くつした', 'くつ / くつした', 'Giày / Tất vớ', 'fluent-emoji-flat:running-shoe', 'あたらしい くつを はきます。', 'あたらしい くつを はきます。', 'Tôi đi đôi giày mới.', '[Màu sắc] の N'],
  ['うでどけい', 'うでどけい', 'Đồng hồ đeo tay', 'fluent-emoji-flat:watch', 'このうでどけいは いくらですか。', 'このうでどけいは いくらですか。', 'Đồng hồ đeo tay này giá bao nhiêu?', 'これは いくらですか'],
  ['マフラー / てぶくろ', 'マフラー / てぶくろ', 'Khăn quàng / Găng tay', 'fluent-emoji-flat:scarf', 'あかい マフラーを 買いました。', 'あかい マフラーを かいました。', 'Tôi đã mua chiếc khăn quàng màu đỏ.', '[Màu sắc] の N'],
  ['あか / あお / しろ / くろ', 'あか / あお / しろ / くろ', 'Đỏ / Xanh dương / Trắng / Đen', 'fluent-emoji-flat:rainbow', 'あおい バッグは ありますか。', 'あおい バッグは ありますか。', 'Có túi màu xanh dương không ạ?', '[Màu sắc] の N'],
  ['S / M / L サイズ', 'サイズ', 'Kích cỡ S / M / L', 'fluent-emoji-flat:straight-ruler', 'Lサイズは すこし ゆるいです。', 'エルサイズは すこし ゆるいです。', 'Cỡ L hơi rộng một chút.', '[Kích cỡ] は ありますか'],
  ['お金 / 円', 'おかね / えん', 'Tiền / Yên Nhật', 'fluent-emoji-flat:yen-banknote', 'ぜんぶで 3,500円です。', 'ぜんぶで さんぜんごひゃくえんです。', 'Tổng cộng là 3.500 yên.', 'これは いくらですか'],
  ['カード / レシート', 'カード / レシート', 'Thẻ thanh toán / Hóa đơn', 'fluent-emoji-flat:receipt', 'カードで はらいます。レシートを ください。', 'カードで はらいます。レシートを ください。', 'Tôi trả bằng thẻ. Cho tôi xin hóa đơn.', 'カードで はらいます'],
  ['てんいん / おきゃくさん', 'てんいん / おきゃくさん', 'Nhân viên bán hàng / Khách hàng', 'fluent-emoji-flat:shopping-cart', 'てんいんに サイズを 聞きます。', 'てんいんに サイズを ききます。', 'Hỏi nhân viên bán hàng về kích cỡ.', '[Kích cỡ] は ありますか'],
]

const M17: RawVocabTuple[] = [
  ['バーベキュー', 'バーベキュー', 'Tiệc nướng BBQ', 'fluent-emoji-flat:cut-of-meat', 'どようびに こうえんで バーベキューを しました。', 'どようびに こうえんで バーベキューを しました。', 'Thứ Bảy tôi đã nướng BBQ ở công viên.', 'やすみのひに Vました'],
  ['やまのぼり', 'やまのぼり', 'Leo núi', 'fluent-emoji-flat:person-climbing', 'ともだちと やまのぼりを しました。', 'ともだちと やまのぼりを しました。', 'Tôi đã đi leo núi cùng bạn.', 'やすみのひに Vました'],
  ['つり（を）します', 'つりします', 'Câu cá', 'fluent-emoji-flat:fishing-pole', 'うみで つりを しました。たのしかったです。', 'うみで つりを しました。たのしかったです。', 'Tôi đã câu cá ở biển. Rất vui.', 'Aかったです'],
  ['うれしい / たのしい', 'うれしい / たのしい', 'Vui mừng / Vui vẻ', 'fluent-emoji-flat:grinning-face-with-smiling-eyes', 'ともだちに 会いましたから、とても うれしかったです。', 'ともだちに あいましたから、とても うれしかったです。', 'Vì gặp lại bạn nên tôi rất vui mừng.', 'Aかったです'],
  ['すばらしい', 'すばらしい', 'Tuyệt vời', 'fluent-emoji-flat:glowing-star', 'コンサートは 本当に すばらしかったです。', 'コンサートは ほんとうに すばらしかったです。', 'Buổi hòa nhạc thực sự tuyệt vời.', 'Aかったです'],
  ['つまらない', 'つまらない', 'Nhàm chán', 'fluent-emoji-flat:unamused-face', 'そのえいがは ちょっと つまらなかったです。', 'そのえいがは ちょっと つまらなかったです。', 'Bộ phim đó hơi nhàm chán một chút.', 'Aくなかったです'],
  ['こわい', 'こわい', 'Sợ hãi', 'fluent-emoji-flat:fearful-face', 'ホラーえいがは とても こわかったです。', 'ホラーえいがは とても こわかったです。', 'Phim kinh dị đã rất đáng sợ.', 'Aかったです'],
  ['つかれます', 'つかれます', 'Mệt', 'fluent-emoji-flat:weary-face', 'たくさん あるきましたから、すこし つかれました。', 'たくさん あるきましたから、すこし つかれました。', 'Vì đi bộ nhiều nên tôi hơi mệt.', 'やすみのひに Vました'],
]

const M18: RawVocabTuple[] = [
  ['りょこう（します）', 'りょこうします', 'Du lịch', 'fluent-emoji-flat:airplane', 'らいねん、日本に りょこうしたいです。', 'らいねん、にほんに りょこうしたいです。', 'Năm sau tôi muốn đi du lịch Nhật Bản.', '[Địa điểm] に 行きたいです'],
  ['かんこうち', 'かんこうち', 'Điểm du lịch', 'fluent-emoji-flat:camera', 'きょうとは ゆうめいな かんこうちです。', 'きょうとは ゆうめいな かんこうちです。', 'Kyoto là điểm du lịch nổi tiếng.', '[Địa điểm] に 行きたいです'],
  ['日本 / 東京', 'にほん / とうきょう', 'Nhật Bản / Tokyo', 'twemoji:flag-japan', '東京で かいものを したいです。', 'とうきょうで かいものを したいです。', 'Tôi muốn mua sắm ở Tokyo.', '[Địa điểm] に 行きたいです'],
  ['ふじさん', 'ふじさん', 'Núi Phú Sĩ', 'fluent-emoji-flat:mount-fuji', 'ふじさんの しゃしんを とりたいです。', 'ふじさんの しゃしんを とりたいです。', 'Tôi muốn chụp ảnh núi Phú Sĩ.', '[Địa điểm] に 行きたいです'],
  ['りょかん', 'りょかん', 'Lữ quán (khách sạn kiểu Nhật)', 'fluent-emoji-flat:hotel', 'おんせんの りょかんに とまりたいです。', 'おんせんの りょかんに とまりたいです。', 'Tôi muốn nghỉ lại ở lữ quán suối nước nóng.', '[Địa điểm] に 行きたいです'],
  ['よやく（を）します', 'よやくします', 'Đặt trước', 'fluent-emoji-flat:calendar', 'インターネットで ホテルを よやくしました。', 'インターネットで ホテルを よやくしました。', 'Tôi đã đặt trước khách sạn qua mạng.', '[Địa điểm] に 行きたいです'],
  ['くうこう', 'くうこう', 'Sân bay', 'fluent-emoji-flat:airplane-departure', 'あした くうこうへ 行きます。', 'あした くうこうへ いきます。', 'Ngày mai tôi ra sân bay.', '[Địa điểm] に 行きたいです'],
  ['スーツケース', 'スーツケース', 'Va-li', 'fluent-emoji-flat:luggage', 'スーツケースに おみやげを いれます。', 'スーツケースに おみやげを いれます。', 'Cho quà lưu niệm vào va-li.', '[Địa điểm] に 行きたいです'],
  ['パスポート / ビザ', 'パスポート / ビザ', 'Hộ chiếu / Thị thực (Visa)', 'fluent-emoji-flat:passport-control', 'パスポートと ビザを じゅんびします。', 'パスポートと ビザを じゅんびします。', 'Tôi chuẩn bị hộ chiếu và visa.', 'また 行きたいです'],
  ['きっぷ / ちず', 'きっぷ / ちず', 'Vé / Bản đồ', 'fluent-emoji-flat:world-map', 'しんかんせんの きっぷを 買いました。', 'しんかんせんの きっぷを かいました。', 'Tôi đã mua vé tàu Shinkansen.', '[Địa điểm] に 行きたいです'],
]

export const MARUGOTO_LESSONS_10_18: Record<number, VocabItem[]> = {
  10: buildMarugotoVocab(10, M10),
  11: buildMarugotoVocab(11, M11),
  12: buildMarugotoVocab(12, M12),
  13: buildMarugotoVocab(13, M13),
  14: buildMarugotoVocab(14, M14),
  15: buildMarugotoVocab(15, M15),
  16: buildMarugotoVocab(16, M16),
  17: buildMarugotoVocab(17, M17),
  18: buildMarugotoVocab(18, M18),
}
