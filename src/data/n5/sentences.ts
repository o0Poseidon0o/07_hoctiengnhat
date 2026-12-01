import type { LevelId, SentenceChallenge } from '../types.ts';

/**
 * Sentence-building challenges ("ghép câu") covering ALL 41 JLPT N5 lessons (1A–14C).
 * Each challenge reuses the exact vocabulary and grammar of its lesson.
 */
const level: LevelId = 'n5';

type Draft = Omit<SentenceChallenge, 'id' | 'level'>;

const drafts: Draft[] = [
  // ---------- 1A ----------
  { lessonId: '1A', grammarId: 'n5-1A-g01', vi: 'Tôi là sinh viên.', answer: ['私', 'は', '学生', 'です'], distractors: ['も', 'か'] },
  { lessonId: '1A', grammarId: 'n5-1A-g01', vi: 'Anh Nam là người Việt Nam.', answer: ['ナムさん', 'は', 'ベトナム人', 'です'], distractors: ['日本人', 'も'] },
  { lessonId: '1A', grammarId: 'n5-1A-g01', vi: 'Đây là cà phê.', answer: ['これ', 'は', 'コーヒー', 'です'], distractors: ['あれ', 'ビール'] },
  { lessonId: '1A', grammarId: 'n5-1A-g02', vi: 'Anh Tanaka là bác sĩ phải không?', answer: ['田中さん', 'は', '医者', 'です', 'か'], distractors: ['も', 'ね'], hint: 'Câu hỏi: thêm「か」vào cuối câu.' },
  { lessonId: '1A', grammarId: 'n5-1A-g03', vi: 'Chị Mai cũng là nhân viên công ty.', answer: ['マイさん', 'も', '会社員', 'です'], distractors: ['は', '銀行員'], hint: '「も」= cũng, thay thế cho「は」.' },

  // ---------- 1B ----------
  { lessonId: '1B', grammarId: 'n5-1B-g04', vi: 'Tôi không phải là nhân viên ngân hàng.', answer: ['私', 'は', '銀行員', 'じゃありません'], distractors: ['です', 'も'], hint: 'Phủ định của「です」là「じゃありません / じゃないです」.' },
  { lessonId: '1B', grammarId: 'n5-1B-g04', vi: 'Đây không phải là chữ Hán.', answer: ['これ', 'は', '漢字', 'じゃないです'], distractors: ['ひらがな', 'です'] },
  { lessonId: '1B', grammarId: 'n5-1B-g05', vi: 'Thư viện mở từ 9 giờ đến 6 giờ.', answer: ['図書館', 'は', '9時', 'から', '6時', 'まで', 'です'], distractors: ['に', 'の'], hint: '「から」= từ (bắt đầu),「まで」= đến (kết thúc).' },
  { lessonId: '1B', grammarId: 'n5-1B-g05', vi: 'Bây giờ là 4 giờ 15 phút.', answer: ['今', '4時', '15分', 'です'], distractors: ['何時', 'から'] },

  // ---------- 1C ----------
  { lessonId: '1C', grammarId: 'n5-1C-g06', vi: 'Cái này bao nhiêu tiền?', answer: ['これ', 'は', 'いくら', 'です', 'か'], distractors: ['何', 'ね'] },
  { lessonId: '1C', grammarId: 'n5-1C-g07', vi: 'Đó là cái gì?', answer: ['それ', 'は', '何', 'です', 'か'], distractors: ['いくら', 'よ'] },
  { lessonId: '1C', grammarId: 'n5-1C-g09', vi: 'Ngày mai là Chủ nhật cơ.', answer: ['明日', 'は', '日曜日', 'です', 'よ'], distractors: ['土曜日', 'か'], hint: '「よ」báo thông tin mà đối phương chưa biết.' },

  // ---------- 2A ----------
  { lessonId: '2A', grammarId: 'n5-2A-g01', vi: 'Hôm qua trời đã mưa.', answer: ['昨日', 'は', '雨', 'でした'], distractors: ['です', '晴れ'], hint: 'Quá khứ khẳng định của danh từ dùng「でした」.' },
  { lessonId: '2A', grammarId: 'n5-2A-g02', vi: 'Hôm qua không phải là ngày nghỉ.', answer: ['昨日', 'は', '休み', 'じゃなかったです'], distractors: ['でした', 'です'], hint: 'Quá khứ phủ định:「じゃなかったです / じゃありませんでした」.' },

  // ---------- 2B ----------
  { lessonId: '2B', grammarId: 'n5-2B-g03', vi: 'Đây là chìa khóa của ai?', answer: ['これ', 'は', '誰', 'の', '鍵', 'です', 'か'], distractors: ['何', 'は'], hint: '「誰の N」= N của ai.' },
  { lessonId: '2B', grammarId: 'n5-2B-g04', vi: 'Đó là sách về tiếng Nhật.', answer: ['それ', 'は', '日本語', 'の', '本', 'です'], distractors: ['に', 'を'], hint: '「N1 の N2」chỉ nội dung của N2.' },

  // ---------- 2C ----------
  { lessonId: '2C', grammarId: 'n5-2C-g07', vi: 'Anh Nam là sinh viên trường đại học Tokyo.', answer: ['ナムさん', 'は', '東京大学', 'の', '学生', 'です'], distractors: ['に', 'で'], hint: '「N1 の N2」chỉ nơi sở thuộc.' },
  { lessonId: '2C', grammarId: 'n5-2C-g08', vi: 'Chị Mai là người Việt Nam và là giáo viên.', answer: ['マイさん', 'は', 'ベトナム人', 'で', '先生', 'です'], distractors: ['の', 'と'], hint: 'Nối 2 danh từ:「N2 で N3 です」.' },

  // ---------- 3A ----------
  { lessonId: '3A', grammarId: 'n5-3A-g01', vi: 'Quyển từ điển này rất đắt.', answer: ['この', '辞書', 'は', 'とても', '高い', 'です'], distractors: ['安い', 'な'], hint: 'Tính từ đuôi い đứng trực tiếp trước「です」.' },
  { lessonId: '3A', grammarId: 'n5-3A-g02', vi: 'Căn phòng này không rộng lắm.', answer: ['この', '部屋', 'は', 'あまり', '広くない', 'です'], distractors: ['広い', 'じゃ'], hint: 'Phủ định tính từ đuôi い: bỏ い + くないです.' },

  // ---------- 3B ----------
  { lessonId: '3B', grammarId: 'n5-3B-g06', vi: 'Quán này rẻ và ngon.', answer: ['この', '店', 'は', '安くて', 'おいしい', 'です'], distractors: ['安い', 'で'], hint: 'Nối tính từ đuôi い: bỏ い + くて.' },
  { lessonId: '3B', grammarId: 'n5-3B-g07', vi: 'Thành phố này yên tĩnh và đẹp.', answer: ['この', '町', 'は', '静か', 'で', 'きれい', 'です'], distractors: ['な', 'くて'], hint: 'Nối tính từ đuôi な: bỏ な + で.' },

  // ---------- 3C ----------
  { lessonId: '3C', grammarId: 'n5-3C-g10', vi: 'Hôm qua trời rất nóng.', answer: ['昨日', 'は', 'とても', '暑かった', 'です'], distractors: ['暑い', 'でした'], hint: 'Quá khứ tính từ い: bỏ い + かったです.' },
  { lessonId: '3C', grammarId: 'n5-3C-g11', vi: 'Tuần trước tôi đã không rảnh.', answer: ['先週', 'は', '暇', 'じゃなかった', 'です'], distractors: ['でした', 'くない'], hint: 'Quá khứ phủ định tính từ な: じゃなかったです.' },

  // ---------- 3D ----------
  { lessonId: '3D', grammarId: 'n5-3D-g13', vi: 'Trong món ăn Nhật, sushi ngon nhất.', answer: ['日本料理', 'で', 'すし', 'が', '一番', 'おいしい', 'です'], distractors: ['は', 'より'], hint: 'So sánh nhất:「N1 で N2 が 一番 A です」.' },
  { lessonId: '3D', grammarId: 'n5-3D-g14', vi: 'So với cà phê thì trà rẻ hơn.', answer: ['コーヒー', 'より', 'お茶', 'のほうが', '安い', 'です'], distractors: ['一番', 'と'], hint: 'So sánh hơn:「B より A のほうが Aです」.' },

  // ---------- 4A ----------
  { lessonId: '4A', grammarId: 'n5-4A-g01', vi: 'Ngày mai cậu có rảnh không? (thể thường)', answer: ['明日', '暇', '？'], distractors: ['です', 'か'], hint: 'Câu hỏi thể thường với tính từ な bỏ「だ」và lên giọng.' },
  { lessonId: '4A', grammarId: 'n5-4A-g02', vi: 'Hôm nay là sinh nhật tớ đấy! (thể thường)', answer: ['今日', 'は', '誕生日', 'だよ'], distractors: ['です', 'か'], hint: 'Thể thường thêm「だよ」để báo tin thân mật.' },

  // ---------- 4B ----------
  { lessonId: '4B', grammarId: 'n5-4B-g06', vi: 'Bài thi hôm nay có khó không? (thể thường)', answer: ['今日', 'の', '試験', '難しい', '？'], distractors: ['です', 'か'], hint: 'Câu hỏi thể thường tính từ い chỉ bỏ「ですか」.' },
  { lessonId: '4B', grammarId: 'n5-4B-g07', vi: 'Bộ phim kia rất thú vị. (thể thường)', answer: ['あの', '映画', 'は', 'とても', '面白い'], distractors: ['です', 'だ'], hint: 'Tính từ い ở thể thường KHÔNG thêm「だ」.' },

  // ---------- 5A ----------
  { lessonId: '5A', grammarId: 'n5-5A-g01', vi: 'Ở đây có máy bán hàng tự động không?', answer: ['ここ', 'に', '自動販売機', 'は', 'あります', 'か'], distractors: ['います', 'で'], hint: 'Đồ vật tồn tại dùng「あります」.' },
  { lessonId: '5A', grammarId: 'n5-5A-g02', vi: 'Cái ví nằm ở trên bàn.', answer: ['財布', 'は', '机', 'の', '上', 'に', 'あります'], distractors: ['います', 'を'], hint: 'Vị trí:「N1 は N2 の 上 に あります」.' },

  // ---------- 5B ----------
  { lessonId: '5B', grammarId: 'n5-5B-g04', vi: 'Trong phòng học có sinh viên không?', answer: ['教室', 'に', '学生', 'は', 'います', 'か'], distractors: ['あります', 'で'], hint: 'Người và động vật tồn tại dùng「います」.' },
  { lessonId: '5B', grammarId: 'n5-5B-g05', vi: 'Con mèo đang ở dưới cái ghế.', answer: ['猫', 'は', '椅子', 'の', '下', 'に', 'います'], distractors: ['あります', '上'], hint: 'Động vật dùng「います」.' },

  // ---------- 5C ----------
  { lessonId: '5C', grammarId: 'n5-5C-g07', vi: 'Trong công viên cũng có nhiều cây.', answer: ['公園', 'にも', '木', 'が', 'たくさん', 'あります'], distractors: ['います', 'を'], hint: '「N にも」= ở N cũng...' },
  { lessonId: '5C', grammarId: 'n5-5C-g08', vi: 'Trong hộp có bút và sổ tay.', answer: ['箱', 'の', '中', 'に', 'ペン', 'と', '手帳', 'が', 'あります'], distractors: ['います', 'の'], hint: '「N1 と N2」dùng để liệt kê đầy đủ.' },

  // ---------- 6A ----------
  { lessonId: '6A', grammarId: 'n5-6A-g01', vi: 'Sáng nay tôi đã thức dậy lúc 6 giờ.', answer: ['今朝', '6時', 'に', '起きました'], distractors: ['起きます', 'で'], hint: 'Thời điểm cụ thể đi với trợ từ「に」, quá khứ dùng「ました」.' },
  { lessonId: '6A', grammarId: 'n5-6A-g02', vi: 'Mỗi tối bạn ngủ lúc mấy giờ?', answer: ['毎晩', '何時', 'に', '寝ます', 'か'], distractors: ['で', 'を'], hint: '「何時に + V ますか」= làm V lúc mấy giờ?' },

  // ---------- 6B ----------
  { lessonId: '6B', grammarId: 'n5-6B-g06', vi: 'Tuần sau tôi sẽ về nước.', answer: ['来週', '国', 'へ', '帰ります'], distractors: ['で', 'を'], hint: 'Phương hướng di chuyển dùng「へ / に」.' },
  { lessonId: '6B', grammarId: 'n5-6B-g07', vi: 'Chủ nhật tôi đi công viên cùng bạn bè.', answer: ['日曜日', '友達', 'と', '公園', 'へ', '行きます'], distractors: ['で', 'を'], hint: '「Người と」= cùng với ai;「Địa điểm へ 行きます」.' },

  // ---------- 6C ----------
  { lessonId: '6C', grammarId: 'n5-6C-g09', vi: 'Mỗi sáng tôi ăn bánh mì và uống cà phê.', answer: ['毎朝', 'パン', 'を', '食べて', 'コーヒー', 'を', '飲みます'], distractors: ['が', 'に'], hint: 'Tân ngữ trực tiếp đi với trợ từ「を」.' },
  { lessonId: '6C', grammarId: 'n5-6C-g10', vi: 'Tôi đã ăn cơm trưa ở nhà ăn.', answer: ['食堂', 'で', '昼ご飯', 'を', '食べました'], distractors: ['に', 'へ'], hint: 'Địa điểm diễn ra hành động dùng trợ từ「で」.' },

  // ---------- 7A ----------
  { lessonId: '7A', grammarId: 'n5-7A-g01', vi: 'Cuối tuần bạn có đi đâu đó không?', answer: ['週末', 'どこか', 'へ', '行きます', 'か'], distractors: ['どこも', '行きません'], hint: '「どこか」= đâu đó (trong câu hỏi / khẳng định).' },
  { lessonId: '7A', grammarId: 'n5-7A-g02', vi: 'Hôm qua tôi đã không ăn gì cả.', answer: ['昨日', '何も', '食べませんでした'], distractors: ['何か', '食べました'], hint: '「何も + V phủ định」= không làm gì cả.' },

  // ---------- 7B ----------
  { lessonId: '7B', grammarId: 'n5-7B-g03', vi: 'Cho tôi 2 cốc cà phê ạ.', answer: ['コーヒー', 'を', '2杯', 'ください'], distractors: ['2枚', '2台'], hint: 'Đếm cốc/ly dùng「杯 (はい/ばい)」.' },
  { lessonId: '7B', grammarId: 'n5-7B-g04', vi: 'Một tuần tôi đi bơi 2 lần.', answer: ['1週間', 'に', '2回', '泳ぎます'], distractors: ['で', '2人'], hint: 'Tần suất:「Khoảng thời gian + に + số lần + V」.' },

  // ---------- 7C ----------
  { lessonId: '7C', grammarId: 'n5-7C-g05', vi: 'Cùng đi xem phim nhé?', answer: ['一緒に', '映画', 'を', '見ませんか'], distractors: ['見ます', '見たい'], hint: '「V ませんか」dùng để mời rủ lịch sự.' },
  { lessonId: '7C', grammarId: 'n5-7C-g06', vi: 'Tôi muốn có một chiếc đồng hồ mới.', answer: ['私', 'は', '新しい', '時計', 'が', '欲しい', 'です'], distractors: ['を', 'たい'], hint: 'Muốn đồ vật:「N が 欲しいです」.' },

  // ---------- 7D ----------
  { lessonId: '7D', grammarId: 'n5-7D-g07', vi: 'Tôi đi đến thư viện để mượn sách.', answer: ['図書館', 'へ', '本', 'を', '借り', 'に', '行きます'], distractors: ['で', 'を'], hint: 'Mục đích di chuyển:「Địa điểm へ Vます に 行きます」.' },
  { lessonId: '7D', grammarId: 'n5-7D-g08', vi: 'Tôi muốn ăn món ăn Nhật Bản.', answer: ['私', 'は', '日本料理', 'が', '食べたい', 'です'], distractors: ['欲しい', '食べます'], hint: 'Muốn làm hành động:「Vます + たいです」.' },

  // ---------- 8A ----------
  { lessonId: '8A', grammarId: 'n5-8A-g01', vi: 'Anh Nam có thể nói tiếng Nhật.', answer: ['ナムさん', 'は', '日本語', 'が', '話せます'], distractors: ['話します', 'を'], hint: 'Thể khả năng đi với trợ từ「が」.' },
  { lessonId: '8A', grammarId: 'n5-8A-g02', vi: 'Hằng ngày tôi đi làm bằng tàu điện.', answer: ['毎日', '電車', 'で', '会社', 'へ', '行きます'], distractors: ['に', 'を'], hint: 'Phương tiện đi lại dùng trợ từ「で」.' },

  // ---------- 8B ----------
  { lessonId: '8B', grammarId: 'n5-8B-g05', vi: 'Chị Mai rất giỏi nấu ăn.', answer: ['マイさん', 'は', '料理', 'が', '上手', 'です'], distractors: ['を', '下手'], hint: '「N1 は N2 が 上手 / 好き です」.' },
  { lessonId: '8B', grammarId: 'n5-8B-g06', vi: 'Vì hôm nay bận nên tôi không đi.', answer: ['今日', 'は', '忙しい', 'から', '行きません'], distractors: ['けど', 'まで'], hint: '「Nguyên nhân + から + Kết quả」.' },

  // ---------- 8C ----------
  { lessonId: '8C', grammarId: 'n5-8C-g07', vi: 'Chị ấy có mái tóc dài.', answer: ['彼女', 'は', '髪', 'が', '長い', 'です'], distractors: ['を', '短い'], hint: 'Miêu tả đặc điểm bộ phận:「N1 は N2 が A です」.' },
  { lessonId: '8C', grammarId: 'n5-8C-g12', vi: 'Trời đang đổ mưa rồi.', answer: ['雨', 'が', '降ります'], distractors: ['は', 'を'], hint: 'Hiện tượng tự nhiên mới quan sát dùng trợ từ「が」.' },

  // ---------- 9A ----------
  { lessonId: '9A', grammarId: 'n5-9A-g01', vi: 'Ngày mai tớ sẽ đi mua sắm. (thể từ điển)', answer: ['明日', '買い物', 'に', '行く'], distractors: ['行きます', '行った'], hint: 'Thể từ điển (Vる) của「行きます」là「行く」.' },
  { lessonId: '9A', grammarId: 'n5-9A-g02', vi: 'Cậu có uống cà phê không? (thể thường)', answer: ['コーヒー', '飲む', '？'], distractors: ['飲みます', '飲んだ'], hint: 'Câu hỏi thân mật dùng thể từ điển + lên giọng.' },

  // ---------- 9B ----------
  { lessonId: '9B', grammarId: 'n5-9B-g05', vi: 'Tớ không uống rượu. (thể ない)', answer: ['私', 'は', 'お酒', 'を', '飲まない'], distractors: ['飲みます', '飲む'], hint: 'Thể ない của「飲みます」là「飲まない」.' },
  { lessonId: '9B', grammarId: 'n5-9B-g06', vi: 'Cùng nhau ăn trưa không? (thể thường)', answer: ['一緒に', '昼ご飯', '食べない', '？'], distractors: ['食べる', '食べた'], hint: 'Rủ rê thân mật:「Vない？」(bằng với Vませんか).' },

  // ---------- 9C ----------
  { lessonId: '9C', grammarId: 'n5-9C-g08', vi: 'Hôm qua tớ đã xem bộ phim đó rồi. (thể た)', answer: ['昨日', 'その', '映画', 'を', '見た'], distractors: ['見る', '見ない'], hint: 'Thể た (quá khứ thể thường) của「見ます」là「見た」.' },
  { lessonId: '9C', grammarId: 'n5-9C-g08', vi: 'Sáng nay tớ đã không ăn sáng. (thể なかった)', answer: ['今朝', '朝ご飯', 'を', '食べなかった'], distractors: ['食べない', '食べた'], hint: 'Quá khứ phủ định thể thường: bỏ い của ない + かった.' },

  // ---------- 10A ----------
  { lessonId: '10A', grammarId: 'n5-10A-g01', vi: 'Cuối tuần cùng đi biển thôi nào! (thể ý chí)', answer: ['週末', '一緒に', '海', 'へ', '行こう'], distractors: ['行く', '行った'], hint: 'Thể ý chí (Vよう) của「行きます」là「行こう」.' },
  { lessonId: '10A', grammarId: 'n5-10A-g02', vi: 'Trước khi ngủ, tôi đọc sách.', answer: ['寝る', '前に', '本', 'を', '読みます'], distractors: ['寝た', '後で'], hint: '「Vる + 前に」= trước khi làm V.' },

  // ---------- 10B ----------
  { lessonId: '10B', grammarId: 'n5-10B-g04', vi: 'Nếu trời mưa thì tôi sẽ ở nhà.', answer: ['雨', 'が', '降ったら', '家', 'に', 'います'], distractors: ['降る', 'あります'], hint: '「Vた + ら」= nếu / khi...' },
  { lessonId: '10B', grammarId: 'n5-10B-g05', vi: 'Tôi đã từng leo núi Phú Sĩ.', answer: ['富士山', 'に', '登った', 'ことが', 'あります'], distractors: ['登る', 'います'], hint: 'Kinh nghiệm:「Vた + ことがあります」.' },

  // ---------- 11A ----------
  { lessonId: '11A', grammarId: 'n5-11A-g01', vi: 'Nếu rẻ thì tôi sẽ mua chiếc cặp này.', answer: ['安ければ', 'この', 'かばん', 'を', '買います'], distractors: ['安い', '高ければ'], hint: 'Thể điều kiện ば của tính từ い: bỏ い + ければ.' },
  { lessonId: '11A', grammarId: 'n5-11A-g02', vi: 'Làm thế nào để giỏi tiếng Nhật ạ?', answer: ['どう', 'すれば', '日本語', 'が', '上手', 'に', 'なります', 'か'], distractors: ['したら', 'を'], hint: '「Từ nghi vấn + Vば〜か」= làm thế nào thì...' },

  // ---------- 11B ----------
  { lessonId: '11B', grammarId: 'n5-11B-g03', vi: 'Nếu không đi ngay thì sẽ trễ giờ đấy.', answer: ['すぐ', '行かなければ', '遅れます', 'よ'], distractors: ['行けば', '行った'], hint: 'Phủ định điều kiện:「Vなければ」= nếu không làm V.' },
  { lessonId: '11B', grammarId: 'n5-11B-g04', vi: 'Mỗi ngày tôi phải uống thuốc.', answer: ['毎日', '薬', 'を', '飲まなければ', 'なりません'], distractors: ['飲まない', '飲んでも'], hint: 'Bắt buộc:「Vなければ なりません」.' },

  // ---------- 12A ----------
  { lessonId: '12A', grammarId: 'n5-12A-g01', vi: 'Tôi dậy sớm, ăn sáng rồi đi học.', answer: ['早く', '起きて', '朝ご飯', 'を', '食べて', '学校', 'へ', '行きます'], distractors: ['起きた', '食べた'], hint: 'Nối các hành động liên tiếp bằng Thể て.' },
  { lessonId: '12A', grammarId: 'n5-12A-g02', vi: 'Sau khi tan làm, tôi đi siêu thị.', answer: ['仕事', 'が', '終わってから', 'スーパー', 'へ', '行きます'], distractors: ['終わる', '前に'], hint: '「Vてから」= sau khi làm xong V1 thì làm V2.' },

  // ---------- 12B ----------
  { lessonId: '12B', grammarId: 'n5-12B-g03', vi: 'Anh Tanaka đang gọi điện thoại.', answer: ['田中さん', 'は', '今', '電話', 'を', 'かけて', 'います'], distractors: ['かけます', 'あります'], hint: 'Hành động đang diễn ra:「Vて います」.' },
  { lessonId: '12B', grammarId: 'n5-12B-g04', vi: 'Ngoài trời đang có tuyết rơi.', answer: ['外', 'は', '雪', 'が', '降って', 'います'], distractors: ['降ります', 'あります'], hint: '「N が Vて います」diễn tả hiện tượng đang diễn ra.' },

  // ---------- 12C ----------
  { lessonId: '12C', grammarId: 'n5-12C-g06', vi: 'Cửa sổ đang mở sẵn kia kìa.', answer: ['窓', 'が', '開いて', 'います'], distractors: ['開けて', 'あります'], hint: 'Trạng thái kết quả: Tự động từ + ています.' },
  { lessonId: '12C', grammarId: 'n5-12C-g07', vi: 'Tôi đang sống ở Tokyo.', answer: ['私', 'は', '東京', 'に', '住んで', 'います'], distractors: ['住みます', 'で'], hint: 'Trạng thái duy trì lâu dài (sống, kết hôn, biết) dùng「Vています」.' },

  // ---------- 13A ----------
  { lessonId: '13A', grammarId: 'n5-13A-g01', vi: 'Trà hay cà phê cái nào cũng được.', answer: ['お茶', 'でも', 'いい', 'です'], distractors: ['は', 'が'], hint: '「N でも いいです」= N cũng được.' },
  { lessonId: '13A', grammarId: 'n5-13A-g02', vi: 'Tôi chụp ảnh ở đây có được không?', answer: ['ここ', 'で', '写真', 'を', '撮っても', 'いい', 'です', 'か'], distractors: ['撮って', 'はいけません'], hint: 'Xin phép:「Vても いいですか」.' },

  // ---------- 13B ----------
  { lessonId: '13B', grammarId: 'n5-13B-g05', vi: 'Xin hãy viết tên vào đây.', answer: ['ここ', 'に', '名前', 'を', '書いて', 'ください'], distractors: ['書かないで', '書きます'], hint: 'Yêu cầu lịch sự:「Vて ください」.' },
  { lessonId: '13B', grammarId: 'n5-13B-g05', vi: 'Xin đừng quên mang theo hộ chiếu nhé.', answer: ['パスポート', 'を', '忘れないで', 'ください'], distractors: ['忘れて', '忘れます'], hint: 'Yêu cầu đừng làm:「Vないで ください」.' },

  // ---------- 13C ----------
  { lessonId: '13C', grammarId: 'n5-13C-g08', vi: 'Anh Yamada đã tặng hoa cho tôi.', answer: ['山田さん', 'は', '私', 'に', '花', 'を', 'くれました'], distractors: ['あげました', 'もらいました'], hint: 'Người khác tặng cho mình dùng「くれます」.' },
  { lessonId: '13C', grammarId: 'n5-13C-g09', vi: 'Bạn tôi đã sửa xe đạp giúp tôi.', answer: ['友達', 'が', '自転車', 'を', '直して', 'くれました'], distractors: ['あげました', '直しました'], hint: 'Người khác làm giúp mình:「Vて くれます」.' },

  // ---------- 14A ----------
  { lessonId: '14A', grammarId: 'n5-14A-g01', vi: 'Để tôi xách hành lý giúp bạn nhé?', answer: ['荷物', 'を', '持ちましょう', 'か'], distractors: ['持ちます', '持って'], hint: 'Đề nghị giúp đỡ:「Vましょうか」.' },
  { lessonId: '14A', grammarId: 'n5-14A-g02', vi: 'Tôi chỉ có 500 yên thôi.', answer: ['私', 'は', '500円', 'しか', 'ありません'], distractors: ['だけ', 'あります'], hint: '「しか + phủ định」= chỉ có... (ít ỏi).' },

  // ---------- 14B ----------
  { lessonId: '14B', grammarId: 'n5-14B-g04', vi: 'Món ăn Nhật thì ngon nhưng hơi đắt.', answer: ['日本料理', 'は', 'おいしい', 'けど', 'ちょっと', '高い', 'です'], distractors: ['から', 'ので'], hint: 'Nối 2 vế tương phản bằng「が / けど」.' },
  { lessonId: '14B', grammarId: 'n5-14B-g05', vi: 'Cà phê thì tôi uống, nhưng rượu thì tôi không uống.', answer: ['コーヒー', 'は', '飲みます', 'が', 'お酒', 'は', '飲みません'], distractors: ['も', 'から'], hint: 'Dùng「は」để đối chiếu 2 đối tượng.' },

  // ---------- 14C ----------
  { lessonId: '14C', grammarId: 'n5-14C-g07', vi: 'Nếu là món Việt thì phở là ngon nhất đấy.', answer: ['ベトナム料理', 'なら', 'フォー', 'が', '一番', 'おいしい', 'です'], distractors: ['たら', 'ば'], hint: '「N なら」= nếu nói về N thì...' },
  { lessonId: '14C', grammarId: 'n5-14C-g08', vi: 'Nếu rảnh thì cùng đi uống cà phê nhé.', answer: ['暇', 'なら', '一緒に', 'コーヒー', 'を', '飲みましょう'], distractors: ['だから', 'のに'], hint: '「Aな (bỏ な) + なら」= nếu A thì...' },
];

export const sentences: SentenceChallenge[] = drafts.map((d, i) => ({
  ...d,
  id: `${level}-${d.lessonId}-s${String(i + 1).padStart(3, '0')}`,
  level,
}));
