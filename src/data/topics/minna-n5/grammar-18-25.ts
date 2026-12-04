import type { LessonGrammarMeta } from './grammar'

export const GRAMMAR_18_25: Record<number, LessonGrammarMeta> = {
  18: {
    title: 'Bài 18',
    subtitle: 'Thể từ điển (Vる), khả năng & sở thích',
    grammar: [
      {
        pattern: 'N が できます / Vる ことが できます',
        meaning: 'Có thể làm N / Có thể làm hành động V',
        explanation:
          'Diễn tả khả năng của bản thân (biết làm gì) hoặc khả năng cho phép của hoàn cảnh (có thể làm gì ở đâu).',
        examples: [
          {
            japanese: 'ミラーさんは漢字を読むことができます。',
            reading: 'ミラーさんは かんじを よむことが できます。',
            vietnamese: 'Anh Miller có thể đọc được chữ Hán.',
          },
          {
            japanese: 'カードで払うことができますか。はい、できます。',
            reading: 'カードで はらうことが できますか。はい、できます。',
            vietnamese: 'Có thể thanh toán bằng thẻ không? Vâng, được ạ.',
          },
        ],
      },
      {
        pattern: '私の趣味は N です / Vる こと です',
        meaning: 'Sở thích của tôi là N / là việc làm V',
        explanation:
          'Thêm こと sau động từ thể từ điển (Vる) để danh từ hóa hành động đó, giúp mô tả sở thích chi tiết hơn thay vì chỉ nói 1 danh từ.',
        examples: [
          {
            japanese: '私の趣味は映画を見ることです。',
            reading: 'わたしの しゅみは えいがを みることです。',
            vietnamese: 'Sở thích của tôi là xem phim.',
          },
          {
            japanese: '趣味は古い切手を集めることです。',
            reading: 'しゅみは ふるい きってを あつめることです。',
            vietnamese: 'Sở thích của tôi là sưu tầm tem cũ.',
          },
        ],
      },
      {
        pattern: 'V1る 前に / N の 前に / Thời lượng 前に、V2',
        meaning: 'Trước khi làm V1 / Trước N / Cách đây (thời lượng)',
        explanation:
          'Dù V2 ở quá khứ, động từ V1 đứng trước 前に LUÔN ở thể từ điển (Vる). Với danh từ phải thêm の; với lượng thời gian (3時間, 2年) thì KHÔNG có の.',
        examples: [
          {
            japanese: '寝る前に、日記を書きます。',
            reading: 'ねる まえに、にっきを かきます。',
            vietnamese: 'Trước khi đi ngủ tôi viết nhật ký.',
          },
          {
            japanese: '田中さんは1時間前に出かけました。',
            reading: 'たなかさんは いちじかんまえに でかけました。',
            vietnamese: 'Anh Tanaka đã ra ngoài cách đây 1 tiếng.',
          },
        ],
      },
      {
        pattern: 'なかなか + Thể phủ định',
        meaning: 'Mãi mà không / Không dễ dàng gì...',
        explanation:
          'Diễn tả sự việc không xảy ra dễ dàng như mong đợi (luôn đi với thể phủ định).',
        examples: [
          {
            japanese: '日本ではなかなか馬を見ることができません。',
            reading: 'にほんでは なかなか うまを みることが できません。',
            vietnamese: 'Ở Nhật không dễ gì nhìn thấy ngựa.',
          },
          {
            japanese: '漢字がなかなか覚えられません。',
            reading: 'かんじが なかなか おぼえられません。',
            vietnamese: 'Mãi mà tôi không nhớ nổi chữ Hán.',
          },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Bảng chia động từ sang Thể từ điển (Vる)',
        headers: ['Nhóm động từ', 'Quy tắc chia thể từ điển'],
        rows: [
          ['Nhóm 1', 'Cột い → Cột う (い→う、き→く、し→す、ち→つ、に→ぬ、ひ→ふ、み→む、り→る)'],
          ['Nhóm 2', 'Bỏ ます + る (たべます → たべる / みます → みる)'],
          ['Nhóm 3', 'します → する / きます → くる'],
        ],
      },
    ],
  },
  19: {
    title: 'Bài 19',
    subtitle: 'Thể た (kinh nghiệm, liệt kê & biến đổi)',
    grammar: [
      {
        pattern: 'Vた ことが あります',
        meaning: 'Đã từng làm V (Kinh nghiệm trong quá khứ)',
        explanation:
          'Dùng để nói về trải nghiệm đã từng có trong đời (không nhấn mạnh thời điểm cụ thể). Phủ định hoàn toàn: 一度も Vたことがありません.',
        examples: [
          {
            japanese: '馬に乗ったことがあります。',
            reading: 'うまに のったことが あります。',
            vietnamese: 'Tôi đã từng cưỡi ngựa.',
          },
          {
            japanese: '富士山に登ったことがありますか。いいえ、一度もありません。',
            reading: 'ふじさんに のぼったことが ありますか。いいえ、いちども ありません。',
            vietnamese: 'Bạn đã từng leo núi Phú Sĩ chưa? Chưa, một lần cũng chưa.',
          },
        ],
      },
      {
        pattern: 'V1たり、V2たり します',
        meaning: 'Làm những việc như V1, V2 (liệt kê hành động tiêu biểu)',
        explanation:
          'Chia động từ sang thể た rồi thêm り. Dùng khi liệt kê một vài hoạt động đại diện trong nhiều hoạt động. Thì của câu chia ở động từ します cuối cùng.',
        examples: [
          {
            japanese: '日曜日はテニスをしたり、映画を見たりします。',
            reading: 'にちようびは テニスを したり、えいがを みたり します。',
            vietnamese: 'Chủ nhật tôi làm những việc như chơi tennis, xem phim.',
          },
          {
            japanese: '休みは部屋を掃除したり、洗濯したりしました。',
            reading: 'やすみは へやを そうじしたり、せんたくしたり しました。',
            vietnamese: 'Ngày nghỉ tôi đã dọn phòng, giặt giũ và vài việc khác.',
          },
        ],
      },
      {
        pattern: 'Aい → Aく なります / Aな・N → に なります',
        meaning: 'Trở nên / Trở thành ... (Sự biến đổi trạng thái)',
        explanation:
          'なります biểu thị sự thay đổi trạng thái theo thời gian. Tính từ い bỏ い + く; tính từ な (bỏ な) và danh từ + に.',
        examples: [
          {
            japanese: '寒い → これからだんだん暖かくなります。',
            reading: 'これから だんだん あたたかく なります。',
            vietnamese: 'Từ giờ trở đi trời sẽ dần dần ấm lên.',
          },
          {
            japanese: '日本語が上手になりました。',
            reading: 'にほんごが じょうずに なりました。',
            vietnamese: 'Tiếng Nhật đã trở nên giỏi hơn rồi.',
          },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Bảng chia động từ sang Thể た (giống hệt Thể て, đổi て→た / で→だ)',
        headers: ['Nhóm động từ', 'Quy tắc chia thể た'],
        rows: [
          ['Nhóm 1 (い、ち、り)', 'い、ち、り → った (かいます → かった)'],
          ['Nhóm 1 (み、び、に)', 'み、び、に → んだ (のみます → のんだ)'],
          ['Nhóm 1 (し / き / ぎ)', 'し→した / き→いた / ぎ→いだ ※ Ngoại lệ: いきます → いった'],
          ['Nhóm 2 & Nhóm 3', 'Bỏ ます + た (たべた / みた) / します→した / きます→きた'],
        ],
      },
    ],
  },
  20: {
    title: 'Bài 20',
    subtitle: 'Thể thông thường (普通形)',
    grammar: [
      {
        pattern: 'Thể thông thường của Động từ (Vる・Vない・Vた・Vなかった)',
        meaning: 'Dạng ngắn thân mật của động từ',
        explanation:
          'Dùng khi nói chuyện với bạn bè thân thiết, người trong gia đình, cấp dưới, hoặc dùng trong các cấu trúc ngữ pháp nâng cao (と思います, とき, mệnh đề bổ nghĩa...).',
        examples: [
          {
            japanese: '明日東京へ行く？うん、行く。',
            reading: 'あした とうきょうへ いく？うん、いく。',
            vietnamese: 'Mai cậu đi Tokyo à? Ừ, đi chứ.',
          },
          {
            japanese: '昨日勉強した？ううん、しなかった。',
            reading: 'きのう べんきょうした？ううん、しなかった。',
            vietnamese: 'Hôm qua có học bài không? Không, tớ không học.',
          },
        ],
      },
      {
        pattern: 'Thể thông thường của Tính từ い (bỏ です)',
        meaning: 'Bỏ です ở cuối tính từ đuôi い',
        explanation:
          'Chỉ cần lược bỏ です khỏi các dạng của tính từ đuôi い: 暑い / 暑くない / 暑かった / 暑くなかった.',
        examples: [
          {
            japanese: '毎日忙しい？うん、とても忙しい。',
            reading: 'まいにち いそがしい？うん、とても いそがしい。',
            vietnamese: 'Ngày nào cũng bận à? Ừ, rất bận.',
          },
          {
            japanese: 'その映画、面白かった？ううん、あまり面白くなかった。',
            reading: 'そのえいが、おもしろかった？ううん、あまり おもしろくなかった。',
            vietnamese: 'Phim đó hay không? Không, không hay lắm.',
          },
        ],
      },
      {
        pattern: 'Thể thông thường của Tính từ な & Danh từ (だ・じゃない・だった・じゃなかった)',
        meaning: 'Thay です → だ, じゃありません → じゃない, でした → だった',
        explanation:
          'Trong câu hỏi thông thường của danh từ / tính từ な thì BỎ cả だ và か, chỉ lên giọng ở cuối câu.',
        examples: [
          {
            japanese: '今晩暇？うん、暇だよ。',
            reading: 'こんばん ひま？うん、ひまだよ。',
            vietnamese: 'Tối nay rảnh không? Ừ, rảnh đấy.',
          },
          {
            japanese: '昨日の試験は簡単だった？ううん、簡単じゃなかった。',
            reading: 'きのうの しけんは かんたんだった？ううん、かんたんじゃなかった。',
            vietnamese: 'Bài thi hôm qua dễ không? Không, không dễ đâu.',
          },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Chuyển đổi Thể lịch sự (丁寧形) ↔ Thể thông thường (普通形)',
        headers: ['Thể lịch sự', 'Thể thông thường'],
        rows: [
          ['行きます / 行きません', '行く / 行かない'],
          ['行きました / 行きませんでした', '行った / 行かなかった'],
          ['暑いです / 暑くないです', '暑い / 暑くない'],
          ['暑かったです / 暑くなかったです', '暑かった / 暑くなかった'],
          ['暇です / 暇じゃありません', '暇だ / 暇じゃない'],
          ['暇でした / 暇じゃありませんでした', '暇だった / 暇じゃなかった'],
        ],
      },
    ],
  },
  21: {
    title: 'Bài 21',
    subtitle: 'Trình bày ý kiến (と思います・と言います)',
    grammar: [
      {
        pattern: 'Thể thông thường + と 思います',
        meaning: 'Tôi nghĩ rằng ... (Phỏng đoán / Ý kiến cá nhân)',
        explanation:
          'Dùng để nêu dự đoán hoặc quan điểm cá nhân. Khi nói "Tôi nghĩ không...", thường chia phủ định ở vế trước と思います.',
        examples: [
          {
            japanese: '明日は雨が降ると思います。',
            reading: 'あしたは あめが ふる と おもいます。',
            vietnamese: 'Tôi nghĩ rằng ngày mai trời sẽ mưa.',
          },
          {
            japanese: '日本は物価が高いと思います。',
            reading: 'にほんは ぶっかが たかい と おもいます。',
            vietnamese: 'Tôi nghĩ rằng vật giá ở Nhật đắt.',
          },
        ],
      },
      {
        pattern: 'Thể thông thường / 「Trích dẫn」 + と 言います',
        meaning: 'Nói rằng ... (Trích dẫn trực tiếp hoặc gián tiếp)',
        explanation:
          'Dùng để tường thuật lại lời nói của ai đó. Trích dẫn trực tiếp đặt trong dấu 「...」; gián tiếp chuyển sang thể thông thường.',
        examples: [
          {
            japanese: '寝る前に「お休みなさい」と言います。',
            reading: 'ねる まえに「おやすみなさい」と いいます。',
            vietnamese: 'Trước khi đi ngủ người ta nói "Chúc ngủ ngon".',
          },
          {
            japanese: 'ミラーさんは来週東京へ出張すると言いました。',
            reading: 'ミラーさんは らいしゅう とうきょうへ しゅっちょうする と いいました。',
            vietnamese: 'Anh Miller đã nói rằng tuần sau sẽ đi công tác Tokyo.',
          },
        ],
      },
      {
        pattern: 'Vる / Aい / Aな(bỏ だ) / N(bỏ だ) + でしょう？',
        meaning: '... phải không? / ... đúng không nhỉ? (Xác nhận sự đồng tình)',
        explanation:
          'Lên giọng ở cuối câu với でしょう để xác nhận lại thông tin mà người nói tin rằng người nghe cũng đồng ý hoặc biết rõ.',
        examples: [
          {
            japanese: '明日パーティーに行くでしょう？ええ、行きます。',
            reading: 'あした パーティーに いくでしょう？ええ、いきます。',
            vietnamese: 'Ngày mai bạn đi dự tiệc phải không? Vâng, tôi có đi.',
          },
          {
            japanese: '北海道は寒かったでしょう？いいえ、そんなに寒くなかったです。',
            reading: 'ほっかいどうは さむかったでしょう？いいえ、そんなに さむくなかったです。',
            vietnamese: 'Hokkaido lạnh lắm phải không? Không, không lạnh đến thế đâu.',
          },
        ],
      },
      {
        pattern: 'N について',
        meaning: 'Về N',
        explanation:
          'Nêu chủ đề được bàn luận, suy nghĩ hoặc viết về (thường đi với どう思いますか, 話します, 書きます).',
        examples: [
          {
            japanese: '新しい空港についてどう思いますか。',
            reading: 'あたらしい くうこうについて どう おもいますか。',
            vietnamese: 'Bạn nghĩ thế nào về sân bay mới?',
          },
          {
            japanese: '日本の生活について意見を書きました。',
            reading: 'にほんの せいかつについて いけんを かきました。',
            vietnamese: 'Tôi đã viết ý kiến về cuộc sống ở Nhật Bản.',
          },
        ],
      },
    ],
  },
  22: {
    title: 'Bài 22',
    subtitle: 'Mệnh đề bổ nghĩa cho danh từ',
    grammar: [
      {
        pattern: 'Mệnh đề (Thể thông thường) + Danh từ',
        meaning: 'Danh từ mà (mệnh đề mô tả)',
        explanation:
          'Trong tiếng Nhật, cả một mệnh đề có thể đứng TRƯỚC danh từ để bổ nghĩa cho danh từ đó. Động từ/tính từ trong mệnh đề chia ở Thể thông thường (tính từ な giữ な, danh từ đổi だ thành の).',
        note: 'Chủ ngữ BÊN TRONG mệnh đề bổ nghĩa PHẢI dùng trợ từ が (KHÔNG dùng は).',
        examples: [
          {
            japanese: 'これはミラーさんが作ったケーキです。',
            reading: 'これは ミラーさんが つくった ケーキです。',
            vietnamese: 'Đây là chiếc bánh ngọt do anh Miller làm.',
          },
          {
            japanese: 'あそこで眼鏡をかけている人は山田さんです。',
            reading: 'あそこで めがねを かけている ひとは やまださんです。',
            vietnamese: 'Người đang đeo kính ở đằng kia là anh Yamada.',
          },
        ],
      },
      {
        pattern: 'Mệnh đề + N は / を / が ...',
        meaning: 'Cụm danh từ có mệnh đề bổ nghĩa làm chủ ngữ hoặc tân ngữ',
        explanation:
          'Toàn bộ cụm [Mệnh đề + Danh từ] hoạt động như một danh từ lớn duy nhất, có thể đứng trước は, を, が, に...',
        examples: [
          {
            japanese: '私が住んでいた町はとても静かでした。',
            reading: 'わたしが すんでいた まちは とても しずかでした。',
            vietnamese: 'Thị trấn nơi tôi từng sống đã rất yên tĩnh.',
          },
          {
            japanese: '昨日母が送ってくれた手紙を読みました。',
            reading: 'きのう ははが おくってくれた てがみを よみました。',
            vietnamese: 'Hôm qua tôi đã đọc bức thư mà mẹ gửi cho.',
          },
        ],
      },
      {
        pattern: 'Vる 時間 / 約束 / 用事 が あります',
        meaning: 'Có thời gian / có hẹn / có việc để làm V',
        explanation:
          'Ứng dụng mệnh đề bổ nghĩa cực kỳ hay dùng trong giao tiếp hàng ngày.',
        examples: [
          {
            japanese: '私は朝ご飯を食べる時間がありません。',
            reading: 'わたしは あさごはんを たべる じかんが ありません。',
            vietnamese: 'Tôi không có thời gian để ăn sáng.',
          },
          {
            japanese: '今日は友達と映画を見る約束があります。',
            reading: 'きょうは ともだちと えいがを みる やくそくが あります。',
            vietnamese: 'Hôm nay tôi có hẹn đi xem phim với bạn.',
          },
        ],
      },
    ],
  },
  23: {
    title: 'Bài 23',
    subtitle: 'Mệnh đề thời gian (～とき) & điều kiện (～と)',
    grammar: [
      {
        pattern: 'Vる / Vない / Aい / Aな / Nの + とき、Câu 2',
        meaning: 'Khi (làm / không làm / trạng thái)... thì Câu 2',
        explanation:
          'Nối mệnh đề chỉ thời điểm diễn ra sự việc ở Câu 2. Cách chia trước とき giống hệt mệnh đề bổ nghĩa Bài 22.',
        examples: [
          {
            japanese: '図書館で本を借りるとき、カードが要ります。',
            reading: 'としょかんで ほんを かりるとき、カードが いります。',
            vietnamese: 'Khi mượn sách ở thư viện thì cần thẻ.',
          },
          {
            japanese: '暇なとき、うちへ遊びに来ませんか。',
            reading: 'ひまなとき、うちへ あそびに きませんか。',
            vietnamese: 'Khi rảnh rỗi bạn đến nhà tôi chơi nhé?',
          },
        ],
      },
      {
        pattern: 'Vる とき vs Vた とき (Phân biệt trước – sau hành động)',
        meaning: 'Khi chuẩn bị / đang làm V (Vる) vs Sau khi đã làm V (Vた)',
        explanation:
          'Vる とき chỉ hành động ở vế chính xảy ra TRƯỚC khi hoàn tất V; còn Vた とき chỉ hành động ở vế chính xảy ra SAU khi đã hoàn tất V.',
        examples: [
          {
            japanese: '国へ帰るとき、かばんを買いました。',
            reading: 'くにへ かえるとき、かばんを かいました。',
            vietnamese: 'Lúc chuẩn bị về nước (còn ở Nhật), tôi đã mua cái cặp.',
          },
          {
            japanese: '国へ帰ったとき、かばんを買いました。',
            reading: 'くにへ かえったとき、かばんを かいました。',
            vietnamese: 'Khi đã về đến nước rồi, tôi đã mua cái cặp.',
          },
        ],
      },
      {
        pattern: 'Vる / Vない + と、Câu 2',
        meaning: 'Cứ / Hễ làm V thì tất yếu xảy ra Câu 2',
        explanation:
          'Diễn tả kết quả tất yếu, quy luật tự nhiên, cơ chế máy móc hoặc chỉ đường. Vế sau と KHÔNG được chứa ý chí, mệnh lệnh, yêu cầu (ください, ましょう, たい).',
        examples: [
          {
            japanese: 'このボタンを押すと、お釣りが出ます。',
            reading: 'このボタンを おすと、おつりが でます。',
            vietnamese: 'Hễ bấm nút này thì tiền thừa sẽ chạy ra.',
          },
          {
            japanese: '真っ直ぐ行くと、右に郵便局があります。',
            reading: 'まっすぐ いくと、みぎに ゆうびんきょくが あります。',
            vietnamese: 'Cứ đi thẳng thì bên phải sẽ có bưu điện.',
          },
        ],
      },
    ],
  },
  24: {
    title: 'Bài 24',
    subtitle: 'Cho nhận hành động (Vてあげます・くれます・もらいます)',
    grammar: [
      {
        pattern: 'Người が [私に] N を くれます',
        meaning: 'Ai đó cho TÔI (hoặc người nhà tôi) cái N',
        explanation:
          'Khác với あげます (tôi cho người khác), くれます dùng khi người khác cho TÔI (hoặc người thân trong gia đình tôi).',
        examples: [
          {
            japanese: '佐藤さんは私にクリスマスカードをくれました。',
            reading: 'さとうさんは わたしに クリスマスカードを くれました。',
            vietnamese: 'Chị Sato đã tặng thiệp Giáng sinh cho tôi.',
          },
          {
            japanese: '山田さんは妹にお菓子をくれました。',
            reading: 'やまださんは いもうとに おかしを くれました。',
            vietnamese: 'Anh Yamada đã cho em gái tôi bánh kẹo.',
          },
        ],
      },
      {
        pattern: 'Vてあげます',
        meaning: 'Làm việc gì đó giúp cho người khác',
        explanation:
          'Diễn tả người nói (hoặc ngôi thứ 3) làm hành động gì đó với thiện ý giúp đỡ người khác. Tránh dùng trực tiếp với cấp trên vì dễ mang sắc thái ban ơn.',
        examples: [
          {
            japanese: '私は木村さんに本を貸してあげました。',
            reading: 'わたしは きむらさんに ほんを かしてあげました。',
            vietnamese: 'Tôi đã cho chị Kimura mượn sách.',
          },
          {
            japanese: '私は友達にハノイを案内してあげました。',
            reading: 'わたしは ともだちに ハノイを あんないしてあげました。',
            vietnamese: 'Tôi đã dẫn bạn đi tham quan Hà Nội.',
          },
        ],
      },
      {
        pattern: 'Người に Vてもらいます',
        meaning: 'Nhờ / được ai đó làm việc gì giúp cho mình',
        explanation:
          'Chủ ngữ là NGƯỜI NHẬN (tôi), bày tỏ lòng biết ơn đối với người thực hiện hành động (đứng trước に).',
        examples: [
          {
            japanese: '私は山田さんに図書館の電話番号を教えてもらいました。',
            reading: 'わたしは やまださんに としょかんの でんわばんごうを おしえてもらいました。',
            vietnamese: 'Tôi đã được anh Yamada chỉ cho số điện thoại thư viện.',
          },
          {
            japanese: '佐藤さんに大阪城へ連れて行ってもらいました。',
            reading: 'さとうさんに おおさかじょうへ つれていってもらいました。',
            vietnamese: 'Tôi đã được anh Sato dẫn đi tham quan thành Osaka.',
          },
        ],
      },
      {
        pattern: 'Người が [私に] Vてくれます',
        meaning: 'Ai đó làm việc gì giúp cho tôi',
        explanation:
          'Giống nghĩa với Vてもらいます nhưng chủ ngữ là NGƯỜI LÀM (đứng trước は / が), nhấn mạnh thiện ý chủ động của người đó đối với tôi.',
        examples: [
          {
            japanese: '母は私にセーターを送ってくれました。',
            reading: 'ははは わたしに セーターを おくってくれました。',
            vietnamese: 'Mẹ đã gửi áo len cho tôi.',
          },
          {
            japanese: 'カリナさんが引っ越しを手伝ってくれました。',
            reading: 'カリナさんが ひっこしを てつだってくれました。',
            vietnamese: 'Chị Karina đã giúp tôi chuyển nhà.',
          },
        ],
      },
    ],
  },
  25: {
    title: 'Bài 25',
    subtitle: 'Điều kiện giả định (～たら) & nhượng bộ (～ても)',
    grammar: [
      {
        pattern: 'Vたら / Aかったら / Aな・N だったら',
        meaning: 'Nếu ... thì ... (Điều kiện giả định)',
        explanation:
          'Chia động từ/tính từ/danh từ sang thể quá khứ thông thường (Thể た) rồi thêm ら. Dùng rất linh hoạt, vế sau có thể là ý chí, yêu cầu, rủ rê hoặc dự đoán.',
        examples: [
          {
            japanese: '雨が降ったら、出かけません。',
            reading: 'あめが ふったら、でかけません。',
            vietnamese: 'Nếu trời mưa thì tôi sẽ không ra ngoài.',
          },
          {
            japanese: 'お金があったら、世界を旅行したいです。',
            reading: 'おかねが あったら、せかいを りょこうしたいです。',
            vietnamese: 'Nếu có tiền thì tôi muốn đi du lịch vòng quanh thế giới.',
          },
        ],
      },
      {
        pattern: 'Vたら (Sau khi chắc chắn xảy ra)',
        meaning: 'Sau khi ... / Khi nào ... thì ...',
        explanation:
          'Ngoài điều kiện giả định, Vたら còn diễn tả trình tự chắc chắn sẽ xảy ra trong tương lai: "khi nào làm xong V1 thì sẽ làm V2".',
        examples: [
          {
            japanese: '10時になったら、出かけましょう。',
            reading: 'じゅうじに なったら、でかけましょう。',
            vietnamese: 'Khi nào đến 10 giờ thì chúng ta xuất phát nhé.',
          },
          {
            japanese: '駅に着いたら、電話してください。',
            reading: 'えきに ついたら、でんわしてください。',
            vietnamese: 'Khi nào đến nhà ga thì hãy gọi điện cho tôi nhé.',
          },
        ],
      },
      {
        pattern: 'Vても / Aくても / Aな・N でも',
        meaning: 'Dù ... cũng ... / Cho dù ... vẫn ... (Nhượng bộ)',
        explanation:
          'Chia sang thể て + も (tính từ い: くても; tính từ な & danh từ: でも). Diễn tả kết quả ở vế sau vẫn xảy ra trái ngược với điều kiện ở vế trước.',
        examples: [
          {
            japanese: '雨が降っても、洗濯します。',
            reading: 'あめが ふっても、せんたくします。',
            vietnamese: 'Dù trời có mưa tôi vẫn giặt đồ.',
          },
          {
            japanese: '安くても、品質が悪かったら、買いません。',
            reading: 'やすくても、ひんしつが わるかったら、かいません。',
            vietnamese: 'Dù rẻ nhưng nếu chất lượng kém thì tôi cũng không mua.',
          },
        ],
      },
      {
        pattern: 'もし ～たら / いくら ～ても',
        meaning: 'Giả sử nếu ... / Dù ... đến mức nào đi nữa',
        explanation:
          'もし đặt đầu câu để nhấn mạnh sắc thái giả định của ～たら; いくら đặt đầu câu để nhấn mạnh mức độ cao nhất của ～ても.',
        examples: [
          {
            japanese: 'もし1億円あったら、大きい家を買いたいです。',
            reading: 'もし いちおくえん あったら、おおきい うちを かいたいです。',
            vietnamese: 'Giả sử nếu có 100 triệu yên tôi muốn mua ngôi nhà lớn.',
          },
          {
            japanese: 'いくら考えても、分かりません。',
            reading: 'いくら かんがえても、わかりません。',
            vietnamese: 'Dù có suy nghĩ bao nhiêu đi nữa tôi vẫn không hiểu.',
          },
        ],
      },
    ],
  },
}
