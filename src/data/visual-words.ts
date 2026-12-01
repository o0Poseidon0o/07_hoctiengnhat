export type MotionClipKind =
  | 'big'
  | 'small'
  | 'tall'
  | 'short'
  | 'long'
  | 'brief'
  | 'wide'
  | 'narrow'
  | 'fast'
  | 'slow'
  | 'heavy'
  | 'light'
  | 'hot'
  | 'cold'
  | 'bright'
  | 'dark'
  | 'lively'
  | 'quiet'
  | 'new'
  | 'old'
  | 'expensive'
  | 'cheap'
  | 'happy'
  | 'sad'
  | 'easy'
  | 'hard'
  | 'adv-sugu'
  | 'adv-yukkuri'
  | 'adv-dandan'
  | 'adv-kyuuni'
  | 'adv-zutto'
  | 'adv-mou'
  | 'adv-mada'
  | 'adv-yatto';

export interface TimeNode {
  word: string;
  reading: string;
  hanViet: string;
  meaning: string;
  tense: 'past' | 'present' | 'future';
  special?: boolean;
  note?: string;
  exampleJa: string;
  exampleVi: string;
}

export interface TimeAxisGroup {
  id: string;
  title: string;
  formula: string;
  tip: string;
  nodes: TimeNode[];
}

export interface ExtraTimeWord {
  word: string;
  reading: string;
  hanViet: string;
  meaning: string;
  group: 'buoi' | 'moi' | 'moc';
  exampleJa: string;
  exampleVi: string;
}

export interface AdjectiveSide {
  word: string;
  reading: string;
  hanViet: string;
  adjType: 'Aい' | 'Aな';
  meaning: string;
  clip: MotionClipKind;
  exampleJa: string;
  exampleVi: string;
  level: 'n5' | 'n4';
}

export interface AdjectivePair {
  id: string;
  category: string;
  left: AdjectiveSide;
  right: AdjectiveSide;
}

export interface FrequencyLevel {
  word: string;
  reading: string;
  meaning: string;
  percent: number;
  daysActive: number; // out of 7
  requiresNegative?: boolean;
  exampleJa: string;
  exampleVi: string;
}

export interface DegreeLevel {
  word: string;
  reading: string;
  meaning: string;
  percent: number;
  requiresNegative?: boolean;
  exampleJa: string;
  exampleVi: string;
}

export interface MotionAdverb {
  id: string;
  word: string;
  reading: string;
  hanViet?: string;
  meaning: string;
  level: 'n5' | 'n4';
  clip: MotionClipKind;
  tip: string;
  exampleJa: string;
  exampleVi: string;
}

export interface VisualQuizItem {
  id: string;
  prompt: string;
  clip?: MotionClipKind;
  timelineHighlight?: { label: string; slotIndex: number; totalSlots: number };
  freqDays?: number;
  options: { word: string; reading: string; meaning: string }[];
  answerIndex: number;
  explanation: string;
}

