import type { LessonGrammarMeta } from './grammar'

export const GRAMMAR_10_17: Record<number, LessonGrammarMeta> = {
  10: {
    title: 'Bài 10',
    subtitle: 'Sự tồn tại (あります・います) & vị trí',
    grammar: [
      {
        pattern: 'Địa điểm に N が あります / います',
        meaning: 'Ở địa điểm có N',
        explanation:
          'あります dùng cho vật vô tri, cây cối, sự kiện; います dùng cho người và động vật. Trợ từ に chỉ vị trí tồn tại, が đánh dấu chủ thể tồn tại.',
        examples: [
          {
            japanese: '部屋に机と椅子があります。',
            reading: 'へやに つくえと いすが あります。',
            vietnamese: 'Trong phòng có bàn và ghế.',
          },
          {
            japanese: 'あそこに男の人がいます。',
            reading: 'あそこに おとこのひとが います。',
            vietnamese: 'Ở đằng kia có một người đàn ông.',
          },
        ],
      },
      {
        pattern: 'N は Địa điểm に あります / います',
        meaning: 'N ở tại địa điểm',
        explanation:
          'Khi người nói muốn nhấn mạnh vị trí của một đối tượng N đã biết, đưa N lên làm chủ đề với trợ từ は.',
        examples: [
          {
            japanese: '東京ディズニーランドは千葉県にあります。',
            reading: 'とうきょうディズニーランドは ちばけんに あります。',
            vietnamese: 'Tokyo Disneyland nằm ở tỉnh Chiba.',
          },
          {
            japanese: 'ミラーさんは事務所にいます。',
            reading: 'ミラーさんは じむしょに います。',
            vietnamese: 'Anh Miller đang ở trong văn phòng.',
          },
        ],
      },
      {
        pattern: 'N1 の Vị trí に N2 が あります / います',
        meaning: 'Ở (trên/dưới/trong/cạnh...) của N1 có N2',
        explanation:
          'Các danh từ chỉ vị trí tương đối (上, 下, 前, 後ろ, 右, 左, 中, 外, 隣, 近く, 間) được nối với vật mốc N1 bằng trợ từ の.',
        examples: [
          {
            japanese: '机の上に写真があります。',
            reading: 'つくえの うえに しゃしんが あります。',
            vietnamese: 'Trên bàn có tấm ảnh.',
          },
          {
            japanese: '本屋と花屋の間にスーパーがあります。',
            reading: 'ほんやと はなやの あいだに スーパーが あります。',
            vietnamese: 'Giữa hiệu sách và tiệm hoa có siêu thị.',
          },
        ],
      },
      {
        pattern: 'N1 や N2 など',
        meaning: 'N1, N2 và nhiều thứ khác nữa',
        explanation:
          'Khác với と (liệt kê hết toàn bộ), や dùng để liệt kê 2–3 ví dụ tiêu biểu trong nhiều thứ (thường kèm など phía sau).',
        examples: [
          {
            japanese: '箱の中に手紙や写真などがあります。',
            reading: 'はこの なかに てがみや しゃしんなどが あります。',
            vietnamese: 'Trong hộp có thư, ảnh và nhiều thứ khác nữa.',
          },
          {
            japanese: '冷蔵庫の中に卵や牛乳があります。',
            reading: 'れいぞうこの なかに たまごや ぎゅうにゅうが あります。',
            vietnamese: 'Trong tủ lạnh có trứng, sữa và vài thứ nữa.',
          },
        ],
      },
    ],
  },
  11: {
    title: 'Bài 11',
    subtitle: 'Số lượng, thời lượng & bưu điện',
    grammar: [
      {
        pattern: 'N を Lượng từ Vます',
        meaning: 'Làm hành động V với bao nhiêu N',
        explanation:
          'Lượng từ (つ, 人, 台, 枚, 回...) đứng ngay trước động từ (sau tân ngữ を), KHÔNG cần trợ từ giữa lượng từ và động từ.',
        examples: [
          {
            japanese: 'りんごを4つ買いました。',
            reading: 'りんごを よっつ かいました。',
            vietnamese: 'Tôi đã mua 4 quả táo.',
          },
          {
            japanese: '80円の切手を5枚ください。',
            reading: 'はちじゅうえんの きってを ごまい ください。',
            vietnamese: 'Cho tôi 5 con tem loại 80 yên.',
          },
        ],
      },
      {
        pattern: 'Khoảng thời gian に Số lần Vます',
        meaning: 'Làm gì bao nhiêu lần trong một khoảng thời gian (tần suất)',
        explanation:
          'Dùng trợ từ に sau khoảng thời gian (1か月, 1週間, 1日...) để diễn đạt tần suất lặp lại.',
        examples: [
          {
            japanese: '1か月に2回映画を見ます。',
            reading: 'いっかげつに にかい えいがを みます。',
            vietnamese: 'Một tháng tôi xem phim 2 lần.',
          },
          {
            japanese: '1週間に3回日本語を勉強します。',
            reading: 'いっしゅうかんに さんかい にほんごを べんきょうします。',
            vietnamese: 'Một tuần tôi học tiếng Nhật 3 lần.',
          },
        ],
      },
      {
        pattern: 'Thời lượng + Vます / どのくらい かかりますか',
        meaning: 'Làm V trong bao lâu / Mất bao lâu (hoặc bao nhiêu tiền)?',
        explanation:
          'Các từ chỉ khoảng thời gian (～時間, ～週間, ～か月, ～年) đứng trước động từ mà không dùng に. Động từ かかります diễn tả sự tiêu tốn thời gian hoặc tiền bạc.',
        examples: [
          {
            japanese: '国で2か月日本語を勉強しました。',
            reading: 'くにで にかげつ にほんごを べんきょうしました。',
            vietnamese: 'Tôi đã học tiếng Nhật 2 tháng ở quê nhà.',
          },
          {
            japanese: '大阪から東京まで新幹線でどのくらいかかりますか。2時間半かかります。',
            reading: 'おおさかから とうきょうまで しんかんせんで どのくらい かかりますか。にじかんはん かかります。',
            vietnamese: 'Từ Osaka đến Tokyo bằng Shinkansen mất bao lâu? Mất 2 tiếng rưỡi.',
          },
        ],
      },
      {
        pattern: 'Lượng từ / N + だけ',
        meaning: 'Chỉ có / Chỉ ～ thôi',
        explanation:
          'だけ gắn sau lượng từ hoặc danh từ để giới hạn số lượng hoặc phạm vi.',
        examples: [
          {
            japanese: 'パワー電気に外国人の社員が1人だけいます。',
            reading: 'パワーでんきに がいこくじんの しゃいんが ひとりだけ います。',
            vietnamese: 'Ở công ty Power Electric chỉ có 1 nhân viên người nước ngoài thôi.',
          },
          {
            japanese: '休みは日曜日だけです。',
            reading: 'やすみは にちようびだけです。',
            vietnamese: 'Ngày nghỉ chỉ có Chủ nhật thôi.',
          },
        ],
      },
    ],
  },
  12: {
    title: 'Bài 12',
    subtitle: 'Quá khứ tính từ & so sánh',
    grammar: [
      {
        pattern: 'Aな / N でした ・ じゃありませんでした',
        meaning: 'Đã là ... / Đã không là ... (Quá khứ danh từ & tính từ な)',
        explanation:
          'Thể quá khứ của です là でした; phủ định quá khứ là じゃありませんでした (hoặc ではありませんでした).',
        examples: [
          {
            japanese: '昨日は雨でした。',
            reading: 'きのうは あめでした。',
            vietnamese: 'Hôm qua trời đã mưa.',
          },
          {
            japanese: '昨日の試験は簡単じゃありませんでした。',
            reading: 'きのうの しけんは かんたんじゃありませんでした。',
            vietnamese: 'Kỳ thi hôm qua đã không đơn giản.',
          },
        ],
      },
      {
        pattern: 'Aい → Aかったです / Aくなかったです',
        meaning: 'Đã ... / Đã không ... (Quá khứ tính từ い)',
        explanation:
          'Bỏ い cuối cùng, thêm かったです (quá khứ khẳng định) hoặc くなかったです (quá khứ phủ định).',
        note: 'Ngoại lệ: いい → よかったです (đã tốt) / よくなかったです (đã không tốt).',
        examples: [
          {
            japanese: '昨日は暑かったです。',
            reading: 'きのうは あつかったです。',
            vietnamese: 'Hôm qua trời đã nóng.',
          },
          {
            japanese: 'パーティーはあまり楽しくなかったです。',
            reading: 'パーティーは あまり たのしくなかったです。',
            vietnamese: 'Bữa tiệc đã không vui lắm.',
          },
        ],
      },
      {
        pattern: 'N1 は N2 より Aです',
        meaning: 'N1 thì A hơn N2 (So sánh hơn)',
        explanation:
          'So sánh tính chất A giữa hai đối tượng N1 và N2, trong đó N1 có mức độ cao hơn N2.',
        examples: [
          {
            japanese: 'この車はあの車より大きいです。',
            reading: 'このくるまは あのくるまより おおきいです。',
            vietnamese: 'Chiếc xe này to hơn chiếc xe kia.',
          },
          {
            japanese: '北海道は九州より涼しいです。',
            reading: 'ほっかいどうは きゅうしゅうより すずしいです。',
            vietnamese: 'Hokkaido mát mẻ hơn Kyushu.',
          },
        ],
      },
      {
        pattern: 'N1 と N2 と どちらが Aですか。… N1 のほうが Aです。',
        meaning: 'Giữa N1 và N2 cái nào A hơn? ... N1 A hơn.',
        explanation:
          'Câu hỏi so sánh hai đối tượng. Luôn dùng どちら (không dùng どれ) kể cả cho người, vật hay địa điểm. Trả lời bằng N のほうが Aです.',
        examples: [
          {
            japanese: 'サッカーと野球とどちらが面白いですか。サッカーのほうが面白いです。',
            reading: 'サッカーと やきゅうと どちらが おもしろいですか。サッカーのほうが おもしろいです。',
            vietnamese: 'Bóng đá và bóng chày môn nào thú vị hơn? Bóng đá thú vị hơn.',
          },
          {
            japanese: '春と秋とどちらが好きですか。どちらも好きです。',
            reading: 'はると あきと どちらが すきですか。どちらも すきです。',
            vietnamese: 'Xuân và thu bạn thích mùa nào hơn? Mùa nào tôi cũng thích.',
          },
        ],
      },
      {
        pattern: 'N1 [の中で] N2 が いちばん Aです',
        meaning: 'Trong số N1, N2 là A nhất (So sánh nhất)',
        explanation:
          'So sánh nhất từ 3 đối tượng trở lên trong phạm vi N1. Nghi vấn từ tùy loại: いつ (thời gian), どこ (nơi chốn), だれ (người), なに (vật).',
        examples: [
          {
            japanese: 'スポーツの中でサッカーがいちばん面白いです。',
            reading: 'スポーツの なかで サッカーが いちばん おもしろいです。',
            vietnamese: 'Trong các môn thể thao thì bóng đá thú vị nhất.',
          },
          {
            japanese: '1年でいつがいちばん寒いですか。2月がいちばん寒いです。',
            reading: 'いちねんで いつが いちばん さむいですか。にがつが いちばん さむいです。',
            vietnamese: 'Trong 1 năm khi nào lạnh nhất? Tháng 2 lạnh nhất.',
          },
        ],
      },
    ],
  },
  13: {
    title: 'Bài 13',
    subtitle: 'Mong muốn (ほしい・Vたい) & mục đích',
    grammar: [
      {
        pattern: 'N が ほしいです',
        meaning: 'Tôi muốn có N',
        explanation:
          'ほしい là tính từ đuôi い diễn tả mong muốn sở hữu đồ vật, con người hoặc thời gian của bản thân (hoặc hỏi trực tiếp người nghe). Đối tượng đi kèm dùng trợ từ が.',
        examples: [
          {
            japanese: '私は友達がほしいです。',
            reading: 'わたしは ともだちが ほしいです。',
            vietnamese: 'Tôi muốn có bạn bè.',
          },
          {
            japanese: '今、何が一番ほしいですか。新しいパソコンがほしいです。',
            reading: 'いま、なにが いちばん ほしいですか。あたらしい パソコンが ほしいです。',
            vietnamese: 'Bây giờ bạn muốn có gì nhất? Tôi muốn có một chiếc máy tính mới.',
          },
        ],
      },
      {
        pattern: 'N を (が) Vます(bỏ ます) + たいです',
        meaning: 'Tôi muốn làm V',
        explanation:
          'Bỏ ます của động từ rồi thêm たいです để diễn tả nguyện vọng làm hành động. Vたい chia giống hệt tính từ đuôi い (phủ định: Vたくないです, quá khứ: Vたかったです). Tân ngữ có thể dùng を hoặc が.',
        examples: [
          {
            japanese: '私は沖縄へ行きたいです。',
            reading: 'わたしは おきなわへ いきたいです。',
            vietnamese: 'Tôi muốn đi Okinawa.',
          },
          {
            japanese: '喉が乾きましたから、冷たい水が飲みたいです。',
            reading: 'のどが かわきましたから、つめたい みずが のみたいです。',
            vietnamese: 'Vì khát nước nên tôi muốn uống nước lạnh.',
          },
        ],
      },
      {
        pattern: 'Địa điểm へ Vます(bỏ ます) / N に 行きます・来ます・帰ります',
        meaning: 'Đi / đến / về địa điểm để làm gì (Mục đích di chuyển)',
        explanation:
          'Trợ từ に đứng sau động từ bỏ ます (hoặc danh từ hành động như 買い物, 食事, 勉強) để nêu mục đích của việc di chuyển.',
        examples: [
          {
            japanese: '神戸へインド料理を食べに行きます。',
            reading: 'こうべへ インドりょうりを たべに いきます。',
            vietnamese: 'Tôi đi Kobe để ăn món Ấn Độ.',
          },
          {
            japanese: '日本へ美術の勉強に来ました。',
            reading: 'にほんへ びじゅつの べんきょうに きました。',
            vietnamese: 'Tôi đã đến Nhật để học mỹ thuật.',
          },
        ],
      },
      {
        pattern: 'どこか / なにか',
        meaning: 'Đâu đó / Cái gì đó',
        explanation:
          'Thêm か sau nghi vấn từ tạo đại từ bất định. Trợ từ へ và を thường được lược bỏ sau どこか và なにか.',
        examples: [
          {
            japanese: '冬休みはどこか行きましたか。はい、行きました。',
            reading: 'ふゆやすみは どこか いきましたか。はい、いきました。',
            vietnamese: 'Kỳ nghỉ đông bạn có đi đâu đó không? Vâng, có đi.',
          },
          {
            japanese: 'お腹が空きましたね。何か食べましょう。',
            reading: 'おなかが すきましたね。なにか たべましょう。',
            vietnamese: 'Đói bụng rồi nhỉ. Chúng ta ăn gì đó nào.',
          },
        ],
      },
    ],
  },
  14: {
    title: 'Bài 14',
    subtitle: 'Thể て (Vてください・Vています・Vましょうか)',
    grammar: [
      {
        pattern: 'Vてください',
        meaning: 'Xin hãy làm V (nhờ vả, chỉ dẫn, khuyên nhủ)',
        explanation:
          'Chia động từ sang thể て rồi thêm ください. Dùng khi yêu cầu lịch sự, chỉ đường hoặc mời khách làm gì đó.',
        examples: [
          {
            japanese: 'ここに名前と住所を書いてください。',
            reading: 'ここに なまえと じゅうしょを かいてください。',
            vietnamese: 'Xin hãy viết tên và địa chỉ vào đây.',
          },
          {
            japanese: 'すみませんが、もう少しゆっくり話してください。',
            reading: 'すみませんが、もうすこし ゆっくり はなしてください。',
            vietnamese: 'Xin lỗi, làm ơn nói chậm thêm một chút nữa.',
          },
        ],
      },
      {
        pattern: 'Vています (Hành động đang diễn ra)',
        meaning: 'Đang làm V',
        explanation:
          'Diễn tả hành động đang diễn ra ngay tại thời điểm nói (tương đương thì Hiện tại tiếp diễn).',
        examples: [
          {
            japanese: 'ミラーさんは今、電話をかけています。',
            reading: 'ミラーさんは いま、でんわを かけています。',
            vietnamese: 'Anh Miller bây giờ đang gọi điện thoại.',
          },
          {
            japanese: '今、雨が降っていますか。いいえ、降っていません。',
            reading: 'いま、あめが ふっていますか。いいえ、ふっていません。',
            vietnamese: 'Bây giờ trời có đang mưa không? Không, không mưa.',
          },
        ],
      },
      {
        pattern: 'Vましょうか',
        meaning: 'Để tôi làm V giúp bạn nhé?',
        explanation:
          'Người nói chủ động đề nghị giúp đỡ người nghe. Nếu đồng ý trả lời: はい、お願いします / すみません、お願いします.',
        examples: [
          {
            japanese: '荷物を持ちましょうか。すみません、お願いします。',
            reading: 'にもつを もちましょうか。すみません、おねがいします。',
            vietnamese: 'Để tôi xách hành lý giúp nhé? Xin lỗi, nhờ anh nhé.',
          },
          {
            japanese: '暑いですね。窓を開けましょうか。ええ、お願いします。',
            reading: 'あついですね。まどを あけましょうか。ええ、おねがいします。',
            vietnamese: 'Nóng nhỉ. Để tôi mở cửa sổ nhé? Vâng, nhờ anh.',
          },
        ],
      },
      {
        pattern: 'N が V (Mô tả hiện tượng tự nhiên)',
        meaning: 'N (mưa, tuyết...) rơi / xảy ra',
        explanation:
          'Khi mô tả trực tiếp một hiện tượng tự nhiên hoặc sự việc đang xảy ra trước mắt, chủ ngữ đi với trợ từ が.',
        examples: [
          {
            japanese: 'あ、雨が降っていますよ。',
            reading: 'あ、あめが ふっていますよ。',
            vietnamese: 'À, trời đang mưa đấy.',
          },
          {
            japanese: '電車が来ました。',
            reading: 'でんしゃが きました。',
            vietnamese: 'Tàu điện đến rồi.',
          },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Bảng chia động từ sang Thể て (Bám sát Minna no Nihongo)',
        headers: ['Nhóm động từ', 'Quy tắc chia thể て'],
        rows: [
          ['Nhóm 1 (い、ち、り)', 'い、ち、り → って (かいます→かって / まちます→まって / とります→とって)'],
          ['Nhóm 1 (み、び、に)', 'み、び、に → んで (のみます→のんで / よびます→よんで / しにます→しんで)'],
          ['Nhóm 1 (し)', 'し → して (はなします → はなして)'],
          ['Nhóm 1 (き / ぎ)', 'き → いて / ぎ → いで ※ Ngoại lệ: いきます → いって'],
          ['Nhóm 2', 'Bỏ ます + て (たべます → たべて / みます → みて / おきます → おきて)'],
          ['Nhóm 3', 'します → して / きます → きて'],
        ],
      },
    ],
  },
  15: {
    title: 'Bài 15',
    subtitle: 'Xin phép, cấm đoán & trạng thái',
    grammar: [
      {
        pattern: 'Vてもいいですか / Vてもいいです',
        meaning: 'Tôi làm V có được không? / Được phép làm V',
        explanation:
          'Dùng để xin phép người khác hoặc cho phép ai đó làm việc gì. Trả lời đồng ý: ええ、いいですよ / どうぞ.',
        examples: [
          {
            japanese: 'ここで写真を撮ってもいいですか。ええ、いいですよ。',
            reading: 'ここで しゃしんを とっても いいですか。ええ、いいですよ。',
            vietnamese: 'Tôi chụp ảnh ở đây có được không? Vâng, được chứ.',
          },
          {
            japanese: 'このカタログをもらってもいいですか。ええ、どうぞ。',
            reading: 'このカタログを もらっても いいですか。ええ、どうぞ。',
            vietnamese: 'Tôi lấy cuốn catalogue này có được không? Vâng, xin mời.',
          },
        ],
      },
      {
        pattern: 'Vてはいけません',
        meaning: 'Không được phép làm V (Cấm đoán)',
        explanation:
          'Diễn tả quy định, luật lệ hoặc sự nghiêm cấm. Khi từ chối nhẹ nhàng lời xin phép của cấp trên/khách, tránh dùng câu này mà dùng すみません、ちょっと…',
        examples: [
          {
            japanese: 'ここで煙草を吸ってはいけません。',
            reading: 'ここで たばこを すっては いけません。',
            vietnamese: 'Không được hút thuốc ở đây.',
          },
          {
            japanese: '美術館の中で写真を撮ってはいけません。',
            reading: 'びじゅつかんの なかで しゃしんを とっては いけません。',
            vietnamese: 'Không được chụp ảnh trong bảo tàng mỹ thuật.',
          },
        ],
      },
      {
        pattern: 'Vています (Trạng thái / Nghề nghiệp / Thói quen)',
        meaning: 'Đang ở trạng thái... / Làm nghề... / Sản xuất...',
        explanation:
          'Ngoài hành động đang diễn ra (Bài 14), Vています còn diễn tả: (1) Trạng thái kéo dài sau 1 hành động (結婚しています, 知っています, 住んでいます, 持っています); (2) Nghề nghiệp/thói quen lặp đi lặp lại.',
        note: 'Phủ định của 知っています (biết) là 知りません (KHÔNG nói 知っていません).',
        examples: [
          {
            japanese: '私は結婚しています。大阪に住んでいます。',
            reading: 'わたしは けっこんしています。おおさかに すんでいます。',
            vietnamese: 'Tôi đã kết hôn. Tôi đang sống ở Osaka.',
          },
          {
            japanese: 'IMCはコンピューターのソフトを作っています。',
            reading: 'IMCは コンピューターの ソフトを つくっています。',
            vietnamese: 'Công ty IMC sản xuất phần mềm máy tính.',
          },
        ],
      },
    ],
  },
  16: {
    title: 'Bài 16',
    subtitle: 'Nối câu với thể て & mô tả đặc điểm',
    grammar: [
      {
        pattern: 'V1て、V2て、V3ます',
        meaning: 'Làm V1, làm V2 rồi làm V3',
        explanation:
          'Nối các hành động xảy ra nối tiếp theo trình tự thời gian. Thì của cả câu (hiện tại hay quá khứ) được quyết định bởi động từ cuối cùng.',
        examples: [
          {
            japanese: '朝ジョギングをして、シャワーを浴びて、会社へ行きます。',
            reading: 'あさ ジョギングをして、シャワーを あびて、かいしゃへ いきます。',
            vietnamese: 'Buổi sáng tôi chạy bộ, tắm vòi sen rồi đi làm.',
          },
          {
            japanese: '昨日図書館へ行って、本を借りて、うちへ帰りました。',
            reading: 'きのう としょかんへ いって、ほんを かりて、うちへ かえりました。',
            vietnamese: 'Hôm qua tôi đến thư viện, mượn sách rồi về nhà.',
          },
        ],
      },
      {
        pattern: 'V1てから、V2',
        meaning: 'Sau khi làm xong V1 thì làm V2',
        explanation:
          'Nhấn mạnh hành động V1 phải hoàn thành xong rồi mới thực hiện hành động V2.',
        examples: [
          {
            japanese: '仕事が終わってから、飲みに行きます。',
            reading: 'しごとが おわってから、のみに いきます。',
            vietnamese: 'Sau khi công việc kết thúc tôi sẽ đi uống.',
          },
          {
            japanese: '国へ帰ってから、父の会社で働きます。',
            reading: 'くにへ かえってから、ちちの かいしゃで はたらきます。',
            vietnamese: 'Sau khi về nước tôi sẽ làm việc ở công ty của bố.',
          },
        ],
      },
      {
        pattern: 'Aい → Aくて / Aな・N → で (Nối tính từ & danh từ)',
        meaning: 'Vừa ... vừa ... / Là ... và ...',
        explanation:
          'Dùng để nối nhiều tính từ hoặc danh từ cùng chiều (cùng khen hoặc cùng chê). Tính từ い bỏ い + くて (いい → よくて); tính từ な và danh từ + で.',
        examples: [
          {
            japanese: 'おおさかは食べ物が美味しくて、賑やかな町です。',
            reading: 'おおさかは たべものが おいしくて、にぎやかな まちです。',
            vietnamese: 'Osaka là thành phố đồ ăn ngon và náo nhiệt.',
          },
          {
            japanese: 'カリナさんは綺麗で、親切です。',
            reading: 'カリナさんは きれいで、しんせつです。',
            vietnamese: 'Chị Karina vừa xinh đẹp vừa tốt bụng.',
          },
        ],
      },
      {
        pattern: 'N1 は N2 が Aです',
        meaning: 'N1 có đặc điểm N2 thì A',
        explanation:
          'N1 là chủ thể lớn (người, thành phố, động vật), N2 là bộ phận hoặc đặc điểm nổi bật của N1.',
        examples: [
          {
            japanese: 'マリアさんは髪が長いです。',
            reading: 'マリアさんは かみが ながいです。',
            vietnamese: 'Chị Maria có mái tóc dài.',
          },
          {
            japanese: '東京は人が多くて、交通が便利です。',
            reading: 'とうきょうは ひとが おおくて、こうつうが べんりです。',
            vietnamese: 'Tokyo đông người và giao thông tiện lợi.',
          },
        ],
      },
    ],
  },
  17: {
    title: 'Bài 17',
    subtitle: 'Thể ない (xin đừng, phải làm, không cần)',
    grammar: [
      {
        pattern: 'Vないでください',
        meaning: 'Xin đừng làm V',
        explanation:
          'Chia động từ sang thể ない rồi thêm でください để yêu cầu hoặc khuyên người nghe không làm gì đó.',
        examples: [
          {
            japanese: 'ここで写真を撮らないでください。',
            reading: 'ここで しゃしんを とらないでください。',
            vietnamese: 'Xin đừng chụp ảnh ở đây.',
          },
          {
            japanese: '大丈夫ですから、心配しないでください。',
            reading: 'だいじょうぶですから、しんぱいしないでください。',
            vietnamese: 'Không sao đâu nên xin đừng lo lắng.',
          },
        ],
      },
      {
        pattern: 'Vなければなりません',
        meaning: 'Phải làm V (nghĩa vụ, bắt buộc)',
        explanation:
          'Bỏ い của thể ない, thêm ければなりません để diễn tả việc bắt buộc phải làm bất kể ý muốn cá nhân.',
        examples: [
          {
            japanese: 'パスポートを見せなければなりません。',
            reading: 'パスポートを みせなければなりません。',
            vietnamese: 'Phải xuất trình hộ chiếu.',
          },
          {
            japanese: '毎日薬を飲まなければなりません。',
            reading: 'まいにち くすりを のまなければなりません。',
            vietnamese: 'Hàng ngày phải uống thuốc.',
          },
        ],
      },
      {
        pattern: 'Vなくてもいいです',
        meaning: 'Không cần phải làm V cũng được',
        explanation:
          'Bỏ い của thể ない, thêm くてもいいです để diễn tả sự không cần thiết phải làm hành động nào đó.',
        examples: [
          {
            japanese: '明日は来なくてもいいです。',
            reading: 'あしたは こなくても いいです。',
            vietnamese: 'Ngày mai không cần đến cũng được.',
          },
          {
            japanese: '靴を脱がなくてもいいですか。はい、脱がなくてもいいです。',
            reading: 'くつを ぬがなくても いいですか。はい、ぬがなくても いいです。',
            vietnamese: 'Không cần cởi giày có được không? Vâng, không cần cởi đâu.',
          },
        ],
      },
      {
        pattern: 'N (thời gian) までに V',
        meaning: 'Làm V trước thời hạn cuối N',
        explanation:
          'までに chỉ thời hạn chót (deadline) mà một hành động phải hoàn thành. Khác với まで (kéo dài liên tục đến lúc đó).',
        examples: [
          {
            japanese: '会議は5時までに終わります。',
            reading: 'かいぎは ごじまでに おわります。',
            vietnamese: 'Cuộc họp sẽ kết thúc trước 5 giờ.',
          },
          {
            japanese: '土曜日までに本を返さなければなりません。',
            reading: 'どようびまでに ほんを かえさなければなりません。',
            vietnamese: 'Phải trả sách trước thứ Bảy.',
          },
        ],
      },
      {
        pattern: 'N は (đưa tân ngữ lên làm chủ đề)',
        meaning: 'Còn về N thì...',
        explanation:
          'Thay trợ từ を bằng は để đưa tân ngữ lên đầu câu nhằm nhấn mạnh hoặc tạo sự đối chiếu.',
        examples: [
          {
            japanese: 'ここに荷物を置かないでください → 荷物はここに置かないでください。',
            reading: 'にもつは ここに おかないでください。',
            vietnamese: 'Hành lý thì xin đừng đặt ở đây.',
          },
          {
            japanese: '会社の食堂で昼ご飯を食べます → 昼ご飯は会社の食堂で食べます。',
            reading: 'ひるごはんは かいしゃの しょくどうで たべます。',
            vietnamese: 'Cơm trưa thì tôi ăn ở nhà ăn công ty.',
          },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Bảng chia động từ sang Thể ない',
        headers: ['Nhóm động từ', 'Quy tắc chia thể ない'],
        rows: [
          ['Nhóm 1', 'Cột い → Cột あ + ない (き→か、し→さ、ち→た、に→な、ひ→は、み→ま、り→ら)'],
          ['Nhóm 1 (đuôi い)', 'い → わ + ない (かいます → かわない / すいます → すわない)'],
          ['Nhóm 2', 'Bỏ ます + ない (たべます → たべない / みます → みない)'],
          ['Nhóm 3', 'します → しない / きます → こない'],
        ],
      },
    ],
  },
}
