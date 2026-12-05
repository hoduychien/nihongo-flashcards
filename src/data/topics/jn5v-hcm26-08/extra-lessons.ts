import type { Lesson, VocabItem } from '../../../types/vocab'
import type { RawVocabTuple } from '../minna-n5/helpers'

function buildExtraVocab(lessonKey: string, rows: RawVocabTuple[]): VocabItem[] {
  return rows.map((row, idx) => ({
    id: `jn5v-hcm26-08-${lessonKey}-v${idx + 1}`,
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

const BAI_1_2: RawVocabTuple[] = [
  ['がくせい', 'がくせい (gakusei)', 'Sinh viên, học sinh', 'fluent-emoji-flat:student', 'わたしは 日本語の がくせいです。', 'わたしは にほんごの がくせいです。', 'Tôi là học sinh tiếng Nhật.', 'Lớp học'],
  ['せんせい', 'せんせい (sensei)', 'Thầy (cô) giáo', 'fluent-emoji-flat:teacher', 'せんせい、おはようございます。', 'せんせい、おはようございます。', 'Chào buổi sáng thầy/cô.', 'Lớp học'],
  ['みなさん', 'みなさん (minasan)', 'Các bạn, mọi người', 'noto:people-holding-hands', 'みなさん、こんにちは。', 'みなさん、こんにちは。', 'Xin chào tất cả mọi người.', 'Lớp học'],
  ['きょうしつ', 'きょうしつ (kyoushitsu)', 'Phòng học', 'fluent-emoji-flat:school', 'きょうしつで べんきょうします。', 'きょうしつで べんきょうします。', 'Tôi học ở phòng học.', 'Lớp học'],
  ['いす / つくえ', 'いす / つくえ (isu / tsukue)', 'Ghế / Bàn học', 'fluent-emoji-flat:chair', 'きょうしつに つくえと いすが あります。', 'きょうしつに つくえと いすが あります。', 'Trong phòng học có bàn và ghế.', 'Đồ dùng'],
  ['えんぴつ / ペン', 'えんぴつ / ペン (enpitsu / pen)', 'Bút chì / Bút', 'fluent-emoji-flat:pencil', 'ペンで ノートに かきます。', 'ペンで ノートに かきます。', 'Tôi viết vào vở bằng bút.', 'Đồ dùng'],
  ['けしごむ', 'けしごむ (keshigomu)', 'Cục tẩy', 'fluent-emoji-flat:memo', 'けしごむを かして ください。', 'けしごむを かして ください。', 'Hãy cho tôi mượn cục tẩy.', 'Đồ dùng'],
  ['ノート / きょうかしょ', 'ノート / きょうかしょ (nooto / kyoukasho)', 'Vở / Sách giáo khoa', 'fluent-emoji-flat:books', 'きょうかしょの 10ページを みてください。', 'きょうかしょの じゅっページを みてください。', 'Hãy xem trang 10 sách giáo khoa.', 'Đồ dùng'],
  ['じしょ', 'じしょ (jisho)', 'Từ điển', 'fluent-emoji-flat:ledger', 'じしょで ことばを しらべます。', 'じしょで ことばを しらべます。', 'Tôi tra từ bằng từ điển.', 'Đồ dùng'],
  ['しゅくだい', 'しゅくだい (shukudai)', 'Bài tập về nhà', 'fluent-emoji-flat:open-book', 'うちで しゅくだいを します。', 'うちで しゅくだいを します。', 'Tôi làm bài tập về nhà.', 'Lớp học'],
  ['しつもん（を）します', 'しつもんします (shitsumon shimasu)', 'Đặt câu hỏi', 'fluent-emoji-flat:person-raising-hand', 'せんせいに しつもんを します。', 'せんせいに しつもんを します。', 'Tôi đặt câu hỏi cho thầy/cô.', 'Lớp học'],
  ['わかりました / わかりません', 'わかりました / わかりません', 'Hiểu rồi / Không hiểu', 'fluent-emoji-flat:ok-hand', 'はい、よく わかりました。', 'はい、よく わかりました。', 'Vâng, tôi hiểu rõ rồi.', 'Câu lớp học'],
]

const BAI_3: RawVocabTuple[] = [
  ['じこしょうかい', 'じこしょうかい (jikoshoukai)', 'Giới thiệu bản thân', 'fluent-emoji-flat:handshake', 'じこしょうかいを します。', 'じこしょうかいを します。', 'Tôi xin giới thiệu bản thân.', 'Giới thiệu'],
  ['なまえ', 'なまえ (namae)', 'Tên', 'fluent-emoji-flat:name-badge', 'おなまえは なんですか。', 'おなまえは なんですか。', 'Tên bạn là gì?', 'Giới thiệu'],
  ['めいし', 'めいし (meishi)', 'Danh thiếp', 'fluent-emoji-flat:identification-card', 'これは わたしの めいしです。', 'これは わたしの めいしです。', 'Đây là danh thiếp của tôi.', 'Giới thiệu'],
  ['わたし / あなた', 'わたし / あなた (watashi / anata)', 'Tôi / Bạn', 'fluent-emoji-flat:person', 'わたしは ベトナムじんです。', 'わたしは ベトナムじんです。', 'Tôi là người Việt Nam.', 'Con người'],
  ['ともだち', 'ともだち (tomodachi)', 'Bạn bè', 'noto:people-holding-hands', 'こちらは ともだちの ランさんです。', 'こちらは ともだちの ランさんです。', 'Đây là bạn Lan của tôi.', 'Con người'],
  ['こども / おとな', 'こども / おとな (kodomo / otona)', 'Trẻ con / Người lớn', 'fluent-emoji-flat:child', 'こうえんに こどもが います。', 'こうえんに こどもが います。', 'Ở công viên có trẻ con.', 'Con người'],
  ['いしゃ', 'いしゃ (isha)', 'Bác sĩ', 'fluent-emoji-flat:health-worker', 'あには びょういんの いしゃです。', 'あには びょういんの いしゃです。', 'Anh trai tôi là bác sĩ bệnh viện.', 'Nghề nghiệp'],
  ['エンジニア', 'エンジニア (enjinia)', 'Kỹ sư', 'fluent-emoji-flat:technologist', 'わたしは ITの エンジニアです。', 'わたしは ITの エンジニアです。', 'Tôi là kỹ sư IT.', 'Nghề nghiệp'],
  ['かいしゃいん', 'かいしゃいん (kaishain)', 'Nhân viên công ty', 'fluent-emoji-flat:office-worker', 'ちちは かいしゃいんです。', 'ちちは かいしゃいんです。', 'Bố tôi là nhân viên công ty.', 'Nghề nghiệp'],
  ['きょうし', 'きょうし (kyoushi)', 'Giáo viên', 'fluent-emoji-flat:teacher', 'ははは 日本語の きょうしです。', 'ははは にほんごの きょうしです。', 'Mẹ tôi là giáo viên tiếng Nhật.', 'Nghề nghiệp'],
  ['かんごし / こうむいん', 'かんごし / こうむいん', 'Y tá / Công chức', 'fluent-emoji-flat:hospital', 'あねは かんごしです。', 'あねは かんごしです。', 'Chị gái tôi là y tá.', 'Nghề nghiệp'],
  ['アルバイト', 'アルバイト (arubaito)', 'Việc làm thêm', 'fluent-emoji-flat:briefcase', 'カフェで アルバイトを しています。', 'カフェで アルバイトを しています。', 'Tôi đang làm thêm ở quán cà phê.', 'Nghề nghiệp'],
]

const BAI_4: RawVocabTuple[] = [
  ['かぞく', 'かぞく (kazoku)', 'Gia đình', 'noto:family', 'かぞくは 4人です。', 'かぞくは よにんです。', 'Gia đình tôi có 4 người.', 'Gia đình'],
  ['ちち / おとうさん', 'ちち / おとうさん', 'Bố (mình / người khác)', 'fluent-emoji-flat:man', 'ちちは 50さいです。', 'ちちは ごじゅっさいです。', 'Bố tôi 50 tuổi.', 'Gia đình'],
  ['はは / おかあさん', 'はは / おかあさん', 'Mẹ (mình / người khác)', 'fluent-emoji-flat:woman', 'ははは りょうりが じょうずです。', 'ははは りょうりが じょうずです。', 'Mẹ tôi nấu ăn giỏi.', 'Gia đình'],
  ['あに / あね', 'あに / あね (ani / ane)', 'Anh trai / Chị gái (mình)', 'fluent-emoji-flat:boy', 'あには とうきょうに すんでいます。', 'あには とうきょうに すんでいます。', 'Anh trai tôi sống ở Tokyo.', 'Gia đình'],
  ['おとうと / いもうと', 'おとうと / いもうと', 'Em trai / Em gái (mình)', 'fluent-emoji-flat:girl', 'いもうとは がくせいです。', 'いもうとは がくせいです。', 'Em gái tôi là học sinh.', 'Gia đình'],
  ['ペット', 'ペット (petto)', 'Thú cưng', 'fluent-emoji-flat:paw-prints', 'ペットを かっていますか。', 'ペットを かっていますか。', 'Bạn có nuôi thú cưng không?', 'Thú cưng'],
  ['いぬ / ねこ', 'いぬ / ねこ (inu / neko)', 'Chó / Mèo', 'fluent-emoji-flat:dog-face', 'うちで ねこを かっています。', 'うちで ねこを かっています。', 'Nhà tôi đang nuôi mèo.', 'Thú cưng'],
  ['くに', 'くに (kuni)', 'Đất nước', 'fluent-emoji-flat:globe-showing-asia-australia', 'おくには どちらですか。', 'おくには どちらですか。', 'Đất nước của bạn ở đâu?', 'Đất nước'],
  ['ベトナム / にほん', 'ベトナム / にほん', 'Việt Nam / Nhật Bản', 'twemoji:flag-vietnam', 'ベトナムから きました。', 'ベトナムから きました。', 'Tôi đến từ Việt Nam.', 'Đất nước'],
  ['ちゅうごく / かんこく', 'ちゅうごく / かんこく', 'Trung Quốc / Hàn Quốc', 'twemoji:flag-south-korea', 'ともだちは かんこくじんです。', 'ともだちは かんこくじんです。', 'Bạn tôi là người Hàn Quốc.', 'Đất nước'],
  ['にほんご / えいご', 'にほんご / えいご', 'Tiếng Nhật / Tiếng Anh', 'twemoji:flag-japan', 'にほんごと えいごが すこし できます。', 'にほんごと えいごが すこし できます。', 'Tôi biết một chút tiếng Nhật và tiếng Anh.', 'Ngôn ngữ'],
  ['がいこくご', 'がいこくご (gaikokugo)', 'Ngoại ngữ', 'fluent-emoji-flat:input-latin-letters', 'がいこくごの べんきょうが すきです。', 'がいこくごの べんきょうが すきです。', 'Tôi thích học ngoại ngữ.', 'Ngôn ngữ'],
]

const BAI_11: RawVocabTuple[] = [
  ['しゅみ', 'しゅみ (shumi)', 'Sở thích', 'fluent-emoji-flat:artist-palette', 'わたしの しゅみは どくしょです。', 'わたしの しゅみは どくしょです。', 'Sở thích của tôi là đọc sách.', 'Sở thích'],
  ['えいが / アニメ', 'えいが / アニメ (eiga / anime)', 'Phim / Hoạt hình', 'fluent-emoji-flat:television', '日本の アニメが だいすきです。', 'にほんの アニメが だいすきです。', 'Tôi rất thích phim hoạt hình Nhật.', 'Sở thích'],
  ['どくしょ / マンガ', 'どくしょ / マンガ', 'Đọc sách / Truyện tranh', 'fluent-emoji-flat:open-book', 'やすみのひに マンガを よみます。', 'やすみのひに マンガを よみます。', 'Ngày nghỉ tôi đọc truyện tranh.', 'Sở thích'],
  ['サッカー / テニス', 'サッカー / テニス', 'Bóng đá / Tennis', 'fluent-emoji-flat:soccer-ball', 'ともだちと サッカーを します。', 'ともだちと サッカーを します。', 'Tôi đá bóng cùng bạn.', 'Thể thao'],
  ['すいえい / ジョギング', 'すいえい / ジョギング', 'Bơi lội / Chạy bộ', 'fluent-emoji-flat:person-swimming', 'まいあさ ジョギングを します。', 'まいあさ ジョギングを します。', 'Hàng sáng tôi chạy bộ.', 'Thể thao'],
  ['おんがく / うた', 'おんがく / うた (ongaku / uta)', 'Âm nhạc / Bài hát', 'fluent-emoji-flat:musical-notes', '日本の おんがくを ききます。', 'にほんの おんがくを ききます。', 'Tôi nghe nhạc Nhật Bản.', 'Âm nhạc'],
  ['カラオケ', 'カラオケ (karaoke)', 'Karaoke', 'fluent-emoji-flat:microphone', 'しゅうまつに カラオケへ 行きます。', 'しゅうまつに カラオケへ いきます。', 'Cuối tuần tôi đi hát karaoke.', 'Âm nhạc'],
  ['ギター / ピアノ', 'ギター / ピアノ', 'Đàn guitar / Đàn piano', 'fluent-emoji-flat:musical-keyboard', 'あねは ピアノを ひきます。', 'あねは ピアノを ひきます。', 'Chị gái tôi chơi đàn piano.', 'Âm nhạc'],
  ['いけばな / おりがみ', 'いけばな / おりがみ', 'Cắm hoa / Gấp giấy Origami', 'fluent-emoji-flat:bouquet', 'いけばなを ならっています。', 'いけばなを ならっています。', 'Tôi đang học cắm hoa Ikebana.', 'Văn hóa'],
  ['さどう / ぼんさい', 'さどう / ぼんさい', 'Trà đạo / Cây cảnh Bonsai', 'fluent-emoji-flat:teacup-without-handle', 'さどうに きょうみが あります。', 'さどうに きょうみが あります。', 'Tôi có hứng thú với trà đạo.', 'Văn hóa'],
]

const BAI_12: RawVocabTuple[] = [
  ['イベント', 'イベント (ibento)', 'Sự kiện', 'fluent-emoji-flat:sparkles', 'こうえんで イベントが あります。', 'こうえんで イベントが あります。', 'Ở công viên có sự kiện.', 'Sự kiện'],
  ['まつり', 'まつり (matsuri)', 'Lễ hội', 'fluent-emoji-flat:red-paper-lantern', 'なつまつりに いっしょに 行きませんか。', 'なつまつりに いっしょに いきませんか。', 'Cùng đi lễ hội mùa hè nhé?', 'Sự kiện'],
  ['はなび / はなびたいかい', 'はなび / はなびたいかい', 'Pháo hoa / Lễ hội pháo hoa', 'fluent-emoji-flat:fireworks', '8月に はなびたいかいが あります。', 'はちがつに はなびたいかいが あります。', 'Tháng 8 có lễ hội pháo hoa.', 'Sự kiện'],
  ['かぶき / すもう', 'かぶき / すもう', 'Kịch Kabuki / Võ Sumo', 'fluent-emoji-flat:performing-arts', 'とうきょうで すもうを 見ました。', 'とうきょうで すもうを みました。', 'Tôi đã xem đấu Sumo ở Tokyo.', 'Sự kiện'],
  ['コンサート / ショー', 'コンサート / ショー', 'Hòa nhạc / Buổi trình diễn', 'fluent-emoji-flat:musical-notes', 'コンサートは とても たのしかったです。', 'コンサートは とても たのしかったです。', 'Buổi hòa nhạc đã rất vui.', 'Sự kiện'],
  ['チケット', 'チケット (chiketto)', 'Vé', 'fluent-emoji-flat:ticket', 'コンサートの チケットを かいました。', 'コンサートの チケットを かいました。', 'Tôi đã mua vé buổi hòa nhạc.', 'Sự kiện'],
  ['ポスター / チラシ', 'ポスター / チラシ', 'Áp phích / Tờ rơi', 'fluent-emoji-flat:rolled-up-newspaper', 'えきで ポスターを 見ました。', 'えきで ポスターを みました。', 'Tôi đã xem áp phích ở nhà ga.', 'Sự kiện'],
  ['おしょうがつ', 'おしょうがつ (oshougatsu)', 'Tết', 'fluent-emoji-flat:pine-decoration', 'おしょうがつに かぞくと あつまります。', 'おしょうがつに かぞくと あつまります。', 'Dịp Tết tôi sum họp cùng gia đình.', 'Theo mùa'],
  ['はなみ / もみじがり', 'はなみ / もみじがり', 'Ngắm hoa anh đào / Ngắm lá đỏ', 'fluent-emoji-flat:cherry-blossom', 'はるに こうえんで はなみを します。', 'はるに こうえんで はなみを します。', 'Mùa xuân tôi ngắm hoa ở công viên.', 'Theo mùa'],
  ['なつやすみ / ふゆやすみ', 'なつやすみ / ふゆやすみ', 'Kỳ nghỉ hè / Kỳ nghỉ đông', 'fluent-emoji-flat:beach-with-umbrella', 'なつやすみに りょこうします。', 'なつやすみに りょこうします。', 'Kỳ nghỉ hè tôi đi du lịch.', 'Theo mùa'],
]

const BAI_13: RawVocabTuple[] = [
  ['のりもの', 'のりもの (norimono)', 'Phương tiện giao thông', 'fluent-emoji-flat:train', 'どんな のりもので 行きますか。', 'どんな のりもので いきますか。', 'Bạn đi bằng phương tiện gì?', 'Giao thông'],
  ['じてんしゃ / バイク', 'じてんしゃ / バイク', 'Xe đạp / Xe máy', 'fluent-emoji-flat:bicycle', 'じてんしゃで えきへ 行きます。', 'じてんしゃで えきへ いきます。', 'Tôi đi xe đạp ra nhà ga.', 'Phương tiện'],
  ['くるま / タクシー', 'くるま / タクシー', 'Ô tô / Taxi', 'fluent-emoji-flat:automobile', 'くうこうまで タクシーで 行きます。', 'くうこうまで タクシーで いきます。', 'Tôi đi taxi ra sân bay.', 'Phương tiện'],
  ['バス / でんしゃ', 'バス / でんしゃ', 'Xe buýt / Tàu điện', 'fluent-emoji-flat:bus', 'まいにち でんしゃで かいしゃへ 行きます。', 'まいにち でんしゃで かいしゃへ いきます。', 'Hàng ngày tôi đi làm bằng tàu điện.', 'Phương tiện'],
  ['ちかてつ / しんかんせん', 'ちかてつ / しんかんせん', 'Tàu điện ngầm / Tàu siêu tốc', 'fluent-emoji-flat:high-speed-train', 'しんかんせんは はやくて べんりです。', 'しんかんせんは はやくて べんりです。', 'Tàu Shinkansen vừa nhanh vừa tiện.', 'Phương tiện'],
  ['ひこうき / ふね', 'ひこうき / ふね', 'Máy bay / Thuyền', 'fluent-emoji-flat:airplane', 'ひこうきで 日本へ 来ました。', 'ひこうきで にほんへ きました。', 'Tôi đã đến Nhật bằng máy bay.', 'Phương tiện'],
  ['いりぐち / でぐち', 'いりぐち / でぐち', 'Lối vào / Lối ra', 'fluent-emoji-flat:door', '東口（ひがしぐち）で 会いましょう。', 'ひがしぐちで あいましょう。', 'Gặp nhau ở cửa Đông nhé.', 'Chỉ đường'],
  ['みぎ / ひだり / まっすぐ', 'みぎ / ひだり / まっすぐ', 'Phải / Trái / Đi thẳng', 'fluent-emoji-flat:right-arrow', 'まっすぐ いって、みぎに まがります。', 'まっすぐ いって、みぎに まがります。', 'Đi thẳng rồi rẽ phải.', 'Chỉ đường'],
  ['しんごう', 'しんごう (shingou)', 'Đèn giao thông', 'fluent-emoji-flat:vertical-traffic-light', 'つぎの しんごうを ひだりに まがって ください。', 'つぎの しんごうを ひだりに まがって ください。', 'Hãy rẽ trái ở đèn giao thông tiếp theo.', 'Chỉ đường'],
  ['ちかい / とおい / べんり', 'ちかい / とおい / べんり', 'Gần / Xa / Tiện lợi', 'fluent-emoji-flat:round-pushpin', 'いえは えきから ちかくて べんりです。', 'いえは えきから ちかくて べんりです。', 'Nhà gần ga nên rất tiện lợi.', 'Tính từ'],
]

const BAI_14: RawVocabTuple[] = [
  ['まち', 'まち (machi)', 'Khu phố, thị trấn', 'fluent-emoji-flat:cityscape', 'わたしの まちは しずかで あんぜんです。', 'わたしの まちは しずかで あんぜんです。', 'Khu phố tôi yên tĩnh và an toàn.', 'Phố phường'],
  ['おてら / じんじゃ', 'おてら / じんじゃ', 'Chùa / Đền thờ', 'fluent-emoji-flat:shinto-shrine', 'きょうとに ゆうめいな おてらが あります。', 'きょうとに ゆうめいな おてらが あります。', 'Ở Kyoto có ngôi chùa nổi tiếng.', 'Địa điểm'],
  ['こうばん / けいさつ', 'こうばん / けいさつ', 'Đồn cảnh sát / Cảnh sát', 'fluent-emoji-flat:police-car', 'えきの まえに こうばんが あります。', 'えきの まえに こうばんが あります。', 'Trước nhà ga có đồn cảnh sát.', 'Địa điểm'],
  ['としょかん', 'としょかん (toshokan)', 'Thư viện', 'fluent-emoji-flat:books', 'としょかんで 本を かります。', 'としょかんで ほんを かります。', 'Tôi mượn sách ở thư viện.', 'Địa điểm'],
  ['えいがかん', 'えいがかん (eigakan)', 'Rạp chiếu phim', 'fluent-emoji-flat:clapper-board', 'えいがかんで アニメを 見ました。', 'えいがかんで アニメを みました。', 'Tôi đã xem anime ở rạp chiếu phim.', 'Địa điểm'],
  ['どうぶつえん', 'どうぶつえん (doubutsuen)', 'Sở thú', 'fluent-emoji-flat:elephant', 'こどもと どうぶつえんへ 行きます。', 'こどもと どうぶつえんへ いきます。', 'Tôi đi sở thú cùng con.', 'Địa điểm'],
  ['デパート / しょうてんがい', 'デパート / しょうてんがい', 'TTTM / Khu phố mua sắm', 'fluent-emoji-flat:shopping-bags', 'しょうてんがいは いつも にぎやかです。', 'しょうてんがいは いつも にぎやかです。', 'Khu phố mua sắm lúc nào cũng nhộn nhịp.', 'Địa điểm'],
  ['えいぎょうじかん', 'えいぎょうじかん', 'Giờ mở cửa (kinh doanh)', 'fluent-emoji-flat:three-oclock', 'えいぎょうじかんは 10時から 9時までです。', 'えいぎょうじかんは じゅうじから くじまでです。', 'Giờ mở cửa từ 10 giờ đến 9 giờ.', 'Giờ mở cửa'],
  ['ていきゅうび', 'ていきゅうび (teikyuubi)', 'Ngày nghỉ định kỳ', 'fluent-emoji-flat:calendar', 'ていきゅうびは 月よう日です。', 'ていきゅうびは げつようびです。', 'Ngày nghỉ định kỳ là thứ Hai.', 'Giờ mở cửa'],
  ['あんぜん / あぶない', 'あんぜん / あぶない', 'An toàn / Nguy hiểm', 'fluent-emoji-flat:warning', 'このまちは とても あんぜんです。', 'このまちは とても あんぜんです。', 'Khu phố này rất an toàn.', 'Tính từ'],
]

const BAI_15: RawVocabTuple[] = [
  ['プレゼント / おみやげ', 'プレゼント / おみやげ', 'Quà tặng / Quà lưu niệm', 'fluent-emoji-flat:wrapped-gift', 'ともだちに プレゼントを かいます。', 'ともだちに プレゼントを かいます。', 'Tôi mua quà tặng cho bạn.', 'Quà tặng'],
  ['えはがき', 'えはがき (ehagaki)', 'Bưu thiếp ảnh', 'fluent-emoji-flat:envelope', 'ふじさんの えはがきを かいました。', 'ふじさんの えはがきを かいました。', 'Tôi đã mua bưu thiếp ảnh núi Phú Sĩ.', 'Quà tặng'],
  ['かさ', 'かさ (kasa)', 'Ô, dù', 'fluent-emoji-flat:umbrella', 'あかい かさが ほしいです。', 'あかい かさが ほしいです。', 'Tôi muốn có chiếc ô màu đỏ.', 'Đồ vật'],
  ['カメラ', 'カメラ (kamera)', 'Máy ảnh', 'fluent-emoji-flat:camera', 'あたらしい カメラが ほしいです。', 'あたらしい カメラが ほしいです。', 'Tôi muốn có một chiếc máy ảnh mới.', 'Đồ vật'],
  ['さいふ', 'さいふ (saifu)', 'Ví tiền', 'fluent-emoji-flat:purse', 'くろい さいふを かいました。', 'くろい さいふを かいました。', 'Tôi đã mua chiếc ví màu đen.', 'Đồ vật'],
  ['はし / はしおき', 'はし / はしおき', 'Đũa / Đồ kê đũa', 'fluent-emoji-flat:chopsticks', 'はしおきは にほんてきな おみやげです。', 'はしおきは にほんてきな おみやげです。', 'Đồ kê đũa là món quà đậm chất Nhật.', 'Quà tặng'],
  ['ハンカチ / はな', 'ハンカチ / はな', 'Khăn tay / Hoa', 'fluent-emoji-flat:bouquet', 'ははに きれいな はなを あげます。', 'ははに きれいな はなを あげます。', 'Tôi tặng hoa đẹp cho mẹ.', 'Quà tặng'],
  ['ぬいぐるみ / おもちゃ', 'ぬいぐるみ / おもちゃ', 'Thú bông / Đồ chơi', 'fluent-emoji-flat:teddy-bear', 'いもうとに ぬいぐるみを かいました。', 'いもうとに ぬいぐるみを かいました。', 'Tôi đã mua thú bông cho em gái.', 'Quà tặng'],
  ['かわいい / かっこいい', 'かわいい / かっこいい', 'Dễ thương / Phong cách', 'fluent-emoji-flat:smiling-face-with-hearts', 'このバッグは とても かわいいです。', 'このバッグは とても かわいいです。', 'Chiếc túi này rất dễ thương.', 'Tính từ'],
  ['すてき / おしゃれ', 'すてき / おしゃれ', 'Tuyệt vời / Hợp mốt', 'fluent-emoji-flat:sparkles', 'すてきな プレゼントを もらいました。', 'すてきな プレゼントを もらいました。', 'Tôi đã nhận được món quà tuyệt vời.', 'Tính từ'],
]

const BAI_16: RawVocabTuple[] = [
  ['ふく / きもの / ゆかた', 'ふく / きもの / ゆかた', 'Quần áo / Kimono / Yukata', 'fluent-emoji-flat:kimono', 'なつまつりに ゆかたを きます。', 'なつまつりに ゆかたを きます。', 'Tôi mặc yukata vào lễ hội mùa hè.', 'Thời trang'],
  ['シャツ / Tシャツ', 'シャツ / ティーシャツ', 'Áo sơ mi / Áo thun', 'fluent-emoji-flat:t-shirt', 'しろい Tシャツを ください。', 'しろい ティーシャツを ください。', 'Cho tôi chiếc áo thun màu trắng.', 'Thời trang'],
  ['ジャケット / コート', 'ジャケット / コート', 'Áo khoác ngắn / Áo khoác dài', 'fluent-emoji-flat:coat', 'このジャケットは いくらですか。', 'このジャケットは いくらですか。', 'Chiếc áo khoác này giá bao nhiêu?', 'Thời trang'],
  ['ジーンズ / スカート', 'ジーンズ / スカート', 'Quần bò / Chân váy', 'fluent-emoji-flat:jeans', 'あおい ジーンズを はきます。', 'あおい ジーンズを はきます。', 'Tôi mặc quần bò xanh.', 'Thời trang'],
  ['くつ / くつした', 'くつ / くつした', 'Giày / Tất vớ', 'fluent-emoji-flat:running-shoe', 'あたらしい くつを かいました。', 'あたらしい くつを かいました。', 'Tôi đã mua đôi giày mới.', 'Thời trang'],
  ['めがね / ぼうし', 'めがね / ぼうし', 'Kính mắt / Mũ nón', 'fluent-emoji-flat:glasses', 'ぼうしを かぶって でかけます。', 'ぼうしを かぶって でかけます。', 'Tôi đội mũ rồi đi ra ngoài.', 'Phụ kiện'],
  ['いろ (あか・あお・しろ・くろ)', 'いろ (iro)', 'Màu sắc (Đỏ・Xanh・Trắng・Đen)', 'fluent-emoji-flat:rainbow', 'どんな いろが すきですか。', 'どんな いろが すきですか。', 'Bạn thích màu gì?', 'Màu sắc'],
  ['サイズ (S・M・L)', 'サイズ (saizu)', 'Kích cỡ (S・M・L)', 'fluent-emoji-flat:straight-ruler', 'Mサイズは ありますか。', 'エムサイズは ありますか。', 'Có cỡ M không ạ?', 'Kích cỡ'],
  ['お金 / えん / おつり', 'おかね / えん / おつり', 'Tiền / Yên / Tiền thừa', 'fluent-emoji-flat:yen-banknote', 'ぜんぶで 3,000円です。', 'ぜんぶで さんぜんえんです。', 'Tổng cộng là 3.000 yên.', 'Mua sắm'],
  ['カード / レシート', 'カード / レシート', 'Thẻ / Hóa đơn', 'fluent-emoji-flat:receipt', 'カードで はらいます。', 'カードで はらいます。', 'Tôi thanh toán bằng thẻ.', 'Mua sắm'],
]

const BAI_17: RawVocabTuple[] = [
  ['キャンプ', 'キャンプ (kyanpu)', 'Cắm trại', 'fluent-emoji-flat:camping', 'しゅうまつに やまで キャンプを しました。', 'しゅうまつに やまで キャンプを しました。', 'Cuối tuần tôi đã đi cắm trại trên núi.', 'Ngày nghỉ'],
  ['バーベキュー', 'バーベキュー (baabekyuu)', 'Tiệc nướng BBQ', 'fluent-emoji-flat:cut-of-meat', 'ともだちと バーベキューを しました。', 'ともだちと バーベキューを しました。', 'Tôi đã nướng BBQ cùng bạn bè.', 'Ngày nghỉ'],
  ['やまのぼり', 'やまのぼり (yamanobori)', 'Leo núi', 'fluent-emoji-flat:person-climbing', 'あきに やまのぼりを します。', 'あきに やまのぼりを します。', 'Mùa thu tôi đi leo núi.', 'Ngày nghỉ'],
  ['つり（を）します', 'つりします (tsuri shimasu)', 'Câu cá', 'fluent-emoji-flat:fishing-pole', 'うみで つりを しました。', 'うみで つりを しました。', 'Tôi đã câu cá ở biển.', 'Ngày nghỉ'],
  ['しゃしんを とります', 'しゃしんをとります', 'Chụp ảnh', 'fluent-emoji-flat:camera', 'こうえんで しゃしんを とりました。', 'こうえんで しゃしんを とりました。', 'Tôi đã chụp ảnh ở công viên.', 'Ngày nghỉ'],
  ['うれしい / たのしい', 'うれしい / たのしい', 'Vui mừng / Vui vẻ', 'fluent-emoji-flat:grinning-face-with-smiling-eyes', 'きのうは とても たのしかったです。', 'きのうは とても たのしかったです。', 'Hôm qua đã rất vui.', 'Cảm xúc'],
  ['おもしろい / すばらしい', 'おもしろい / すばらしい', 'Thú vị / Tuyệt vời', 'fluent-emoji-flat:glowing-star', 'このえいがは とても おもしろいです。', 'このえいがは とても おもしろいです。', 'Bộ phim này rất thú vị.', 'Cảm xúc'],
  ['かなしい / こわい', 'かなしい / こわい', 'Buồn rầu / Sợ hãi', 'fluent-emoji-flat:fearful-face', 'ホラーえいがは こわかったです。', 'ホラーえいがは こわかったです。', 'Phim kinh dị đã rất đáng sợ.', 'Cảm xúc'],
  ['つまらない', 'つまらない (tsumaranai)', 'Nhàm chán', 'fluent-emoji-flat:unamused-face', 'あまり おもしろくなかったです。つまらなかったです。', 'あまり おもしろくなかったです。つまらなかったです。', 'Không hay lắm, hơi nhàm chán.', 'Cảm xúc'],
  ['つかれます', 'つかれます (tsukaremasu)', 'Mệt', 'fluent-emoji-flat:weary-face', 'すこし つかれましたから、やすみます。', 'すこし つかれましたから、やすみます。', 'Vì hơi mệt nên tôi nghỉ ngơi.', 'Cảm xúc'],
]

const BAI_18: RawVocabTuple[] = [
  ['りょこう（します）', 'りょこうします (ryokou shimasu)', 'Du lịch', 'fluent-emoji-flat:airplane', 'らいねん 日本へ りょこうしたいです。', 'らいねん にほんへ りょこうしたいです。', 'Năm sau tôi muốn đi du lịch Nhật Bản.', 'Du lịch'],
  ['かんこうち', 'かんこうち (kankouchi)', 'Điểm du lịch', 'fluent-emoji-flat:world-map', 'きょうとは ゆうめいな かんこうちです。', 'きょうとは ゆうめいな かんこうちです。', 'Kyoto là điểm du lịch nổi tiếng.', 'Du lịch'],
  ['とうきょう / ふじさん', 'とうきょう / ふじさん', 'Tokyo / Núi Phú Sĩ', 'fluent-emoji-flat:mount-fuji', 'ふじさんを 見たいです。', 'ふじさんを みたいです。', 'Tôi muốn ngắm núi Phú Sĩ.', 'Du lịch'],
  ['ホテル / りょかん', 'ホテル / りょかん', 'Khách sạn / Lữ quán kiểu Nhật', 'fluent-emoji-flat:hotel', 'りょかんに とまりたいです。', 'りょかんに とまりたいです。', 'Tôi muốn nghỉ lại ở lữ quán kiểu Nhật.', 'Du lịch'],
  ['よやく（を）します', 'よやくします (yoyaku shimasu)', 'Đặt trước', 'fluent-emoji-flat:calendar', 'ホテルを よやくしました。', 'ホテルを よやくしました。', 'Tôi đã đặt trước khách sạn.', 'Du lịch'],
  ['くうこう', 'くうこう (kuukou)', 'Sân bay', 'fluent-emoji-flat:airplane-departure', 'あさ 8じに くうこうへ 行きます。', 'あさ はちじに くうこうへ いきます。', '8 giờ sáng tôi ra sân bay.', 'Du lịch'],
  ['スーツケース / にもつ', 'スーツケース / にもつ', 'Va-li / Hành lý', 'fluent-emoji-flat:luggage', 'スーツケースに ふくを いれます。', 'スーツケースに ふくを いれます。', 'Tôi xếp quần áo vào va-li.', 'Hành lý'],
  ['パスポート / ビザ', 'パスポート / ビザ', 'Hộ chiếu / Thị thực (Visa)', 'fluent-emoji-flat:passport-control', 'パスポートを わすれないで ください。', 'パスポートを わすれないで ください。', 'Xin đừng quên hộ chiếu.', 'Hành lý'],
  ['きっぷ / ちず', 'きっぷ / ちず', 'Vé / Bản đồ', 'fluent-emoji-flat:ticket', 'ちずを 見ながら あるきます。', 'ちずを みながら あるきます。', 'Tôi vừa xem bản đồ vừa đi bộ.', 'Hành lý'],
  ['おすし / てんぷら', 'おすし / てんぷら', 'Sushi / Tempura', 'fluent-emoji-flat:sushi', '日本で おすしを 食べたいです。', 'にほんで おすしを たべたいです。', 'Tôi muốn ăn sushi ở Nhật Bản.', 'Ẩm thực'],
]

export const JN5V_LESSONS_1_TO_4: Lesson[] = [
  {
    id: 'jn5v-hcm26-08-bai-1-2',
    lessonNumber: 1,
    title: 'Bài 1–2',
    subtitle: 'Tiếng Nhật & từ vựng lớp học',
    grammar: [],
    vocab: buildExtraVocab('b1-2', BAI_1_2),
  },
  {
    id: 'jn5v-hcm26-08-bai-3',
    lessonNumber: 3,
    title: 'Bài 3',
    subtitle: 'Giới thiệu bản thân & nghề nghiệp',
    grammar: [],
    vocab: buildExtraVocab('b3', BAI_3),
  },
  {
    id: 'jn5v-hcm26-08-bai-4',
    lessonNumber: 4,
    title: 'Bài 4',
    subtitle: 'Gia đình, thú cưng, đất nước & ngôn ngữ',
    grammar: [],
    vocab: buildExtraVocab('b4', BAI_4),
  },
]

export const JN5V_LESSONS_11_TO_18: Lesson[] = [
  {
    id: 'jn5v-hcm26-08-bai-11',
    lessonNumber: 11,
    title: 'Bài 11',
    subtitle: 'Sở thích & văn hóa truyền thống',
    grammar: [],
    vocab: buildExtraVocab('b11', BAI_11),
  },
  {
    id: 'jn5v-hcm26-08-bai-12',
    lessonNumber: 12,
    title: 'Bài 12',
    subtitle: 'Sự kiện & lễ hội theo mùa',
    grammar: [],
    vocab: buildExtraVocab('b12', BAI_12),
  },
  {
    id: 'jn5v-hcm26-08-bai-13',
    lessonNumber: 13,
    title: 'Bài 13',
    subtitle: 'Phương tiện giao thông & chỉ đường',
    grammar: [],
    vocab: buildExtraVocab('b13', BAI_13),
  },
  {
    id: 'jn5v-hcm26-08-bai-14',
    lessonNumber: 14,
    title: 'Bài 14',
    subtitle: 'Tòa nhà, địa điểm & giờ mở cửa',
    grammar: [],
    vocab: buildExtraVocab('b14', BAI_14),
  },
  {
    id: 'jn5v-hcm26-08-bai-15',
    lessonNumber: 15,
    title: 'Bài 15',
    subtitle: 'Quà tặng & quà lưu niệm',
    grammar: [],
    vocab: buildExtraVocab('b15', BAI_15),
  },
  {
    id: 'jn5v-hcm26-08-bai-16',
    lessonNumber: 16,
    title: 'Bài 16',
    subtitle: 'Thời trang, màu sắc & mua sắm',
    grammar: [],
    vocab: buildExtraVocab('b16', BAI_16),
  },
  {
    id: 'jn5v-hcm26-08-bai-17',
    lessonNumber: 17,
    title: 'Bài 17',
    subtitle: 'Hoạt động ngày nghỉ & cảm xúc',
    grammar: [],
    vocab: buildExtraVocab('b17', BAI_17),
  },
  {
    id: 'jn5v-hcm26-08-bai-18',
    lessonNumber: 18,
    title: 'Bài 18',
    subtitle: 'Du lịch & chuẩn bị hành lý',
    grammar: [],
    vocab: buildExtraVocab('b18', BAI_18),
  },
]