// ==================== 1. TRẠNG TỪ THỜI GIAN (TIMELINE) ====================
export const TIME_AXES: TimeAxisGroup[] = [
  {
    id: 'axis-day',
    title: 'Trục NGÀY (日)',
    formula: '一昨日 (おととい) ← 昨日 (きのう) ← 【今日 (きょう)】 → 明日 (あした) → 明後日 (あさって)',
    tip: 'Cả 5 mốc ngày đều có cách đọc ĐẶC BIỆT (thuần Nhật), KHÔNG dùng trợ từ「に」phía sau!',
    nodes: [
      { word: '一昨日', reading: 'おととい', hanViet: 'NHẤT TẠC NHẬT', meaning: 'Hôm kia', tense: 'past', special: true, exampleJa: '一昨日は雨でした。', exampleVi: 'Hôm kia trời đã mưa.' },
      { word: '昨日', reading: 'きのう', hanViet: 'TẠC NHẬT', meaning: 'Hôm qua', tense: 'past', special: true, exampleJa: '昨日映画を見ました。', exampleVi: 'Hôm qua tôi đã xem phim.' },
      { word: '今日', reading: 'きょう', hanViet: 'KIM NHẬT', meaning: 'Hôm nay', tense: 'present', special: true, exampleJa: '今日はとても暑いです。', exampleVi: 'Hôm nay trời rất nóng.' },
      { word: '明日', reading: 'あした', hanViet: 'MINH NHẬT', meaning: 'Ngày mai', tense: 'future', special: true, exampleJa: '明日学校へ行きます。', exampleVi: 'Ngày mai tôi sẽ đi học.' },
      { word: '明後日', reading: 'あさって', hanViet: 'MINH HẬU NHẬT', meaning: 'Ngày kia', tense: 'future', special: true, exampleJa: '明後日テストがあります。', exampleVi: 'Ngày kia có bài kiểm tra.' },
    ],
  },
  {
    id: 'axis-week',
    title: 'Trục TUẦN (週 - しゅう)',
    formula: '先々週 (せんせん) ← 先週 (せん) ← 【今週 (こん)】 → 来週 (らい) → 再来週 (さらい)',
    tip: 'Thuộc công thức vàng: 先 (せん) = Trước · 今 (こん) = Này · 来 (らい) = Sau · 再来 (さらい) = Sau nữa!',
    nodes: [
      { word: '先々週', reading: 'せんせんしゅう', hanViet: 'TIÊN TIÊN CHU', meaning: 'Tuần trước nữa', tense: 'past', exampleJa: '先々週大阪へ行きました。', exampleVi: 'Tuần trước nữa tôi đã đi Osaka.' },
      { word: '先週', reading: 'せんしゅう', hanViet: 'TIÊN CHU', meaning: 'Tuần trước', tense: 'past', exampleJa: '先週は忙しかったです。', exampleVi: 'Tuần trước tôi đã rất bận.' },
      { word: '今週', reading: 'こんしゅう', hanViet: 'KIM CHU', meaning: 'Tuần này', tense: 'present', exampleJa: '今週の日曜日は休みです。', exampleVi: 'Chủ nhật tuần này được nghỉ.' },
      { word: '来週', reading: 'らいしゅう', hanViet: 'LAI CHU', meaning: 'Tuần sau', tense: 'future', exampleJa: '来週からN4を勉強します。', exampleVi: 'Từ tuần sau tôi sẽ học N4.' },
      { word: '再来週', reading: 'さらいしゅう', hanViet: 'TÁI LAI CHU', meaning: 'Tuần sau nữa', tense: 'future', exampleJa: '再来週友達に会います。', exampleVi: 'Tuần sau nữa tôi sẽ gặp bạn.' },
    ],
  },
  {
    id: 'axis-month',
    title: 'Trục THÁNG (月 - げつ)',
    formula: '先々月 (せんせん) ← 先月 (せん) ← 【今月 (こん)】 → 来月 (らい) → 再来月 (さらい)',
    tip: 'Ghép y hệt Trục Tuần! Chỉ cần thay「週 (しゅう)」bằng「月 (げつ)」— chú ý đọc là げつ (không đọc がつ)!',
    nodes: [
      { word: '先々月', reading: 'せんせんげつ', hanViet: 'TIÊN TIÊN NGUYỆT', meaning: 'Tháng trước nữa', tense: 'past', exampleJa: '先々月引っ越しました。', exampleVi: 'Tháng trước nữa tôi đã chuyển nhà.' },
      { word: '先月', reading: 'せんげつ', hanViet: 'TIÊN NGUYỆT', meaning: 'Tháng trước', tense: 'past', exampleJa: '先月日本へ来ました。', exampleVi: 'Tháng trước tôi đã đến Nhật.' },
      { word: '今月', reading: 'こんげつ', hanViet: 'KIM NGUYỆT', meaning: 'Tháng này', tense: 'present', exampleJa: '今月は試験があります。', exampleVi: 'Tháng này có kỳ thi.' },
      { word: '来月', reading: 'らいげつ', hanViet: 'LAI NGUYỆT', meaning: 'Tháng sau', tense: 'future', exampleJa: '来月国へ帰ります。', exampleVi: 'Tháng sau tôi sẽ về nước.' },
      { word: '再来月', reading: 'さらいげつ', hanViet: 'TÁI LAI NGUYỆT', meaning: 'Tháng sau nữa', tense: 'future', exampleJa: '再来月旅行に行きます。', exampleVi: 'Tháng sau nữa tôi sẽ đi du lịch.' },
    ],
  },
  {
    id: 'axis-year',
    title: 'Trục NĂM (年 - ねん / とし)',
    formula: '一昨年 (おととし) ← 去年 (きょねん) ← 【今年 (ことし)】 → 来年 (らいねん) → 再来年 (さらいねん)',
    tip: 'CỰC HAY NHẦM: Năm kia (おととし), Năm ngoái (きょねん), Năm nay (ことし) đọc ĐẶC BIỆT! Chỉ từ năm sau mới quay lại quy tắc 来年 (らいねん).',
    nodes: [
      { word: '一昨年', reading: 'おととし', hanViet: 'NHẤT TẠC NIÊN', meaning: 'Năm kia', tense: 'past', special: true, exampleJa: '一昨年大学に入りました。', exampleVi: 'Năm kia tôi đã vào đại học.' },
      { word: '去年', reading: 'きょねん', hanViet: 'KHỨ NIÊN', meaning: 'Năm ngoái', tense: 'past', special: true, exampleJa: '去年東京へ行きました。', exampleVi: 'Năm ngoái tôi đã đi Tokyo.' },
      { word: '今年', reading: 'ことし', hanViet: 'KIM NIÊN', meaning: 'Năm nay', tense: 'present', special: true, exampleJa: '今年20歳になります。', exampleVi: 'Năm nay tôi tròn 20 tuổi.' },
      { word: '来年', reading: 'らいねん', hanViet: 'LAI NIÊN', meaning: 'Năm sau', tense: 'future', exampleJa: '来年日本へ留学します。', exampleVi: 'Năm sau tôi sẽ du học Nhật.' },
      { word: '再来年', reading: 'さらいねん', hanViet: 'TÁI LAI NIÊN', meaning: 'Năm sau nữa', tense: 'future', exampleJa: '再来年卒業する予定です。', exampleVi: 'Năm sau nữa tôi dự kiến tốt nghiệp.' },
    ],
  },
];

