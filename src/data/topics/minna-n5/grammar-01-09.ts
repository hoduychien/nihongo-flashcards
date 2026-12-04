import type { LessonGrammarMeta } from './grammar'

export const GRAMMAR_01_09: Record<number, LessonGrammarMeta> = {
  1: {
    title: 'Bài 1',
    subtitle: 'Giới thiệu bản thân & nghề nghiệp',
    grammar: [
      {
        pattern: 'N1 は N2 です',
        meaning: 'N1 là N2',
        explanation:
          'Trợ từ は (đọc là "wa") đánh dấu chủ đề của câu. です đứng cuối câu để biểu thị sự khẳng định và lịch sự đối với người nghe.',
        note: 'Chữ は khi làm trợ từ luôn phát âm là "わ" (wa), không đọc là "ha".',
        examples: [
          {
            japanese: '私はマイク・ミラーです。',
            reading: 'わたしは マイク・ミラーです。',
            vietnamese: 'Tôi là Mike Miller.',
          },
          {
            japanese: 'サントスさんは学生です。',
            reading: 'サントスさんは がくせいです。',
            vietnamese: 'Anh Santos là học sinh.',
          },
        ],
      },
      {
        pattern: 'N1 は N2 じゃありません',
        meaning: 'N1 không phải là N2',
        explanation:
          'Thể phủ định của です là じゃありません (hoặc では ありません trong văn viết/trang trọng). Dùng để phủ nhận N1 là N2.',
        note: 'Trong giao tiếp hàng ngày thường dùng じゃありません; trong phát biểu trang trọng dùng ではありません.',
        examples: [
          {
            japanese: 'ミラーさんは医者じゃありません。',
            reading: 'ミラーさんは いしゃじゃありません。',
            vietnamese: 'Anh Miller không phải là bác sĩ.',
          },
          {
            japanese: '私は日本人ではありません。ベトナム人です。',
            reading: 'わたしは にほんじんではありません。ベトナムじんです。',
            vietnamese: 'Tôi không phải là người Nhật. Tôi là người Việt Nam.',
          },
        ],
      },
      {
        pattern: 'N1 は N2 ですか',
        meaning: 'N1 có phải là N2 không?',
        explanation:
          'Thêm trợ từ nghi vấn か vào cuối câu trần thuật và lên giọng để tạo câu hỏi. Khi trả lời đúng dùng はい、そうです; sai dùng いいえ、ちがいます.',
        note: 'Trong tiếng Nhật chuẩn, cuối câu có か vẫn dùng dấu chấm tròn 「。」 chứ không bắt buộc dấu "?".',
        examples: [
          {
            japanese: 'ミラーさんは会社員ですか。はい、会社員です。',
            reading: 'ミラーさんは かいしゃいんですか。はい、かいしゃいんです。',
            vietnamese: 'Anh Miller có phải nhân viên công ty không? Vâng, là nhân viên công ty.',
          },
          {
            japanese: 'あの方はどなたですか。IMCのワットさんです。',
            reading: 'あのかたは どなたですか。IMCの ワットさんです。',
            vietnamese: 'Vị kia là ai vậy? Là thầy Watt của IMC.',
          },
        ],
      },
      {
        pattern: 'N1 も N2 です',
        meaning: 'N1 cũng là N2',
        explanation:
          'Trợ từ も thay thế cho は khi danh từ N1 có chung đặc điểm, nghề nghiệp hoặc quốc tịch giống với câu đã nói trước đó.',
        examples: [
          {
            japanese: 'ミラーさんは会社員です。グプタさんも会社員です。',
            reading: 'ミラーさんは かいしゃいんです。グプタさんも かいしゃいんです。',
            vietnamese: 'Anh Miller là nhân viên công ty. Anh Gupta cũng là nhân viên công ty.',
          },
          {
            japanese: '私もベトナムの留学生です。',
            reading: 'わたしも ベトナムの りゅうがくせいです。',
            vietnamese: 'Tôi cũng là du học sinh Việt Nam.',
          },
        ],
      },
      {
        pattern: 'N1 の N2',
        meaning: 'N2 của N1 (thuộc về tổ chức/đơn vị)',
        explanation:
          'Trợ từ の nối hai danh từ, trong đó N1 bổ nghĩa/xác định nơi trực thuộc, tổ chức hoặc sở hữu cho danh từ chính N2 đứng sau.',
        examples: [
          {
            japanese: 'ミラーさんはIMCの社員です。',
            reading: 'ミラーさんは IMCの しゃいんです。',
            vietnamese: 'Anh Miller là nhân viên của công ty IMC.',
          },
          {
            japanese: '私は桜大学の学生です。',
            reading: 'わたしは さくらだいがくの がくせいです。',
            vietnamese: 'Tôi là sinh viên của trường Đại học Sakura.',
          },
        ],
      },
      {
        pattern: '～さん / ～ちゃん',
        meaning: 'Anh/chị/ông/bà ～ (kính ngữ sau tên)',
        explanation:
          'Thêm さん vào sau họ hoặc tên người khác để tỏ lòng tôn trọng. Với trẻ em dùng ちゃん.',
        note: 'Tuyệt đối KHÔNG thêm さん sau tên của chính bản thân mình.',
        examples: [
          {
            japanese: 'あの方は山田さんです。',
            reading: 'あのかたは やまださんです。',
            vietnamese: 'Vị kia là anh Yamada.',
          },
          {
            japanese: 'テレサちゃんは何歳ですか。9歳です。',
            reading: 'テレサちゃんは なんさいですか。きゅうさいです。',
            vietnamese: 'Bé Teresa mấy tuổi rồi? 9 tuổi ạ.',
          },
        ],
      },
    ],
  },
  2: {
    title: 'Bài 2',
    subtitle: 'Đồ vật quanh ta (これ・それ・あれ)',
    grammar: [
      {
        pattern: 'これ / それ / あれ は N です',
        meaning: 'Cái này / cái đó / cái kia là N',
        explanation:
          'Đại từ chỉ định dùng cho đồ vật, đứng độc lập làm chủ ngữ. これ: gần người nói; それ: gần người nghe; あれ: xa cả hai người.',
        examples: [
          {
            japanese: 'これは辞書です。',
            reading: 'これは じしょです。',
            vietnamese: 'Cái này là quyển từ điển.',
          },
          {
            japanese: 'あれは私のかさです。',
            reading: 'あれは わたしの かさです。',
            vietnamese: 'Cái kia là cái ô của tôi.',
          },
        ],
      },
      {
        pattern: 'この N / その N / あの N',
        meaning: 'N này / N đó / N kia',
        explanation:
          'Khác với これ/それ/あれ đứng một mình, この/その/あの BẮT BUỘC phải có danh từ N đi ngay phía sau để bổ nghĩa.',
        examples: [
          {
            japanese: 'この本は私のです。',
            reading: 'このほんは わたしのです。',
            vietnamese: 'Quyển sách này là của tôi.',
          },
          {
            japanese: 'あの方はどなたですか。',
            reading: 'あのかたは どなたですか。',
            vietnamese: 'Vị kia là ai vậy?',
          },
        ],
      },
      {
        pattern: 'そうです / そうじゃありません',
        meaning: 'Đúng vậy / Không phải vậy',
        explanation:
          'Dùng để trả lời nhanh câu hỏi xác nhận (Câu hỏi danh từ) mà không cần lặp lại toàn bộ danh từ trong câu hỏi.',
        note: 'Có thể dùng いいえ、違います (chigaimasu) mang nghĩa "Không, nhầm rồi / không phải".',
        examples: [
          {
            japanese: 'それはテレホンカードですか。はい、そうです。',
            reading: 'それは テレホンカードですか。はい、そうです。',
            vietnamese: 'Đó là thẻ điện thoại phải không? Vâng, đúng vậy.',
          },
          {
            japanese: 'それは手帳ですか。いいえ、そうじゃありません。ノートです。',
            reading: 'それは てちょうですか。いいえ、そうじゃありません。ノートです。',
            vietnamese: 'Đó là sổ tay à? Không, không phải vậy. Là quyển vở.',
          },
        ],
      },
      {
        pattern: 'N1 は N2 ですか、N3 ですか',
        meaning: 'N1 là N2 hay là N3?',
        explanation:
          'Câu hỏi lựa chọn hai phương án. Khi trả lời KHÔNG dùng はい/いいえ mà nêu thẳng phương án đúng.',
        examples: [
          {
            japanese: 'これは「9」ですか、「7」ですか。「9」です。',
            reading: 'これは「きゅう」ですか、「なな」ですか。「きゅう」です。',
            vietnamese: 'Đây là số 9 hay số 7? Là số 9.',
          },
          {
            japanese: 'それは英語の本ですか、日本語の本ですか。日本語の本です。',
            reading: 'それは えいごの ほんですか、にほんごの ほんですか。にほんごの ほんです。',
            vietnamese: 'Đó là sách tiếng Anh hay sách tiếng Nhật? Là sách tiếng Nhật.',
          },
        ],
      },
      {
        pattern: 'N1 の N2 (Nội dung / Sở hữu)',
        meaning: 'N2 về N1 / N2 của N1',
        explanation:
          'Trong Bài 2, の có 2 nghĩa mở rộng: (1) N1 giải thích nội dung của N2 (コンピューターの本 = sách về máy tính); (2) N1 là chủ sở hữu của N2 (私の本 = sách của tôi). Có thể lược bỏ N2 khi đã rõ ngữ cảnh.',
        examples: [
          {
            japanese: 'これはコンピューターの本です。',
            reading: 'これは コンピューターの ほんです。',
            vietnamese: 'Đây là quyển sách về máy tính.',
          },
          {
            japanese: 'このかばんはあなたのですか。いいえ、私のではありません。',
            reading: 'このかばんは あなたのですか。いいえ、わたしのではありません。',
            vietnamese: 'Cái cặp này là của bạn à? Không, không phải của tôi.',
          },
        ],
      },
    ],
  },
  3: {
    title: 'Bài 3',
    subtitle: 'Địa điểm, xuất xứ & giá tiền',
    grammar: [
      {
        pattern: 'ここ / そこ / あそこ',
        meaning: 'Chỗ này / chỗ đó / chỗ kia',
        explanation:
          'Đại từ chỉ định địa điểm: ここ (nơi người nói đứng), そこ (nơi người nghe đứng), あそこ (nơi xa cả hai người).',
        examples: [
          {
            japanese: 'ここは食堂です。',
            reading: 'ここは しょくどうです。',
            vietnamese: 'Chỗ này là nhà ăn.',
          },
          {
            japanese: '自動販売機はあそこです。',
            reading: 'じどうはんばいきは あそこです。',
            vietnamese: 'Máy bán hàng tự động ở đằng kia.',
          },
        ],
      },
      {
        pattern: 'こちら / そちら / あちら',
        meaning: 'Phía này / phía đó / phía kia (lịch sự)',
        explanation:
          'Vừa chỉ phương hướng, vừa là cách nói lịch sự hơn của ここ/そこ/あそこ. Từ để hỏi tương ứng là どちら.',
        examples: [
          {
            japanese: 'お手洗いはあちらです。',
            reading: 'おてあらいは あちらです。',
            vietnamese: 'Nhà vệ sinh ở phía kia ạ.',
          },
          {
            japanese: 'お国はどちらですか。ベトナムです。',
            reading: 'おくには どちらですか。ベトナムです。',
            vietnamese: 'Đất nước của bạn ở đâu? Là Việt Nam.',
          },
        ],
      },
      {
        pattern: 'N は Địa điểm です / N は どこですか',
        meaning: 'N ở địa điểm / N ở đâu?',
        explanation:
          'Dùng để hỏi và trả lời vị trí của đồ vật, địa điểm hoặc người (ở mức cơ bản Bài 3).',
        examples: [
          {
            japanese: '会議室はどこですか。2階です。',
            reading: 'かいぎしつは どこですか。にかいです。',
            vietnamese: 'Phòng họp ở đâu? Ở tầng 2.',
          },
          {
            japanese: 'ミラーさんは事務所です。',
            reading: 'ミラーさんは じむしょです。',
            vietnamese: 'Anh Miller ở văn phòng.',
          },
        ],
      },
      {
        pattern: 'N1 は どこの N2 ですか',
        meaning: 'N1 là N2 của nước nào / hãng nào?',
        explanation:
          'Dùng để hỏi xuất xứ (nước sản xuất) hoặc thương hiệu/công ty sản xuất ra sản phẩm N1.',
        examples: [
          {
            japanese: 'これはどこのコンピューターですか。日本のコンピューターです。',
            reading: 'これは どこの コンピューターですか。にほんの コンピューターです。',
            vietnamese: 'Đây là máy tính của nước nào? Là máy tính của Nhật.',
          },
          {
            japanese: 'その靴はどこの靴ですか。イタリアの靴です。',
            reading: 'そのくつは どこの くつですか。イタリアの くつです。',
            vietnamese: 'Đôi giày đó của nước nào? Là giày của Ý.',
          },
        ],
      },
      {
        pattern: 'N は いくらですか',
        meaning: 'N giá bao nhiêu tiền?',
        explanation:
          'Mẫu câu hỏi giá cả khi đi mua sắm. Trả lời bằng số đếm + 円 (えん).',
        examples: [
          {
            japanese: 'このワインはいくらですか。2,800円です。',
            reading: 'このワインは いくらですか。にせんはっぴゃくえんです。',
            vietnamese: 'Chai rượu vang này giá bao nhiêu? Giá 2.800 yên.',
          },
          {
            japanese: 'あの時計はいくらですか。15,000円です。',
            reading: 'あのとけいは いくらですか。いちまんごせんえんです。',
            vietnamese: 'Chiếc đồng hồ kia giá bao nhiêu? Giá 15.000 yên.',
          },
        ],
      },
    ],
  },
  4: {
    title: 'Bài 4',
    subtitle: 'Thời gian, thứ ngày & động từ cơ bản',
    grammar: [
      {
        pattern: '今 ～時 ～分 です',
        meaning: 'Bây giờ là ～ giờ ～ phút',
        explanation:
          'Cách nói giờ phút. Lưu ý đọc đặc biệt: 4時 (よじ), 7時 (しちじ), 9時 (くじ); phút kết thúc bằng 1,3,4,6,8,10 đọc là ぷん (いっぷん, さんぷん, よんぷん, ろっぷん, はっぷん, じゅっぷん).',
        examples: [
          {
            japanese: '今、4時5分です。',
            reading: 'いま、よじ ごふんです。',
            vietnamese: 'Bây giờ là 4 giờ 5 phút.',
          },
          {
            japanese: '東京は今、午後7時半です。',
            reading: 'とうきょうは いま、ごご しちじはんです。',
            vietnamese: 'Tokyo bây giờ là 7 giờ rưỡi tối.',
          },
        ],
      },
      {
        pattern: 'Vます / Vません / Vました / Vませんでした',
        meaning: 'Thể lịch sự của động từ (Hiện tại – Phủ định – Quá khứ)',
        explanation:
          'Động từ thể ます dùng cho thói quen hiện tại và tương lai. Phủ định: ません; Quá khứ khẳng định: ました; Quá khứ phủ định: ませんでした.',
        examples: [
          {
            japanese: '毎朝6時に起きます。',
            reading: 'まいあさ ろくじに おきます。',
            vietnamese: 'Hàng sáng tôi thức dậy lúc 6 giờ.',
          },
          {
            japanese: 'きのう、勉強しませんでした。',
            reading: 'きのう、べんきょうしませんでした。',
            vietnamese: 'Hôm qua tôi đã không học bài.',
          },
        ],
      },
      {
        pattern: 'N (thời gian) に V',
        meaning: 'Làm V vào thời điểm N',
        explanation:
          'Thêm trợ từ に sau mốc thời gian có con số cụ thể (giờ, ngày, tháng, năm). Có thể dùng に sau thứ trong tuần (nhưng không bắt buộc).',
        note: 'KHÔNG dùng に sau các từ chỉ thời gian tương đối như 今日 (hôm nay), 明日 (ngày mai), 昨日 (hôm qua), 毎日 (hàng ngày), 毎朝 (hàng sáng).',
        examples: [
          {
            japanese: '私は6時半に起きます。',
            reading: 'わたしは ろくじはんに おきます。',
            vietnamese: 'Tôi thức dậy lúc 6 giờ rưỡi.',
          },
          {
            japanese: '7月2日に日本へ来ました。',
            reading: 'しちがつ ふつかに にほんへ きました。',
            vietnamese: 'Tôi đã đến Nhật vào ngày 2 tháng 7.',
          },
        ],
      },
      {
        pattern: 'N1 から N2 まで',
        meaning: 'Từ N1 đến N2',
        explanation:
          'Chỉ điểm bắt đầu (から) và điểm kết thúc (まで) về thời gian hoặc không gian. Có thể dùng riêng から hoặc まで.',
        examples: [
          {
            japanese: '9時から5時まで働きます。',
            reading: 'くじから ごじまで はたらきます。',
            vietnamese: 'Tôi làm việc từ 9 giờ đến 5 giờ.',
          },
          {
            japanese: '昼休みは12時から1時までです。',
            reading: 'ひるやすみは じゅうにじから いちじまでです。',
            vietnamese: 'Giờ nghỉ trưa là từ 12 giờ đến 1 giờ.',
          },
        ],
      },
      {
        pattern: 'N1 と N2',
        meaning: 'N1 và N2',
        explanation:
          'Trợ từ と dùng để liệt kê đầy đủ hai hay nhiều danh từ ngang hàng nhau.',
        examples: [
          {
            japanese: '銀行の休みは土曜日と日曜日です。',
            reading: 'ぎんこうの やすみは どようびと にちようびです。',
            vietnamese: 'Ngày nghỉ của ngân hàng là thứ Bảy và Chủ nhật.',
          },
          {
            japanese: '月曜日と水曜日に日本語を勉強します。',
            reading: 'げつようびと すいようびに にほんごを べんきょうします。',
            vietnamese: 'Tôi học tiếng Nhật vào thứ Hai và thứ Tư.',
          },
        ],
      },
    ],
  },
  5: {
    title: 'Bài 5',
    subtitle: 'Di chuyển, phương tiện & lịch trình',
    grammar: [
      {
        pattern: 'Địa điểm へ 行きます / 来ます / 帰ります',
        meaning: 'Đi đến / Đến / Trở về địa điểm',
        explanation:
          'Trợ từ へ (đọc là "e") đặt sau danh từ chỉ phương hướng hoặc đích đến của các động từ di chuyển.',
        note: 'Chữ へ khi làm trợ từ luôn đọc là "え" (e), không đọc là "he".',
        examples: [
          {
            japanese: '私は京都へ行きます。',
            reading: 'わたしは きょうとへ いきます。',
            vietnamese: 'Tôi đi Kyoto.',
          },
          {
            japanese: '来年、国へ帰ります。',
            reading: 'らいねん、くにへ かえります。',
            vietnamese: 'Năm sau tôi sẽ về nước.',
          },
        ],
      },
      {
        pattern: 'Phương tiện で 行きます / 来ます / 帰ります',
        meaning: 'Di chuyển bằng phương tiện nào',
        explanation:
          'Trợ từ で đặt sau danh từ chỉ phương tiện giao thông (電車, バス, 飛行機, 自転車...).',
        note: 'Riêng "đi bộ" là 歩いて (あるいて) — KHÔNG dùng trợ từ で.',
        examples: [
          {
            japanese: '電車で行きます。',
            reading: 'でんしゃで いきます。',
            vietnamese: 'Tôi đi bằng tàu điện.',
          },
          {
            japanese: '駅から歩いて帰りました。',
            reading: 'えきから あるいて かえりました。',
            vietnamese: 'Tôi đã đi bộ từ nhà ga về.',
          },
        ],
      },
      {
        pattern: 'Người / Động vật と V',
        meaning: 'Làm gì cùng với ai',
        explanation:
          'Trợ từ と đặt sau danh từ chỉ người (hoặc thú cưng) cùng thực hiện hành động. Nếu làm một mình thì dùng 一人で (ひとりで), không dùng と.',
        examples: [
          {
            japanese: '家族と日本へ来ました。',
            reading: 'かぞくと にほんへ きました。',
            vietnamese: 'Tôi đã đến Nhật cùng với gia đình.',
          },
          {
            japanese: '一人で東京へ行きます。',
            reading: 'ひとりで とうきょうへ いきます。',
            vietnamese: 'Tôi đi Tokyo một mình.',
          },
        ],
      },
      {
        pattern: 'どこ[へ]も 行きません / 行きませんでした',
        meaning: 'Không đi đâu cả / Đã không đi đâu cả',
        explanation:
          'Nghi vấn từ + も + Thể phủ định diễn tả sự phủ định hoàn toàn (không đâu cả, không ai cả, không gì cả).',
        examples: [
          {
            japanese: '日曜日どこへ行きましたか。どこへも行きませんでした。',
            reading: 'にちようび どこへ いきましたか。どこへも いきませんでした。',
            vietnamese: 'Chủ nhật bạn đã đi đâu? Tôi đã không đi đâu cả.',
          },
          {
            japanese: '今週の週末はどこへも行きません。',
            reading: 'こんしゅうの しゅうまつは どこへも いきません。',
            vietnamese: 'Cuối tuần này tôi không đi đâu cả.',
          },
        ],
      },
      {
        pattern: 'いつ Vますか',
        meaning: 'Khi nào làm V?',
        explanation:
          'Dùng いつ để hỏi thời điểm nói chung (không cần thêm trợ từ に sau いつ).',
        examples: [
          {
            japanese: 'いつ日本へ来ましたか。去年の3月に来ました。',
            reading: 'いつ にほんへ きましたか。きょねんの さんがつに きました。',
            vietnamese: 'Bạn đã đến Nhật khi nào? Tôi đến vào tháng 3 năm ngoái.',
          },
          {
            japanese: 'いつ国へ帰りますか。来月帰ります。',
            reading: 'いつ くにへ かえりますか。らいげつ かえります。',
            vietnamese: 'Khi nào bạn về nước? Tháng sau tôi về.',
          },
        ],
      },
    ],
  },
  6: {
    title: 'Bài 6',
    subtitle: 'Hoạt động hàng ngày & rủ rê',
    grammar: [
      {
        pattern: 'N を Vます (Tha động từ)',
        meaning: 'Làm hành động V tác động lên đối tượng N',
        explanation:
          'Trợ từ を (đọc là "o") đứng sau danh từ làm tân ngữ trực tiếp của tha động từ (食べる, 飲む, 読む, 買う, 撮る...).',
        examples: [
          {
            japanese: '私はジュースを飲みます。',
            reading: 'わたしは ジュースを のみます。',
            vietnamese: 'Tôi uống nước trái cây.',
          },
          {
            japanese: '毎朝新聞を読みます。',
            reading: 'まいあさ しんぶんを よみます。',
            vietnamese: 'Hàng sáng tôi đọc báo.',
          },
        ],
      },
      {
        pattern: 'N を します',
        meaning: 'Làm / chơi / tổ chức N',
        explanation:
          'Động từ します kết hợp với nhiều danh từ để chỉ hành động như chơi thể thao (テニスをします), tổ chức tiệc (パーティーをします), làm bài tập (宿題をします).',
        examples: [
          {
            japanese: '日曜日、友達とサッカーをします。',
            reading: 'にちようび、ともだちと サッカーを します。',
            vietnamese: 'Chủ nhật tôi đá bóng với bạn.',
          },
          {
            japanese: '昨日、うちで宿題をしました。',
            reading: 'きのう、うちで しゅくだいを しました。',
            vietnamese: 'Hôm qua tôi đã làm bài tập ở nhà.',
          },
        ],
      },
      {
        pattern: 'Địa điểm で Vます',
        meaning: 'Thực hiện hành động V tại địa điểm',
        explanation:
          'Trợ từ で chỉ nơi diễn ra hành động (khác với へ chỉ hướng di chuyển).',
        examples: [
          {
            japanese: '駅で新聞を買います。',
            reading: 'えきで しんぶんを かいます。',
            vietnamese: 'Tôi mua báo ở nhà ga.',
          },
          {
            japanese: '食堂で昼ご飯を食べました。',
            reading: 'しょくどうで ひるごはんを たべました。',
            vietnamese: 'Tôi đã ăn cơm trưa ở nhà ăn.',
          },
        ],
      },
      {
        pattern: 'Vませんか',
        meaning: 'Cùng làm V nhé? (Lời mời lịch sự)',
        explanation:
          'Dùng để mời rủ người nghe làm gì đó một cách tôn trọng, tạo không gian cho họ quyết định.',
        examples: [
          {
            japanese: '一緒に京都へ行きませんか。ええ、いいですね。',
            reading: 'いっしょに きょうとへ いきませんか。ええ、いいですね。',
            vietnamese: 'Cùng đi Kyoto nhé? Ừ, hay quá nhỉ.',
          },
          {
            japanese: '今晩、一緒にビールを飲みませんか。',
            reading: 'こんばん、いっしょに ビールを のみませんか。',
            vietnamese: 'Tối nay cùng uống bia nhé?',
          },
        ],
      },
      {
        pattern: 'Vましょう',
        meaning: 'Chúng ta cùng làm V nào!',
        explanation:
          'Dùng để chủ động đề xuất làm gì đó cùng nhau hoặc đáp lại một lời rủ rê (Vませんか).',
        examples: [
          {
            japanese: 'ちょっと休みましょう。',
            reading: 'ちょっと やすみましょう。',
            vietnamese: 'Chúng ta nghỉ một chút nào.',
          },
          {
            japanese: '一緒に昼ご飯を食べませんか。ええ、食べましょう。',
            reading: 'いっしょに ひるごはんを たべませんか。ええ、たべましょう。',
            vietnamese: 'Cùng ăn trưa nhé? Vâng, cùng ăn nào.',
          },
        ],
      },
      {
        pattern: 'N を ください',
        meaning: 'Cho tôi xin N',
        explanation:
          'Dùng khi gọi món ở nhà hàng hoặc mua đồ ở cửa hàng.',
        examples: [
          {
            japanese: 'すみません、水をください。',
            reading: 'すみません、みずを ください。',
            vietnamese: 'Xin lỗi, cho tôi một ly nước.',
          },
          {
            japanese: 'りんごをください。',
            reading: 'りんごを ください。',
            vietnamese: 'Cho tôi táo nhé.',
          },
        ],
      },
    ],
  },
  7: {
    title: 'Bài 7',
    subtitle: 'Công cụ, cho – nhận & gia đình',
    grammar: [
      {
        pattern: 'N (công cụ / ngôn ngữ) で Vます',
        meaning: 'Làm V bằng công cụ / phương tiện / ngôn ngữ N',
        explanation:
          'Trợ từ で ngoài chỉ nơi chốn và phương tiện đi lại còn chỉ công cụ (はし, はさみ, パソコン) hoặc ngôn ngữ dùng để thực hiện hành động.',
        examples: [
          {
            japanese: 'はしでご飯を食べます。',
            reading: 'はしで ごはんを たべます。',
            vietnamese: 'Tôi ăn cơm bằng đũa.',
          },
          {
            japanese: '日本語でレポートを書きます。',
            reading: 'にほんごで レポートを かきます。',
            vietnamese: 'Tôi viết báo cáo bằng tiếng Nhật.',
          },
        ],
      },
      {
        pattern: 'Người に N を あげます / かします / おしえます',
        meaning: 'Cho / cho mượn / dạy cho ai cái gì',
        explanation:
          'Với các động từ hướng từ người nói ra ngoài (あげる, かす, おしえる, おくる), trợ từ に đánh dấu NGƯỜI NHẬN.',
        examples: [
          {
            japanese: '私は木村さんに花をあげました。',
            reading: 'わたしは きむらさんに はなを あげました。',
            vietnamese: 'Tôi đã tặng hoa cho chị Kimura.',
          },
          {
            japanese: '私はイーさんに本を貸しました。',
            reading: 'わたしは イーさんに ほんを かしました。',
            vietnamese: 'Tôi đã cho anh Lee mượn sách.',
          },
        ],
      },
      {
        pattern: 'Người に (から) N を もらいます / かります / ならいます',
        meaning: 'Nhận / mượn / học từ ai cái gì',
        explanation:
          'Với các động từ tiếp nhận (もらう, かりる, ならう), trợ từ に (hoặc から) đánh dấu NGƯỜI CHO / NGUỒN GỐC. Khi nguồn là tổ chức (ngân hàng, công ty), chỉ dùng から.',
        examples: [
          {
            japanese: '私は山田さんに花をもらいました。',
            reading: 'わたしは やまださんに はなを もらいました。',
            vietnamese: 'Tôi đã nhận hoa từ anh Yamada.',
          },
          {
            japanese: '銀行からお金を借りました。',
            reading: 'ぎんこうから おかねを かりました。',
            vietnamese: 'Tôi đã vay tiền từ ngân hàng.',
          },
        ],
      },
      {
        pattern: 'もう Vました / いいえ、まだです',
        meaning: 'Đã làm V rồi / Chưa, vẫn chưa',
        explanation:
          'もう (đã... rồi) đi với thể quá khứ Vました. Khi trả lời phủ định cho câu hỏi もう Vましたか, dùng いいえ、まだです (Chưa làm, nhưng sẽ làm), KHÔNG dùng Vませんでした.',
        examples: [
          {
            japanese: 'もう荷物を送りましたか。はい、もう送りました。',
            reading: 'もう にもつを おくりましたか。はい、もう おくりました。',
            vietnamese: 'Bạn đã gửi hành lý chưa? Vâng, tôi gửi rồi.',
          },
          {
            japanese: 'もう昼ご飯を食べましたか。いいえ、まだです。',
            reading: 'もう ひるごはんを たべましたか。いいえ、まだです。',
            vietnamese: 'Bạn đã ăn trưa chưa? Chưa, vẫn chưa ăn.',
          },
        ],
      },
    ],
  },
  8: {
    title: 'Bài 8',
    subtitle: 'Tính từ đuôi い & đuôi な',
    grammar: [
      {
        pattern: 'N は Aな です / Aな じゃありません',
        meaning: 'N thì (tính từ な) / không (tính từ な)',
        explanation:
          'Tính từ đuôi な (きれい, しずか, ゆうめい, げんき, しんせつ...) khi làm vị ngữ thì bỏ な, giữ nguyên gốc + です (khẳng định) hoặc じゃありません (phủ định).',
        note: 'Chú ý: きれい (đẹp/sạch) và ゆうめい (nổi tiếng) kết thúc bằng い nhưng là tính từ đuôi な!',
        examples: [
          {
            japanese: 'ワット先生は親切です。',
            reading: 'ワットせんせいは しんせつです。',
            vietnamese: 'Thầy Watt rất tốt bụng.',
          },
          {
            japanese: 'あそこはあまり静かじゃありません。',
            reading: 'あそこは あまり しずかじゃありません。',
            vietnamese: 'Đằng kia không yên tĩnh lắm.',
          },
        ],
      },
      {
        pattern: 'N は Aい です / Aくない です',
        meaning: 'N thì (tính từ い) / không (tính từ い)',
        explanation:
          'Tính từ đuôi い giữ nguyên い + です ở thể khẳng định. Sang phủ định: bỏ い cuối cùng + くないです.',
        note: 'Ngoại lệ: いい (tốt) → phủ định là よくないです (KHÔNG nói いくないです).',
        examples: [
          {
            japanese: '富士山は高いです。',
            reading: 'ふじさんは たかいです。',
            vietnamese: 'Núi Phú Sĩ cao.',
          },
          {
            japanese: 'この本はあまり面白くないです。',
            reading: 'このほんは あまり おもしろくないです。',
            vietnamese: 'Quyển sách này không hay lắm.',
          },
        ],
      },
      {
        pattern: 'Aな + な + N / Aい + N',
        meaning: 'Danh từ có tính từ bổ nghĩa đứng trước',
        explanation:
          'Khi đặt trước danh từ để bổ nghĩa: tính từ đuôi な PHẢI thêm な (静かな町); tính từ đuôi い giữ nguyên い (高い山).',
        examples: [
          {
            japanese: '奈良は静かな町です。',
            reading: 'ならは しずかな まちです。',
            vietnamese: 'Nara là một thành phố yên tĩnh.',
          },
          {
            japanese: '富士山は高い山です。',
            reading: 'ふじさんは たかい やまです。',
            vietnamese: 'Núi Phú Sĩ là một ngọn núi cao.',
          },
        ],
      },
      {
        pattern: 'とても (khẳng định) / あまり～ません (phủ định)',
        meaning: 'Rất ... / Không ... lắm',
        explanation:
          'Phó từ chỉ mức độ đứng trước tính từ. とても dùng trong câu khẳng định; あまり LUÔN đi với thể phủ định.',
        examples: [
          {
            japanese: '北京はとても寒いです。',
            reading: 'ペキンは とても さむいです。',
            vietnamese: 'Bắc Kinh rất lạnh.',
          },
          {
            japanese: '上海はあまり寒くないです。',
            reading: 'シャンハイは あまり さむくないです。',
            vietnamese: 'Thượng Hải không lạnh lắm.',
          },
        ],
      },
      {
        pattern: 'N は どうですか / N は どんな N2 ですか',
        meaning: 'N thế nào? / N là loại N2 như thế nào?',
        explanation:
          'どうですか hỏi cảm nhận/trạng thái nói chung. どんな + N hỏi tính chất cụ thể của một đối tượng thuộc loại N.',
        examples: [
          {
            japanese: '日本の生活はどうですか。楽しいです。',
            reading: 'にほんの せいかつは どうですか。たのしいです。',
            vietnamese: 'Cuộc sống ở Nhật thế nào? Rất vui.',
          },
          {
            japanese: '奈良はどんな町ですか。古い町です。',
            reading: 'ならは どんな まちですか。ふるい まちです。',
            vietnamese: 'Nara là thành phố như thế nào? Là một thành phố cổ.',
          },
        ],
      },
    ],
  },
  9: {
    title: 'Bài 9',
    subtitle: 'Sở thích, năng lực & lý do (～から)',
    grammar: [
      {
        pattern: 'N が 好きです / 嫌いです / 上手です / 下手です',
        meaning: 'Thích / Ghét / Giỏi / Kém về N',
        explanation:
          'Với các tính từ chỉ sở thích (好き, 嫌い) và năng lực (上手, 下手), đối tượng đi kèm luôn dùng trợ từ が (KHÔNG dùng を).',
        examples: [
          {
            japanese: '私はイタリア料理が好きです。',
            reading: 'わたしは イタリアりょうりが すきです。',
            vietnamese: 'Tôi thích món ăn Ý.',
          },
          {
            japanese: 'カリナさんは絵が上手です。',
            reading: 'カリナさんは えが じょうずです。',
            vietnamese: 'Chị Karina vẽ tranh giỏi.',
          },
        ],
      },
      {
        pattern: 'N が わかります / あります',
        meaning: 'Hiểu N / Có (sở hữu) N',
        explanation:
          'Động từ わかります (hiểu) và あります (có) cũng dùng trợ từ が cho đối tượng đi kèm. Kết hợp với phó từ mức độ: よく → だいたい → すこし → あまり～ない → ぜんぜん～ない.',
        examples: [
          {
            japanese: '私は日本語が少し分かります。',
            reading: 'わたしは にほんごが すこし わかります。',
            vietnamese: 'Tôi hiểu tiếng Nhật một chút.',
          },
          {
            japanese: '細かいお金がありません。',
            reading: 'こまかい おかねが ありません。',
            vietnamese: 'Tôi không có tiền lẻ.',
          },
        ],
      },
      {
        pattern: 'Câu 1 から、Câu 2',
        meaning: 'Vì Câu 1 nên Câu 2',
        explanation:
          'から nối hai mệnh đề để giải thích nguyên nhân – kết quả. Mệnh đề đứng trước から là nguyên nhân/lý do.',
        examples: [
          {
            japanese: '時間がありませんから、新聞を読みません。',
            reading: 'じかんが ありませんから、しんぶんを よみません。',
            vietnamese: 'Vì không có thời gian nên tôi không đọc báo.',
          },
          {
            japanese: '毎朝新聞を読みますか。いいえ、時間がありませんから。',
            reading: 'まいあさ しんぶんを よみますか。いいえ、じかんが ありませんから。',
            vietnamese: 'Sáng nào bạn cũng đọc báo à? Không, vì tôi không có thời gian.',
          },
        ],
      },
      {
        pattern: 'どうして ～か。… からです。',
        meaning: 'Tại sao ～? Là vì ...',
        explanation:
          'Dùng どうして để hỏi lý do. Khi trả lời thêm から vào cuối câu nguyên nhân.',
        examples: [
          {
            japanese: 'どうして昨日早く帰りましたか。用事がありましたから。',
            reading: 'どうして きのう はやく かえりましたか。ようじが ありましたから。',
            vietnamese: 'Tại sao hôm qua bạn về sớm? Vì tôi có việc bận.',
          },
          {
            japanese: 'どうして会社を休みましたか。熱がありましたから。',
            reading: 'どうして かいしゃを やすみましたか。ねつが ありましたから。',
            vietnamese: 'Tại sao bạn nghỉ làm? Vì tôi bị sốt.',
          },
        ],
      },
    ],
  },
}
