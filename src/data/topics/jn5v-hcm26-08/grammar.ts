import type { GrammarExtraTable, GrammarPoint, TopicGrammarSection } from '../../../types/vocab'
import { MARUGOTO_N5_GRAMMAR } from '../marugoto-n5/grammar'

function fromMarugotoSection(
  lessonNum: number,
  extraGrammar: GrammarPoint[] = [],
  extraTables: GrammarExtraTable[] = [],
): TopicGrammarSection {
  const base = MARUGOTO_N5_GRAMMAR[lessonNum]
  return {
    id: `jn5v-grammar-marugoto-${lessonNum}`,
    order: lessonNum,
    title: base?.title ?? `Bài ${lessonNum}`,
    subtitle: base?.subtitle,
    grammar: [...(base?.grammar ?? []), ...extraGrammar],
    grammarExtras: [
      ...(base?.grammarExtras ?? []),
      ...extraTables,
    ],
  }
}

/**
 * Tổng hợp toàn bộ ngữ pháp giáo trình Marugoto Starter A1 (Bài 1–2 → Bài 18)
 * cùng 2 chuyên đề Tính từ & Trợ từ đếm — đặt độc lập ở cấp chủ đề JN5V_HCM26_08
 * (tách biệt hoàn toàn với 19 bài học từ vựng của lớp).
 */