export const EXTRA_TIME_WORDS: ExtraTimeWord[] = [
  // Buổi trong ngày
  { word: '今朝', reading: 'けさ', hanViet: 'KIM TRIỀU', meaning: 'Sáng nay', group: 'buoi', exampleJa: '今朝6時に起きました。', exampleVi: 'Sáng nay tôi dậy lúc 6 giờ.' },
  { word: '昼', reading: 'ひる', hanViet: 'TRÚ', meaning: 'Buổi trưa', group: 'buoi', exampleJa: '昼ご飯を食べます。', exampleVi: 'Tôi ăn cơm trưa.' },
  { word: '今晩', reading: 'こんばん', hanViet: 'KIM VÃN', meaning: 'Tối nay', group: 'buoi', exampleJa: '今晩映画を見ます。', exampleVi: 'Tối nay tôi xem phim.' },
  { word: '今夜', reading: 'こんや', hanViet: 'KIM DẠ', meaning: 'Đêm nay', group: 'buoi', exampleJa: '今夜は寒いですね。', exampleVi: 'Đêm nay trời lạnh nhỉ.' },
  // Chu kỳ 毎 (Mỗi)
  { word: '毎日', reading: 'まいにち', hanViet: 'MỖI NHẬT', meaning: 'Mỗi ngày / Hằng ngày', group: 'moi', exampleJa: '毎日日本語を勉強します。', exampleVi: 'Mỗi ngày tôi đều học tiếng Nhật.' },
  { word: '毎朝', reading: 'まいあさ', hanViet: 'MỖI TRIỀU', meaning: 'Mỗi sáng', group: 'moi', exampleJa: '毎朝コーヒーを飲みます。', exampleVi: 'Mỗi sáng tôi uống cà phê.' },
  { word: '毎晩', reading: 'まいばん', hanViet: 'MỖI VÃN', meaning: 'Mỗi tối', group: 'moi', exampleJa: '毎晩11時に寝ます。', exampleVi: 'Mỗi tối tôi ngủ lúc 11 giờ.' },
  { word: '毎週', reading: 'まいしゅう', hanViet: 'MỖI CHU', meaning: 'Mỗi tuần', group: 'moi', exampleJa: '毎週日曜日に運動します。', exampleVi: 'Mỗi Chủ nhật tôi tập thể dục.' },
  { word: '毎月', reading: 'まいつき', hanViet: 'MỖI NGUYỆT', meaning: 'Mỗi tháng', group: 'moi', exampleJa: '毎月貯金しています。', exampleVi: 'Mỗi tháng tôi đều tiết kiệm tiền.' },
  { word: '毎年', reading: 'まいとし', hanViet: 'MỖI NIÊN', meaning: 'Mỗi năm (hoặc まいねん)', group: 'moi', exampleJa: '毎年旅行に行きます。', exampleVi: 'Mỗi năm tôi đều đi du lịch.' },
  // Mốc tương đối
  { word: '今', reading: 'いま', hanViet: 'KIM', meaning: 'Bây giờ', group: 'moc', exampleJa: '今、勉強しています。', exampleVi: 'Bây giờ tôi đang học bài.' },
  { word: 'さっき', reading: 'さっき', hanViet: '—', meaning: 'Vừa nãy / Lúc nãy', group: 'moc', exampleJa: 'さっき田中さんに会いました。', exampleVi: 'Vừa nãy tôi gặp anh Tanaka.' },
  { word: 'この前', reading: 'このまえ', hanViet: 'TIỀN', meaning: 'Hôm trước / Dạo trước', group: 'moc', exampleJa: 'この前その店へ行きました。', exampleVi: 'Hôm trước tôi đã đến quán đó.' },
  { word: '最近', reading: 'さいきん', hanViet: 'TỐI CẬN', meaning: 'Gần đây', group: 'moc', exampleJa: '最近とても忙しいです。', exampleVi: 'Gần đây tôi rất bận.' },
  { word: '今度', reading: 'こんど', hanViet: 'KIM ĐỘ', meaning: 'Lần tới', group: 'moc', exampleJa: '今度一緒に食べましょう。', exampleVi: 'Lần tới cùng đi ăn nhé.' },
  { word: 'もうすぐ', reading: 'もうすぐ', hanViet: '—', meaning: 'Sắp sửa', group: 'moc', exampleJa: 'もうすぐ夏休みです。', exampleVi: 'Sắp đến kỳ nghỉ hè rồi.' },
];

