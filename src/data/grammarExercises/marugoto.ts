import type { GrammarExercise } from '../../utils/sentenceBuilder'

type RawMarugotoEx = [
  lessonNumber: number,
  vietnamese: string,
  chunks: string[],
  reading: string,
  grammarPoint: string,
  explanation?: string,
  altAnswers?: string[],
]

const RAW_MARUGOTO: RawMarugotoEx[] = [
  // Bài 1–2 (lessonNumber: 1)
  [1, 'Xin hãy nói thêm một lần nữa ạ.', ['もう', 'いちど', 'いって', 'ください'], 'もう いちど いって ください。', 'Câu dùng trong lớp học', 'もういちど = thêm một lần nữa; いってください = xin hãy nói.'],
  [1, 'Xin hãy nói chậm một chút ạ.', ['もう', 'すこし', 'ゆっくり', 'いってください'], 'もう すこし ゆっくり いってください。', 'もうすこし ゆっくり', 'ゆっくり = chậm rãi; câu cực kỳ hữu ích khi nghe chưa kịp.'],
  [1, 'Chào cô giáo, hẹn gặp lại vào tuần sau ạ.', ['せんせい、', 'さようなら。', 'また', 'らいしゅう'], 'せんせい、さようなら。また らいしゅう。', 'Chào tạm biệt', 'また らいしゅう = hẹn gặp lại tuần sau.'],
  [1, 'Cái này bằng tiếng Nhật nói thế nào ạ?', ['これ', 'は', 'にほんご', 'で', 'なんですか'], 'これは にほんごで なんですか。', 'N は にほんごで なんですか', 'Dùng trợ từ で sau にほんご để hỏi cách gọi trong tiếng Nhật.'],

  // Bài 3 (lessonNumber: 3)
  [3, 'Tôi tên là Minh. Rất mong được giúp đỡ.', ['わたし', 'は', 'ミン', 'です。', 'よろしく', 'おねがいします'], 'わたしは ミンです。よろしく おねがいします。', 'Giới thiệu bản thân', 'よろしくおねがいします luôn đặt ở cuối lời tự giới thiệu.'],
  [3, 'Tôi đến từ Việt Nam.', ['ベトナム', 'から', 'きました'], 'ベトナムから きました。', '[Quê quán] から きました', 'から きました mang nghĩa "đến từ ~".'],
  [3, 'Công việc của tôi là kỹ sư.', ['しごと', 'は', 'エンジニア', 'です'], 'しごとは エンジニアです。', 'しごとは [Nghề nghiệp] です', 'Giới thiệu nghề nghiệp một cách tự nhiên theo Marugoto A1.'],
  [3, 'Quê hương của chị là ở đâu vậy?', ['おくに', 'は', 'どちら', 'ですか'], 'おくには どちらですか。', 'おくには どちらですか', 'Cách hỏi quê quán / đất nước lịch sự.'],

  // Bài 4 (lessonNumber: 4)
  [4, 'Gia đình tôi có bốn người.', ['かぞく', 'は', 'よにん', 'です'], 'かぞくは よにんです。', 'かぞくは ～にんです', '4 người đọc đặc biệt là よにん.'],
  [4, 'Chị gái tôi đang sống ở Hà Nội.', ['あね', 'は', 'ハノイ', 'に', 'すんでいます'], 'あねは ハノイに すんでいます。', '[Nơi chốn] に すんでいます', 'すんでいます diễn tả trạng thái đang sinh sống tại một nơi.'],
  [4, 'Em trai tôi năm nay 18 tuổi.', ['おとうと', 'は', 'じゅうはっさい', 'です'], 'おとうとは じゅうはっさいです。', 'Nói tuổi tác (～さい)', '8 tuổi / 18 tuổi biến âm thành はっさい.'],
  [4, 'Tôi có thể nói một chút tiếng Nhật.', ['にほんご', 'が', 'すこし', 'できます'], 'にほんごが すこし できます。', '[Ngôn ngữ] が できます', 'できます đi với trợ từ が để chỉ năng lực ngôn ngữ.'],

  // Bài 5 (lessonNumber: 5)
  [5, 'Sáng nào tôi cũng ăn bánh mì và trứng.', ['まいあさ', 'パン', 'と', 'たまご', 'を', 'たべます'], 'まいあさ パンと たまごを たべます。', 'N1 と N2 を たべます', 'Trợ từ と nối 2 danh từ (bánh mì và trứng).'],
  [5, 'Tôi không ăn thịt, nhưng tôi ăn cá.', ['にく', 'は', 'たべません', 'が、', 'さかな', 'は', 'たべます'], 'にくは たべませんが、さかなは たべます。', 'N1 は ～が、N2 は ～ (Tương phản)', 'Dùng trợ từ は thay cho を để nhấn mạnh sự tương phản giữa hai món.'],
  [5, 'Tôi thường uống trà vào buổi sáng.', ['あさ', 'よく', 'おちゃ', 'を', 'のみます'], 'あさ よく おちゃを のみます。', 'Phó từ tần suất (よく)', 'よく đứng trước cụm động từ mang nghĩa "thường xuyên".'],
  [5, 'Bạn có dùng cà phê không?', ['コーヒー', 'は', 'いかが', 'ですか'], 'コーヒーは いかがですか。', 'N は いかがですか (Mời lịch sự)', 'いかがですか là cách mời đồ ăn, đồ uống lịch sự.'],

  // Bài 6 (lessonNumber: 6)
  [6, 'Cho tôi hai bát mì Ramen và một cốc bia.', ['ラーメン', 'を', 'ふたつ', 'と', 'ビール', 'を', 'ひとつ', 'ください'], 'ラーメンを ふたつと ビールを ひとつ ください。', 'Gọi món ở nhà hàng', 'Dùng bộ đếm ひとつ・ふたつ + ください khi gọi món.'],
  [6, 'Món cà ri này hơi cay nhưng rất ngon.', ['この', 'カレー', 'は', 'ちょっと', 'からいですが、', 'おいしいです'], 'この カレーは ちょっと からいですが、おいしいです。', '～ですが、～', 'が nối hai vế mang ý nghĩa đối lập nhẹ ("nhưng").'],
  [6, 'Bữa trưa hôm nay chúng ta ăn ở đâu nhỉ?', ['きょう', 'の', 'ひるごはん', 'は', 'どこで', 'たべますか'], 'きょうの ひるごはんは どこで たべますか。', 'どこで Vますか', 'Dùng で sau どこ để hỏi địa điểm diễn ra hành động ăn.'],
  [6, 'Quán ăn kia vừa rẻ vừa ngon.', ['あの', 'みせ', 'は', 'やすくて', 'おいしいです'], 'あの みせは やすくて おいしいです。', 'Adj-い(くて) + Adj', 'Nối hai tính từ cùng chiều bằng くて.'],

  // Bài 7 (lessonNumber: 7)
  [7, 'Nhà tôi nhỏ nhưng rất yên tĩnh.', ['わたし', 'の', 'いえ', 'は', 'せまいですが、', 'しずかです'], 'わたしの いえは せまいですが、しずかです。', 'Miêu tả nhà cửa', 'せまい (hẹp/nhỏ), しずか (yên tĩnh).'],
  [7, 'Trong phòng tôi có một chiếc giường và bàn học.', ['へや', 'に', 'ベッド', 'と', 'つくえ', 'が', 'あります'], 'へやに ベッドと つくえが あります。', '[Nơi] に N が あります', 'Miêu tả đồ đạc hiện có trong phòng.'],
  [7, 'Nhà tôi có nuôi một con mèo.', ['いえ', 'に', 'ねこ', 'が', 'いっぴき', 'います'], 'いえに ねこが いっぴき います。', '[Nơi] に [Động vật] が います', 'Động vật dùng います; 1 con mèo = いっぴき.'],
  [7, 'Ở phòng khách không có tivi.', ['リビング', 'に', 'テレビ', 'は', 'ありません'], 'リビングに テレビは ありません。', 'N は ありません', 'Trong câu phủ định tồn tại, trợ từ が thường đổi thành は.'],

  // Bài 8 (lessonNumber: 8)
  [8, 'Chiếc điều khiển nằm ở trên bàn.', ['リモコン', 'は', 'テーブル', 'の', 'うえ', 'に', 'あります'], 'リモコンは テーブルの うえに あります。', 'N1 は N2 の [Vị trí] に あります', 'テーブルのうえ = trên bàn.'],
  [8, 'Quả bóng ở bên dưới chiếc ghế.', ['ボール', 'は', 'いす', 'の', 'した', 'に', 'あります'], 'ボールは いすの したに あります。', 'N2 の した に あります', 'した = bên dưới.'],
  [8, 'Cảm ơn đã đến chơi nhà mình. Xin mời vào!', ['ようこそ！', 'どうぞ', 'はいって', 'ください'], 'ようこそ！どうぞ はいって ください。', 'Đón khách đến thăm nhà', 'どうぞ Vてください = xin mời làm gì đó.'],
  [8, 'Trong tủ lạnh có nước cam và sữa.', ['れいぞうこ', 'の', 'なか', 'に', 'ジュース', 'と', 'ぎゅうにゅう', 'が', 'あります'], 'れいぞうこの なかに ジュースと ぎゅうにゅうが あります。', 'N の なか に ～があります', 'なか = bên trong.'],

  // Bài 9 (lessonNumber: 9)
  [9, 'Hàng ngày tôi đi ngủ lúc 11 giờ rưỡi tối.', ['まいにち', 'よる', 'じゅういちじはん', 'に', 'ねます'], 'まいにち よる じゅういちじはんに ねます。', '[Giờ] に Vます', '～じはん = giờ rưỡi; đặt に sau giờ cụ thể.'],
  [9, 'Công việc của tôi bắt đầu từ 8 giờ sáng.', ['しごと', 'は', 'あさ', 'はちじ', 'から', 'はじまります'], 'しごとは あさ はちじから はじまります。', '[Giờ] から はじまります', 'から chỉ thời điểm bắt đầu.'],
  [9, 'Bạn thường thức dậy lúc mấy giờ?', ['いつも', 'なんじ', 'に', 'おきますか'], 'いつも なんじに おきますか。', 'なんじに Vますか', 'Đặt に ngay sau từ hỏi giờ なんじ.'],
  [9, 'Tối qua tôi đã xem phim đến 10 giờ.', ['きのう', 'の', 'よる', 'じゅうじ', 'まで', 'えいがをみました'], 'きのうの よる じゅうじまで えいがを みました。', '[Giờ] まで Vました', 'まで chỉ thời điểm kết thúc của hành động.'],

  // Bài 10 (lessonNumber: 10)
  [10, 'Sinh nhật của tôi là ngày 20 tháng 4.', ['たんじょうび', 'は', 'しがつ', 'はつか', 'です'], 'たんじょうびは しがつ はつかです。', 'Ngày tháng (20日 = はつか)', 'Tháng 4 = しがつ; ngày 20 đọc đặc biệt là はつか.'],
  [10, 'Thứ Tư và thứ Sáu có lớp học tiếng Nhật.', ['すいようび', 'と', 'きんようび', 'に', 'にほんご', 'の', 'じゅぎょうがあります'], 'すいようびと きんようびに にほんごの じゅぎょうが あります。', '[Thứ] に N があります', 'Sự kiện/tiết học diễn ra vào ngày nào dùng に + があります.'],
  [10, 'Bạn thích nhận món quà gì vào ngày sinh nhật?', ['たんじょうび', 'に', 'なに', 'が', 'ほしい', 'ですか'], 'たんじょうびに なにが ほしいですか。', 'なにが ほしいですか', 'ほしい đi với trợ từ が.'],
  [10, 'Hôm nay là thứ mấy ngày mấy?', ['きょう', 'は', 'なんがつ', 'なんにち', 'ですか'], 'きょうは なんがつ なんにちですか。', 'なんがつ なんにち', 'Thứ tự thời gian trong tiếng Nhật luôn từ lớn đến nhỏ: Năm → Tháng → Ngày.'],

  // Bài 11 (lessonNumber: 11)
  [11, 'Sở thích của tôi là nấu ăn và chụp ảnh.', ['しゅみ', 'は', 'りょうり', 'と', 'しゃしん', 'です'], 'しゅみは りょうりと しゃしんです。', 'しゅみは N1 と N2 です', 'Liệt kê sở thích bằng danh từ nối với と.'],
  [11, 'Tôi thích nghe nhạc vào ngày nghỉ.', ['やすみのひ', 'に', 'おんがく', 'を', 'きくのが', 'すきです'], 'やすみのひに おんがくを きくのが すきです。', 'Vるのが すきです', 'Thể từ điển + のが すきです diễn tả thích làm hành động nào đó.'],
  [11, 'Tôi thỉnh thoảng đi bơi ở bể bơi.', ['ときどき', 'プール', 'で', 'およぎます'], 'ときどき プールで およぎます。', 'ときどき + [Địa điểm] で Vます', 'ときどき = thỉnh thoảng.'],
  [11, 'Tôi giỏi chơi đàn piano một chút.', ['ピアノ', 'が', 'すこし', 'できます'], 'ピアノが すこし できます。', 'N が できます', 'Dùng できます cho cả nhạc cụ, thể thao và ngoại ngữ.'],

  // Bài 12 (lessonNumber: 12)
  [12, 'Chủ nhật tuần này ở công viên có lễ hội hoa anh đào.', ['こんしゅう', 'の', 'にちようび、', 'こうえん', 'で', 'さくらまつりがあります'], 'こんしゅうの にちようび、こうえんで さくらまつりが あります。', '[Địa điểm] で [Sự kiện] があります', 'Địa điểm tổ chức sự kiện/lễ hội phải dùng trợ từ で (không dùng に!).'],
  [12, 'Thứ Bảy cùng đi xem hòa nhạc không?', ['どようび', 'いっしょに', 'コンサート', 'に', 'いきませんか'], 'どようび いっしょに コンサートに いきませんか。', 'いっしょに Vませんか', 'Đi đến sự kiện có thể dùng に hoặc へ trước いきます.'],
  [12, 'Hay quá nhỉ! Mấy giờ chúng ta gặp nhau?', ['いいですね！', 'なんじ', 'に', 'あいましょうか'], 'いいですね！なんじに あいましょうか。', 'Vましょうか (Thảo luận kế hoạch)', 'あいましょうか = chúng ta gặp nhau nhé?'],
  [12, 'Tôi rất mong chờ buổi lễ hội pháo hoa.', ['はなびたいかい', 'が', 'とても', 'たのしみ', 'です'], 'はなびたいかいが とても たのしみです。', 'N が たのしみです', 'たのしみです diễn tả sự háo hức mong chờ một sự kiện sắp tới.'],

  // Bài 13 (lessonNumber: 13)
  [13, 'Đi từ sân bay đến trung tâm thành phố bằng tàu điện.', ['くうこう', 'から', 'まち', 'まで', 'でんしゃ', 'で', 'いきます'], 'くうこうから まちまで でんしゃで いきます。', 'A から B まで [Phương tiện] で 行きます', 'Cấu trúc đầy đủ chỉ điểm đi, điểm đến và phương tiện.'],
  [13, 'Đi bộ từ nhà ga đến khách sạn mất 5 phút.', ['えき', 'から', 'ホテル', 'まで', 'あるいて', 'ごふんです'], 'えきから ホテルまで あるいて ごふんです。', 'あるいて (Đi bộ)', 'Đi bộ dùng あるいて (không dùng で sau あるいて).'],
  [13, 'Hãy đi thẳng con đường này rồi rẽ trái.', ['この', 'みち', 'を', 'まっすぐ', 'いって、', 'ひだりへまがってください'], 'この みちを まっすぐ いって、ひだりへ まがってください。', 'Chỉ đường (まっすぐ・まがって)', 'Con đường mình đi qua dùng trợ từ を (このみちを).'],
  [13, 'Nhà ga ở ngay trước mặt bưu điện.', ['えき', 'は', 'ゆうびんきょく', 'の', 'まえ', 'に', 'あります'], 'えきは ゆうびんきょくの まえに あります。', 'N の まえ に あります', 'まえ = phía trước.'],

  // Bài 14 (lessonNumber: 14)
  [14, 'Thư viện mở cửa từ 9 giờ sáng đến 8 giờ tối.', ['としょかん', 'は', 'くじ', 'から', 'はちじ', 'まで', 'です'], 'としょかんは くじから はちじまでです。', '[Địa điểm] は ～から ～までです', 'Nói giờ mở cửa của cửa hàng/cơ sở công cộng.'],
  [14, 'Ngân hàng đóng cửa vào thứ Bảy và Chủ nhật.', ['ぎんこう', 'は', 'どようび', 'と', 'にちようび', 'が', 'やすみです'], 'ぎんこうは どようびと にちようびが やすみです。', 'N は [Thứ] が やすみです', 'Báo ngày nghỉ định kỳ trong tuần.'],
  [14, 'Cửa hàng tiện lợi ở gần trường học rất tiện lợi.', ['がっこう', 'の', 'ちかく', 'の', 'コンビニ', 'は', 'べんりです'], 'がっこうの ちかくの コンビニは べんりです。', 'N1 の ちかく の N2', 'Có thể nối liên tiếp hai cụm danh từ bằng の.'],
  [14, 'Xin lỗi, gần đây có siêu thị nào không ạ?', ['すみません、', 'この', 'ちかく', 'に', 'スーパー', 'が', 'ありますか'], 'すみません、この ちかくに スーパーが ありますか。', 'この ちかく に N がありますか', 'Hỏi thăm địa điểm lân cận khi đi ngoài phố.'],

  // Bài 15 (lessonNumber: 15)
  [15, 'Tôi muốn mua quà lưu niệm cho gia đình.', ['かぞく', 'に', 'おみやげ', 'を', 'かいたい', 'です'], 'かぞくに おみやげを かいたいです。', '[Người] に N を Vたいです', 'かいます → かいたいです (muốn mua).'],
  [15, 'Chiếc bánh kẹo này là đặc sản của Kyoto.', ['この', 'おかし', 'は', 'きょうと', 'の', 'おみやげ', 'です'], 'この おかしは きょうとの おみやげです。', 'N1 の おみやげ', 'Giới thiệu đặc sản / quà tặng từ một vùng miền.'],
  [15, 'Tôi sẽ tặng chiếc khăn này cho mẹ.', ['はは', 'に', 'この', 'スカーフ', 'を', 'あげます'], 'ははに この スカーフを あげます。', '[Người nhận] に N を あげます', 'あげます = tặng cho người khác.'],
  [15, 'Cái túi này dễ thương quá nhỉ!', ['この', 'バッグ', 'は', 'とても', 'かわいい', 'ですね'], 'この バッグは とても かわいいですね。', '～ですね (Cảm thán đồng cảm)', 'Thêm ね ở cuối câu để chia sẻ cảm xúc với người nghe.'],

  // Bài 16 (lessonNumber: 16)
  [16, 'Xin lỗi, cho tôi xem chiếc áo màu xanh kia ạ.', ['すみません、', 'あの', 'あおい', 'シャツ', 'を', 'みせてください'], 'すみません、あの あおい シャツを みせてください。', 'N を みせてください', 'Câu giao tiếp mua sắm cơ bản khi muốn xem hàng.'],
  [16, 'Đôi giày này hơi nhỏ. Có cỡ lớn hơn không ạ?', ['この', 'くつ', 'は', 'ちょっと', 'ちいさいです'], 'この くつは ちょっと ちいさいです。', 'ちょっと + Adj (Hơi ~)', 'ちょっと dùng để giảm nhẹ sắc thái khi chê kích cỡ/giá cả.'],
  [16, 'Vậy cho tôi lấy chiếc áo phông màu trắng này.', ['じゃ、', 'この', 'しろい', 'Tシャツ', 'を', 'ください'], 'じゃ、この しろい ティーシャツを ください。', 'N を ください (Lấy món này)', 'Khi chốt mua món đồ, dùng N を ください.'],
  [16, 'Tổng cộng tất cả hết 3.500 yên ạ.', ['ぜんぶ', 'で', 'さんぜんごひゃくえん', 'です'], 'ぜんぶで さんぜんごひゃくえんです。', 'ぜんぶで [Giá tiền] です', 'ぜんぶで = tổng cộng tất cả; 3.000 = さんぜん.'],

  // Bài 17 (lessonNumber: 17)
  [17, 'Cuối tuần trước tôi đã đi mua sắm với bạn ở Shibuya.', ['せんしゅうまつ', 'ともだち', 'と', 'しぶや', 'で', 'かいものしました'], 'せんしゅうまつ ともだちと しぶやで かいものしました。', 'Kể chuyện cuối tuần (Vました)', 'Chú ý dùng で sau しぶや vì かいもの (mua sắm) là hành động diễn ra tại đó.'],
  [17, 'Chuyến đi biển đã rất vui.', ['うみ', 'は', 'とても', 'たのしかった', 'です'], 'うみは とても たのしかったです。', 'Quá khứ Adj-い (たのしかったです)', 'たのしい → たのしかったです.'],
  [17, 'Hôm qua trời mưa nên tôi đã nghỉ ở nhà.', ['きのう', 'は', 'あめでした', 'から、', 'いえ', 'で', 'やすみました'], 'きのうは あめでしたから、いえで やすみました。', 'N でしたから (Vì quá khứ ~ nên)', 'Quá khứ của あめです là あめでした.'],
  [17, 'Tôi đã chụp rất nhiều ảnh đẹp ở công viên.', ['こうえん', 'で', 'しゃしん', 'を', 'たくさん', 'とりました'], 'こうえんで しゃしんを たくさん とりました。', 'たくさん + Vました', 'たくさん (nhiều) đặt trước động từ.'],

  // Bài 18 (lessonNumber: 18)
  [18, 'Kỳ nghỉ hè năm sau tôi muốn đi Hokkaido.', ['らいねん', 'の', 'なつやすみ', 'に', 'ほっかいどう', 'へ', 'いきたいです'], 'らいねんの なつやすみに ほっかいどうへ いきたいです。', 'Kế hoạch du lịch (Vたいです)', 'Thời điểm kỳ nghỉ (なつやすみに) + địa điểm + へ いきたいです.'],
  [18, 'Tôi muốn tắm suối nước nóng và ăn sushi ở Nhật.', ['にほん', 'で', 'おんせん', 'に', 'はいりたい', 'です'], 'にほんで おんせんに はいりたいです。', 'おんせんに はいる', 'Tắm suối nước nóng dùng cụm cố định おんせんに はいります.'],
  [18, 'Lần tới tôi nhất định muốn ngắm núi Phú Sĩ.', ['こんど', 'ぜひ', 'ふじさん', 'を', 'みたい', 'です'], 'こんど ぜひ ふじさんを みたいです。', 'ぜひ + Vたいです', 'ぜひ nhấn mạnh mong muốn tha thiết ("nhất định muốn ~").'],
  [18, 'Bạn muốn đi đâu vào kỳ nghỉ tiếp theo?', ['つぎ', 'の', 'やすみ', 'に', 'どこ', 'へ', 'いきたいですか'], 'つぎの やすみに どこへ いきたいですか。', 'どこへ Vたいですか', 'Hỏi dự định du lịch của bạn bè.'],
]

export const MARUGOTO_GRAMMAR_EXERCISES: GrammarExercise[] = RAW_MARUGOTO.map(
  ([lessonNumber, vietnamese, chunks, reading, grammarPoint, explanation, altAnswers], idx) => ({
    id: `curated-marugoto-l${lessonNumber}-${idx + 1}`,
    topicId: 'marugoto-a1-n5',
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
