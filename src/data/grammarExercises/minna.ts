import type { GrammarExercise } from '../../utils/sentenceBuilder'

// Helper to keep data compact, type-safe, and readable
type RawMinnaEx = [
  lessonNumber: number,
  vietnamese: string,
  chunks: string[],
  reading: string,
  grammarPoint: string,
  explanation?: string,
  altAnswers?: string[],
]

const RAW_MINNA: RawMinnaEx[] = [
  // ===== BÀI 1: Giới thiệu bản thân & nghề nghiệp =====
  [1, 'Tôi là nhân viên công ty.', ['私', 'は', '会社員', 'です'], 'わたしは かいしゃいんです。', 'N1 は N2 です', 'Trợ từ は đánh dấu chủ đề; kết thúc câu khẳng định lịch sự bằng です.'],
  [1, 'Anh Yamada không phải là bác sĩ.', ['山田さん', 'は', '医者', 'じゃありません'], 'やまださんは いしゃじゃありません。', 'N1 は N2 じゃありません', 'Dạng phủ định lịch sự của です là じゃありません (hoặc ではありません).'],
  [1, 'Chị Lan cũng là du học sinh phải không?', ['ランさん', 'も', '留学生', 'ですか'], 'ランさんも りゅうがくせいですか。', 'N1 も N2 ですか', 'Trợ từ も thay cho は mang nghĩa "cũng"; thêm か ở cuối câu để đặt câu hỏi.'],
  [1, 'Tôi là sinh viên của trường đại học Sakura.', ['私', 'は', 'さくら大学', 'の', '学生', 'です'], 'わたしは さくらだいがくの がくせいです。', 'N1 の N2', 'Trợ từ の nối hai danh từ chỉ sự thuộc về (N1 đứng trước bổ nghĩa cho N2).'],

  // ===== BÀI 2: Đồ vật quanh ta (これ・それ・あれ) =====
  [2, 'Cái này là từ điển tiếng Nhật.', ['これ', 'は', '日本語', 'の', '辞書', 'です'], 'これは にほんごの じしょです。', 'これ / それ / あれ は N です', 'これ chỉ vật ở gần người nói; 日本語の辞書 = từ điển tiếng Nhật.'],
  [2, 'Quyển sổ tay đó là của ai vậy?', ['その', '手帳', 'は', 'だれ', 'の', 'ですか'], 'その てちょうは だれの ですか。', 'その N は だれの ですか', 'その bắt buộc đi kèm danh từ phía sau (その手帳); だれの = của ai.'],
  [2, 'Chiếc ô kia là của anh Miller.', ['あの', '傘', 'は', 'ミラーさん', 'の', 'です'], 'あの かさは ミラーさんの です。', 'あの N は N1 の です', 'あの chỉ vật ở xa cả người nói và người nghe; lược bỏ danh từ lặp lại sau の.'],
  [2, 'Đây là quyển sách về máy tính.', ['これ', 'は', 'コンピューター', 'の', '本', 'です'], 'これは コンピューターの ほんです。', 'N1 の N2 (nội dung)', 'N1 の N2 diễn tả nội dung của sách/tạp chí/CD.'],

  // ===== BÀI 3: Địa điểm, xuất xứ & giá tiền =====
  [3, 'Nhà ăn ở tầng một của tòa nhà kia.', ['食堂', 'は', 'あの', 'ビル', 'の', '一階', 'です'], 'しょくどうは あの ビルの いっかいです。', 'N は [Địa điểm] です', 'Dùng trợ từ は + địa điểm + です để chỉ vị trí.'],
  [3, 'Chiếc đồng hồ này là sản phẩm của Nhật Bản.', ['この', '時計', 'は', '日本', 'の', '時計', 'です'], 'この とけいは にほんの とけいです。', 'N1 (Quốc gia/Hãng) の N2', 'N1 đứng trước の chỉ xuất xứ hoặc hãng sản xuất.'],
  [3, 'Đôi giày kia bao nhiêu tiền vậy?', ['あの', '靴', 'は', 'いくら', 'ですか'], 'あの くつは いくらですか。', 'N は いくらですか', 'いくら dùng để hỏi giá tiền của đồ vật.'],
  [3, 'Xin lỗi, nhà vệ sinh ở phía nào ạ?', ['すみません、', 'お手洗い', 'は', 'どちら', 'ですか'], 'すみません、おてあらいは どちらですか。', 'どちら (lịch sự của どこ)', 'どちら là cách hỏi địa điểm / phương hướng lịch sự hơn どこ.'],

  // ===== BÀI 4: Thời gian, thứ ngày & động từ cơ bản =====
  [4, 'Mỗi sáng tôi thức dậy lúc 6 giờ.', ['毎朝', '六時', 'に', '起きます'], 'まいあさ ろくじに おきます。', '[Thời điểm] に Vます', 'Trợ từ に đặt sau mốc thời gian có con số cụ thể (6時に). Không dùng に sau 毎朝.'],
  [4, 'Công ty làm việc từ 9 giờ đến 5 giờ.', ['会社', 'は', '九時', 'から', '五時', 'まで', 'です'], 'かいしゃは くじから ごじまでです。', 'N1 から N2 まで', 'から (từ) và まで (đến) chỉ khoảng thời gian bắt đầu và kết thúc.'],
  [4, 'Hôm qua tôi đã không học tiếng Nhật.', ['昨日', '日本語', 'を', '勉強しませんでした'], 'きのう にほんごを べんきょうしませんでした。', 'Vませんでした (Quá khứ phủ định)', 'Đuôi ませんでした diễn tả hành động đã không làm trong quá khứ.'],
  [4, 'Tối nay bạn học đến mấy giờ?', ['今晩', '何時', 'まで', '勉強しますか'], 'こんばん なんじまで べんきょうしますか。', '何時まで Vますか', 'Đặt từ để hỏi 何時 trước まで để hỏi mốc kết thúc.'],

  // ===== BÀI 5: Di chuyển, phương tiện & lịch trình =====
  [5, 'Mỗi ngày tôi đi đến công ty bằng tàu điện.', ['毎日', '電車', 'で', '会社', 'へ', '行きます'], 'まいにち でんしゃで かいしゃへ いきます。', '[Phương tiện] で [Địa điểm] へ 行きます', 'で chỉ phương tiện giao thông; へ chỉ phương hướng di chuyển.', ['電車で毎日会社へ行きます']],
  [5, 'Chủ nhật tôi đi Kyoto cùng với bạn.', ['日曜日', '友達', 'と', '京都', 'へ', '行きます'], 'にちようび ともだちと きょうとへ いきます。', '[Người] と Vます', 'Trợ từ と đặt sau danh từ chỉ người cùng thực hiện hành động.', ['友達と日曜日京都へ行きます']],
  [5, 'Tháng sau tôi sẽ về nước bằng máy bay.', ['来月', '飛行機', 'で', '国', 'へ', '帰ります'], 'らいげつ ひこうきで くにへ かえります。', '来月 + [Phương tiện] で 帰ります', '帰ります dùng khi trở về nhà, quê hương hoặc đất nước của mình.'],
  [5, 'Tôi đã đến Nhật Bản vào ngày 10 tháng 3.', ['三月十日', 'に', '日本', 'へ', '来ました'], 'さんがつ とおかに にほんへ きました。', '[Ngày tháng] に [Địa điểm] へ 来ました', 'Ngày tháng cụ thể bắt buộc dùng trợ từ に phía sau.'],

  // ===== BÀI 6: Hoạt động hàng ngày & rủ rê =====
  [6, 'Buổi sáng tôi ăn bánh mì và uống cà phê.', ['朝', 'パン', 'を', '食べて', 'コーヒー', 'を', '飲みます'], 'あさ パンを たべて コーヒーを のみます。', 'N を Vます', 'Trợ từ を đánh dấu tân ngữ trực tiếp chịu tác động của động từ.'],
  [6, 'Tôi mua hoa quả ở siêu thị gần nhà.', ['スーパー', 'で', '果物', 'を', '買います'], 'スーパーで くだものを かいます。', '[Địa điểm] で N を Vます', 'Trợ từ で đặt sau nơi diễn ra hành động (mua sắm, ăn uống, học tập).'],
  [6, 'Cuối tuần cùng đi xem phim nhé?', ['週末', '一緒に', '映画', 'を', '見ませんか'], 'しゅうまつ いっしょに えいがを みませんか。', '一緒に Vませんか', 'Vませんか dùng để mời mọc, rủ rê lịch sự.'],
  [6, 'Nghỉ giải lao một chút thôi nào!', ['ちょっと', '休みましょう'], 'ちょっと やすみましょう。', 'Vましょう', 'Vましょう dùng để đề nghị cùng làm gì đó hoặc đồng ý lời mời.'],

  // ===== BÀI 7: Công cụ, cho – nhận & gia đình =====
  [7, 'Tôi ăn cơm bằng đũa.', ['はし', 'で', 'ご飯', 'を', '食べます'], 'はしで ごはんを たべます。', '[Công cụ] で Vます', 'Trợ từ で chỉ công cụ, phương tiện hoặc ngôn ngữ dùng để thực hiện hành động.'],
  [7, 'Tôi viết báo cáo bằng tiếng Nhật.', ['日本語', 'で', 'レポート', 'を', '書きます'], 'にほんごで レポートを かきます。', '[Ngôn ngữ] で Vます', 'Dùng で sau tên ngôn ngữ (日本語で, 英語で).'],
  [7, 'Tôi đã tặng hoa cho mẹ vào ngày sinh nhật.', ['私', 'は', '母', 'に', '花', 'を', 'あげました'], 'わたしは ははに はなを あげました。', '[Người nhận] に N を あげます', 'あげます (tặng/cho) đi với trợ từ に sau người nhận.'],
  [7, 'Tôi đã nhận được quyển sách này từ thầy giáo.', ['先生', 'に', 'この', '本', 'を', 'もらいました'], 'せんせいに この ほんを もらいました。', '[Người cho] に/から N を もらいます', 'もらいます (nhận) đi với に hoặc から sau người cho.'],

  // ===== BÀI 8: Tính từ đuôi い & đuôi な =====
  [8, 'Núi Phú Sĩ cao và rất đẹp.', ['富士山', 'は', '高くて', 'とても', 'きれいです'], 'ふじさんは たかくて とても きれいです。', 'Tính từ い + くて / Tính từ な', 'きれい là tính từ đuôi な (dù kết thúc bằng い).'],
  [8, 'Thành phố Tokyo là một thành phố náo nhiệt.', ['東京', 'は', 'にぎやかな', '町', 'です'], 'とうきょうは にぎやかな まちです。', 'Adj-な + な + N', 'Tính từ đuôi な bắt buộc phải thêm な khi đứng trước bổ nghĩa cho danh từ.'],
  [8, 'Cơm ở nhà ăn hôm nay không nóng lắm.', ['食堂', 'の', 'ご飯', 'は', 'あまり', '熱くないです'], 'しょくどうの ごはんは あまり あつくないです。', 'あまり + Phủ định', 'Phó từ あまり luôn đi kèm thể phủ định mang nghĩa "không ~ lắm".'],
  [8, 'Cuộc sống ở Nhật Bản thế nào?', ['日本', 'の', '生活', 'は', 'どう', 'ですか'], 'にほんの せいかつは どうですか。', 'N は どうですか', 'どうですか dùng để hỏi cảm nhận, ấn tượng về một việc/địa điểm.'],

  // ===== BÀI 9: Sở thích, năng lực & lý do (～から) =====
  [9, 'Tôi rất thích âm nhạc Nhật Bản.', ['私', 'は', '日本', 'の', '音楽', 'が', '大好きです'], 'わたしは にほんの おんがくが だいすきです。', 'N が 好き / 大好きです', 'Động từ/tính từ chỉ sở thích và năng lực dùng trợ từ が (không dùng を).'],
  [9, 'Anh Santos hát tiếng Nhật rất giỏi.', ['サントスさん', 'は', '歌', 'が', 'とても', '上手です'], 'サントスさんは うたが とても じょうずです。', 'N が 上手です', '上手 (giỏi) dùng để khen người khác và đi với trợ từ が.'],
  [9, 'Tôi hoàn toàn không hiểu chữ Kanji.', ['漢字', 'が', 'ぜんぜん', '分かりません'], 'かんじが ぜんぜん わかりません。', 'ぜんぜん + Phủ định', 'ぜんぜん luôn đi kèm thể phủ định mang nghĩa "hoàn toàn không".'],
  [9, 'Vì không có thời gian nên tôi không đọc báo.', ['時間', 'が', 'ありません', 'から、', '新聞', 'を', '読みません'], 'じかんが ありませんから、しんぶんを よみません。', '[Nguyên nhân] から、[Kết quả]', 'から đặt ngay sau mệnh đề chỉ lý do/nguyên nhân.'],

  // ===== BÀI 10: Sự tồn tại (あります・います) & vị trí =====
  [10, 'Ở trong phòng học có thầy giáo và học sinh.', ['教室', 'に', '先生', 'と', '学生', 'が', 'います'], 'きょうしつに せんせいと がくせいが います。', '[Địa điểm] に [Người/Động vật] が います', 'Dùng います cho người/động vật và あります cho đồ vật/cây cối.'],
  [10, 'Trên bàn có quyển sách và chiếc bút chì.', ['机', 'の', '上', 'に', '本', 'と', '鉛筆', 'が', 'あります'], 'つくえの うえに ほんと えんぴつが あります。', 'N1 の [Vị trí] に N2 が あります', 'Vị trí trên bàn = 机の上; kết thúc bằng あります vì sách & bút là đồ vật.'],
  [10, 'Ngân hàng nằm ở bên cạnh bưu điện.', ['銀行', 'は', '郵便局', 'の', '隣', 'に', 'あります'], 'ぎんこうは ゆうびんきょくの となりに あります。', 'N1 は N2 の 隣 に あります', 'Khi N1 là chủ đề đã xác định, dùng trợ từ は đầu câu.'],
  [10, 'Trong hộp có táo, quýt và nhiều thứ khác.', ['箱', 'の', '中', 'に', 'りんご', 'や', 'みかん', 'など', 'が', 'あります'], 'はこの なかに りんごや みかんなどが あります。', 'N1 や N2 など', 'や〜など dùng để liệt kê tiêu biểu một vài vật trong số nhiều vật.'],

  // ===== BÀI 11: Số lượng, thời lượng & bưu điện =====
  [11, 'Cho tôi bốn quả táo và hai quả quýt.', ['りんご', 'を', '四つ', 'と', 'みかん', 'を', '二つ', 'ください'], 'りんごを よっつと みかんを ふたつ ください。', 'N を [Số lượng] ください', 'Số lượng đặt sau trợ từ を và trước động từ (không đặt trợ từ sau lượng từ).'],
  [11, 'Gia đình tôi có bốn người.', ['私', 'の', '家族', 'は', '四人', 'です'], 'わたしの かぞくは よにんです。', '～人 (4 người = よにん)', 'Chú ý 4 người đọc là よにん, không đọc よんにん.'],
  [11, 'Đi từ nhà đến ga mất khoảng 15 phút.', ['家', 'から', '駅', 'まで', '十五分', 'ぐらい', 'かかります'], 'いえから えきまで じゅうごふんぐらい かかります。', '[Thời lượng] ぐらい かかります', 'かかります diễn tả sự tiêu tốn thời gian hoặc tiền bạc.'],
  [11, 'Một tuần tôi học tiếng Nhật ba lần.', ['一週間', 'に', '三回', '日本語', 'を', '勉強します'], 'いっしゅうかんに さんかい にほんごを べんきょうします。', '[Khoảng thời gian] に [Số lần] Vます', 'Trợ từ に chỉ tần suất thực hiện hành động trong một chu kỳ thời gian.'],

  // ===== BÀI 12: Quá khứ tính từ & so sánh =====
  [12, 'Hôm qua trời đã rất lạnh.', ['昨日', 'は', 'とても', '寒かったです'], 'きのうは とても さむかったです。', 'Adj-い → かったです', 'Quá khứ khẳng định của tính từ い: bỏ い thêm かったです.'],
  [12, 'Bài kiểm tra tuần trước đã không khó lắm.', ['先週', 'の', '試験', 'は', 'あまり', '難しくなかったです'], 'せんしゅうの しけんは あまり むずかしくなかったです。', 'Adj-い → くなかったです', 'Quá khứ phủ định của tính từ い: bỏ い thêm くなかったです.'],
  [12, 'Tàu Shinkansen nhanh hơn xe buýt.', ['新幹線', 'は', 'バス', 'より', '速いです'], 'しんかんせんは バスより はやいです。', 'A は B より Adj です', 'より đặt sau đối tượng làm chuẩn so sánh (B).'],
  [12, 'Trong các mùa trong năm, tôi thích mùa xuân nhất.', ['一年', 'で', '春', 'が', '一番', '好きです'], 'いちねんで はるが いちばん すきです。', '[Phạm vi] で N が 一番 Adj です', 'Dùng が trước 一番 để nhấn mạnh đối tượng nhất trong phạm vi.'],

  // ===== BÀI 13: Mong muốn (ほしい・Vたい) & mục đích =====
  [13, 'Bây giờ tôi muốn có một chiếc máy tính mới.', ['今', '新しい', 'パソコン', 'が', 'ほしいです'], 'いま あたらしい パソコンが ほしいです。', 'N が ほしいです', 'ほしい diễn tả mong muốn sở hữu đồ vật, đi với trợ từ が.'],
  [13, 'Tôi muốn đi du lịch Nhật Bản vào năm sau.', ['来年', '日本', 'へ', '旅行', 'に', '行きたいです'], 'らいねん にほんへ りょこうに いきたいです。', 'Vたいです / [Mục đích] に 行きます', 'Bỏ ます thêm たいです diễn tả mong muốn làm hành động gì đó.'],
  [13, 'Tôi đi đến bách hóa để mua giày.', ['デパート', 'へ', '靴', 'を', '買い', 'に', '行きます'], 'デパートへ くつを かいに いきます。', '[Địa điểm] へ V(bỏ ます) に 行きます', 'Cấu trúc đi đâu để làm gì: động từ mục đích bỏ ます + に + 行きます/来ます/帰ります.'],
  [13, 'Vì khát nước nên tôi muốn uống cái gì đó.', ['のど', 'が', '渇きました', 'から、', '何か', '飲みたいです'], 'のどが かわきましたから、なにか のみたいです。', '何か + Vたいです', '何か mang nghĩa "cái gì đó" (thường lược bỏ を/が sau 何か).'],

  // ===== BÀI 14: Thể て (Vてください・Vています・Vましょうか) =====
  [14, 'Xin hãy viết tên và địa chỉ vào đây.', ['ここ', 'に', '名前', 'と', '住所', 'を', '書いてください'], 'ここに なまえと じゅうしょを かいてください。', 'Vてください', 'Cấu trúc yêu cầu / nhờ vả lịch sự; 書きます (nhóm I) → 書いて.'],
  [14, 'Bây giờ anh Miller đang gọi điện thoại.', ['今', 'ミラーさん', 'は', '電話', 'を', 'かけています'], 'いま ミラーさんは でんわを かけています。', 'Vています (Đang diễn ra)', 'Vています diễn tả hành động đang diễn ra ngay lúc nói.', ['ミラーさんは今電話をかけています']],
  [14, 'Để tôi mang hành lý giúp bạn nhé?', ['荷物', 'を', '持ちましょうか'], 'にもつを もちましょうか。', 'Vましょうか (Đề nghị giúp đỡ)', 'Người nói chủ động đề nghị làm giúp việc gì cho người nghe.'],
  [14, 'Xin hãy đợi một chút ở đây.', ['ここ', 'で', 'ちょっと', '待ってください'], 'ここで ちょっと まってください。', 'Vてください (待ちます → 待って)', '待ちます thuộc nhóm I đuôi ち → đổi thành って.'],

  // ===== BÀI 15: Xin phép, cấm đoán & trạng thái =====
  [15, 'Tôi chụp ảnh ở đây có được không ạ?', ['ここ', 'で', '写真', 'を', '撮っても', 'いいですか'], 'ここで しゃしんを とっても いいですか。', 'Vてもいいですか (Xin phép)', 'Động từ thể て + もいいですか dùng để xin phép lịch sự.'],
  [15, 'Không được hút thuốc lá ở trong phòng này.', ['この', '部屋', 'で', 'たばこ', 'を', '吸っては', 'いけません'], 'この へやで たばこを すっては いけません。', 'Vてはいけません (Cấm đoán)', 'Thể て + はいけません diễn tả sự cấm đoán hoặc quy định.'],
  [15, 'Chị gái tôi đang sống ở Osaka.', ['姉', 'は', '大阪', 'に', '住んでいます'], 'あねは おおさかに すんでいます。', 'Vています (Trạng thái lâu dài)', '住んでいます (đang sống ở), 知っています (biết), 結婚しています (đã kết hôn).'],
  [15, 'Bạn có biết số điện thoại của anh Yamada không?', ['山田さん', 'の', '電話番号', 'を', '知っていますか'], 'やまださんの でんわばんごうを しっていますか。', '知っていますか / 知りません', 'Lưu ý: Phủ định của 知っています là 知りません (không dùng 知っていません).'],

  // ===== BÀI 16: Nối câu với thể て & mô tả đặc điểm =====
  [16, 'Sáng nay tôi chạy bộ, tắm vòi sen rồi đến công ty.', ['今朝', 'ジョギング', 'をして、', 'シャワー', 'を', '浴びて、', '会社へ行きました'], 'けさ ジョギングをして、シャワーを あびて、かいしゃへ いきました。', 'V1て、V2て、V3ます', 'Dùng thể て để liệt kê chuỗi hành động xảy ra theo thứ tự thời gian.'],
  [16, 'Sau khi ăn tối xong tôi sẽ học bài.', ['晩ご飯', 'を', '食べて', 'から、', '勉強します'], 'ばんごはんを たべてから、べんきょうします。', 'V1てから、V2ます', 'Diễn tả làm xong V1 rồi sau đó mới làm V2.'],
  [16, 'Cô Maria tóc dài và rất tốt bụng.', ['マリアさん', 'は', '髪', 'が', '長くて', '親切です'], 'マリアさんは かみが ながくて しんせつです。', 'N1 は N2 が Adj', 'Mẫu câu miêu tả bộ phận/đặc điểm nổi bật của người hoặc địa điểm.'],
  [16, 'Tôi đổi tàu ở ga Tokyo rồi đi về nhà.', ['東京駅', 'で', '電車', 'を', '乗り換えて、', '家へ帰ります'], 'とうきょうえきで でんしゃを のりかえて、いえへ かえります。', 'V1て、V2ます', '乗り換えます (chuyển tàu) chia thể て nối sang hành động tiếp theo.'],

  // ===== BÀI 17: Thể ない (xin đừng, phải làm, không cần) =====
  [17, 'Xin đừng quên hộ chiếu nhé.', ['パスポート', 'を', '忘れないで', 'ください'], 'パスポートを わすれないで ください。', 'Vないでください (Xin đừng)', 'Thể ない + でください dùng để khuyên/nhờ ai đừng làm gì.'],
  [17, 'Trước thứ Bảy tôi phải trả sách cho thư viện.', ['土曜日', 'までに', '本', 'を', '返さなければ', 'なりません'], 'どようびまでに ほんを かえさなければ なりません。', 'Vなければなりません (Phải làm)', 'までに chỉ hạn chót (trước hoặc chậm nhất vào mốc đó).'],
  [17, 'Ngày mai là ngày nghỉ nên không cần phải dậy sớm.', ['明日', 'は', '休みですから、', '早く', '起きなくても', 'いいです'], 'あしたは やすみですから、はやく おきなくても いいです。', 'Vなくてもいいです (Không cần)', 'Bỏ い của thể ない thêm くてもいいです mang nghĩa "không cần làm cũng được".'],
  [17, 'Xin đừng chụp ảnh trong viện bảo tàng.', ['美術館', 'の', '中', 'で', '写真', 'を', '撮らないでください'], 'びじゅつかんの なかで しゃしんを とらないでください。', 'Vないでください', '撮ります (nhóm I) → 撮らないでください.'],

  // ===== BÀI 18: Thể từ điển (Vる), khả năng & sở thích =====
  [18, 'Anh Minh có thể nói được tiếng Nhật.', ['ミンさん', 'は', '日本語', 'を', '話す', 'ことが', 'できます'], 'ミンさんは にほんごを はなす ことが できます。', 'Vる ことができます (Có thể)', 'Động từ thể từ điển + ことができます diễn tả năng lực hoặc khả năng.'],
  [18, 'Sở thích của tôi là chụp ảnh phong cảnh.', ['私', 'の', '趣味', 'は', '写真', 'を', '撮ることです'], 'わたしの しゅみは しゃしんを とることです。', '趣味は Vることです', 'Biến động từ thành danh từ bằng cách thêm こと sau thể từ điển.'],
  [18, 'Trước khi đi ngủ tôi luôn đọc sách.', ['寝る', '前に、', 'いつも', '本', 'を', '読みます'], 'ねる まえに、いつも ほんを よみます。', 'Vる 前に (Trước khi)', '前に luôn đi với động từ thể từ điển dù câu ở thì hiện tại hay quá khứ.'],
  [18, 'Tôi có thể viết khoảng 100 chữ Kanji.', ['漢字', 'を', '百', 'ぐらい', '書く', 'ことが', 'できます'], 'かんじを ひゃくぐらい かく ことが できます。', 'Vる ことができます', '書きます → 書くことができます.'],

  // ===== BÀI 19: Thể た (kinh nghiệm, liệt kê & biến đổi) =====
  [19, 'Tôi đã từng leo núi Phú Sĩ một lần.', ['富士山', 'に', '登った', 'ことが', 'あります'], 'ふじさんに のぼった ことが あります。', 'Vた ことがあります (Đã từng)', 'Thể た + ことがあります diễn tả kinh nghiệm đã từng trải qua.'],
  [19, 'Ngày nghỉ tôi lúc thì mua sắm, lúc thì xem phim.', ['休みの日', 'は', '買い物したり、', '映画を見たり', 'します'], 'やすみのひは かいものしたり、えいがを みたり します。', 'V1たり、V2たり します', 'Liệt kê các hành động tiêu biểu (không theo thứ tự cố định).'],
  [19, 'Trời đã trở nên ấm áp hơn rồi nhỉ.', ['暖かく', 'なりました', 'ね'], 'あたたかく なりましたね。', 'Adj-い(く) / Adj-な(に) なります', 'Diễn tả sự biến đổi trạng thái (ấm lên, khỏe ra, giỏi hơn).'],
  [19, 'Tôi chưa từng ăn món Natto bao giờ.', ['納豆', 'を', '食べた', 'ことが', 'ありません'], 'なっとうを たべた ことが ありません。', 'Vた ことがありません (Chưa từng)', 'Dạng phủ định của kinh nghiệm dùng ことがありません.'],

  // ===== BÀI 20: Thể thông thường (普通形) =====
  [20, 'Ngày mai cậu có đi Tokyo không?', ['明日', '東京', 'へ', '行く？'], 'あした とうきょうへ いく？', 'Thể thông thường (Vる)', 'Trong giao tiếp thân mật, lược bỏ か và lên giọng ở cuối câu.'],
  [20, 'Không, tớ không đi vì tớ bận.', ['ううん、', '忙しい', 'から、', '行かない'], 'ううん、いそがしいから、いかない。', 'Thể thông thường (Adj-い + から + Vない)', 'ううん là dạng thân mật của いいえ; 行かない là thể thông thường của 行きません.'],
  [20, 'Bộ phim hôm qua rất thú vị đấy.', ['昨日', 'の', '映画', 'は', 'とても', 'おもしろかったよ'], 'きのうの えいがは とても おもしろかったよ。', 'Thể thông thường (Quá khứ Adj-い)', 'Bỏ です sau おもしろかった để chuyển sang thể thông thường.'],
  [20, 'Cậu đã ăn cơm trưa chưa?', ['もう', '昼ご飯', 'を', '食べた？'], 'もう ひるごはんを たべた？', 'もう Vた？ (Đã ~ chưa?)', 'Thể thông thường quá khứ của 食べました là 食べた.'],

  // ===== BÀI 21: Trình bày ý kiến (と思います・と言います) =====
  [21, 'Tôi nghĩ ngày mai trời sẽ mưa.', ['明日', '雨', 'が', '降る', 'と', '思います'], 'あした あめが ふると おもいます。', '[Thể thông thường] と思います', 'Động từ/tính từ trước と思います phải chia về thể thông thường (降る).'],
  [21, 'Tôi nghĩ giá cả ở Nhật Bản khá đắt.', ['日本', 'は', '物価', 'が', '高い', 'と', '思います'], 'にほんは ぶっかが たかいと おもいます。', 'Adj-い + と思います', 'Dùng để nêu ý kiến, nhận xét cá nhân một cách nhẹ nhàng.'],
  [21, 'Anh ấy đã nói rằng tuần sau sẽ về nước.', ['彼', 'は', '来週', '国へ帰る', 'と', '言いました'], 'かれは らいしゅう くにへ かえると いいました。', '[Thể thông thường] と言いました', 'Trích dẫn gián tiếp lời nói của người khác dùng thể thông thường + と言います.'],
  [21, 'Bữa tiệc hôm nay vui quá nhỉ?', ['今日', 'の', 'パーティー', 'は', '楽しかった', 'でしょう？'], 'きょうの パーティーは たのしかったでしょう？', '[Thể thông thường] でしょう？', 'でしょう lên giọng ở cuối câu để xác nhận sự đồng tình của người nghe.'],

  // ===== BÀI 22: Mệnh đề bổ nghĩa cho danh từ =====
  [22, 'Đây là chiếc bánh mà chị tôi đã làm.', ['これ', 'は', '姉', 'が', '作った', 'ケーキ', 'です'], 'これは あねが つくった ケーキです。', '[Mệnh đề định ngữ] + N', 'Chủ ngữ trong mệnh đề bổ nghĩa dùng trợ từ が (姉が作った), không dùng は.'],
  [22, 'Người đang đeo kính kia là anh Miller.', ['めがね', 'を', 'かけている', '人', 'は', 'ミラーさんです'], 'めがねを かけている ひとは ミラーさんです。', 'Vている + N', 'Cụm めがねをかけている đứng trước bổ nghĩa trực tiếp cho 人.'],
  [22, 'Tôi không có thời gian để ăn sáng.', ['朝ご飯', 'を', '食べる', '時間', 'が', 'ありません'], 'あさごはんを たべる じかんが ありません。', 'Vる + 時間 / 約束 / 用事', 'Động từ thể từ điển bổ nghĩa trực tiếp cho danh từ 時間.'],
  [22, 'Quyển sách tôi mua hôm qua rất thú vị.', ['昨日', '買った', '本', 'は', 'とても', 'おもしろいです'], 'きのう かった ほんは とても おもしろいです。', 'Vた + N は Adj です', 'Mệnh đề 昨日買った đóng vai trò định ngữ cho 本.'],

  // ===== BÀI 23: Mệnh đề thời gian (～とき) & điều kiện (～と) =====
  [23, 'Khi không hiểu nghĩa thì tôi tra từ điển.', ['意味', 'が', '分からない', 'とき、', '辞書', 'を', '引きます'], 'いみが わからない とき、じしょを ひきます。', 'Vない とき (Khi ~)', 'Động từ/tính từ trước とき chia ở thể thông thường.'],
  [23, 'Khi rảnh rỗi tôi thường nghe nhạc.', ['ひまな', 'とき、', 'よく', '音楽', 'を', '聞きます'], 'ひまな とき、よく おんがくを ききます。', 'Adj-な + な + とき', 'Tính từ đuôi な thêm な trước とき; Danh từ thêm の trước とき.'],
  [23, 'Nếu bấm nút này thì tiền thừa sẽ ra.', ['この', 'ボタン', 'を', '押す', 'と、', 'おつり', 'が', '出ます'], 'この ボタンを おすと、おつりが でます。', 'Vる と (Hễ ~ thì tất yếu ~)', 'Vる と diễn tả kết quả tất yếu của máy móc, tự nhiên hoặc chỉ đường.'],
  [23, 'Rẽ phải ở góc kia thì có bưu điện.', ['あの', '角', 'を', '右へ', '曲がる', 'と、', '郵便局があります'], 'あの かどを みぎへ まがると、ゆうびんきょくが あります。', 'Vる と (Chỉ đường)', 'Dùng と rất phổ biến khi hướng dẫn đường đi ở Nhật.'],

  // ===== BÀI 24: Cho nhận hành động (Vてあげます・くれます・もらいます) =====
  [24, 'Tôi đã chỉ đường đến nhà ga cho người khách du lịch.', ['私', 'は', '旅行者', 'に', '道', 'を', '教えてあげました'], 'わたしは りょこうしゃに みちを おしえてあげました。', 'Vてあげます (Làm giúp ai)', 'Diễn tả mình làm một việc tốt cho người khác.'],
  [24, 'Anh Yamada đã sửa xe đạp giúp tôi.', ['山田さん', 'は', '自転車', 'を', '修理して', 'くれました'], 'やまださんは じてんしゃを しゅうりして くれました。', 'Vてくれます (Ai đó làm giúp tôi)', 'Chủ ngữ là người làm giúp (山田さん), người nhận là "tôi" (có thể lược 私に).'],
  [24, 'Tôi đã nhờ chị gái dạy tiếng Nhật cho mình.', ['私', 'は', '姉', 'に', '日本語', 'を', '教えてもらいました'], 'わたしは あねに にほんごを おしえてもらいました。', 'Vてもらいます (Được ai làm giúp)', 'Chủ ngữ là người nhận (私), người thực hiện đi với trợ từ に.'],
  [24, 'Mẹ đã gửi trái cây cho tôi.', ['母', 'が', '果物', 'を', '送って', 'くれました'], 'ははが くだものを おくって くれました。', 'Vてくれます', '送ります → 送ってくれます (gửi cho tôi).'],

  // ===== BÀI 25: Điều kiện giả định (～たら) & nhượng bộ (～ても) =====
  [25, 'Nếu trời mưa thì tôi sẽ không đi công viên.', ['雨', 'が', '降ったら、', '公園', 'へ', '行きません'], 'あめが ふったら、こうえんへ いきません。', 'Vたら (Nếu ~ thì)', 'Lấy thể た của động từ/tính từ thêm ら để tạo câu điều kiện giả định.'],
  [25, 'Nếu có 100 triệu yên tôi muốn đi du lịch vòng quanh thế giới.', ['一億円', 'あったら、', '世界', 'を', '旅行したいです'], 'いちおくえん あったら、せかいを りょこうしたいです。', 'N が あったら (Nếu có ~)', 'あります → あったら.'],
  [25, 'Dù có nghĩ thế nào đi nữa tôi cũng không hiểu.', ['いくら', '考えても、', '分かりません'], 'いくら かんがえても、わかりません。', 'いくら Vても (Dù ~ thế nào cũng)', 'Thể て + も diễn tả ý nhượng bộ "dù ~ nhưng vẫn ~".'],
  [25, 'Dù đắt nhưng vì tiện lợi nên tôi muốn mua.', ['高くても、', '便利ですから、', '買いたいです'], 'たかくても、べんりですから、かいたいです。', 'Adj-い(くても) (Dù ~ nhưng)', 'Tính từ đuôi い bỏ い thêm くても (高い → 高くても).'],
]

export const MINNA_GRAMMAR_EXERCISES: GrammarExercise[] = RAW_MINNA.map(
  ([lessonNumber, vietnamese, chunks, reading, grammarPoint, explanation, altAnswers], idx) => ({
    id: `curated-minna-l${lessonNumber}-${idx + 1}`,
    topicId: 'minna-no-nihongo-n5',
    lessonNumber,
    vietnamese,
    chunks,
    japanese: chunks.join('') + (reading.endsWith('？') ? '？' : '。'),
    reading,
    grammarPoint,
    explanation,
    altAnswers,
    curated: true,
  }),
)
