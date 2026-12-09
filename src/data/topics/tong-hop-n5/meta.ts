import type { GrammarExtraTable, GrammarPoint, KaiwaDialogue } from '../../../types/vocab'

export interface TongHopLessonMeta {
  title: string
  subtitle: string
  grammar: GrammarPoint[]
  grammarExtras?: GrammarExtraTable[]
  kaiwa?: KaiwaDialogue
}

export const TONG_HOP_LESSON_META: Record<number, TongHopLessonMeta> = {
  1: {
    title: 'Bài 1',
    subtitle: 'Danh từ N5 (Phần 1) — Con người, Gia đình & Nghề nghiệp',
    grammar: [
      {
        pattern: 'N1 は N2 です / じゃありません',
        meaning: 'N1 là N2 / N1 không phải là N2',
        explanation:
          'Mẫu câu danh từ nền tảng nhất trong JLPT N5. Trợ từ は (đọc là わ) đánh dấu chủ đề của câu. Dạng phủ định lịch sự là じゃありません (hoặc ではありません trong văn viết trang trọng).',
        examples: [
          {
            japanese: '私はベトナム人の留学生です。',
            reading: 'わたしは ベトナムじんの りゅうがくせいです。',
            vietnamese: 'Tôi là du học sinh người Việt Nam.',
          },
          {
            japanese: '山田さんは医者じゃありません。会社員です。',
            reading: 'やまださんは いしゃじゃありません。かいしゃいんです。',
            vietnamese: 'Anh Yamada không phải là bác sĩ. Anh ấy là nhân viên công ty.',
          },
        ],
      },
      {
        pattern: 'N1 の N2 & N1 も N2 です',
        meaning: 'N2 của N1 / N1 cũng là N2',
        explanation:
          'Trợ từ の nối hai danh từ (chỉ sở hữu, thuộc tính, nơi làm việc). Trợ từ も thay cho は mang nghĩa "cũng".',
        examples: [
          {
            japanese: 'ミラーさんはIMCの社員です。',
            reading: 'ミラーさんは アイエムシーの しゃいんです。',
            vietnamese: 'Anh Miller là nhân viên của công ty IMC.',
          },
          {
            japanese: '私も学生です。',
            reading: 'わたしも がくせいです。',
            vietnamese: 'Tôi cũng là học sinh.',
          },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Tổng hợp 4 dạng chia câu Danh từ (N5)',
        headers: ['Thì / Dạng', 'Khẳng định  |  Phủ định'],
        rows: [
          ['Hiện tại / Tương lai', 'N です  |  N じゃありません (ではありません)'],
          ['Quá khứ', 'N でした  |  N じゃありませんでした'],
          ['Câu hỏi (Có/Không)', 'N ですか → はい、そうです / いいえ、ちがいます'],
          ['Thể thông thường (普通形)', 'N だ / N じゃない / N だった / N じゃなかった'],
        ],
      },
    ],
  },

  2: {
    title: 'Bài 2',
    subtitle: 'Danh từ N5 (Phần 2) — Địa điểm, Thời gian & Phương tiện',
    grammar: [
      {
        pattern: 'Trợ từ địa điểm & di chuyển: へ・で・に・から・まで',
        meaning: 'Đi đâu (へ/に), bằng phương tiện gì / làm ở đâu (で), từ đâu đến đâu (から〜まで)',
        explanation:
          'Nắm chắc phân biệt 3 trợ từ hay nhầm nhất ở N5: へ chỉ hướng di chuyển, で chỉ phương tiện hoặc địa điểm diễn ra hành động, に chỉ mốc thời gian cụ thể hoặc vị trí tồn tại (います・あります).',
        examples: [
          {
            japanese: '毎日自転車で学校へ行きます。',
            reading: 'まいにち じてんしゃで がっこうへ いきます。',
            vietnamese: 'Hàng ngày tôi đi đến trường bằng xe đạp.',
          },
          {
            japanese: '銀行は9時から3時までです。',
            reading: 'ぎんこうは くじから さんじまでです。',
            vietnamese: 'Ngân hàng làm việc từ 9 giờ đến 3 giờ.',
          },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Bảng tổng hợp Trợ từ N5 cốt lõi',
        headers: ['Trợ từ', 'Chức năng chính & Ví dụ'],
        rows: [
          ['は (wa)', 'Chủ đề câu: 私は学生です。'],
          ['が', 'Chủ ngữ / tồn tại / thích-ghét / năng lực: 部屋に猫がいます。'],
          ['を (o)', 'Tân ngữ trực tiếp / nơi rời khỏi: ご飯を食べます / 家を出ます。'],
          ['に', 'Thời điểm (7時に), điểm đến (日本に行く), vị trí tồn tại (机の上にある)'],
          ['で', 'Nơi hành động (図書館で勉強する), phương tiện (バスで), nguyên nhân'],
          ['へ (e)', 'Phương hướng di chuyển: 駅へ行きます。'],
          ['と / や', 'Cùng với (友達と) / Liệt kê đủ (AとB) vs Liệt kê tiêu biểu (AやBなど)'],
          ['から / まで', 'Từ ~ đến ~ (thời gian & địa điểm): 月曜日から金曜日まで'],
        ],
      },
    ],
  },

  3: {
    title: 'Bài 3',
    subtitle: 'Danh từ N5 (Phần 3) — Đồ vật, Ẩm thực & Đời sống',
    grammar: [
      {
        pattern: 'Hệ thống chỉ thị từ こそあど (これ・それ・あれ・どれ)',
        meaning: 'Cái này / Cái đó / Cái kia / Cái nào',
        explanation:
          'Nhóm こ gần người nói, そ gần người nghe, あ xa cả hai người, ど dùng để hỏi. Phân biệt nhóm đứng độc lập (これ・ここ) với nhóm bắt buộc đi kèm danh từ (このN・そのN).',
        examples: [
          {
            japanese: 'この辞書は私のです。',
            reading: 'この じしょは わたしのです。',
            vietnamese: 'Quyển từ điển này là của tôi.',
          },
          {
            japanese: 'すみません、お手洗いはどちらですか。',
            reading: 'すみません、おてあらいは どちらですか。',
            vietnamese: 'Xin lỗi, nhà vệ sinh ở phía nào ạ?',
          },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Bảng toàn tập Chỉ thị từ こそあど (N5)',
        headers: ['Nhóm', 'こ (Gần nói) | そ (Gần nghe) | あ (Xa cả 2) | ど (Hỏi)'],
        rows: [
          ['Đồ vật (độc lập)', 'これ | それ | あれ | どれ'],
          ['Bổ nghĩa Danh từ (+ N)', 'この N | その N | あの N | どの N'],
          ['Địa điểm', 'ここ | そこ | あそこ | どこ'],
          ['Phương hướng / Lịch sự', 'こちら | そちら | あちら | どちら'],
        ],
      },
    ],
  },

  4: {
    title: 'Bài 4',
    subtitle: 'Danh từ N5 (Phần 4) — Học tập, Thiên nhiên & Giao tiếp',
    grammar: [
      {
        pattern: 'So sánh hơn (A は B より…) & So sánh nhất (〜の中で…が一番)',
        meaning: 'A hơn B / Trong phạm vi ~ thì ~ nhất',
        explanation:
          'Dùng より đặt sau đối tượng làm mốc so sánh. Khi hỏi lựa chọn giữa 2 vật dùng どちら (のほうが); hỏi trong 3 vật trở lên dùng 何/だれ/どこ/いつ + が一番.',
        examples: [
          {
            japanese: '日本料理の中で寿司が一番好きです。',
            reading: 'にほんりょうりの なかで すしが いちばん すきです。',
            vietnamese: 'Trong các món ăn Nhật, tôi thích sushi nhất.',
          },
          {
            japanese: '東京は大阪より大きいです。',
            reading: 'とうきょうは おおさかより おおきいです。',
            vietnamese: 'Tokyo lớn hơn Osaka.',
          },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Mẫu câu So sánh & Hỏi lựa chọn N5',
        headers: ['Mẫu câu', 'Ý nghĩa'],
        rows: [
          ['A は B より Adj です', 'A thì [Adj] hơn B'],
          ['A と B と どちらが Adj ですか', 'Giữa A và B cái nào [Adj] hơn?'],
          ['A のほうが (B より) Adj です', 'Phía A thì [Adj] hơn'],
          ['[Phạm vi] の中で N が一番 Adj です', 'Trong [phạm vi], N là [Adj] nhất'],
        ],
      },
    ],
  },

  5: {
    title: 'Bài 5',
    subtitle: 'Động từ N5 (Phần 1) — Sinh hoạt, Học tập & Phân loại 3 nhóm động từ',
    grammar: [
      {
        pattern: 'Phân loại 3 nhóm Động từ (I / II / III)',
        meaning: 'Nền tảng bắt buộc để chia mọi thể động từ tiếng Nhật',
        explanation:
          'Nhóm III: します (する) và きます (来る). Nhóm II: âm trước ます thuộc cột い (nhưng có gốc cột え như たべます, ねます) hoặc một số động từ đặc biệt 1 âm tiết như みます, います, おきます, かります, あびます, おります. Nhóm I: tất cả động từ còn lại có âm trước ます thuộc cột い.',
        examples: [
          {
            japanese: 'ここで写真を撮ってもいいですか。',
            reading: 'ここで しゃしんを とっても いいですか。',
            vietnamese: 'Tôi chụp ảnh ở đây có được không ạ?',
          },
          {
            japanese: '毎日日本語を勉強しなければなりません。',
            reading: 'まいにち にほんごを べんきょうしなければ なりません。',
            vietnamese: 'Hàng ngày tôi phải học tiếng Nhật.',
          },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Bảng chia thể Động từ Nhóm I (Thể て / た / ない / 辞書形)',
        headers: ['Đuôi trước ます', 'Thể て  |  Thể た  |  Thể ない  |  Thể Từ điển'],
        rows: [
          ['い・ち・り', '〜って  |  〜った  |  わ・た・らない  |  う・つ・る'],
          ['み・び・に', '〜んで  |  〜んだ  |  ま・ば・なない  |  む・ぶ・ぬ'],
          ['き (Riêng いきます → いって ★)', '〜いて  |  〜いた  |  かない  |  く'],
          ['ぎ', '〜いで  |  〜いだ  |  がない  |  ぐ'],
          ['し', '〜して  |  〜した  |  さない  |  す'],
          ['Nhóm II (bỏ ます)', '〜て  |  〜た  |  〜ない  |  〜る'],
          ['Nhóm III (します / きます)', 'して・きて  |  した・きた  |  しない・こない  |  する・くる'],
        ],
      },
    ],
  },

  6: {
    title: 'Bài 6',
    subtitle: 'Động từ N5 (Phần 2) — Di chuyển, Tự động từ & Tha động từ',
    grammar: [
      {
        pattern: 'Phân biệt Tự động từ (自動詞) và Tha động từ (他動詞)',
        meaning: 'Tự nó xảy ra (N が + Tự động từ) vs Con người tác động (N を + Tha động từ)',
        explanation:
          'Tổng hợp từ tài liệu Tự động từ & Tha động từ: Tha động từ đi với trợ từ を để chỉ hành động có chủ đích của con người (ドアを開けます = mở cửa); Tự động từ đi với trợ từ が để miêu tả trạng thái tự nhiên hoặc kết quả (ドアが開きます / 開いています = cửa mở / đang mở).',
        note: 'Mẹo nhận diện nhanh: Đuôi 〜す thường là Tha động từ (けす, だす, なおす); Đuôi 〜ある thường là Tự động từ (しまる, はじまる, とまる, あがる).',
        examples: [
          {
            japanese: '電気をつけました。→ 電気がついています。',
            reading: 'でんきを つけました。→ でんきが ついています。',
            vietnamese: 'Tôi đã bật đèn. → Đèn đang bật.',
          },
          {
            japanese: '窓が閉まっていますから、開けましょう。',
            reading: 'まどが しまっていますから、あけましょう。',
            vietnamese: 'Vì cửa sổ đang đóng nên hãy mở ra nhé.',
          },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Bảng các cặp Tự động từ (が) & Tha động từ (を) cốt lõi N5–N4',
        headers: ['Tự động từ (が — tự xảy ra)', 'Tha động từ (を — có người tác động) & Nghĩa'],
        rows: [
          ['開く (あく)', '開ける (あける) — Mở'],
          ['閉まる (しまる)', '閉める (しめる) — Đóng'],
          ['つく', 'つける — Bật (đèn, điều hòa)'],
          ['消える (きえる)', '消す (けす) — Tắt (đèn, lửa)'],
          ['始まる (はじまる)', '始める (はじめる) — Bắt đầu'],
          ['終わる (おわる)', '終える (おえる) — Kết thúc'],
          ['入る (はいる)', '入れる (いれる) — Vào / Cho vào'],
          ['出る (でる)', '出す (だす) — Ra / Lấy ra, nộp'],
          ['止まる (とまる)', '止める (とめる) — Dừng lại / Làm dừng'],
          ['壊れる (こわれる)', '壊す (こわす) — Hỏng / Làm hỏng'],
          ['落ちる (おちる)', '落とす (おとす) — Rơi / Làm rơi'],
          ['並ぶ (ならぶ)', '並べる (ならべる) — Xếp hàng / Sắp xếp'],
        ],
      },
    ],
  },

  7: {
    title: 'Bài 7',
    subtitle: 'Tính từ N5 (い & な) — Đầy đủ 77 Tính từ sơ cấp & Quy tắc chia thể',
    grammar: [
      {
        pattern: 'Chia thể Tính từ đuôi い và Tính từ đuôi な',
        meaning: 'Cách chia Khẳng định, Phủ định, Quá khứ, Bổ nghĩa danh từ & Nối câu',
        explanation:
          'Tính từ đuôi い đổi trực tiếp đuôi い (くない / かった / くなかった / くて). Ngoại lệ đặc biệt: いい (tốt) đổi theo gốc よい → よくない / よかった / よくなかった. Tính từ đuôi な chia giống hệt Danh từ (じゃありません / でした / じゃありませんでした), khi đứng trước danh từ phải thêm な.',
        note: 'Cẩn thận các tính từ đuôi な nhưng kết thúc bằng chữ い: きれい(な), ゆうめい(な), きらい(な)!',
        examples: [
          {
            japanese: '昨日のテストはあまり難しくなかったです。',
            reading: 'きのうの テストは あまり むずかしくなかったです。',
            vietnamese: 'Bài kiểm tra hôm qua không khó lắm.',
          },
          {
            japanese: 'この町は静かできれいな町です。',
            reading: 'この まちは しずかで きれいな まちです。',
            vietnamese: 'Thành phố này yên tĩnh và đẹp.',
          },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Bảng tổng hợp chia thể Tính từ い & Tính từ な',
        headers: ['Dạng chia', 'Tính từ い (高い)  |  Tính từ な (静か)'],
        rows: [
          ['Hiện tại khẳng định', '高いです  |  静かです'],
          ['Hiện tại phủ định', '高くないです  |  静かじゃありません'],
          ['Quá khứ khẳng định', '高かったです  |  静かでした'],
          ['Quá khứ phủ định', '高くなかったです  |  静かじゃありませんでした'],
          ['Bổ nghĩa Danh từ', '高い車  |  静かな町'],
          ['Nối 2 tính từ (và)', '高くて〜  |  静かで〜'],
          ['Bổ nghĩa Động từ (Trạng từ)', '高く + V (速く走る)  |  静かに + V (静かに話す)'],
        ],
      },
    ],
  },

  8: {
    title: 'Bài 8',
    subtitle: 'Phó từ & Từ chỉ mức độ — 189 Phó từ thông dụng (Mimi Kara & N5–N4)',
    grammar: [
      {
        pattern: 'Phó từ đi với câu Khẳng định vs Phó từ đi với câu Phủ định',
        meaning: 'Quy tắc kết hợp phó từ cực hay xuất hiện trong đề thi JLPT',
        explanation:
          'Trong tiếng Nhật, nhiều phó từ bắt buộc đi với đuôi câu cố định: あまり / ぜんぜん / めったに / 決して bắt buộc đi với thể Phủ định (〜ません / 〜ない); trong khi とても / 非常に / たいへん / かなり / ずいぶん đi với Khẳng định.',
        examples: [
          {
            japanese: '日本語がぜんぜん分かりません。',
            reading: 'にほんごが ぜんぜん わかりません。',
            vietnamese: 'Tôi hoàn toàn không hiểu tiếng Nhật.',
          },
          {
            japanese: '今年の夏はかなり暑いですね。',
            reading: 'ことしの なつは かなり あついですね。',
            vietnamese: 'Mùa hè năm nay khá là nóng nhỉ.',
          },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Phân loại 5 nhóm Phó từ cốt lõi cần thuộc lòng',
        headers: ['Nhóm phó từ', 'Các từ tiêu biểu'],
        rows: [
          ['Mức độ (Khẳng định)', '非常に (rất), たいへん (cực kỳ), とても (rất), かなり / ずいぶん (khá), 結構 (khá/đủ), もっと (hơn nữa)'],
          ['Mức độ (Phủ định ★)', 'あまり〜ない (không ~ lắm), ぜんぜん〜ない (hoàn toàn không), 少しも〜ない (chút cũng không)'],
          ['Tần suất (Từ 100% → 0%)', 'いつも (luôn luôn) → たいてい (thường) → よく (hay) → 時々 (thỉnh thoảng) → たまに (đôi khi) → めったに〜ない'],
          ['Số lượng / Hoàn thành', 'ほとんど (hầu như), だいたい (đại khái), すっかり (hoàn toàn), いっぱい (đầy), ぴったり (vừa vặn)'],
          ['Thời gian / Phỏng đoán', 'もう (đã/sắp), まだ (vẫn/chưa), もうすぐ (sắp), たぶん (có lẽ), きっと (chắc chắn), ぜひ (nhất định)'],
        ],
      },
    ],
  },

  9: {
    title: 'Bài 9',
    subtitle: 'Từ láy Tượng thanh & Tượng hình (オノマトペ) — 64 Từ láy thực tế',
    grammar: [
      {
        pattern: 'Cách dùng Từ láy (オノマトペ) trong câu tiếng Nhật',
        meaning: 'Làm câu nói tự nhiên, sinh động như người bản xứ',
        explanation:
          'Từ láy tiếng Nhật (gồm Giongo — tượng thanh và Gitaigo — tượng hình) thường dùng ở 3 cấu trúc: (1) Đứng trực tiếp trước động từ làm phó từ (ぺらぺら話す = nói lưu loát); (2) Đi với する thành động từ trạng thái (わくわくする = háo hức, うとうとする = ngủ gật); (3) Đi với になる / になった để tả kết quả (びしょびしょになった = ướt sũng, ぼろぼろになった = rách tơi tả).',
        examples: [
          {
            japanese: 'お腹がぺこぺこです。早く食べましょう！',
            reading: 'おなかが ぺこぺこです。はやく たべましょう！',
            vietnamese: 'Bụng đói meo rồi. Ăn nhanh thôi!',
          },
          {
            japanese: '彼女は日本語がぺらぺらです。',
            reading: 'かのじょは にほんごが ぺらぺらです。',
            vietnamese: 'Cô ấy nói tiếng Nhật lưu loát lắm.',
          },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Mẹo phân loại Từ láy giao tiếp hay gặp nhất',
        headers: ['Chủ đề', 'Từ láy tiêu biểu'],
        rows: [
          ['Cảm xúc & Tâm trạng', 'わくわく (háo hức), どきどき (hồi hộp), いらいら (bực bội), そわそわ (bồn chồn), はらはら (lo lắng)'],
          ['Trạng thái cơ thể', 'ぺこぺこ (đói meo), うとうと (ngủ gật), ふらふら (chóng mặt), ぐっすり (ngủ say), へとへと (kiệt sức)'],
          ['Tốc độ & Hành động', 'ぺらぺら (lưu loát), すらすら (trôi chảy), のろのろ (chậm như sên), ぶらぶら (đi dạo quanh quẩn)'],
          ['Tình trạng đồ vật', 'ぴかぴか (sáng bóng), ぼろぼろ (tơi tả), びしょびしょ (ướt sũng), ぎりぎり (sát nút)'],
        ],
      },
    ],
  },

  10: {
    title: 'Bài 10',
    subtitle: 'Cách đếm tiếng Nhật (1→10) & Khái quát Kanji cơ bản (Cẩm nang tra cứu)',
    grammar: [
      {
        pattern: 'Bảng cách đếm tiếng Nhật chuẩn (Đếm tiếng nhật.pdf)',
        meaning: 'Tổng hợp 8 lượng từ cốt lõi từ 1 đến 10: 人・個・本・枚・冊・匹・羽・分',
        explanation:
          'Từ bảng かぞえかたひょう trong bộ tài liệu N5: nắm chắc 3 nhóm biến âm chính — Nhóm H (本・匹・分) biến âm ở 1, 3, 6, 8, 10; Nhóm K/S (個・冊) biến âm ngắt っ ở 1, 6/8, 10; Nhóm không biến âm (枚・羽). Riêng đếm người (人) đặc biệt ở 1 (ひとり), 2 (ふたり), 4 (よにん).',
        examples: [
          {
            japanese: '鳥が三羽飛んでいます。',
            reading: 'とりが さんわ とんでいます。',
            vietnamese: 'Có 3 con chim đang bay.',
          },
          {
            japanese: '鉛筆を一本とノートを二冊買いました。',
            reading: 'えんぴつを いっぽんと ノートを にさつ かいました。',
            vietnamese: 'Tôi đã mua 1 cây bút chì và 2 quyển vở.',
          },
        ],
      },
      {
        pattern: 'Khái quát về Kanji: Vai trò, 7 Quy tắc viết, Âm On/Kun & Bộ thủ',
        meaning: 'Tổng hợp trọn bộ slide "Khái quát về Kanji cần biết"',
        explanation:
          'Kanji (漢字) là chữ tượng hình du nhập từ Trung Quốc vào thế kỷ 5–6 SCN (JLPT N5: ~100 chữ, N4: ~250 chữ, N3: ~500 chữ). Vai trò lớn nhất là giúp câu dễ đọc và phân biệt từ đồng âm như 花 (hoa) vs 鼻 (mũi), 橋 (cầu) vs 箸 (đũa). Mỗi chữ Kanji có 2 cách đọc: Âm Kun (訓読み — thuần Nhật, thường đứng một mình hoặc kèm Hiragana như 読む・先) và Âm On (音読み — Hán Nhật, dùng cho từ ghép như 読者・先生).',
        note: 'Học Kanji hiệu quả nhất thông qua 214 Bộ thủ (60 bộ thủ cơ bản), ví dụ Bộ Ngôn (言) liên quan đến lời nói: 話 (Thoại), 語 (Ngữ), 計 (Kế).',
        examples: [
          {
            japanese: '母は花が好きです。',
            reading: 'ははは はなが すきです。',
            vietnamese: 'Mẹ tôi thích hoa. (Dùng Kanji giúp tách nghĩa rõ ràng thay vì viết toàn Hiragana).',
          },
          {
            japanese: '先 (さき) → 先生 (せんせい)',
            reading: 'さき → せんせい',
            vietnamese: 'Minh họa Âm Kun (さき) khi đứng riêng và Âm On (せん) khi ghép từ.',
          },
        ],
      },
    ],
    grammarExtras: [
      {
        title: 'Bảng 8 cách đếm tiếng Nhật đầy đủ 1 → 10 (Đếm tiếng nhật.pdf)',
        headers: ['Lượng từ', '1・2・3・4・5  |  6・7・8・9・10'],
        rows: [
          ['～人 (Người)', 'ひとり★・ふたり★・さんにん・よにん★・ごにん  |  ろくにん・ななにん・はちにん・きゅうにん・じゅうにん'],
          ['～個 (Vật nhỏ)', 'いっこ★・にこ・さんこ・よんこ・ごこ  |  ろっこ★・ななこ・はっこ★・きゅうこ・じっこ★'],
          ['～本 (Vật dài)', 'いっぽん★・にほん・さんぼん★・よんほん・ごほん  |  ろっぽん★・ななほん・はっぽん★・きゅうほん・じっぽん★'],
          ['～枚 (Vật mỏng)', 'いちまい・にまい・さんまい・よんまい・ごまい  |  ろくまい・ななまい・はちまい・きゅうまい・じゅうまい'],
          ['～冊 (Sách/vở)', 'いっさつ★・にさつ・さんさつ・よんさつ・ごさつ  |  ろくさつ・ななさつ・はっさつ★・きゅうさつ・じっさつ★'],
          ['～匹 (Thú nhỏ)', 'いっぴき★・にひき・さんびき★・よんひき・ごひき  |  ろっぴき★・ななひき・はっぴき★・きゅうひき・じっぴき★'],
          ['～羽 (Chim/thỏ)', 'いちわ・にわ・さんわ・よんわ・ごわ  |  ろくわ・ななわ・はちわ・きゅうわ・じゅうわ'],
          ['～分 (Phút)', 'いっぷん★・にふん・さんぷん★・よんぷん★・ごふん  |  ろっぷん★・ななふん・はっぷん★・きゅうふん・じっぷん★'],
        ],
      },
      {
        title: '7 Quy tắc viết chữ Kanji chuẩn (Khái quát về Kanji cần biết)',
        headers: ['Quy tắc', 'Nguyên tắc viết nét'],
        rows: [
          ['1. Thứ tự tổng quát', 'Từ trên xuống dưới, từ trái sang phải.'],
          ['2. Ngang & Dọc', 'Các nét ngang viết trước, các nét dọc viết sau.'],
          ['3. Nét xuyên', 'Các nét sổ thẳng và nét xuyên ngang được viết sau cùng.'],
          ['4. Nét xiên', 'Nét xiên sang trái (phẩy) viết trước, nét xiên sang phải (mác) viết sau.'],
          ['5. Chữ đối xứng', 'Viết phần giữa trước đối với các chữ Kanji đối xứng hai bên.'],
          ['6. Phần bao quanh', 'Phần bao ngoài viết trước, bên trong viết sau (nét sổ trái trước, nét đóng đáy sau cùng).'],
          ['7. Nét chấm nhỏ', 'Các nét chấm nhỏ (丶) luôn được viết sau cùng.'],
        ],
      },
    ],
    kaiwa: {
      title: '漢字と数え方の復習',
      titleVi: 'Ôn tập Kanji & cách đếm trong lớp N5',
      context: 'Hai học viên trao đổi mẹo nhớ Kanji theo bộ thủ và cách đếm vật.',
      lines: [
        {
          speaker: 'ミン',
          japanese: '漢字の勉強はどうですか。難しくないですか。',
          reading: 'かんじの べんきょうは どうですか。むずかしくないですか。',
          vietnamese: 'Việc học Kanji thế nào rồi? Không khó chứ?',
        },
        {
          speaker: 'ラン',
          japanese: '最初は大変でしたが、部首で覚えると分かりやすいですよ。',
          reading: 'さいしょは たいへんでしたが、ぶしゅで おぼえると わかりやすいですよ。',
          vietnamese: 'Lúc đầu cũng vất vả lắm, nhưng nhớ theo bộ thủ thì dễ hiểu lắm đấy.',
        },
        {
          speaker: 'ミン',
          japanese: 'いいですね！この漢字の本を二冊とペンを三本買いました。一緒に頑張りましょう。',
          reading: 'いいですね！この かんじの ほんを にさつと ペンを さんぼん かいました。いっしょに がんばりましょう。',
          vietnamese: 'Hay quá! Mình đã mua 2 quyển sách Kanji này và 3 cây bút. Cùng cố gắng nhé!',
        },
      ],
    },
  },
}