export const JN5V_MARUGOTO_GRAMMAR_SECTIONS: TopicGrammarSection[] = [
  // Topic 1: にほんご (Bài 1–2)
  fromMarugotoSection(1),

  // Topic 2: わたし (Bài 3–4)
  fromMarugotoSection(3),
  fromMarugotoSection(4),

  // Topic 3: たべもの (Bài 5–6)
  fromMarugotoSection(5),
  fromMarugotoSection(6, [
    {
      pattern: 'これ / それ / あれ — この / その / あの N (Chỉ định đồ vật & gọi món)',
      meaning: 'Cái này / Cái đó / Cái kia — N này / N đó / N kia',
      explanation:
        'Khi chỉ vào thực đơn hoặc đồ vật để gọi món/mua hàng: これ・それ・あれ đứng ĐỘC LẬP làm danh từ; この・その・あの BẮT BUỘC đi kèm danh từ N phía sau (このラーメン, そのケーキ).',
      note: 'Vị trí khoảng cách: こ (gần người nói), そ (gần người nghe), あ (xa cả hai), ど (nghi vấn: どれ / どの N).',
      examples: [
        {
          japanese: 'すみません、これを ひとつ ください。',
          reading: 'すみません、これを ひとつ ください。',
          vietnamese: 'Xin lỗi, cho tôi một phần cái này ạ.',
        },
        {
          japanese: 'あの ケーキは いくらですか。',
          reading: 'あの ケーキは いくらですか。',
          vietnamese: 'Chiếc bánh kia giá bao nhiêu ạ?',
        },
      ],
    },
  ]),

  // Topic 4: いえ (Bài 7–8)
  fromMarugotoSection(7),
  fromMarugotoSection(8),

  // Topic 5: せいかつ (Bài 9–10)
  fromMarugotoSection(9, [
    {
      pattern: 'Vます / Vません (Thể lịch sự Hiện tại & Tương lai)',
      meaning: 'Làm V / Không làm V (thói quen hàng ngày & dự định)',
      explanation:
        'Động từ thể lịch sự trong Marugoto A1: khẳng định đuôi ～ます (おきます, はたらきます, たべます), phủ định đổi ます → ません (おきません, はたらきません), câu hỏi thêm か ở cuối.',
      note: 'Thể ます diễn tả cả THÓI QUEN lặp lại (まいあさ 6じに おきます) lẫn HÀNH ĐỘNG TƯƠNG LAI (あした かいしゃへ 行きます).',
      examples: [
        {
          japanese: 'まいあさ 6じに おきます。どようびは はたらきません。',
          reading: 'まいあさ ろくじに おきます。どようびは はたらきません。',
          vietnamese: 'Mỗi sáng tôi dậy lúc 6 giờ. Thứ Bảy tôi không đi làm.',
        },
        {
          japanese: 'あした なんじに ねますか。',
          reading: 'あした なんじに ねますか。',
          vietnamese: 'Ngày mai mấy giờ bạn ngủ?',
        },
      ],
    },
  ]),
  fromMarugotoSection(
    10,
    [],
    [
      {
        title: 'Bảng đọc Tháng (～がつ) & Ngày đặc biệt hay thi (1日–10日, 14日, 20日, 24日)',
        headers: ['Mốc thời gian', 'Cách đọc đặc biệt cần nhớ ★'],
        rows: [
          ['Tháng hay nhầm', '4月 (しがつ ★) • 7月 (しちがつ ★) • 9月 (くがつ ★) • Tháng mấy: なんがつ'],
          ['Ngày 1 → 5', '1日 (ついたち) • 2日 (ふつか) • 3日 (みっか) • 4日 (よっか) • 5日 (いつか)'],
          ['Ngày 6 → 10', '6日 (むいか) • 7日 (なのか) • 8日 (ようか) • 9日 (ここのか) • 10日 (とおか)'],
          ['Ngày 14 / 20 / 24', '14日 (じゅうよっか ★) • 20日 (はつか ★) • 24日 (にじゅうよっか ★)'],
        ],
      },
    ],
  ),

  // Topic 6: やすみのひ 1 (Bài 11–12)
  fromMarugotoSection(11, [
    {
      pattern: 'Phó từ tần suất: いつも / よく / ときどき / あまり～ません / ぜんぜん～ません',
      meaning: 'Luôn luôn / Thường xuyên / Thỉnh thoảng / Ít khi / Không bao giờ',
      explanation:
        'Dùng để mô tả tần suất thực hiện sở thích, thể thao và các hoạt động giải trí cuối tuần trong Marugoto Bài 11.',
      note: 'Thứ tự tần suất giảm dần: いつも (100%) > よく (~80%) > ときどき (~40%) > あまり～ません (~10%) > ぜんぜん～ません (0%).',
      examples: [
        {
          japanese: 'やすみのひに ときどき えいがを 見ます。',
          reading: 'やすみのひに ときどき えいがを みます。',
          vietnamese: 'Ngày nghỉ thỉnh thoảng tôi đi xem phim.',
        },
        {
          japanese: 'わたしは テレビを ぜんぜん 見ません。',
          reading: 'わたしは テレビを ぜんぜん みません。',
          vietnamese: 'Tôi hoàn toàn không xem tivi.',
        },
      ],
    },
  ]),
  fromMarugotoSection(12),

  // Topic 7: まち (Bài 13–14)
  fromMarugotoSection(13, [
    {
      pattern: '[Ga/Trạm] で のりかえます — [A] から [B] まで [Thời lượng] かかります',
      meaning: 'Chuyển tàu/xe tại [Ga] — Từ [A] đến [B] mất [Thời lượng]',
      explanation:
        'Bổ sung thông tin lộ trình di chuyển thực tế ở Nhật: chuyển tuyến tàu dùng 「[Ga] で のりかえます」 và nói thời gian di chuyển dùng 「～から ～まで [～ぷん / ～じかん] かかります」.',
      note: 'Khoảng thời lượng (30ぷん, 1じかん) KHÔNG dùng trợ từ 「に」 hay 「を」 trước かかります.',
      examples: [
        {
          japanese: 'しんじゅくえきで ちかてつに のりかえます。',
          reading: 'しんじゅくえきで ちかてつに のりかえます。',
          vietnamese: 'Tôi chuyển sang tàu điện ngầm ở ga Shinjuku.',
        },
        {
          japanese: 'うちから かいしゃまで バスで 30ぷん かかります。',
          reading: 'うちから かいしゃまで バスで さんじゅっぷん かかります。',
          vietnamese: 'Từ nhà đến công ty đi xe buýt mất 30 phút.',
        },
      ],
    },
  ]),
  fromMarugotoSection(14),

  // Topic 8: かいもの (Bài 15–16)
  fromMarugotoSection(15),
  fromMarugotoSection(16),

  // Topic 9: やすみのひ 2 (Bài 17–18)
  fromMarugotoSection(17, [
    {
      pattern: 'Liên từ kể chuyện ngày nghỉ: それから / そして / でも / ～から',
      meaning: 'Sau đó / Và rồi / Nhưng mà / Vì ～ nên…',
      explanation:
        'Nối các câu kể lại hành trình cuối tuần hoặc chuyến đi chơi một cách tự nhiên, mạch lạc: 「それから」 (sau đó — theo trình tự thời gian), 「でも」 (nhưng — tương phản), 「～から、～」 (vì lý do…).',
      note: '「それから」 và 「でも」 đứng ở đầu câu mới; còn 「～から」 gắn ngay sau mệnh đề nguyên nhân.',
      examples: [
        {
          japanese: 'こうえんで しゃしんを とりました。それから、カフェで コーヒーを のみました。',
          reading: 'こうえんで しゃしんを とりました。それから、カフェで コーヒーを のみました。',
          vietnamese: 'Tôi đã chụp ảnh ở công viên. Sau đó, tôi uống cà phê ở quán.',
        },
        {
          japanese: 'すこし つかれましたから、はやく ねました。',
          reading: 'すこし つかれましたから、はやく ねました。',
          vietnamese: 'Vì hơi mệt nên tôi đã đi ngủ sớm.',
        },
      ],
    },
  ]),
  fromMarugotoSection(18, [
    {
      pattern: 'N の まえに / V(thể từ điển) まえに (Chuẩn bị trước chuyến đi)',
      meaning: 'Trước khi N / Trước khi làm V',
      explanation:
        'Nói về việc chuẩn bị hộ chiếu, đặt khách sạn, đổi tiền trước khi đi du lịch. Với danh từ N (りょこう, しょくじ, じゅぎょう) phải nối bằng 「の」: 「りょこうの まえに」.',
      note: 'Lưu ý: Dù hành động chính ở quá khứ, động từ trước まえに luôn ở thể nguyên mẫu (hoặc N の まえに).',
      examples: [
        {
          japanese: 'りょこうの まえに、ホテルを よやくしました。',
          reading: 'りょこうの まえに、ホテルを よやくしました。',
          vietnamese: 'Trước chuyến du lịch, tôi đã đặt trước khách sạn.',
        },
        {
          japanese: 'にほんへ 行く まえに、パスポートを じゅんびします。',
          reading: 'にほんへ いく まえに、パスポートを じゅんびします。',
          vietnamese: 'Trước khi đi Nhật, tôi chuẩn bị hộ chiếu.',
        },
      ],
    },
  ]),

  // Chuyên đề tổng hợp Tính từ い & な
  {
    id: 'jn5v-grammar-adjectives',
    order: 19,
    title: 'Tổng hợp Tính từ',
    subtitle: 'Toàn bộ cách chia 4 thể & nối câu Tính từ い / な trong Marugoto A1',
    grammar: [
      {
        pattern: 'Tổng hợp chia 4 thể Tính từ đuôi い (Aい) trong Marugoto A1',
        meaning: 'Hiện tại / Phủ định / Quá khứ / Phủ định quá khứ của Tính từ い',
        explanation:
          'Tính từ い kết thúc bằng い (ひろい, せまい, あたらしい, ふるい, たのしい, おいしい, たかい, やすい...). Khi chia chỉ cần bỏ い cuối rồi thêm đuôi tương ứng: くないです (phủ định), かったです (quá khứ), くなかったです (phủ định quá khứ).',
        note: 'Ngoại lệ DUY NHẤT phải thuộc lòng: いい (tốt) → よくないです / よかったです / よくなかったです. Ngoài ra きれい, ゆうめい, きらい kết thúc bằng い nhưng là TÍNH TỪ ĐUÔI な!',
        examples: [
          {
            japanese: 'このこうえんは とても ひろくて、あたらしいです。',
            reading: 'このこうえんは とても ひろくて、あたらしいです。',
            vietnamese: 'Công viên này rất rộng và mới.',
          },
          {
            japanese: 'きのうの えいがは あまり おもしろくなかったです。',
            reading: 'きのうの えいがは あまり おもしろくなかったです。',
            vietnamese: 'Bộ phim hôm qua không thú vị lắm.',
          },
          {
            japanese: 'てんきが よかったですから、たのしかったです。',
            reading: 'てんきが よかったですから、たのしかったです。',
            vietnamese: 'Vì thời tiết đã đẹp nên rất vui.',
          },
        ],
      },
      {
        pattern: 'Tổng hợp chia 4 thể Tính từ đuôi な (Aな) & Danh từ (N)',
        meaning: 'Hiện tại / Phủ định / Quá khứ / Phủ định quá khứ của Tính từ な',
        explanation:
          'Tính từ な (かんたん, きれい, しずか, にぎやか, ゆうめい, じょうず, すき, べんり, ひま, あんぜん...) chia GIỐNG HỆT Danh từ: です / じゃないです (じゃありません) / でした / じゃなかったです (じゃありませんでした). Khi đứng trước danh từ BẮT BUỘC thêm な.',
        note: 'Khi nối 2 vế cùng chiều: Aい → bỏ い + くて; Aな → thêm で. Khi nối 2 vế trái chiều (1 khen 1 chê): dùng ～ですが、～.',
        examples: [
          {
            japanese: 'ここは しずかで、きれいな まちです。',
            reading: 'ここは しずかで、きれいな まちです。',
            vietnamese: 'Đây là một khu phố yên tĩnh và sạch đẹp.',
          },
          {
            japanese: 'ランさんは りょうりが とても じょうずです。',
            reading: 'ランさんは りょうりが とても じょうずです。',
            vietnamese: 'Chị Lan nấu ăn rất giỏi.',
          },
          {
            japanese: 'このまちは にぎやかですが、あんぜんです。',
            reading: 'このまちは にぎやかですが、あんぜんです。',
            vietnamese: 'Khu phố này nhộn nhịp nhưng an toàn.',
          },
        ],
      },
      {
        pattern: 'Phó từ chỉ mức độ: とても / すこし・ちょっと / あまり～ない / ぜんぜん～ない',
        meaning: 'Rất / Một chút / Không ～ lắm / Hoàn toàn không ～',
        explanation:
          'Đứng ngay trước tính từ hoặc động từ để thể hiện sắc thái mức độ tự nhiên trong giao tiếp Marugoto.',
        note: 'QUY TẮC VÀNG: とても và すこし đi với KHẲNG ĐỊNH; còn あまり (không lắm) và ぜんぜん (hoàn toàn không) BẮT BUỘC đi với PHỦ ĐỊNH.',
        examples: [
          {
            japanese: 'わたしの へやは すこし せまいですが、べんりです。',
            reading: 'わたしの へやは すこし せまいですが、べんりです。',
            vietnamese: 'Phòng tôi hơi hẹp một chút nhưng tiện lợi.',
          },
          {
            japanese: 'このもんだいは ぜんぜん むずかしくないです。かんたんです。',
            reading: 'このもんだいは ぜんぜん むずかしくないです。かんたんです。',
            vietnamese: 'Câu hỏi này hoàn toàn không khó. Rất đơn giản.',
          },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Bảng tổng hợp 1 trang: Chia & nối Tính từ い vs Tính từ な (Marugoto A1)',
        headers: ['Dạng ngữ pháp', 'Tính từ い (VD: ひろい)  |  Tính từ な (VD: しずか / きれい★)'],
        rows: [
          ['Hiện tại khẳng định', 'ひろいです  |  しずかです'],
          ['Hiện tại phủ định', 'ひろくないです (いい → よくないです★)  |  しずかじゃないです / じゃありません'],
          ['Quá khứ khẳng định', 'ひろかったです (いい → よかったです★)  |  しずかでした'],
          ['Quá khứ phủ định', 'ひろくなかったです  |  しずかじゃなかったです / じゃありませんでした'],
          ['Bổ nghĩa Danh từ', 'ひろい こうえん (giữ い)  |  しずかな こうえん / きれいな へや (thêm な★)'],
          ['Nối 2 tính từ (cùng chiều)', 'ひろくて、あかるいです (くて)  |  しずかで、きれいです (で)'],
          ['Nối 2 ý trái chiều', 'せまいですが、べんりです  |  にぎやかですが、あんぜんです (ですが)'],
        ],
      },
    ],
  },

  // Chuyên đề tổng hợp Trợ từ đếm
  {
    id: 'jn5v-grammar-counters',
    order: 20,
    title: 'Trợ từ đếm',
    subtitle: 'Vị trí số lượng từ, các lượng từ thông dụng & quy tắc biến âm 1→10',
    grammar: [
      {
        pattern: 'Vị trí Trợ từ đếm trong câu: N を [Số lượng] Vます / N が [Số lượng] あります・います',
        meaning: 'Mua/ăn/cho [Số lượng] N — Có [Số lượng] N',
        explanation:
          'Trong tiếng Nhật, cụm số lượng (ひとつ, ふたり, さんぼん, にだい...) đứng NGAY TRƯỚC động từ và KHÔNG thêm trợ từ 「を」 hay 「が」 sau số lượng từ.',
        note: 'Sai phổ biến: りんごを ひとつを ください (dư を) → Đúng: りんごを ひとつ ください. Khi đứng trước N để bổ nghĩa (ít gặp hơn) mới dùng 「の」: 3人の かぞく.',
        examples: [
          {
            japanese: 'りんごを 一つと ケーキを 三つ かいました。',
            reading: 'りんごを ひとつと ケーキを みっつ かいました。',
            vietnamese: 'Tôi đã mua 1 quả táo và 3 cái bánh.',
          },
          {
            japanese: 'へやに いすが 四つ あります。パソコンが 二台 あります。',
            reading: 'へやに いすが よっつ あります。パソコンが にだい あります。',
            vietnamese: 'Trong phòng có 4 cái ghế và 2 chiếc máy tính.',
          },
          {
            japanese: '一人で カフェへ 行きます。ともだちと 二人で べんきょうします。',
            reading: 'ひとりで カフェへ いきます。ともだちと ふたりで べんきょうします。',
            vietnamese: 'Tôi đi quán cà phê một mình. Tôi học 2 người cùng bạn.',
          },
        ],
      },
      {
        pattern: 'Đếm đồ vật chung (一つ～十) & Đếm người (一人・二人・～人)',
        meaning: 'Cách đếm thuần Nhật (1–10 cái) và đếm số người',
        explanation:
          'Đếm đồ vật chung (trái cây, bánh, ghế, quà, đồ ăn khi gọi món...) dùng bộ đếm thuần Nhật つ (1–9 có つ, 10 là とお, hỏi: いくつ). Đếm người: 1 người ひとり, 2 người ふたり, từ 3 người trở lên dùng ～にん (chú ý 4 người = よにん ★).',
        note: 'Khi nói "đi một mình / làm 2 người với nhau" thêm trợ từ 「で」 sau số người: ひとりで (một mình), ふたりで (hai người cùng nhau).',
        examples: [
          {
            japanese: 'かぞくは 四人です。ちちと ははと あにと わたしです。',
            reading: 'かぞくは よにんです。ちちと ははと あにと わたしです。',
            vietnamese: 'Gia đình tôi có 4 người: bố, mẹ, anh trai và tôi.',
          },
          {
            japanese: 'おみやげを 五つ かいました。',
            reading: 'おみやげを いつつ かいました。',
            vietnamese: 'Tôi đã mua 5 món quà lưu niệm.',
          },
        ],
      },
      {
        pattern: 'Nhóm lượng từ theo hình dáng: ～台 (máy/xe) • ～本 (vật dài) • ～枚 (vật mỏng) • ～冊 (sách) • ～匹 (thú nhỏ)',
        meaning: 'Chọn đúng trợ từ đếm theo đặc tính đồ vật & quy tắc biến âm',
        explanation:
          'Mỗi nhóm đồ vật dùng lượng từ riêng: ～だい (máy tính, ô tô, xe đạp — KHÔNG biến âm), ～まい (giấy, áo, tem, đĩa — KHÔNG biến âm), ～ほん/ぼん/ぽん (bút, chai, ô — CÓ biến âm), ～さつ (sách, vở), ～ひき/びき/ぴき (chó, mèo, cá — CÓ biến âm).',
        note: 'Mẹo nhớ biến âm nhóm H (～本 / ～匹): Số 1, 6, 8, 10 → âm ngắt + P (いっぽん, ろっぽん, はっぽん, じゅっぽん); Số 3 & なん → âm đục B (さんぼん, なんぼん).',
        examples: [
          {
            japanese: 'えんぴつを 三本と ノートを 二冊 ください。',
            reading: 'えんぴつを さんぼんと ノートを にさつ ください。',
            vietnamese: 'Cho tôi 3 cây bút chì và 2 quyển vở.',
          },
          {
            japanese: 'うちで ねこを 三匹 かって います。',
            reading: 'うちで ねこを さんびき かって います。',
            vietnamese: 'Nhà tôi đang nuôi 3 con mèo.',
          },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Bảng tra cứu nhanh Trợ từ đếm (助数詞) hay dùng nhất Marugoto A1 & N5',
        headers: ['Lượng từ & Hỏi số lượng', 'Cách đọc 1 → 10 (★ = biến âm cần nhớ)'],
        rows: [
          ['Đồ vật chung (いくつ)', 'ひとつ・ふたつ・みっつ・よっつ・いつつ・むっつ・ななつ・やっつ・ここのつ・とお'],
          ['Số người (なんにん)', 'ひとり★・ふたり★・さんにん・よにん★・ごにん・ろくにん・しちにん/ななにん・はちにん・きゅうにん・じゅうにん'],
          ['～本 (Vật dài: なんぼん★)', 'いっぽん★・にほん・さんぼん★・よんほん・ごほん・ろっぽん★・ななほん・はっぽん★・きゅうほん・じゅっぽん★'],
          ['～匹 (Thú nhỏ: なんびき★)', 'いっぴき★・にひき・さんびき★・よんひき・ごひき・ろっぴき★・ななひき・はっぴき★・きゅうひき・じゅっぴき★'],
          ['～台 (Máy móc/xe: なんだい)', 'いちだい・にだい・さんだい・よんだい・ごだい・ろくだい・ななだい・はちだい・きゅうだい・じゅうだい'],
          ['～枚 (Vật mỏng: なんまい)', 'いちまい・にまい・さんまい・よんまい・ごまい・ろくまい・ななまい・はちまい・きゅうまい・じゅうまい'],
          ['～冊 (Sách vở: なんさつ)', 'いっさつ★・にさつ・さんさつ・よんさつ・ごさつ・ろくさつ・ななさつ・はっさつ★・きゅうさつ・じゅっさつ★'],
          ['～階 (Tầng lầu: なんがい★)', 'いっかい★・にかい・さんがい★・よんかい・ごかい・ろっかい★・ななかい・はっかい★・きゅうかい・じゅっかい★'],
        ],
      },
    ],
  },
]
