import type { GrammarExercise } from '../../utils/sentenceBuilder'

type RawTongHopEx = [
  lessonNumber: number,
  vietnamese: string,
  chunks: string[],
  reading: string,
  grammarPoint: string,
  explanation?: string,
]

const RAW_TONG_HOP: RawTongHopEx[] = [
  // ===== BÀI 1: Danh từ N5 (Phần 1) — Câu danh từ =====
  [1, 'Tôi là thực tập sinh kỹ năng người Việt Nam.', ['私', 'は', 'ベトナム人', 'の', '実習生', 'です'], 'わたしは ベトナムじんの じっしゅうせいです。', 'N1 は N2 の N3 です', '実習生 (じっしゅうせい) = thực tập sinh.'],
  [1, 'Anh Tanaka là nhà nghiên cứu của trường đại học này.', ['田中さん', 'は', 'この', '大学', 'の', '研究者', 'です'], 'たなかさんは この だいがくの けんきゅうしゃです。', 'N1 の N2 (thuộc tổ chức)', '研究者 (けんきゅうしゃ) = nhà nghiên cứu.'],
  [1, 'Bố tôi trước đây từng là giáo viên trung học.', ['父', 'は', '高校', 'の', '教師', 'でした'], 'ちちは こうこうの きょうしでした。', 'Quá khứ Danh từ (N でした)', 'Quá khứ khẳng định của です là でした.'],
  [1, 'Hôm qua không phải là ngày nghỉ của tôi.', ['昨日', 'は', '私', 'の', '休み', 'じゃありませんでした'], 'きのうは わたしの やすみじゃありませんでした。', 'Quá khứ phủ định Danh từ', 'じゃありませんでした = đã không phải là.'],
  [1, 'Anh ấy là kỹ thuật viên phần mềm phải không?', ['彼', 'は', '技術者', 'ですか'], 'かれは ぎじゅつしゃですか。', 'Câu hỏi Danh từ (N ですか)', '技術者 (ぎじゅつしゃ) = kỹ thuật viên.'],
  [1, 'Chúng tôi đều là sinh viên năm nhất.', ['私達', 'は', '一年生', 'です'], 'わたしたちは いちねんせいです。', '私達 (わたしたち)', '私達 = chúng tôi; 一年生 = sinh viên/học sinh năm nhất.'],

  // ===== BÀI 2: Danh từ N5 (Phần 2) — Trợ từ cốt lõi =====
  [2, 'Tôi đi đến sân bay bằng xe buýt cùng bạn.', ['友達', 'と', 'バス', 'で', '空港', 'へ', '行きます'], 'ともだちと バスで くうこうへ いきます。', 'Trợ từ と・で・へ', 'と (cùng ai), で (bằng phương tiện), へ (hướng đi).'],
  [2, 'Tiết học tiếng Nhật bắt đầu từ 8 giờ rưỡi.', ['日本語', 'の', '授業', 'は', '八時半', 'から', 'です'], 'にほんごの じゅぎょうは はちじはんからです。', 'Trợ từ から (Bắt đầu từ)', 'から đặt ngay sau mốc thời gian bắt đầu.'],
  [2, 'Hàng ngày tôi đọc báo ở quán cà phê trước nhà ga.', ['毎日', '駅', 'の', '前', 'の', '喫茶店', 'で', '新聞を読みます'], 'まいにち えきの まえの きっさてんで しんぶんを よみます。', 'Trợ từ で (Nơi hành động)', 'Quán cà phê là nơi thực hiện hành động đọc báo nên dùng で.'],
  [2, 'Trong phòng học không có ai cả.', ['教室', 'に', 'だれ', 'も', 'いません'], 'きょうしつに だれも いません。', 'だれも + Phủ định', 'Từ để hỏi + も + Phủ định = không ai cả / không gì cả.'],
  [2, 'Từ nhà đến công ty mất khoảng 40 phút bằng tàu điện.', ['家', 'から', '会社', 'まで', '電車', 'で', '四十分かかります'], 'いえから かいしゃまで でんしゃで よんじゅっぷん かかります。', 'A から B まで + で', 'Tổng hợp 3 trợ từ から, まで, で trong cùng một câu.'],
  [2, 'Tôi rời khỏi nhà lúc 7 giờ sáng mỗi ngày.', ['毎朝', '七時', 'に', '家', 'を', '出ます'], 'まいあさ しちじに いえを でます。', '[Địa điểm] を 出ます (Rời khỏi)', 'Động từ 出ます (ra khỏi) đi với trợ từ を (không dùng から).'],

  // ===== BÀI 3: Danh từ N5 (Phần 3) — Chỉ thị từ こそあど =====
  [3, 'Quyển từ điển kia là của thầy giáo phải không?', ['あの', '辞書', 'は', '先生', 'の', 'ですか'], 'あの じしょは せんせいの ですか。', 'あの N は N1 の ですか', 'あの đứng trước danh từ chỉ vật ở xa cả hai người.'],
  [3, 'Trong những chiếc túi này, cái nào là của bạn?', ['どれ', 'が', 'あなた', 'の', 'かばん', 'ですか'], 'どれが あなたの かばんですか。', 'どれが (Cái nào?)', 'Từ để hỏi làm chủ ngữ bắt buộc dùng trợ từ が (không dùng は!).'],
  [3, 'Quầy bán đồng hồ ở đằng kia ạ.', ['時計', 'の', '売り場', 'は', 'あちら', 'です'], 'とけいの うりばは あちらです。', 'あちら (Lịch sự của あそこ)', 'あちら thường dùng trong trung tâm thương mại, cửa hàng.'],
  [3, 'Món ăn này rất nổi tiếng ở Nhật Bản.', ['この', '料理', 'は', '日本', 'で', 'とても', '有名です'], 'この りょうりは にほんで とても ゆうめいです。', 'この N + [Phạm vi] で', 'Trợ từ で chỉ phạm vi địa lý ("ở Nhật Bản").'],
  [3, 'Đây là bức ảnh gia đình mà tôi rất thích.', ['これ', 'は', '家族', 'の', '写真', 'です'], 'これは かぞくの しゃしんです。', 'これ は N1 の N2 です', 'これ đứng độc lập làm chủ đề câu.'],
  [3, 'Giữa chiếc bút đỏ và bút xanh, bạn dùng cái nào?', ['どの', 'ペン', 'を', '使いますか'], 'どの ペンを つかいますか。', 'どの N (Cái N nào?)', 'どの bắt buộc có danh từ theo sau (どのペン).'],

  // ===== BÀI 4: Danh từ N5 (Phần 4) — So sánh =====
  [4, 'Mùa hè ở Việt Nam nóng hơn Nhật Bản.', ['ベトナム', 'の', '夏', 'は', '日本', 'より', '暑いです'], 'ベトナムの なつは にほんより あついです。', 'A は B より Adj です', 'より đặt sau đối tượng so sánh B.'],
  [4, 'Giữa bóng đá và bóng chày, bạn thích môn nào hơn?', ['サッカー', 'と', '野球', 'と', 'どちら', 'が', '好きですか'], 'サッカーと やきゅうと どちらが すきですか。', 'A と B と どちらが Adj ですか', 'So sánh giữa 2 đối tượng luôn dùng どちら (không dùng どれ).'],
  [4, 'Tôi thích thịt gà hơn là thịt bò.', ['牛肉', 'より', '鶏肉', 'のほうが', '好きです'], 'ぎゅうにくより とりにくのほうが すきです。', 'B より A のほうが Adj です', 'のほうが nhấn mạnh phía đối tượng vượt trội hơn.'],
  [4, 'Trong lớp học, anh Minh nói tiếng Nhật giỏi nhất.', ['クラス', 'の', '中で', 'ミンさん', 'が', '一番', '上手です'], 'クラスの なかで ミンさんが いちばん じょうずです。', 'N の中で ～が一番 Adj です', 'So sánh nhất trong một nhóm / phạm vi.'],
  [4, 'Trong các môn thể thao, bạn thích môn nào nhất?', ['スポーツ', 'の', '中で', '何', 'が', '一番', '好きですか'], 'スポーツの なかで なにが いちばん すきですか。', '何が 一番 好きですか', 'Đặt が ngay sau từ để hỏi 何.'],
  [4, 'Xe tàu điện thì nhanh hơn xe buýt nhiều.', ['電車', 'のほうが', 'バス', 'より', 'ずっと', '速いです'], 'でんしゃのほうが バスより ずっと はやいです。', 'ずっと + So sánh hơn (Hơn hẳn)', 'Phó từ ずっと nhấn mạnh mức độ chênh lệch lớn khi so sánh.'],

  // ===== BÀI 5: Động từ N5 (Phần 1) — 3 nhóm động từ & chia thể =====
  [5, 'Xin hãy tắt đèn trước khi ra khỏi phòng.', ['部屋', 'を', '出る', '前に、', '電気', 'を', '消してください'], 'へやを でる まえに、でんきを けしてください。', 'Vる 前に + Vてください', '消します (nhóm I đuôi し) → 消してください.'],
  [5, 'Tôi phải nộp bài báo cáo trước thứ Sáu.', ['金曜日', 'までに', 'レポート', 'を', '出さなければ', 'なりません'], 'きんようびまでに レポートを ださなければ なりません。', 'Vなければなりません', '出します (nhóm I) → 出さない → 出さなければなりません.'],
  [5, 'Bạn có thể cho tôi mượn chiếc ô này không?', ['この', '傘', 'を', '借りても', 'いいですか'], 'この かさを かりても いいですか。', 'Vてもいいですか (Nhóm II đặc biệt)', '借ります là động từ nhóm II đặc biệt → bỏ ます thêm て = 借りて!'],
  [5, 'Tôi đang học tiếng Nhật ở trường đại học.', ['大学', 'で', '日本語', 'を', '勉強しています'], 'だいがくで にほんごを べんきょうしています。', 'Vています (Nhóm III: します → して)', '勉強します thuộc nhóm III → 勉強しています.'],
  [5, 'Xin hãy đi thẳng rồi rẽ phải ở góc kia.', ['まっすぐ', '行って、', 'あの', '角', 'を', '右へ曲がってください'], 'まっすぐ いって、あの かどを みぎへ まがってください。', 'Ngoại lệ nhóm I (行きます → 行って)', 'Chú ý 行きます là ngoại lệ duy nhất đuôi き đổi thành って!'],
  [5, 'Ngày mai không cần mang theo từ điển đâu.', ['明日', 'は', '辞書', 'を', '持って', '来なくてもいいです'], 'あしたは じしょを もって こなくても いいです。', 'Nhóm III (来ます → 来ない)', '来ます (きます) chia thể ない đổi cách đọc thành こない!'],

  // ===== BÀI 6: Động từ N5 (Phần 2) — Tự động từ & Tha động từ =====
  [6, 'Vì trời nóng nên tôi đã mở cửa sổ ra.', ['暑いです', 'から、', '窓', 'を', '開けました'], 'あついですから、まどを あけました。', 'Tha động từ: N を 開ける', 'Hành động con người chủ động mở dùng Tha động từ 開けます + を.'],
  [6, 'Cửa sổ đang mở kìa!', ['窓', 'が', '開いています', 'よ'], 'まどが あいていますよ。', 'Tự động từ: N が 開いている', 'Miêu tả trạng thái cửa đang mở dùng Tự động từ 開きます + が.'],
  [6, 'Chiếc xe buýt đã dừng lại trước nhà ga.', ['バス', 'が', '駅', 'の', '前', 'に', '止まりました'], 'バスが えきの まえに とまりました。', 'Tự động từ: 止まる (とまる)', '止まる (tự dừng lại) đối lập với 止める (làm cho dừng).'],
  [6, 'Hãy bật điều hòa lên vì phòng lạnh quá.', ['寒い', 'から、', 'エアコン', 'を', 'つけて', 'ください'], 'さむいから、エアコンを つけて ください。', 'Tha động từ: つける (Bật)', 'Đối lập với Tự động từ つく (đèn/máy tự bật, sáng).'],
  [6, 'Đèn trong phòng học đang tắt.', ['教室', 'の', '電気', 'が', '消えています'], 'きょうしつの でんきが きえています。', 'Tự động từ: 消える (きえる)', '消える (tắt) là tự động từ; 消す (tắt đèn đi) là tha động từ.'],
  [6, 'Chiếc máy tính này bị hỏng mất rồi.', ['この', 'パソコン', 'は', '壊れて', 'しまいました'], 'この パソコンは こわれて しまいました。', 'Tự động từ: 壊れる (Hỏng)', '壊れる (bị hỏng) đi với が/は; 壊す (làm hỏng) đi với を.'],

  // ===== BÀI 7: Tính từ N5 (い & な) =====
  [7, 'Món ăn này không cay lắm nên rất dễ ăn.', ['この', '料理', 'は', 'あまり', '辛くない', 'です'], 'この りょうりは あまり からくないです。', 'Phủ định Tính từ い (くないです)', '辛い → 辛くないです.'],
  [7, 'Thời tiết hôm qua đã rất tốt.', ['昨日', 'の', '天気', 'は', 'とても', 'よかったです'], 'きのうの てんきは とても よかったです。', 'Ngoại lệ いい → よかった', 'いい chia mọi dạng quá khứ/phủ định theo gốc よい (よかった / よくない).'],
  [7, 'Ngôi làng này yên tĩnh và không khí trong lành.', ['この', '村', 'は', '静かで、', '空気', 'が', 'きれいです'], 'この むらは しずかで、くうきが きれいです。', 'Nối Tính từ な (静かで)', 'Tính từ đuôi な nối bằng で.'],
  [7, 'Thầy giáo dạy tiếng Nhật rất nhiệt tình và thân thiện.', ['先生', 'は', '親切な', '人', 'です'], 'せんせいは しんせつな ひとです。', 'Adj-な + な + N', '親切 (しんせつ) là tính từ đuôi な nên thêm な trước 人.'],
  [7, 'Xin hãy nói chậm và rõ ràng hơn một chút.', ['もっと', '静かに', '話して', 'ください'], 'もっと しずかに はなして ください。', 'Adj-な + に + V (Trạng từ)', 'Đổi tính từ đuôi な thành trạng từ bổ nghĩa động từ bằng cách thêm に.'],
  [7, 'Anh ấy chạy rất nhanh.', ['彼', 'は', 'とても', '速く', '走ります'], 'かれは とても はやく はしります。', 'Adj-い(く) + V (Trạng từ)', 'Đổi tính từ đuôi い thành trạng từ bổ nghĩa động từ bằng cách bỏ い thêm く.'],

  // ===== BÀI 8: Phó từ & Từ chỉ mức độ =====
  [8, 'Kỳ thi lần này cực kỳ quan trọng.', ['今度', 'の', '試験', 'は', '非常に', '大切です'], 'こんどの しけんは ひじょうに たいせつです。', 'Phó từ mức độ: 非常に (Rất)', '非常に là phó từ mức độ cao dùng trong văn trang trọng.'],
  [8, 'Tôi đã hoàn toàn quên mất cuộc hẹn hôm nay.', ['今日', 'の', '約束', 'を', 'すっかり', '忘れてしまいました'], 'きょうの やくそくを すっかり わすれてしまいました。', 'Phó từ: すっかり (Hoàn toàn)', 'すっかり diễn tả trạng thái thay đổi hoặc hoàn thành 100%.'],
  [8, 'Chiếc áo này vừa vặn hoàn hảo với tôi.', ['この', 'シャツ', 'は', '私', 'に', 'ぴったり', 'です'], 'この シャツは わたしに ぴったりです。', 'Phó từ: ぴったり (Vừa vặn)', 'ぴったり diễn tả kích cỡ, thời gian hoặc sự khớp nhau hoàn hảo.'],
  [8, 'Gần như toàn bộ học sinh đều đã đến lớp.', ['ほとんど', 'の', '学生', 'が', '教室', 'に', '来ました'], 'ほとんどの がくせいが きょうしつに きました。', 'Phó từ: ほとんど (Hầu như)', 'ほとんど đứng trước danh từ nối bằng の (ほとんどの学生).'],
  [8, 'Ngày mai có lẽ trời sẽ nắng đẹp.', ['明日', 'は', 'たぶん', '晴れる', 'と', '思います'], 'あしたは たぶん はれると おもいます。', 'Phó từ phỏng đoán: たぶん', 'たぶん thường đi kèm と思います hoặc でしょう.'],
  [8, 'Lần tới nhất định hãy đến nhà tôi chơi nhé!', ['今度', 'ぜひ', '私', 'の', '家', 'へ', '遊びに来てください'], 'こんど ぜひ わたしの いえへ あそびに きてください。', 'Phó từ: ぜひ (Nhất định)', 'ぜひ thường kết hợp với Vてください hoặc Vたいです.'],

  // ===== BÀI 9: Từ láy Tượng thanh & Tượng hình (オノマトペ) =====
  [9, 'Chị Lan nói tiếng Nhật lưu loát lắm.', ['ランさん', 'は', '日本語', 'が', 'ぺらぺら', 'です'], 'ランさんは にほんごが ぺらぺらです。', 'Từ láy: ぺらぺら (Lưu loát)', 'Dùng để khen khả năng nói ngoại ngữ trôi chảy.'],
  [9, 'Vì chưa ăn trưa nên bụng tôi đang đói meo.', ['お腹', 'が', 'ぺこぺこ', 'です'], 'おなかが ぺこぺこです。', 'Từ láy: ぺこぺこ (Đói meo)', 'おなかが ぺこぺこ = bụng đói cồn cào.'],
  [9, 'Vì trời mưa to nên quần áo tôi ướt sũng hết rồi.', ['雨', 'で', '服', 'が', 'びしょびしょ', 'に', 'なりました'], 'あめで ふくが びしょびしょに なりました。', 'Từ láy + になる (びしょびしょ)', 'びしょびしょ = ướt sũng nước.'],
  [9, 'Trong giờ học tôi đã hơi ngủ gật một chút.', ['授業', 'の', '中', 'で', 'うとうと', 'してしまいました'], 'じゅぎょうの なかで うとうと してしまいました。', 'Từ láy + する (うとうとする)', 'うとうとする = ngủ gà ngủ gật.'],
  [9, 'Tôi có thể đọc trơn tru quyển sách tiếng Nhật này.', ['この', '本', 'を', 'すらすら', '読む', 'ことが', 'できます'], 'この ほんを すらすら よむ ことが できます。', 'Từ láy: すらすら (Trôi chảy)', 'すらすら tả việc đọc, viết, giải bài trôi chảy không vấp.'],
  [9, 'Chiếc xe buýt chạy chậm rì rì vì tắc đường.', ['バス', 'が', 'のろのろ', '走って', 'います'], 'バスが のろのろ はしっています。', 'Từ láy: のろのろ (Chậm chạp)', 'のろのろ tả chuyển động chậm chạp, lề mề.'],

  // ===== BÀI 10: Cách đếm & Khái quát Kanji =====
  [10, 'Trên bầu trời có ba con chim đang bay.', ['空', 'に', '鳥', 'が', '三羽', '飛んで', 'います'], 'そらに とりが さんわ とんでいます。', 'Đếm chim/thỏ (～羽: わ)', 'Từ bảng Đếm tiếng Nhật: chim và thỏ dùng lượng từ ～羽 (いちわ, にわ, さんわ).'],
  [10, 'Tôi đã mua mười quả trứng và một cây ô.', ['卵', 'を', '十個', 'と', '傘', 'を', '一本', '買いました'], 'たまごを じゅっこと かさを いっぽん かいました。', 'Biến âm っ (十個・一本)', '10 cái nhỏ = じっこ/じゅっこ; 1 vật dài = いっぽん.'],
  [10, 'Tôi đi bộ từ nhà đến nhà ga mất tám phút.', ['家', 'から', '駅', 'まで', '歩いて', '八分', 'かかります'], 'いえから えきまで あるいて はっぷん かかります。', 'Đếm phút (8分 = はっぷん)', 'Các số phút 1, 3, 4, 6, 8, 10 biến âm thành ぷん.'],
  [10, 'Mẹ tôi rất thích hoa.', ['母', 'は', '花', 'が', '好き', 'です'], 'ははは はなが すきです。', 'Vai trò của Kanji (母・花)', 'Từ slide Khái quát Kanji: dùng Kanji giúp phân biệt はは và はな rõ ràng.'],
  [10, 'Ở Nhật Bản có tám con mèo sống trên hòn đảo đó.', ['あの', '島', 'に', '猫', 'が', '八匹', 'います'], 'あの しまに ねこが はっぴき います。', 'Đếm thú nhỏ (8匹 = はっぴき)', '～匹 biến âm giống ～本: 1 いっぴき, 3 さんびき, 6 ろっぴき, 8 はっぴき.'],
  [10, 'Học Kanji qua bộ thủ thì rất dễ nhớ.', ['部首', 'で', '漢字', 'を', '覚える', 'と', '分かりやすいです'], 'ぶしゅで かんじを おぼえると わかりやすいです。', 'Phương pháp học qua Bộ thủ', '部首 (ぶしゅ) = bộ thủ; V(bỏ ます) + やすい = dễ làm gì.'],
]

export const TONG_HOP_GRAMMAR_EXERCISES: GrammarExercise[] = RAW_TONG_HOP.map(
  ([lessonNumber, vietnamese, chunks, reading, grammarPoint, explanation], idx) => ({
    id: `curated-tonghop-l${lessonNumber}-${idx + 1}`,
    topicId: 'tong-hop-n5',
    lessonNumber,
    vietnamese,
    chunks,
    japanese: chunks.join('') + (reading.endsWith('？') ? '？' : '。'),
    reading,
    grammarPoint,
    explanation,
    curated: true,
  }),
)