// ==================== 2. CẶP TÍNH TỪ ĐỐI LẬP CÓ HOẠT ẢNH ====================
export const ADJECTIVE_PAIRS: AdjectivePair[] = [
  {
    id: 'pair-size',
    category: 'Kích thước',
    left: { word: '大きい', reading: 'おおきい', hanViet: 'ĐẠI', adjType: 'Aい', meaning: 'To, lớn', clip: 'big', exampleJa: '大きい犬がいます。', exampleVi: 'Có một con chó lớn.', level: 'n5' },
    right: { word: '小さい', reading: 'ちいさい', hanViet: 'TIỂU', adjType: 'Aい', meaning: 'Nhỏ, bé', clip: 'small', exampleJa: '小さい猫がかわいい。', exampleVi: 'Con mèo nhỏ thật dễ thương.', level: 'n5' },
  },
  {
    id: 'pair-height',
    category: 'Chiều cao & Giá cả',
    left: { word: '高い', reading: 'たかい', hanViet: 'CAO', adjType: 'Aい', meaning: 'Cao / Đắt', clip: 'tall', exampleJa: 'あの山はとても高いです。', exampleVi: 'Ngọn núi kia rất cao.', level: 'n5' },
    right: { word: '低い', reading: 'ひくい', hanViet: 'ĐÊ', adjType: 'Aい', meaning: 'Thấp', clip: 'short', exampleJa: 'この椅子は低いです。', exampleVi: 'Cái ghế này thấp.', level: 'n5' },
  },
  {
    id: 'pair-length',
    category: 'Độ dài',
    left: { word: '長い', reading: 'ながい', hanViet: 'TRƯỜNG', adjType: 'Aい', meaning: 'Dài', clip: 'long', exampleJa: '彼女は髪が長いです。', exampleVi: 'Chị ấy có mái tóc dài.', level: 'n5' },
    right: { word: '短い', reading: 'みじかい', hanViet: 'ĐOẢN', adjType: 'Aい', meaning: 'Ngắn', clip: 'brief', exampleJa: 'この鉛筆は短いです。', exampleVi: 'Cây bút chì này ngắn.', level: 'n5' },
  },
  {
    id: 'pair-width',
    category: 'Không gian',
    left: { word: '広い', reading: 'ひろい', hanViet: 'QUẢNG', adjType: 'Aい', meaning: 'Rộng rãi', clip: 'wide', exampleJa: '広い部屋に住みたいです。', exampleVi: 'Tôi muốn sống trong căn phòng rộng.', level: 'n5' },
    right: { word: '狭い', reading: 'せまい', hanViet: 'HIỆP', adjType: 'Aい', meaning: 'Chật hẹp', clip: 'narrow', exampleJa: 'この道は狭いですね。', exampleVi: 'Con đường này hẹp nhỉ.', level: 'n5' },
  },
  {
    id: 'pair-speed',
    category: 'Tốc độ',
    left: { word: '速い', reading: 'はやい', hanViet: 'TỐC', adjType: 'Aい', meaning: 'Nhanh', clip: 'fast', exampleJa: '新幹線はとても速いです。', exampleVi: 'Tàu Shinkansen rất nhanh.', level: 'n5' },
    right: { word: '遅い', reading: 'おそい', hanViet: 'TRÌ', adjType: 'Aい', meaning: 'Chậm, muộn', clip: 'slow', exampleJa: '歩くのが遅いです。', exampleVi: 'Tôi đi bộ chậm.', level: 'n5' },
  },
  {
    id: 'pair-weight',
    category: 'Trọng lượng',
    left: { word: '重い', reading: 'おもい', hanViet: 'TRỌNG', adjType: 'Aい', meaning: 'Nặng', clip: 'heavy', exampleJa: 'この荷物はとても重いです。', exampleVi: 'Hành lý này rất nặng.', level: 'n5' },
    right: { word: '軽い', reading: 'かるい', hanViet: 'KHINH', adjType: 'Aい', meaning: 'Nhẹ', clip: 'light', exampleJa: 'このパソコンは軽くて便利です。', exampleVi: 'Chiếc laptop này nhẹ và tiện.', level: 'n5' },
  },
  {
    id: 'pair-temp',
    category: 'Nhiệt độ & Thời tiết',
    left: { word: '暑い', reading: 'あつい', hanViet: 'THỬ', adjType: 'Aい', meaning: 'Nóng (thời tiết)', clip: 'hot', exampleJa: '今日は本当に暑いですね。', exampleVi: 'Hôm nay thật sự nóng quá nhỉ.', level: 'n5' },
    right: { word: '寒い', reading: 'さむい', hanViet: 'HÀN', adjType: 'Aい', meaning: 'Lạnh (thời tiết)', clip: 'cold', exampleJa: '冬はとても寒いです。', exampleVi: 'Mùa đông trời rất lạnh.', level: 'n5' },
  },
  {
    id: 'pair-light',
    category: 'Ánh sáng',
    left: { word: '明るい', reading: 'あかるい', hanViet: 'MINH', adjType: 'Aい', meaning: 'Sáng sủa / Tươi vui', clip: 'bright', exampleJa: '明るい部屋が好きです。', exampleVi: 'Tôi thích căn phòng sáng sủa.', level: 'n5' },
    right: { word: '暗い', reading: 'くらい', hanViet: 'ÁM', adjType: 'Aい', meaning: 'Tối tăm', clip: 'dark', exampleJa: '夜になると道が暗くなります。', exampleVi: 'Khi tối đến, con đường trở nên tối.', level: 'n4' },
  },
  {
    id: 'pair-sound',
    category: 'Không khí / Âm thanh',
    left: { word: '賑やか', reading: 'にぎやか', hanViet: 'CHẨN', adjType: 'Aな', meaning: 'Náo nhiệt, đông vui', clip: 'lively', exampleJa: '東京は賑やかな町です。', exampleVi: 'Tokyo là thành phố náo nhiệt.', level: 'n5' },
    right: { word: '静か', reading: 'しずか', hanViet: 'TĨNH', adjType: 'Aな', meaning: 'Yên tĩnh', clip: 'quiet', exampleJa: '図書館は静かです。', exampleVi: 'Thư viện rất yên tĩnh.', level: 'n5' },
  },
  {
    id: 'pair-age',
    category: 'Độ mới – cũ',
    left: { word: '新しい', reading: 'あたらしい', hanViet: 'TÂN', adjType: 'Aい', meaning: 'Mới', clip: 'new', exampleJa: '新しいスマホを買いました。', exampleVi: 'Tôi đã mua điện thoại mới.', level: 'n5' },
    right: { word: '古い', reading: 'ふるい', hanViet: 'CỔ', adjType: 'Aい', meaning: 'Cũ kỹ', clip: 'old', exampleJa: 'その辞書は少し古いですね。', exampleVi: 'Quyển từ điển đó hơi cũ nhỉ.', level: 'n5' },
  },
  {
    id: 'pair-price',
    category: 'Giá tiền',
    left: { word: '高い', reading: 'たかい', hanViet: 'CAO', adjType: 'Aい', meaning: 'Đắt tiền', clip: 'expensive', exampleJa: 'この店の服は高すぎるよ。', exampleVi: 'Quần áo ở quán này đắt quá.', level: 'n4' },
    right: { word: '安い', reading: 'やすい', hanViet: 'AN', adjType: 'Aい', meaning: 'Rẻ tiền', clip: 'cheap', exampleJa: 'この店は安くておいしいです。', exampleVi: 'Quán này vừa rẻ vừa ngon.', level: 'n5' },
  },
  {
    id: 'pair-difficulty',
    category: 'Độ dễ – khó',
    left: { word: '簡単', reading: 'かんたん', hanViet: 'GIẢN ĐƠN', adjType: 'Aな', meaning: 'Đơn giản, dễ', clip: 'easy', exampleJa: 'この問題は簡単です。', exampleVi: 'Câu hỏi này đơn giản.', level: 'n5' },
    right: { word: '難しい', reading: 'むずかしい', hanViet: 'NAN', adjType: 'Aい', meaning: 'Khó khăn', clip: 'hard', exampleJa: '漢字はちょっと難しいです。', exampleVi: 'Chữ Hán hơi khó một chút.', level: 'n5' },
  },
];

