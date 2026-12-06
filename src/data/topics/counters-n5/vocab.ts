import type { VocabItem } from '../../../types/vocab'
import type { RawVocabTuple } from '../minna-n5/helpers'

function buildCounterVocab(lessonNum: number, rows: RawVocabTuple[]): VocabItem[] {
  return rows.map((row, idx) => ({
    id: `counters-n5-l${lessonNum}-v${idx + 1}`,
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

const C1: RawVocabTuple[] = [
  ['一・二・三', 'いち・に・さん', '1・2・3', 'fluent-emoji-flat:keycap-1', '一、二、三と数えます。', 'いち、に、さんと かぞえます。', 'Đếm một, hai, ba.', 'Số đếm 0 → 100'],
  ['四・五・六', 'よん(し)・ご・ろく', '4・5・6', 'fluent-emoji-flat:input-numbers', '番号は456番です。', 'ばんごうは よんごうろくばんです。', 'Số hiệu là 456.', 'Số đếm 0 → 100'],
  ['七・八・九・十', 'なな(しち)・はち・きゅう(く)・じゅう', '7・8・9・10', 'fluent-emoji-flat:abacus', '1から10まで日本語で言えます。', 'いちから じゅうまで にほんごで いえます。', 'Tôi có thể đọc từ 1 đến 10 bằng tiếng Nhật.', 'Số đếm 0 → 100'],
  ['百 / 三百', 'ひゃく / さんびゃく', '100 / 300 (biến âm)', 'fluent-emoji-flat:hundred-points', 'このパンは三百円です。', 'このパンは さんびゃくえんです。', 'Chiếc bánh mì này giá 300 yên.', 'Hàng trăm (百)'],
  ['六百 / 八百', 'ろっぴゃく / はっぴゃく', '600 / 800 (biến âm)', 'fluent-emoji-flat:yen-banknote', 'ラーメンは八百円です。', 'ラーメンは はっぴゃくえんです。', 'Mì ramen giá 800 yên.', 'Hàng trăm (百)'],
  ['千 / 三千 / 八千', 'せん / さんぜん / はっせん', '1.000 / 3.000 / 8.000', 'fluent-emoji-flat:money-bag', 'このかばんは三千円です。', 'このかばんは さんぜんえんです。', 'Cái cặp này giá 3.000 yên.', 'Hàng nghìn (千)'],
  ['一万 / 一億', 'いちまん / いちおく', '10.000 (1 vạn) / 100 triệu', 'fluent-emoji-flat:money-with-wings', 'このパソコンは十万円です。', 'このパソコンは じゅうまんえんです。', 'Chiếc máy tính này giá 10 vạn yên.', 'Hàng vạn (万)'],
  ['一番 / ～番目', 'いちばん / ばんめ', 'Số 1 / Thứ ～', 'fluent-emoji-flat:1st-place-medal', '右から二番目の人が先生です。', 'みぎから にばんめの ひとが せんせいです。', 'Người thứ 2 từ bên phải là thầy giáo.', 'Số thứ tự: ～番目'],
  ['一つ目 / 二つ目', 'ひとつめ / ふたつめ', 'Cái thứ nhất / Cái thứ hai', 'fluent-emoji-flat:keycap-2', '二つ目の信号を左へ曲がります。', 'ふたつめの しんごうを ひだりへ まがります。', 'Rẽ trái ở đèn giao thông thứ hai.', 'Số thứ tự: ～目'],
]

const C2: RawVocabTuple[] = [
  ['一つ (1つ)', 'ひとつ', '1 cái', 'fluent-emoji-flat:red-apple', 'りんごを一つ食べました。', 'りんごを ひとつ たべました。', 'Tôi đã ăn 1 quả táo.', 'ひとつ 〜 とお'],
  ['二つ (2つ)', 'ふたつ', '2 cái', 'fluent-emoji-flat:package', '大きい箱が二つあります。', 'おおきい はこが ふたつ あります。', 'Có 2 cái hộp lớn.', 'ひとつ 〜 とお'],
  ['三つ (3つ)', 'みっつ', '3 cái', 'fluent-emoji-flat:shortcake', 'ケーキを三つ買いました。', 'ケーキを みっつ かいました。', 'Tôi đã mua 3 cái bánh.', 'ひとつ 〜 とお'],
  ['四つ (4つ)', 'よっつ', '4 cái (âm ngắt っ)', 'fluent-emoji-flat:chair', '部屋に椅子が四つあります。', 'へやに いすが よっつ あります。', 'Trong phòng có 4 cái ghế.', 'ひとつ 〜 とお'],
  ['五つ / 六つ', 'いつつ / むっつ', '5 cái / 6 cái', 'fluent-emoji-flat:wrapped-gift', 'お土産を五つ買いました。', 'おみやげを いつつ かいました。', 'Tôi đã mua 5 món quà lưu niệm.', 'ひとつ 〜 とお'],
  ['七つ / 八つ', 'ななつ / やっつ', '7 cái / 8 cái', 'fluent-emoji-flat:tangerine', 'みかんを八つください。', 'みかんを やっつ ください。', 'Cho tôi 8 quả quýt.', 'ひとつ 〜 とお'],
  ['九つ / 十', 'ここのつ / とお', '9 cái / 10 cái (không có つ)', 'fluent-emoji-flat:basket', '机の上にりんごが十あります。', 'つくえの うえに りんごが とお あります。', 'Trên bàn có 10 quả táo.', 'ひとつ 〜 とお'],
  ['いくつ', 'いくつ', 'Mấy cái? (từ để hỏi)', 'fluent-emoji-flat:red-question-mark', 'かばんがいくつありますか。', 'かばんが いくつ ありますか。', 'Bạn có mấy cái túi xách?', 'ひとつ 〜 とお'],
  ['一個 / 六個 / 八個 / 十個', 'いっこ / ろっこ / はっこ / じゅっこ', '1 / 6 / 8 / 10 cái (vật nhỏ)', 'fluent-emoji-flat:egg', '卵を十個買いました。', 'たまごを じゅっこ かいました。', 'Tôi đã mua 10 quả trứng.', '～こ (個)'],
  ['何個', 'なんこ', 'Mấy cái? (vật nhỏ)', 'fluent-emoji-flat:candy', 'あめを何個食べましたか。三個食べました。', 'あめを なんこ たべましたか。さんこ たべました。', 'Bạn ăn mấy viên kẹo? 3 viên.', '～こ (個)'],
]

const C3: RawVocabTuple[] = [
  ['一人 (1人)', 'ひとり', '1 người (đặc biệt)', 'fluent-emoji-flat:person-standing', '一人で日本へ来ました。', 'ひとりで にほんへ きました。', 'Tôi đã đến Nhật một mình.', '～人 (にん)'],
  ['二人 (2人)', 'ふたり', '2 người (đặc biệt)', 'noto:people-holding-hands', '姉と二人で住んでいます。', 'あねと ふたりで すんでいます。', 'Tôi sống 2 người cùng chị gái.', '～人 (にん)'],
  ['三人 / 四人', 'さんにん / よにん', '3 người / 4 người (よにん!)', 'noto:family', '家族は四人です。', 'かぞくは よにんです。', 'Gia đình tôi có 4 người.', '～人 (にん)'],
  ['五人〜十人', 'ごにん〜じゅうにん', '5 người đến 10 người', 'fluent-emoji-flat:busts-in-silhouette', 'クラスに学生が十人います。', 'クラスに がくせいが じゅうにん います。', 'Trong lớp có 10 học sinh.', '～人 (にん)'],
  ['何人', 'なんにん', 'Mấy người?', 'fluent-emoji-flat:red-question-mark', '兄弟は何人いますか。', 'きょうだいは なんにん いますか。', 'Bạn có mấy anh chị em?', '～人 (にん)'],
  ['一歳 / 八歳 / 十歳', 'いっさい / はっさい / じゅっさい', '1 tuổi / 8 tuổi / 10 tuổi', 'fluent-emoji-flat:baby', '息子は一歳です。', 'むすこは いっさいです。', 'Con trai tôi 1 tuổi.', '～歳 (さい)'],
  ['二十歳 (20歳)', 'はたち', '20 tuổi (đặc biệt!)', 'fluent-emoji-flat:birthday-cake', '今年二十歳になります。', 'ことし はたちに なります。', 'Năm nay tôi tròn 20 tuổi.', '～歳 (さい)'],
  ['何歳 / おいくつ', 'なんさい / おいくつ', 'Bao nhiêu tuổi? (thường / lịch sự)', 'fluent-emoji-flat:older-person', '失礼ですが、おいくつですか。', 'しつれいですが、おいくつですか。', 'Xin lỗi, anh/chị bao nhiêu tuổi ạ?', '～歳 (さい)'],
]

const C4: RawVocabTuple[] = [
  ['一本 (1本)', 'いっぽん', '1 cây / 1 chai (biến âm)', 'fluent-emoji-flat:umbrella', '傘を一本買いました。', 'かさを いっぽん かいました。', 'Tôi đã mua 1 chiếc ô.', '～本 (ほん・ぽん・ぼん)'],
  ['三本 (3本)', 'さんぼん', '3 cây / 3 quả chuối (biến âm)', 'fluent-emoji-flat:banana', 'バナナを三本ください。', 'バナナを さんぼん ください。', 'Cho tôi 3 quả chuối.', '～本 (ほん・ぽん・ぼん)'],
  ['六本 / 八本 / 十本', 'ろっぽん / はっぽん / じゅっぽん', '6 / 8 / 10 cây (vật dài)', 'fluent-emoji-flat:pencil', '鉛筆が十本あります。', 'えんぴつが じゅっぽん あります。', 'Có 10 cây bút chì.', '～本 (ほん・ぽん・ぼん)'],
  ['何本', 'なんぼん', 'Mấy cây / mấy chai?', 'fluent-emoji-flat:beverage-box', '水を何本買いましたか。二本買いました。', 'みずを なんぼん かいましたか。にほん かいました。', 'Bạn mua mấy chai nước? 2 chai.', '～本 (ほん・ぽん・ぼん)'],
  ['一枚〜十枚 / 何枚', 'いちまい〜じゅうまい / なんまい', 'Đếm vật mỏng (giấy, tem, áo)', 'fluent-emoji-flat:t-shirt', 'Tシャツを三枚買いました。', 'ティーシャツを さんまい かいました。', 'Tôi đã mua 3 chiếc áo thun.', '～枚 (まい)'],
  ['一台〜十台 / 何台', 'いちだい〜じゅうだい / なんだい', 'Đếm máy móc, xe cộ', 'fluent-emoji-flat:automobile', '会社に車が五台あります。', 'かいしゃに くるまが ごだい あります。', 'Công ty có 5 chiếc ô tô.', '～台 (だい)'],
  ['一冊 / 八冊 / 十冊', 'いっさつ / はっさつ / じゅっさつ', '1 / 8 / 10 quyển (sách, vở)', 'fluent-emoji-flat:books', '辞書を一冊持っています。', 'じしょを いっさつ もっています。', 'Tôi có 1 quyển từ điển.', '～冊 (さつ)'],
  ['一匹 / 三匹 / 六匹', 'いっぴき / さんびき / ろっぴき', '1 / 3 / 6 con (động vật nhỏ)', 'fluent-emoji-flat:cat-face', 'うちで猫を三匹飼っています。', 'うちで ねこを さんびき かっています。', 'Nhà tôi nuôi 3 con mèo.', '～匹 (ひき・ぴき・びき)'],
  ['何匹', 'なんびき', 'Mấy con (động vật nhỏ)?', 'fluent-emoji-flat:dog-face', '犬を何匹飼っていますか。一匹です。', 'いぬを なんびき かっていますか。いっぴきです。', 'Bạn nuôi mấy con chó? 1 con.', '～匹 (ひき・ぴき・びき)'],
]

const C5: RawVocabTuple[] = [
  ['四時 / 七時 / 九時', 'よじ / しちじ / くじ', '4 giờ / 7 giờ / 9 giờ (đặc biệt)', 'fluent-emoji-flat:three-oclock', '午前九時から働きます。', 'ごぜん くじから はたらきます。', 'Tôi làm việc từ 9 giờ sáng.', '～時 (じ)'],
  ['～時半', '～じはん', '～ giờ rưỡi', 'fluent-emoji-flat:alarm-clock', '毎朝六時半に起きます。', 'まいあさ ろくじはんに おきます。', 'Hàng sáng tôi dậy lúc 6 giờ rưỡi.', '～時 (じ) & ～半'],
  ['一分 / 三分 / 四分', 'いっぷん / さんぷん / よんぷん', '1 phút / 3 phút / 4 phút', 'fluent-emoji-flat:stopwatch', 'あと三分待ってください。', 'あと さんぷん まってください。', 'Hãy đợi thêm 3 phút nữa.', '～分 (ふん / ぷん)'],
  ['六分 / 八分 / 十分', 'ろっぷん / はっぷん / じゅっぷん', '6 phút / 8 phút / 10 phút', 'fluent-emoji-flat:timer-clock', '駅まで歩いて十分です。', 'えきまで あるいて じゅっぷんです。', 'Đi bộ ra ga mất 10 phút.', '～分 (ふん / ぷん)'],
  ['二分 / 五分 / 七分 / 九分', 'にふん / ごふん / ななふん / きゅうふん', '2 / 5 / 7 / 9 phút (đọc ふん)', 'fluent-emoji-flat:mantelpiece-clock', '今、8時5分です。', 'いま、はちじ ごふんです。', 'Bây giờ là 8 giờ 5 phút.', '～分 (ふん / ぷん)'],
  ['何時 / 何分', 'なんじ / なんぷん', 'Mấy giờ? / Mấy phút?', 'fluent-emoji-flat:red-question-mark', '今、何時何分ですか。', 'いま、なんじ なんぷんですか。', 'Bây giờ là mấy giờ mấy phút?', '～時 & ～分'],
  ['一時間 / 四時間 / 九時間', 'いちじかん / よじかん / くじかん', '1 tiếng / 4 tiếng / 9 tiếng', 'fluent-emoji-flat:hourglass-not-done', '昨日、四時間勉強しました。', 'きのう、よじかん べんきょうしました。', 'Hôm qua tôi đã học 4 tiếng.', '～時間 (じかん)'],
  ['何時間', 'なんじかん', 'Mấy tiếng đồng hồ?', 'fluent-emoji-flat:hourglass-done', '毎日何時間寝ますか。七時間寝ます。', 'まいにち なんじかん ねますか。しちじかん ねます。', 'Mỗi ngày bạn ngủ mấy tiếng? 7 tiếng.', '～時間 (じかん)'],
]

const C6: RawVocabTuple[] = [
  ['一日 (1日)', 'ついたち', 'Mùng 1', 'fluent-emoji-flat:calendar', '1月1日はお正月です。', 'いちがつ ついたちは おしょうがつです。', 'Ngày 1 tháng 1 là Tết Dương lịch.', 'Ngày mùng 1 → mùng 10'],
  ['二日 / 三日', 'ふつか / みっか', 'Mùng 2 / Mùng 3', 'fluent-emoji-flat:tear-off-calendar', '3月3日はひな祭りです。', 'さんがつ みっかは ひなまつりです。', 'Ngày 3 tháng 3 là lễ hội búp bê.', 'Ngày mùng 1 → mùng 10'],
  ['四日 / 五日', 'よっか / いつか', 'Mùng 4 / Mùng 5', 'fluent-emoji-flat:calendar', '5月5日はこどもの日です。', 'ごがつ いつかは こどもの ひです。', 'Ngày 5 tháng 5 là ngày Thiếu nhi.', 'Ngày mùng 1 → mùng 10'],
  ['六日 / 七日', 'むいか / なのか', 'Mùng 6 / Mùng 7', 'fluent-emoji-flat:spiral-calendar', '7月7日は七夕です。', 'しちがつ なのかは たなばたです。', 'Ngày 7 tháng 7 là lễ Thất Tịch.', 'Ngày mùng 1 → mùng 10'],
  ['八日 / 九日 / 十日', 'ようか / ここのか / とおか', 'Mùng 8 / Mùng 9 / Mùng 10', 'fluent-emoji-flat:calendar', '今月の十日に会議があります。', 'こんげつの とおかに かいぎが あります。', 'Ngày mùng 10 tháng này có cuộc họp.', 'Ngày mùng 1 → mùng 10'],
  ['十四日 / 二十日 / 二十四日', 'じゅうよっか / はつか / にじゅうよっか', 'Ngày 14 / Ngày 20 / Ngày 24', 'fluent-emoji-flat:calendar', '今月の二十日に国へ帰ります。', 'こんげつの はつかに くにへ かえります。', 'Ngày 20 tháng này tôi về nước.', 'Ngày mùng 1 → mùng 10'],
  ['四月 / 七月 / 九月', 'しがつ / しちがつ / くがつ', 'Tháng 4 / Tháng 7 / Tháng 9', 'fluent-emoji-flat:cherry-blossom', '四月に新しい学校に入ります。', 'しがつに あたらしい がっこうに はいります。', 'Tháng 4 tôi vào trường mới.', 'Tháng 1 → Tháng 12'],
  ['何月 / 何日', 'なんがつ / なんにち', 'Tháng mấy? / Ngày mấy?', 'fluent-emoji-flat:red-question-mark', 'お誕生日は何月何日ですか。', 'おたんじょうびは なんがつ なんにちですか。', 'Sinh nhật bạn là ngày mấy tháng mấy?', 'Tháng 1 → Tháng 12'],
  ['月・火・水・木・金・土・日曜日', 'げつ・か・すい・もく・きん・ど・にちようび', 'Thứ 2 → Chủ nhật', 'fluent-emoji-flat:sun', '今日は何曜日ですか。金曜日です。', 'きょうは なんようびですか。きんようびです。', 'Hôm nay là thứ mấy? Thứ Sáu.', 'Thứ trong tuần'],
]

const C7: RawVocabTuple[] = [
  ['一階 / 三階', 'いっかい / さんがい', 'Tầng 1 / Tầng 3 (さんがい!)', 'fluent-emoji-flat:elevator', '会議室は三階にあります。', 'かいぎしつは さんがいに あります。', 'Phòng họp ở tầng 3.', '～階 (かい / がい)'],
  ['六階 / 八階 / 十階', 'ろっかい / はっかい / じゅっかい', 'Tầng 6 / Tầng 8 / Tầng 10', 'fluent-emoji-flat:office-building', 'レストランは十階です。', 'レストランは じゅっかいです。', 'Nhà hàng ở tầng 10.', '～階 (かい / がい)'],
  ['地下一階 / 何階', 'ちかいっかい / なんがい', 'Tầng hầm 1 / Tầng mấy?', 'fluent-emoji-flat:down-arrow', 'スーパーは何階ですか。地下一階です。', 'スーパーは なんがいですか。ちか いっかいです。', 'Siêu thị ở tầng mấy? Tầng hầm 1.', '～階 (かい / がい)'],
  ['一回 / 三回 / 何回', 'いっかい / さんかい / なんかい', '1 lần / 3 lần / Mấy lần?', 'fluent-emoji-flat:repeat-button', '一週間に三回運動します。', 'いっしゅうかんに さんかい うんどうします。', 'Một tuần tôi tập thể dục 3 lần.', '～回 (かい)'],
  ['一杯 / 二杯 / 三杯', 'いっぱい / にはい / さんばい', '1 ly / 2 ly / 3 ly (bát)', 'fluent-emoji-flat:hot-beverage', 'コーヒーを二杯ください。', 'コーヒーを にはい ください。', 'Cho tôi 2 ly cà phê.', '～杯 (はい / ぱい / ばい)'],
  ['六杯 / 八杯 / 何杯', 'ろっぱい / はっぱい / なんばい', '6 ly / 8 ly / Mấy ly?', 'fluent-emoji-flat:steaming-bowl', '一日に水を何杯飲みますか。', 'いちにちに みずを なんばい のみますか。', 'Một ngày bạn uống mấy cốc nước?', '～杯 (はい / ぱい / ばい)'],
  ['～円 / いくら', '～えん / いくら', '～ yên Nhật / Bao nhiêu tiền?', 'fluent-emoji-flat:yen-banknote', '全部でいくらですか。五千六百円です。', 'ぜんぶで いくらですか。ごせんろっぴゃくえんです。', 'Tổng cộng bao nhiêu? 5.600 yên.', '～円 (Tiền tệ)'],
]

const C8: RawVocabTuple[] = [
  ['四円 (4円)', 'よえん', '4 yên (đọc よえん, không đọc よんえん)', 'fluent-emoji-flat:coin', 'あと四円たりません。', 'あと よえん たりません。', 'Còn thiếu 4 yên nữa.', '～円 (Tiền bạc)'],
  ['三百円 / 六百円 / 八百円', 'さんびゃくえん / ろっぴゃくえん / はっぴゃくえん', '300 / 600 / 800 yên (biến âm 百)', 'fluent-emoji-flat:yen-banknote', 'このケーキは六百円です。', 'このケーキは ろっぴゃくえんです。', 'Cái bánh kem này giá 600 yên.', '～円 (Tiền bạc)'],
  ['三千円 / 八千円', 'さんぜんえん / はっせんえん', '3.000 / 8.000 yên (biến âm 千)', 'fluent-emoji-flat:money-bag', 'この靴は八千円でした。', 'このくつは はっせんえんでした。', 'Đôi giày này giá 8.000 yên.', '～円 (Tiền bạc)'],
  ['一万円 / 十万円', 'いちまんえん / じゅうまんえん', '10.000 yên (1 man) / 100.000 yên', 'fluent-emoji-flat:money-with-wings', '一万円でお願いします。', 'いちまんえんで おねがいします。', 'Tôi thanh toán bằng tờ 10.000 yên ạ.', '～円 (Tiền bạc)'],
  ['おつり / レシート', 'おつり / レシート', 'Tiền thừa / Hóa đơn', 'fluent-emoji-flat:receipt', 'おつりは三百二十円です。', 'おつりは さんびゃく にじゅうえんです。', 'Tiền thừa là 320 yên ạ.', '～円 (Tiền bạc)'],
  ['一週間 / 八週間 / 何週間', 'いっしゅうかん / はっしゅうかん / なんしゅうかん', '1 tuần / 8 tuần / Mấy tuần?', 'fluent-emoji-flat:calendar', '京都に一週間旅行に行きます。', 'きょうとに いっしゅうかん りょこうに いきます。', 'Tôi đi du lịch Kyoto 1 tuần.', '～週間 (Tuần)'],
  ['一か月 / 六か月 / 八か月', 'いっかげつ / ろっかげつ / はっかげつ', '1 tháng / 6 tháng / 8 tháng (khoảng thời gian)', 'fluent-emoji-flat:spiral-calendar', '日本語を六か月勉強しました。', 'にほんごを ろっかげつ べんきょうしました。', 'Tôi đã học tiếng Nhật 6 tháng.', '～か月 (Tháng)'],
  ['十か月 / 何か月', 'じゅっかげつ / なんかげつ', '10 tháng / Mấy tháng (thời lượng)?', 'fluent-emoji-flat:red-question-mark', '日本に何か月住んでいますか。', 'にほんに なんかげつ すんでいますか。', 'Bạn đã sống ở Nhật mấy tháng rồi?', '～か月 (Tháng)'],
  ['一年 / 四年 / 何年', 'いちねん / よねん / なんねん', '1 năm / 4 năm (よねん★) / Mấy năm?', 'fluent-emoji-flat:hourglass-not-done', '大学で四年勉強します。', 'だいがくで よねん べんきょうします。', 'Tôi học 4 năm ở đại học.', '～年 (Năm)'],
  ['一日間 (1日間)', 'いちにちかん', 'Trong 1 ngày (khác với ついたち = mùng 1)', 'fluent-emoji-flat:alarm-clock', '一日中ずっと雨が降りました。', 'いちにちじゅう ずっと あめが ふりました。', 'Trời đã mưa suốt cả 1 ngày.', 'Thời lượng'],
]

export const COUNTERS_VOCAB: Record<number, VocabItem[]> = {
  1: buildCounterVocab(1, C1),
  2: buildCounterVocab(2, C2),
  3: buildCounterVocab(3, C3),
  4: buildCounterVocab(4, C4),
  5: buildCounterVocab(5, C5),
  6: buildCounterVocab(6, C6),
  7: buildCounterVocab(7, C7),
  8: buildCounterVocab(8, C8),
}
