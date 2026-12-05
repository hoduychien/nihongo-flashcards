import type { GrammarExtraTable } from '../../../types/vocab'

/**
 * Bảng tổng hợp & phân biệt nhanh cho các bài Minna no Nihongo N5
 * (bổ sung cho các bài chưa có bảng chia thể ở Bài 14, 17, 18, 19, 20).
 */
export const MINNA_EXTRA_TABLES: Record<number, GrammarExtraTable[]> = {
  1: [
    {
      title: 'Tổng hợp cấu trúc Danh từ & Trợ từ trọng tâm (Bài 1)',
      headers: ['Mẫu câu / Trợ từ', 'Cách dùng & Lưu ý'],
      rows: [
        ['N1 は N2 です / じゃありません', 'Khẳng định / Phủ định (は đọc là "wa").'],
        ['N1 も N2 です', 'Thay は bằng も khi có chung đặc điểm ("cũng").'],
        ['N1 の N2', 'N1 bổ nghĩa sở hữu / tổ chức cho N2 (IMCの しゃいん).'],
        ['～さん / どなた / だれ', 'KHÔNG gắn さん sau tên bản thân. どなた lịch sự hơn だれ.'],
      ],
    },
  ],
  2: [
    {
      title: 'Phân biệt これ・それ・あれ vs この・その・あの (Bài 2)',
      headers: ['Nhóm đại từ', 'Quy tắc đứng trong câu'],
      rows: [
        ['これ / それ / あれ', 'Đứng ĐỘC LẬP làm chủ ngữ (これは ほんです).'],
        ['この N / その N / あの N', 'BẮT BUỘC có danh từ N đi kèm phía sau (このほんは わたしのです).'],
        ['そうです / そうじゃありません', 'Trả lời nhanh câu hỏi xác nhận danh từ (Vâng đúng vậy / Không phải).'],
        ['N1 の N2 (Sở hữu / Chủ đề)', 'わたしの ほん (của tôi) / にほんごの ほん (sách về tiếng Nhật).'],
      ],
    },
  ],
  3: [
    {
      title: 'Phân biệt ここ・そこ・あそこ vs こちら・そちら・あちら (Bài 3)',
      headers: ['Nhóm từ chỉ địa điểm', 'Mức độ lịch sự & Hỏi'],
      rows: [
        ['ここ / そこ / あそこ / どこ', 'Thông thường — chỉ vị trí (トイレは あそこです).'],
        ['こちら / そちら / あちら / どちら', 'Lịch sự hơn — dùng cho địa điểm, phương hướng, tên công ty/đất nước.'],
        ['お国 / お仕事 / お名前', 'Thêm tiền tố お thể hiện sự lịch sự với người nghe.'],
        ['いくらですか', 'Hỏi giá tiền (このとけいは いくらですか).'],
      ],
    },
  ],
  4: [
    {
      title: 'Phân biệt dùng 「に」 hay KHÔNG dùng 「に」 với thời gian (Bài 4)',
      headers: ['Loại thời gian', 'Trợ từ & Ví dụ'],
      rows: [
        ['Giờ, thứ, ngày cụ thể (6じ, にちようび)', 'CÓ 「に」 → 6じに おきます / にちようびに やすみます.'],
        ['いま / きょう / あした / きのう / まいにち', 'KHÔNG có 「に」 → あした はたらきます.'],
        ['～から ～まで', 'Từ… đến… (9じから 5じまで はたらきます).'],
        ['4 thể động từ Vます', 'ます (hiện tại) / ません (phủ định) / ました (quá khứ) / ませんでした.'],
      ],
    },
  ],
  5: [
    {
      title: 'Phân biệt trợ từ di chuyển へ・で・と (Bài 5)',
      headers: ['Trợ từ', 'Chức năng & Ví dụ'],
      rows: [
        ['[Địa điểm] へ 行きます / 来ます / 帰ります', 'Chỉ hướng đi tới đâu (にほんへ 行きます).'],
        ['[Phương tiện] で 行きます', 'Đi bằng phương tiện gì (でんしゃで 行きます). Riêng đi bộ: あるいて ★.'],
        ['[Người] と 行きます', 'Đi cùng với ai (ともだちと 行きます). Một mình: ひとりで ★.'],
        ['いつ (Khi nào)', 'KHÔNG dùng 「に」 sau いつ → いつ にほんへ 来ましたか.'],
      ],
    },
  ],
  6: [
    {
      title: 'Phân biệt trợ từ を・で & Mẫu rủ rê (Bài 6)',
      headers: ['Mẫu câu / Trợ từ', 'Chức năng & Lưu ý'],
      rows: [
        ['N を Vます', 'Trợ từ を đánh dấu tân ngữ chịu tác động (ごはんを たべます).'],
        ['[Địa điểm] で Vます', 'Trợ từ で chỉ nơi DIỄN RA hành động (えきで しんぶんを かいます).'],
        ['いっしょに Vませんか', 'Rủ rê lịch sự ("Cùng làm V nhé?").'],
        ['Vましょう', 'Đề nghị / đồng ý tích cực ("Cùng làm V nào!").'],
      ],
    },
  ],
  7: [
    {
      title: 'Phân biệt 「で」 (Công cụ) & Cho–Nhận あげます / もらいます (Bài 7)',
      headers: ['Mẫu câu', 'Ý nghĩa & Trợ từ chuẩn'],
      rows: [
        ['[Công cụ / Ngôn ngữ] で Vます', 'Bằng công cụ / ngôn ngữ nào (はしで たべます / にほんごで かきます).'],
        ['[Người nhận] に N を あげます', 'Tặng/cho ai cái gì (わたしは ともだちに はなを あげました).'],
        ['[Người cho] に/から N を もらいます', 'Nhận cái gì từ ai (ちちに とけいを もらいました).'],
        ['もう Vました / まだです', 'Đã làm rồi / Vẫn chưa làm.'],
      ],
    },
  ],
  8: [
    {
      title: 'Phân biệt Tính từ đuôi い vs Tính từ đuôi な (Bài 8)',
      headers: ['Dạng sử dụng', 'Tính từ い (おおきい)  |  Tính từ な (しずか / きれい★)'],
      rows: [
        ['Khẳng định', 'おおきいです  |  しずかです'],
        ['Phủ định', 'おおきくないです (いい → よくない★)  |  しずかじゃありません'],
        ['Đứng trước Danh từ', 'おおきい いえ (giữ い)  |  しずかな まち (thêm な★)'],
        ['Nối tương phản ～が、～', 'たかいですが、おいしいです (Đắt nhưng mà ngon).'],
      ],
    },
  ],
  9: [
    {
      title: 'Trợ từ 「が」 (Sở thích / Năng lực) & Thang phó từ mức độ (Bài 9)',
      headers: ['Nhóm ngữ pháp', 'Quy tắc chuẩn'],
      rows: [
        ['N が すき / きらい / じょうず / へた / わかります', 'LUÔN dùng trợ từ 「が」 (KHÔNG dùng を).'],
        ['よく / だいたい / すこし', 'Đi với thể KHẲNG ĐỊNH (にほんごが すこし わかります).'],
        ['あまり / ぜんぜん', 'BẮT BUỘC đi với thể PHỦ ĐỊNH ★ (あまり わかりません).'],
        ['[Lý do] から、[Kết quả]', 'Vì [Lý do] nên [Kết quả] (じかんが ありませんから、タクシーで 行きます).'],
      ],
    },
  ],
  10: [
    {
      title: 'Phân biệt 「あります」 vs 「います」 & Trợ từ 「に」 (Bài 10)',
      headers: ['Mẫu câu', 'Đối tượng & Lưu ý'],
      rows: [
        ['[Nơi] に N が あります', 'Đồ vật, cây cối, công trình (つくえの うえに ほんが あります).'],
        ['[Nơi] に N が います', 'Người, động vật (きょうしつに せんせいが います).'],
        ['N1 は N2 の [Vị trí] に あります/います', 'Nhấn mạnh vị trí của N1 (ねこは いすの したに います).'],
        ['N1 や N2 など', 'Liệt kê mang tính đại diện ("N1, N2 và những thứ khác nữa").'],
      ],
    },
  ],
  11: [
    {
      title: 'Lượng từ & Khoảng thời gian (Bài 11)',
      headers: ['Mẫu câu', 'Cách dùng & Lưu ý'],
      rows: [
        ['Vị trí lượng từ trong câu', 'Đứng NGAY TRƯỚC động từ, KHÔNG thêm trợ từ sau lượng từ (りんごを よっつ かいました).'],
        ['[Khoảng thời gian] に [Số lần] Vます', 'Tần suất: 1かげつに 2かい えいがを みます (1 tháng xem phim 2 lần).'],
        ['[Khoảng thời gian] かかります', 'Tốn bao lâu (うちから かいしゃまで 30ぷん かかります).'],
        ['だけ (Chỉ)', 'やすみは にちようびだけです (Ngày nghỉ chỉ có Chủ nhật).'],
      ],
    },
  ],
  12: [
    {
      title: 'Quá khứ Tính từ & Cấu trúc So sánh (Bài 12)',
      headers: ['Mẫu câu', 'Công thức chuẩn'],
      rows: [
        ['Quá khứ Tính từ い / な', 'Aかった / Aくなかった (いい→よかった★)  |  Aな でした / じゃありませんでした'],
        ['So sánh hơn (A は B より…)', 'とうきょうは おおさかより おおきいです (Tokyo lớn hơn Osaka).'],
        ['So sánh 2 đối tượng (どちらが…)', 'サッカーと やきゅうと どちらが すきですか → サッカーの ほうが すきです.'],
        ['So sánh nhất (～で いちばん…)', 'にほんりょうりで すしが いちばん すきです.'],
      ],
    },
  ],
  13: [
    {
      title: 'Phân biệt 「N が ほしい」 vs 「Vたい」 & Mục đích 「に 行きます」 (Bài 13)',
      headers: ['Mẫu câu', 'Nghĩa & Trợ từ chuẩn'],
      rows: [
        ['N が ほしいです', 'Muốn CÓ đồ vật N (カメラが ほしいです).'],
        ['V(bỏ ます) + たいです', 'Muốn LÀM hành động V (にほんへ 行きたいです / すしを・が たべたいです).'],
        ['[Địa điểm] へ [V(bỏ ます) / N] に 行きます', 'Đi tới đâu ĐỂ làm gì (こうべへ えいがを みに 行きます).'],
        ['どこか / なにか', 'Đâu đó / Cái gì đó (なにか のみたいですか).'],
      ],
    },
  ],
  15: [
    {
      title: 'Phân biệt Vても いいです / Vては いけません / Vています (Bài 15)',
      headers: ['Mẫu câu', 'Ý nghĩa & Lưu ý'],
      rows: [
        ['Vても いいですか', 'Xin phép: "Làm V có được không?" (しゃしんを とっても いいですか).'],
        ['Vては いけません', 'Cấm đoán: "Không được làm V" (ここで たばこを すっては いけません).'],
        ['Vています (Trạng thái / Nghề nghiệp)', 'けっこんして います (đã kết hôn) / しって います (biết) / すんで います (đang sống).'],
        ['Phủ định của しっています', 'しりません ★ (KHÔNG dùng しっていません!).'],
      ],
    },
  ],
  16: [
    {
      title: 'Nối câu với Vて, Vてから & Nối tính từ (Bài 16)',
      headers: ['Mẫu câu', 'Ý nghĩa & Cách nối'],
      rows: [
        ['V1て、V2て、V3ます', 'Liệt kê hành động theo trình tự thời gian (おきて、シャワーを あびて、行きます).'],
        ['V1てから、V2ます', 'Sau khi làm xong V1 thì làm V2 (しごとが おわってから、のみに 行きます).'],
        ['N1 は N2 が Aです', 'Mô tả bộ phận/đặc điểm (おおさかは たべものが おいしいです).'],
        ['Nối tính từ (くて / で)', 'Aい → くて (ひろくて、きれい)  |  Aな/N → で (しずかで、べんり).'],
      ],
    },
  ],
  21: [
    {
      title: 'Thể thông thường + と思います / と言います (Bài 21)',
      headers: ['Mẫu câu', 'Cấu trúc & Lưu ý'],
      rows: [
        ['[Thể thông thường] と おもいます', 'Suy đoán / Ý kiến cá nhân (あした あめが ふると おもいます).'],
        ['[Thể thông thường] と いいました', 'Trích dẫn gián tiếp lời nói (ミラーさんは らいしゅう とうきょうへ 行くと いいました).'],
        ['[Thể thông thường] でしょう？', 'Xác nhận sự đồng tình ("...đúng không?").'],
        ['Lưu ý Danh từ / Aな trước と', 'BẮT BUỘC có 「だ」 → べんりだと おもいます / あめだと おもいます ★.'],
      ],
    },
  ],
  22: [
    {
      title: 'Mệnh đề bổ nghĩa cho Danh từ (Bài 22)',
      headers: ['Quy tắc', 'Ví dụ chuẩn'],
      rows: [
        ['Động từ/Tính từ đứng TRƯỚC Danh từ', 'Chia về THỂ THÔNG THƯỜNG (ミラーさんが すんで いる いえ).'],
        ['Chủ ngữ trong mệnh đề bổ nghĩa', 'Đổi 「は」 thành 「が」 ★ (わたしは → わたしが つくった ケーキ).'],
        ['[Vる] じかん / やくそく / ようじ', 'Thời gian / cuộc hẹn / việc bận để làm V (あさごはんを たべる じかんが ありません).'],
      ],
    },
  ],
  23: [
    {
      title: 'Phân biệt 「～とき」 (Khi…) & 「～と」 (Hễ… thì…) (Bài 23)',
      headers: ['Mẫu câu', 'Cách dùng & Lưu ý'],
      rows: [
        ['Vる / Vた / Aい / Aな / Nの + とき', 'Khi… (にほんへ 行く とき = trước khi đi / にほんへ 行った とき = sau khi đã đến).'],
        ['[Thể từ điển / Vない] + と、～', 'Hễ làm A thì tất yếu xảy ra B (このボタンを おすと、おつりが でます).'],
        ['Chỉ đường với 「～と」', 'まっすぐ 行くと、みぎに ぎんこうが あります (Đi thẳng là thấy ngân hàng bên phải).'],
      ],
    },
  ],
  24: [
    {
      title: 'Phân biệt Cho–Nhận hành động: あげます / もらいます / くれます (Bài 24)',
      headers: ['Mẫu câu', 'Hướng hành động (Rất hay thi JLPT N5!)'],
      rows: [
        ['Vて あげます', 'Mình (hoặc A) làm giúp người khác (わたしは ともだちに かさを かして あげました).'],
        ['Vて もらいます', 'Mình nhờ / được người khác làm cho (やまださんに としょかんの でんわばんごうを おしえて もらいました).'],
        ['Vて くれます', 'Người khác chủ động làm cho MÌNH / người nhà mình (ははが セーターを おくって くれました ★).'],
      ],
    },
  ],
  25: [
    {
      title: 'Điều kiện 「～たら」 & Nhượng bộ 「～ても」 (Bài 25)',
      headers: ['Mẫu câu', 'Công thức & Ví dụ'],
      rows: [
        ['Vた + ら / Aかったら / Aな・N だったら', 'Nếu… / Sau khi… (あめが ふったら、行きません / じかんが あったら、テレビを みます).'],
        ['Vても / Aくても / Aな・N でも', 'Dù… cũng… (あめが ふっても、せんたくします / たかくても、かいます).'],
        ['Nếu không làm V (Vなかったら)', 'じかんが なかったら、あした しましょう (Nếu không có thời gian thì để ngày mai).'],
      ],
    },
  ],
}