// ==================== 3. THANG ĐO TRẠNG TỪ TẦN SUẤT & MỨC ĐỘ ====================
export const FREQUENCY_SCALE: FrequencyLevel[] = [
  { word: 'いつも', reading: 'いつも', meaning: 'Luôn luôn (100%)', percent: 100, daysActive: 7, exampleJa: 'いつも6時に起きます。', exampleVi: 'Tôi luôn luôn dậy lúc 6 giờ.' },
  { word: 'よく', reading: 'よく', meaning: 'Thường xuyên (~75%)', percent: 75, daysActive: 5, exampleJa: 'よく図書館で勉強します。', exampleVi: 'Tôi thường xuyên học ở thư viện.' },
  { word: 'ときどき', reading: 'ときどき', meaning: 'Thỉnh thoảng (~40%)', percent: 40, daysActive: 3, exampleJa: 'ときどき映画を見ます。', exampleVi: 'Thỉnh thoảng tôi đi xem phim.' },
  { word: 'たまに', reading: 'たまに', meaning: 'Đôi khi, hiếm hoi (~15%)', percent: 15, daysActive: 1, exampleJa: 'たまに外で食べます。', exampleVi: 'Đôi khi tôi ăn ở ngoài.' },
  { word: 'あまり ～ ない', reading: 'あまり ～ ない', meaning: 'Không ... lắm (bắt buộc đi với PHỦ ĐỊNH)', percent: 10, daysActive: 1, requiresNegative: true, exampleJa: 'お酒はあまり飲みません。', exampleVi: 'Tôi không uống rượu nhiều lắm.' },
  { word: '全然 ～ ない', reading: 'ぜんぜん ～ ない', meaning: 'Hoàn toàn không (0% — đi với PHỦ ĐỊNH)', percent: 0, daysActive: 0, requiresNegative: true, exampleJa: '全然わかりません。', exampleVi: 'Tôi hoàn toàn không hiểu.' },
];

