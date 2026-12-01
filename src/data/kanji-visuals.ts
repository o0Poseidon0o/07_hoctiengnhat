export type KanjiPictographKind =
  | 'sun'
  | 'moon'
  | 'fire'
  | 'water'
  | 'rain'
  | 'mountain'
  | 'river'
  | 'tree'
  | 'forest'
  | 'flower'
  | 'field'
  | 'earth'
  | 'person'
  | 'rest'
  | 'eye'
  | 'ear'
  | 'mouth'
  | 'hand'
  | 'foot'
  | 'heart'
  | 'gate'
  | 'car'
  | 'money'
  | 'food'
  | 'house'
  | 'book'
  | 'clock'
  | 'direction'
  | 'animal'
  | 'strength'
  | 'sky'
  | 'number';

export interface KanjiVisualInfo {
  kind: KanjiPictographKind;
  /** Warm background tint token */
  bg: string;
  /** Short, memorable Vietnamese visual mnemonic / decomposition */
  mnemonic: string;
}

const KANJI_VISUAL_MAP: Record<string, KanjiVisualInfo> = {
  // ---- Số đếm ----
  '一': { kind: 'number', bg: 'bg-amber-50', mnemonic: '1 nét gạch ngang biểu thị số Một.' },
  '二': { kind: 'number', bg: 'bg-amber-50', mnemonic: '2 nét gạch ngang xếp chồng là số Hai.' },
  '三': { kind: 'number', bg: 'bg-amber-50', mnemonic: '3 nét gạch ngang (Trời – Người – Đất) là số Ba.' },
  '四': { kind: 'number', bg: 'bg-amber-50', mnemonic: 'Khung vuông (囗) bọc đôi chân bên trong — số Bốn.' },
  '五': { kind: 'number', bg: 'bg-amber-50', mnemonic: 'Hình cuộn chỉ đan chéo giữa 2 đường ngang — số Năm.' },
  '六': { kind: 'number', bg: 'bg-amber-50', mnemonic: 'Mái nhà có 2 chân đứng phía dưới — số Sáu.' },
  '七': { kind: 'number', bg: 'bg-amber-50', mnemonic: 'Hình số 7 viết lộn ngược — số Bảy.' },
  '八': { kind: 'number', bg: 'bg-amber-50', mnemonic: 'Hai nét rẽ sang hai bên (như râu/mái nhà mở) — số Tám.' },
  '九': { kind: 'number', bg: 'bg-amber-50', mnemonic: 'Cánh tay gập khuỷu — số Chín.' },
  '十': { kind: 'number', bg: 'bg-amber-50', mnemonic: 'Hai bàn tay đan chữ thập (10 ngón) — số Mười.' },
  '百': { kind: 'number', bg: 'bg-amber-50', mnemonic: 'Một (一) đặt trên Trắng (白) → Một trăm.' },
  '千': { kind: 'number', bg: 'bg-amber-50', mnemonic: 'Chữ Thập (十) đội thêm nét phẩy trên đầu → Một nghìn.' },
  '万': { kind: 'number', bg: 'bg-amber-50', mnemonic: 'Đơn vị 10.000 (1 vạn) của tiếng Nhật.' },
  '円': { kind: 'money', bg: 'bg-yellow-50', mnemonic: 'Hình đồng xu tròn đựng trong ngăn kéo — đồng Yên.' },

  // ---- Thiên nhiên ----
  '日': { kind: 'sun', bg: 'bg-orange-50', mnemonic: 'Hình ông Mặt Trời tròn chiếu sáng → Ngày / Mặt trời.' },
  '月': { kind: 'moon', bg: 'bg-indigo-50', mnemonic: 'Hình vầng Trăng lưỡi liềm trên trời → Mặt trăng / Tháng.' },
  '明': { kind: 'sun', bg: 'bg-orange-50', mnemonic: 'Mặt trời (日) + Mặt trăng (月) cùng chiếu → Sáng sủa.' },
  '早': { kind: 'sun', bg: 'bg-orange-50', mnemonic: 'Mặt trời (日) vừa nhô lên ngọn cây (十) → Sớm.' },
  '朝': { kind: 'sun', bg: 'bg-orange-50', mnemonic: 'Mặt trời mọc bên trái, trăng (月) vừa lặn bên phải → Buổi sáng.' },
  '白': { kind: 'sky', bg: 'bg-slate-50', mnemonic: 'Tia nắng (丶) đầu tiên trên mặt trời (日) → Màu trắng.' },
  '火': { kind: 'fire', bg: 'bg-rose-50', mnemonic: 'Hình ngọn lửa bùng cháy kèm tàn lửa hai bên → Lửa.' },
  '畑': { kind: 'fire', bg: 'bg-amber-50', mnemonic: 'Đốt lửa (火) khai hoang mảnh ruộng (田) → Ruộng cạn / Vườn.' },
  '秋': { kind: 'fire', bg: 'bg-orange-50', mnemonic: 'Cây lúa (禾) ngả màu vàng rực như lửa (火) → Mùa thu.' },
  '水': { kind: 'water', bg: 'bg-sky-50', mnemonic: 'Dòng nước chảy ở giữa với tia nước bắn hai bên → Nước.' },
  '氷': { kind: 'water', bg: 'bg-cyan-50', mnemonic: 'Nước (水) thêm một hạt đóng băng (丶) → Nước đá / Băng.' },
  '泳': { kind: 'water', bg: 'bg-sky-50', mnemonic: 'Ba giọt nước (氵) + dài lâu (永) → Bơi lội dưới nước.' },
  '海': { kind: 'water', bg: 'bg-sky-50', mnemonic: 'Nước (氵) chứa nguồn sống mọi nơi (毎) → Biển cả.' },
  '雨': { kind: 'rain', bg: 'bg-sky-50', mnemonic: 'Bầu trời & đám mây phía trên, 4 hạt mưa rơi xuống → Mưa.' },
  '電': { kind: 'rain', bg: 'bg-yellow-50', mnemonic: 'Cơn mưa (雨) kèm tia chớp ngoằn ngoèo phía dưới → Điện.' },
  '雪': { kind: 'rain', bg: 'bg-cyan-50', mnemonic: 'Mưa (雨) rơi xuống tay có thể quét được (ヨ) → Tuyết.' },
  '雲': { kind: 'rain', bg: 'bg-sky-50', mnemonic: 'Hơi nước bốc lên cuộn tròn dưới bầu trời mưa (雨) → Đám mây.' },
  '山': { kind: 'mountain', bg: 'bg-emerald-50', mnemonic: 'Hình 3 ngọn núi nhấp nhô (đỉnh giữa cao nhất) → Núi.' },
  '川': { kind: 'river', bg: 'bg-sky-50', mnemonic: '3 dòng nước chảy song song uốn lượn → Con sông.' },
  '木': { kind: 'tree', bg: 'bg-emerald-50', mnemonic: 'Thân cây thẳng, cành xòe ngang, rễ cắm xuống đất → Cái cây.' },
  '林': { kind: 'forest', bg: 'bg-emerald-50', mnemonic: '2 cái cây (木木) đứng cạnh nhau → Rừng thưa.' },
  '森': { kind: 'forest', bg: 'bg-emerald-50', mnemonic: '3 cái cây (木木木) um tùm → Rừng rậm.' },
  '本': { kind: 'tree', bg: 'bg-emerald-50', mnemonic: 'Gạch ngang đánh dấu phần gốc rễ của cây (木) → Gốc / Sách.' },
  '休': { kind: 'rest', bg: 'bg-emerald-50', mnemonic: 'Người (亻) dựa lưng vào gốc cây (木) → Nghỉ ngơi.' },
  '体': { kind: 'person', bg: 'bg-emerald-50', mnemonic: 'Người (亻) và phần gốc cốt lõi (本) → Cơ thể.' },
  '土': { kind: 'earth', bg: 'bg-amber-50', mnemonic: 'Mặt đất phẳng có mầm cây (十) nhô lên → Đất.' },
  '石': { kind: 'earth', bg: 'bg-stone-100', mnemonic: 'Viên đá (口) nằm dưới vách núi (厂) → Hòn đá.' },
  '田': { kind: 'field', bg: 'bg-lime-50', mnemonic: 'Thửa ruộng chia làm 4 ô vuông nhìn từ trên xuống → Ruộng.' },
  '男': { kind: 'strength', bg: 'bg-lime-50', mnemonic: 'Người dùng sức mạnh (力) cày trên ruộng (田) → Đàn ông.' },
  '町': { kind: 'field', bg: 'bg-lime-50', mnemonic: 'Khu dân cư ven cánh đồng (田) và con đường (丁) → Thị trấn.' },
  '花': { kind: 'flower', bg: 'bg-pink-50', mnemonic: 'Cỏ cây (艹) biến hóa (化) thành bông đẹp → Hoa.' },
  '茶': { kind: 'flower', bg: 'bg-emerald-50', mnemonic: 'Người (人) hái lá cỏ (艹) từ cây (木) pha nước → Trà.' },
  '草': { kind: 'flower', bg: 'bg-lime-50', mnemonic: 'Cỏ cây (艹) mọc lên từ sáng sớm (早) → Ngọn cỏ.' },
  '空': { kind: 'sky', bg: 'bg-sky-50', mnemonic: 'Khoảng không gian rộng lớn trên cao → Bầu trời / Trống.' },
  '風': { kind: 'sky', bg: 'bg-cyan-50', mnemonic: 'Luồng gió cuốn tung cánh đồng → Gió.' },
  '星': { kind: 'sun', bg: 'bg-indigo-50', mnemonic: 'Ánh sáng (日) sinh ra (生) trên trời đêm → Ngôi sao.' },
  '春': { kind: 'flower', bg: 'bg-pink-50', mnemonic: 'Ba chồi non vươn lên dưới ánh mặt trời (日) → Mùa xuân.' },
  '夏': { kind: 'sun', bg: 'bg-orange-50', mnemonic: 'Nắng chói chang của mùa nóng → Mùa hè.' },
  '冬': { kind: 'rain', bg: 'bg-cyan-50', mnemonic: 'Hai hạt băng (冫) đọng cuối năm → Mùa đông.' },

  // ---- Con người & Cơ thể ----
  '人': { kind: 'person', bg: 'bg-rose-50', mnemonic: 'Hình dáng một người dang hai chân bước đi → Người.' },
  '大': { kind: 'person', bg: 'bg-rose-50', mnemonic: 'Người (人) dang rộng hai tay (一) hết cỡ → To lớn.' },
  '太': { kind: 'person', bg: 'bg-rose-50', mnemonic: 'Chữ Đại (大) thêm dấu chấm phình ra → Béo / To dày.' },
  '小': { kind: 'number', bg: 'bg-stone-100', mnemonic: 'Vật bị tách nhỏ ra hai bên → Nhỏ bé.' },
  '少': { kind: 'number', bg: 'bg-stone-100', mnemonic: 'Nhỏ (小) lại bị cắt bớt thêm một nét (丿) → Ít.' },
  '女': { kind: 'person', bg: 'bg-pink-50', mnemonic: 'Hình người phụ nữ ngồi dịu dàng → Phụ nữ.' },
  '子': { kind: 'person', bg: 'bg-amber-50', mnemonic: 'Hình em bé quấn tã giơ hai tay → Trẻ em / Con.' },
  '好': { kind: 'heart', bg: 'bg-pink-50', mnemonic: 'Người mẹ (女) ôm đứa con (子) → Yêu thích / Tốt.' },
  '安': { kind: 'house', bg: 'bg-emerald-50', mnemonic: 'Người phụ nữ (女) ở trong mái nhà (宀) → Yên tâm / Rẻ.' },
  '口': { kind: 'mouth', bg: 'bg-rose-50', mnemonic: 'Hình cái miệng mở rộng → Cái miệng / Lối ra vào.' },
  '目': { kind: 'eye', bg: 'bg-sky-50', mnemonic: 'Hình con mắt (xoay dọc) với 2 đường mí → Con mắt.' },
  '見': { kind: 'eye', bg: 'bg-sky-50', mnemonic: 'Con mắt (目) gắn thêm đôi chân (儿) chạy đi xem → Nhìn.' },
  '自': { kind: 'eye', bg: 'bg-sky-50', mnemonic: 'Hình cái mũi (người Nhật chỉ mũi khi nói "tôi") → Tự mình.' },
  '耳': { kind: 'ear', bg: 'bg-amber-50', mnemonic: 'Hình dáng vành tai nhìn nghiêng → Cái tai.' },
  '聞': { kind: 'gate', bg: 'bg-indigo-50', mnemonic: 'Đặt tai (耳) áp vào cánh cổng (門) → Nghe / Hỏi.' },
  '手': { kind: 'hand', bg: 'bg-amber-50', mnemonic: 'Hình bàn tay xòe các ngón → Bàn tay.' },
  '足': { kind: 'foot', bg: 'bg-teal-50', mnemonic: 'Đầu gối (口) và bàn chân bước đi → Chân / Đủ.' },
  '心': { kind: 'heart', bg: 'bg-rose-50', mnemonic: 'Hình quả tim đập với 3 chấm nhịp đập → Trái tim / Tấm lòng.' },
  '思': { kind: 'heart', bg: 'bg-rose-50', mnemonic: 'Bộ não (田) đặt trên trái tim (心) → Suy nghĩ.' },
  '友': { kind: 'hand', bg: 'bg-amber-50', mnemonic: 'Hai bàn tay nắm chặt hỗ trợ nhau → Bạn bè.' },
  '父': { kind: 'person', bg: 'bg-sky-50', mnemonic: 'Hình bàn tay cầm rìu/gậy bảo vệ gia đình → Bố.' },
  '母': { kind: 'person', bg: 'bg-pink-50', mnemonic: 'Người mẹ (女) nuôi con bằng dòng sữa (2 chấm) → Mẹ.' },
  '兄': { kind: 'person', bg: 'bg-sky-50', mnemonic: 'Người miệng (口) lớn, chân (儿) dài hơn em → Anh trai.' },
  '弟': { kind: 'person', bg: 'bg-sky-50', mnemonic: 'Đứa em nhỏ đi sau anh → Em trai.' },
  '姉': { kind: 'person', bg: 'bg-pink-50', mnemonic: 'Phụ nữ (女) đi chợ (市) giúp mẹ → Chị gái.' },
  '妹': { kind: 'person', bg: 'bg-pink-50', mnemonic: 'Phụ nữ (女) còn chưa (未) trưởng thành hết → Em gái.' },
  '長': { kind: 'person', bg: 'bg-violet-50', mnemonic: 'Mái tóc dài bay trong gió → Dài / Người đứng đầu.' },
  '髪': { kind: 'person', bg: 'bg-violet-50', mnemonic: 'Bộ tóc dài (髟) → Mái tóc.' },

  // ---- Vị trí & Phương hướng ----
  '上': { kind: 'direction', bg: 'bg-indigo-50', mnemonic: 'Nét chỉ hướng lên phía trên mặt phẳng → Trên / Lên.' },
  '下': { kind: 'direction', bg: 'bg-indigo-50', mnemonic: 'Nét chỉ hướng xuống phía dưới mặt phẳng → Dưới / Xuống.' },
  '中': { kind: 'direction', bg: 'bg-indigo-50', mnemonic: 'Đường thẳng xuyên chính giữa khung vuông → Ở giữa / Bên trong.' },
  '左': { kind: 'hand', bg: 'bg-indigo-50', mnemonic: 'Tay (ナ) cầm thước thợ (工) giữ đồ → Bên trái.' },
  '右': { kind: 'hand', bg: 'bg-indigo-50', mnemonic: 'Tay (ナ) đưa thức ăn lên miệng (口) → Bên phải.' },
  '外': { kind: 'moon', bg: 'bg-indigo-50', mnemonic: 'Buổi tối (夕) đi ra ngoài xem bói (ト) → Bên ngoài.' },
  '内': { kind: 'house', bg: 'bg-indigo-50', mnemonic: 'Người (人) bước vào bên trong khung (冂) → Bên trong.' },
  '入': { kind: 'direction', bg: 'bg-indigo-50', mnemonic: 'Mũi tên chui vào bên trong (khác 人 ở nét dài phải) → Đi vào.' },
  '出': { kind: 'mountain', bg: 'bg-emerald-50', mnemonic: 'Hai ngọn núi xếp chồng nhô ra ngoài → Đi ra.' },
  '前': { kind: 'clock', bg: 'bg-indigo-50', mnemonic: 'Con thuyền tiến về phía trước → Phía trước / Trước đây.' },
  '後': { kind: 'foot', bg: 'bg-indigo-50', mnemonic: 'Bước chân (彳) đi chậm lại phía sau → Phía sau / Sau này.' },
  '東': { kind: 'sun', bg: 'bg-orange-50', mnemonic: 'Mặt trời (日) mọc sau rặng cây (木) → Hướng Đông.' },
  '西': { kind: 'sun', bg: 'bg-orange-50', mnemonic: 'Chim về tổ khi mặt trời lặn → Hướng Tây.' },
  '南': { kind: 'direction', bg: 'bg-orange-50', mnemonic: 'Hướng ấm áp ngập nắng → Hướng Nam.' },
  '北': { kind: 'person', bg: 'bg-sky-50', mnemonic: 'Hai người quay lưng lại nhau tránh gió lạnh → Hướng Bắc.' },

  // ---- Đời sống, Đi lại, Ăn uống, Học tập ----
  '門': { kind: 'gate', bg: 'bg-amber-50', mnemonic: 'Hình 2 cánh cổng lớn mở ra hai bên → Cánh cổng.' },
  '間': { kind: 'gate', bg: 'bg-amber-50', mnemonic: 'Ánh nắng mặt trời (日) lọt qua khe cổng (門) → Khoảng giữa / Thời gian.' },
  '開': { kind: 'gate', bg: 'bg-amber-50', mnemonic: 'Hai tay đẩy chốt cửa cánh cổng (門) → Mở ra.' },
  '閉': { kind: 'gate', bg: 'bg-amber-50', mnemonic: 'Đóng then cài cánh cổng (門) → Đóng lại.' },
  '車': { kind: 'car', bg: 'bg-sky-50', mnemonic: 'Hình chiếc xe có 2 bánh và trục nhìn từ trên xuống → Xe cộ.' },
  '運': { kind: 'car', bg: 'bg-sky-50', mnemonic: 'Đẩy chiếc xe (軍) chạy trên đường (辶) → Vận chuyển / Vận động.' },
  '転': { kind: 'car', bg: 'bg-sky-50', mnemonic: 'Bánh xe (車) quay tròn (云) → Lăn / Chuyển.' },
  '駅': { kind: 'animal', bg: 'bg-sky-50', mnemonic: 'Nơi ngựa (馬) dừng nghỉ ngày xưa → Nhà ga tàu.' },
  '馬': { kind: 'animal', bg: 'bg-amber-50', mnemonic: 'Hình con ngựa bờm dài và 4 vó chân (灬) → Con ngựa.' },
  '魚': { kind: 'animal', bg: 'bg-sky-50', mnemonic: 'Đầu cá, thân có vảy (田) và đuôi (灬) → Con cá.' },
  '鳥': { kind: 'animal', bg: 'bg-sky-50', mnemonic: 'Hình chú chim có mỏ, cánh và 4 nét đuôi → Con chim.' },
  '犬': { kind: 'animal', bg: 'bg-amber-50', mnemonic: 'Chữ Đại (大) thêm cái tai vểnh (丶) → Con chó.' },
  '牛': { kind: 'animal', bg: 'bg-amber-50', mnemonic: 'Hình đầu con bò có cặp sừng cong → Con bò.' },
  '肉': { kind: 'food', bg: 'bg-rose-50', mnemonic: 'Thớ thịt thái lát có vân → Thịt.' },
  '米': { kind: 'food', bg: 'bg-amber-50', mnemonic: 'Hạt gạo tỏa tia trên bông lúa → Gạo.' },
  '食': { kind: 'food', bg: 'bg-orange-50', mnemonic: 'Mái nhà (人) che bát cơm ngon (良) → Ăn / Đồ ăn.' },
  '飲': { kind: 'food', bg: 'bg-sky-50', mnemonic: 'Bộ Thực (食) + người há miệng (欠) → Uống.' },
  '飯': { kind: 'food', bg: 'bg-orange-50', mnemonic: 'Bộ Thực (食) + xới đi xới lại (反) → Cơm.' },
  '酒': { kind: 'water', bg: 'bg-amber-50', mnemonic: 'Nước (氵) ủ trong vò (酉) → Rượu.' },
  '金': { kind: 'money', bg: 'bg-yellow-50', mnemonic: 'Mái mỏ che các thỏi vàng lấp lánh trong đất → Tiền / Vàng.' },
  '銀': { kind: 'money', bg: 'bg-slate-100', mnemonic: 'Kim loại (金) sáng bền (艮) → Bạc / Ngân hàng.' },
  '貝': { kind: 'money', bg: 'bg-yellow-50', mnemonic: 'Hình vỏ sò — tiền tệ thời cổ đại → Vỏ sò / Tiền.' },
  '買': { kind: 'money', bg: 'bg-yellow-50', mnemonic: 'Lưới (罒) đựng tiền vỏ sò (貝) đi chợ → Mua.' },
  '売': { kind: 'money', bg: 'bg-yellow-50', mnemonic: 'Người bán (士) mang hàng ra bày → Bán.' },
  '言': { kind: 'mouth', bg: 'bg-violet-50', mnemonic: 'Sóng âm thanh phát ra từ miệng (口) → Nói / Lời nói.' },
  '話': { kind: 'mouth', bg: 'bg-violet-50', mnemonic: 'Lời nói (言) phát ra từ đầu lưỡi (舌) → Nói chuyện.' },
  '語': { kind: 'mouth', bg: 'bg-violet-50', mnemonic: 'Lời nói (言) của bản thân (吾) → Ngôn ngữ.' },
  '読': { kind: 'book', bg: 'bg-violet-50', mnemonic: 'Ngôn từ (言) được rao/truyền đạt (売) → Đọc.' },
  '書': { kind: 'book', bg: 'bg-amber-50', mnemonic: 'Bàn tay cầm bút lông (聿) viết lên giấy (日) → Viết / Sách.' },
  '字': { kind: 'book', bg: 'bg-amber-50', mnemonic: 'Đứa trẻ (子) ngồi học dưới mái nhà (宀) → Chữ viết.' },
  '学': { kind: 'book', bg: 'bg-emerald-50', mnemonic: 'Đứa trẻ (子) dưới mái trường tiếp thu tia sáng kiến thức → Học.' },
  '校': { kind: 'house', bg: 'bg-emerald-50', mnemonic: 'Cây gỗ (木) và nơi giao lưu (交) → Trường học.' },
  '先': { kind: 'person', bg: 'bg-emerald-50', mnemonic: 'Bước chân đi trước mọi người → Trước / Tiên sinh.' },
  '生': { kind: 'flower', bg: 'bg-emerald-50', mnemonic: 'Mầm non vươn lên từ mặt đất (土) → Sống / Sinh ra.' },
  '時': { kind: 'clock', bg: 'bg-sky-50', mnemonic: 'Mặt trời (日) và ngôi chùa (寺) đánh chuông báo giờ → Thời gian.' },
  '待': { kind: 'clock', bg: 'bg-sky-50', mnemonic: 'Bước chân (彳) đứng ở chùa (寺) chờ ai đó → Chờ đợi.' },
  '行': { kind: 'foot', bg: 'bg-teal-50', mnemonic: 'Hình ngã tư đường phố → Đi.' },
  '来': { kind: 'foot', bg: 'bg-teal-50', mnemonic: 'Cây lúa trĩu bông mùa gặt tới → Đến.' },
  '帰': { kind: 'house', bg: 'bg-teal-50', mnemonic: 'Thu dọn xong xuôi quay về mái nhà → Trở về.' },
  '家': { kind: 'house', bg: 'bg-amber-50', mnemonic: 'Mái nhà (宀) bên dưới nuôi lợn (豕) ấm no → Ngôi nhà.' },
  '店': { kind: 'house', bg: 'bg-amber-50', mnemonic: 'Mái hiên (广) bày hàng buôn bán (占) → Cửa hàng.' },
  '病': { kind: 'house', bg: 'bg-rose-50', mnemonic: 'Bộ bệnh tật (疒) nằm trên giường → Bệnh.' },
  '院': { kind: 'house', bg: 'bg-rose-50', mnemonic: 'Tòa nhà tường bao quanh → Bệnh viện / Học viện.' },
  '薬': { kind: 'flower', bg: 'bg-emerald-50', mnemonic: 'Thảo dược (艹) giúp cơ thể khỏe vui (楽) → Thuốc.' },
  '高': { kind: 'house', bg: 'bg-sky-50', mnemonic: 'Hình tòa tháp nhiều tầng vươn cao → Cao / Đắt.' },
  '力': { kind: 'strength', bg: 'bg-rose-50', mnemonic: 'Hình cánh tay nổi cơ bắp gồng sức → Sức mạnh.' },
  '動': { kind: 'strength', bg: 'bg-rose-50', mnemonic: 'Dùng sức mạnh (力) đẩy vật nặng (重) → Chuyển động.' },
  '働': { kind: 'strength', bg: 'bg-rose-50', mnemonic: 'Con người (亻) vận động (動) → Làm việc.' },
  '勉': { kind: 'strength', bg: 'bg-violet-50', mnemonic: 'Dùng sức (力) nỗ lực hết mình → Chăm chỉ học tập.' },
  '強': { kind: 'strength', bg: 'bg-violet-50', mnemonic: 'Cây cung (弓) kéo căng mạnh mẽ → Mạnh mẽ / Cố gắng.' },
  '旅': { kind: 'direction', bg: 'bg-teal-50', mnemonic: 'Đoàn người đi dưới ngọn cờ → Du lịch.' },
  '音': { kind: 'ear', bg: 'bg-violet-50', mnemonic: 'Âm thanh đứng (立) vang lên trên miệng (日) → Âm thanh.' },
  '暗': { kind: 'moon', bg: 'bg-slate-100', mnemonic: 'Mặt trời (日) lặn chìm trong tĩnh lặng (音) → Tối tăm.' },
  '新': { kind: 'tree', bg: 'bg-emerald-50', mnemonic: 'Dùng rìu (斤) chặt gỗ tươi (立木) → Mới.' },
  '親': { kind: 'person', bg: 'bg-pink-50', mnemonic: 'Đứng (立) trên cây (木) trông ngóng (見) con → Bố mẹ / Thân thiết.' },
  '歌': { kind: 'mouth', bg: 'bg-pink-50', mnemonic: 'Mở miệng ngân nga giai điệu → Bài hát / Hát.' },
  '医': { kind: 'house', bg: 'bg-rose-50', mnemonic: 'Hộp đựng dụng cụ lấy mũi tên (矢) chữa thương → Y học / Bác sĩ.' },
  '皿': { kind: 'food', bg: 'bg-amber-50', mnemonic: 'Hình chiếc đĩa sâu lòng đặt trên bàn → Cái đĩa.' },
  '血': { kind: 'food', bg: 'bg-rose-50', mnemonic: 'Giọt đỏ (丶) nhỏ vào chiếc đĩa (皿) → Máu.' },
  '歩': { kind: 'foot', bg: 'bg-teal-50', mnemonic: 'Hai bàn chân nối tiếp bước đi → Đi bộ.' },
  '走': { kind: 'foot', bg: 'bg-teal-50', mnemonic: 'Người đánh tay chạy nhanh trên đất (土) → Chạy.' },
  '切': { kind: 'hand', bg: 'bg-rose-50', mnemonic: 'Con dao (刀) cắt ngang thành 7 phần → Cắt / Quan trọng.' },
  '送': { kind: 'foot', bg: 'bg-sky-50', mnemonic: 'Bước đi (辶) tiễn đưa / gửi đi → Gửi / Tiễn.' },
  '着': { kind: 'person', bg: 'bg-pink-50', mnemonic: 'Khoác áo lông lên người / Đạt tới đích → Mặc / Đến nơi.' },
  '眠': { kind: 'eye', bg: 'bg-indigo-50', mnemonic: 'Đôi mắt (目) khép lại nghỉ ngơi → Ngủ / Buồn ngủ.' },
  '写': { kind: 'book', bg: 'bg-sky-50', mnemonic: 'Chép lại / Ghi lại hình ảnh → Chụp ảnh / Sao chép.' },
  '晴': { kind: 'sun', bg: 'bg-sky-50', mnemonic: 'Mặt trời (日) trên bầu trời xanh (青) → Trời nắng đẹp.' },
  '静': { kind: 'sky', bg: 'bg-emerald-50', mnemonic: 'Sắc xanh (青) thanh bình không ồn ào → Yên tĩnh.' },
  '寒': { kind: 'house', bg: 'bg-cyan-50', mnemonic: 'Trong nhà (宀) vẫn có hai vệt băng (冫) → Lạnh giá.' },
  '暑': { kind: 'sun', bg: 'bg-orange-50', mnemonic: 'Nắng mặt trời (日) thiêu đốt → Nóng nực.' },
};

