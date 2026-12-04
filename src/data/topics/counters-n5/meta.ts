import type { GrammarExtraTable, GrammarPoint, KaiwaDialogue } from '../../../types/vocab'

export interface CounterLessonMeta {
  title: string
  subtitle: string
  grammar: GrammarPoint[]
  grammarExtras?: GrammarExtraTable[]
  kaiwa: KaiwaDialogue
}

export const COUNTERS_META: Record<number, CounterLessonMeta> = {
  1: {
    title: 'Bài 1',
    subtitle: 'Số đếm cơ bản, số lớn & số thứ tự',
    grammar: [
      {
        pattern: 'Số đếm 0 → 100 (いち 〜 ひゃく)',
        meaning: 'Cách ghép số hàng chục và hàng đơn vị',
        explanation:
          'Từ 11–99 ghép theo công thức: [Chục] + じゅう + [Đơn vị]. Ví dụ: 25 = にじゅうご. Lưu ý 4 đọc là よん (hoặc し), 7 đọc là なな (hoặc しち), 9 đọc là きゅう (hoặc く).',
        note: 'Khi đọc số điện thoại, số phòng hoặc đếm thông thường nên ưu tiên よん, なな, きゅう để tránh nhầm lẫn.',
        examples: [
          { japanese: '教室に学生が25人います。', reading: 'きょうしつに がくせいが にじゅうごにん います。', vietnamese: 'Trong phòng học có 25 học sinh.' },
          { japanese: '私の部屋は308号室です。', reading: 'わたしの へやは さんまるはちごうしつです。', vietnamese: 'Phòng của tôi là phòng 308.' },
        ],
      },
      {
        pattern: 'Hàng trăm (百), Hàng nghìn (千), Hàng vạn (万)',
        meaning: 'Quy tắc biến âm bắt buộc của 百 và 千',
        explanation:
          'Tiếng Nhật tách số lớn theo đơn vị 4 chữ số (1万 = 10.000). Cần thuộc lòng các biến âm: 300 (さんびゃく), 600 (ろっぴゃく), 800 (はっぴゃく), 3.000 (さんぜん), 8.000 (はっせん).',
        examples: [
          { japanese: 'このりんごは300円です。', reading: 'このりんごは さんびゃくえんです。', vietnamese: 'Quả táo này giá 300 yên.' },
          { japanese: 'この靴は8,600円です。', reading: 'このくつは はっせんろっぴゃくえんです。', vietnamese: 'Đôi giày này giá 8.600 yên.' },
        ],
      },
      {
        pattern: 'Số thứ tự: ～番 / ～番目 / ～目',
        meaning: 'Số ～ / Thứ ～ (thứ tự)',
        explanation:
          '～番 chỉ số hiệu (1番 = số 1, 5番線 = sân ga số 5). Thêm 目 thành ～番目 (hoặc 1つ目, 2つ目) để chỉ thứ tự: thứ nhất, thứ hai...',
        examples: [
          { japanese: '二つ目の角を右へ曲がってください。', reading: 'ふたつめの かどを みぎへ まがってください。', vietnamese: 'Hãy rẽ phải ở góc phố thứ hai.' },
          { japanese: '左から三番目の人が山田さんです。', reading: 'ひだりから さんばんめの ひとが やまださんです。', vietnamese: 'Người thứ ba từ bên trái sang là anh Yamada.' },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Bảng biến âm hàng Trăm (百) và hàng Nghìn (千)',
        headers: ['Số', 'Cách đọc chuẩn (chú ý biến âm)'],
        rows: [
          ['100 / 200 / 300', 'ひゃく / にひゃく / さんびゃく ★'],
          ['400 / 500 / 600', 'よんひゃく / ごひゃく / ろっぴゃく ★'],
          ['700 / 800 / 900', 'ななひゃく / はっぴゃく ★ / きゅうひゃく'],
          ['1.000 / 3.000 / 8.000', 'せん / さんぜん ★ / はっせん ★'],
          ['10.000 / 100.000 / 100.000.000', 'いちまん / じゅうまん / いちおく'],
        ],
      },
    ],
    kaiwa: {
      title: '電話番号と順番',
      titleVi: 'Hỏi số điện thoại và số thứ tự',
      context: 'Hỏi số điện thoại và xác nhận thứ tự xếp hàng tại quầy.',
      lines: [
        { speaker: '受付', japanese: 'すみません、電話番号は何番ですか。', reading: 'すみません、でんわばんごうは なんばんですか。', vietnamese: 'Xin lỗi, số điện thoại của anh là số mấy ạ?' },
        { speaker: 'ミン', japanese: '090の3860の1247です。', reading: 'ぜろきゅうぜろの さんはちろくぜろの いちにいよんななです。', vietnamese: 'Là 090-3860-1247 ạ.' },
        { speaker: '受付', japanese: 'ありがとうございます。ミンさんは三番目です。少々お待ちください。', reading: 'ありがとうございます。ミンさんは さんばんめです。しょうしょう おまちください。', vietnamese: 'Cảm ơn anh. Anh Minh là người thứ ba ạ. Xin vui lòng đợi một chút.' },
        { speaker: 'ミン', japanese: 'はい、分かりました。', reading: 'はい、わかりました。', vietnamese: 'Vâng, tôi hiểu rồi.' },
      ],
    },
  },
  2: {
    title: 'Bài 2',
    subtitle: 'Đếm vật tổng quát (～つ) & Vật nhỏ tròn (～こ)',
    grammar: [
      {
        pattern: 'ひとつ 〜 とお / いくつ (Đếm vật 1–10)',
        meaning: 'Cách đếm đồ vật tổng quát bằng âm thuần Nhật (Wago)',
        explanation:
          'Dùng để đếm hầu hết các đồ vật thông thường (táo, ghế, hộp, bánh, túi...) từ 1 đến 10. Từ 11 trở đi chuyển sang dùng số đếm bình thường (じゅういち, じゅうに...). Từ để hỏi là いくつ.',
        note: 'Đặc biệt chú ý: 4 = よっつ, 8 = やっつ (có âm ngắt っ), 10 = とお (không có つ).',
        examples: [
          { japanese: 'みかんを四つください。', reading: 'みかんを よっつ ください。', vietnamese: 'Cho tôi 4 quả quýt.' },
          { japanese: '部屋に椅子がいくつありますか。六つあります。', reading: 'へやに いすが いくつ ありますか。むっつ あります。', vietnamese: 'Trong phòng có mấy cái ghế? Có 6 cái.' },
        ],
      },
      {
        pattern: '～こ (個) / なんこ',
        meaning: 'Đếm vật nhỏ, hình khối, tròn (táo, trứng, kẹo, cục tẩy...)',
        explanation:
          'Gắn こ vào sau số đếm. Biến âm âm ngắt っ xảy ra ở 1, 6, 8, 10: いっこ, ろっこ, はっこ, じゅっこ.',
        examples: [
          { japanese: 'スーパーで卵を十個買いました。', reading: 'スーパーで たまごを じゅっこ かいました。', vietnamese: 'Tôi đã mua 10 quả trứng ở siêu thị.' },
          { japanese: 'りんごを三個とケーキを一個ください。', reading: 'りんごを さんこと ケーキを いっこ ください。', vietnamese: 'Cho tôi 3 quả táo và 1 cái bánh bông lan.' },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'So sánh đếm ～つ và ～こ (1 → 10)',
        headers: ['Số lượng', '～つ (Tổng quát)  |  ～こ (Vật nhỏ)'],
        rows: [
          ['1 / 2 / 3', 'ひとつ・ふたつ・みっつ  |  いっこ ★・にこ・さんこ'],
          ['4 / 5 / 6', 'よっつ・いつつ・むっつ  |  よんこ・ごこ・ろっこ ★'],
          ['7 / 8 / 9', 'ななつ・やっつ・ここのつ  |  ななこ・はっこ ★・きゅうこ'],
          ['10 / Hỏi', 'とお・いくつ  |  じゅっこ ★・なんこ'],
        ],
      },
    ],
    kaiwa: {
      title: '果物屋で',
      titleVi: 'Mua trái cây ở cửa hàng',
      context: 'Mua táo và quýt, thực hành đếm bằng ～つ và ～こ.',
      lines: [
        { speaker: '客', japanese: 'すみません、このりんごを三つください。', reading: 'すみません、このりんごを みっつ ください。', vietnamese: 'Xin lỗi, cho tôi 3 quả táo này.' },
        { speaker: '店員', japanese: 'はい、三つですね。みかんはいかがですか。', reading: 'はい、みっつですね。みかんは いかがですか。', vietnamese: 'Vâng, 3 quả phải không ạ. Quýt thì sao ạ?' },
        { speaker: '客', japanese: 'じゃ、みかんを五個ください。全部でいくらですか。', reading: 'じゃ、みかんを ごこ ください。ぜんぶで いくらですか。', vietnamese: 'Vậy cho tôi 5 quả quýt. Tổng cộng bao nhiêu tiền?' },
        { speaker: '店員', japanese: '全部で850円です。', reading: 'ぜんぶで はっぴゃくごじゅうえんです。', vietnamese: 'Tổng cộng 850 yên ạ.' },
      ],
    },
  },
  3: {
    title: 'Bài 3',
    subtitle: 'Đếm người (～人) & Đếm tuổi (～歳)',
    grammar: [
      {
        pattern: '～人 (にん) / なんにん',
        meaning: 'Đếm số lượng người',
        explanation:
          '1 người (ひとり) và 2 người (ふたり) đọc hoàn toàn đặc biệt! Từ 3 người trở lên đọc là số + にん. Lưu ý 4 người đọc là よにん (KHÔNG đọc よんにん).',
        examples: [
          { japanese: '家族は何人ですか。四人です。', reading: 'かぞくは なんにんですか。よにんです。', vietnamese: 'Gia đình bạn có mấy người? Có 4 người.' },
          { japanese: '友達と二人で映画を見ました。', reading: 'ともだちと ふたりで えいがを みました。', vietnamese: 'Tôi đã đi xem phim 2 người với bạn.' },
        ],
      },
      {
        pattern: '～歳 (さい) / なんさい・おいくつ',
        meaning: 'Nói tuổi tác',
        explanation:
          'Biến âm ở 1, 8, 10: いっさい, はっさい, じゅっさい. Đặc biệt 20 tuổi đọc là はたち (二十歳) — rất hay xuất hiện trong đề thi JLPT N5!',
        note: 'Hỏi tuổi lịch sự với người lớn tuổi hơn dùng おいくつですか thay vì なんさいですか.',
        examples: [
          { japanese: '私は二十歳です。妹は八歳です。', reading: 'わたしは はたちです。いもうとは はっさいです。', vietnamese: 'Tôi 20 tuổi. Em gái tôi 8 tuổi.' },
          { japanese: 'お子さんはおいくつですか。一歳です。', reading: 'おこさんは おいくつですか。いっさいです。', vietnamese: 'Con của anh/chị mấy tuổi rồi? 1 tuổi ạ.' },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Những trường hợp ĐẶC BIỆT bắt buộc nhớ (～人 & ～歳)',
        headers: ['Mục', 'Cách đọc chuẩn'],
        rows: [
          ['1 người / 2 người / 4 người', 'ひとり ★ / ふたり ★ / よにん ★'],
          ['7 người / 9 người / Mấy người', 'しちにん (ななにん) / きゅうにん / なんにん'],
          ['1 tuổi / 8 tuổi / 10 tuổi', 'いっさい ★ / はっさい ★ / じゅっさい ★'],
          ['20 tuổi / Hỏi tuổi lịch sự', 'はたち ★ / おいくつですか'],
        ],
      },
    ],
    kaiwa: {
      title: 'レストランの予約',
      titleVi: 'Đặt bàn nhà hàng & hỏi số người',
      context: 'Khách vào nhà hàng báo số lượng người lớn và trẻ em.',
      lines: [
        { speaker: '店員', japanese: 'いらっしゃいませ。何名様ですか。', reading: 'いらっしゃいませ。なんめいさまですか。', vietnamese: 'Xin chào quý khách. Quý khách đi mấy người ạ?' },
        { speaker: '客', japanese: '大人二人と子供一人です。', reading: 'おとな ふたりと こども ひとりです。', vietnamese: '2 người lớn và 1 trẻ em ạ.' },
        { speaker: '店員', japanese: 'お子様はおいくつですか。', reading: 'おこさまは おいくつですか。', vietnamese: 'Bé mấy tuổi rồi ạ?' },
        { speaker: '客', japanese: '五歳です。', reading: 'ごさいです。', vietnamese: '5 tuổi ạ.' },
        { speaker: '店員', japanese: 'かしこまりました。こちらのテーブルへどうぞ。', reading: 'かしこまりました。こちらの テーブルへ どうぞ。', vietnamese: 'Vâng ạ. Mời gia đình sang bàn này ạ.' },
      ],
    },
  },
  4: {
    title: 'Bài 4',
    subtitle: 'Đếm vật dài (本), mỏng (枚), sách (冊), máy (台), thú (匹)',
    grammar: [
      {
        pattern: '～本 (ほん・ぽん・ぼん) — Đếm vật thon dài',
        meaning: 'Dùng cho bút, ô, chai nước, chuối, cây, phim...',
        explanation:
          'Biến âm quan trọng bậc nhất N5: 1 (いっぽん), 3 (さんぼん), 6 (ろっぽん), 8 (はっぽん), 10 (じゅっぽん), Hỏi: なんぼん.',
        examples: [
          { japanese: '鉛筆を三本と傘を一本買いました。', reading: 'えんぴつを さんぼんと かさを いっぽん かいました。', vietnamese: 'Tôi đã mua 3 cây bút chì và 1 cái ô.' },
          { japanese: '水を二本ください。', reading: 'みずを にほん ください。', vietnamese: 'Cho tôi 2 chai nước.' },
        ],
      },
      {
        pattern: '～枚 (まい) & ～台 (だい) — Không biến âm!',
        meaning: '～枚: vật mỏng phẳng (giấy, tem, áo, đĩa); ～台: máy móc, xe cộ',
        explanation:
          'Rất dễ học vì KHÔNG có biến âm ở bất kỳ số nào! Chỉ cần nhớ 4 là よんまい / よんだい, 7 là ななまい / ななだい.',
        examples: [
          { japanese: '80円の切手を五枚ください。', reading: 'はちじゅうえんの きってを ごまい ください。', vietnamese: 'Cho tôi 5 con tem loại 80 yên.' },
          { japanese: 'うちにパソコンが二台と自転車が一台あります。', reading: 'うちに パソコンが にだいと じてんしゃが いちだい あります。', vietnamese: 'Nhà tôi có 2 máy tính và 1 xe đạp.' },
        ],
      },
      {
        pattern: '～冊 (さつ) & ～匹 (ひき・ぴき・びき)',
        meaning: '～冊: sách, vở, từ điển; ～匹: động vật nhỏ (chó, mèo, cá...)',
        explanation:
          '～冊 biến âm ở 1 (いっさつ), 8 (はっさつ), 10 (じゅっさつ). ～匹 biến âm giống hệt ～本: 1 (いっぴき), 3 (さんびき), 6 (ろっぴき), 8 (はっぴき), 10 (じゅっぴき), なんびき.',
        examples: [
          { japanese: '図書館で本を三冊借りました。', reading: 'としょかんで ほんを さんさつ かりました。', vietnamese: 'Tôi đã mượn 3 quyển sách ở thư viện.' },
          { japanese: '公園に猫が三匹います。', reading: 'こうえんに ねこが さんびき います。', vietnamese: 'Ở công viên có 3 con mèo.' },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Mẹo nhớ quy tắc biến âm chữ H (本・匹・杯・分)',
        headers: ['Nhóm số', 'Biến âm chuẩn'],
        rows: [
          ['1, 6, 8, 10', 'Biến thành っ + P (いっぽん, ろっぽん, はっぽん, じゅっぽん)'],
          ['3 & 何 (なん)', 'Biến thành B (さんぼん, なんぼん / さんびき, なんびき)'],
          ['2, 4, 5, 7, 9', 'Giữ nguyên H (にほん, よんほん, ごほん, ななほん, きゅうほん)'],
        ],
      },
    ],
    kaiwa: {
      title: '文房具屋で',
      titleVi: 'Mua đồ dùng học tập',
      context: 'Mua bút, vở và giấy ở cửa hàng văn phòng phẩm.',
      lines: [
        { speaker: '客', japanese: 'すみません、このノートを二冊とペンを三本ください。', reading: 'すみません、このノートを にさつと ペンを さんぼん ください。', vietnamese: 'Xin lỗi, cho tôi 2 quyển vở này và 3 cây bút.' },
        { speaker: '店員', japanese: 'はい、ノートが二冊とペンが三本ですね。', reading: 'はい、ノートが にさつと ペンが さんぼんですね。', vietnamese: 'Vâng, 2 quyển vở và 3 cây bút phải không ạ.' },
        { speaker: '客', japanese: 'あと、はがきを五枚お願いします。', reading: 'あと、はがきを ごまい おねがいします。', vietnamese: 'Thêm 5 tấm bưu thiếp nữa nhé.' },
        { speaker: '店員', japanese: 'かしこまりました。全部で1,200円です。', reading: 'かしこまりました。ぜんぶで せんにひゃくえんです。', vietnamese: 'Vâng ạ. Tổng cộng 1.200 yên.' },
      ],
    },
  },
  5: {
    title: 'Bài 5',
    subtitle: 'Giờ (～時), Phút (～分) & Khoảng thời gian (～時間)',
    grammar: [
      {
        pattern: '～時 (じ) & ～半 (はん)',
        meaning: 'Cách đọc giờ từ 1 giờ đến 12 giờ',
        explanation:
          'Gần như giữ nguyên số + じ, chỉ cần nhớ 3 giờ đặc biệt: 4時 (よじ), 7時 (しちじ), 9時 (くじ). Thêm 半 (はん) để nói giờ rưỡi.',
        examples: [
          { japanese: '今、午前9時45分です。', reading: 'いま、ごぜん くじ よんじゅうごふんです。', vietnamese: 'Bây giờ là 9 giờ 45 phút sáng.' },
          { japanese: '毎日7時半に家を出ます。', reading: 'まいにち しちじはんに いえを でます。', vietnamese: 'Hàng ngày tôi ra khỏi nhà lúc 7 giờ rưỡi.' },
        ],
      },
      {
        pattern: '～分 (ふん / ぷん)',
        meaning: 'Cách đọc phút chuẩn không bị nhầm',
        explanation:
          'Số tận cùng là 1, 3, 4, 6, 8, 10 đọc là ぷん (いっぷん, さんぷん, よんぷん, ろっぷん, はっぷん, じゅっぷん). Số tận cùng là 2, 5, 7, 9 đọc là ふん (にふん, ごふん, ななふん, きゅうふん).',
        examples: [
          { japanese: '駅から家まで歩いて10分かかります。', reading: 'えきから いえまで あるいて じゅっぷん かかります。', vietnamese: 'Đi bộ từ ga về nhà mất 10 phút.' },
          { japanese: '電車はあと3分で来ます。', reading: 'でんしゃは あと さんぷんで きます。', vietnamese: 'Tàu điện sẽ đến sau 3 phút nữa.' },
        ],
      },
      {
        pattern: '～時間 (じかん) — Khoảng thời gian (tiếng)',
        meaning: 'Mấy tiếng đồng hồ',
        explanation:
          'Phân biệt rõ: 4時 (4 giờ — mốc thời điểm) vs 4時間 (4 tiếng — khoảng thời gian). 4時間 đọc là よじかん, 9時間 đọc là くじかん.',
        examples: [
          { japanese: '毎日2時間日本語を勉強します。', reading: 'まいにち にじかん にほんごを べんきょうします。', vietnamese: 'Hàng ngày tôi học tiếng Nhật 2 tiếng.' },
          { japanese: '東京から大阪まで新幹線で2時間半かかります。', reading: 'とうきょうから おおさかまで しんかんせんで にじかんはん かかります。', vietnamese: 'Từ Tokyo đến Osaka bằng Shinkansen mất 2 tiếng rưỡi.' },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Bảng đọc 1 phút → 10 phút (Nhớ nhanh ふん vs ぷん)',
        headers: ['Đọc là ぷん (1, 3, 4, 6, 8, 10)', 'Đọc là ふん (2, 5, 7, 9)'],
        rows: [
          ['1分: いっぷん / 3分: さんぷん', '2分: にふん / 5分: ごふん'],
          ['4分: よんぷん / 6分: ろっぷん', '7分: ななふん / 9分: きゅうふん'],
          ['8分: はっぷん / 10分: じゅっぷん', 'Mấy phút: なんぷん'],
        ],
      },
    ],
    kaiwa: {
      title: '何時に会いましょうか',
      titleVi: 'Hẹn giờ gặp mặt',
      context: 'Hỏi giờ hiện tại và hẹn giờ gặp nhau ở nhà ga.',
      lines: [
        { speaker: 'アン', japanese: 'すみません、今何時ですか。', reading: 'すみません、いま なんじですか。', vietnamese: 'Xin lỗi, bây giờ là mấy giờ rồi?' },
        { speaker: 'けん', japanese: '4時10分ですよ。', reading: 'よじ じゅっぷんですよ。', vietnamese: 'Là 4 giờ 10 phút đấy.' },
        { speaker: 'アン', japanese: '映画は何時からですか。', reading: 'えいがは なんじからですか。', vietnamese: 'Phim bắt đầu từ mấy giờ?' },
        { speaker: 'けん', japanese: '5時半からです。2時間ぐらいかかりますよ。', reading: 'ごじはんからです。にじかんぐらい かかりますよ。', vietnamese: 'Từ 5 giờ rưỡi. Kéo dài khoảng 2 tiếng đấy.' },
      ],
    },
  },
  6: {
    title: 'Bài 6',
    subtitle: 'Ngày trong tháng (1日〜31日), Tháng (1月〜12月) & Thứ',
    grammar: [
      {
        pattern: 'Ngày mùng 1 → mùng 10 (ついたち 〜 とおか)',
        meaning: '10 ngày đầu tháng đọc theo âm thuần Nhật bắt buộc thuộc lòng',
        explanation:
          'Từ mùng 1 đến mùng 10 KHÔNG đọc bằng いちにち/ににち mà dùng bộ đọc riêng: ついたち, ふつか, みっか, よっか, いつか, むいか, なのか, ようか, ここのか, とおか. Ngoài ra nhớ 3 ngày đặc biệt sau mùng 10: 14日 (じゅうよっか), 20日 (はつか), 24日 (にじゅうよっか)!',
        examples: [
          { japanese: '誕生日は4月8日です。', reading: 'たんじょうびは しがつ ようかです。', vietnamese: 'Sinh nhật tôi là ngày 8 tháng 4.' },
          { japanese: '試験は7月20日です。', reading: 'しけんは しちがつ はつかです。', vietnamese: 'Kỳ thi vào ngày 20 tháng 7.' },
        ],
      },
      {
        pattern: 'Tháng 1 → Tháng 12 (～月)',
        meaning: 'Cách đọc 12 tháng trong năm',
        explanation:
          'Ghép số + がつ. Chỉ cần chú ý 3 tháng đặc biệt: Tháng 4 (しがつ), Tháng 7 (しちがつ), Tháng 9 (くがつ).',
        examples: [
          { japanese: '4月に日本の桜が咲きます。', reading: 'しがつに にほんの さくらが さきます。', vietnamese: 'Tháng 4 hoa anh đào Nhật Bản nở.' },
          { japanese: '9月に日本へ留学します。', reading: 'くがつに にほんへ りゅうがくします。', vietnamese: 'Tháng 9 tôi sẽ sang Nhật du học.' },
        ],
      },
      {
        pattern: 'Thứ trong tuần (月・火・水・木・金・土・日)',
        meaning: 'Mẹo nhớ 7 thứ theo Ngũ hành + Mặt trời/Mặt trăng',
        explanation:
          '日 (Mặt trời = Chủ nhật), 月 (Mặt trăng = Thứ 2), 火 (Lửa = Thứ 3), 水 (Nước = Thứ 4), 木 (Cây = Thứ 5), 金 (Vàng = Thứ 6), 土 (Đất = Thứ 7).',
        examples: [
          { japanese: '今日は何月何日ですか。12月4日、金曜日です。', reading: 'きょうは なんがつ なんにちですか。じゅうにがつ よっか、きんようびです。', vietnamese: 'Hôm nay là ngày mấy tháng mấy? Ngày 4 tháng 12, thứ Sáu.' },
          { japanese: '水曜日と金曜日に日本語の授業があります。', reading: 'すいようびと きんようびに にほんごの じゅぎょうが あります。', vietnamese: 'Thứ Tư và thứ Sáu có giờ học tiếng Nhật.' },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Bảng ngày đặc biệt trong tháng (1日〜31日)',
        headers: ['Ngày', 'Cách đọc chuẩn'],
        rows: [
          ['1日 / 2日 / 3日', 'ついたち / ふつか / みっか'],
          ['4日 / 5日 / 6日', 'よっか / いつか / むいか'],
          ['7日 / 8日 / 9日 / 10日', 'なのか / ようか / ここのか / とおか'],
          ['14日 / 20日 / 24日', 'じゅうよっか ★ / はつか ★ / にじゅうよっか ★'],
          ['Tháng 4 / Tháng 7 / Tháng 9', 'しがつ ★ / しちがつ ★ / くがつ ★'],
        ],
      },
    ],
    kaiwa: {
      title: '誕生日はいつですか',
      titleVi: 'Hỏi ngày sinh nhật và lịch thi',
      context: 'Hai bạn hỏi nhau ngày sinh nhật và ngày thi JLPT.',
      lines: [
        { speaker: 'ゆい', japanese: 'ミンさんの誕生日はいつですか。', reading: 'ミンさんの たんじょうびは いつですか。', vietnamese: 'Sinh nhật của Minh là khi nào?' },
        { speaker: 'ミン', japanese: '9月14日です。ゆいさんは？', reading: 'くがつ じゅうよっかです。ゆいさんは？', vietnamese: 'Là ngày 14 tháng 9. Còn Yui?' },
        { speaker: 'ゆい', japanese: '私は4月20日です。', reading: 'わたしは しがつ はつかです。', vietnamese: 'Mình là ngày 20 tháng 4.' },
        { speaker: 'ミン', japanese: 'そうなんですね！日本語の試験は7月7日ですね。一緒に頑張りましょう。', reading: 'そうなんですね！にほんごの しけんは しちがつ なのかですね。いっしょに がんばりましょう。', vietnamese: 'Ra là vậy! Kỳ thi tiếng Nhật vào ngày 7 tháng 7 nhỉ. Cùng cố gắng nhé.' },
      ],
    },
  },
  7: {
    title: 'Bài 7',
    subtitle: 'Tầng lầu (～階), Số lần (～回), Ly (～杯) & Tiền tệ (～円)',
    grammar: [
      {
        pattern: '～階 (かい / がい) — Tầng lầu',
        meaning: 'Tầng 1, tầng 2, tầng 3... tầng mấy?',
        explanation:
          'Biến âm: 1階 (いっかい), 3階 (さんがい — biến thành がい!), 6階 (ろっかい), 8階 (はっかい), 10階 (じゅっかい), Hỏi: 何階 (なんがい).',
        examples: [
          { japanese: 'レストランは3階にあります。', reading: 'レストランは さんがいに あります。', vietnamese: 'Nhà hàng nằm ở tầng 3.' },
          { japanese: '靴の売り場は何階ですか。地下1階です。', reading: 'くつの うりばは なんがいですか。ちか いっかいです。', vietnamese: 'Quầy bán giày ở tầng mấy? Tầng hầm 1 ạ.' },
        ],
      },
      {
        pattern: '～回 (かい) — Số lần',
        meaning: '1 lần, 2 lần, 3 lần... mấy lần?',
        explanation:
          'Biến âm ở 1, 6, 8, 10: いっかい, ろっかい, はっかい, じゅっかい. Chú ý 3回 đọc là さんかい (KHÔNG biến thành がい như 3階!).',
        examples: [
          { japanese: '1週間に3回ジムへ行きます。', reading: 'いっしゅうかんに さんかい ジムへ いきます。', vietnamese: 'Một tuần tôi đi phòng gym 3 lần.' },
          { japanese: '日本へ何回行きましたか。2回行きました。', reading: 'にほんへ なんかい いきましたか。にかい いきました。', vietnamese: 'Bạn đã đi Nhật mấy lần rồi? Tôi đã đi 2 lần.' },
        ],
      },
      {
        pattern: '～杯 (はい / ぱい / ばい) — Đếm ly, tách, bát',
        meaning: 'Dùng cho nước, cà phê, bia, mì ramen, cơm bát...',
        explanation:
          'Biến âm chuẩn nhóm chữ H: 1杯 (いっぱい), 3杯 (さんばい), 6杯 (ろっぱい), 8杯 (はっぱい), 10杯 (じゅっぱい), 何杯 (なんばい).',
        examples: [
          { japanese: 'コーヒーを二杯とラーメンを三杯ください。', reading: 'コーヒーを にはいと ラーメンを さんばい ください。', vietnamese: 'Cho tôi 2 ly cà phê và 3 bát mì ramen.' },
          { japanese: 'もう一杯いかがですか。', reading: 'もう いっぱい いかがですか。', vietnamese: 'Anh/chị dùng thêm 1 ly nữa nhé?' },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Phân biệt nhanh 3階 (Tầng 3) vs 3回 (3 lần) vs 3杯 (3 ly)',
        headers: ['Lượng từ', '1  /  3  /  Hỏi'],
        rows: [
          ['～階 (Tầng)', 'いっかい / さんがい ★ / なんがい ★'],
          ['～回 (Lần)', 'いっかい / さんかい / なんかい'],
          ['～杯 (Ly, bát)', 'いっぱい ★ / さんばい ★ / なんばい ★'],
          ['～円 (Yên)', 'ひゃくえん / さんびゃくえん / いくら'],
        ],
      },
    ],
    kaiwa: {
      title: 'デパートとカフェで',
      titleVi: 'Hỏi tầng lầu và gọi đồ uống',
      context: 'Hỏi đường lên quán cà phê ở tầng 3 trung tâm thương mại và gọi đồ uống.',
      lines: [
        { speaker: '客', japanese: 'すみません、喫茶店は何階ですか。', reading: 'すみません、きっさてんは なんがいですか。', vietnamese: 'Xin lỗi, quán cà phê ở tầng mấy ạ?' },
        { speaker: '案内係', japanese: '3階でございます。エレベーターはあちらです。', reading: 'さんがいで ございます。エレベーターは あちらです。', vietnamese: 'Ở tầng 3 ạ. Thang máy ở phía kia.' },
        { speaker: '店員', japanese: 'いらっしゃいませ。ご注文はお決まりですか。', reading: 'いらっしゃいませ。ごちゅうもんは おきまりですか。', vietnamese: 'Xin chào quý khách. Quý khách đã chọn món chưa ạ?' },
        { speaker: '客', japanese: 'ホットコーヒーを二杯とオレンジジュースを一杯ください。', reading: 'ホットコーヒーを にはいと オレンジジュースを いっぱい ください。', vietnamese: 'Cho tôi 2 ly cà phê nóng và 1 ly nước cam.' },
      ],
    },
  },
}