export const DEGREE_SCALE: DegreeLevel[] = [
  { word: 'とても / すごく', reading: 'とても / すごく', meaning: 'Rất, cực kỳ (100%)', percent: 100, exampleJa: '日本料理はとてもおいしいです。', exampleVi: 'Món ăn Nhật rất ngon.' },
  { word: 'だいぶ', reading: 'だいぶ', meaning: 'Khá là, nhiều phần (N4 — 75%)', percent: 75, exampleJa: '日本語がだいぶ上手になりました。', exampleVi: 'Tiếng Nhật đã giỏi lên khá nhiều rồi.' },
  { word: 'まあまあ', reading: 'まあまあ', meaning: 'Tạm tạm, bình thường (50%)', percent: 50, exampleJa: 'テストはまあまあでした。', exampleVi: 'Bài kiểm tra làm cũng tạm ổn.' },
  { word: '少し / ちょっと', reading: 'すこし / ちょっと', meaning: 'Một chút, hơi (25%)', percent: 25, exampleJa: '少し休みたいです。', exampleVi: 'Tôi muốn nghỉ một chút.' },
  { word: 'あまり ～ ない', reading: 'あまり ～ ない', meaning: 'Không ... lắm (10% — PHỦ ĐỊNH)', percent: 10, requiresNegative: true, exampleJa: 'この部屋はあまり広くないです。', exampleVi: 'Căn phòng này không rộng lắm.' },
  { word: '全然 ～ ない', reading: 'ぜんぜん ～ ない', meaning: 'Hoàn toàn không (0% — PHỦ ĐỊNH)', percent: 0, requiresNegative: true, exampleJa: '全然難しくないです。', exampleVi: 'Hoàn toàn không khó chút nào.' },
];

