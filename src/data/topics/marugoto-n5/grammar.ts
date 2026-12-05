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
          'Các lời chào cơ bản theo khung giờ trong ngày ở Nhật Bản. Khi kết thúc giờ học hoặc tạm biệt dùng さようなら / またらいしゅう (hẹn gặp lại tuần sau).',
        note: 'Lưu ý: こんにちは và こんばんは viết bằng chữ 「は」 nhưng khi đọc là 「wa」 (konnichiwa, konbanwa).',
        examples: [
          { japanese: 'みなさん、おはようございます。', reading: 'みなさん、おはようございます。', vietnamese: 'Chào buổi sáng tất cả các bạn.' },
          { japanese: 'せんせい、こんにちは。', reading: 'せんせい、こんにちは。', vietnamese: 'Em chào thầy/cô ạ.' },
          { japanese: 'せんせい、さようなら。またらいしゅう。', reading: 'せんせい、さようなら。また らいしゅう。', vietnamese: 'Chào thầy/cô. Hẹn gặp lại tuần sau.' },
        ],
      },
      {
        pattern: 'Vて ください (Câu mệnh lệnh / yêu cầu trong lớp học)',
        meaning: 'Xin hãy nghe / nhìn / đọc / viết / nói lại...',
        explanation:
          'Các câu giáo viên dùng để hướng dẫn và học viên dùng để nhờ nhắc lại trong lớp học Marugoto: きいてください (hãy nghe), みてください (hãy nhìn), よんでください (hãy đọc), かいてください (hãy viết), いってください (hãy nói).',
        note: 'Khi muốn nhờ lịch sự hơn, thêm すみません (Xin lỗi) ở đầu câu: すみません、もういちど いって ください.',
        examples: [
          { japanese: 'すみません、もういちど いって ください。', reading: 'すみません、もういちど いって ください。', vietnamese: 'Xin lỗi, hãy nói lại một lần nữa.' },
          { japanese: 'もうすこし ゆっくり いって ください。', reading: 'もうすこし ゆっくり いって ください。', vietnamese: 'Hãy nói chậm hơn một chút nữa.' },
          { japanese: '2ページを あけて、よんで ください。', reading: 'にページを あけて、よんで ください。', vietnamese: 'Hãy mở trang 2 và đọc.' },
        ],
      },
      {
        pattern: '「…」って どういう いみですか',
        meaning: '「…」 có nghĩa là gì vậy?',
        explanation:
          'Dùng để hỏi nghĩa của một từ tiếng Nhật chưa biết ngay trong giờ học. Trả lời bằng: [Ngôn ngữ] で 「…」 です.',
        note: 'Cách trả lời mẫu: ベトナムごで 「…」 です (Tiếng Việt là «…») hoặc えいごで 「…」 です (Tiếng Anh là «…»).',
        examples: [
          { japanese: '「しゅくだい」って どういう いみですか。ベトナムごで「Bài tập về nhà」です。', reading: '「しゅくだい」って どういう いみですか。ベトナムごで「Bài tập về nhà」です。', vietnamese: 'Từ "shukudai" nghĩa là gì? Tiếng Việt là "Bài tập về nhà".' },
          { japanese: '「ふくしゅう」って どういう いみですか。', reading: '「ふくしゅう」って どういう いみですか。', vietnamese: 'Từ "fukushuu" có nghĩa là gì vậy?' },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Bảng tổng hợp câu giao tiếp lớp học Marugoto (Bài 1–2)',
        headers: ['Câu tiếng Nhật', 'Ý nghĩa sử dụng'],
        rows: [
          ['きいて ください / みて ください', 'Hãy nghe / Hãy nhìn'],
          ['よんで ください / かいて ください', 'Hãy đọc / Hãy viết'],
          ['いって ください / ペアで はなして ください', 'Hãy nói / Hãy nói chuyện theo cặp'],
          ['わかりました / わかりません', 'Em hiểu rồi / Em không hiểu'],
          ['じゅぎょうを はじめます / おわります', 'Bắt đầu giờ học / Kết thúc giờ học'],
        ],
      },
    ],
  },
  3: {
    title: 'Bài 3',
    subtitle: 'わたし — Giới thiệu bản thân & nghề nghiệp',
    grammar: [
      {
        pattern: 'わたしは [Tên / Nghề nghiệp] です / じゃありません',
        meaning: 'Tôi là [Tên / Nghề nghiệp] / Tôi không phải là...',
        explanation:
          'Cấu trúc tự giới thiệu cơ bản. Khẳng định dùng です, phủ định dùng じゃありません (hoặc ではありません trang trọng), câu hỏi thêm か ở cuối.',
        note: 'KHÔNG thêm 「さん」 sau tên của chính bản thân mình! Ví dụ: わたしは ミンです (không nói ミンさんです).',
        examples: [
          { japanese: 'はじめまして。わたしは ミンです。よろしく おねがいします。', reading: 'はじめまして。わたしは ミンです。よろしく おねがいします。', vietnamese: 'Xin chào lần đầu gặp. Tôi là Minh. Rất mong được giúp đỡ.' },
          { japanese: 'わたしは エンジニアです。がくせいじゃありません。', reading: 'わたしは エンジニアです。がくせいじゃありません。', vietnamese: 'Tôi là kỹ sư. Tôi không phải sinh viên.' },
          { japanese: 'おしごとは なんですか。きょうしです。', reading: 'おしごとは なんですか。きょうしです。', vietnamese: 'Công việc của bạn là gì? Tôi là giáo viên.' },
        ],
      },
      {
        pattern: '～と よんで ください / ～と もうします',
        meaning: 'Xin hãy gọi tôi là ～ / Tôi tên là ～ (khiêm nhường)',
        explanation:
          'Dùng ～と よんで ください để giới thiệu tên gọi thân mật/ngắn gọn; dùng ～と もうします khi giới thiệu lịch sự với cấp trên hoặc đối tác.',
        note: 'Dùng trợ từ 「と」 (trích dẫn tên gọi) trước よんで ください và もうします.',
        examples: [
          { japanese: 'ミンと よんで ください。', reading: 'ミンと よんで ください。', vietnamese: 'Xin hãy gọi tôi là Minh.' },
          { japanese: 'アンナと よんで ください。よろしく おねがいします。', reading: 'アンナと よんで ください。よろしく おねがいします。', vietnamese: 'Xin hãy gọi tôi là Anna. Rất mong được giúp đỡ.' },
          { japanese: 'はじめまして。わたしは ティンと もうします。', reading: 'はじめまして。わたしは ティンと もうします。', vietnamese: 'Xin chào lần đầu gặp. Tôi tên là Thịnh ạ.' },
        ],
      },
      {
        pattern: '[Nơi làm việc] で はたらいて います / どこで はたらいて いますか',
        meaning: 'Tôi đang làm việc ở [Nơi làm việc] / Bạn làm việc ở đâu?',
        explanation:
          'Dùng trợ từ 「で」 sau địa điểm làm việc (かいしゃ, びょういん, がっこう, レストラン...) kết hợp với はたらいています (đang làm việc).',
        note: 'PHÂN BIỆT: Làm việc ở đâu dùng 「で」 (かいしゃで はたらいています), còn sống ở đâu dùng 「に」 (ハノイに すんでいます).',
        examples: [
          { japanese: 'わたしは びょういんで はたらいて います。かんごしです。', reading: 'わたしは びょういんで はたらいて います。かんごしです。', vietnamese: 'Tôi đang làm việc ở bệnh viện. Tôi là y tá.' },
          { japanese: 'どこで はたらいて いますか。にほんの かいしゃで はたらいて います。', reading: 'どこで はたらいて いますか。にほんの かいしゃで はたらいて います。', vietnamese: 'Bạn đang làm việc ở đâu? Tôi đang làm việc ở công ty Nhật Bản.' },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Khung mẫu tự giới thiệu bản thân chuẩn Bài 3',
        headers: ['Nội dung', 'Mẫu câu chuẩn'],
        rows: [
          ['Chào mở đầu', 'はじめまして。わたしは [Tên] です。 / [Tên] と よんで ください。'],
          ['Nghề nghiệp', '[Nghề nghiệp] です。 (VD: エンジニアです / がくせいです)'],
          ['Nơi làm việc', '[Địa điểm] で はたらいて います。'],
          ['Câu kết', 'どうぞ よろしく おねがいします。'],
        ],
      },
    ],
  },
  4: {
    title: 'Bài 4',
    subtitle: 'わたし — Gia đình, đất nước & ngôn ngữ',
    grammar: [
      {
        pattern: '[Nước] じん です / [Địa điểm] に すんで います',
        meaning: 'Là người [Nước] / Đang sống ở [Địa điểm]',
        explanation:
          'Thêm じん sau tên đất nước để nói quốc tịch. Dùng [Địa điểm] に すんでいます để nói nơi đang sinh sống. Hỏi nơi sống: どこに すんで いますか.',
        note: 'Với động từ すんでいます (sinh sống), luôn dùng trợ từ 「に」 (KHÔNG dùng 「で」): ハノイに すんでいます.',
        examples: [
          { japanese: 'わたしは ベトナムじんです。ハノイに すんで います。', reading: 'わたしは ベトナムじんです。ハノイに すんで います。', vietnamese: 'Tôi là người Việt Nam. Tôi đang sống ở Hà Nội.' },
          { japanese: 'かぞくは どこに すんで いますか。とうきょうに すんで います。', reading: 'かぞくは どこに すんで いますか。とうきょうに すんで います。', vietnamese: 'Gia đình bạn đang sống ở đâu? Đang sống ở Tokyo.' },
        ],
      },
      {
        pattern: '[Ngôn ngữ] が できます / どんな ことばが できますか',
        meaning: 'Biết / có thể nói [Ngôn ngữ]',
        explanation:
          'Dùng trợ từ 「が」 trước できます để nói khả năng ngoại ngữ. Kết hợp trạng từ mức độ: よく (giỏi/tốt), すこし / ちょっと (một chút), あまり～できません (không giỏi lắm).',
        note: 'Luôn dùng trợ từ 「が」 (KHÔNG dùng 「を」) trước できます: にほんごが すこし できます.',
        examples: [
          { japanese: 'えいごと にほんごが すこし できます。', reading: 'えいごと にほんごが すこし できます。', vietnamese: 'Tôi biết một chút tiếng Anh và tiếng Nhật.' },
          { japanese: 'ははは フランスごが できます。', reading: 'ははは フランスごが できます。', vietnamese: 'Mẹ tôi biết tiếng Pháp.' },
          { japanese: 'にほんごが できますか。はい、すこし できます。', reading: 'にほんごが できますか。はい、すこし できます。', vietnamese: 'Bạn có biết tiếng Nhật không? Vâng, tôi biết một chút.' },
        ],
      },
      {
        pattern: 'かぞくは [Số người] にんです / [Thú cưng] を かって います',
        meaning: 'Gia đình có [X] người / Đang nuôi [Thú cưng]',
        explanation:
          'Giới thiệu số lượng thành viên gia đình (ちち, はは, あに, あね, おとうと, いもうと) và thú cưng (いぬ, ねこ, うさぎ...).',
        note: 'Lưu ý: 1 người = ひとり, 2 người = ふたり, 4 người = よにん (không đọc よんにん). Dùng 「と」 để liệt kê thành viên.',
        examples: [
          { japanese: 'かぞくは 4にんです。ちちと ははと おとうとと わたしです。', reading: 'かぞくは よにんです。ちちと ははと おとうとと わたしです。', vietnamese: 'Gia đình tôi có 4 người: bố, mẹ, em trai và tôi.' },
          { japanese: 'うちで ねこを かって います。', reading: 'うちで ねこを かって います。', vietnamese: 'Nhà tôi đang nuôi mèo.' },
          { japanese: 'いぬを 2ひき かって います。', reading: 'いぬを にひき かって います。', vietnamese: 'Tôi đang nuôi 2 con chó.' },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Phân biệt trợ từ Bài 3 & Bài 4 (に・で・が・を)',
        headers: ['Mẫu câu', 'Trợ từ bắt buộc'],
        rows: [
          ['Làm việc ở [Địa điểm]', 'で → かいしゃで はたらいて います'],
          ['Sống ở [Địa điểm]', 'に → ハノイに すんで います'],
          ['Biết [Ngôn ngữ]', 'が → にほんごが できます'],
          ['Nuôi [Thú cưng]', 'を → ねこを かって います'],
        ],
      },
    ],
  },
  5: {
    title: 'Bài 5',
    subtitle: 'たべもの — Đồ ăn, đồ uống & thói quen ăn sáng',
    grammar: [
      {
        pattern: 'N が すきです / すきじゃありません / どんな N が すきですか',
        meaning: 'Thích N / Không thích N / Bạn thích N nào?',
        explanation:
          'Nói về món ăn hoặc đồ uống yêu thích. Dùng trợ từ 「が」 trước すきです. Khi nói phủ định nhẹ nhàng dùng あまり すきじゃありません (không thích lắm).',
        note: 'PHÂN BIỆT: Dùng 「が」 trong câu khẳng định (さかなが すきです), nhưng khi tương phản với 「でも」 (nhưng) thì đổi thành 「は」 (でも、にくは あまり すきじゃありません).',
        examples: [
          { japanese: 'わたしは 魚が すきです。でも、肉は あまり すきじゃありません。', reading: 'わたしは さかなが すきです。でも、にくは あまり すきじゃありません。', vietnamese: 'Tôi thích cá. Nhưng thịt thì không thích lắm.' },
          { japanese: 'すきな りょうりは なんですか。すしが すきです。', reading: 'すきな りょうりは なんですか。すしが すきです。', vietnamese: 'Món ăn yêu thích của bạn là gì? Tôi thích sushi.' },
          { japanese: 'くだものの なかで いちごが いちばん すきです。', reading: 'くだものの なかで いちごが いちばん すきです。', vietnamese: 'Trong các loại trái cây tôi thích dâu tây nhất.' },
        ],
      },
      {
        pattern: 'あさごはんに N を たべます / のみます',
        meaning: 'Bữa sáng tôi ăn / uống N',
        explanation:
          'Nói về thói quen ăn uống hàng ngày kết hợp phó từ tần suất: いつも (luôn luôn), よく (thường xuyên), ときどき (thỉnh thoảng), あまり～ません (ít khi), ぜんぜん～ません (hoàn toàn không).',
        note: 'Phó từ あまり và ぜんぜん LUÔN đi với động từ thể PHỦ ĐỊNH (～ません): あまり たべません (không ăn mấy).',
        examples: [
          { japanese: 'いつも あさごはんに パンと 卵を 食べます。', reading: 'いつも あさごはんに パンと たまごを たべます。', vietnamese: 'Bữa sáng tôi luôn ăn bánh mì và trứng.' },
          { japanese: 'まいあさ コーヒーを 飲みますか。いいえ、あまり 飲みません。', reading: 'まいあさ コーヒーを のみますか。いいえ、あまり のみません。', vietnamese: 'Hàng sáng bạn có uống cà phê không? Không, tôi không uống mấy.' },
          { japanese: 'ときどき くだものを 食べます。', reading: 'ときどき くだものを たべます。', vietnamese: 'Thỉnh thoảng tôi ăn trái cây.' },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Thang đo tần suất (Phó từ + Động từ)',
        headers: ['Phó từ', 'Dạng động từ đi kèm & Nghĩa'],
        rows: [
          ['いつも / まいにち', '+ Vます (Khẳng định) → Luôn luôn / Hàng ngày'],
          ['よく / ときどき', '+ Vます (Khẳng định) → Thường xuyên / Thỉnh thoảng'],
          ['あまり', '+ Vません (Phủ định ★) → Không ... lắm / Ít khi'],
          ['ぜんぜん', '+ Vません (Phủ định ★) → Hoàn toàn không'],
        ],
      },
    ],
  },
  6: {
    title: 'Bài 6',
    subtitle: 'たべもの — Đi ăn nhà hàng & gọi món',
    grammar: [
      {
        pattern: '[Địa điểm] で N を たべます / どこで たべますか',
        meaning: 'Ăn N tại [Địa điểm] / Bạn ăn ở đâu?',
        explanation:
          'Trợ từ 「で」 đánh dấu địa điểm diễn ra hành động ăn uống (レストラン, きっさてん, ファーストフードてん, しょくどう...).',
        note: 'Dùng 「で」 cho địa điểm diễn ra hành động (ăn, uống, mua), KHÔNG dùng 「に」.',
        examples: [
          { japanese: 'きょう、レストランで カレーを 食べます。', reading: 'きょう、レストランで カレーを たべます。', vietnamese: 'Hôm nay tôi ăn cà ri ở nhà hàng.' },
          { japanese: 'どこで ひるごはんを 食べますか。かいしゃの しょくどうで 食べます。', reading: 'どこで ひるごはんを たべますか。かいしゃの しょくどうで たべます。', vietnamese: 'Bạn ăn trưa ở đâu? Tôi ăn ở căng-tin công ty.' },
          { japanese: 'コーヒーショップで サンドイッチを 食べました。', reading: 'コーヒーショップで サンドイッチを たべました。', vietnamese: 'Tôi đã ăn bánh xăng-uých ở quán cà phê.' },
        ],
      },
      {
        pattern: 'N を [Số lượng] ください',
        meaning: 'Cho tôi [Số lượng] N',
        explanation:
          'Mẫu câu gọi món cực kỳ thông dụng tại nhà hàng và quán ăn nhanh. Số lượng (ひとつ, ふたつ, みっつ...) đứng NGAY TRƯỚC ください và không cần trợ từ sau số lượng.',
        note: 'Sai phổ biến: コーラを ひとつを ください (dư を) → Đúng: コーラを ひとつ ください.',
        examples: [
          { japanese: 'チーズバーガーを ふたつと コーラを ひとつ ください。', reading: 'チーズバーガーを ふたつと コーラを ひとつ ください。', vietnamese: 'Cho tôi 2 hăm-bơ-gơ phô-mai và 1 cô-ca.' },
          { japanese: 'すみません、メニューを ください。', reading: 'すみません、メニューを ください。', vietnamese: 'Xin lỗi, cho tôi xem thực đơn.' },
          { japanese: 'つめたい おちゃを ふたつ おねがいします。', reading: 'つめたい おちゃを ふたつ おねがいします。', vietnamese: 'Cho tôi 2 ly trà lạnh ạ.' },
        ],
      },
      {
        pattern: 'N は Aい です / Aくない です (Mô tả hương vị)',
        meaning: 'Món N thì ngon / cay / ngọt / không cay...',
        explanation:
          'Dùng tính từ đuôi い (おいしい, からい, あまい, あつい, つめたい, やすい, たかい) để nhận xét món ăn. Phủ định: bỏ い thêm くないです.',
        note: 'Đặc biệt: いい (tốt/ngon) khi chia phủ định chuyển thành よくないです (KHÔNG phải いくないです).',
        examples: [
          { japanese: 'このラーメンは とても おいしいです。', reading: 'このラーメンは とても おいしいです。', vietnamese: 'Mì ramen này rất ngon.' },
          { japanese: 'このカレーは すこし からいです。でも、おいしいです。', reading: 'このカレーは すこし からいです。でも、おいしいです。', vietnamese: 'Món cà ri này hơi cay. Nhưng mà ngon.' },
          { japanese: 'このケーキは あまり あまくないです。', reading: 'このケーキは あまり あまくないです。', vietnamese: 'Cái bánh này không ngọt lắm.' },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Cách chia nhanh Tính từ đuôi い (Hiện tại)',
        headers: ['Thể', 'Quy tắc & Ví dụ (おいしい / からい)'],
        rows: [
          ['Khẳng định', 'Giữ nguyên ～いです → おいしいです / からいです'],
          ['Phủ định', 'Bỏ い + くないです → おいしくないです / からくないです'],
          ['Câu hỏi', 'Thêm か → からいですか (Có cay không?)'],
          ['Ngoại lệ いい (tốt)', 'Khẳng định: いいです  |  Phủ định: よくないです ★'],
        ],
      },
    ],
  },
  7: {
    title: 'Bài 7',
    subtitle: 'いえ — Nhà cửa, phòng & đồ nội thất',
    grammar: [
      {
        pattern: '[Nhà/Phòng] に N が あります / なにが ありますか',
        meaning: 'Trong [Nhà/Phòng] có N / Có cái gì?',
        explanation:
          'Mô tả căn phòng và các đồ nội thất, thiết bị điện hiện có trong nhà. Phủ định: N は ありません (không có N).',
        note: 'PHÂN BIỆT: Dùng 「あります」 cho đồ vật, cây cối; dùng 「います」 cho người và động vật (いぬが います).',
        examples: [
          { japanese: 'わたしの へやに ベッドと つくえが あります。', reading: 'わたしの へやに ベッドと つくえが あります。', vietnamese: 'Trong phòng tôi có giường và bàn học.' },
          { japanese: 'だいどころに れいぞうこと でんしレンジが あります。', reading: 'だいどころに れいぞうこと でんしレンジが あります。', vietnamese: 'Trong bếp có tủ lạnh và lò vi sóng.' },
          { japanese: 'へやに テレビが ありますか。いいえ、ありません。', reading: 'へやに テレビが ありますか。いいえ、ありません。', vietnamese: 'Trong phòng có tivi không? Không, không có.' },
        ],
      },
      {
        pattern: 'Aい N / Aな N — Nối 2 tính từ (Aくて / Aで)',
        meaning: 'Ngôi nhà mới / căn phòng rộng và sạch sẽ...',
        explanation:
          'Tính từ đứng trước danh từ: tính từ い giữ nguyên (あたらしい いえ), tính từ な phải thêm 「な」 (きれいな アパート, しずかな まち). Khi nối 2 tính từ: い → くて, な → で.',
        note: 'Cẩn thận bẫy N5: きれい (đẹp/sạch) kết thúc bằng い nhưng là TÍNH TỪ ĐUÔI な! Phải nói きれいな へや (KHÔNG nói きれい へや).',
        examples: [
          { japanese: 'わたしの いえは あたらしくて、あかるいです。', reading: 'わたしの いえは あたらしくて、あかるいです。', vietnamese: 'Nhà tôi mới và sáng sủa.' },
          { japanese: 'きれいな アパートに すんで います。', reading: 'きれいな アパートに すんで います。', vietnamese: 'Tôi đang sống trong một căn hộ sạch đẹp.' },
          { japanese: 'このへやは しずかで、ひろいです。', reading: 'このへやは しずかで、ひろいです。', vietnamese: 'Căn phòng này yên tĩnh và rộng rãi.' },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Phân biệt Tính từ い vs Tính từ な khi bổ nghĩa & nối câu',
        headers: ['Loại tính từ', 'Trước Danh từ  |  Nối 2 tính từ'],
        rows: [
          ['Tính từ い (あたらしい, ひろい)', 'Giữ nguyên い: あたらしい いえ  |  Bỏ い + くて: あたらしくて、ひろいです'],
          ['Tính từ な (きれい★, しずか)', 'Thêm な: きれいな へや  |  Thêm で: きれいで、しずかです'],
          ['Tồn tại đồ vật vs Người/Thú', 'Đồ vật: へやに ベッドが あります  |  Người/Thú: いえに ねこが います'],
        ],
      },
    ],
  },
  8: {
    title: 'Bài 8',
    subtitle: 'いえ — Vị trí đồ vật & thăm nhà bạn',
    grammar: [
      {
        pattern: 'N1 は N2 の [うえ/した/なか/となり/ちかく] に あります / どこに ありますか',
        meaning: 'N1 ở trên / dưới / trong / cạnh / gần N2 / N1 ở đâu?',
        explanation:
          'Chỉ vị trí chính xác của đồ vật trong phòng hoặc địa điểm gần nhà. Chủ thể N1 đi với 「は」, danh từ mốc N2 nối với từ chỉ vị trí bằng 「の」 + 「に あります」.',
        note: 'PHÂN BIỆT: 「N2 の うえに N1 が あります」 (nhấn mạnh CÓ CÁI GÌ ở trên N2) vs 「N1 は N2 の うえに あります」 (nhấn mạnh N1 Ở ĐÂU).',
        examples: [
          { japanese: 'とけいは ほんだなの うえに あります。', reading: 'とけいは ほんだなの うえに あります。', vietnamese: 'Đồng hồ ở trên giá sách.' },
          { japanese: 'エアコンの リモコンは どこに ありますか。つくえの うえに あります。', reading: 'エアコンの リモコンは どこに ありますか。つくえの うえに あります。', vietnamese: 'Điều khiển điều hòa ở đâu? Ở trên bàn.' },
          { japanese: 'いえの ちかくに こうえんと コンビニが あります。', reading: 'いえの ちかくに こうえんと コンビニが あります。', vietnamese: 'Gần nhà có công viên và cửa hàng tiện lợi.' },
        ],
      },
      {
        pattern: 'おじゃまします / どうぞ はいって ください / いただきます',
        meaning: 'Xin phép làm phiền / Xin mời vào nhà / Xin phép dùng bữa',
        explanation:
          'Các câu giao tiếp văn hóa thiết yếu khi đến thăm nhà người Nhật: cởi giày ở げんかん, đi dép スリッパ, ngồi ざぶとん trên chiếu たたみ, khen phòng đẹp (すてきな へやですね).',
        note: 'Khi rời khỏi nhà bạn, nói 「おじゃましました」 (Xin cảm ơn / Tôi đã làm phiền rồi — chia quá khứ!).',
        examples: [
          { japanese: 'ごめんください。おじゃまします。', reading: 'ごめんください。おじゃまします。', vietnamese: 'Xin phép cho tôi vào. Xin phép làm phiền.' },
          { japanese: 'いらっしゃい。スリッパを どうぞ。', reading: 'いらっしゃい。スリッパを どうぞ。', vietnamese: 'Chào mừng bạn đến chơi. Mời bạn đi dép trong nhà.' },
          { japanese: 'わあ、ひろくて きれいな へやですね。', reading: 'わあ、ひろくて きれいな へやですね。', vietnamese: 'Oa, căn phòng rộng và đẹp quá nhỉ!' },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Bảng từ chỉ vị trí hay dùng (N の [Vị trí] に)',
        headers: ['Từ vị trí', 'Nghĩa & Ví dụ'],
        rows: [
          ['うえ / した', 'Trên / Dưới (つくえの うえ / ベッドの した)'],
          ['なか / そと', 'Bên trong / Bên ngoài (かばんの なか / いえの そと)'],
          ['まえ / うしろ', 'Phía trước / Phía sau (えきの まえ / いすの うしろ)'],
          ['となり / ちかく / あいだ', 'Bên cạnh / Gần / Ở giữa (ぎんこうの となり / Aと Bの あいだ)'],
        ],
      },
    ],
  },
  9: {
    title: 'Bài 9',
    subtitle: 'せいかつ — Nhịp sống hàng ngày & giờ giấc',
    grammar: [
      {
        pattern: '[Giờ] に Vます / [Giờ] ごろ Vます / なんじに Vますか',
        meaning: 'Làm V lúc [Giờ] / vào khoảng [Giờ] / Mấy giờ làm V?',
        explanation:
          'Dùng trợ từ 「に」 sau giờ chính xác (6じはんに おきます). Khi nói thời gian ước lượng dùng 「ごろ」 (khoảng) và có thể lược bỏ 「に」.',
        note: 'Lưu ý cách đọc đặc biệt của giờ: 4じ = よじ (không đọc よんじ), 7じ = しちじ, 9じ = くじ. KHÔNG thêm に sau まいあさ / まいばん / まいにち!',
        examples: [
          { japanese: 'まいあさ なんじに おきますか。6時半に おきます。', reading: 'まいあさ なんじに おきますか。ろくじはんに おきます。', vietnamese: 'Hàng sáng bạn thức dậy lúc mấy giờ? Tôi dậy lúc 6 giờ rưỡi.' },
          { japanese: 'よる 11時ごろ ねます。', reading: 'よる じゅういちじごろ ねます。', vietnamese: 'Buổi tối tôi ngủ khoảng 11 giờ.' },
          { japanese: '7時に あさごはんを 食べます。', reading: 'しちじに あさごはんを たべます。', vietnamese: 'Tôi ăn sáng lúc 7 giờ.' },
        ],
      },
      {
        pattern: '[Giờ 1] から [Giờ 2] まで Vます / なんじから なんじまでですか',
        meaning: 'Làm V từ [Giờ 1] đến [Giờ 2] / Từ mấy giờ đến mấy giờ?',
        explanation:
          'Diễn tả khung giờ làm việc, học tập hoặc giờ mở cửa trong ngày. Có thể dùng đứng riêng với です (しごとは 9時から 5時までです).',
        note: 'Có thể dùng riêng 「から」 (từ…) hoặc 「まで」 (đến…) tùy ngữ cảnh: ひるやすみは 1時までです.',
        examples: [
          { japanese: '9時から 5時まで かいしゃで しごとを します。', reading: 'くじから ごじまで かいしゃで しごとを します。', vietnamese: 'Tôi làm việc ở công ty từ 9 giờ đến 5 giờ.' },
          { japanese: 'よる 8時から 10時まで にほんごを べんきょうします。', reading: 'よる はちじから じゅうじまで にほんごを べんきょうします。', vietnamese: 'Buổi tối tôi học tiếng Nhật từ 8 giờ đến 10 giờ.' },
          { japanese: 'じゅぎょうは なんじから なんじまでですか。', reading: 'じゅぎょうは なんじから なんじまでですか。', vietnamese: 'Giờ học từ mấy giờ đến mấy giờ vậy?' },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Phân biệt dùng 「に」 với thời gian hàng ngày (Bài 9)',
        headers: ['Loại thời gian', 'Có / Không dùng 「に」'],
        rows: [
          ['Giờ chính xác (6じ, 7じはん, なんじ)', 'CÓ 「に」 → 6じはんに おきます'],
          ['Giờ ước lượng (～ごろ)', 'Không bắt buộc 「に」 → 11じごろ ねます'],
          ['まいあさ / まいにち / まいばん / あさ / よる', 'KHÔNG có 「に」 → まいあさ 7じに おきます'],
          ['Khung giờ (～から ～まで)', 'KHÔNG dùng 「に」 sau から/まで → 9じから 5じまで はたらきます'],
        ],
      },
    ],
  },
  10: {
    title: 'Bài 10',
    subtitle: 'せいかつ — Lịch trình tuần, sinh nhật & tặng quà',
    grammar: [
      {
        pattern: '[Thứ] は どうですか / だいじょうぶです / ちょっと…',
        meaning: 'Thứ [X] thì thế nào? / Được đấy / Hơi bận một chút…',
        explanation:
          'Mẫu câu hẹn lịch gặp mặt hoặc rủ bạn đi chơi trong tuần. Khi từ chối lịch sự theo văn hóa Nhật, nói 「ちょっと いそがしいです」 hoặc 「そのひは ちょっと…」.',
        note: 'Hỏi thứ trong tuần dùng 「なんようび」: やすみは なんようびですか (Ngày nghỉ là thứ mấy?).',
        examples: [
          { japanese: 'どようびは どうですか。どようびは だいじょうぶです。', reading: 'どようびは どうですか。どようびは だいじょうぶです。', vietnamese: 'Thứ bảy thì thế nào? Thứ bảy tôi rảnh.' },
          { japanese: 'にちようびは ちょっと いそがしいです。', reading: 'にちようびは ちょっと いそがしいです。', vietnamese: 'Chủ nhật tôi hơi bận một chút.' },
          { japanese: 'かいしゃの やすみは どようびと にちようびです。', reading: 'かいしゃの やすみは どようびと にちようびです。', vietnamese: 'Ngày nghỉ của công ty là thứ Bảy và Chủ Nhật.' },
        ],
      },
      {
        pattern: '[Người] に N を あげます / [Người] に (から) N を もらいます',
        meaning: 'Tặng N cho [Người] / Nhận N từ [Người]',
        explanation:
          'Nói về việc tặng và nhận quà sinh nhật (プレゼント, カード, ケーキ, はな). Cả 2 động từ đều dùng trợ từ 「に」 sau đối tượng (riêng もらいます có thể dùng 「から」).',
        note: 'Chú ý hướng hành động: 「わたしは Aさんに あげます」 (Tôi tặng A), 「わたしは Aさんに もらいます」 (Tôi nhận từ A).',
        examples: [
          { japanese: 'ともだちの たんじょうびに ケーキを あげます。', reading: 'ともだちの たんじょうびに ケーキを あげます。', vietnamese: 'Tôi tặng bánh bông lan vào sinh nhật bạn.' },
          { japanese: 'かぞくに プレゼントを もらいました。', reading: 'かぞくに プレゼントを もらいました。', vietnamese: 'Tôi đã nhận quà từ gia đình.' },
          { japanese: 'たんじょうびは いつですか。5月10日です。', reading: 'たんじょうびは いつですか。ごがつ とおかです。', vietnamese: 'Sinh nhật bạn khi nào? Ngày 10 tháng 5.' },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Phân biệt 「あげます」 (Tặng) vs 「もらいます」 (Nhận)',
        headers: ['Động từ', 'Cấu trúc & Hướng hành động'],
        rows: [
          ['あげます (Tặng/Cho)', 'Chủ ngữ は [Người nhận] に [Vật] を あげます (Mình → Người khác)'],
          ['もらいます (Nhận)', 'Chủ ngữ は [Người cho] に/から [Vật] を もらいます (Người khác → Mình)'],
          ['Hỏi ngày sinh nhật', 'たんじょうびは いつですか (KHÔNG dùng いつに)'],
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
          'Nói về sở thích (えいが, どくしょ, スポーツ, おんがく, いけばな, さどう, おりがみ...) và các hoạt động giải trí cuối tuần.',
        note: 'Động từ 「します」 dùng cho cả thể thao (サッカーをします), trò chơi (ゲームをします) và nghệ thuật/hoạt động (かいものをします).',
        examples: [
          { japanese: 'わたしの しゅみは どくしょと おんがくです。', reading: 'わたしの しゅみは どくしょと おんがくです。', vietnamese: 'Sở thích của tôi là đọc sách và âm nhạc.' },
          { japanese: 'やすみのひに よく サッカーを します。', reading: 'やすみのひに よく サッカーを します。', vietnamese: 'Ngày nghỉ tôi thường chơi bóng đá.' },
          { japanese: 'しゅみは なんですか。しゃしんを とることです。', reading: 'しゅみは なんですか。しゃしんを とることです。', vietnamese: 'Sở thích của bạn là gì? Là chụp ảnh.' },
        ],
      },
      {
        pattern: 'どんな N が すきですか / どんな N を Vますか',
        meaning: 'Bạn thích thể loại N nào? / Bạn hay xem/nghe thể loại N nào?',
        explanation:
          'Hỏi sâu hơn về thể loại phim (アニメ, コメディ, アクション), sách (マンガ, ミステリー) hoặc nhạc (Jポップ, ジャズ, クラシック).',
        note: 'PHÂN BIỆT: 「なにが すきですか」 hỏi chung (Thích CÁI GÌ?), còn 「どんな N が すきですか」 hỏi cụ thể THỂ LOẠI nào của N.',
        examples: [
          { japanese: 'どんな えいがが すきですか。アニメが すきです。', reading: 'どんな えいがが すきですか。アニメが すきです。', vietnamese: 'Bạn thích thể loại phim nào? Tôi thích hoạt hình.' },
          { japanese: 'どんな おんがくを ききますか。Jポップを よく ききます。', reading: 'どんな おんがくを ききますか。Jポップを よく ききます。', vietnamese: 'Bạn hay nghe nhạc gì? Tôi hay nghe nhạc J-Pop.' },
          { japanese: 'どんな スポーツを しますか。テニスを します。', reading: 'どんな スポーツを しますか。テニスを します。', vietnamese: 'Bạn chơi môn thể thao nào? Tôi chơi tennis.' },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Phân biệt động từ đi với các sở thích hay gặp',
        headers: ['Sở thích / Hoạt động', 'Động từ kết hợp chuẩn'],
        rows: [
          ['えいが (Phim) / テレビ (TV)', 'みます → えいがを みます'],
          ['おんがく (Nhạc) / ラジオ', 'ききます → おんがくを ききます'],
          ['ほん / マンガ (Sách / Truyện)', 'よみます → マンガを よみます'],
          ['スポーツ / サッカー / ゲーム', 'します → サッカーを します'],
          ['しゃしん (Ảnh) / りょうり (Nấu ăn)', 'とります / つくります → しゃしんを とります'],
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
        pattern: 'P に／へ V(bỏ ます) に いきます・きます・かえります / なにを しに いきますか',
        meaning: 'Đi / Đến / Về địa điểm P để làm V — Đi (để) làm gì?',
        explanation:
          'Bỏ đuôi 「ます」 của động từ rồi thêm 「に いきます / きます / かえります」 để diễn tả mục đích di chuyển. Trong đó 「に／へ」 (へ đọc là "e") sau P chỉ phương hướng tới địa điểm P, còn 「に」 sau V(bỏ ます) chỉ MỤC ĐÍCH.',
        note: 'Phân biệt 2 chữ 「に」: 「P に いきます」 = Địa điểm hướng đến; 「V に いきます」 = Mục đích. Với danh động từ します có thể dùng 「べんきょうしに / べんきょうに」, 「かいものしに / かいものに」.',
        examples: [
          { japanese: 'ビールを のみに いきます。すしを たべに いきます。', reading: 'ビールを のみに いきます。すしを たべに いきます。', vietnamese: 'Tôi đi uống bia. Tôi đi ăn sushi.' },
          { japanese: 'こうえんに えを かきに いきます。', reading: 'こうえんに えを かきに いきます。', vietnamese: 'Tôi đi công viên để vẽ tranh.' },
          { japanese: 'としょかんに ほんを よみに いきます。', reading: 'としょかんに ほんを よみに いきます。', vietnamese: 'Tôi đi thư viện để đọc sách.' },
          { japanese: 'にほんに べんきょうしに いきます。スーパーに かいものしに いきます。', reading: 'にほんに べんきょうしに いきます。スーパーに かいものしに いきます。', vietnamese: 'Tôi đi Nhật để học tập. Tôi đi siêu thị để mua sắm.' },
          { japanese: 'なにを しに いきますか。えいがを みに いきます。', reading: 'なにを しに いきますか。えいがを みに いきます。', vietnamese: 'Bạn đi để làm gì? Tôi đi xem phim.' },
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
          ['P に／へ いきます・きます・かえります', 'Trợ từ 「に／へ」 chỉ PHƯƠNG HƯỚNG tới địa điểm P (VD: こうえんに いきます).'],
          ['V(bỏ ます) に いきます・きます・かえります', 'Trợ từ 「に」 chỉ MỤC ĐÍCH (VD: としょかんに ほんを よみに いきます).'],
        ],
      },
    ],
  },
  13: {
    title: 'Bài 13',
    subtitle: 'まち — Phương tiện giao thông & chỉ đường',
    grammar: [
      {
        pattern: '[Phương tiện] で 行きます / [Xe] に のります・を おります',
        meaning: 'Đi bằng [Phương tiện] / Lên xe... / Xuống xe tại...',
        explanation:
          'Dùng trợ từ 「で」 sau phương tiện giao thông (でんしゃ, バス, ちかてつ, タクシー, じてんしゃ). Riêng đi bộ dùng 「あるいて」 (KHÔNG dùng で). Hỏi cách đi: どうやって 行きますか.',
        note: 'PHÂN BIỆT trợ từ lên/xuống xe: Lên xe dùng 「に」 (バスに のります), xuống xe dùng 「を」 (バスを おります), và địa điểm xuống dùng 「で」 (とうきょうえきで バスを おります).',
        examples: [
          { japanese: 'えきから バスで 行きます。', reading: 'えきから バスで いきます。', vietnamese: 'Đi bằng xe buýt từ nhà ga.' },
          { japanese: 'とうきょうえきで でんしゃを おります。', reading: 'とうきょうえきで でんしゃを おります。', vietnamese: 'Xuống tàu điện ở ga Tokyo.' },
          { japanese: 'うちから えきまで どうやって 行きますか。あるいて 行きます。', reading: 'うちから えきまで どうやって いきますか。あるいて いきます。', vietnamese: 'Từ nhà ra ga bạn đi bằng cách nào? Tôi đi bộ.' },
        ],
      },
      {
        pattern: 'まっすぐ いって、みぎ / ひだりに まがります',
        meaning: 'Đi thẳng rồi rẽ phải / rẽ trái',
        explanation:
          'Chỉ đường đơn giản kết hợp cổng ra nhà ga (東口, 西口, 南口, 北口) và đèn giao thông (しんごう). Dùng thể て (いって, でて, わたって) để nối chuỗi hành động chỉ đường.',
        note: 'Khi đi qua/rẽ ở ngã tư, đèn giao thông hoặc cầu, dùng trợ từ 「を」: しんごうを 左に まがります / はしを わたります.',
        examples: [
          { japanese: '東口を でて、まっすぐ 行きます。', reading: 'ひがしぐちを でて、まっすぐ いきます。', vietnamese: 'Ra khỏi cửa Đông rồi đi thẳng.' },
          { japanese: 'つぎの しんごうを 左に まがって ください。', reading: 'つぎの しんごうを ひだりに まがって ください。', vietnamese: 'Hãy rẽ trái ở đèn giao thông tiếp theo.' },
          { japanese: 'ふたつめの かどを 右に まがると、びょういんが あります。', reading: 'ふたつめの かどを みぎに まがると、びょういんが あります。', vietnamese: 'Rẽ phải ở góc đường thứ hai là thấy bệnh viện.' },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Phân biệt trợ từ di chuyển & chỉ đường (Bài 13)',
        headers: ['Hành động', 'Trợ từ chuẩn & Ví dụ'],
        rows: [
          ['Phương tiện di chuyển', 'で → バスで 行きます (Riêng đi bộ: あるいて 行きます ★)'],
          ['Lên phương tiện', 'に → でんしゃに のります'],
          ['Xuống phương tiện / Ra khỏi cổng', 'を → バスを おります / 東口を でます'],
          ['Địa điểm lên/xuống', 'で → とうきょうえきで でんしゃを おります'],
        ],
      },
    ],
  },
  14: {
    title: 'Bài 14',
    subtitle: 'まち — Tòa nhà, địa điểm & giờ mở cửa',
    grammar: [
      {
        pattern: '[Địa điểm] は Aくて / Aで、Bです (và Aですが、Bです)',
        meaning: '[Địa điểm] vừa A vừa B / A nhưng mà B',
        explanation:
          'Kết hợp 2 tính từ để giới thiệu đặc điểm khu phố hoặc tòa nhà. Cùng chiều (cùng khen hoặc cùng chê) dùng くて / で; trái chiều (1 khen 1 chê) dùng 「が」 (nhưng).',
        note: 'Sai hay gặp: Không dùng くて/で nối 2 ý trái ngược! (Ví dụ: せまい nhưng べんり → phải dùng 「せまいですが、べんりです」).',
        examples: [
          { japanese: 'このまちは あんぜんで、しずかです。', reading: 'このまちは あんぜんで、しずかです。', vietnamese: 'Khu phố này an toàn và yên tĩnh.' },
          { japanese: 'あたらしい デパートは おおきくて、べんりです。', reading: 'あたらしい デパートは おおきくて、べんりです。', vietnamese: 'Trung tâm thương mại mới vừa to vừa tiện lợi.' },
          { japanese: 'このえきは ふるいですが、とても ゆうめいです。', reading: 'このえきは ふるいですが、とても ゆうめいです。', vietnamese: 'Nhà ga này tuy cũ nhưng rất nổi tiếng.' },
        ],
      },
      {
        pattern: 'えいぎょうじかんは ～から ～までです / ていきゅうびは ～です',
        meaning: 'Giờ mở cửa từ ～ đến ～ / Ngày nghỉ định kỳ là ～',
        explanation:
          'Đọc hiểu bảng giờ kinh doanh của cửa hàng, bảo tàng, thư viện ở Nhật và hỏi đáp thông tin mở cửa.',
        note: 'Hỏi giờ mở cửa: なんじから なんじまでですか. Hỏi ngày nghỉ định kỳ: やすみは なんようびですか.',
        examples: [
          { japanese: 'びじゅつかんの えいぎょうじかんは 10時から 6時までです。', reading: 'びじゅつかんの えいぎょうじかんは じゅうじから ろくじまでです。', vietnamese: 'Giờ mở cửa bảo tàng mỹ thuật là từ 10 giờ đến 6 giờ.' },
          { japanese: 'ていきゅうびは 月よう日です。', reading: 'ていきゅうびは げつようびです。', vietnamese: 'Ngày nghỉ định kỳ là thứ Hai.' },
          { japanese: 'きょう、としょかんは なんじまで あいて いますか。', reading: 'きょう、としょかんは なんじまで あいて いますか。', vietnamese: 'Hôm nay thư viện mở cửa đến mấy giờ ạ?' },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Nối câu với 2 tính từ (Cùng chiều vs Trái chiều)',
        headers: ['Quan hệ 2 vế', 'Cách nối chuẩn'],
        rows: [
          ['Cùng chiều (Aい + B)', 'Bỏ い + くて → おおきくて、きれいです (Vừa to vừa đẹp)'],
          ['Cùng chiều (Aな + B)', 'Thêm で → にぎやかで、べんりです (Vừa nhộn nhịp vừa tiện)'],
          ['Trái chiều (Khen ↔ Chê)', 'Dùng ～ですが → たかいですが、おいしいです (Đắt nhưng ngon)'],
        ],
      },
    ],
  },
  15: {
    title: 'Bài 15',
    subtitle: 'かいもの — Quà tặng, quà lưu niệm & mong muốn',
    grammar: [
      {
        pattern: 'N が ほしいです / なにが ほしいですか',
        meaning: 'Tôi muốn có N / Bạn muốn có gì?',
        explanation:
          'Diễn tả mong muốn sở hữu một đồ vật hoặc quà lưu niệm (カメラ, さいふ, でんしじしょ, はしおき...). Phủ định: N は ほしくないです.',
        note: 'PHÂN BIỆT: Dùng 「N が ほしいです」 cho ĐỒ VẬT (muốn có N); dùng 「Vたいです」 cho HÀNH ĐỘNG (muốn làm V). Trước ほしい luôn dùng 「が」 (không dùng を)!',
        examples: [
          { japanese: 'あたらしい カメラが ほしいです。', reading: 'あたらしい カメラが ほしいです。', vietnamese: 'Tôi muốn có một chiếc máy ảnh mới.' },
          { japanese: 'にほんの おみやげに はしおきが ほしいです。', reading: 'にほんの おみやげに はしおきが ほしいです。', vietnamese: 'Tôi muốn mua đồ kê đũa làm quà lưu niệm Nhật Bản.' },
          { japanese: 'たんじょうびに なにが ほしいですか。とけいが ほしいです。', reading: 'たんじょうびに なにが ほしいですか。とけいが ほしいです。', vietnamese: 'Sinh nhật bạn muốn gì? Tôi muốn một chiếc đồng hồ.' },
        ],
      },
      {
        pattern: '[Người] に N を あげます / 買います',
        meaning: 'Tặng / Mua N cho [Người]',
        explanation:
          'Thảo luận chọn quà phù hợp cho bạn bè, người thân. Dùng trợ từ 「に」 đánh dấu người nhận quà.',
        note: 'Khi hỏi ý kiến gợi ý quà tặng: なにが いいですか (Mua cái gì thì hay nhỉ?) / ～は どうですか (Cái ～ thì sao?).',
        examples: [
          { japanese: 'ははに きれいな ハンカチを 買います。', reading: 'ははに きれいな ハンカチを かいます。', vietnamese: 'Tôi sẽ mua một chiếc khăn tay đẹp cho mẹ.' },
          { japanese: 'おとうとに ゲームを あげました。', reading: 'おとうとに ゲームを あげました。', vietnamese: 'Tôi đã tặng trò chơi cho em trai.' },
          { japanese: 'ちちの おみやげに なにが いいですか。おちゃは どうですか。', reading: 'ちちの おみやげに なにが いいですか。おちゃは どうですか。', vietnamese: 'Quà cho bố thì nên mua gì? Trà Nhật thì sao?' },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Phân biệt 「N が ほしい」 vs 「Vたい」',
        headers: ['Mẫu câu', 'Đối tượng & Ví dụ'],
        rows: [
          ['N が ほしいです', 'Muốn CÓ đồ vật N → あたらしい くつが ほしいです'],
          ['Vたいです', 'Muốn LÀM hành động V → あたらしい くつを かいたいです'],
          ['Chia phủ định', 'ほしくないです (không muốn có) / かいたくないです (không muốn mua)'],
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
          'Dùng khi thử đồ và chọn màu sắc, kích cỡ tại cửa hàng quần áo. Lưu ý 4 màu cơ bản là tính từ い (あかい, あおい, しろい, くろい) đứng thẳng trước N; các màu khác (ピンク, みどり, ちゃいろ...) phải thêm 「の」 trước N.',
        note: 'Cẩn thận quy tắc màu sắc: あかい シャツ (không có の), nhưng ピンクの シャツ / みどりの かばん (BẮT BUỘC có の).',
        examples: [
          { japanese: 'このシャツの Mサイズは ありますか。', reading: 'このシャツの エムサイズは ありますか。', vietnamese: 'Áo sơ mi này có cỡ M không ạ?' },
          { japanese: 'あおい Tシャツを 買いました。', reading: 'あおい ティーシャツを かいました。', vietnamese: 'Tôi đã mua áo thun màu xanh dương.' },
          { japanese: 'みどりの ジャケットを きて みても いいですか。', reading: 'みどりの ジャケットを きて みても いいですか。', vietnamese: 'Tôi mặc thử chiếc áo khoác màu xanh lá được không ạ?' },
        ],
      },
      {
        pattern: 'これは いくらですか / カードで はらっても いいですか',
        meaning: 'Cái này bao nhiêu tiền? / Tôi trả bằng thẻ được không?',
        explanation:
          'Hỏi giá tiền bằng 「いくらですか」, chọn món bằng 「これを ください」 (cho tôi cái này) và thanh toán bằng tiền mặt (げんきんで) hoặc thẻ (カードで).',
        note: 'Dùng trợ từ 「で」 chỉ phương thức thanh toán: カードで はらいます (trả bằng thẻ) / げんきんで はらいます (trả bằng tiền mặt).',
        examples: [
          { japanese: 'このジャケットは いくらですか。5,000円です。', reading: 'このジャケットは いくらですか。ごせんえんです。', vietnamese: 'Chiếc áo khoác này bao nhiêu tiền? 5.000 yên ạ.' },
          { japanese: 'カードで はらっても いいですか。はい、だいじょうぶです。', reading: 'カードで はらっても いいですか。はい、だいじょうぶです。', vietnamese: 'Tôi trả bằng thẻ có được không? Vâng, được ạ.' },
          { japanese: 'じゃ、このくろい くつを ください。', reading: 'じゃ、このくろい くつを ください。', vietnamese: 'Vậy cho tôi đôi giày màu đen này.' },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Phân loại màu sắc khi đứng trước Danh từ (Bài 16)',
        headers: ['Nhóm màu', 'Cách ghép với Danh từ'],
        rows: [
          ['あかい / あおい / しろい / くろい (Tính từ い)', 'Ghép trực tiếp (KHÔNG の) → あかい くつ, しろい シャツ'],
          ['みどり / ピンク / むらさき / オレンジ / ちゃいろ', 'BẮT BUỘC thêm 「の」 → ピンクの バッグ, みどりの コート'],
          ['Hỏi giá & Thanh toán', 'いくらですか (Bao nhiêu?) / カードで はらいます (Trả bằng thẻ)'],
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
          'Kể lại các hoạt động đã làm trong ngày nghỉ cuối tuần bằng thể quá khứ Vました (phủ định quá khứ: Vませんでした). Dùng 「どこも ～ませんでした」 (đã không đi đâu cả) hoặc 「なにも ～ませんでした」 (đã không làm gì cả).',
        note: 'Với 「どこも」 / 「なにも」 (không đâu / không gì), động từ phía sau BẮT BUỘC ở thể PHỦ ĐỊNH (行きませんでした / しませんでした).',
        examples: [
          { japanese: 'どようびに ともだちと えいがを 見ました。', reading: 'どようびに ともだちと えいがを みました。', vietnamese: 'Thứ bảy tôi đã xem phim với bạn.' },
          { japanese: 'にちようびは どこも 行きませんでした。うちで ゆっくりしました。', reading: 'にちようびは どこも いきませんでした。うちで ゆっくりしました。', vietnamese: 'Chủ nhật tôi không đi đâu cả. Tôi nghỉ ngơi thong thả ở nhà.' },
          { japanese: 'やすみのひに なにを しましたか。かいものを しました。', reading: 'やすみのひに なにを しましたか。かいものを しました。', vietnamese: 'Ngày nghỉ bạn đã làm gì? Tôi đã đi mua sắm.' },
        ],
      },
      {
        pattern: 'Aかったです / Aくなかったです — N/Aな でした / じゃありませんでした',
        meaning: 'Đã rất vui / thú vị / tuyệt vời / không mệt...',
        explanation:
          'Chia sẻ cảm xúc sau chuyến đi chơi bằng tính từ quá khứ: tính từ い bỏ い + かったです (phủ định: くなかったです); tính từ な dùng でした (phủ định: じゃありませんでした).',
        note: 'Ngoại lệ cực kỳ hay ra thi: いい (tốt) → quá khứ là よかったです (KHÔNG phải いかったです!), phủ định quá khứ: よくなかったです.',
        examples: [
          { japanese: 'コンサートは とても すばらしかったです。', reading: 'コンサートは とても すばらしかったです。', vietnamese: 'Buổi hòa nhạc đã rất tuyệt vời.' },
          { japanese: 'すこし つかれましたが、たのしかったです。', reading: 'すこし つかれましたが、たのしかったです。', vietnamese: 'Tuy hơi mệt nhưng đã rất vui.' },
          { japanese: 'てんきは どうでしたか。とても よかったです。', reading: 'てんきは どうでしたか。とても よかったです。', vietnamese: 'Thời tiết thế nào? Đã rất đẹp.' },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Bảng chia thể Quá khứ đầy đủ (Động từ & Tính từ)',
        headers: ['Loại từ', 'Khẳng định quá khứ  |  Phủ định quá khứ'],
        rows: [
          ['Động từ (Vます)', 'Vました (行きました)  |  Vませんでした (行きませんでした)'],
          ['Tính từ い (たのしい)', 'Bỏ い + かったです (たのしかった)  |  Bỏ い + くなかったです'],
          ['Tính từ な / Danh từ', '～でした (にぎやかでした)  |  ～じゃありませんでした'],
          ['Ngoại lệ いい (tốt)', 'よかったです ★  |  よくなかったです ★'],
        ],
      },
    ],
  },
  18: {
    title: 'Bài 18',
    subtitle: 'やすみのひ 2 — Kế hoạch du lịch Nhật Bản (Vたいです)',
    grammar: [
      {
        pattern: '[Địa điểm] に 行きたいです / Vたいです (Thể mong muốn)',
        meaning: 'Tôi muốn đi [Địa điểm] / Tôi muốn làm V',
        explanation:
          'Bỏ ます của động từ rồi thêm たいです để nói mong muốn, kế hoạch du lịch (行きます → 行きたいです, 食べます → 食べたいです, 見ます → 見たいです). Phủ định: Vたくないです.',
        note: 'Vたい chia giống hệt TÍNH TỪ ĐUÔI い (phủ định: たくないです, quá khứ: たかったです). Có thể dùng cả trợ từ 「を」 hoặc 「が」 trước Vたい (おすしを/が 食べたいです).',
        examples: [
          { japanese: 'らいねん、日本に りょこうに 行きたいです。', reading: 'らいねん、にほんに りょこうに いきたいです。', vietnamese: 'Năm sau tôi muốn đi du lịch Nhật Bản.' },
          { japanese: 'きょうとで おてらを 見たいです。りょかんに とまりたいです。', reading: 'きょうとで おてらを みたいです。りょかんに とまりたいです。', vietnamese: 'Tôi muốn ngắm chùa ở Kyoto và muốn ở trọ tại lữ quán kiểu Nhật.' },
          { japanese: '日本で なにを したいですか。ふじさんに のぼりたいです。', reading: 'にほんで なにを したいですか。ふじさんに のぼりたいです。', vietnamese: 'Ở Nhật bạn muốn làm gì? Tôi muốn leo núi Phú Sĩ.' },
        ],
      },
      {
        pattern: 'また Vたいです / ぜひ 来て ください',
        meaning: 'Tôi muốn làm V lại lần nữa / Nhất định hãy đến nhé',
        explanation:
          'Dùng 「また」 (lần nữa) kết hợp Vたいです để bày tỏ sự yêu thích sau trải nghiệm, và dùng 「ぜひ ～て ください」 để mời bạn bè chân thành.',
        note: '「ぜひ」 (nhất định/rất mong) thường đi kèm với Vたいです (ぜひ 行きたいです) hoặc Vてください (ぜひ 来てください).',
        examples: [
          { japanese: '日本の おすしは おいしかったです。また 食べたいです。', reading: 'にほんの おすしは おいしかったです。また たべたいです。', vietnamese: 'Sushi Nhật rất ngon. Tôi muốn ăn lại lần nữa.' },
          { japanese: 'こんど、ぜひ ベトナムに 来て ください。', reading: 'こんど、ぜひ ベトナムに きて ください。', vietnamese: 'Lần tới nhất định hãy đến Việt Nam nhé.' },
          { japanese: 'いつ 日本に 行きたいですか。はるに 行きたいです。', reading: 'いつ にほんに いきたいですか。はるに いきたいです。', vietnamese: 'Khi nào bạn muốn đi Nhật? Tôi muốn đi vào mùa xuân.' },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Cách chia thể mong muốn Vたい (Bài 18)',
        headers: ['Thể', 'Công thức & Ví dụ (行きます / 食べます)'],
        rows: [
          ['Khẳng định hiện tại', 'V(bỏ ます) + たいです → 行きたいです / 食べたいです'],
          ['Phủ định hiện tại', 'V(bỏ ます) + たくないです → 行きたくないです'],
          ['Khẳng định quá khứ', 'V(bỏ ます) + たかったです → 行きたかったです (đã muốn đi)'],
          ['Trợ từ đi kèm', 'Địa điểm: [Nơi] に 行きたい  |  Tân ngữ: N を (hoặc が) 食べたい'],
        ],
      },
    ],
  },
}
