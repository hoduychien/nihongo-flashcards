import type { GrammarExtraTable, GrammarPoint } from '../../../types/vocab'

export interface MarugotoLessonMeta {
  title: string
  subtitle: string
  grammar: GrammarPoint[]
  grammarExtras?: GrammarExtraTable[]
}

export const MARUGOTO_N5_GRAMMAR: Record<number, MarugotoLessonMeta> = {
  1: {
    title: 'Bài 1–2',
    subtitle: 'にほんご — Tiếng Nhật & câu dùng trong lớp học',
    grammar: [
      {
        pattern: 'おはようございます / こんにちは / こんばんは',
        meaning: 'Chào buổi sáng / buổi trưa / buổi tối',
        explanation:
          'Các lời chào cơ bản theo thời điểm trong ngày ở Nhật Bản. Khi kết thúc giờ học hoặc tạm biệt dùng さようなら / またらいしゅう.',
        examples: [
          { japanese: 'みなさん、おはようございます。', reading: 'みなさん、おはようございます。', vietnamese: 'Chào buổi sáng tất cả các bạn.' },
          { japanese: 'せんせい、さようなら。またらいしゅう。', reading: 'せんせい、さようなら。また らいしゅう。', vietnamese: 'Chào thầy/cô. Hẹn gặp lại tuần sau.' },
        ],
      },
      {
        pattern: 'もういちど いって ください / もう少し ゆっくり いって ください',
        meaning: 'Xin hãy nói lại lần nữa / Xin hãy nói chậm thêm chút nữa',
        explanation:
          'Mẫu câu nhờ giáo viên hoặc người đối diện nhắc lại trong lớp học Marugoto.',
        examples: [
          { japanese: 'すみません、もういちど いって ください。', reading: 'すみません、もういちど いって ください。', vietnamese: 'Xin lỗi, hãy nói lại một lần nữa.' },
          { japanese: 'もうすこし ゆっくり いって ください。', reading: 'もうすこし ゆっくり いって ください。', vietnamese: 'Hãy nói chậm hơn một chút nữa.' },
        ],
      },
      {
        pattern: '～って どういう いみですか',
        meaning: '～ có nghĩa là gì vậy?',
        explanation:
          'Dùng để hỏi nghĩa của một từ tiếng Nhật chưa biết ngay trong giờ học.',
        examples: [
          { japanese: '「しゅくだい」って どういう いみですか。', reading: '「しゅくだい」って どういう いみですか。', vietnamese: 'Từ "shukudai" có nghĩa là gì vậy?' },
          { japanese: '「ふくしゅう」って どういう いみですか。', reading: '「ふくしゅう」って どういう いみですか。', vietnamese: 'Từ "fukushuu" có nghĩa là gì vậy?' },
        ],
      },
    ],
  },
  3: {
    title: 'Bài 3',
    subtitle: 'わたし — Giới thiệu bản thân & nghề nghiệp',
    grammar: [
      {
        pattern: 'わたしは [Tên / Nghề nghiệp] です',
        meaning: 'Tôi là [Tên / Nghề nghiệp]',
        explanation:
          'Cấu trúc tự giới thiệu cơ bản. Khi phủ định dùng じゃありません (hoặc ではありません).',
        examples: [
          { japanese: 'はじめまして。わたしは ミンです。', reading: 'はじめまして。わたしは ミンです。', vietnamese: 'Xin chào lần đầu gặp. Tôi là Minh.' },
          { japanese: 'わたしは エンジニアです。がくせいじゃありません。', reading: 'わたしは エンジニアです。がくせいじゃありません。', vietnamese: 'Tôi là kỹ sư. Tôi không phải sinh viên.' },
        ],
      },
      {
        pattern: '～と よんで ください',
        meaning: 'Xin hãy gọi tôi là ～',
        explanation:
          'Cách giới thiệu tên gọi thân mật hoặc tên rút gọn trong giao tiếp tự nhiên kiểu Marugoto.',
        examples: [
          { japanese: 'ミンと よんで ください。', reading: 'ミンと よんで ください。', vietnamese: 'Xin hãy gọi tôi là Minh.' },
          { japanese: 'アンナと よんで ください。よろしく おねがいします。', reading: 'アンナと よんで ください。よろしく おねがいします。', vietnamese: 'Xin hãy gọi tôi là Anna. Rất mong được giúp đỡ.' },
        ],
      },
      {
        pattern: '[Nơi làm việc] で はたらいて います',
        meaning: 'Tôi đang làm việc ở [Nơi làm việc]',
        explanation:
          'Diễn tả nơi làm việc hiện tại (かいしゃ, びょういん, がっこう...).',
        examples: [
          { japanese: 'わたしは びょういんで はたらいて います。かんごしです。', reading: 'わたしは びょういんで はたらいて います。かんごしです。', vietnamese: 'Tôi đang làm việc ở bệnh viện. Tôi là y tá.' },
          { japanese: 'にほんの かいしゃで はたらいて います。', reading: 'にほんの かいしゃで はたらいて います。', vietnamese: 'Tôi đang làm việc ở công ty Nhật Bản.' },
        ],
      },
    ],
  },
  4: {
    title: 'Bài 4',
    subtitle: 'わたし — Gia đình, đất nước & ngôn ngữ',
    grammar: [
      {
        pattern: '[Nước] じん です / [Nước] に すんで います',
        meaning: 'Là người [Nước] / Đang sống ở [Nước]',
        explanation:
          'Thêm じん sau tên đất nước để nói quốc tịch. Dùng [Địa điểm] に すんでいます để nói nơi đang sinh sống.',
        examples: [
          { japanese: 'わたしは ベトナムじんです。ハノイに すんで います。', reading: 'わたしは ベトナムじんです。ハノイに すんで います。', vietnamese: 'Tôi là người Việt Nam. Tôi đang sống ở Hà Nội.' },
          { japanese: 'かぞくは とうきょうに すんで います。', reading: 'かぞくは とうきょうに すんで います。', vietnamese: 'Gia đình tôi đang sống ở Tokyo.' },
        ],
      },
      {
        pattern: '[Ngôn ngữ] が できます',
        meaning: 'Biết / có thể nói [Ngôn ngữ]',
        explanation:
          'Dùng để nói khả năng ngoại ngữ. Kết hợp với すこし (một chút), ちょっと (hơi hơi), よく (rất tốt).',
        examples: [
          { japanese: 'えいごと にほんごが すこし できます。', reading: 'えいごと にほんごが すこし できます。', vietnamese: 'Tôi biết một chút tiếng Anh và tiếng Nhật.' },
          { japanese: 'ははは フランスごが できます。', reading: 'ははは フランスごが できます。', vietnamese: 'Mẹ tôi biết tiếng Pháp.' },
        ],
      },
      {
        pattern: '[Thú cưng] を かって います',
        meaning: 'Đang nuôi [Thú cưng]',
        explanation:
          'Giới thiệu thú cưng trong gia đình (いぬ, ねこ, うさぎ, きんぎょ...).',
        examples: [
          { japanese: 'うちで ねこを かって います。', reading: 'うちで ねこを かって います。', vietnamese: 'Nhà tôi đang nuôi mèo.' },
          { japanese: 'いぬを 2ひき かって います。', reading: 'いぬを にひき かって います。', vietnamese: 'Tôi đang nuôi 2 con chó.' },
        ],
      },
    ],
  },
  5: {
    title: 'Bài 5',
    subtitle: 'たべもの — Đồ ăn, đồ uống & thói quen ăn sáng',
    grammar: [
      {
        pattern: 'N が すきです / すきじゃありません',
        meaning: 'Thích N / Không thích N',
        explanation:
          'Nói về món ăn hoặc đồ uống yêu thích. Dùng が trước すきです.',
        examples: [
          { japanese: 'わたしは 魚が すきです。でも、肉は あまり すきじゃありません。', reading: 'わたしは さかなが すきです。でも、にくは あまり すきじゃありません。', vietnamese: 'Tôi thích cá. Nhưng thịt thì không thích lắm.' },
          { japanese: 'くだものの なかで いちごが すきです。', reading: 'くだものの なかで いちごが すきです。', vietnamese: 'Trong các loại trái cây tôi thích dâu tây.' },
        ],
      },
      {
        pattern: 'あさごはんに N を たべます / のみます',
        meaning: 'Bữa sáng tôi ăn / uống N',
        explanation:
          'Nói về thói quen ăn uống hàng ngày. Có thể thêm tần suất: いつも (luôn luôn), よく (thường xuyên), ときどき (thỉnh thoảng), あまり～ません (ít khi).',
        examples: [
          { japanese: 'いつも あさごはんに パンと 卵を 食べます。', reading: 'いつも あさごはんに パンと たまごを たべます。', vietnamese: 'Bữa sáng tôi luôn ăn bánh mì và trứng.' },
          { japanese: 'まいあさ コーヒーを 飲みます。', reading: 'まいあさ コーヒーを のみます。', vietnamese: 'Hàng sáng tôi uống cà phê.' },
        ],
      },
    ],
  },
  6: {
    title: 'Bài 6',
    subtitle: 'たべもの — Đi ăn nhà hàng & gọi món',
    grammar: [
      {
        pattern: '[Địa điểm] で N を たべます',
        meaning: 'Ăn N tại [Địa điểm]',
        explanation:
          'Trợ từ で đánh dấu địa điểm diễn ra hành động ăn uống (レストラン, きっさてん, ファーストフードてん...).',
        examples: [
          { japanese: 'きょう、レストランで カレーを 食べます。', reading: 'きょう、レストランで カレーを たべます。', vietnamese: 'Hôm nay tôi ăn cà ri ở nhà hàng.' },
          { japanese: 'コーヒーショップで サンドイッチを 食べました。', reading: 'コーヒーショップで サンドイッチを たべました。', vietnamese: 'Tôi đã ăn bánh xăng-uých ở quán cà phê.' },
        ],
      },
      {
        pattern: 'N を [Số lượng] ください',
        meaning: 'Cho tôi [Số lượng] N',
        explanation:
          'Mẫu câu gọi món cực kỳ thông dụng tại nhà hàng và quán ăn nhanh.',
        examples: [
          { japanese: 'チーズバーガーを ふたつと コーラを ひとつ ください。', reading: 'チーズバーガーを ふたつと コーラを ひとつ ください。', vietnamese: 'Cho tôi 2 hăm-bơ-gơ phô-mai và 1 cô-ca.' },
          { japanese: 'すみません、メニューを ください。', reading: 'すみません、メニューを ください。', vietnamese: 'Xin lỗi, cho tôi xem thực đơn.' },
        ],
      },
      {
        pattern: 'N は Aい です (Mô tả hương vị)',
        meaning: 'Món N thì ngon / cay / ngọt / nóng / rẻ...',
        explanation:
          'Dùng tính từ đuôi い (おいしい, からい, あまい, あつい, つめたい, やすい, たかい) để nhận xét món ăn.',
        examples: [
          { japanese: 'このラーメンは とても おいしいです。', reading: 'このラーメンは とても おいしいです。', vietnamese: 'Mì ramen này rất ngon.' },
          { japanese: 'このカレーは すこし からいです。', reading: 'このカレーは すこし からいです。', vietnamese: 'Món cà ri này hơi cay.' },
        ],
      },
    ],
  },
  7: {
    title: 'Bài 7',
    subtitle: 'いえ — Nhà cửa, phòng & đồ nội thất',
    grammar: [
      {
        pattern: '[Nhà/Phòng] に N が あります',
        meaning: 'Trong [Nhà/Phòng] có N',
        explanation:
          'Mô tả căn phòng và các đồ nội thất, thiết bị điện hiện có trong nhà.',
        examples: [
          { japanese: 'わたしの へやに ベッドと つくえが あります。', reading: 'わたしの へやに ベッドと つくえが あります。', vietnamese: 'Trong phòng tôi có giường và bàn học.' },
          { japanese: 'だいどころに れいぞうこと でんしレンジが あります。', reading: 'だいどころに れいぞうこと でんしレンジが あります。', vietnamese: 'Trong bếp có tủ lạnh và lò vi sóng.' },
        ],
      },
      {
        pattern: 'Aい N / Aな N (Mô tả ngôi nhà)',
        meaning: 'Ngôi nhà mới / căn phòng rộng / căn hộ sạch sẽ...',
        explanation:
          'Dùng tính từ đứng trước danh từ để mô tả nhà cửa (あたらしい, ふるい, おおきい, ちいさい, ひろい, せまい, あかるい, きれいな).',
        examples: [
          { japanese: 'わたしの いえは あたらしくて、あかるいです。', reading: 'わたしの いえは あたらしくて、あかるいです。', vietnamese: 'Nhà tôi mới và sáng sủa.' },
          { japanese: 'きれいな アパートに すんで います。', reading: 'きれいな アパートに すんで います。', vietnamese: 'Tôi đang sống trong một căn hộ sạch đẹp.' },
        ],
      },
    ],
  },
  8: {
    title: 'Bài 8',
    subtitle: 'いえ — Vị trí đồ vật & thăm nhà bạn',
    grammar: [
      {
        pattern: 'N1 は N2 の [うえ/した/なか/となり/ちかく] に あります',
        meaning: 'N1 ở trên / dưới / trong / cạnh / gần N2',
        explanation:
          'Chỉ vị trí chính xác của đồ vật trong phòng hoặc địa điểm gần nhà.',
        examples: [
          { japanese: 'とけいは ほんだなの うえに あります。', reading: 'とけいは ほんだなの うえに あります。', vietnamese: 'Đồng hồ ở trên giá sách.' },
          { japanese: 'いえの ちかくに こうえんが あります。', reading: 'いえの ちかくに こうえんが あります。', vietnamese: 'Gần nhà có công viên.' },
        ],
      },
      {
        pattern: 'おじゃまします / どうぞ はいって ください',
        meaning: 'Xin phép làm phiền / Xin mời vào nhà',
        explanation:
          'Các câu giao tiếp văn hóa khi đến thăm nhà người Nhật (cởi giày ở げんかん, đi dép スリッパ, ngồi ざぶとん trên chiếu たたみ).',
        examples: [
          { japanese: 'ごめんください。おじゃまします。', reading: 'ごめんください。おじゃまします。', vietnamese: 'Xin phép cho tôi vào. Xin phép làm phiền.' },
          { japanese: 'スリッパを どうぞ。', reading: 'スリッパを どうぞ。', vietnamese: 'Xin mời đi dép trong nhà.' },
        ],
      },
    ],
  },
  9: {
    title: 'Bài 9',
    subtitle: 'せいかつ — Nhịp sống hàng ngày & giờ giấc',
    grammar: [
      {
        pattern: '[Giờ] に Vます / [Giờ] ごろ Vます',
        meaning: 'Làm V lúc [Giờ] / vào khoảng [Giờ]',
        explanation:
          'Dùng に cho giờ chính xác, thêm ごろ (khoảng) khi nói thời gian ước lượng.',
        examples: [
          { japanese: 'まいあさ 6時半に おきます。', reading: 'まいあさ ろくじはんに おきます。', vietnamese: 'Hàng sáng tôi dậy lúc 6 giờ rưỡi.' },
          { japanese: 'よる 11時ごろ ねます。', reading: 'よる じゅういちじごろ ねます。', vietnamese: 'Buổi tối tôi ngủ khoảng 11 giờ.' },
        ],
      },
      {
        pattern: '[Giờ 1] から [Giờ 2] まで Vます',
        meaning: 'Làm V từ [Giờ 1] đến [Giờ 2]',
        explanation:
          'Diễn tả khung giờ làm việc, học tập hoặc sinh hoạt trong ngày.',
        examples: [
          { japanese: '9時から 5時まで かいしゃで しごとを します。', reading: 'くじから ごじまで かいしゃで しごとを します。', vietnamese: 'Tôi làm việc ở công ty từ 9 giờ đến 5 giờ.' },
          { japanese: 'よる 8時から 10時まで にほんごを べんきょうします。', reading: 'よる はちじから じゅうじまで にほんごを べんきょうします。', vietnamese: 'Buổi tối tôi học tiếng Nhật từ 8 giờ đến 10 giờ.' },
        ],
      },
    ],
  },
  10: {
    title: 'Bài 10',
    subtitle: 'せいかつ — Lịch trình tuần, sinh nhật & tặng quà',
    grammar: [
      {
        pattern: '[Thứ] は どうですか / だいじょうぶです',
        meaning: 'Thứ [X] thì thế nào? / Được đấy (không vấn đề gì)',
        explanation:
          'Mẫu câu hẹn lịch gặp mặt hoặc rủ bạn đi sự kiện cuối tuần.',
        examples: [
          { japanese: 'どようびは どうですか。どようびは だいじょうぶです。', reading: 'どようびは どうですか。どようびは だいじょうぶです。', vietnamese: 'Thứ bảy thì thế nào? Thứ bảy tôi rảnh.' },
          { japanese: 'にちようびは ちょっと いそがしいです。', reading: 'にちようびは ちょっと いそがしいです。', vietnamese: 'Chủ nhật tôi hơi bận một chút.' },
        ],
      },
      {
        pattern: 'たんじょうびに N を あげます / もらいます',
        meaning: 'Tặng N / Nhận N vào dịp sinh nhật',
        explanation:
          'Nói về việc tặng và nhận quà sinh nhật (プレゼント, カード, ケーキ).',
        examples: [
          { japanese: 'ともだちの たんじょうびに ケーキを あげます。', reading: 'ともだちの たんじょうびに ケーキを あげます。', vietnamese: 'Tôi tặng bánh bông lan vào sinh nhật bạn.' },
          { japanese: 'かぞくに プレゼントを もらいました。', reading: 'かぞくに プレゼントを もらいました。', vietnamese: 'Tôi đã nhận quà từ gia đình.' },
        ],
      },
    ],
  },
  11: {
    title: 'Bài 11',
    subtitle: 'やすみのひ 1 — Sở thích & văn hóa truyền thống',
    grammar: [
      {
        pattern: 'しゅみは N です / やすみのひに N を します',
        meaning: 'Sở thích là N / Ngày nghỉ tôi chơi/làm N',
        explanation:
          'Nói về sở thích (えいが, どくしょ, スポーツ, おんがく, いけばな, さどう, おりがみ...).',
        examples: [
          { japanese: 'わたしの しゅみは どくしょと おんがくです。', reading: 'わたしの しゅみは どくしょと おんがくです。', vietnamese: 'Sở thích của tôi là đọc sách và âm nhạc.' },
          { japanese: 'やすみのひに よく サッカーを します。', reading: 'やすみのひに よく サッカーを します。', vietnamese: 'Ngày nghỉ tôi thường chơi bóng đá.' },
        ],
      },
      {
        pattern: 'どんな N が すきですか',
        meaning: 'Bạn thích thể loại N nào?',
        explanation:
          'Hỏi sâu hơn về thể loại phim (アニメ, コメディ, アクション), sách (マンガ, ミステリー) hoặc nhạc (Jポップ, ジャズ).',
        examples: [
          { japanese: 'どんな えいがが すきですか。アニメが すきです。', reading: 'どんな えいがが すきですか。アニメが すきです。', vietnamese: 'Bạn thích thể loại phim nào? Tôi thích hoạt hình.' },
          { japanese: 'どんな おんがくを ききますか。Jポップを よく ききます。', reading: 'どんな おんがくを ききますか。Jポップを よく ききます。', vietnamese: 'Bạn hay nghe nhạc gì? Tôi hay nghe nhạc J-Pop.' },
        ],
      },
    ],
  },
  12: {
    title: 'Bài 12',
    subtitle: 'やすみのひ 1 — Lễ hội, sự kiện & rủ bạn đi chơi',
    grammar: [
      {
        pattern: '[Thời gian (~がつ / ~にち / ~ようび / ~じ)] に N (Sự kiện) が あります',
        meaning: 'Sự kiện N được tổ chức vào [Thời gian]',
        explanation:
          'Dùng trợ từ 「に」 sau các mốc thời gian chính xác (tháng ～がつ, ngày ～にち, thứ ～ようび, giờ ～じ) để nói sự kiện N được tổ chức vào thời điểm nào. Có thể thêm [Địa điểm] で phía trước sự kiện.',
        note: 'KHÔNG thêm 「に」 sau: (1) Từ chỉ thời gian chung: いま, きょう, あした, らいしゅう, らいげつ, らいねん...; (2) Từ để hỏi 「いつ」.',
        examples: [
          { japanese: '9がつに すもうが あります。', reading: 'くがつに すもうが あります。', vietnamese: 'Vào tháng 9 có tổ chức giải đấu Sumo.' },
          { japanese: 'らいげつ すもうが あります。', reading: 'らいげつ すもうが あります。', vietnamese: 'Tháng sau có tổ chức giải đấu Sumo. (Không dùng に)' },
          { japanese: '8月10日に こうえんで はなびたいかいが あります。', reading: 'はちがつ とおかに こうえんで はなびたいかいが あります。', vietnamese: 'Ngày 10 tháng 8 có lễ hội pháo hoa ở công viên.' },
          { japanese: 'にちようびに かぶきの ショーが あります。', reading: 'にちようびに かぶきの ショーが あります。', vietnamese: 'Chủ nhật có buổi diễn kịch Kabuki.' },
        ],
      },
      {
        pattern: '[Thời gian] (に) なにが ありますか / いつ N が ありますか',
        meaning: 'Có sự kiện gì? / Khi nào tổ chức sự kiện N?',
        explanation:
          'Dùng 「なにが ありますか」 để hỏi có sự kiện gì được tổ chức, và dùng 「いつ N が ありますか」 để hỏi thời gian tổ chức sự kiện N.',
        note: 'Không thêm 「に」 sau từ để hỏi 「いつ」 (nói 「いつ すもうが ありますか」, không nói 「いつに…」).',
        examples: [
          { japanese: '9がつに なにが ありますか。すもうが あります。', reading: 'くがつに なにが ありますか。すもうが あります。', vietnamese: 'Tháng 9 có sự kiện gì? Có giải đấu Sumo.' },
          { japanese: 'いつ すもうが ありますか。らいげつ あります。', reading: 'いつ すもうが ありますか。らいげつ あります。', vietnamese: 'Khi nào tổ chức giải Sumo? Tháng sau có tổ chức.' },
          { japanese: 'いつ たいこコンサートが ありますか。4月30日に あります。', reading: 'いつ たいこコンサートが ありますか。しがつ さんじゅうにちに あります。', vietnamese: 'Khi nào có buổi hòa nhạc trống Taiko? Vào ngày 30 tháng 4.' },
          { japanese: 'パーティーは いつ ありますか。あした あります。', reading: 'パーティーは いつ ありますか。あした あります。', vietnamese: 'Bữa tiệc khi nào tổ chức? Ngày mai có tổ chức. (Không dùng に sau あした)' },
        ],
      },
      {
        pattern: 'P (Địa điểm) で N (Sự kiện) が あります / どこで N が ありますか',
        meaning: 'Ở P có tổ chức sự kiện N / Sự kiện N được tổ chức ở đâu?',
        explanation:
          'Dùng trợ từ 「で」 sau địa điểm P để chỉ nơi diễn ra/tổ chức một sự kiện N (まつり, はなびたいかい, コンサート...). Khi ghép đầy đủ với thời gian: 「〈Thời gian〉に 〈Địa điểm〉で N が あります」.',
        note: 'PHÂN BIỆT: 「P に N が あります」 chỉ địa điểm đồ vật N TỒN TẠI; còn 「P で N が あります」 chỉ địa điểm sự kiện N ĐƯỢC TỔ CHỨC.',
        examples: [
          { japanese: '東京で たいこの まつりが あります。', reading: 'とうきょうで たいこの まつりが あります。', vietnamese: 'Ở Tokyo có tổ chức lễ hội trống Taiko.' },
          { japanese: 'どこで はなびたいかいが ありますか。ThongNhatこうえんで あります。', reading: 'どこで はなびたいかいが ありますか。ThongNhatこうえんで あります。', vietnamese: 'Lễ hội pháo hoa được tổ chức ở đâu? Được tổ chức ở công viên Thống Nhất.' },
          { japanese: '1月1日に ハノイで はなびたいかいが あります。', reading: 'いちがつ ついたちに ハノイで はなびたいかいが あります。', vietnamese: 'Vào ngày 1 tháng 1 tại Hà Nội có tổ chức lễ hội pháo hoa.' },
        ],
      },
      {
        pattern: 'いっしょに いきませんか / いきましょう',
        meaning: 'Cùng đi nhé? / Chúng ta cùng đi nào!',
        explanation:
          'Rủ bạn bè cùng tham gia lễ hội theo mùa (はなみ, なつまつり, もみじがり, ゆきまつり).',
        examples: [
          { japanese: 'こんしゅうの どようび、いっしょに はなみに いきませんか。', reading: 'こんしゅうの どようび、いっしょに はなみに いきませんか。', vietnamese: 'Thứ bảy tuần này cùng đi ngắm hoa anh đào nhé?' },
          { japanese: 'いいですね！ぜひ いきましょう。', reading: 'いいですね！ぜひ いきましょう。', vietnamese: 'Hay quá! Nhất định cùng đi nào.' },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Phân biệt dùng 「に」 hay KHÔNG dùng 「に」 với thời gian (Bài 12)',
        headers: ['Loại từ chỉ thời gian', 'Trợ từ & Ví dụ'],
        rows: [
          ['～がつ / ～にち / ～ようび / ～じ (Thời gian chính xác)', 'Có 「に」 → 9がつに すもうが あります。'],
          ['いま / きょう / あした / らいしゅう / らいげつ / らいねん', 'KHÔNG có 「に」 → らいげつ すもうが あります。'],
          ['いつ (Từ để hỏi "Khi nào")', 'KHÔNG có 「に」 → いつ すもうが ありますか。'],
        ],
      },
      {
        title: 'Phân biệt 「P に N が あります」 vs 「P で N が あります」',
        headers: ['Mẫu câu', 'Ý nghĩa & Cách dùng'],
        rows: [
          ['P に N が あります', 'Chỉ địa điểm đồ vật / công trình N TỒN TẠI (VD: こうえんに ほんやが あります).'],
          ['P で N が あります', 'Chỉ địa điểm sự kiện N ĐƯỢC TỔ CHỨC (VD: 東京で たいこの まつりが あります).'],
          ['〈Thời gian〉に 〈Địa điểm〉で N が あります', 'Ghép đủ thời gian + địa điểm tổ chức (VD: 1月1日に ハノイで はなびたいかいが あります).'],
        ],
      },
    ],
  },
  13: {
    title: 'Bài 13',
    subtitle: 'まち — Phương tiện giao thông & chỉ đường',
    grammar: [
      {
        pattern: '[Phương tiện] で 行きます / [Nơi] に のります・を おります',
        meaning: 'Đi bằng [Phương tiện] / Lên xe tại... / Xuống xe tại...',
        explanation:
          'Hỏi và trả lời cách di chuyển trong thành phố bằng tàu điện, xe buýt, tàu điện ngầm, xe đạp hoặc đi bộ (あるいて).',
        examples: [
          { japanese: 'えきから バスで 行きます。', reading: 'えきから バスで いきます。', vietnamese: 'Đi bằng xe buýt từ nhà ga.' },
          { japanese: 'とうきょうえきで でんしゃを おります。', reading: 'とうきょうえきで でんしゃを おります。', vietnamese: 'Xuống tàu điện ở ga Tokyo.' },
        ],
      },
      {
        pattern: 'まっすぐ いって、みぎ / ひだりに まがります',
        meaning: 'Đi thẳng rồi rẽ phải / rẽ trái',
        explanation:
          'Chỉ đường đơn giản kết hợp cổng ra nhà ga (東口, 西口, 南口, 北口) và đèn giao thông (しんごう).',
        examples: [
          { japanese: '東口を でて、まっすぐ 行きます。', reading: 'ひがしぐちを でて、まっすぐ いきます。', vietnamese: 'Ra khỏi cửa Đông rồi đi thẳng.' },
          { japanese: 'つぎの しんごうを 左に まがって ください。', reading: 'つぎの しんごうを ひだりに まがって ください。', vietnamese: 'Hãy rẽ trái ở đèn giao thông tiếp theo.' },
        ],
      },
    ],
  },
  14: {
    title: 'Bài 14',
    subtitle: 'まち — Tòa nhà, địa điểm & giờ mở cửa',
    grammar: [
      {
        pattern: '[Địa điểm] は Aくて / Aで、Bです',
        meaning: '[Địa điểm] vừa A vừa B (Giới thiệu khu phố)',
        explanation:
          'Kết hợp 2 tính từ để giới thiệu đặc điểm khu phố hoặc tòa nhà (あんぜんで しずか, あたらしくて おおきい, にぎやかで べんり).',
        examples: [
          { japanese: 'このまちは あんぜんで、しずかです。', reading: 'このまちは あんぜんで、しずかです。', vietnamese: 'Khu phố này an toàn và yên tĩnh.' },
          { japanese: 'あたらしい デパートは おおきくて、べんりです。', reading: 'あたらしい デパートは おおきくて、べんりです。', vietnamese: 'Trung tâm thương mại mới vừa to vừa tiện lợi.' },
        ],
      },
      {
        pattern: 'えいぎょうじかんは ～から ～までです / ていきゅうびは ～です',
        meaning: 'Giờ mở cửa từ ～ đến ～ / Ngày nghỉ định kỳ là ～',
        explanation:
          'Đọc hiểu bảng giờ kinh doanh của cửa hàng, bảo tàng, thư viện ở Nhật.',
        examples: [
          { japanese: 'びじゅつかんの えいぎょうじかんは 10時から 6時までです。', reading: 'びじゅつかんの えいぎょうじかんは じゅうじから ろくじまでです。', vietnamese: 'Giờ mở cửa bảo tàng mỹ thuật là từ 10 giờ đến 6 giờ.' },
          { japanese: 'ていきゅうびは 月よう日です。', reading: 'ていきゅうびは げつようびです。', vietnamese: 'Ngày nghỉ định kỳ là thứ Hai.' },
        ],
      },
    ],
  },
  15: {
    title: 'Bài 15',
    subtitle: 'かいもの — Quà tặng, quà lưu niệm & mong muốn',
    grammar: [
      {
        pattern: 'N が ほしいです',
        meaning: 'Tôi muốn có N',
        explanation:
          'Nói về món đồ hoặc quà lưu niệm mình muốn mua (カメラ, さいふ, でんしじしょ, はしおき...).',
        examples: [
          { japanese: 'あたらしい カメラが ほしいです。', reading: 'あたらしい カメラが ほしいです。', vietnamese: 'Tôi muốn có một chiếc máy ảnh mới.' },
          { japanese: 'にほんの おみやげに はしおきが ほしいです。', reading: 'にほんの おみやげに はしおきが ほしいです。', vietnamese: 'Tôi muốn mua đồ kê đũa làm quà lưu niệm Nhật Bản.' },
        ],
      },
      {
        pattern: '[Người] に N を あげます / 買います',
        meaning: 'Tặng / Mua N cho [Người]',
        explanation:
          'Thảo luận xem nên chọn quà gì phù hợp cho bạn bè và người thân.',
        examples: [
          { japanese: 'ははに きれいな ハンカチを 買います。', reading: 'ははに きれいな ハンカチを かいます。', vietnamese: 'Tôi sẽ mua một chiếc khăn tay đẹp cho mẹ.' },
          { japanese: 'おとうとに ゲームを あげました。', reading: 'おとうとに ゲームを あげました。', vietnamese: 'Tôi đã tặng trò chơi cho em trai.' },
        ],
      },
    ],
  },
  16: {
    title: 'Bài 16',
    subtitle: 'かいもの — Thời trang, màu sắc, kích cỡ & thanh toán',
    grammar: [
      {
        pattern: '[Màu sắc] の N / [Kích cỡ] は ありますか',
        meaning: 'N màu [X] / Có cỡ [S/M/L] không?',
        explanation:
          'Dùng khi thử đồ và chọn màu sắc, kích cỡ tại cửa hàng quần áo (あかい, あおい, しろい, くろい, ピンクの, みどりの...).',
        examples: [
          { japanese: 'このシャツの Mサイズは ありますか。', reading: 'このシャツの エムサイズは ありますか。', vietnamese: 'Áo sơ mi này có cỡ M không ạ?' },
          { japanese: 'あおい Tシャツを 買いました。', reading: 'あおい ティーシャツを かいました。', vietnamese: 'Tôi đã mua áo thun màu xanh dương.' },
        ],
      },
      {
        pattern: 'これは いくらですか / カードで はらいます',
        meaning: 'Cái này bao nhiêu tiền? / Tôi thanh toán bằng thẻ',
        explanation:
          'Hỏi giá tiền và thanh toán tại quầy (お金, カード, おつり, レシート).',
        examples: [
          { japanese: 'このジャケットは いくらですか。5,000円です。', reading: 'このジャケットは いくらですか。ごせんえんです。', vietnamese: 'Chiếc áo khoác này bao nhiêu tiền? 5.000 yên ạ.' },
          { japanese: 'カードで はらっても いいですか。', reading: 'カードで はらっても いいですか。', vietnamese: 'Tôi trả bằng thẻ có được không?' },
        ],
      },
    ],
  },
  17: {
    title: 'Bài 17',
    subtitle: 'やすみのひ 2 — Kể chuyện cuối tuần (Thể quá khứ)',
    grammar: [
      {
        pattern: 'やすみのひに Vました / Vませんでした',
        meaning: 'Ngày nghỉ tôi đã làm V / đã không làm V',
        explanation:
          'Kể lại các hoạt động đã làm trong ngày nghỉ cuối tuần bằng thể quá khứ Vました.',
        examples: [
          { japanese: 'どようびに ともだちと えいがを 見ました。', reading: 'どようびに ともだちと えいがを みました。', vietnamese: 'Thứ bảy tôi đã xem phim với bạn.' },
          { japanese: 'にちようびは どこも 行きませんでした。うちで ゆっくりしました。', reading: 'にちようびは どこも いきませんでした。うちで ゆっくりしました。', vietnamese: 'Chủ nhật tôi không đi đâu cả. Tôi nghỉ ngơi thong thả ở nhà.' },
        ],
      },
      {
        pattern: 'Aかったです / Aくなかったです (Cảm nhận quá khứ)',
        meaning: 'Đã rất vui / thú vị / tuyệt vời / hơi mệt...',
        explanation:
          'Chia sẻ cảm xúc sau chuyến đi chơi hoặc buổi hẹn bằng tính từ quá khứ (たのしかった, おもしろかった, すばらしかった, おいしかった).',
        examples: [
          { japanese: 'コンサートは とても すばらしかったです。', reading: 'コンサートは とても すばらしかったです。', vietnamese: 'Buổi hòa nhạc đã rất tuyệt vời.' },
          { japanese: 'すこし つかれましたが、たのしかったです。', reading: 'すこし つかれましたが、たのしかったです。', vietnamese: 'Tuy hơi mệt nhưng đã rất vui.' },
        ],
      },
    ],
  },
  18: {
    title: 'Bài 18',
    subtitle: 'やすみのひ 2 — Kế hoạch du lịch Nhật Bản (Vたいです)',
    grammar: [
      {
        pattern: '[Địa điểm] に 行きたいです / Vたいです',
        meaning: 'Tôi muốn đi [Địa điểm] / Tôi muốn làm V',
        explanation:
          'Nói về dự định, mong muốn khi đi du lịch Nhật Bản (とうきょう, ふじさん, おてら, じんじゃ, りょかん, おすし, てんぷら...).',
        examples: [
          { japanese: 'らいねん、日本に りょこうに 行きたいです。', reading: 'らいねん、にほんに りょこうに いきたいです。', vietnamese: 'Năm sau tôi muốn đi du lịch Nhật Bản.' },
          { japanese: 'きょうとで おてらを 見たいです。りょかんに とまりたいです。', reading: 'きょうとで おてらを みたいです。りょかんに とまりたいです。', vietnamese: 'Tôi muốn ngắm chùa ở Kyoto và muốn ở trọ tại lữ quán kiểu Nhật.' },
        ],
      },
      {
        pattern: 'また 行きたいです / ぜひ 来て ください',
        meaning: 'Tôi muốn đi lại lần nữa / Nhất định hãy đến nhé',
        explanation:
          'Tổng kết cảm nhận về chuyến đi và lời mời bạn bè ghé thăm.',
        examples: [
          { japanese: '日本の おすしは おいしかったです。また 食べたいです。', reading: 'にほんの おすしは おいしかったです。また たべたいです。', vietnamese: 'Sushi Nhật rất ngon. Tôi muốn ăn lại lần nữa.' },
          { japanese: 'こんど、ぜひ ベトナムに 来て ください。', reading: 'こんど、ぜひ ベトナムに きて ください。', vietnamese: 'Lần tới nhất định hãy đến Việt Nam nhé.' },
        ],
      },
    ],
  },
}