/** Fallback visual selector so ALL 356 N5 + N4 Kanji have a meaningful visual & memory cue. */
export function getKanjiVisual(
  char: string,
  hanViet: string,
  firstMeaning?: string,
): KanjiVisualInfo {
  const exact = KANJI_VISUAL_MAP[char];
  if (exact) return exact;

  const text = `${hanViet} ${firstMeaning ?? ''}`.toLowerCase();

  let kind: KanjiPictographKind = 'book';
  let bg = 'bg-amber-50';

  if (/mưa|tuyết|bão|mây/.test(text)) {
    kind = 'rain';
    bg = 'bg-sky-50';
  } else if (/nước|sông|biển|bơi|rửa|hồ|cảng|dầu|rượu|lạnh/.test(text)) {
    kind = 'water';
    bg = 'bg-sky-50';
  } else if (/nắng|mặt trời|sáng|nóng|ngày|trưa|sao/.test(text)) {
    kind = 'sun';
    bg = 'bg-orange-50';
  } else if (/đêm|tối|trăng|chiều/.test(text)) {
    kind = 'moon';
    bg = 'bg-indigo-50';
  } else if (/lửa|đỏ|nấu|nướng|cháy/.test(text)) {
    kind = 'fire';
    bg = 'bg-rose-50';
  } else if (/cây|rừng|gỗ|trúc/.test(text)) {
    kind = 'tree';
    bg = 'bg-emerald-50';
  } else if (/hoa|rau|cỏ|trà|thuốc|lúa/.test(text)) {
    kind = 'flower';
    bg = 'bg-emerald-50';
  } else if (/núi|đảo|thung lũng/.test(text)) {
    kind = 'mountain';
    bg = 'bg-emerald-50';
  } else if (/đất|ruộng|quê|làng|công viên|địa/.test(text)) {
    kind = 'field';
    bg = 'bg-lime-50';
  } else if (/tiền|mua|bán|giá|vàng|bạc|vay|mượn|ngân|sắt|đồng/.test(text)) {
    kind = 'money';
    bg = 'bg-yellow-50';
  } else if (/xe|tàu|lái|chuyển|động|chở|ga|bay|thuyền/.test(text)) {
    kind = 'car';
    bg = 'bg-sky-50';
  } else if (/ăn|uống|cơm|món|thịt|bánh|vị|đĩa/.test(text)) {
    kind = 'food';
    bg = 'bg-orange-50';
  } else if (/nhà|phòng|quán|tiệm|trường|viện|khách|cửa|tầng|thành phố|tỉnh|quốc|nước/.test(text)) {
    kind = 'house';
    bg = 'bg-amber-50';
  } else if (/giờ|phút|tuần|tháng|năm|sớm|muộn|nhanh|chậm|thời|đợi|thứ/.test(text)) {
    kind = 'clock';
    bg = 'bg-sky-50';
  } else if (/nói|hỏi|đọc|nghe|hát|tiếng|lời|tên|gọi|trả lời|thông báo|báo/.test(text)) {
    kind = 'mouth';
    bg = 'bg-violet-50';
  } else if (/nhìn|xem|mắt|ảnh|chiếu|phim|màu|xanh|đen|trắng/.test(text)) {
    kind = 'eye';
    bg = 'bg-sky-50';
  } else if (/tay|cầm|ấn|đẩy|kéo|mang|cắt|làm|tạo|mặc/.test(text)) {
    kind = 'hand';
    bg = 'bg-amber-50';
  } else if (/đi|chạy|bước|dừng|đường|gần|xa|tiến|gửi|đến|về|xuống|lên|trên|dưới/.test(text)) {
    kind = 'foot';
    bg = 'bg-teal-50';
  } else if (/tim|nghĩ|cảm|lo|vui|buồn|thích|yêu|nhớ|vội/.test(text)) {
    kind = 'heart';
    bg = 'bg-rose-50';
  } else if (/mạnh|yếu|lực|cố|học|luyện|tập|thi|viết|giấy|sách|chữ|dạy|nghiên/.test(text)) {
    kind = 'book';
    bg = 'bg-emerald-50';
  } else if (/chim|cá|chó|mèo|ngựa|côn trùng|bò|động vật/.test(text)) {
    kind = 'animal';
    bg = 'bg-amber-50';
  } else if (/người|bạn|anh|chị|em|bố|mẹ|vợ|chồng|trẻ|khách|nhân|viên|chủ|sư/.test(text)) {
    kind = 'person';
    bg = 'bg-rose-50';
  }

  const hv = hanViet && hanViet !== '---' ? `Âm Hán-Việt "${hanViet}"` : `Chữ "${char}"`;
  const cue = firstMeaning
    ? `${hv} — liên tưởng ngay đến hình ảnh "${firstMeaning}".`
    : `${hv} — ghi nhớ qua từ ghép quen thuộc bên dưới.`;

  return { kind, bg, mnemonic: cue };
}
