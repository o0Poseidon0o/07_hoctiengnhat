export interface SceneHotspot {
  id: string;
  /** Horizontal position in percent (0–100). */
  x: number;
  /** Vertical position in percent (0–100). */
  y: number;
  /** Japanese word with Kanji. */
  word: string;
  /** Full Hiragana/Katakana reading. */
  reading: string;
  /** Sino-Vietnamese (Hán-Việt) reading of the Kanji characters. */
  hanViet: string;
  /** Vietnamese meaning. */
  meaning: string;
  /** Contextual Japanese example sentence. */
  exampleJa: string;
  /** Vietnamese translation of example. */
  exampleVi: string;
  /** Related lesson ID. */
  lessonId: string;
}

export interface TopicScene {
  slug: string;
  image: string;
  sceneTitle: string;
  sceneSubtitle: string;
  hotspots: SceneHotspot[];
}

export const TOPIC_SCENES: Record<string, TopicScene> = {
  // ===================== N5 (11 SCENES) =====================
  'gioi-thieu-thoi-gian': {
    slug: 'gioi-thieu-thoi-gian',
    image: '/scenes/gioi-thieu-thoi-gian.jpg',
    sceneTitle: 'Bức tranh tình huống: Chào hỏi, Nghề nghiệp & Thời gian',
    sceneSubtitle: 'Bấm vào từng nhân vật hoặc đồ vật trong tranh để nghe phát âm, xem Hán tự, Hiragana & Âm Hán-Việt.',
    hotspots: [
      { id: '1', x: 13, y: 42, word: '先生', reading: 'せんせい', hanViet: 'TIÊN SINH', meaning: 'Thầy / Cô giáo', exampleJa: '先生は日本人です。', exampleVi: 'Thầy giáo là người Nhật.', lessonId: '1A' },
      { id: '2', x: 11, y: 74, word: '椅子', reading: 'いす', hanViet: 'Ỷ TỬ', meaning: 'Cái ghế', exampleJa: 'これは椅子です。', exampleVi: 'Đây là cái ghế.', lessonId: '1C' },
      { id: '3', x: 31, y: 58, word: '学生', reading: 'がくせい', hanViet: 'HỌC SINH', meaning: 'Học sinh, sinh viên', exampleJa: '私は学生です。', exampleVi: 'Tôi là sinh viên.', lessonId: '1A' },
      { id: '4', x: 50, y: 17, word: '時間', reading: 'じかん', hanViet: 'THỜI GIAN', meaning: 'Thời gian / Giờ giấc', exampleJa: '今、何時ですか。', exampleVi: 'Bây giờ là mấy giờ?', lessonId: '1B' },
      { id: '5', x: 64, y: 20, word: '日本', reading: 'にほん', hanViet: 'NHẬT BẢN', meaning: 'Nước Nhật Bản', exampleJa: '日本はきれいです。', exampleVi: 'Nhật Bản rất đẹp.', lessonId: '1A' },
      { id: '6', x: 74, y: 20, word: 'ベトナム', reading: 'ベトナム', hanViet: '—', meaning: 'Việt Nam', exampleJa: 'ナムさんはベトナム人です。', exampleVi: 'Anh Nam là người Việt Nam.', lessonId: '1A' },
      { id: '7', x: 47, y: 52, word: '医者', reading: 'いしゃ', hanViet: 'Y GIẢ', meaning: 'Bác sĩ', exampleJa: '田中さんは医者ですか。', exampleVi: 'Anh Tanaka là bác sĩ phải không?', lessonId: '1A' },
      { id: '8', x: 60, y: 48, word: '会社員', reading: 'かいしゃいん', hanViet: 'HỘI XÃ VIÊN', meaning: 'Nhân viên công ty', exampleJa: 'マイさんも会社員です。', exampleVi: 'Chị Mai cũng là nhân viên công ty.', lessonId: '1A' },
      { id: '9', x: 66, y: 76, word: '鞄', reading: 'かばん', hanViet: 'BÀO', meaning: 'Cặp xách công sở', exampleJa: 'これは会社員の鞄です。', exampleVi: 'Đây là cặp xách của nhân viên công ty.', lessonId: '1C' },
      { id: '10', x: 77, y: 56, word: 'コーヒー', reading: 'コーヒー', hanViet: '—', meaning: 'Cà phê', exampleJa: 'これはコーヒーです。', exampleVi: 'Đây là cà phê.', lessonId: '1A' },
      { id: '11', x: 86, y: 58, word: 'お金', reading: 'おかね', hanViet: 'KIM', meaning: 'Tiền / Giá tiền (円)', exampleJa: 'これは500円です。', exampleVi: 'Cái này 500 yên.', lessonId: '1C' },
      { id: '12', x: 94, y: 48, word: 'いくら', reading: 'いくら', hanViet: '—', meaning: 'Bao nhiêu tiền (máy tính tiền)', exampleJa: '全部でいくらですか。', exampleVi: 'Tổng cộng bao nhiêu tiền ạ?', lessonId: '1C' },
    ],
  },
  'do-vat-ngay-thang': {
    slug: 'do-vat-ngay-thang',
    image: '/scenes/do-vat-ngay-thang.jpg',
    sceneTitle: 'Bức tranh tình huống: Bàn học, Đồ dùng & Thời tiết',
    sceneSubtitle: 'Ghi nhớ toàn bộ đồ dùng cá nhân, lịch ngày tháng và thời tiết trên cùng 1 khung hình.',
    hotspots: [
      { id: '1', x: 16, y: 20, word: '曇り', reading: 'くもり', hanViet: 'ĐÀM', meaning: 'Trời nhiều mây', exampleJa: '昨日は曇りでした。', exampleVi: 'Hôm qua trời nhiều mây.', lessonId: '2A' },
      { id: '2', x: 26, y: 36, word: '雨', reading: 'あめ', hanViet: 'VŨ', meaning: 'Trời mưa', exampleJa: '昨日は雨でした。', exampleVi: 'Hôm qua trời đã mưa.', lessonId: '2A' },
      { id: '3', x: 37, y: 22, word: '窓', reading: 'まど', hanViet: 'SONG', meaning: 'Cửa sổ', exampleJa: '窓の外は雨です。', exampleVi: 'Ngoài cửa sổ trời đang mưa.', lessonId: '2A' },
      { id: '4', x: 45, y: 44, word: '傘', reading: 'かさ', hanViet: 'TẢN', meaning: 'Cái ô / Cây dù', exampleJa: 'これは誰の傘ですか。', exampleVi: 'Đây là ô của ai?', lessonId: '2B' },
      { id: '5', x: 58, y: 28, word: '何日', reading: 'なんにち', hanViet: 'HÀ NHẬT', meaning: 'Ngày mấy / Lịch tháng', exampleJa: '今日は何日ですか。', exampleVi: 'Hôm nay là ngày mấy?', lessonId: '2A' },
      { id: '6', x: 14, y: 76, word: '本', reading: 'ほん', hanViet: 'BẢN', meaning: 'Quyển sách', exampleJa: 'それは日本語の本です。', exampleVi: 'Đó là sách tiếng Nhật.', lessonId: '2B' },
      { id: '7', x: 33, y: 79, word: '辞書', reading: 'じしょ', hanViet: 'TỪ THƯ', meaning: 'Từ điển', exampleJa: '私の辞書です。', exampleVi: 'Là từ điển của tôi.', lessonId: '2B' },
      { id: '8', x: 50, y: 81, word: '手帳', reading: 'てちょう', hanViet: 'THỦ TRƯỚNG', meaning: 'Sổ tay', exampleJa: 'これは新しい手帳です。', exampleVi: 'Đây là cuốn sổ tay mới.', lessonId: '2B' },
      { id: '9', x: 58, y: 82, word: 'ペン', reading: 'ペン', hanViet: '—', meaning: 'Cây bút', exampleJa: 'これは私のペンです。', exampleVi: 'Đây là bút của tôi.', lessonId: '2B' },
      { id: '10', x: 67, y: 80, word: '鍵', reading: 'かぎ', hanViet: 'KIỆN', meaning: 'Chìa khóa', exampleJa: '家の鍵です。', exampleVi: 'Là chìa khóa nhà.', lessonId: '2B' },
      { id: '11', x: 77, y: 81, word: '時計', reading: 'とけい', hanViet: 'THỜI KẾ', meaning: 'Đồng hồ đeo tay', exampleJa: 'これは日本の時計です。', exampleVi: 'Đây là đồng hồ của Nhật.', lessonId: '2C' },
      { id: '12', x: 90, y: 81, word: '財布', reading: 'さいふ', hanViet: 'TÀI BỐ', meaning: 'Ví tiền', exampleJa: 'それはナムさんの財布です。', exampleVi: 'Đó là ví của anh Nam.', lessonId: '2B' },
    ],
  },
  'dia-diem-tinh-chat': {
    slug: 'dia-diem-tinh-chat',
    image: '/scenes/dia-diem-tinh-chat.jpg',
    sceneTitle: 'Bức tranh tình huống: Khu phố Nhật Bản & Địa điểm',
    sceneSubtitle: 'Học nhanh các địa điểm công cộng quen thuộc cùng các tính từ miêu tả vị trí, quy mô.',
    hotspots: [
      { id: '1', x: 12, y: 22, word: '建物', reading: 'たてもの', hanViet: 'KIẾN VẬT', meaning: 'Tòa nhà cao tầng', exampleJa: 'あの建物はとても高いです。', exampleVi: 'Tòa nhà kia rất cao.', lessonId: '3A' },
      { id: '2', x: 19, y: 62, word: '店', reading: 'みせ', hanViet: 'ĐIẾM', meaning: 'Cửa hàng, quán ăn', exampleJa: 'この店は安くておいしいです。', exampleVi: 'Quán này rẻ và ngon.', lessonId: '3B' },
      { id: '3', x: 6, y: 84, word: '自転車', reading: 'じてんしゃ', hanViet: 'TỰ CHUYỂN XA', meaning: 'Xe đạp', exampleJa: '自転車は便利です。', exampleVi: 'Xe đạp rất tiện lợi.', lessonId: '3A' },
      { id: '4', x: 50, y: 48, word: '駅', reading: 'えき', hanViet: 'DỊCH', meaning: 'Nhà ga tàu điện', exampleJa: '駅の前に公園があります。', exampleVi: 'Trước nhà ga có công viên.', lessonId: '3A' },
      { id: '5', x: 43, y: 66, word: '桜', reading: 'さくら', hanViet: 'ANH', meaning: 'Hoa anh đào', exampleJa: '桜はとてもきれいです。', exampleVi: 'Hoa anh đào rất đẹp.', lessonId: '3A' },
      { id: '6', x: 53, y: 78, word: '公園', reading: 'こうえん', hanViet: 'CÔNG VIÊN', meaning: 'Công viên', exampleJa: 'この公園は静かできれいです。', exampleVi: 'Công viên này yên tĩnh và đẹp.', lessonId: '3B' },
      { id: '7', x: 46, y: 14, word: '空', reading: 'そら', hanViet: 'KHÔNG', meaning: 'Bầu trời xanh', exampleJa: '空が青くてきれいです。', exampleVi: 'Bầu trời xanh và đẹp.', lessonId: '3B' },
      { id: '8', x: 70, y: 25, word: '富士山', reading: 'ふじさん', hanViet: 'PHÚ SĨ SƠN', meaning: 'Núi Phú Sĩ', exampleJa: '日本で富士山が一番高いです。', exampleVi: 'Ở Nhật, núi Phú Sĩ cao nhất.', lessonId: '3D' },
      { id: '9', x: 77, y: 44, word: '病院', reading: 'びょういん', hanViet: 'BỆNH VIỆN', meaning: 'Bệnh viện', exampleJa: '新しい病院です。', exampleVi: 'Là bệnh viện mới.', lessonId: '3A' },
      { id: '10', x: 91, y: 58, word: '図書館', reading: 'としょかん', hanViet: 'ĐỒ THƯ QUÁN', meaning: 'Thư viện', exampleJa: '図書館は大きくて静かです。', exampleVi: 'Thư viện lớn và yên tĩnh.', lessonId: '3B' },
      { id: '11', x: 78, y: 86, word: '道', reading: 'みち', hanViet: 'ĐẠO', meaning: 'Con đường phố', exampleJa: 'この道は広くてきれいです。', exampleVi: 'Con đường này rộng và sạch đẹp.', lessonId: '3B' },
    ],
  },
  'con-nguoi-hoi-thoai': {
    slug: 'con-nguoi-hoi-thoai',
    image: '/scenes/con-nguoi-hoi-thoai.jpg',
    sceneTitle: 'Bức tranh tình huống: Lớp học & Giao tiếp bạn bè',
    sceneSubtitle: 'Miêu tả người, ngoại hình, vật dụng lớp học và giao tiếp thể thường thân mật.',
    hotspots: [
      { id: '1', x: 10, y: 34, word: '髪', reading: 'かみ', hanViet: 'PHÁT', meaning: 'Mái tóc dài', exampleJa: 'あの女の人は髪が長い。', exampleVi: 'Bạn nữ kia có mái tóc dài.', lessonId: '4B' },
      { id: '2', x: 11, y: 58, word: '女の人', reading: 'おんなのひと', hanViet: 'NỮ NHÂN', meaning: 'Người phụ nữ / Bạn nữ', exampleJa: 'あの女の人は明るいよ。', exampleVi: 'Bạn nữ kia vui vẻ hoạt bát lắm.', lessonId: '4A' },
      { id: '3', x: 24, y: 28, word: '眼鏡', reading: 'めがね', hanViet: 'NHÃN KÍNH', meaning: 'Cặp kính', exampleJa: '眼鏡をかけている人だよ。', exampleVi: 'Là người đeo kính đấy.', lessonId: '4A' },
      { id: '4', x: 25, y: 54, word: '男の人', reading: 'おとこのひと', hanViet: 'NAM NHÂN', meaning: 'Người đàn ông / Bạn nam', exampleJa: 'あの男の人は親切だよ。', exampleVi: 'Bạn nam kia tốt bụng lắm đấy.', lessonId: '4A' },
      { id: '5', x: 46, y: 24, word: '教室', reading: 'きょうしつ', hanViet: 'GIÁO THẤT', meaning: 'Phòng học', exampleJa: '教室はとても明るい。', exampleVi: 'Phòng học rất sáng sủa.', lessonId: '4B' },
      { id: '6', x: 54, y: 50, word: '友達', reading: 'ともだち', hanViet: 'HỮU ĐẠT', meaning: 'Bạn bè', exampleJa: '友達と話すのは楽しい。', exampleVi: 'Nói chuyện với bạn bè thật vui.', lessonId: '4B' },
      { id: '7', x: 59, y: 63, word: '水', reading: 'みず', hanViet: 'THỦY', meaning: 'Nước uống', exampleJa: '机の上に水があるよ。', exampleVi: 'Trên bàn có chai nước đấy.', lessonId: '4A' },
      { id: '8', x: 50, y: 74, word: '机', reading: 'つくえ', hanViet: 'CƠ', meaning: 'Bàn học', exampleJa: '新しい机だね。', exampleVi: 'Là cái bàn mới nhỉ.', lessonId: '4A' },
      { id: '9', x: 75, y: 33, word: '歌手', reading: 'かしゅ', hanViet: 'CA THỦ', meaning: 'Ca sĩ', exampleJa: '有名な歌手だね。', exampleVi: 'Là ca sĩ nổi tiếng nhỉ.', lessonId: '4A' },
      { id: '10', x: 86, y: 34, word: '先生', reading: 'せんせい', hanViet: 'TIÊN SINH', meaning: 'Cô giáo / Thầy giáo', exampleJa: '先生はやさしいよ。', exampleVi: 'Cô giáo hiền lắm đấy.', lessonId: '4B' },
      { id: '11', x: 91, y: 54, word: '試験', reading: 'しけん', hanViet: 'THÍ NGHIỆM', meaning: 'Kỳ thi, bài kiểm tra', exampleJa: '今日の試験、難しい？', exampleVi: 'Bài thi hôm nay có khó không?', lessonId: '4B' },
    ],
  },
  'vi-tri-so-dem': {
    slug: 'vi-tri-so-dem',
    image: '/scenes/vi-tri-so-dem.jpg',
    sceneTitle: 'Bức tranh tình huống: Vị trí Trên/Dưới/Trong/Ngoài & Tồn tại',
    sceneSubtitle: 'Phân biệt trực quan「あります」(đồ vật) và「います」(người, động vật) cùng từ chỉ vị trí.',
    hotspots: [
      { id: '1', x: 19, y: 24, word: '本棚', reading: 'ほんだな', hanViet: 'BẢN BẰNG', meaning: 'Giá sách', exampleJa: '本棚に本がたくさんあります。', exampleVi: 'Trên giá sách có rất nhiều sách.', lessonId: '5A' },
      { id: '2', x: 13, y: 76, word: 'りんご', reading: 'りんご', hanViet: '—', meaning: 'Quả táo (4 quả)', exampleJa: '箱の中にりんごが4つあります。', exampleVi: 'Trong hộp có 4 quả táo.', lessonId: '5C' },
      { id: '3', x: 14, y: 90, word: '箱の中', reading: 'はこのなか', hanViet: 'SƯƠNG TRUNG', meaning: 'Bên trong cái hộp', exampleJa: '箱の中に果物があります。', exampleVi: 'Bên trong hộp có hoa quả.', lessonId: '5A' },
      { id: '4', x: 26, y: 65, word: '椅子', reading: 'いす', hanViet: 'Ỷ TỬ', meaning: 'Cái ghế', exampleJa: '本棚の前に椅子があります。', exampleVi: 'Trước giá sách có cái ghế.', lessonId: '5A' },
      { id: '5', x: 47, y: 50, word: 'お茶', reading: 'おちゃ', hanViet: 'TRÀ', meaning: 'Cốc trà', exampleJa: '机の上にお茶があります。', exampleVi: 'Trên bàn có cốc trà.', lessonId: '5A' },
      { id: '6', x: 58, y: 52, word: '机の上', reading: 'つくえのうえ', hanViet: 'CƠ THƯỢNG', meaning: 'Trên mặt bàn (sách mở)', exampleJa: '机の上に本とお茶があります。', exampleVi: 'Trên bàn có sách và trà.', lessonId: '5C' },
      { id: '7', x: 54, y: 85, word: '猫（下）', reading: 'ねこ（した）', hanViet: 'MIÊU (HẠ)', meaning: 'Con mèo (ở bên dưới)', exampleJa: '机の下に猫が1匹います。', exampleVi: 'Dưới gầm bàn có 1 con mèo.', lessonId: '5B' },
      { id: '8', x: 65, y: 34, word: '窓', reading: 'まど', hanViet: 'SONG', meaning: 'Cửa sổ mở', exampleJa: '部屋に大きい窓があります。', exampleVi: 'Trong phòng có cửa sổ lớn.', lessonId: '5A' },
      { id: '9', x: 74, y: 24, word: '木', reading: 'き', hanViet: 'MỘC', meaning: 'Cái cây xanh', exampleJa: '窓の外に大きい木があります。', exampleVi: 'Ngoài cửa sổ có cái cây to.', lessonId: '5A' },
      { id: '10', x: 82, y: 56, word: '犬（外）', reading: 'いぬ（そと）', hanViet: 'KHUYỂN (NGOẠI)', meaning: 'Con chó (ở ngoài sân)', exampleJa: '庭に犬が1匹います。', exampleVi: 'Ngoài sân có 1 con chó.', lessonId: '5B' },
    ],
  },
  'sinh-hoat-di-chuyen': {
    slug: 'sinh-hoat-di-chuyen',
    image: '/scenes/sinh-hoat-di-chuyen.jpg',
    sceneTitle: 'Bức tranh tình huống: Một buổi sáng ở Nhật Bản',
    sceneSubtitle: 'Ghi nhớ chuỗi động từ sinh hoạt, đồ ăn sáng và đi học/đi làm.',
    hotspots: [
      { id: '1', x: 11, y: 24, word: '朝', reading: 'あさ', hanViet: 'TRIỀU', meaning: 'Buổi sáng nắng', exampleJa: '毎朝6時に起きます。', exampleVi: 'Mỗi sáng tôi dậy lúc 6 giờ.', lessonId: '6A' },
      { id: '2', x: 5, y: 60, word: '時計', reading: 'とけい', hanViet: 'THỜI KẾ', meaning: 'Đồng hồ báo thức', exampleJa: '6時に起きました。', exampleVi: 'Tôi đã thức dậy lúc 6 giờ.', lessonId: '6A' },
      { id: '3', x: 22, y: 48, word: '起きます', reading: 'おきます', hanViet: 'KHỞI', meaning: 'Thức dậy', exampleJa: '今朝早く起きました。', exampleVi: 'Sáng nay tôi đã dậy sớm.', lessonId: '6A' },
      { id: '4', x: 42, y: 53, word: '朝ご飯', reading: 'あさごはん', hanViet: 'TRIỀU PHẠN', meaning: 'Cơm sáng / Bữa sáng', exampleJa: '家で朝ご飯を食べます。', exampleVi: 'Tôi ăn sáng ở nhà.', lessonId: '6C' },
      { id: '5', x: 42, y: 69, word: '箸', reading: 'はし', hanViet: 'TRỢ', meaning: 'Đôi đũa', exampleJa: '箸でご飯を食べます。', exampleVi: 'Tôi ăn cơm bằng đũa.', lessonId: '6C' },
      { id: '6', x: 53, y: 48, word: '魚', reading: 'さかな', hanViet: 'NGƯ', meaning: 'Cá nướng', exampleJa: '朝、魚を食べました。', exampleVi: 'Buổi sáng tôi đã ăn cá.', lessonId: '6C' },
      { id: '7', x: 59, y: 29, word: 'パン', reading: 'パン', hanViet: '—', meaning: 'Bánh mì', exampleJa: '毎朝パンを食べます。', exampleVi: 'Mỗi sáng tôi ăn bánh mì.', lessonId: '6C' },
      { id: '8', x: 66, y: 43, word: 'コーヒー', reading: 'コーヒー', hanViet: '—', meaning: 'Cà phê nóng', exampleJa: 'コーヒーを飲みます。', exampleVi: 'Tôi uống cà phê.', lessonId: '6C' },
      { id: '9', x: 62, y: 60, word: 'お茶', reading: 'おちゃ', hanViet: 'TRÀ', meaning: 'Trà xanh', exampleJa: '日本のお茶を飲みます。', exampleVi: 'Tôi uống trà Nhật.', lessonId: '6C' },
      { id: '10', x: 82, y: 56, word: '歩きます', reading: 'あるきます', hanViet: 'BỘ', meaning: 'Đi bộ đi làm/đi học', exampleJa: '学校まで歩きます。', exampleVi: 'Tôi đi bộ đến trường.', lessonId: '6B' },
      { id: '11', x: 93, y: 28, word: '学校・会社', reading: 'がっこう・かいしゃ', hanViet: 'HỌC HIỆU・HỘI XÃ', meaning: 'Trường học / Công ty', exampleJa: '8時に学校へ行きます。', exampleVi: 'Tôi đi học lúc 8 giờ.', lessonId: '6B' },
    ],
  },
  'ky-nghi-mong-muon': {
    slug: 'ky-nghi-mong-muon',
    image: '/scenes/ky-nghi-mong-muon.jpg',
    sceneTitle: 'Bức tranh tình huống: Kỳ nghỉ, Du lịch & Giải trí',
    sceneSubtitle: 'Gắn liền từ vựng kỳ nghỉ với cấu trúc mong muốn「たい」và mời rủ「ませんか」.',
    hotspots: [
      { id: '1', x: 10, y: 18, word: '夏休み', reading: 'なつやすみ', hanViet: 'HẠ HƯU', meaning: 'Kỳ nghỉ hè', exampleJa: '夏休みに海へ行きたいです。', exampleVi: 'Nghỉ hè tôi muốn đi biển.', lessonId: '7D' },
      { id: '2', x: 12, y: 50, word: '海', reading: 'うみ', hanViet: 'HẢI', meaning: 'Biển xanh', exampleJa: '海がとてもきれいです。', exampleVi: 'Biển rất đẹp.', lessonId: '7D' },
      { id: '3', x: 23, y: 63, word: '泳ぎます', reading: 'およぎます', hanViet: 'VỊNH', meaning: 'Bơi lội', exampleJa: '海で泳ぎました。', exampleVi: 'Tôi đã bơi ở biển.', lessonId: '7D' },
      { id: '4', x: 49, y: 22, word: '映画館', reading: 'えいがかん', hanViet: 'ẢNH HỌA QUÁN', meaning: 'Rạp chiếu phim', exampleJa: '一緒に映画を見ませんか。', exampleVi: 'Cùng đi xem phim nhé?', lessonId: '7C' },
      { id: '5', x: 40, y: 52, word: '切符', reading: 'きっぷ', hanViet: 'THIẾT PHÙ', meaning: 'Vé xem phim', exampleJa: '切符を2枚買いました。', exampleVi: 'Tôi đã mua 2 tấm vé.', lessonId: '7B' },
      { id: '6', x: 56, y: 52, word: '写真', reading: 'しゃしん', hanViet: 'TẢ CHÂN', meaning: 'Chụp ảnh (máy ảnh)', exampleJa: 'ここで写真を撮りたいです。', exampleVi: 'Tôi muốn chụp ảnh ở đây.', lessonId: '7D' },
      { id: '7', x: 74, y: 34, word: 'お土産', reading: 'おみやげ', hanViet: 'THỔ SẢN', meaning: 'Quà lưu niệm / Quà quê', exampleJa: '家族にお土産を買います。', exampleVi: 'Tôi mua quà cho gia đình.', lessonId: '7B' },
      { id: '8', x: 74, y: 80, word: '旅行', reading: 'りょこう', hanViet: 'LỮ HÀNH', meaning: 'Vali du lịch', exampleJa: '来年、日本へ旅行したいです。', exampleVi: 'Năm sau tôi muốn đi du lịch Nhật.', lessonId: '7D' },
      { id: '9', x: 91, y: 66, word: '買い物', reading: 'かいもの', hanViet: 'MÃI VẬT', meaning: 'Đi mua sắm', exampleJa: '週末、買い物に行きます。', exampleVi: 'Cuối tuần tôi đi mua sắm.', lessonId: '7D' },
    ],
  },
  'phuong-tien-gia-dinh': {
    slug: 'phuong-tien-gia-dinh',
    image: '/scenes/phuong-tien-gia-dinh.jpg',
    sceneTitle: 'Bức tranh tình huống: Phương tiện, Gia đình & Sở thích',
    sceneSubtitle: 'Tổng hợp phương tiện di chuyển (trợ từ で), thành viên gia đình và nhạc cụ/sở thích.',
    hotspots: [
      { id: '1', x: 27, y: 14, word: '飛行機', reading: 'ひこうき', hanViet: 'PHI HÀNH CƠ', meaning: 'Máy bay', exampleJa: '飛行機で日本へ行きます。', exampleVi: 'Tôi đi Nhật bằng máy bay.', lessonId: '8A' },
      { id: '2', x: 66, y: 34, word: '新幹線', reading: 'しんかんせん', hanViet: 'TÂN CÁN TUYẾN', meaning: 'Tàu cao tốc Shinkansen', exampleJa: '新幹線は速くて便利です。', exampleVi: 'Tàu Shinkansen nhanh và tiện lợi.', lessonId: '8A' },
      { id: '3', x: 10, y: 64, word: '祖父・祖母', reading: 'そふ・そぼ', hanViet: 'TỔ PHỤ・TỔ MẪU', meaning: 'Ông & Bà', exampleJa: '祖父と祖母はとても元気です。', exampleVi: 'Ông và bà tôi rất khỏe mạnh.', lessonId: '8C' },
      { id: '4', x: 24, y: 64, word: '両親', reading: 'りょうしん', hanViet: 'LƯỠNG THÂN', meaning: 'Bố mẹ', exampleJa: '両親はベトナムに住んでいます。', exampleVi: 'Bố mẹ tôi sống ở Việt Nam.', lessonId: '8C' },
      { id: '5', x: 19, y: 84, word: '子ども', reading: 'こども', hanViet: 'TỬ', meaning: 'Trẻ em / Anh chị em', exampleJa: '子どもが2人います。', exampleVi: 'Có 2 đứa trẻ.', lessonId: '8C' },
      { id: '6', x: 42, y: 82, word: '自転車', reading: 'じてんしゃ', hanViet: 'TỰ CHUYỂN XA', meaning: 'Xe đạp', exampleJa: '自転車で学校へ行きます。', exampleVi: 'Tôi đi học bằng xe đạp.', lessonId: '8A' },
      { id: '7', x: 60, y: 80, word: '自動車', reading: 'じどうしゃ', hanViet: 'TỰ ĐỘNG XA', meaning: 'Xe ô tô màu đỏ', exampleJa: '赤い自動車が好きです。', exampleVi: 'Tôi thích chiếc ô tô màu đỏ.', lessonId: '8B' },
      { id: '8', x: 75, y: 78, word: '楽器', reading: 'がっき', hanViet: 'NHẠC KHÍ', meaning: 'Nhạc cụ (Đàn guitar)', exampleJa: 'ギターが弾けます。', exampleVi: 'Tôi có thể chơi đàn guitar.', lessonId: '8A' },
      { id: '9', x: 90, y: 72, word: '音楽', reading: 'おんがく', hanViet: 'ÂM NHẠC', meaning: 'Âm nhạc / Chơi piano', exampleJa: '弟はピアノが上手です。', exampleVi: 'Em trai tôi chơi piano giỏi.', lessonId: '8B' },
    ],
  },
  'kha-nang-kinh-nghiem': {
    slug: 'kha-nang-kinh-nghiem',
    image: '/scenes/kha-nang-kinh-nghiem.jpg',
    sceneTitle: 'Bức tranh tình huống: Trải nghiệm, Nấu ăn & Thói quen',
    sceneSubtitle: 'Gắn liền các động từ hành động với kinh nghiệm「たことがある」và thói quen hàng ngày.',
    hotspots: [
      { id: '1', x: 15, y: 20, word: '富士山', reading: 'ふじさん', hanViet: 'PHÚ SĨ SƠN', meaning: 'Núi Phú Sĩ', exampleJa: '富士山に登ったことがあります。', exampleVi: 'Tôi đã từng leo núi Phú Sĩ.', lessonId: '10B' },
      { id: '2', x: 13, y: 50, word: '登る', reading: 'のぼる', hanViet: 'ĐĂNG', meaning: 'Leo núi', exampleJa: '山に登るのが好きです。', exampleVi: 'Tôi thích leo núi.', lessonId: '10B' },
      { id: '3', x: 39, y: 48, word: '料理', reading: 'りょうり', hanViet: 'LIỆU LÝ', meaning: 'Nấu ăn, món ăn', exampleJa: '毎日自分で料理を作ります。', exampleVi: 'Mỗi ngày tôi tự nấu ăn.', lessonId: '9A' },
      { id: '4', x: 45, y: 79, word: '野菜', reading: 'やさい', hanViet: 'DÃ THÁI', meaning: 'Rau củ tươi', exampleJa: '野菜をたくさん食べます。', exampleVi: 'Tôi ăn nhiều rau củ.', lessonId: '9B' },
      { id: '5', x: 65, y: 40, word: '勉強', reading: 'べんきょう', hanViet: 'MIỄN CƯỜNG', meaning: 'Học tập', exampleJa: '毎日2時間勉強します。', exampleVi: 'Mỗi ngày tôi học 2 tiếng.', lessonId: '9A' },
      { id: '6', x: 63, y: 62, word: '日記・漢字', reading: 'にっき・かんじ', hanViet: 'NHẬT KÝ・HÁN TỰ', meaning: 'Viết nhật ký / Chữ Hán', exampleJa: '寝る前に日記を書きます。', exampleVi: 'Trước khi ngủ tôi viết nhật ký.', lessonId: '10A' },
      { id: '7', x: 81, y: 56, word: '走る', reading: 'はしる', hanViet: 'TẨU', meaning: 'Chạy bộ', exampleJa: '毎朝公園を走ります。', exampleVi: 'Mỗi sáng tôi chạy bộ ở công viên.', lessonId: '9A' },
      { id: '8', x: 92, y: 46, word: '歌う', reading: 'うたう', hanViet: 'CA', meaning: 'Ca hát', exampleJa: '日本の歌を歌うことができます。', exampleVi: 'Tôi có thể hát bài hát tiếng Nhật.', lessonId: '9C' },
    ],
  },
  'dieu-kien-quy-dinh': {
    slug: 'dieu-kien-quy-dinh',
    image: '/scenes/dieu-kien-quy-dinh.jpg',
    sceneTitle: 'Bức tranh tình huống: Sức khỏe, Giao thông & Nội quy',
    sceneSubtitle: 'Luyện mẫu câu bắt buộc「なければなりません」và cấm đoán nơi công cộng.',
    hotspots: [
      { id: '1', x: 10, y: 42, word: '病気', reading: 'びょうき', hanViet: 'BỆNH KHÍ', meaning: 'Bị ốm / Dược sĩ tư vấn', exampleJa: '病気のときは病院へ行きます。', exampleVi: 'Khi bị ốm thì đi bệnh viện.', lessonId: '11B' },
      { id: '2', x: 17, y: 63, word: '薬', reading: 'くすり', hanViet: 'DƯỢC', meaning: 'Thuốc uống', exampleJa: '毎日薬を飲まなければなりません。', exampleVi: 'Mỗi ngày tôi phải uống thuốc.', lessonId: '11B' },
      { id: '3', x: 12, y: 78, word: '水', reading: 'みず', hanViet: 'THỦY', meaning: 'Nước uống', exampleJa: '水をたくさん飲んでください。', exampleVi: 'Hãy uống thật nhiều nước.', lessonId: '11B' },
      { id: '4', x: 56, y: 13, word: '信号', reading: 'しんごう', hanViet: 'TÍN HIỆU', meaning: 'Đèn tín hiệu giao thông', exampleJa: '赤信号なら止まらなければなりません。', exampleVi: 'Nếu đèn đỏ thì phải dừng lại.', lessonId: '11B' },
      { id: '5', x: 59, y: 54, word: '自転車', reading: 'じてんしゃ', hanViet: 'TỰ CHUYỂN XA', meaning: 'Đi xe đạp đội mũ bảo hiểm', exampleJa: '気をつけて自転車に乗ります。', exampleVi: 'Chú ý đi xe đạp cẩn thận.', lessonId: '11A' },
      { id: '6', x: 47, y: 80, word: '道', reading: 'みち', hanViet: 'ĐẠO', meaning: 'Vạch sang đường', exampleJa: 'まっすぐ道を行けば駅です。', exampleVi: 'Nếu đi thẳng con đường này là tới ga.', lessonId: '11A' },
      { id: '7', x: 77, y: 33, word: '禁煙（吸う）', reading: 'きんえん（すう）', hanViet: 'CẤM YÊN (HẤP)', meaning: 'Cấm hút thuốc', exampleJa: 'ここでタバコを吸ってはいけません。', exampleVi: 'Không được hút thuốc ở đây.', lessonId: '11B' },
      { id: '8', x: 93, y: 30, word: '図書館', reading: 'としょかん', hanViet: 'ĐỒ THƯ QUÁN', meaning: 'Thư viện yên tĩnh', exampleJa: '図書館では静かにします。', exampleVi: 'Trong thư viện phải giữ im lặng.', lessonId: '11B' },
      { id: '9', x: 84, y: 65, word: '電話', reading: 'でんわ', hanViet: 'ĐIỆN THOẠI', meaning: 'Điện thoại (không gọi nơi công cộng)', exampleJa: '図書館で電話してはいけません。', exampleVi: 'Không được gọi điện trong thư viện.', lessonId: '11B' },
    ],
  },
  'the-te-cho-nhan': {
    slug: 'the-te-cho-nhan',
    image: '/scenes/the-te-cho-nhan.svg',
    sceneTitle: 'Bức tranh tình huống: Cho – Nhận, Giúp đỡ & Hành động đang diễn ra',
    sceneSubtitle: 'Ghi nhớ nhóm từ về tặng quà (あげる/くれる), giúp đỡ hành lý và trạng thái「ています」.',
    hotspots: [
      { id: '1', x: 15, y: 52, word: '花束', reading: 'はなたば', hanViet: 'HOA THÚC', meaning: 'Bó hoa', exampleJa: '友達が花束をくれました。', exampleVi: 'Bạn đã tặng bó hoa cho tôi.', lessonId: '13C' },
      { id: '2', x: 25, y: 62, word: '誕生日', reading: 'たんじょうび', hanViet: 'ĐẢN SINH NHẬT', meaning: 'Quà sinh nhật', exampleJa: '母にプレゼントをあげました。', exampleVi: 'Tôi đã tặng quà cho mẹ.', lessonId: '13C' },
      { id: '3', x: 50, y: 28, word: '家', reading: 'いえ', hanViet: 'GIA', meaning: 'Cửa nhà', exampleJa: '家の前で待っています。', exampleVi: 'Tôi đang đợi trước cửa nhà.', lessonId: '12B' },
      { id: '4', x: 43, y: 62, word: '荷物', reading: 'にもつ', hanViet: 'HÀ VẬT', meaning: 'Hành lý', exampleJa: '荷物を持ちましょうか。', exampleVi: 'Để tôi xách hành lý giúp bạn nhé?', lessonId: '14A' },
      { id: '5', x: 56, y: 66, word: '手伝う', reading: 'てつだう', hanViet: 'THỦ TRUYỀN', meaning: 'Giúp đỡ bưng đồ', exampleJa: '引っ越しを手伝ってくれました。', exampleVi: 'Bạn đã giúp tôi chuyển nhà.', lessonId: '13C' },
      { id: '6', x: 84, y: 25, word: '雪', reading: 'ゆき', hanViet: 'TUYẾT', meaning: 'Tuyết đang rơi', exampleJa: '外は雪が降っています。', exampleVi: 'Ngoài trời tuyết đang rơi.', lessonId: '12B' },
      { id: '7', x: 76, y: 56, word: '電話', reading: 'でんわ', hanViet: 'ĐIỆN THOẠI', meaning: 'Gọi điện thoại', exampleJa: '田中さんは今電話をかけています。', exampleVi: 'Anh Tanaka đang gọi điện thoại.', lessonId: '12B' },
      { id: '8', x: 91, y: 69, word: '直す', reading: 'なおす', hanViet: 'TRỰC', meaning: 'Sửa chữa xe đạp', exampleJa: '友達が自転車を直してくれました。', exampleVi: 'Bạn đã sửa xe đạp giúp tôi.', lessonId: '13C' },
    ],
  },

  // ===================== N4 (8 SCENES) =====================
  'n4-phandoan-truyen-dat': {
    slug: 'n4-phandoan-truyen-dat',
    image: '/scenes/n4-phandoan-truyen-dat.svg',
    sceneTitle: 'Tình huống N4: Dự báo thời tiết, Ngã tư & Quán nổi tiếng',
    sceneSubtitle: 'Luyện từ vựng gắn với suy đoán「でしょう・ようだ・はずだ」và truyền đạt「そうだ・らしい」.',
    hotspots: [
      { id: '1', x: 11, y: 28, word: '晴れ', reading: 'はれ', hanViet: 'TÌNH', meaning: 'Trời nắng', exampleJa: '明日は晴れでしょう。', exampleVi: 'Ngày mai chắc hẳn trời sẽ nắng.', lessonId: '15A' },
      { id: '2', x: 20, y: 36, word: '天気予報', reading: 'てんきよほう', hanViet: 'THIÊN KHÍ DỰ BÁO', meaning: 'Dự báo thời tiết', exampleJa: '天気予報によると、明日は雨だそうです。', exampleVi: 'Theo dự báo thời tiết, nghe nói mai trời mưa.', lessonId: '16A' },
      { id: '3', x: 48, y: 18, word: '台風', reading: 'たいふう', hanViet: 'ĐÀI PHONG', meaning: 'Cơn bão / Mây bão', exampleJa: '今週末、台風が来るらしいよ。', exampleVi: 'Nghe nói cuối tuần này có bão đến đấy.', lessonId: '16A' },
      { id: '4', x: 45, y: 62, word: '事故', reading: 'じこ', hanViet: 'SỰ CỐ', meaning: 'Tai nạn xe cộ', exampleJa: 'この交差点で事故があったようです。', exampleVi: 'Hình như đã xảy ra tai nạn ở ngã tư này.', lessonId: '15B' },
      { id: '5', x: 50, y: 81, word: '交差点', reading: 'こうさてん', hanViet: 'GIAO XOA ĐIỂM', meaning: 'Ngã tư / Vạch qua đường', exampleJa: '交差点で気をつけてください。', exampleVi: 'Hãy cẩn thận ở ngã tư.', lessonId: '15B' },
      { id: '6', x: 61, y: 54, word: '傘', reading: 'かさ', hanViet: 'TẢN', meaning: 'Chiếc ô', exampleJa: '雨が降るかもしれないから傘を持とう。', exampleVi: 'Có lẽ trời mưa nên mang ô theo thôi.', lessonId: '15A' },
      { id: '7', x: 84, y: 42, word: '有名・人気', reading: 'ゆうめい・にんき', hanViet: 'HỮU DANH・NHÂN KHÍ', meaning: 'Quán nổi tiếng / Được ưa chuộng', exampleJa: 'このレストランは有名だからおいしいはずです。', exampleVi: 'Nhà hàng này nổi tiếng nên chắc chắn ngon.', lessonId: '15B' },
      { id: '8', x: 80, y: 74, word: '並ぶ', reading: 'ならぶ', hanViet: 'TỊNH', meaning: 'Xếp hàng chờ ăn', exampleJa: '店の前に人がたくさん並んでいます。', exampleVi: 'Trước cửa hàng có nhiều người đang xếp hàng.', lessonId: '15A' },
    ],
  },
  'n4-giai-thich-trang-thai': {
    slug: 'n4-giai-thich-trang-thai',
    image: '/scenes/n4-giai-thich-trang-thai.svg',
    sceneTitle: 'Tình huống N4: Bệnh viện, Tiệm bánh & Nhà máy',
    sceneSubtitle: 'Nhớ từ vựng gắn với giải thích nguyên nhân「～んです」và vẻ ngoài「～そうだ」.',
    hotspots: [
      { id: '1', x: 16, y: 18, word: '病院・早退', reading: 'びょういん・そうたい', hanViet: 'BỆNH VIỆN・TẢO THOÁI', meaning: 'Bệnh viện / Xin về sớm', exampleJa: '病院に行きたいんですが、早退してもいいですか。', exampleVi: 'Em muốn đi bệnh viện, xin về sớm được không ạ?', lessonId: '17A' },
      { id: '2', x: 12, y: 46, word: '熱', reading: 'ねつ', hanViet: 'NHIỆT', meaning: 'Cơn sốt (nhiệt kế)', exampleJa: '昨日から熱があるんです。', exampleVi: 'Từ hôm qua tôi bị sốt.', lessonId: '17A' },
      { id: '3', x: 24, y: 56, word: '薬・体調', reading: 'くすり・たいちょう', hanViet: 'DƯỢC・THỂ ĐIỆU', meaning: 'Thuốc / Thể trạng', exampleJa: '体調が悪いんです。', exampleVi: 'Trong người tôi không khỏe.', lessonId: '17A' },
      { id: '4', x: 50, y: 38, word: '美味しそう', reading: 'おいしそう', hanViet: 'MỸ VỊ', meaning: 'Trông có vẻ ngon', exampleJa: 'このケーキ、美味しそうですね。', exampleVi: 'Chiếc bánh này trông có vẻ ngon nhỉ.', lessonId: '18A' },
      { id: '5', x: 50, y: 72, word: '辛そう', reading: 'からそう', hanViet: 'TÂN', meaning: 'Trông có vẻ cay', exampleJa: 'このカレーは辛そうですね。', exampleVi: 'Món cà ri này trông có vẻ cay nhỉ.', lessonId: '18A' },
      { id: '6', x: 83, y: 40, word: '工場', reading: 'こうじょう', hanViet: 'CÔNG TRƯỜNG', meaning: 'Nhà máy', exampleJa: '工場で働いています。', exampleVi: 'Tôi đang làm việc ở nhà máy.', lessonId: '17B' },
      { id: '7', x: 83, y: 75, word: '電車・遅れる', reading: 'でんしゃ・おくれる', hanViet: 'ĐIỆN XA・TRÌ', meaning: 'Tàu điện / Bị trễ', exampleJa: '電車が遅れたんです。', exampleVi: 'Do tàu điện bị trễ đấy ạ.', lessonId: '17B' },
    ],
  },
  'n4-tudong-thadong-menh-de': {
    slug: 'n4-tudong-thadong-menh-de',
    image: '/scenes/n4-tudong-thadong-menh-de.jpg',
    sceneTitle: 'Tình huống N4: Căn phòng, Trang phục & Giác quan',
    sceneSubtitle: 'Phân biệt Tự động từ「開いている」, Tha động từ「飾ってある」, mệnh đề bổ nghĩa trang phục & giác quan.',
    hotspots: [
      { id: '1', x: 14, y: 30, word: '窓（開く）', reading: 'まど（あく）', hanViet: 'SONG (KHAI)', meaning: 'Cửa sổ (đang mở)', exampleJa: '窓が開いています。', exampleVi: 'Cửa sổ đang mở.', lessonId: '19A' },
      { id: '2', x: 11, y: 66, word: '花（飾る）', reading: 'はな（かざる）', hanViet: 'HOA (SỨC)', meaning: 'Hoa (được cắm sẵn)', exampleJa: 'テーブルに花が飾ってあります。', exampleVi: 'Trên bàn có cắm hoa sẵn rồi.', lessonId: '19B' },
      { id: '3', x: 25, y: 74, word: '壊れる', reading: 'こわれる', hanViet: 'HOẠI', meaning: 'Máy tính / Bị hỏng', exampleJa: '昨日買ったパソコンがもう壊れた。', exampleVi: 'Chiếc máy tính mua hôm qua đã hỏng rồi.', lessonId: '20B' },
      { id: '4', x: 42, y: 36, word: '眼鏡', reading: 'めがね', hanViet: 'NHÃN KÍNH', meaning: 'Đeo kính', exampleJa: '眼鏡をかけている人です。', exampleVi: 'Là người đang đeo kính.', lessonId: '20B' },
      { id: '5', x: 43, y: 66, word: '赤いネクタイ', reading: 'あかいネクタイ', hanViet: 'XÍCH', meaning: 'Đeo cà vạt màu đỏ', exampleJa: '赤いネクタイをしている人は山田さんです。', exampleVi: 'Người đeo cà vạt đỏ là anh Yamada.', lessonId: '20B' },
      { id: '6', x: 61, y: 54, word: '黄色い（着る）', reading: 'きいろい（きる）', hanViet: 'HOÀNG SẮC (TRƯỚC)', meaning: 'Mặc áo màu vàng', exampleJa: '黄色いシャツを着ている人は誰ですか。', exampleVi: 'Người đang mặc áo vàng là ai vậy?', lessonId: '20B' },
      { id: '7', x: 82, y: 28, word: '音（聞こえる）', reading: 'おと（きこえる）', hanViet: 'ÂM (VĂN)', meaning: 'Âm thanh (nghe thấy tiếng đàn)', exampleJa: '上の部屋からピアノの音が聞こえる。', exampleVi: 'Từ phòng trên tầng nghe thấy tiếng piano.', lessonId: '20C' },
      { id: '8', x: 86, y: 70, word: '台所・におい', reading: 'だいどころ・におい', hanViet: 'ĐÀI SỞ', meaning: 'Nhà bếp & Mùi hương', exampleJa: '台所からいいにおいがします。', exampleVi: 'Từ bếp có mùi thơm bay ra.', lessonId: '20C' },
      { id: '9', x: 77, y: 92, word: '猫（寝る）', reading: 'ねこ（ねる）', hanViet: 'MIÊU (TẨM)', meaning: 'Con mèo đang ngủ', exampleJa: '部屋で猫が寝ています。', exampleVi: 'Con mèo đang ngủ trong phòng.', lessonId: '19A' },
    ],
  },
  'n4-danh-tu-hoa-menh-lenh': {
    slug: 'n4-danh-tu-hoa-menh-lenh',
    image: '/scenes/n4-danh-tu-hoa-menh-lenh.jpg',
    sceneTitle: 'Tình huống N4: Cổ vũ thể thao, Biển báo & Gửi thư',
    sceneSubtitle: 'Nắm chắc thể Mệnh lệnh「頑張れ」, Cấm chỉ「撮るな」, giải thích biển báo「という意味」và danh từ hóa「の」.',
    hotspots: [
      { id: '1', x: 9, y: 40, word: '応援', reading: 'おうえん', hanViet: 'ỨNG VIỆN', meaning: 'Cổ vũ trận đấu', exampleJa: 'みんなで友達を応援します。', exampleVi: 'Mọi người cùng cổ vũ bạn bè.', lessonId: '22A' },
      { id: '2', x: 24, y: 56, word: '試合・頑張れ', reading: 'しあい・がんばれ', hanViet: 'THÍ HỢP・NGOAN TRƯƠNG', meaning: 'Trận đấu / Cố lên!', exampleJa: '行け行け！頑張れ！負けるな！', exampleVi: 'Tiến lên! Cố lên! Đừng thua!', lessonId: '22A' },
      { id: '3', x: 42, y: 61, word: '捨てる', reading: 'すてる', hanViet: 'XẢ', meaning: 'Vứt rác (thùng phân loại)', exampleJa: 'ここにゴミを捨てるな。', exampleVi: 'Cấm vứt rác ở đây!', lessonId: '22A' },
      { id: '4', x: 51, y: 22, word: '使用禁止', reading: 'しようきんし', hanViet: 'SỬ DỤNG CẤM CHỈ', meaning: 'Biển báo cấm chụp ảnh', exampleJa: 'このマークは写真を撮るなという意味です。', exampleVi: 'Biển báo này nghĩa là cấm chụp ảnh.', lessonId: '22B' },
      { id: '5', x: 65, y: 32, word: '動物（注意）', reading: 'どうぶつ（ちゅうい）', hanViet: 'ĐỘNG VẬT (CHÚ Ý)', meaning: 'Cẩn thận động vật băng qua', exampleJa: '動物に気をつけろという意味です。', exampleVi: 'Nghĩa là hãy cẩn thận với động vật.', lessonId: '22B' },
      { id: '6', x: 79, y: 58, word: '郵便', reading: 'ゆうびん', hanViet: 'BƯU TIỆN', meaning: 'Hòm thư bưu điện', exampleJa: '手紙をポストに入れます。', exampleVi: 'Bỏ thư vào hòm thư.', lessonId: '21B' },
      { id: '7', x: 90, y: 48, word: '手紙（出す）', reading: 'てがみ（だす）', hanViet: 'THỦ CHỈ (XUẤT)', meaning: 'Gửi bức thư', exampleJa: '手紙を出すのを忘れました。', exampleVi: 'Tôi đã quên mất việc gửi thư.', lessonId: '21B' },
    ],
  },
  'n4-cho-nhan-hanh-dong': {
    slug: 'n4-cho-nhan-hanh-dong',
    image: '/scenes/n4-cho-nhan-hanh-dong.jpg',
    sceneTitle: 'Tình huống N4: Khách sạn, Công sở & Tiệc sinh nhật',
    sceneSubtitle: 'Phân biệt rõ cặp từ「預ける ↔ 預かる」, cho nhận「てもらう」và hành động thay thế「ないで」.',
    hotspots: [
      { id: '1', x: 21, y: 48, word: '預ける・預かる', reading: 'あずける・あずかる', hanViet: 'DỰ', meaning: 'Gửi đồ ↔ Giữ hộ đồ', exampleJa: 'ホテルに荷物を預けました。', exampleVi: 'Tôi đã gửi hành lý ở khách sạn.', lessonId: '23B' },
      { id: '2', x: 24, y: 78, word: '荷物', reading: 'にもつ', hanViet: 'HÀ VẬT', meaning: 'Hành lý / Vali', exampleJa: '今朝こちらで荷物を預けたんですが。', exampleVi: 'Sáng nay tôi có gửi hành lý ở đây ạ.', lessonId: '23B' },
      { id: '3', x: 47, y: 46, word: '先輩・手伝う', reading: 'せんぱい・てつだう', hanViet: 'TIỀN BỐI・THỦ TRUYỀN', meaning: 'Tiền bối giúp đỡ', exampleJa: '先輩に仕事を手伝ってもらいました。', exampleVi: 'Tôi đã được tiền bối giúp công việc.', lessonId: '23A' },
      { id: '4', x: 52, y: 62, word: '書類', reading: 'しょるい', hanViet: 'THƯ LOẠI', meaning: 'Giấy tờ, tài liệu', exampleJa: '書類を見てもらえますか。', exampleVi: 'Anh có thể xem giúp tôi tài liệu này không?', lessonId: '23B' },
      { id: '5', x: 81, y: 30, word: '階段', reading: 'かいだん', hanViet: 'GIAI ĐOẠN', meaning: 'Cầu thang bộ', exampleJa: 'エスカレーターを使わないで階段を使います。', exampleVi: 'Tôi không đi thang cuốn mà đi cầu thang bộ.', lessonId: '24A' },
      { id: '6', x: 92, y: 38, word: 'エスカレーター', reading: 'エスカレーター', hanViet: '—', meaning: 'Thang cuốn', exampleJa: '最近エスカレーターを使いません。', exampleVi: 'Gần đây tôi không dùng thang cuốn.', lessonId: '24A' },
      { id: '7', x: 81, y: 70, word: '誕生日・お祝い', reading: 'たんじょうび・おいわい', hanViet: 'ĐẢN SINH NHẬT・CHÚC', meaning: 'Chúc mừng sinh nhật', exampleJa: '友達に誕生日をお祝いしてもらいました。', exampleVi: 'Tôi được bạn bè chúc mừng sinh nhật.', lessonId: '23A' },
    ],
  },
  'n4-quyet-dinh-thoi-quen-du-dinh': {
    slug: 'n4-quyet-dinh-thoi-quen-du-dinh',
    image: '/scenes/n4-quyet-dinh-thoi-quen-du-dinh.svg',
    sceneTitle: 'Tình huống N4: Du học, Thói quen tốt & Làm việc từ xa',
    sceneSubtitle: 'Gắn liền mục tiêu sống với「ことにする・ようにしている・つもり・予定」.',
    hotspots: [
      { id: '1', x: 17, y: 20, word: '留学・出張', reading: 'りゅうがく・しゅっちょう', hanViet: 'LƯU HỌC・XUẤT TRƯƠNG', meaning: 'Du học / Đi công tác', exampleJa: '来年日本へ留学することにしました。', exampleVi: 'Tôi đã quyết định năm sau đi du học Nhật.', lessonId: '25A' },
      { id: '2', x: 10, y: 70, word: '外国', reading: 'がいこく', hanViet: 'NGOẠI QUỐC', meaning: 'Hộ chiếu đi nước ngoài', exampleJa: '外国で働くつもりです。', exampleVi: 'Tôi dự định làm việc ở nước ngoài.', lessonId: '26A' },
      { id: '3', x: 24, y: 70, word: '予定・準備', reading: 'よてい・じゅんび', hanViet: 'DỰ ĐỊNH・CHUẨN BỊ', meaning: 'Kế hoạch / Chuẩn bị hành lý', exampleJa: '来月東京へ出張する予定です。', exampleVi: 'Tháng sau tôi có kế hoạch công tác Tokyo.', lessonId: '26B' },
      { id: '4', x: 45, y: 68, word: '散歩（習慣）', reading: 'さんぽ（しゅうかん）', hanViet: 'TẢN BỘ (TẬP QUÁN)', meaning: 'Đi dạo (hình thành thói quen)', exampleJa: '犬が来てから毎日散歩に行くようになった。', exampleVi: 'Từ khi nuôi chó, tôi đã đi dạo mỗi ngày.', lessonId: '25B' },
      { id: '5', x: 58, y: 34, word: '運動・テニス', reading: 'うんどう・テニス', hanViet: 'VẬN ĐỘNG', meaning: 'Vận động / Chơi tennis', exampleJa: '毎日運動するようにしています。', exampleVi: 'Tôi cố gắng tập thể dục mỗi ngày.', lessonId: '25B' },
      { id: '6', x: 80, y: 38, word: '仕事', reading: 'しごと', hanViet: 'SĨ SỰ', meaning: 'Công việc từ xa', exampleJa: 'リモートになって家族とよく話すようになった。', exampleVi: 'Từ khi làm từ xa, tôi hay trò chuyện với gia đình hơn.', lessonId: '25B' },
      { id: '7', x: 83, y: 72, word: '貯金', reading: 'ちょきん', hanViet: 'TRỮ KIM', meaning: 'Tiết kiệm tiền', exampleJa: '将来のために貯金するつもりです。', exampleVi: 'Tôi dự định tiết kiệm tiền cho tương lai.', lessonId: '26A' },
    ],
  },
  'n4-dieu-kien-bi-dong-sai-khien': {
    slug: 'n4-dieu-kien-bi-dong-sai-khien',
    image: '/scenes/n4-dieu-kien-bi-dong-sai-khien.svg',
    sceneTitle: 'Tình huống N4: Thủ công, Kimono Kyoto & Đi chơi',
    sceneSubtitle: 'Ghi nhớ thể Bị động「作られる」, Xin phép lịch sự「させていただく」và Điều kiện「たら」.',
    hotspots: [
      { id: '1', x: 17, y: 42, word: '時計（作られる）', reading: 'とけい（つくられる）', hanViet: 'THỜI KẾ (TÁC)', meaning: 'Đồng hồ (được sản xuất)', exampleJa: 'この時計は日本の工場で作られました。', exampleVi: 'Chiếc đồng hồ này được làm ở nhà máy Nhật.', lessonId: '28A' },
      { id: '2', x: 50, y: 42, word: '着物', reading: 'きもの', hanViet: 'TRƯỚC VẬT', meaning: 'Áo truyền thống Kimono', exampleJa: '素敵な着物ですね。', exampleVi: 'Bộ kimono đẹp quá ạ.', lessonId: '29A' },
      { id: '3', x: 59, y: 72, word: '写真（撮る）', reading: 'しゃしん（とる）', hanViet: 'TẢ CHÂN (TOÁT)', meaning: 'Xin phép chụp ảnh', exampleJa: '写真を撮らせていただけませんか。', exampleVi: 'Xin phép cho tôi chụp ảnh được không ạ?', lessonId: '29A' },
      { id: '4', x: 77, y: 34, word: '財布（落とす）', reading: 'さいふ（おとす）', hanViet: 'TÀI BỐ (LẠC)', meaning: 'Ví tiền (lỡ làm rơi)', exampleJa: '電車で財布を落としてしまいました。', exampleVi: 'Tôi lỡ làm rơi ví tiền trên tàu rồi.', lessonId: '27B' },
      { id: '5', x: 83, y: 70, word: '中止（旅行）', reading: 'ちゅうし（りょこう）', hanViet: 'TRUNG CHỈ (LỮ HÀNH)', meaning: 'Dã ngoại / Bị hủy nếu mưa', exampleJa: '雨が降ったらピクニックは中止になります。', exampleVi: 'Nếu trời mưa thì buổi dã ngoại sẽ bị hủy.', lessonId: '27A' },
    ],
  },
  'n4-muc-dich-kinh-ngu': {
    slug: 'n4-muc-dich-kinh-ngu',
    image: '/scenes/n4-muc-dich-kinh-ngu.svg',
    sceneTitle: 'Tình huống N4: Công sở, Phòng họp & Kính ngữ Nhật Bản',
    sceneSubtitle: 'Áp dụng Tôn kính ngữ「いらっしゃる・召し上がる」và Khiêm nhường ngữ「伺う・申す」trong môi trường làm việc.',
    hotspots: [
      { id: '1', x: 11, y: 50, word: '申す・伺う', reading: 'もうす・うかがう', hanViet: 'THÂN・TỨ', meaning: 'Nói / Đến thăm (Khiêm nhường)', exampleJa: '田中が12時に伺います。ミンと申します。', exampleVi: 'Anh Tanaka sẽ đến lúc 12h. Tôi tên là Minh ạ.', lessonId: '33B' },
      { id: '2', x: 24, y: 48, word: 'お客様', reading: 'おきゃくさま', hanViet: 'KHÁCH DẠNG', meaning: 'Quý khách hàng', exampleJa: 'お客様がいらっしゃいました。', exampleVi: 'Quý khách hàng đã đến rồi ạ.', lessonId: '33A' },
      { id: '3', x: 50, y: 26, word: '説明・資料', reading: 'せつめい・しりょう', hanViet: 'THUYẾT MINH・TƯ LIỆU', meaning: 'Giải thích / Tài liệu họp', exampleJa: '分かりやすいように説明します。', exampleVi: 'Tôi giải thích để mọi người dễ hiểu.', lessonId: '32C' },
      { id: '4', x: 50, y: 60, word: '会議室・社長', reading: 'かいぎしつ・しゃちょう', hanViet: 'HỘI NGHỊ THẤT・XÃ TRƯỞNG', meaning: 'Phòng họp & Giám đốc', exampleJa: '社長は会議室にいらっしゃいます。', exampleVi: 'Giám đốc đang ở trong phòng họp ạ.', lessonId: '33A' },
      { id: '5', x: 83, y: 34, word: '召し上がる', reading: 'めしあがる', hanViet: 'TRIỆU THƯỢNG', meaning: 'Dùng bữa / Uống trà (Tôn kính)', exampleJa: 'こちら、召し上がりますか。', exampleVi: 'Món này xin mời ngài dùng ạ.', lessonId: '33A' },
      { id: '6', x: 75, y: 69, word: '説明書', reading: 'せつめいしょ', hanViet: 'THUYẾT MINH THƯ', meaning: 'Sách hướng dẫn', exampleJa: '説明書のとおりに作ってください。', exampleVi: 'Hãy làm đúng theo sách hướng dẫn.', lessonId: '32B' },
      { id: '7', x: 89, y: 68, word: 'お電話', reading: 'おでんわ', hanViet: 'ĐIỆN THOẠI', meaning: 'Cuộc gọi lịch sự', exampleJa: 'お電話ありがとうございます。', exampleVi: 'Cảm ơn quý khách đã gọi điện ạ.', lessonId: '33B' },
    ],
  },
};

export function getTopicScene(slug: string): TopicScene | undefined {
  return TOPIC_SCENES[slug];
}