export const MOTION_ADVERBS: MotionAdverb[] = [
  { id: 'adv-1', word: 'すぐ', reading: 'すぐ', meaning: 'Ngay lập tức', level: 'n5', clip: 'adv-sugu', tip: 'Chớp mắt là tới đích ngay không chần chừ.', exampleJa: 'すぐ行きます！', exampleVi: 'Tôi đến ngay lập tức đây!' },
  { id: 'adv-2', word: 'ゆっくり', reading: 'ゆっくり', meaning: 'Chậm rãi, thong thả', level: 'n5', clip: 'adv-yukkuri', tip: 'Di chuyển êm ái, từ tốn hoặc nghỉ ngơi thoải mái.', exampleJa: 'もっとゆっくり話してください。', exampleVi: 'Xin hãy nói chậm rãi hơn một chút.' },
  { id: 'adv-3', word: 'だんだん', reading: 'だんだん', meaning: 'Dần dần (từng bước)', level: 'n4', clip: 'adv-dandan', tip: 'Hay đi với「～くなる / ～てくる」chỉ sự thay đổi tăng dần.', exampleJa: 'だんだん暖かくなってきました。', exampleVi: 'Trời dần dần ấm lên rồi.' },
  { id: 'adv-4', word: '急に', reading: 'きゅうに', hanViet: 'CẤP', meaning: 'Đột ngột, bất thình lình', level: 'n4', clip: 'adv-kyuuni', tip: 'Thay đổi vọt lên bất ngờ không báo trước.', exampleJa: '急に雨が降り出しました。', exampleVi: 'Đột nhiên trời đổ mưa.' },
  { id: 'adv-5', word: 'ずっと', reading: 'ずっと', meaning: 'Suốt / Liên tục / Hơn hẳn', level: 'n4', clip: 'adv-zutto', tip: 'Đường thẳng kéo dài không ngắt quãng suốt thời gian dài.', exampleJa: '朝からずっと勉強しています。', exampleVi: 'Tôi học bài suốt từ sáng tới giờ.' },
  { id: 'adv-6', word: 'もう', reading: 'もう', meaning: 'Đã ... rồi', level: 'n5', clip: 'adv-mou', tip: 'Đã vượt qua vạch hoàn thành (thường đi với Vました / Vた).', exampleJa: '宿題はもう終わりました。', exampleVi: 'Bài tập đã làm xong rồi.' },
  { id: 'adv-7', word: 'まだ', reading: 'まだ', meaning: 'Vẫn còn / Vẫn chưa', level: 'n5', clip: 'adv-mada', tip: 'Còn đứng trước vạch đích (まだ + Vていません = vẫn chưa).', exampleJa: '昼ご飯はまだ食べていません。', exampleVi: 'Tôi vẫn chưa ăn cơm trưa.' },
  { id: 'adv-8', word: 'やっと', reading: 'やっと', meaning: 'Cuối cùng cũng (sau nỗ lực)', level: 'n4', clip: 'adv-yatto', tip: 'Trải qua khó khăn, leo dốc mãi mới chạm tới kết quả mong đợi.', exampleJa: 'やっと合格しました！', exampleVi: 'Cuối cùng tôi cũng đã thi đỗ rồi!' },
];

