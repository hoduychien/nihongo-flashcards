import type { Lesson, Topic, VocabItem } from '../../../types/vocab'
import type { RawVocabTuple } from '../minna-n5/helpers'
import { JN5V_LESSONS_1_TO_4, JN5V_LESSONS_11_TO_18 } from './extra-lessons'
import { JN5V_GRAMMAR_BY_LESSON_ID } from './grammar'

function buildVocab(lessonKey: string, rows: RawVocabTuple[]): VocabItem[] {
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

const BAI_5: RawVocabTuple[] = [
  ['ぎんこう', 'ぎんこう (ginkou)', 'Ngân hàng', 'fluent-emoji-flat:bank', 'えきの まえに ぎんこうが あります。', 'えきの まえに ぎんこうが あります。', 'Trước nhà ga có ngân hàng.', 'Địa điểm'],
  ['びょういん', 'びょういん (byouin)', 'Bệnh viện', 'fluent-emoji-flat:hospital', 'あした びょういんへ 行きます。', 'あした びょういんへ いきます。', 'Ngày mai tôi đi bệnh viện.', 'Địa điểm'],
  ['スーパー', 'スーパー (suupaa)', 'Siêu thị', 'fluent-emoji-flat:shopping-cart', 'スーパーで くだものを 買います。', 'スーパーで くだものを かいます。', 'Tôi mua trái cây ở siêu thị.', 'Địa điểm'],
  ['コンビニ', 'コンビニ (konbini)', 'Cửa hàng tiện lợi', 'fluent-emoji-flat:convenience-store', 'いえの ちかくに コンビニが あります。', 'いえの ちかくに コンビニが あります。', 'Gần nhà có cửa hàng tiện lợi.', 'Địa điểm'],
  ['レストラン', 'レストラン (resutoran)', 'Nhà hàng', 'fluent-emoji-flat:fork-and-knife-with-plate', 'レストランで 晩ごはんを 食べます。', 'レストランで ばんごはんを たべます。', 'Tôi ăn tối ở nhà hàng.', 'Địa điểm'],
  ['カフェ', 'カフェ (kafe)', 'Quán cà phê', 'fluent-emoji-flat:hot-beverage', 'ともだちと カフェで コーヒーを 飲みます。', 'ともだちと カフェで コーヒーを のみます。', 'Tôi uống cà phê ở quán cà phê cùng bạn.', 'Địa điểm'],
  ['えき', 'えき (eki)', 'Ga tàu', 'fluent-emoji-flat:station', 'あるいて えきへ 行きます。', 'あるいて えきへ いきます。', 'Tôi đi bộ ra ga tàu.', 'Địa điểm'],
  ['こうえん', 'こうえん (kouen)', 'Công viên', 'fluent-emoji-flat:national-park', 'にちようびに こうえんを さんぽします。', 'にちようびに こうえんを さんぽします。', 'Chủ nhật tôi đi dạo ở công viên.', 'Địa điểm'],
  ['郵便局', 'ゆうびんきょく (yuubinkyoku)', 'Bưu điện', 'fluent-emoji-flat:post-office', '郵便局は 9時から 5時までです。', 'ゆうびんきょくは くじから ごじまでです。', 'Bưu điện mở cửa từ 9 giờ đến 5 giờ.', 'Địa điểm'],
  ['本屋', 'ほんや (honya)', 'Tiệm sách', 'fluent-emoji-flat:books', '本屋で 日本語の 本を 買いました。', 'ほんやで にほんごの ほんを かいました。', 'Tôi đã mua sách tiếng Nhật ở tiệm sách.', 'Địa điểm'],
]

const BAI_6: RawVocabTuple[] = [
  ['りょうり', 'りょうり (ryouri)', 'Món ăn / Nấu ăn', 'fluent-emoji-flat:cooking', 'わたしは 日本の りょうりが すきです。', 'わたしは にほんの りょうりが すきです。', 'Tôi thích món ăn Nhật Bản.', 'Ẩm thực'],
  ['3じ', 'さんじ (sanji)', '3 giờ', 'fluent-emoji-flat:three-oclock', 'いま、3じです。', 'いま、さんじです。', 'Bây giờ là 3 giờ.', 'Giờ giấc'],
  ['5じはん', 'ごじはん (gojihan)', '5 giờ rưỡi', 'fluent-emoji-flat:alarm-clock', 'しごとは 5じはんに おわります。', 'しごとは ごじはんに おわります。', 'Công việc kết thúc lúc 5 giờ rưỡi.', 'Giờ giấc'],
  ['朝ごはん', 'あさごはん (asagohan)', 'Bữa sáng', 'fluent-emoji-flat:bread', 'まいあさ 7じに 朝ごはんを 食べます。', 'まいあさ しちじに あさごはんを たべます。', 'Hàng sáng tôi ăn sáng lúc 7 giờ.', 'Bữa ăn'],
  ['昼ごはん', 'ひるごはん (hirugohan)', 'Bữa trưa', 'fluent-emoji-flat:bento-box', '12じに 昼ごはんを 食べます。', 'じゅうにじに ひるごはんを たべます。', 'Tôi ăn trưa lúc 12 giờ.', 'Bữa ăn'],
  ['晩ごはん', 'ばんごはん (bangohan)', 'Bữa tối', 'fluent-emoji-flat:curry-rice', 'うちで かぞくと 晩ごはんを 食べます。', 'うちで かぞくと ばんごはんを たべます。', 'Tôi ăn tối cùng gia đình ở nhà.', 'Bữa ăn'],
  ['コーヒー', 'コーヒー (koohii)', 'Cà phê', 'fluent-emoji-flat:hot-beverage', 'あさ、コーヒーを のみます。', 'あさ、コーヒーを のみます。', 'Buổi sáng tôi uống cà phê.', 'Đồ uống'],
  ['お茶', 'おちゃ (ocha)', 'Trà', 'fluent-emoji-flat:teacup-without-handle', 'つめたい お茶を ください。', 'つめたい おちゃを ください。', 'Cho tôi một ly trà lạnh.', 'Đồ uống'],
  ['水', 'みず (mizu)', 'Nước', 'fluent-emoji-flat:droplet', 'まいにち 水を たくさん のみます。', 'まいにち みずを たくさん のみます。', 'Hàng ngày tôi uống nhiều nước.', 'Đồ uống'],
  ['くだもの', 'くだもの (kudamono)', 'Trái cây', 'fluent-emoji-flat:red-apple', 'スーパーで くだものを 買いました。', 'スーパーで くだものを かいました。', 'Tôi đã mua trái cây ở siêu thị.', 'Ẩm thực'],
]

const BAI_7: RawVocabTuple[] = [
  ['あさ', 'あさ (asa)', 'Buổi sáng', 'fluent-emoji-flat:sunrise', 'あさ、6じに おきます。', 'あさ、ろくじに おきます。', 'Buổi sáng tôi thức dậy lúc 6 giờ.', 'Thời gian'],
  ['ひる', 'ひる (hiru)', 'Buổi trưa', 'fluent-emoji-flat:sun', 'ひる、レストランで たべます。', 'ひる、レストランで たべます。', 'Buổi trưa tôi ăn ở nhà hàng.', 'Thời gian'],
  ['ばん / よる', 'ばん (ban) / よる (yoru)', 'Buổi tối', 'fluent-emoji-flat:crescent-moon', 'よる、11じに ねます。', 'よる、じゅういちじに ねます。', 'Buổi tối tôi ngủ lúc 11 giờ.', 'Thời gian'],
  ['きょう', 'きょう (kyou)', 'Hôm nay', 'fluent-emoji-flat:calendar', 'きょうは にほんごを べんきょうします。', 'きょうは にほんごを べんきょうします。', 'Hôm nay tôi học tiếng Nhật.', 'Ngày tháng'],
  ['あした', 'あした (ashita)', 'Ngày mai', 'fluent-emoji-flat:spiral-calendar', 'あした、えきで ともだちに あいます。', 'あした、えきで ともだちに あいます。', 'Ngày mai tôi gặp bạn ở nhà ga.', 'Ngày tháng'],
  ['きのう', 'きのう (kinou)', 'Hôm qua', 'fluent-emoji-flat:tear-off-calendar', 'きのう、スーパーへ いきました。', 'きのう、スーパーへ いきました。', 'Hôm qua tôi đã đi siêu thị.', 'Ngày tháng'],
  ['まいにち', 'まいにち (mainichi)', 'Hàng ngày', 'fluent-emoji-flat:repeat-button', 'まいにち 1じかん べんきょうします。', 'まいにち いちじかん べんきょうします。', 'Hàng ngày tôi học 1 tiếng.', 'Tần suất'],
  ['まいあさ', 'まいあさ (maiasa)', 'Hàng sáng', 'fluent-emoji-flat:sunrise-over-mountains', 'まいあさ コーヒーを のみます。', 'まいあさ コーヒーを のみます。', 'Hàng sáng tôi uống cà phê.', 'Tần suất'],
  ['まいばん', 'まいばん (maiban)', 'Hàng tối', 'fluent-emoji-flat:night-with-stars', 'まいばん 10じごろ ねます。', 'まいばん じゅうじごろ ねます。', 'Hàng tối tôi ngủ khoảng 10 giờ.', 'Tần suất'],
  ['やすみ', 'やすみ (yasumi)', 'Nghỉ ngơi / Ngày nghỉ', 'fluent-emoji-flat:couch-and-lamp', 'にちようびは やすみです。', 'にちようびは やすみです。', 'Chủ nhật là ngày nghỉ.', 'Sinh hoạt'],
]

const BAI_8: RawVocabTuple[] = [
  ['いま', 'いま (ima)', 'Bây giờ', 'fluent-emoji-flat:one-oclock', 'いま、なんじですか。', 'いま、なんじですか。', 'Bây giờ là mấy giờ?', 'Thời gian'],
  ['…じ', '…じ (…ji)', '… giờ', 'fluent-emoji-flat:three-oclock', 'いま、8じです。', 'いま、はちじです。', 'Bây giờ là 8 giờ.', 'Giờ phút'],
  ['…ふん / …ぷん', '…ふん / …ぷん (…fun / …pun)', '… phút', 'fluent-emoji-flat:stopwatch', '8じ15ふんです。', 'はちじ じゅうごふんです。', 'Là 8 giờ 15 phút.', 'Giờ phút'],
  ['はん', 'はん (han)', 'Rưỡi (30 phút)', 'fluent-emoji-flat:timer-clock', '6じはんに おきます。', 'ろくじはんに おきます。', 'Tôi dậy lúc 6 giờ rưỡi.', 'Giờ phút'],
  ['なんじ', 'なんじ (nanji)', 'Mấy giờ', 'fluent-emoji-flat:red-question-mark', 'かいぎは なんじからですか。', 'かいぎは なんじからですか。', 'Cuộc họp từ mấy giờ vậy?', 'Hỏi giờ'],
  ['なんぷん', 'なんぷん (nanpun)', 'Mấy phút', 'fluent-emoji-flat:mantelpiece-clock', 'いま、なんじ なんぷんですか。', 'いま、なんじ なんぷんですか。', 'Bây giờ là mấy giờ mấy phút?', 'Hỏi giờ'],
  ['ごぜん', 'ごぜん (gozen)', 'Buổi sáng (AM)', 'fluent-emoji-flat:sunrise', 'ごぜん 9じに かいしゃへ 行きます。', 'ごぜん くじに かいしゃへ いきます。', '9 giờ sáng tôi đi đến công ty.', 'Thời gian'],
  ['ごご', 'ごご (gogo)', 'Buổi chiều (PM)', 'fluent-emoji-flat:sun-behind-small-cloud', 'ごご 2じから べんきょうします。', 'ごご にじから べんきょうします。', 'Tôi học từ 2 giờ chiều.', 'Thời gian'],
  ['おきます', 'おきます (okimasu)', 'Thức dậy', 'fluent-emoji-flat:alarm-clock', 'あさ 6じに おきます。', 'あさ ろくじに おきます。', 'Buổi sáng tôi thức dậy lúc 6 giờ.', 'Động từ'],
  ['ねます', 'ねます (nemasu)', 'Ngủ', 'fluent-emoji-flat:sleeping-face', 'まいばん 11じに ねます。', 'まいばん じゅういちじに ねます。', 'Hàng tối tôi đi ngủ lúc 11 giờ.', 'Động từ'],
]

const BAI_9: RawVocabTuple[] = [
  ['げつようび', 'げつようび (getsuyoubi)', 'Thứ Hai', 'fluent-emoji-flat:crescent-moon', 'げつようびから はたらきます。', 'げつようびから はたらきます。', 'Tôi bắt đầu làm việc từ thứ Hai.', 'Thứ trong tuần'],
  ['かようび', 'かようび (kayoubi)', 'Thứ Ba', 'fluent-emoji-flat:fire', 'かようびに 日本語の クラスが あります。', 'かようびに にほんごの クラスが あります。', 'Thứ Ba có lớp tiếng Nhật.', 'Thứ trong tuần'],
  ['すいようび', 'すいようび (suiyoubi)', 'Thứ Tư', 'fluent-emoji-flat:droplet', 'すいようびは 7じまで はたらきます。', 'すいようびは しちじまで はたらきます。', 'Thứ Tư tôi làm việc đến 7 giờ.', 'Thứ trong tuần'],
  ['もくようび', 'もくようび (mokuyoubi)', 'Thứ Năm', 'fluent-emoji-flat:evergreen-tree', 'もくようびに スーパーへ 行きます。', 'もくようびに スーパーへ いきます。', 'Thứ Năm tôi đi siêu thị.', 'Thứ trong tuần'],
  ['きんようび', 'きんようび (kinyoubi)', 'Thứ Sáu', 'fluent-emoji-flat:coin', 'きんようびの よる、カフェへ 行きます。', 'きんようびの よる、カフェへ いきます。', 'Tối thứ Sáu tôi đi quán cà phê.', 'Thứ trong tuần'],
  ['どようび', 'どようび (doyoubi)', 'Thứ Bảy', 'fluent-emoji-flat:mountain', 'どようびと にちようびは やすみます。', 'どようびと にちようびは やすみます。', 'Thứ Bảy và Chủ Nhật tôi nghỉ.', 'Thứ trong tuần'],
  ['にちようび', 'にちようび (nichiyoubi)', 'Chủ Nhật', 'fluent-emoji-flat:sun', 'にちようびに こうえんへ 行きます。', 'にちようびに こうえんへ いきます。', 'Chủ Nhật tôi đi công viên.', 'Thứ trong tuần'],
  ['なんようび', 'なんようび (nanyoubi)', 'Thứ Mấy', 'fluent-emoji-flat:calendar', 'きょうは なんようびですか。', 'きょうは なんようびですか。', 'Hôm nay là thứ mấy?', 'Thứ trong tuần'],
  ['はたらきます', 'はたらきます (hatarakimasu)', 'Làm việc', 'fluent-emoji-flat:laptop', '9じから 5じまで はたらきます。', 'くじから ごじまで はたらきます。', 'Tôi làm việc từ 9 giờ đến 5 giờ.', 'Động từ'],
  ['やすみます', 'やすみます (yasumimasu)', 'Nghỉ ngơi', 'fluent-emoji-flat:person-in-lotus-position', 'あしたは かいしゃを やすみます。', 'あしたは かいしゃを やすみます。', 'Ngày mai tôi nghỉ làm.', 'Động từ'],
]

const BAI_10: RawVocabTuple[] = [
  ['たべます', 'たべます (tabemasu)', 'Ăn', 'fluent-emoji-flat:steaming-bowl', 'まいあさ パンを たべます。', 'まいあさ パンを たべます。', 'Hàng sáng tôi ăn bánh mì.', 'Động từ'],
  ['のみます', 'のみます (nomimasu)', 'Uống', 'fluent-emoji-flat:cup-with-straw', 'カフェで コーヒーを のみます。', 'カフェで コーヒーを のみます。', 'Tôi uống cà phê ở quán cà phê.', 'Động từ'],
  ['かいます', 'かいます (kaimasu)', 'Mua', 'fluent-emoji-flat:shopping-bags', '本屋で 本を かいます。', 'ほんやで ほんを かいます。', 'Tôi mua sách ở tiệm sách.', 'Động từ'],
  ['よみます', 'よみます (yomimasu)', 'Đọc', 'fluent-emoji-flat:open-book', 'まいばん 本を よみます。', 'まいばん ほんを よみます。', 'Hàng tối tôi đọc sách.', 'Động từ'],
  ['かきます', 'かきます (kakimasu)', 'Viết / Vẽ', 'fluent-emoji-flat:writing-hand', 'ノートに なまえを かきます。', 'ノートに なまえを かきます。', 'Tôi viết tên vào vở.', 'Động từ'],
  ['ききます', 'ききます (kikimasu)', 'Nghe / Hỏi', 'fluent-emoji-flat:headphone', 'へやで おんがくを ききます。', 'へやで おんがくを ききます。', 'Tôi nghe nhạc ở trong phòng.', 'Động từ'],
  ['みます', 'みます (mimasu)', 'Xem / Nhìn', 'fluent-emoji-flat:television', 'しゅうまつに えいがを みます。', 'しゅうまつに えいがを みます。', 'Cuối tuần tôi xem phim.', 'Động từ'],
  ['します', 'します (shimasu)', 'Làm / Chơi', 'fluent-emoji-flat:soccer-ball', 'にちようびに スポーツを します。', 'にちようびに スポーツを します。', 'Chủ nhật tôi chơi thể thao.', 'Động từ'],
  ['べんきょうします', 'べんきょうします (benkyoushimasu)', 'Học tập', 'fluent-emoji-flat:graduation-cap', 'まいにち 日本語を べんきょうします。', 'まいにち にほんごを べんきょうします。', 'Hàng ngày tôi học tiếng Nhật.', 'Động từ'],
  ['スポーツ', 'スポーツ (supootsu)', 'Thể thao', 'fluent-emoji-flat:person-running', 'わたしは スポーツが すきです。', 'わたしは スポーツが すきです。', 'Tôi thích thể thao.', 'Hoạt động'],
]

const BAI_11_18: RawVocabTuple[] = [
  ['かんたん', 'かんたん (kantan)', 'Đơn giản / Dễ', 'fluent-emoji-flat:check-mark-button', 'このもんだいは かんたんです。', 'このもんだいは かんたんです。', 'Câu hỏi này rất đơn giản.', 'Tính từ'],
  ['ひろい', 'ひろい (hiroi)', 'Rộng', 'fluent-emoji-flat:house-with-garden', 'このこうえんは とても ひろいです。', 'このこうえんは とても ひろいです。', 'Công viên này rất rộng.', 'Tính từ'],
  ['せまい', 'せまい (semai)', 'Hẹp', 'fluent-emoji-flat:package', 'わたしの へやは すこし せまいです。', 'わたしの へやは すこし せまいです。', 'Phòng của tôi hơi hẹp.', 'Tính từ'],
  ['あたらしい', 'あたらしい (atarashii)', 'Mới', 'fluent-emoji-flat:new-button', 'あたらしい スーパーが できました。', 'あたらしい スーパーが できました。', 'Một siêu thị mới đã mở.', 'Tính từ'],
  ['ふるい', 'ふるい (furui)', 'Cũ', 'fluent-emoji-flat:scroll', 'これは ふるい 本です。', 'これは ふるい ほんです。', 'Đây là một quyển sách cũ.', 'Tính từ'],
  ['きれい', 'きれい (kirei)', 'Đẹp / Sạch sẽ', 'fluent-emoji-flat:cherry-blossom', 'このまちは とても きれいです。', 'このまちは とても きれいです。', 'Thành phố này rất đẹp và sạch sẽ.', 'Tính từ'],
  ['しずか', 'しずか (shizuka)', 'Yên tĩnh', 'fluent-emoji-flat:shushing-face', 'よるの こうえんは しずかです。', 'よるの こうえんは しずかです。', 'Công viên buổi tối yên tĩnh.', 'Tính từ'],
  ['にぎやか', 'にぎやか (nigiyaka)', 'Nhộn nhịp / Sầm uất', 'fluent-emoji-flat:party-popper', 'えきの まえは いつも にぎやかです。', 'えきの まえは いつも にぎやかです。', 'Trước nhà ga lúc nào cũng nhộn nhịp.', 'Tính từ'],
  ['ゆうめい', 'ゆうめい (yuumei)', 'Nổi tiếng', 'fluent-emoji-flat:star', 'ここは ゆうめいな レストランです。', 'ここは ゆうめいな レストランです。', 'Đây là một nhà hàng nổi tiếng.', 'Tính từ'],
  ['じょうず', 'じょうず (jouzu)', 'Giỏi / Khéo léo', 'fluent-emoji-flat:trophy', 'ランさんは りょうりが じょうずです。', 'ランさんは りょうりが じょうずです。', 'Chị Lan nấu ăn rất giỏi.', 'Tính từ'],
]

const TRO_TU_DEM: RawVocabTuple[] = [
  ['一つ', 'ひとつ (hitotsu)', '1 cái (đồ vật chung)', 'fluent-emoji-flat:red-apple', 'りんごを 一つ ください。', 'りんごを ひとつ ください。', 'Cho tôi 1 quả táo.', 'Trợ từ đếm'],
  ['二つ', 'ふたつ (futatsu)', '2 cái', 'fluent-emoji-flat:package', 'かばんが 二つ あります。', 'かばんが ふたつ あります。', 'Có 2 cái túi xách.', 'Trợ từ đếm'],
  ['三つ', 'みっつ (mittsu)', '3 cái', 'fluent-emoji-flat:shortcake', 'ケーキを 三つ かいました。', 'ケーキを みっつ かいました。', 'Tôi đã mua 3 cái bánh.', 'Trợ từ đếm'],
  ['四つ', 'よっつ (yottsu)', '4 cái', 'fluent-emoji-flat:chair', 'へやに いすが 四つ あります。', 'へやに いすが よっつ あります。', 'Trong phòng có 4 cái ghế.', 'Trợ từ đếm'],
  ['五つ', 'いつつ (itsutsu)', '5 cái', 'fluent-emoji-flat:wrapped-gift', 'おみやげを 五つ かいました。', 'おみやげを いつつ かいました。', 'Tôi đã mua 5 món quà.', 'Trợ từ đếm'],
  ['一人', 'ひとり (hitori)', '1 người', 'fluent-emoji-flat:person-standing', '一人で カフェへ 行きます。', 'ひとりで カフェへ いきます。', 'Tôi đi quán cà phê một mình.', 'Trợ từ đếm'],
  ['二人', 'ふたり (futari)', '2 người', 'noto:people-holding-hands', 'ともだちと 二人で べんきょうします。', 'ともだちと ふたりで べんきょうします。', 'Tôi học 2 người cùng bạn.', 'Trợ từ đếm'],
  ['～人', '～にん (~nin)', 'Đếm số người', 'noto:family', 'かぞくは 四人です。', 'かぞくは よにんです。', 'Gia đình tôi có 4 người.', 'Trợ từ đếm'],
  ['～台', '～だい (~dai)', 'Đếm máy móc, xe cộ', 'fluent-emoji-flat:automobile', 'パソコンが 二台 あります。', 'パソコンが にだい あります。', 'Có 2 chiếc máy tính.', 'Trợ từ đếm'],
  ['～本', '～ほん / ぼん / ぽん (~hon)', 'Đếm vật dài', 'fluent-emoji-flat:pencil', 'えんぴつを 三本 かいました。', 'えんぴつを さんぼん かいました。', 'Tôi đã mua 3 cây bút chì.', 'Trợ từ đếm'],
]

const rawLessons: Lesson[] = [
  ...JN5V_LESSONS_1_TO_4,
  {
    id: 'jn5v-hcm26-08-bai-5',
    lessonNumber: 5,
    title: 'Bài 5',
    subtitle: 'Địa điểm quen thuộc & Sở thích ăn uống (Marugoto Bài 5)',
    grammar: [],
    vocab: buildVocab('b5', BAI_5),
  },
  {
    id: 'jn5v-hcm26-08-bai-6',
    lessonNumber: 6,
    title: 'Bài 6',
    subtitle: 'Ẩm thực, giờ ăn & gọi món (Marugoto Bài 6)',
    grammar: [],
    vocab: buildVocab('b6', BAI_6),
  },
  {
    id: 'jn5v-hcm26-08-bai-7',
    lessonNumber: 7,
    title: 'Bài 7',
    subtitle: 'Thời gian, ngày tháng & mô tả nhà cửa (Marugoto Bài 7)',
    grammar: [],
    vocab: buildVocab('b7', BAI_7),
  },
  {
    id: 'jn5v-hcm26-08-bai-8',
    lessonNumber: 8,
    title: 'Bài 8',
    subtitle: 'Giờ phút, sinh hoạt & vị trí đồ vật (Marugoto Bài 8)',
    grammar: [],
    vocab: buildVocab('b8', BAI_8),
  },
  {
    id: 'jn5v-hcm26-08-bai-9',
    lessonNumber: 9,
    title: 'Bài 9',
    subtitle: 'Thứ trong tuần, giờ giấc & làm việc (Marugoto Bài 9)',
    grammar: [],
    vocab: buildVocab('b9', BAI_9),
  },
  {
    id: 'jn5v-hcm26-08-bai-10',
    lessonNumber: 10,
    title: 'Bài 10',
    subtitle: 'Động từ sinh hoạt, lịch tuần & tặng quà (Marugoto Bài 10)',
    grammar: [],
    vocab: buildVocab('b10', BAI_10),
  },
  {
    id: 'jn5v-hcm26-08-bai-11-18',
    lessonNumber: 11,
    title: 'Bài 11 ~ 18',
    subtitle: 'Tổng hợp Tính từ い & な thông dụng',
    grammar: [],
    vocab: buildVocab('b11-18', BAI_11_18),
  },
  ...JN5V_LESSONS_11_TO_18,
  {
    id: 'jn5v-hcm26-08-tro-tu-dem',
    lessonNumber: 19,
    title: 'Trợ từ đếm',
    subtitle: 'Đếm đồ vật, người, máy móc, vật dài & biến âm',
    grammar: [],
    vocab: buildVocab('counters', TRO_TU_DEM),
  },
]

const lessons: Lesson[] = rawLessons.map((lesson) => {
  const bundle = JN5V_GRAMMAR_BY_LESSON_ID[lesson.id]
  if (!bundle) return lesson
  return {
    ...lesson,
    grammar: bundle.grammar,
    grammarExtras: bundle.grammarExtras,
  }
})

export const JN5V_HCM26_08_TOPIC: Topic = {
  id: 'jn5v-hcm26-08',
  title: 'JN5V_HCM26_08',
  subtitle: 'Từ vựng & Tổng hợp Ngữ pháp Marugoto A1 — 19 phần (196 từ)',
  level: 'JLPT N5',
  description:
    'Trọn bộ từ vựng ôn tập & tổng hợp toàn bộ ngữ pháp giáo trình Marugoto Starter A1 cho lớp JN5V_HCM26_08 (Bài 1–2 → Bài 18, chuyên đề Tính từ & Trợ từ đếm), kèm Flashcards 3D, Quiz và Ghép câu.',
  sticker: 'fluent-emoji-flat:graduation-cap',
  accentColor: '#4F46E5',
  hideKanji: true,
  lessons,
}