// ==================== 4. MINI-GAME ĐOÁN TỪ QUA HOẠT ẢNH ====================
export const VISUAL_QUIZZES: VisualQuizItem[] = [
  {
    id: 'vq1',
    prompt: 'Nhìn hoạt ảnh chiếc lông vũ bay lơ lửng — đây là tính từ nào?',
    clip: 'light',
    options: [
      { word: '重い', reading: 'おもい', meaning: 'Nặng' },
      { word: '軽い', reading: 'かるい', meaning: 'Nhẹ' },
      { word: '高い', reading: 'たかい', meaning: 'Cao' },
      { word: '暗い', reading: 'くらい', meaning: 'Tối' },
    ],
    answerIndex: 1,
    explanation: '「軽い (かるい - KHINH)」mang nghĩa nhẹ nhàng (đối lập với 重い - nặng).',
  },
  {
    id: 'vq2',
    prompt: 'Trên trục NGÀY, mốc đứng ngay trước「今日 (Hôm nay)」là từ nào?',
    timelineHighlight: { label: 'Hôm kia ← [ ? ] ← Hôm nay → Ngày mai', slotIndex: 1, totalSlots: 4 },
    options: [
      { word: '一昨日', reading: 'おととい', meaning: 'Hôm kia' },
      { word: '昨日', reading: 'きのう', meaning: 'Hôm qua' },
      { word: '明日', reading: 'あした', meaning: 'Ngày mai' },
      { word: '去年', reading: 'きょねん', meaning: 'Năm ngoái' },
    ],
    answerIndex: 1,
    explanation: 'Hôm qua là「昨日 (きのう)」— nhớ dùng động từ thì Quá khứ (ました / でした) và KHÔNG thêm trợ từ に.',
  },
  {
    id: 'vq3',
    prompt: 'Trên trục NĂM, cách đọc ĐẶC BIỆT của「今年 (Năm nay)」và「去年 (Năm ngoái)」là gì?',
    timelineHighlight: { label: 'Năm kia ← [Năm ngoái] ← [Năm nay] → Năm sau', slotIndex: 2, totalSlots: 4 },
    options: [
      { word: 'きょねん・ことし', reading: 'きょねん・ことし', meaning: 'Năm ngoái · Năm nay' },
      { word: 'せんねん・こんねん', reading: 'せんねん・こんねん', meaning: 'Sai quy tắc' },
      { word: 'おととし・らいねん', reading: 'おととし・らいねん', meaning: 'Năm kia · Năm sau' },
      { word: 'きのう・きょう', reading: 'きのう・きょう', meaning: 'Hôm qua · Hôm nay' },
    ],
    answerIndex: 0,
    explanation: 'Trục Năm cực hay bị đọc nhầm! Nhớ thuộc: 一昨年 (おととし), 去年 (きょねん), 今年 (ことし).',
  },
  {
    id: 'vq4',
    prompt: 'Lịch tuần sáng đủ cả 7/7 ngày (100%) tương ứng với trạng từ tần suất nào?',
    freqDays: 7,
    options: [
      { word: 'ときどき', reading: 'ときどき', meaning: 'Thỉnh thoảng' },
      { word: 'たまに', reading: 'たまに', meaning: 'Đôi khi' },
      { word: 'いつも', reading: 'いつも', meaning: 'Luôn luôn' },
      { word: 'あまり', reading: 'あまり', meaning: 'Không ... lắm' },
    ],
    answerIndex: 2,
    explanation: '「いつも」= luôn luôn (7/7 ngày, 100%).',
  },
  {
    id: 'vq5',
    prompt: 'Hoạt ảnh cột tăng từng nấc đều đặn từ thấp lên cao diễn tả trạng từ nào (N4)?',
    clip: 'adv-dandan',
    options: [
      { word: '急に', reading: 'きゅうに', meaning: 'Đột ngột' },
      { word: 'だんだん', reading: 'だんだん', meaning: 'Dần dần' },
      { word: '全然', reading: 'ぜんぜん', meaning: 'Hoàn toàn không' },
      { word: 'まだ', reading: 'まだ', meaning: 'Vẫn chưa' },
    ],
    answerIndex: 1,
    explanation: '「だんだん」= dần dần từng bước (trái với 急に - tăng vọt đột ngột).',
  },
  {
    id: 'vq6',
    prompt: 'Nhìn hoạt ảnh mũi tên lao vút cực nhanh — đây là tính từ nào?',
    clip: 'fast',
    options: [
      { word: '遅い', reading: 'おそい', meaning: 'Chậm' },
      { word: '速い', reading: 'はやい', meaning: 'Nhanh' },
      { word: '狭い', reading: 'せまい', meaning: 'Hẹp' },
      { word: '古い', reading: 'ふるい', meaning: 'Cũ' },
    ],
    answerIndex: 1,
    explanation: '「速い (はやい - TỐC)」= nhanh về tốc độ (đối lập với 遅い - chậm).',
  },
  {
    id: 'vq7',
    prompt: 'Lịch tuần trống trơn 0/7 ngày (0%) tương ứng với trạng từ nào (luôn đi với Phủ định)?',
    freqDays: 0,
    options: [
      { word: 'よく', reading: 'よく', meaning: 'Thường xuyên' },
      { word: 'とても', reading: 'とても', meaning: 'Rất' },
      { word: '全然 ～ ない', reading: 'ぜんぜん ～ ない', meaning: 'Hoàn toàn không' },
      { word: 'もう', reading: 'もう', meaning: 'Đã rồi' },
    ],
    answerIndex: 2,
    explanation: '「全然 (ぜんぜん) ～ ない」= hoàn toàn không (0%), bắt buộc kết hợp động từ/tính từ phủ định.',
  },
  {
    id: 'vq8',
    prompt: 'Hoạt ảnh bóng đèn tỏa sáng rực rỡ — đối lập với「暗い (Tối)」là gì?',
    clip: 'bright',
    options: [
      { word: '明るい', reading: 'あかるい', meaning: 'Sáng sủa' },
      { word: '静か', reading: 'しずか', meaning: 'Yên tĩnh' },
      { word: '寒い', reading: 'さむい', meaning: 'Lạnh' },
      { word: '安い', reading: 'やすい', meaning: 'Rẻ' },
    ],
    answerIndex: 0,
    explanation: '「明るい (あかるい - MINH)」= sáng sủa (Mặt trời 日 + Mặt trăng 月).',
  },
];
