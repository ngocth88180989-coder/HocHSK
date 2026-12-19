/* Module sư phạm mở rộng cho Học HSK 1–2 (chuẩn HSK 2.0):
   - Từ loại, động từ ly hợp, cảnh báo bẫy Hán Việt, mẹo nhớ chữ (Mnemonic)
   - Cặp âm tối thiểu (Minimal Pairs), Chữ giống hình (形近字), Chữ đa âm (多音字)
   - Ngữ pháp bổ sung (Chính phản, 还是/或者, Bổ ngữ thời lượng, 跟…一样, So sánh 了/过/是…的)
   - Góc văn hóa giao tiếp cho 24 bài học
   - Kho câu ví dụ & Hỏi-Đáp mở rộng (hết lặp đề thi thử)
   - Tranh minh họa SVG + Ngân hàng đề thi thử chuẩn HSK 1–2 (100% tiếng Trung)
   - 16 bài Đọc ngắn phân cấp (Graded Micro-Readers) có chạm tra từ tức thì
*/
window.HSKPedagogy = (function () {
  // 1. Từ loại theo nhóm & ghi đè chính xác cho các từ cốt lõi
  const POS_BY_GROUP = {
    so: 'Số / Lượng từ', ng: 'Danh từ', tg: 'Thời gian / Thời tiết',
    an: 'Danh từ', dd: 'Danh từ / Vị trí', dt: 'Động từ',
    tt: 'Tính từ', hu: 'Đại từ / Hư từ', vat: 'Danh từ', cc: 'Cụm giao tiếp'
  };
  const POS_OVERRIDE = {
    '本': 'Lượng từ', '个': 'Lượng từ', '块': 'Lượng từ (tiền)', '岁': 'Lượng từ (tuổi)',
    '些': 'Lượng từ', '件': 'Lượng từ', '次': 'Động lượng từ', '张': 'Lượng từ',
    '一下': 'Động lượng từ', '一点儿': 'Số lượng từ',
    '你': 'Đại từ', '我': 'Đại từ', '他': 'Đại từ', '她': 'Đại từ', '它': 'Đại từ',
    '我们': 'Đại từ', '您': 'Đại từ (kính ngữ)', '大家': 'Đại từ', '这': 'Đại từ',
    '那': 'Đại từ', '这儿': 'Đại từ', '那儿': 'Đại từ', '哪': 'Đại từ nghi vấn',
    '哪儿': 'Đại từ nghi vấn', '谁': 'Đại từ nghi vấn', '什么': 'Đại từ nghi vấn',
    '怎么': 'Đại từ nghi vấn', '怎么样': 'Đại từ nghi vấn', '几': 'Đại từ nghi vấn',
    '多少': 'Đại từ nghi vấn', '为什么': 'Đại từ nghi vấn', '每': 'Đại từ',
    '不': 'Phó từ phủ định', '没': 'Phó từ phủ định', '别': 'Phó từ (cấm đoán)',
    '很': 'Phó từ mức độ', '太': 'Phó từ mức độ', '非常': 'Phó từ mức độ',
    '最': 'Phó từ mức độ', '真': 'Phó từ mức độ', '都': 'Phó từ', '也': 'Phó từ',
    '再': 'Phó từ', '还': 'Phó từ', '就': 'Phó từ', '已经': 'Phó từ',
    '正在': 'Phó từ', '一起': 'Phó từ', '可能': 'Phó từ / Năng nguyện',
    '的': 'Trợ từ kết cấu', '得': 'Trợ từ kết cấu', '了': 'Trợ từ động thái / ngữ khí',
    '过': 'Trợ từ trải nghiệm', '着': 'Trợ từ trạng thái', '吗': 'Trợ từ nghi vấn',
    '呢': 'Trợ từ ngữ khí', '吧': 'Trợ từ ngữ khí',
    '在': 'Động từ / Giới từ', '从': 'Giới từ', '离': 'Giới từ', '比': 'Giới từ',
    '往': 'Giới từ', '给': 'Giới từ / Động từ', '和': 'Liên từ',
    '因为': 'Liên từ', '所以': 'Liên từ', '虽然': 'Liên từ', '但是': 'Liên từ',
    '会': 'Động từ năng nguyện', '能': 'Động từ năng nguyện', '想': 'Động từ năng nguyện',
    '可以': 'Động từ năng nguyện', '要': 'Động từ năng nguyện',
    '热': 'Tính từ', '冷': 'Tính từ', '好': 'Tính từ', '大': 'Tính từ', '小': 'Tính từ',
    '多': 'Tính từ', '少': 'Tính từ', '高兴': 'Tính từ', '漂亮': 'Tính từ',
    '晴': 'Tính từ', '阴': 'Tính từ'
  };

  // 2. Động từ ly hợp (离合词) — lỗi sai phổ biến nhất của người Việt ở HSK 1–2
  const SEPARABLE = {
    '睡觉': { struct: '睡 + [thời lượng / 了] + 觉', bad: '我睡觉了八个小时。', good: '我睡了八个小时觉。', tip: '睡觉 là động từ ly hợp (睡 động + 觉 tân). Thời lượng hoặc 了 phải chen vào giữa.' },
    '吃饭': { struct: '吃 + [了 / định ngữ] + 饭', bad: '我吃饭了早饭。', good: '我吃了早饭。', tip: 'Khi thêm tên bữa ăn hoặc 了, tách 吃 và 饭 ra: 吃了饭, 吃早饭.' },
    '打电话': { struct: '给 + người + 打 + [了 / số lần] + 电话', bad: '我打电话你。', good: '我给你打了一个电话。', tip: 'Không đặt người nghe sau 电话; dùng 给 + người đứng trước 打.' },
    '唱歌': { struct: '唱 + [一首 / 得] + 歌', bad: '她唱歌得很好。', good: '她唱歌唱得很好。', tip: 'Khi dùng bổ ngữ 得, lặp động từ 唱 hoặc tách tân ngữ 歌 lên trước.' },
    '跳舞': { struct: '跳 + [了 / 一次] + 舞', bad: '我跳舞了一次。', good: '我跳了一次舞。', tip: 'Số lần (一次) đặt giữa 跳 và 舞.' },
    '游泳': { struct: '游 + [了一个小时] + 泳', bad: '他游泳很快。', good: '他游泳游得很快。', tip: '游泳 là động từ ly hợp, dùng với 得 cần lặp lại động từ 游.' },
    '跑步': { struct: '跑 + [了半个小时] + 步', bad: '我跑步了三十分钟。', good: '我跑了三十分钟步。', tip: 'Thời lượng đặt giữa 跑 và 步.' },
    '上班': { struct: '上 + [了 / 两天] + 班', bad: '我上班了八个小时。', good: '我上了八个小时班。', tip: '班 là tân ngữ của 上; tách đôi khi thêm thời lượng.' },
    '下雨': { struct: '下 + [了 / 大] + 雨', bad: '昨天雨下很大。', good: '昨天下了大雨。', tip: '下 là động từ (rơi), 雨 là tân ngữ (mưa): 下大雨, 下了一天雨.' },
    '考试': { struct: '考 + [了 / 汉语] + 试', bad: '我考试了汉语。', good: '我考了汉语试 / 参加汉语考试。', tip: 'Không mang thêm tân ngữ trực tiếp sau 考试.' },
    '说话': { struct: '说 + [了两句] + 话', bad: '请别说话汉语。', good: '请别说汉语。/ 别说话了。', tip: '话 đã là tân ngữ ("lời nói"), nói ngôn ngữ nào thì thay 话 bằng tên ngôn ngữ (说汉语).' },
    '起床': { struct: '起 + [了] + 床', bad: '他已经起床了床。', good: '他已经起床了。', tip: 'Có thể nói 起床了 hoặc 起了床.' },
    '打篮球': { struct: '打 + [了一个小时] + 篮球', bad: '我打篮球了一小时。', good: '我打了一个小时篮球。', tip: '打 là động từ, 篮球 là tân ngữ; thời lượng chen vào giữa.' },
    '踢足球': { struct: '踢 + [了半个小时] + 足球', bad: '他们踢足球了两小时。', good: '他们踢了两个小时足球。', tip: 'Thời lượng chen giữa 踢 và 足球.' }
  };

  // 3. Bẫy Hán Việt (False Friends) & Từ thuần khẩu ngữ không nên ép nhớ qua Hán Việt
  const HV_TRAPS = {
    '便宜': 'Âm Hán Việt là “tiện nghi”, nhưng trong tiếng Trung hiện đại nghĩa là RẺ (giá thấp), không phải tiện lợi.',
    '走路': 'Âm Hán Việt là “tẩu lộ”, nhưng nghĩa là ĐI BỘ bình thường, không mang nghĩa chạy trốn.',
    '东西': 'Âm Hán Việt là “đông tây”, nhưng đọc dōngxi (thanh nhẹ) nghĩa là ĐỒ VẬT (nhớ: thời xưa mua đồ ở chợ Đông và chợ Tây).',
    '小姐': 'Âm Hán Việt là “tiểu thư”. Lưu ý văn hóa: ở Trung Quốc đại lục hiện nay hạn chế gọi nhân viên phục vụ là 小姐; nên gọi 服务员 hoặc 女士 (lịch sự).',
    '饭店': 'Âm Hán Việt là “phạn điếm” — vừa có nghĩa NHÀ HÀNG, vừa có nghĩa KHÁCH SẠN lớn.',
    '菜': 'Âm Hán Việt là “thái” — trong giao tiếp vừa chỉ RAU vừa chỉ MÓN ĂN nói chung (点菜 = gọi món).',
    '医生': 'Âm Hán Việt là “y sinh” — nghĩa là BÁC SĨ (không phải sinh viên y khoa).',
    '先生': 'Âm Hán Việt là “tiên sinh” — dùng gọi ÔNG/ANH một cách lịch sự (王先生), còn có nghĩa là CHỒNG.',
    '意思': 'Âm Hán Việt là “ý tứ” — thường dùng hỏi Ý NGHĨA (什么意思？) hoặc thú vị (有意思).',
    '不客气': '“Khách khí” nghĩa là khách sáo; 不客气 = đừng khách sáo / không có gì.',
    '汽车': '“Khí xa” là xe chạy động cơ (Ô TÔ); 公共汽车 là xe buýt công cộng.',
    '颜色': 'Âm Hán Việt là “nhan sắc”, nhưng trong tiếng Trung hiện đại nghĩa là MÀU SẮC.',
    '大家': 'Âm Hán Việt là “đại gia”, nhưng nghĩa là MỌI NGƯỜI (tất cả mọi người), không phải người giàu!',
    '工作': 'Âm Hán Việt là “công tác”, nghĩa là LÀM VIỆC / CÔNG VIỆC hằng ngày (không chỉ là đi công tác xa).',
    '时间': 'Âm Hán Việt là “thời gian” — dùng cho khoảng thời gian/rảnh rỗi (你有时间吗？); hỏi giờ trên đồng hồ dùng 几点.'
  };
  const HV_COLLOQUIAL = new Set(['吃', '很', '的', '吗', '呢', '吧', '没', '些', '这', '那', '哪', '哪儿', '这儿', '那儿', '怎么', '怎么样', '什么', '妈妈', '爸爸', '得', '着', '了', '个', '别', '谁']);

  // 4. Mẹo nhớ chữ tượng hình / chiết tự (Mnemonic) cho chữ HSK 1–2 cốt lõi
  const MNEMONICS = {
    '人': 'Hình một người đang bước đi bằng hai chân.',
    '大': 'Người (人) dang rộng hai tay (一) → TO LỚN.',
    '太': 'Chữ 大 (lớn) thêm một chấm (丶) ở dưới → QUÁ lớn.',
    '天': 'Trên đầu người lớn (大) có một nét ngang (一) → BẦU TRỜI / NGÀY.',
    '小': 'Cột ở giữa chia đôi hai bên nhỏ xíu → NHỎ.',
    '少': 'Chữ 小 (nhỏ) bị cắt bớt một nét phẩy → ÍT.',
    '一': 'Một nét ngang tượng trưng số 1.',
    '二': 'Hai nét ngang tượng trưng số 2.',
    '三': 'Ba nét ngang tượng trưng số 3.',
    '十': 'Hai nét giao nhau thập tự → số 10.',
    '口': 'Hình cái miệng mở vuông vức → MIỆNG.',
    '日': 'Hình mặt trời tròn (vuông hóa thành nét) có một tia sáng ở giữa → MẶT TRỜI / NGÀY.',
    '月': 'Hình vầng trăng khuyết → MẶT TRĂNG / THÁNG.',
    '明': 'Mặt trời (日) + Mặt trăng (月) cùng chiếu → SÁNG (明天 = ngày mai).',
    '木': 'Hình thân cây có cành lá và rễ → CÂY / GỖ.',
    '本': 'Gốc cây (木) đánh dấu một gạch ở dưới rễ → GỐC / QUYỂN sách.',
    '休': 'Người (亻) tựa lưng vào gốc cây (木) → NGHỈ NGƠI (休息).',
    '好': 'Phụ nữ (女) bên cạnh đứa con (子) → TỐT LÀNH.',
    '妈': 'Bộ Nữ (女 = phụ nữ) + 马 (mǎ gợi âm ma) → MẸ.',
    '吗': 'Bộ Khẩu (口 = miệng hỏi) + 马 (gợi âm ma) → KHÔNG? (trợ từ hỏi).',
    '家': 'Mái nhà (宀) bên dưới có con lợn (豕) — xưa nhà có nuôi heo mới thành GIA ĐÌNH.',
    '安': 'Người phụ nữ (女) ở dưới mái nhà (宀) → YÊN ỔN.',
    '字': 'Đứa trẻ (子) học dưới mái nhà (宀) → CHỮ VIẾT.',
    '学': 'Ba chấm trên đầu như tia sáng tri thức + mái nhà + đứa trẻ (子) → HỌC.',
    '看': 'Bàn tay (手) che lên trên mắt (目) nhìn ra xa → NHÌN / XEM.',
    '听': 'Dùng miệng (口) nói và nghe bằng tai — dạng giản thể gồm 口 + 斤 → NGHE.',
    '吃': 'Bộ Khẩu (口 = miệng) ở bên trái → ĂN.',
    '喝': 'Bộ Khẩu (口 = miệng) ở bên trái (khác 渴 khát có bộ nước 氵) → UỐNG.',
    '水': 'Hình dòng nước chảy ở giữa có sóng vỗ hai bên → NƯỚC.',
    '茶': 'Cỏ cây (艹) + người (人) ở giữa cây gỗ (木) → TRÀ.',
    '菜': 'Trên có bộ Thảo (艹 = cỏ/rau), dưới có bàn tay hái cây (采) → RAU / MÓN ĂN.',
    '门': 'Hình hai cánh cửa mở vào → CỬA.',
    '问': 'Miệng (口) đứng ở cửa (门) để HỎI thăm.',
    '间': 'Ánh mặt trời (日) lọt qua khe cửa (门) → KHOẢNG KHÔNG / PHÒNG / THỜI GIAN.',
    '们': 'Người (亻) đứng trước cửa (门 gợi âm men) → SỐ NHIỀU (chúng tôi, các bạn).',
    '闪': 'Người (人) lóe qua cửa (门) → chớp lóe.',
    '坐': 'Hai người (人人) ngồi trên nền đất (土) → NGỒI.',
    '山': 'Hình ba ngọn núi nhấp nhô → NÚI.',
    '出': 'Hai ngọn núi (山) chồng lên nhau — bước ra khỏi vùng đất → RA.',
    '回': 'Cái hộp nhỏ nằm trong cái hộp lớn, đi vòng rồi quay lại → TRỞ VỀ.',
    '国': 'Viên ngọc (玉) được bảo vệ trong biên giới vuông (囗) → ĐẤT NƯỚC.',
    '中': 'Nét sổ xuyên chính giữa hình chữ nhật → Ở GIỮA (中国 = Trung Quốc).',
    '上': 'Nét chỉ hướng lên phía trên đường ngang → TRÊN / LÊN.',
    '下': 'Nét chỉ hướng xuống phía dưới đường ngang → DƯỚI / XUỐNG.',
    '火': 'Hình ngọn lửa bùng cháy với hai tia lửa hai bên → LỬA (火车 = tàu hỏa).',
    '热': 'Bốn chấm hỏa (灬) ở đáy như lửa đun bên dưới → NÓNG.',
    '冷': 'Hai chấm băng (冫) ở bên trái → LẠNH.',
    '雨': 'Bầu trời mây ở trên và bốn giọt mưa rơi bên dưới → MƯA.',
    '雪': 'Bộ Mưa (雨) ở trên, rơi xuống có thể quét gom lại (彐) → TUYẾT.',
    '电': 'Hình tia chớp đánh xuống → ĐIỆN (电脑 máy tính, 电影 phim, 电话 điện thoại).',
    '买': 'Chữ 头 (đầu) đội thêm nét mũ ở trên — cầm tiền đi MUA (ít nét hơn 卖).',
    '卖': 'Trên chữ 买 có thêm dấu cộng 十 (thêm hàng/lãi) → BÁN.',
    '钱': 'Bộ Kim (钅 = kim loại) bên trái → TIỀN (xưa đúc bằng kim loại).',
    '贵': 'Bên dưới có bộ Bối (贝 = vỏ sò, tiền tệ cổ) → ĐẮT / QUÝ.',
    '说': 'Bộ Ngôn (讠 = lời nói) bên trái → NÓI.',
    '请': 'Bộ Ngôn (讠) + 青 (qīng gợi âm) → MỜI / XIN.',
    '谢': 'Bộ Ngôn (讠) + 射 → CẢM ƠN.',
    '语': 'Bộ Ngôn (讠) + 吾 (tôi nói) → NGÔN NGỮ (汉语).',
    '读': 'Bộ Ngôn (讠) + 卖 → ĐỌC thành tiếng.',
    '认': 'Bộ Ngôn (讠) + 人 (người) → NHẬN BIẾT / QUEN.',
    '想': 'Trên là 相 (tướng mạo/hình ảnh), dưới là 心 (trái tim) — hình ảnh trong tim → NGHĨ / NHỚ / MUỐN.',
    '忙': 'Bộ Tâm đứng (忄 = lòng) + 亡 (mất) — lòng không còn chỗ trống → BẬN RỘN.',
    '快': 'Bộ Tâm đứng (忄) bên trái → NHANH / VUI VẺ (快乐).',
    '慢': 'Bộ Tâm đứng (忄) bên trái → CHẬM.',
    '您': 'Chữ 你 (bạn) đặt trên trái tim (心) — đặt người đó trong tim → NGÀI (kính trọng).',
    '爱': 'Bàn tay che chở cho bạn bè (友) ở dưới → YÊU THƯƠNG.',
    '男': 'Trên là ruộng (田), dưới là sức lực (力) — người cày ruộng → NAM GIỚI.',
    '女': 'Hình người phụ nữ ngồi duyên dáng → NỮ GIỚI.',
    '她': 'Bộ Nữ (女) thay cho 亻 trong 他 → CÔ ẤY.',
    '它': 'Mái nhà (宀) + 匕 (không có 亻 hay 女) → NÓ (con vật, đồ vật).',
    '你': 'Bộ Nhân đứng (亻 = người) + 尔 → BẠN.',
    '他': 'Bộ Nhân đứng (亻 = người) + 也 → ANH ẤY.',
    '我': 'Hình người cầm binh khí tự bảo vệ bản thân → TÔI.',
    '手': 'Hình bàn tay xòe các ngón → TAY (手机 điện thoại cầm tay, 手表 đồng hồ đeo tay).',
    '打': 'Bộ Thủ (扌 = tay) + 丁 (đinh) — tay gõ/đánh → ĐÁNH / GỌI (打电话).',
    '找': 'Bộ Thủ (扌 = tay) + 戈 — dùng tay lục TÌM.',
    '洗': 'Ba chấm thủy (氵 = nước) + 先 (trước) → RỬA / GIẶT.',
    '没': 'Ba chấm thủy (氵 = nước) — chìm mất trong nước → KHÔNG CÓ / CHƯA.',
    '汉': 'Ba chấm thủy (氵) + 又 → HÁN (sông Hán → 汉语 tiếng Hán).',
    '游': 'Ba chấm thủy (氵) — di chuyển trong nước → BƠI (游泳) / DU LỊCH (旅游).',
    '跑': 'Bộ Túc (⻊ = chân) + 包 (gợi âm) → CHẠY.',
    '踢': 'Bộ Túc (⻊ = chân) + 易 → ĐÁ (踢足球).',
    '跳': 'Bộ Túc (⻊ = chân) + 兆 → NHẢY (跳舞).',
    '路': 'Bộ Túc (⻊ = chân) + 各 → CON ĐƯỜNG.',
    '眼': 'Bộ Mục (目 = mắt) + 艮 → MẮT.',
    '睛': 'Bộ Mục (目 = mắt) + 青 → TRÒNG MẮT (眼睛).',
    '睡': 'Bộ Mục (目 = mắt) + 垂 (rũ xuống) — mí mắt rũ xuống → NGỦ.',
    '猫': 'Bộ Khuyển (犭 = thú) + 苗 (miáo gợi tiếng kêu meo) → CON MÈO.',
    '狗': 'Bộ Khuyển (犭 = thú) + 句 → CON CHÓ.',
    '鱼': 'Hình đầu cá, thân có vảy (田) và đuôi cá (一) → CON CÁ.',
    '车': 'Hình chiếc xe nhìn từ trên xuống có hai bánh và trục → XE.',
    '飞': 'Hình đôi cánh chim đang bay lượn → BAY (飞机 máy bay).',
    '书': 'Hình cuộn sách xếp chồng với chiếc bút chấm ở trên → SÁCH.',
    '笔': 'Trên có bộ Trúc (⺮ = thân tre), dưới có 毛 (lông) — bút lông cán tre → CÂY BÚT.',
    '笑': 'Trên có bộ Trúc (⺮), dưới là 夭 (ngả nghiêng) — cười nghiêng ngả như cây trúc → CƯỜI.',
    '病': 'Khung bộ Nạch (疒 = nằm giường bệnh) bao ngoài 丙 → BỆNH / ỐM.',
    '药': 'Bộ Thảo (艹 = thảo dược) ở trên 约 → THUỐC.',
    '饭': 'Bộ Thực (饣 = ăn) + 反 (gợi âm) → CƠM.',
    '馆': 'Bộ Thực (饣) + 官 → QUÁN / KHÁCH SẠN (宾馆).',
    '桌': 'Trên cao, dưới là bộ Mộc (木 = gỗ) → CÁI BÀN.',
    '椅': 'Bộ Mộc (木 = gỗ) + 奇 (gợi âm) → CÁI GHẾ.',
    '杯': 'Bộ Mộc (木 = gỗ) + 不 — xưa cốc làm bằng gỗ → CÁI CỐC.',
    '校': 'Bộ Mộc (木) + 交 (giao lưu) → TRƯỜNG HỌC (学校).',
    '店': 'Khung mái rộng (广) che chỗ bày hàng (占) → CỬA HÀNG (商店).',
    '床': 'Khung mái nhà (广) bên trong có gỗ (木) → CÁI GIƯỜNG (起床).',
    '远': 'Bộ Sước (辶 = đi đường) + 元 (gợi âm) → XA.',
    '近': 'Bộ Sước (辶 = đi đường) + 斤 (gợi âm) → GẦN.',
    '进': 'Bộ Sước (辶 = đi) + 井 (giếng/cổng) → ĐI VÀO.',
    '这': 'Bộ Sước (辶) + 文 → NÀY / ĐÂY.',
    '送': 'Bộ Sước (辶) + 关 → TIỄN / TẶNG.',
    '过': 'Bộ Sước (辶) + 寸 → QUA / ĐÃ TỪNG.',
    '红': 'Bộ Mịch (纟 = sợi tơ) + 工 → MÀU ĐỎ.',
    '纸': 'Bộ Mịch (纟 = sợi) + 氏 → GIẤY (报纸).',
    '给': 'Bộ Mịch (纟 = nối sợi) + 合 → ĐƯA / CHO.',
    '高': 'Hình ngôi lầu nhiều tầng cao vút → CAO.',
    '长': 'Hình mái tóc dài buông xuống → DÀI.',
    '白': 'Mặt trời (日) thêm tia sáng trắng ở đỉnh → MÀU TRẮNG.',
    '百': 'Số 一 (một) đặt trên 白 → MỘT TRĂM.',
    '黑': 'Bốn chấm lửa (灬) hun khói dưới ô vuông → MÀU ĐEN.',
    '开': 'Hai tay đẩy chốt cửa mở ra → MỞ / LÁI XE.',
    '关': 'Hai nét trên như chốt đóng chặt → ĐÓNG / LIÊN QUAN (没关系).',
    '多': 'Hai chữ 夕 (chiều tối) chồng lên nhau — đêm này qua đêm khác → NHIỀU.',
    '朋': 'Hai chữ 月 (trăng/thịt) sánh vai nhau → BẠN BÈ (朋友).',
    '早': 'Mặt trời (日) mới nhô lên trên chữ 十 (ngọn cây) → SÁNG SỚM.',
    '晚': 'Bộ Nhật (日) + 免 (hết nắng) → BUỔI TỐI / MUỘN.',
    '昨': 'Bộ Nhật (日 = ngày) + 乍 → HÔM QUA.',
    '星': 'Bộ Nhật (日 = ánh sáng) + 生 (sinh ra) → NGÔI SAO (星期 = tuần/thứ).',
    '晴': 'Bộ Nhật (日 = mặt trời) + 青 (trời xanh) → TRỜI NẮNG.',
    '阴': 'Trái là đồi núi (阝), phải là trăng (月) — mặt khuất nắng → TRỜI RÂM.',
    '时': 'Bộ Nhật (日 = mặt trời đo giờ) + 寸 (tấc) → THỜI GIAN.',
    '岁': 'Trên có núi (山), dưới có 夕 (đêm) — qua một năm → TUỔI.',
    '午': 'Hình chiếc chày đứng thẳng bóng lúc chính ngọ (khác 牛 con bò thò đầu lên trên) → BUỔI TRƯA.',
    '牛': 'Nét sổ thò lên trên như cặp sừng bò → CON BÒ (牛奶 = sữa bò).',
    '羊': 'Ba nét ngang và sừng ở trên như đầu con dê/cừu → CỪU / DÊ (羊肉).',
    '瓜': 'Hình dây leo treo quả dưa tròn ở giữa → QUẢ DƯA (西瓜).',
    '果': 'Cây (木) có quả tròn (田) mọc trên cành → HOA QUẢ (水果, 苹果).',
    '米': 'Hình hạt gạo tỏa xung quanh chữ thập → GẠO (米饭).',
    '衣': 'Hình cổ áo và hai vạt áo buông xuống → QUẦN ÁO (衣服).',
    '穿': 'Hang/lỗ (穴) + răng (牙) — xỏ qua ống tay áo → MẶC.',
    '走': 'Trên 土 (đất), dưới dáng người sải chân bước → ĐI BỘ / RỜI ĐI.',
    '起': 'Bộ Tẩu (走 = bước) + 己 (bản thân) → ĐỨNG DẬY / THỨC DẬY.',
    '到': 'Bên phải có bộ Đao đứng (刂) + 至 → ĐẾN NƠI.',
    '别': 'Bộ Đao đứng (刂) tách lìa → ĐỪNG / KHÁC.',
    '动': '云 (mây) + 力 (lực) — dùng lực dịch chuyển → CHUYỂN ĐỘNG / VẬN ĐỘNG.',
    '助': '且 + 力 (lực) — góp sức → GIÚP ĐỠ (帮助).',
    '玩': 'Bộ Ngọc (王) + 元 → CHƠI.',
    '球': 'Bộ Ngọc (王) + 求 → QUẢ BÓNG (足球, 篮球).',
    '现': 'Bộ Ngọc (王) + 见 (thấy) → HIỆN TẠI (现在).',
    '比': 'Hai người (匕匕) đứng cạnh nhau để so cao thấp → SO SÁNH.',
    '从': 'Hai người (人人) đi nối đuôi nhau → TỪ / ĐI THEO.',
    '北': 'Hai người quay lưng vào nhau — hướng khuất nắng → PHƯƠNG BẮC (北京).',
    '有': 'Bàn tay cầm miếng thịt (月) → CÓ.',
    '在': 'Cỏ cây bám rễ trên đất (土) → Ở TẠI.',
    '是': 'Mặt trời (日) đứng thẳng ngay chính giữa (正) → ĐÚNG / LÀ.',
    '不': 'Cánh chim bay ngược lên trời hoặc mầm không mọc lên → KHÔNG.',
    '点': 'Bốn chấm (灬) ở đáy đánh dấu chấm nhỏ → GIỜ / ĐIỂM / CHÚT.',
    '分': 'Con dao (刀) cắt chữ 八 (chia hai) → PHÚT / CHIA.',
    '半': 'Cắt đôi vật làm hai phần đều nhau → MỘT NỬA / RƯỠI.'
  };

  // 5. Cặp âm tối thiểu (Minimal Pairs) chuyên trị lỗi phát âm của người Việt
  const MINIMAL_PAIRS = [
    {
      id: 'asp', name: 'Bật hơi vs Không bật hơi',
      desc: 'Đặt tờ giấy trước miệng: p, t, k, q, ch, c làm giấy rung mạnh; b, d, g, j, zh, z hầu như không rung.',
      items: [
        [['八', 'bā', 'số 8 (không bật hơi)'], ['趴', 'pā', 'nằm sấp (bật hơi)'], 'b khép môi nhả nhẹ như p nhẹ; p bật luồng hơi rõ ra ngoài.'],
        [['大', 'dà', 'to lớn (không bật hơi)'], ['踏', 'tà', 'giẫm lên (bật hơi)'], 'd gần t tiếng Việt không hơi; t gần th bật hơi mạnh.'],
        [['哥', 'gē', 'anh trai (không bật hơi)'], ['科', 'kē', 'môn khoa (bật hơi)'], 'g gần c không hơi; k bật mạnh từ cuống lưỡi.'],
        [['家', 'jiā', 'nhà (không bật hơi)'], ['掐', 'qiā', 'ngắt, véo (bật hơi)'], 'j và q đều đặt đầu lưỡi sau răng dưới, q thêm luồng hơi mạnh.'],
        [['知', 'zhī', 'biết (không bật hơi)'], ['吃', 'chī', 'ăn (bật hơi)'], 'Cả hai đều cong lưỡi, nhưng ch đẩy luồng hơi mạnh hơn hẳn.'],
        [['早', 'zǎo', 'sớm (không bật hơi)'], ['草', 'cǎo', 'cỏ (bật hơi)'], 'z đọc như ts nhẹ không hơi; c bật luồng hơi rõ rệt.'],
        [['买', 'mǎi', 'mua (m)'], ['百', 'bǎi', 'trăm (b)'], 'm là âm mũi hai môi; b chặn rồi nhả môi không qua mũi.'],
        [['对', 'duì', 'đúng (không bật hơi)'], ['退', 'tuì', 'lùi lại (bật hơi)'], 'd không bật hơi, t bật hơi rõ ở đầu âm.']
      ]
    },
    {
      id: 'sibilant', name: 'Nhóm j–z–zh · q–c–ch · x–s–sh',
      desc: 'Ba hàng phụ âm dễ nhầm nhất của người Việt: j/q/x (mặt lưỡi), z/c/s (đầu lưỡi thẳng sau răng), zh/ch/sh (cong đầu lưỡi lên lợi trên).',
      items: [
        [['四', 'sì', 'số 4 (lưỡi thẳng)'], ['是', 'shì', 'là (cong lưỡi)'], 's đặt đầu lưỡi sau răng cửa (thẳng); sh uốn đầu lưỡi lùi về sau lợi trên.'],
        [['西', 'xī', 'tây (mặt lưỡi)'], ['师', 'shī', 'thầy (cong lưỡi)'], 'x giữ môi dẹt như cười, vần i đọc rõ “i”; sh cong lưỡi, i đọc như “ư”.'],
        [['字', 'zì', 'chữ (lưỡi thẳng)'], ['纸', 'zhǐ', 'giấy (cong lưỡi)'], 'z đặt đầu lưỡi sát mặt sau răng; zh uốn đầu lưỡi lên vòm miệng.'],
        [['次', 'cì', 'lần (lưỡi thẳng, bật hơi)'], ['吃', 'chī', 'ăn (cong lưỡi, bật hơi)'], 'c lưỡi thẳng sau răng; ch uốn cong đầu lưỡi.'],
        [['七', 'qī', 'số 7 (mặt lưỡi)'], ['吃', 'chī', 'ăn (cong lưỡi)'], 'q đặt đầu lưỡi dưới răng, mặt lưỡi nâng; ch cong đầu lưỡi lên trên.'],
        [['小', 'xiǎo', 'nhỏ (x)'], ['少', 'shǎo', 'ít (sh)'], 'x đọc mặt lưỡi nhẹ gần “x”; sh uốn cong đầu lưỡi.'],
        [['十', 'shí', 'số 10 (sh)'], ['四', 'sì', 'số 4 (s)'], 'Cặp kinh điển “sì shí” (40) vs “shí sì” (14) — phân biệt cong lưỡi và thẳng lưỡi!'],
        [['人', 'rén', 'người (r cong lưỡi)'], ['门', 'mén', 'cửa (m)'], 'r cong đầu lưỡi, rung dây thanh nhẹ, không rung đầu lưỡi như r tiếng Việt.']
      ]
    },
    {
      id: 'nasal', name: 'Vần mũi trước -n vs mũi sau -ng',
      desc: '-n kết thúc bằng đầu lưỡi chạm lợi trên (gọn); -ng mở miệng, nâng phần sau lưỡi về họng (vang hơn).',
      items: [
        [['新', 'xīn', 'mới (-n)'], ['星', 'xīng', 'sao (-ng)'], 'in đầu lưỡi chạm lợi; ing lưỡi lùi sau, hơi vang qua mũi như “inh”.'],
        [['饭', 'fàn', 'cơm (-n)'], ['放', 'fàng', 'đặt, để (-ng)'], 'an miệng gọn hơn; ang mở rộng và giữ cuống lưỡi.'],
        [['本', 'běn', 'quyển (-n)'], ['冷', 'lěng', 'lạnh (-ng)'], 'en gần “ân”; eng gần “âng” kéo về sau họng.'],
        [['今', 'jīn', 'hôm nay (-n)'], ['京', 'jīng', 'kinh đô (-ng)'], 'Chú ý phân biệt 今天 jīntiān (-n) và 北京 Běijīng (-ng).'],
        [['前', 'qián', 'trước (-ian)'], ['墙', 'qiáng', 'tường (-iang)'], 'ian đọc gần “iên”; iang đọc liền “i-ang”.'],
        [['问', 'wèn', 'hỏi (-n)'], ['忘', 'wàng', 'quên (-ng)'], 'en kết thúc lưỡi chạm lợi; ang mở rộng cuống lưỡi.']
      ]
    },
    {
      id: 'vowel', name: 'Nguyên âm khó: u/ü · e/o/uo · ian/an',
      desc: 'ü giữ lưỡi như i nhưng chu môi tròn như u. e đọc lùi trong họng gần ơ/ưa, không đọc là “e” tiếng Việt.',
      items: [
        [['女', 'nǚ', 'nữ (ü)'], ['怒', 'nù', 'giận (u)'], 'ü giữ lưỡi ở vị trí “i” và tròn môi; u lùi lưỡi về sau.'],
        [['鱼', 'yú', 'cá (ü viết u)'], ['五', 'wǔ', 'số 5 (u)'], 'yu thực chất là ü (tròn môi, lưỡi như i); wu là u thuần.'],
        [['去', 'qù', 'đi (ü viết u)'], ['住', 'zhù', 'sống ở (u)'], 'Sau j, q, x, y chữ u luôn đọc là ü!'],
        [['喝', 'hē', 'uống (e)'], ['我', 'wǒ', 'tôi (uo)'], 'e trong hē đọc lùi gần “ơ/ưa”; wo tròn môi gần “uô”.'],
        [['写', 'xiě', 'viết (ie)'], ['下', 'xià', 'dưới (ia)'], 'Trong ie, e đọc gần “ê”; trong ia miệng mở rộng sang “a”.'],
        [['先', 'xiān', 'trước (ian)'], ['三', 'sān', 'ba (an)'], 'ian đọc gần “iên”, tuyệt đối không đọc thành “xi-an”.']
      ]
    },
    {
      id: 'tonepair', name: 'Thanh điệu dễ lẫn & Nửa thanh 3',
      desc: 'Người Việt hay lẫn thanh 2 (lên 35) với thanh 3 (hạ thấp 214), và thanh 4 (rơi mạnh 51) với thanh huyền.',
      items: [
        [['买', 'mǎi', 'mua (thanh 3)'], ['卖', 'mài', 'bán (thanh 4)'], 'mǎi hạ sâu xuống thấp; mài rơi mạnh từ cao xuống dứt khoát.'],
        [['十', 'shí', 'mười (thanh 2)'], ['是', 'shì', 'là (thanh 4)'], 'shí đi lên từ tầm giữa; shì rơi nhanh từ đỉnh cao.'],
        [['茶', 'chá', 'trà (thanh 2)'], ['马', 'mǎ', 'ngựa (thanh 3)'], 'Thanh 2 đi thẳng lên; thanh 3 phải hạ trầm xuống đáy trước.'],
        [['妈', 'mā', 'mẹ (thanh 1)'], ['骂', 'mà', 'mắng (thanh 4)'], 'Thanh 1 giữ phẳng và cao (55); thanh 4 rơi thẳng xuống đáy (51).'],
        [['老师', 'lǎoshī', 'giáo viên (3+1: nửa thanh 3)'], ['同学', 'tóngxué', 'bạn học (2+2)'], 'Trong lǎoshī, lǎo chỉ hạ thấp (21) rồi bật thẳng lên shī cao (55) — đây là Nửa thanh 3!'],
        [['你好', 'nǐ hǎo', 'chào bạn (3+3 → đọc 2+3)'], ['很好', 'hěn hǎo', 'rất tốt (3+3 → đọc 2+3)'], 'Hai thanh 3 đứng liền nhau: tiếng đầu đổi sang đọc như thanh 2.']
      ]
    }
  ];

  // 6. Chữ hình gần nhau (形近字) — 16 nhóm kinh điển HSK 1–2
  const CONFUSABLE_CHARS = [
    { g: '人 · 八 · 入', items: [['人', 'rén', 'người', 'Hai nét dính liền nhau ở trên'], ['八', 'bā', 'số 8', 'Hai nét tách rời nhau'], ['入', 'rù', 'vào', 'Nét mác bên phải cao hơn nét phẩy']] },
    { g: '大 · 太 · 天', items: [['大', 'dà', 'to, lớn', 'Như người dang tay'], ['太', 'tài', 'quá', 'Có thêm một chấm 丶 ở dưới'], ['天', 'tiān', 'trời, ngày', 'Có thêm một nét ngang ở đỉnh']] },
    { g: '日 · 目 · 白 · 百', items: [['日', 'rì', 'ngày, mặt trời', 'Bên trong có 1 nét ngang'], ['目', 'mù', 'mắt', 'Bên trong có 2 nét ngang'], ['白', 'bái', 'trắng', 'Có nét phẩy ở trên chữ 日'], ['百', 'bǎi', 'trăm', 'Nét ngang dài trên cùng + 白']] },
    { g: '买 · 卖', items: [['买', 'mǎi', 'mua', 'Không có 十 ở trên (nhớ: ít nét hơn = mua)'], ['卖', 'mài', 'bán', 'Có thêm 十 ở trên (thêm hàng để bán)']] },
    { g: '问 · 间 · 门', items: [['门', 'mén', 'cửa', 'Khung cửa rỗng'], ['问', 'wèn', 'hỏi', 'Trong cửa có miệng 口'], ['间', 'jiān', 'phòng, khoảng', 'Trong cửa có mặt trời 日']] },
    { g: '喝 · 渴', items: [['喝', 'hē', 'uống', 'Bộ Khẩu 口 (dùng miệng uống)'], ['渴', 'kě', 'khát', 'Bộ Thủy 氵 (khát cần nước)']] },
    { g: '晴 · 睛 · 请', items: [['晴', 'qíng', 'trời nắng', 'Bộ Nhật 日 (mặt trời)'], ['睛', 'jīng', 'tròng mắt', 'Bộ Mục 目 (mắt — trong 眼睛)'], ['请', 'qǐng', 'mời, xin', 'Bộ Ngôn 讠 (lời nói)']] },
    { g: '我 · 找', items: [['我', 'wǒ', 'tôi', 'Nét đầu là phẩy trên đỉnh bên trái'], ['找', 'zhǎo', 'tìm', 'Bên trái là bộ Thủ 扌 (dùng tay tìm)']] },
    { g: '午 · 牛', items: [['午', 'wǔ', 'trưa', 'Nét sổ KHÔNG thò lên trên nét ngang đầu'], ['牛', 'niú', 'bò', 'Nét sổ THÒ lên trên như sừng bò']] },
    { g: '少 · 小', items: [['小', 'xiǎo', 'nhỏ', 'Nét giữa có móc, hai chấm đối xứng'], ['少', 'shǎo', 'ít', 'Có thêm nét phẩy dài cắt xuống dưới']] },
    { g: '几 · 儿', items: [['几', 'jǐ', 'mấy', 'Hai nét nối liền góc trên'], ['儿', 'ér', 'con, nhi', 'Hai nét tách rời nhau']] },
    { g: '去 · 会', items: [['去', 'qù', 'đi', 'Trên là chữ 土 (đất)'], ['会', 'huì', 'biết, sẽ', 'Trên là chữ 人 (mái che)']] },
    { g: '进 · 近 · 远 · 还', items: [['进', 'jìn', 'vào', 'Bộ 辶 + 井 (cổng)'], ['近', 'jìn', 'gần', 'Bộ 辶 + 斤 (cận)'], ['远', 'yuǎn', 'xa', 'Bộ 辶 + 元 (viễn)'], ['还', 'hái', 'vẫn, còn', 'Bộ 辶 + 不']] },
    { g: '坐 · 做', items: [['坐', 'zuò', 'ngồi / đi xe', 'Hai người 人人 trên đất 土'], ['做', 'zuò', 'làm', 'Bộ Nhân đứng 亻 + 故']] },
    { g: '妈 · 吗 · 马', items: [['马', 'mǎ', 'ngựa', 'Đứng một mình'], ['妈', 'mā', 'mẹ', 'Thêm bộ Nữ 女 bên trái'], ['吗', 'ma', 'không? (hỏi)', 'Thêm bộ Khẩu 口 bên trái']] },
    { g: '他 · 她 · 它', items: [['他', 'tā', 'anh ấy', 'Bộ Nhân 亻 (nam / người chung)'], ['她', 'tā', 'cô ấy', 'Bộ Nữ 女 (phụ nữ)'], ['它', 'tā', 'nó', 'Bộ Miên 宀 (vật / con vật)']] }
  ];

  // 7. Chữ đa âm (多音字) quan trọng trong HSK 1–2
  const POLYPHONES = [
    { ch: '还', readings: [['hái', 'vẫn, còn', '他还在睡觉。', 'Tā hái zài shuìjiào.', 'Anh ấy vẫn đang ngủ.'], ['huán', 'trả lại', '我还你书。', 'Wǒ huán nǐ shū.', 'Mình trả bạn quyển sách.']] },
    { ch: '长', readings: [['cháng', 'dài', '这个电影很长。', 'Zhège diànyǐng hěn cháng.', 'Bộ phim này rất dài.'], ['zhǎng', 'lớn lên, trưởng', '她长大了。', 'Tā zhǎngdà le.', 'Cô bé lớn rồi.']] },
    { ch: '觉', readings: [['jiào', 'giấc ngủ (trong 睡觉)', '我十一点睡觉。', 'Wǒ shíyī diǎn shuìjiào.', 'Tôi ngủ lúc 11 giờ.'], ['jué', 'cảm thấy (trong 觉得)', '我觉得很好吃。', 'Wǒ juéde hěn hǎochī.', 'Tôi thấy rất ngon.']] },
    { ch: '都', readings: [['dōu', 'đều', '我们都是学生。', 'Wǒmen dōu shì xuésheng.', 'Chúng tôi đều là học sinh.'], ['dū', 'đô thị, thủ đô', '首都北京', 'Shǒudū Běijīng', 'Thủ đô Bắc Kinh']] },
    { ch: '得', readings: [['de', 'trợ từ bổ ngữ', '他跑得很快。', 'Tā pǎo de hěn kuài.', 'Anh ấy chạy rất nhanh.'], ['děi', 'phải (cần thiết)', '我得走了。', 'Wǒ děi zǒu le.', 'Tôi phải đi rồi.']] },
    { ch: '了', readings: [['le', 'rồi (trợ từ)', '下雨了。', 'Xià yǔ le.', 'Trời mưa rồi.'], ['liǎo', 'xong, nổi (bổ ngữ khả năng)', '吃不了。', 'Chī bù liǎo.', 'Ăn không hết nổi.']] },
    { ch: '着', readings: [['zhe', 'đang (trạng thái)', '门开着。', 'Mén kāi zhe.', 'Cửa đang mở.'], ['zháo', 'trúng, vội (trong 着急)', '你别着急。', 'Nǐ bié zháojí.', 'Bạn đừng vội.']] },
    { ch: '少', readings: [['shǎo', 'ít', '今天人很少。', 'Jīntiān rén hěn shǎo.', 'Hôm nay rất ít người.'], ['shào', 'trẻ tuổi', '少年', 'shàonián', 'Thiếu niên']] }
  ];

  // 8. 5 Chủ điểm Ngữ pháp HSK 1–2 thiết yếu bổ sung (khớp cấu trúc D.grammar + X.GX + Guide.grammarTips)
  const EXTRA_GRAMMAR = [
    {
      g: { lv: 1, t: 'Câu hỏi chính phản (V不V)', s: 'Chủ ngữ + V/Adj + 不 + V/Adj (+ O)？ | 有没有 + O？', d: 'Ghép dạng khẳng định và phủ định của động từ/tính từ để hỏi có hay không. Không thêm 吗 ở cuối câu.', ex: [['你是不是学生？', 'Nǐ shì bú shì xuésheng?', 'Bạn có phải học sinh không?'], ['你今天忙不忙？', 'Nǐ jīntiān máng bù máng?', 'Hôm nay bạn có bận không?'], ['你有没有汉语书？', 'Nǐ yǒu méi yǒu Hànyǔ shū?', 'Bạn có sách tiếng Hán không?']] },
      gx: ['Giống kiểu hỏi “có … không?” của tiếng Việt; lưu ý phủ định của 有 luôn là 有没有, không nói 有不有.', [['你去不去学校吗？', '你去不去学校？', 'Câu chính phản đã mang nghĩa hỏi, tuyệt đối không thêm 吗.'], ['你有不有时间？', '你有没有时间？', 'Động từ 有 dùng 没有 để tạo câu chính phản.']]],
      tip: ['Hỏi trực tiếp bằng cặp khẳng định – phủ định', 'Câu hỏi chính phản rất phổ biến trong giao tiếp tự nhiên thay cho câu có 吗.', 'Đổi “你是老师吗？” thành “你是不是老师？”.']
    },
    {
      g: { lv: 2, t: 'Câu lựa chọn với 还是 và 或者', s: 'A + 还是 + B？(câu hỏi) | A + 或者 + B (câu kể)', d: 'Cả hai đều nghĩa là “hoặc / hay là”, nhưng 还是 dùng trong câu hỏi lựa chọn, còn 或者 dùng trong câu trần thuật.', ex: [['你喝茶还是喝咖啡？', 'Nǐ hē chá háishi hē kāfēi?', 'Bạn uống trà hay uống cà phê?'], ['你喜欢红的还是白的？', 'Nǐ xǐhuan hóng de háishi bái de?', 'Bạn thích cái đỏ hay cái trắng?']] },
      gx: ['Tiếng Việt đều có thể nói “hay/hoặc”, nhưng tiếng Trung phân tách chặt: hỏi dùng 还是, kể dùng 或者.', [['你喝茶或者喝咖啡？', '你喝茶还是喝咖啡？', 'Trong câu hỏi lựa chọn phải dùng 还是.'], ['你喝茶还是喝咖啡吗？', '你喝茶还是喝咖啡？', 'Câu có 还是 không thêm 吗.']]],
      tip: ['Đưa ra hai phương án để chọn', 'Dùng 还是 nối hai lựa chọn trong câu hỏi. Câu trả lời chỉ cần chọn một phương án.', 'Hỏi bạn muốn ăn cơm hay ăn mì bằng 还是.']
    },
    {
      g: { lv: 2, t: 'Bổ ngữ thời lượng (时量补语)', s: 'V + (了) + thời lượng + (的) + O | V + O + V + 了 + thời lượng', d: 'Diễn tả hành động kéo dài bao lâu. Thời lượng đặt SAU động từ. Nếu là động từ ly hợp (睡觉, 跑步), đặt thời lượng vào giữa.', ex: [['我每天学习两个小时汉语。', 'Wǒ měitiān xuéxí liǎng ge xiǎoshí Hànyǔ.', 'Mỗi ngày tôi học tiếng Hán hai tiếng.'], ['他睡了八个小时觉。', 'Tā shuì le bā ge xiǎoshí jiào.', 'Anh ấy đã ngủ tám tiếng.']] },
      gx: ['Khác với tiếng Việt (“Tôi ngủ 8 tiếng” đôi khi để cuối câu): với động từ ly hợp như 睡觉, 跑步, 游泳 phải tách ra đặt thời lượng ở giữa.', [['我睡觉了八个小时。', '我睡了八个小时觉。', '睡觉 là động từ ly hợp, đặt 八个小时 vào giữa 睡 và 觉.'], ['我两个小时学习汉语。', '我学习了两个小时汉语。', 'Khoảng thời gian kéo dài đứng sau động từ, không đứng trước như mốc thời điểm.']]],
      tip: ['Nói một việc kéo dài bao lâu', 'Phân biệt mốc thời điểm (đứng trước động từ: 八点学习) với thời lượng kéo dài (đứng sau động từ: 学习两个小时).', 'Nói hôm qua bạn ngủ mấy tiếng và học tiếng Hán bao lâu.']
    },
    {
      g: { lv: 2, t: 'So sánh ngang bằng 跟…一样', s: 'A + 跟 + B + 一样 (+ tính từ) | A + 跟 + B + 不一样', d: 'Diễn tả A giống B (hoặc giống nhau ở đặc điểm nào đó). Có thể thay 跟 bằng 和.', ex: [['我和哥哥一样高。', 'Wǒ hé gēge yíyàng gāo.', 'Tôi cao bằng anh trai.'], ['这件衣服和那件一样贵。', 'Zhè jiàn yīfu hé nà jiàn yíyàng guì.', 'Chiếc áo này đắt ngang chiếc kia.']] },
      gx: ['Tiếng Việt nói “cao bằng anh trai” (tính từ đứng trước); tiếng Trung đặt 一样 TRƯỚC tính từ (一样高).', [['我和哥哥高一样。', '我和哥哥一样高。', '一样 đứng trước tính từ.']]],
      tip: ['Nói hai người/vật giống nhau hoặc ngang bằng', 'Dùng A 和/跟 B 一样 + tính từ để nói ngang bằng, phủ định dùng 不一样.', 'So sánh giá hai quả táo hoặc chiều cao của hai người bạn.']
    },
    {
      g: { lv: 2, t: 'Phân biệt 3 cấu trúc quá khứ: 了 · 过 · 是…的', s: 'V + 了 (đã xảy ra) | V + 过 (đã từng) | 是…V…的 (nhấn chi tiết)', d: 'Ba mẫu quá khứ dễ nhầm nhất ở HSK 2: 了 nhấn vào sự việc đã hoàn thành; 过 nhấn vào trải nghiệm đã từng có; 是…的 nhấn mạnh thời gian/địa điểm/cách thức của việc đã biết.', ex: [['我昨天去了北京。', 'Wǒ zuótiān qù le Běijīng.', 'Hôm qua tôi đã đi Bắc Kinh (kể sự việc).'], ['我去过北京。', 'Wǒ qùguo Běijīng.', 'Tôi từng đến Bắc Kinh (kinh nghiệm).'], ['我是坐飞机去北京的。', 'Wǒ shì zuò fēijī qù Běijīng de.', 'Tôi đến Bắc Kinh BẰNG MÁY BAY (nhấn cách thức).']] },
      gx: ['Tiếng Việt thường dùng chung chữ “đã”; tiếng Trung phân rõ mục đích nói để chọn 了, 过 hay 是…的.', [['我是昨天去了北京。', '我是昨天去北京的。', 'Đã dùng 是…的 để nhấn thời điểm thì không dùng 了.'], ['我没去过了北京。', '我没去过北京。', 'Không ghép 没 với 了; giữ nguyên 过 sau động từ.']]],
      tip: ['Chọn đúng mẫu nói về việc đã qua', 'Hỏi xem bạn muốn kể sự việc (了), khoe trải nghiệm (过), hay làm rõ chi tiết khi nào/bằng gì (是…的).', 'Đặt 3 câu với 去北京 dùng lần lượt 了, 过 và 是…的.']
    }
  ];

  // 9. Góc văn hóa giao tiếp (30 giây) cho đủ 24 bài học theo chủ đề
  const CULTURE_NOTES = [
    'Người Trung Quốc đặt HỌ trước TÊN (王明 = họ Vương, tên Minh). Khi mới gặp người lớn tuổi hơn, dùng 您好 (Nín hǎo) thay cho 你好 để tỏ sự kính trọng.',
    'Khi gọi thầy cô hoặc sếp, luôn đặt HỌ TRƯỚC chức danh: 王老师 (Thầy Vương), 李医生 (Bác sĩ Lý) — tuyệt đối không nói ngược là 老师王.',
    'Từ 口 (khẩu = miệng) là lượng từ truyền thống để đếm số người trong gia đình (三口人), xuất phát từ ý “mấy miệng ăn trong nhà”.',
    'Hỏi tuổi cần tinh tế: với trẻ em dưới 10 tuổi dùng 几岁; với bạn bè/người trẻ dùng 多大; với người lớn tuổi dùng 您多大年纪了 để lịch sự.',
    'Khi nhận đồ từ người lớn tuổi hoặc đưa đồ lịch sự, người Trung Quốc thường đưa bằng hai tay và nói 请 (mời) hoặc 谢谢 (cảm ơn).',
    'Người miền Bắc Trung Quốc rất hay dùng âm nhi hóa 儿 (哪儿 nǎr, 这儿 zhèr), còn người miền Nam/Đài Loan lại thích dùng 哪里 (nǎlǐ), 这里 (zhèlǐ) — cả hai đều đúng chuẩn.',
    'Trong lịch hẹn, người Trung Quốc luôn nói từ LỚN đến NHỎ (ngày → buổi → giờ): 明天上午八点, tránh nói ngược kiểu “8 giờ sáng mai”.',
    'Mời trà là nét văn hóa hiếu khách lâu đời. Khi từ chối lời mời, hãy luôn bắt đầu bằng 谢谢 (cảm ơn) trước khi nói 不想喝 để giữ phép lịch sự.',
    'Ở Trung Quốc ngày nay, đơn vị tiền nói là 块 (kuài), viết trên bảng giá là 元 (yuán). Khi thanh toán ở quán thường dùng QR code (扫码 sǎomǎ) thay cho tiền mặt.',
    'Hỏi thăm thời tiết hoặc hỏi “你吃了吗？” (Bạn ăn cơm chưa?) là cách bắt chuyện rất quen thuộc của người Trung Quốc, không nhất thiết là đang mời ăn cơm.',
    'Ở Trung Quốc đại lục, gọi taxi thường nói 打车 (dǎchē) hoặc 坐出租车. Ga tàu cao tốc (高铁站) thường rất rộng nên cần có mặt sớm ít nhất 30 phút.',
    'Khi muốn rủ ai cùng làm gì mà không quá ép buộc, thêm trợ từ 吧 (ba) ở cuối câu (一起去吧!) sẽ nghe thân thiện và mềm mại hơn nhiều.',
    'Khi nghe điện thoại, người Trung Quốc mở đầu bằng 喂 (Wèi — A lô). Nếu gọi nhầm hoặc làm phiền ai, hãy mở lời bằng 不好意思 (Bù hǎoyìsi — ngại quá/xin lỗi).',
    'Bắc Kinh là thủ đô và là nơi chuẩn hóa âm Phổ thông (普通话). Khi khen ai nói tiếng Trung hay, người bản xứ hay khiêm tốn đáp 哪里哪里 (đâu có đâu có).',
    'Khi hỏi đường người lạ ở Trung Quốc, luôn mở đầu bằng 请问 (Qǐngwèn — xin hỏi). Nhiều người chỉ đường theo hướng Đông-Tây-Nam-Bắc (往北走) thay vì trái-phải.',
    'Ở chợ hoặc cửa hàng nhỏ có thể trả giá nhẹ nhàng bằng câu 便宜一点儿吧 (rẻ hơn chút đi), nhưng ở siêu thị và trung tâm thương mại giá đều niêm yết cố định.',
    'Người Trung Quốc rất chuộng tập thể dục buổi sáng (晨练) ở công viên — chạy bộ, thái cực quyền, nhảy quảng trường — nên câu chuyện về 跑步 rất gần gũi.',
    'Trong lớp học hoặc văn phòng, câu 辛苦了 (bạn vất vả rồi) và 休息一下吧 (nghỉ chút đi) thường dùng để quan tâm đồng nghiệp/bạn học sau khi làm xong việc.',
    'Trong tiếng Trung hiện đại, cặp 因为…所以… thường dùng đủ cả hai vế trong văn viết và đề thi HSK, còn khi nói nhanh có thể lược bớt 因为.',
    'Giống tiếng Việt, 虽然…但是… đi thành cặp. Lưu ý: tiếng Trung KHÔNG dùng cùng lúc 但是 với 所以, và đừng bỏ rơi 但是 khi viết bài thi HSK 2.',
    'Khi hẹn đón nhau ở sân bay/ga tàu đông người, tả màu áo (穿着黑衣服) hoặc mốc cố định (门旁边) là cách tìm nhau nhanh và tự nhiên nhất.',
    'Vé tàu cao tốc ở Trung Quốc gắn liền với hộ chiếu/CCCD (đặt trên điện thoại), không cần in vé giấy. Cổng kiểm vé thường đóng trước giờ tàu chạy 5 phút.',
    'Nhờ vả bằng 可以帮我…一下吗？ (có thể giúp tôi … một chút không?) nghe lịch sự và dễ được nhận lời hơn nhiều so với câu mệnh lệnh trực tiếp.',
    'Văn hóa tặng quà Trung Quốc tránh tặng đồng hồ treo tường (送钟 đồng âm với “đưa tang”) hoặc số 4 (四 đồng âm với “tử”); sách, trà, hoa quả là những món quà rất được yêu thích.'
  ];

  // 10. Kho câu ví dụ mở rộng (tăng mạnh độ đa dạng, không bao giờ lặp trong đề thi thử)
  const MORE_SENTENCES = `你 好 ， 请 问 你 贵 姓 ？|Nǐ hǎo, qǐngwèn nǐ guì xìng?|Chào bạn, xin hỏi bạn họ gì?|1
我 爸爸 是 医生 ， 他 很 忙 。|Wǒ bàba shì yīshēng, tā hěn máng.|Bố tôi là bác sĩ, ông ấy rất bận.|1
妈妈 在 厨房 做 米饭 。|Māma zài chúfáng zuò mǐfàn.|Mẹ đang nấu cơm trong bếp.|1
他 的 儿子 今年 六 岁 了 。|Tā de érzi jīnnián liù suì le.|Con trai anh ấy năm nay sáu tuổi rồi.|1
我 朋友 的 猫 很 漂亮 。|Wǒ péngyou de māo hěn piàoliang.|Con mèo của bạn tôi rất xinh đẹp.|1
这 个 苹果 很 大 ， 也 很 好 吃 。|Zhège píngguǒ hěn dà, yě hěn hǎochī.|Quả táo này rất to, cũng rất ngon.|1
我 不 喜欢 喝 茶 ， 我 喜欢 喝 水 。|Wǒ bù xǐhuan hē chá, wǒ xǐhuan hē shuǐ.|Tôi không thích uống trà, tôi thích uống nước.|1
今天 下午 我 去 商店 买 衣服 。|Jīntiān xiàwǔ wǒ qù shāngdiàn mǎi yīfu.|Chiều nay tôi đi cửa hàng mua quần áo.|1
明天 上午 九 点 我 在 学校 见 你 。|Míngtiān shàngwǔ jiǔ diǎn wǒ zài xuéxiào jiàn nǐ.|Sáng mai chín giờ tôi gặp bạn ở trường.|1
对不起 ， 我 昨天 没 去 看 你 。|Duìbuqǐ, wǒ zuótiān méi qù kàn nǐ.|Xin lỗi, hôm qua tôi đã không đi thăm bạn.|1
没关系 ， 你 明天 再 来 吧 。|Méi guānxi, nǐ míngtiān zài lái ba.|Không sao, ngày mai bạn lại đến nhé.|1
我 认识 李 老师 ， 他 教 汉语 。|Wǒ rènshi Lǐ lǎoshī, tā jiāo Hànyǔ.|Tôi quen thầy Lý, thầy dạy tiếng Hán.|1
这 个 汉字 我 会 读 ， 不 会 写 。|Zhège Hànzì wǒ huì dú, bú huì xiě.|Chữ Hán này tôi biết đọc, không biết viết.|1
椅子 上 有 两 本 汉语 书 。|Yǐzi shang yǒu liǎng běn Hànyǔ shū.|Trên ghế có hai quyển sách tiếng Hán.|1
小 狗 在 桌子 下面 睡觉 。|Xiǎo gǒu zài zhuōzi xiàmiàn shuìjiào.|Chú chó nhỏ đang ngủ dưới gầm bàn.|1
我 家 前面 有 一 个 饭店 。|Wǒ jiā qiánmiàn yǒu yí ge fàndiàn.|Phía trước nhà tôi có một nhà hàng.|1
医院 在 火车站 后面 ， 不 远 。|Yīyuàn zài huǒchēzhàn hòumiàn, bù yuǎn.|Bệnh viện ở phía sau ga tàu, không xa.|1
我 昨天 买 了 一 个 新 电脑 。|Wǒ zuótiān mǎi le yí ge xīn diànnǎo.|Hôm qua tôi đã mua một chiếc máy tính mới.|1
晚上 八 点 我 在 家 看 电视 。|Wǎnshang bā diǎn wǒ zài jiā kàn diànshì.|Tám giờ tối tôi xem ti vi ở nhà.|1
她 昨天 晚上 十 点 睡觉 了 。|Tā zuótiān wǎnshang shí diǎn shuìjiào le.|Tối qua cô ấy đã đi ngủ lúc mười giờ.|1
星期天 我们 一起 去 看 电影 吧 。|Xīngqītiān wǒmen yìqǐ qù kàn diànyǐng ba.|Chủ nhật chúng mình cùng đi xem phim nhé.|1
你 什么 时候 给 妈妈 打电话 ？|Nǐ shénme shíhou gěi māma dǎ diànhuà?|Khi nào bạn gọi điện cho mẹ?|1
请 坐 ， 你 想 喝 点儿 什么 ？|Qǐng zuò, nǐ xiǎng hē diǎnr shénme?|Mời ngồi, bạn muốn uống chút gì?|1
谢谢 你 的 苹果 ， 太 好 吃 了 ！|Xièxie nǐ de píngguǒ, tài hǎochī le!|Cảm ơn quả táo của bạn, ngon quá!|1
不客气 ， 你 多 吃 一点儿 。|Bú kèqi, nǐ duō chī yìdiǎnr.|Không có gì, bạn ăn thêm một chút đi.|1
我 坐 出租车 去 医院 看 朋友 。|Wǒ zuò chūzūchē qù yīyuàn kàn péngyou.|Tôi đi taxi đến bệnh viện thăm bạn.|1
他 不 会 开车 ， 每天 坐 公共汽车 。|Tā bú huì kāichē, měitiān zuò gōnggòng qìchē.|Anh ấy không biết lái xe, ngày nào cũng đi xe buýt.|1
今天 是 五 月 二 十 号 星期四 。|Jīntiān shì wǔ yuè èrshí hào xīngqīsì.|Hôm nay là thứ Năm ngày 20 tháng 5.|1
我 的 手机 在 桌子 上 ， 书 在 椅子 上 。|Wǒ de shǒujī zài zhuōzi shang, shū zài yǐzi shang.|Điện thoại của tôi ở trên bàn, sách ở trên ghế.|1
现在 太 晚 了 ， 我 要 回 家 了 。|Xiànzài tài wǎn le, wǒ yào huí jiā le.|Bây giờ muộn quá rồi, tôi phải về nhà đây.|1
她 的 衣服 很 少 ， 但是 都 很 漂亮 。|Tā de yīfu hěn shǎo, dànshì dōu hěn piàoliang.|Quần áo của cô ấy rất ít, nhưng cái nào cũng đẹp.|1
我 能 在 这儿 坐 一会 吗 ？|Wǒ néng zài zhèr zuò yíhuì ma?|Tôi có thể ngồi đây một lát không?|1
你 看见 我 的 杯子 了 吗 ？|Nǐ kànjiàn wǒ de bēizi le ma?|Bạn có nhìn thấy cái cốc của tôi không?|1
我 每天 早上 七 点 吃 鸡蛋 ， 喝 牛奶 。|Wǒ měitiān zǎoshang qī diǎn chī jīdàn, hē niúnǎi.|Sáng nào lúc bảy giờ tôi cũng ăn trứng và uống sữa.|2
服务员 ， 请 给 我 两 碗 面条 和 一 杯 咖啡 。|Fúwùyuán, qǐng gěi wǒ liǎng wǎn miàntiáo hé yì bēi kāfēi.|Phục vụ ơi, cho tôi hai bát mì và một cốc cà phê.|2
这 家 宾馆 的 房间 很 大 ， 也 很 干净 。|Zhè jiā bīnguǎn de fángjiān hěn dà, yě hěn gānjìng.|Phòng của khách sạn này rất rộng, cũng rất sạch.|2
你 昨天 为什么 没 来 上课 ？|Nǐ zuótiān wèi shénme méi lái shàngkè?|Hôm qua sao bạn không đến lớp?|2
因为 我 生病 了 ， 所以 在 家 休息 。|Yīnwèi wǒ shēngbìng le, suǒyǐ zài jiā xiūxi.|Vì tôi bị ốm nên ở nhà nghỉ ngơi.|2
医生 让 我 每天 吃 三 次 药 ， 多 喝 水 。|Yīshēng ràng wǒ měitiān chī sān cì yào, duō hē shuǐ.|Bác sĩ bảo tôi mỗi ngày uống thuốc ba lần, uống nhiều nước.|2
这 件 红色 的 衣服 比 那 件 白色 的 贵 一百 块 。|Zhè jiàn hóngsè de yīfu bǐ nà jiàn báisè de guì yìbǎi kuài.|Chiếc áo đỏ này đắt hơn chiếc trắng kia 100 tệ.|2
西瓜 很 便宜 ， 三 块 钱 一 斤 。|Xīguā hěn piányi, sān kuài qián yì jīn.|Dưa hấu rất rẻ, ba tệ một cân.|2
我 哥哥 比 我 高 ， 他 喜欢 打篮球 。|Wǒ gēge bǐ wǒ gāo, tā xǐhuan dǎ lánqiú.|Anh trai cao hơn tôi, anh ấy thích chơi bóng rổ.|2
妹妹 每天 晚上 都 跳舞 ， 跳 得 非常 好 。|Mèimei měitiān wǎnshang dōu tiàowǔ, tiào de fēicháng hǎo.|Em gái tối nào cũng nhảy múa, nhảy rất đẹp.|2
姐姐 唱歌 唱 得 很 好 听 ， 大家 都 喜欢 。|Jiějie chànggē chàng de hěn hǎotīng, dàjiā dōu xǐhuan.|Chị gái hát rất hay, mọi người đều thích.|2
我 弟弟 每天 早上 跑步 半 个 小时 。|Wǒ dìdi měitiān zǎoshang pǎobù bàn ge xiǎoshí.|Em trai tôi sáng nào cũng chạy bộ nửa tiếng.|2
学校 离 我 家 不 远 ， 骑 自行车 十 分钟 就 到 。|Xuéxiào lí wǒ jiā bù yuǎn, qí zìxíngchē shí fēnzhōng jiù dào.|Trường cách nhà tôi không xa, đạp xe mười phút là tới.|2
从 机场 到 宾馆 坐 出租车 要 四十 分钟 。|Cóng jīchǎng dào bīnguǎng zuò chūzūchē yào sìshí fēnzhōng.|Từ sân bay đến khách sạn đi taxi mất 40 phút.|2
别 说话 了 ， 老师 已经 进 教室 了 。|Bié shuōhuà le, lǎoshī yǐjīng jìn jiàoshì le.|Đừng nói chuyện nữa, thầy giáo đã vào lớp rồi.|2
别 玩 手机 了 ， 明天 就 要 考试 了 ！|Bié wán shǒujī le, míngtiān jiù yào kǎoshì le!|Đừng nghịch điện thoại nữa, ngày mai thi rồi đấy!|2
我 已经 准备 好 了 ， 明天 坐 飞机 去 旅游 。|Wǒ yǐjīng zhǔnbèi hǎo le, míngtiān zuò fēijī qù lǚyóu.|Tôi đã chuẩn bị xong rồi, ngày mai đi máy bay du lịch.|2
火车 票 我 已经 买 好 了 ， 是 早上 八 点 的 。|Huǒchē piào wǒ yǐjīng mǎi hǎo le, shì zǎoshang bā diǎn de.|Vé tàu tôi đã mua xong rồi, chuyến tám giờ sáng.|2
这 道 题 太 难 了 ， 我 没 听 懂 。|Zhè dào tí tài nán le, wǒ méi tīng dǒng.|Câu này khó quá, tôi nghe không hiểu.|2
请 您 再 说 一 次 ， 说 慢 一点儿 。|Qǐng nín zài shuō yí cì, shuō màn yìdiǎnr.|Xin ngài nói lại một lần nữa, nói chậm một chút.|2
我 帮 你 找 到 那 支 铅笔 了 。|Wǒ bāng nǐ zhǎo dào nà zhī qiānbǐ le.|Mình tìm thấy cây bút chì đó giúp bạn rồi.|2
虽然 今天 是 阴天 ， 但是 一点儿 也 不 冷 。|Suīrán jīntiān shì yīntiān, dànshì yìdiǎnr yě bù lěng.|Tuy hôm nay trời râm nhưng chẳng lạnh chút nào.|2
外面 下 雪 了 ， 多 穿 一 件 衣服 吧 。|Wàimiàn xià xuě le, duō chuān yí jiàn yīfu ba.|Bên ngoài tuyết rơi rồi, mặc thêm một chiếc áo đi.|2
希望 明天 是 晴天 ， 我们 去 公园 玩 。|Xīwàng míngtiān shì qíngtiān, wǒmen qù gōngyuán wán.|Hy vọng ngày mai trời nắng, chúng mình đi công viên chơi.|2
我 丈夫 正在 房间 里 看 报纸 呢 。|Wǒ zhàngfu zhèngzài fángjiān li kàn bàozhǐ ne.|Chồng tôi đang đọc báo trong phòng.|2
她 妻子 在 外面 洗 衣服 呢 。|Tā qīzi zài wàimiàn xǐ yīfu ne.|Vợ anh ấy đang giặt quần áo bên ngoài.|2
门口 站 着 一 个 穿 黑 衣服 的 男人 。|Ménkǒu zhàn zhe yí ge chuān hēi yīfu de nánrén.|Ở cửa đang có một người đàn ông mặc áo đen đứng.|2
桌子 上 放 着 一 块 白色 的 手表 。|Zhuōzi shang fàng zhe yí kuài báisè de shǒubiǎo.|Trên bàn đang đặt một chiếc đồng hồ màu trắng.|2
你 知道 这 个 词 是 什么 意思 吗 ？|Nǐ zhīdào zhège cí shì shénme yìsi ma?|Bạn có biết từ này nghĩa là gì không?|2
我 帮 你 介绍 一下 ， 这 是 我 的 新 同学 。|Wǒ bāng nǐ jièshào yíxià, zhè shì wǒ de xīn tóngxué.|Để mình giới thiệu một chút, đây là bạn học mới của mình.|2
谢谢 你 送 我 这 本 书 ， 我 非常 喜欢 ！|Xièxie nǐ sòng wǒ zhè běn shū, wǒ fēicháng xǐhuan!|Cảm ơn bạn tặng mình quyển sách này, mình thích lắm!|2
今年 是 我 第一 次 来 中国 旅游 。|Jīnnián shì wǒ dì-yī cì lái Zhōngguó lǚyóu.|Năm nay là lần đầu tiên tôi đến Trung Quốc du lịch.|2
商店 在 左边 ， 银行 在 右边 ， 往 前 走 就 到 。|Shāngdiàn zài zuǒbian, yínháng zài yòubian, wǎng qián zǒu jiù dào.|Cửa hàng ở bên trái, ngân hàng ở bên phải, đi thẳng là tới.|2
我 昨天 晚上 睡 了 九 个 小时 觉 ， 今天 很 精神 。|Wǒ zuótiān wǎnshang shuì le jiǔ ge xiǎoshí jiào, jīntiān hěn jīngshén.|Tối qua tôi ngủ 9 tiếng, hôm nay rất tỉnh táo.|2
你 喝 牛奶 还是 喝 咖啡 ？|Nǐ hē niúnǎi háishi hē kāfēi?|Bạn uống sữa hay uống cà phê?|2
这 件 衣服 和 那 件 一样 漂亮 ， 但是 便宜 很多 。|Zhè jiàn yīfu hé nà jiàn yíyàng piàoliang, dànshì piányi hěn duō.|Chiếc áo này đẹp ngang chiếc kia nhưng rẻ hơn nhiều.|2
我 没 吃 过 羊肉 ， 不 知道 好不好吃 。|Wǒ méi chī guo yángròu, bù zhīdào hǎobùhǎochī.|Tôi chưa từng ăn thịt cừu, không biết có ngon không.|2
大家 都 笑 了 ， 因为 他 说 得 太 有意思 了 。|Dàjiā dōu xiào le, yīnwèi tā shuō de tài yǒuyìsi le.|Mọi người đều cười vì anh ấy nói thú vị quá.|2
爸爸 告诉 我 ， 做 事情 不 要 太 着急 。|Bàba gàosu wǒ, zuò shìqing bú yào tài zháojí.|Bố bảo tôi làm việc đừng quá nóng vội.|2
请 回答 第 二 个 问题 ， 第 一 个 我 已经 写 完 了 。|Qǐng huídá dì-èr ge wèntí, dì-yī ge wǒ yǐjīng xiě wán le.|Xin trả lời câu hỏi thứ hai, câu thứ nhất tôi đã viết xong rồi.|2`;

  // Sửa typo nhỏ trước khi parse: bīnguǎng -> bīnguǎn
  const EXTRA_SENTENCES = MORE_SENTENCES.replace('bīnguǎng', 'bīnguǎn').trim().split('\n').map(r => {
    const [z, p, v, l] = r.split('|');
    return { t: z.split(' '), z: z.replace(/ /g, ''), p, v, lv: +l };
  });

  // 11. Kho Hỏi-Đáp (QA) mở rộng cho cả HSK 1 và HSK 2
  const MORE_QA = `你爸爸做什么工作？|Nǐ bàba zuò shénme gōngzuò?|Bố bạn làm nghề gì?|他是医生，在医院工作。|Tā shì yīshēng, zài yīyuàn gōngzuò.|Bố mình là bác sĩ, làm ở bệnh viện.|1
你家有几口人？|Nǐ jiā yǒu jǐ kǒu rén?|Nhà bạn có mấy người?|我家有四口人。|Wǒ jiā yǒu sì kǒu rén.|Nhà mình có bốn người.|1
桌子上面有什么？|Zhuōzi shàngmiàn yǒu shénme?|Trên bàn có gì?|有一本书和一个杯子。|Yǒu yì běn shū hé yí ge bēizi.|Có một quyển sách và một cái cốc.|1
你的猫在哪儿？|Nǐ de māo zài nǎr?|Con mèo của bạn ở đâu?|它在椅子下面。|Tā zài yǐzi xiàmiàn.|Nó ở dưới cái ghế.|1
昨天你去商店了吗？|Zuótiān nǐ qù shāngdiàn le ma?|Hôm qua bạn có đi cửa hàng không?|没去，我昨天在家看书了。|Méi qù, wǒ zuótiān zài jiā kàn shū le.|Không đi, hôm qua mình ở nhà đọc sách.|1
你中午吃什么？|Nǐ zhōngwǔ chī shénme?|Trưa bạn ăn gì?|我吃米饭和菜。|Wǒ chī mǐfàn hé cài.|Mình ăn cơm và thức ăn.|1
谢谢你帮助我！|Xièxie nǐ bāngzhù wǒ!|Cảm ơn bạn đã giúp mình!|不客气！|Bú kèqi!|Không có gì!|1
对不起，我来晚了。|Duìbuqǐ, wǒ lái wǎn le.|Xin lỗi, mình đến muộn rồi.|没关系，请坐。|Méi guānxi, qǐng zuò.|Không sao, mời ngồi.|1
这个字怎么读？|Zhège zì zěnme dú?|Chữ này đọc thế nào?|这个字读好。|Zhège zì dú hǎo.|Chữ này đọc là “hǎo” (tốt).|1
你晚上几点睡觉？|Nǐ wǎnshang jǐ diǎn shuìjiào?|Tối bạn mấy giờ đi ngủ?|我晚上十一点睡觉。|Wǒ wǎnshang shíyī diǎn shuìjiào.|Tôi ngủ lúc mười một giờ tối.|1
今天天气热不热？|Jīntiān tiānqì rè bú rè?|Thời tiết hôm nay có nóng không?|不热，今天很冷。|Bú rè, jīntiān hěn lěng.|Không nóng, hôm nay rất lạnh.|1
火车站在哪儿？|Huǒchēzhàn zài nǎr?|Ga tàu hỏa ở đâu?|在商店后面。|Zài shāngdiàn hòumiàn.|Ở phía sau cửa hàng.|1
你明天去北京吗？|Nǐ míngtiān qù Běijīng ma?|Mai bạn đi Bắc Kinh à?|对，我明天坐飞机去。|Duì, wǒ míngtiān zuò fēijī qù.|Đúng, mai mình đi máy bay.|1
你想买几个苹果？|Nǐ xiǎng mǎi jǐ ge píngguǒ?|Bạn muốn mua mấy quả táo?|我买五个。|Wǒ mǎi wǔ ge.|Mình mua năm quả.|1
她是不是你的同学？|Tā shì bú shì nǐ de tóngxué?|Cô ấy có phải bạn học của bạn không?|是，我们一起学习汉语。|Shì, wǒmen yìqǐ xuéxí Hànyǔ.|Đúng, chúng mình cùng học tiếng Hán.|1
你喝茶还是喝咖啡？|Nǐ hē chá háishi hē kāfēi?|Bạn uống trà hay uống cà phê?|请给我一杯咖啡吧。|Qǐng gěi wǒ yì bēi kāfēi ba.|Cho mình một cốc cà phê nhé.|2
从你家到公司要多长时间？|Cóng nǐ jiā dào gōngsī yào duō cháng shíjiān?|Từ nhà bạn đến công ty mất bao lâu?|坐公共汽车要二十分钟。|Zuò gōnggòng qìchē yào èrshí fēnzhōng.|Đi xe buýt mất hai mươi phút.|2
你听懂老师说的话了吗？|Nǐ tīng dǒng lǎoshī shuō de huà le ma?|Bạn có nghe hiểu lời thầy nói không?|听懂了，老师说得很慢。|Tīng dǒng le, lǎoshī shuō de hěn màn.|Hiểu rồi, thầy nói rất chậm.|2
你找什么呢？|Nǐ zhǎo shénme ne?|Bạn đang tìm gì thế?|我在找我的手表。|Wǒ zài zhǎo wǒ de shǒubiǎo.|Mình đang tìm đồng hồ đeo tay.|2
你哥哥跑得快不快？|Nǐ gēge pǎo de kuài bú kuài?|Anh trai bạn chạy có nhanh không?|他跑得非常快。|Tā pǎo de fēicháng kuài.|Anh ấy chạy rất nhanh.|2
这道题你做完了吗？|Zhè dào tí nǐ zuò wán le ma?|Câu này bạn làm xong chưa?|还没做完，有点儿难。|Hái méi zuò wán, yǒudiǎnr nán.|Vẫn chưa xong, hơi khó một chút.|2
今天为什么这么冷？|Jīntiān wèi shénme zhème lěng?|Sao hôm nay lạnh thế?|因为外面下雪了。|Yīnwèi wàimiàn xià xuě le.|Vì bên ngoài tuyết rơi rồi.|2
你可以帮我拍张照片吗？|Nǐ kěyǐ bāng wǒ pāi zhāng zhàopiàn ma?|Bạn giúp mình chụp tấm ảnh được không?|当然可以，请看这儿。|Dāngrán kěyǐ, qǐng kàn zhèr.|Tất nhiên được, xin nhìn vào đây.|2
这件红的和那件白的，哪件便宜？|Zhè jiàn hóng de hé nà jiàn bái de, nǎ jiàn piányi?|Chiếc đỏ này và chiếc trắng kia, chiếc nào rẻ hơn?|红的比白的便宜二十块。|Hóng de bǐ bái de piányi èrshí kuài.|Chiếc đỏ rẻ hơn chiếc trắng hai mươi tệ.|2
明天下午你有时间吗？|Míngtiān xiàwǔ nǐ yǒu shíjiān ma?|Chiều mai bạn có rảnh không?|有时间，我们一起去游泳吧。|Yǒu shíjiān, wǒmen yìqǐ qù yóuyǒng ba.|Có rảnh, chúng mình cùng đi bơi nhé.|2
门旁边穿黑衣服的人是谁？|Mén pángbiān chuān hēi yīfu de rén shì shéi?|Người mặc áo đen đứng cạnh cửa là ai?|那是我丈夫。|Nà shì wǒ zhàngfu.|Đó là chồng tôi.|2
你去过几次北京？|Nǐ qùguo jǐ cì Běijīng?|Bạn đã đi Bắc Kinh mấy lần rồi?|我去过三次，每次都很高兴。|Wǒ qùguo sān cì, měi cì dōu hěn gāoxìng.|Tôi đi ba lần rồi, lần nào cũng vui.|2
这个药怎么吃？|Zhège yào zěnme chī?|Thuốc này uống thế nào?|每天吃两次，饭后吃。|Měitiān chī liǎng cì, fàn hòu chī.|Mỗi ngày uống hai lần, uống sau bữa ăn.|2
火车什么时候开？|Huǒchē shénme shíhou kāi?|Khi nào tàu hỏa chạy?|还有十分钟就要开了，快走吧！|Hái yǒu shí fēnzhōng jiù yào kāi le, kuài zǒu ba!|Còn 10 phút nữa là chạy rồi, đi nhanh lên!|2
你的生日是几月几号？|Nǐ de shēngrì shì jǐ yuè jǐ hào?|Sinh nhật bạn ngày mấy tháng mấy?|是九月十号。|Shì jiǔ yuè shí hào.|Là ngày 10 tháng 9.|2
你昨天晚上睡得好吗？|Nǐ zuótiān wǎnshang shuì de hǎo ma?|Tối qua bạn ngủ có ngon không?|睡得很好，睡了八个小时。|Shuì de hěn hǎo, shuì le bā ge xiǎoshí.|Ngủ rất ngon, ngủ tám tiếng liền.|2
妹妹生日，你想送她什么？|Mèimei shēngrì, nǐ xiǎng sòng tā shénme?|Sinh nhật em gái, bạn muốn tặng em ấy gì?|我想送她一件新衣服。|Wǒ xiǎng sòng tā yí jiàn xīn yīfu.|Mình muốn tặng em ấy một chiếc áo mới.|2
医院在左边还是右边？|Yīyuàn zài zuǒbian háishi yòubian?|Bệnh viện ở bên trái hay bên phải?|在左边，商店在右边。|Zài zuǒbian, shāngdiàn zài yòubian.|Ở bên trái, cửa hàng ở bên phải.|2
今天天气怎么样，适合跑步吗？|Jīntiān tiānqì zěnmeyàng, shìhé pǎobù ma?|Thời tiết hôm nay thế nào, có hợp chạy bộ không?|今天是晴天，很适合运动。|Jīntiān shì qíngtiān, hěn shìhé yùndòng.|Hôm nay trời nắng, rất hợp tập thể thao.|2
你每天学习多长时间汉语？|Nǐ měitiān xuéxí duō cháng shíjiān Hànyǔ?|Mỗi ngày bạn học tiếng Hán bao lâu?|我每天学习一个小时。|Wǒ měitiān xuéxí yí ge xiǎoshí.|Mỗi ngày mình học một tiếng.|2`;

  const EXTRA_QA = MORE_QA.trim().split('\n').map(r => {
    const a = r.split('|');
    return { q: a[0], qp: a[1], qv: a[2], a: a[3], ap: a[4], av: a[5], lv: +a[6] };
  });

  // 12. Tranh minh họa SVG gọn nhẹ cho Thi thử chuẩn HSK (không cần ảnh ngoài)
  const PIC_SVG = {
    book: '<svg viewBox="0 0 80 80"><rect x="12" y="16" width="56" height="48" rx="6" fill="#fbe8de" stroke="#bd3926" stroke-width="2.5"/><path d="M40 16v48M20 28h14M20 38h14M46 28h14M46 38h14" stroke="#bd3926" stroke-width="2.5" stroke-linecap="round"/></svg>',
    tea: '<svg viewBox="0 0 80 80"><path d="M18 32h34v18a14 14 0 0 1-14 14H32a14 14 0 0 1-14-14z" fill="#def0e7" stroke="#21665b" stroke-width="2.5"/><path d="M52 36h6a6 6 0 0 1 0 12h-6M28 24c0-4 4-4 4-8M38 24c0-4 4-4 4-8" fill="none" stroke="#21665b" stroke-width="2.5" stroke-linecap="round"/><path d="M14 66h46" stroke="#21665b" stroke-width="2.5" stroke-linecap="round"/></svg>',
    apple: '<svg viewBox="0 0 80 80"><path d="M40 24c-12-4-22 6-20 22 2 14 10 22 16 20 3-1 5-1 8 0 6 2 14-6 16-20 2-16-8-26-20-22z" fill="#ffd8d0" stroke="#c8281f" stroke-width="2.5"/><path d="M40 24c0-6 4-10 8-12M40 22c-6-6-12-4-12-4" fill="none" stroke="#1f8a4c" stroke-width="3" stroke-linecap="round"/></svg>',
    rain: '<svg viewBox="0 0 80 80"><path d="M22 44h36a10 10 0 0 0 2-20 14 14 0 0 0-27-4 11 11 0 0 0-11 24z" fill="#e5ecfa" stroke="#405e9a" stroke-width="2.5"/><path d="M26 52l-4 12M40 52l-4 12M54 52l-4 12" stroke="#1f6fc4" stroke-width="3" stroke-linecap="round"/></svg>',
    snow: '<svg viewBox="0 0 80 80"><path d="M22 42h36a10 10 0 0 0 2-20 14 14 0 0 0-27-4 11 11 0 0 0-11 24z" fill="#e5ecfa" stroke="#405e9a" stroke-width="2.5"/><g stroke="#1f6fc4" stroke-width="2.5" stroke-linecap="round"><path d="M28 52v12M23 58h10M42 54v12M37 60h10M54 52v12M49 58h10"/></g></svg>',
    sun: '<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="15" fill="#ffd43b" stroke="#d17a00" stroke-width="2.5"/><path d="M40 12v8M40 60v8M12 40h8M60 40h8M20 20l6 6M54 54l6 6M60 20l-6 6M26 54l-6 6" stroke="#d17a00" stroke-width="3" stroke-linecap="round"/></svg>',
    plane: '<svg viewBox="0 0 80 80"><path d="M12 44l56-16-24 22 4 16-12-10-10 6 2-12z" fill="#e5ecfa" stroke="#405e9a" stroke-width="2.5" stroke-linejoin="round"/></svg>',
    taxi: '<svg viewBox="0 0 80 80"><rect x="30" y="20" width="20" height="8" rx="2" fill="#ffd43b" stroke="#97601f" stroke-width="2"/><path d="M16 42l8-14h32l8 14v14H16z" fill="#fbefd1" stroke="#97601f" stroke-width="2.5" stroke-linejoin="round"/><circle cx="26" cy="58" r="6" fill="#242b2a"/><circle cx="54" cy="58" r="6" fill="#242b2a"/></svg>',
    bus: '<svg viewBox="0 0 80 80"><rect x="14" y="20" width="52" height="36" rx="6" fill="#def0e7" stroke="#21665b" stroke-width="2.5"/><path d="M14 40h52M30 20v20M50 20v20" stroke="#21665b" stroke-width="2"/><circle cx="26" cy="60" r="5" fill="#242b2a"/><circle cx="54" cy="60" r="5" fill="#242b2a"/></svg>',
    bike: '<svg viewBox="0 0 80 80"><circle cx="22" cy="54" r="12" fill="none" stroke="#bd3926" stroke-width="2.8"/><circle cx="58" cy="54" r="12" fill="none" stroke="#bd3926" stroke-width="2.8"/><path d="M22 54l16-20h14l6 20M38 34l-6-8h8M38 34l2 20H22" fill="none" stroke="#242b2a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    hospital: '<svg viewBox="0 0 80 80"><rect x="16" y="18" width="48" height="48" rx="6" fill="#fff" stroke="#c8281f" stroke-width="2.5"/><path d="M40 28v24M28 40h24" stroke="#c8281f" stroke-width="6" stroke-linecap="round"/></svg>',
    phone: '<svg viewBox="0 0 80 80"><rect x="24" y="12" width="32" height="56" rx="6" fill="#e5ecfa" stroke="#405e9a" stroke-width="2.5"/><circle cx="40" cy="60" r="2.5" fill="#405e9a"/><path d="M30 22h20" stroke="#405e9a" stroke-width="2" stroke-linecap="round"/></svg>',
    clock: '<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="26" fill="#fbefd1" stroke="#97601f" stroke-width="2.5"/><path d="M40 22v18l12 8" fill="none" stroke="#bd3926" stroke-width="3" stroke-linecap="round"/></svg>',
    cat: '<svg viewBox="0 0 80 80"><path d="M22 30l4-14 10 10h8l10-10 4 14a22 22 0 1 1-36 0z" fill="#fbefd1" stroke="#97601f" stroke-width="2.5" stroke-linejoin="round"/><circle cx="32" cy="44" r="2.5" fill="#242b2a"/><circle cx="48" cy="44" r="2.5" fill="#242b2a"/><path d="M37 50l3 3 3-3" fill="none" stroke="#bd3926" stroke-width="2" stroke-linecap="round"/></svg>',
    dog: '<svg viewBox="0 0 80 80"><ellipse cx="40" cy="46" rx="20" ry="18" fill="#fbe8de" stroke="#97601f" stroke-width="2.5"/><path d="M22 34c-6 2-8 14-4 20M58 34c6 2 8 14 4 20" fill="#d9a87e" stroke="#97601f" stroke-width="2.5" stroke-linecap="round"/><circle cx="33" cy="42" r="2.5" fill="#242b2a"/><circle cx="47" cy="42" r="2.5" fill="#242b2a"/><ellipse cx="40" cy="50" rx="4" ry="3" fill="#242b2a"/></svg>',
    rice: '<svg viewBox="0 0 80 80"><path d="M16 42h48a24 24 0 0 1-48 0z" fill="#fbe8de" stroke="#bd3926" stroke-width="2.5"/><path d="M22 42c4-12 32-12 36 0" fill="#fff" stroke="#97601f" stroke-width="2"/><path d="M46 18l16 14M40 20l18 12" stroke="#97601f" stroke-width="2.5" stroke-linecap="round"/></svg>',
    shirt: '<svg viewBox="0 0 80 80"><path d="M28 18l12 6 12-6 14 10-8 12-6-4v28H28V36l-6 4-8-12z" fill="#ffd8d0" stroke="#bd3926" stroke-width="2.5" stroke-linejoin="round"/></svg>',
    run: '<svg viewBox="0 0 80 80"><circle cx="48" cy="18" r="7" fill="#fbe8de" stroke="#bd3926" stroke-width="2.5"/><path d="M44 26l-8 16 14 6-4 18M36 42l-14 10M44 30l14 6M42 32l-12-2" fill="none" stroke="#bd3926" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    soccer: '<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="24" fill="#fff" stroke="#242b2a" stroke-width="2.5"/><polygon points="40,28 50,35 46,47 34,47 30,35" fill="#242b2a"/><path d="M40 28v-12M50 35l12-4M46 47l8 10M34 47l-8 10M30 35l-12-4" stroke="#242b2a" stroke-width="2"/></svg>',
    swim: '<svg viewBox="0 0 80 80"><circle cx="52" cy="28" r="6" fill="#fbefd1" stroke="#1f6fc4" stroke-width="2.5"/><path d="M22 42l22-6 12 8M14 54q8-6 16 0t16 0 16 0 16 0M14 64q8-6 16 0t16 0 16 0 16 0" fill="none" stroke="#1f6fc4" stroke-width="3" stroke-linecap="round"/></svg>',
    sleep: '<svg viewBox="0 0 80 80"><rect x="12" y="42" width="56" height="16" rx="4" fill="#e5ecfa" stroke="#405e9a" stroke-width="2.5"/><circle cx="24" cy="36" r="6" fill="#fbefd1" stroke="#405e9a" stroke-width="2.5"/><path d="M12 58v8M68 58v8M44 24h10l-10 10h10" fill="none" stroke="#405e9a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    computer: '<svg viewBox="0 0 80 80"><rect x="14" y="18" width="52" height="36" rx="4" fill="#e5ecfa" stroke="#405e9a" stroke-width="2.5"/><path d="M30 62h20M40 54v8" stroke="#405e9a" stroke-width="3" stroke-linecap="round"/></svg>',
    cake: '<svg viewBox="0 0 80 80"><rect x="18" y="38" width="44" height="26" rx="5" fill="#fbe8de" stroke="#bd3926" stroke-width="2.5"/><path d="M18 48q11 6 22 0t22 0M32 38V26M40 38V24M48 38V26" fill="none" stroke="#bd3926" stroke-width="2.5" stroke-linecap="round"/><circle cx="40" cy="19" r="3" fill="#ffd43b"/></svg>',
    watermelon: '<svg viewBox="0 0 80 80"><path d="M14 48a26 26 0 0 0 52 0z" fill="#1f8a4c" stroke="#1f8a4c" stroke-width="2"/><path d="M20 48a20 20 0 0 0 40 0z" fill="#ff6b5d"/><circle cx="32" cy="54" r="2" fill="#242b2a"/><circle cx="40" cy="58" r="2" fill="#242b2a"/><circle cx="48" cy="54" r="2" fill="#242b2a"/></svg>'
  };

  // Bộ câu hỏi gắn tranh minh họa cho HSK 1 & HSK 2 chuẩn (không tiếng Việt)
  const PIC_BANK = [
    { lv: 1, pic: 'book', z: '他在看书。', p: 'Tā zài kàn shū.', v: 'Anh ấy đang đọc sách.' },
    { lv: 1, pic: 'tea', z: '我想喝一杯茶。', p: 'Wǒ xiǎng hē yì bēi chá.', v: 'Tôi muốn uống một cốc trà.' },
    { lv: 1, pic: 'apple', z: '我买了三个苹果。', p: 'Wǒ mǎi le sān ge píngguǒ.', v: 'Tôi đã mua ba quả táo.' },
    { lv: 1, pic: 'rain', z: '今天下雨了。', p: 'Jīntiān xià yǔ le.', v: 'Hôm nay trời mưa rồi.' },
    { lv: 1, pic: 'plane', z: '明天我坐飞机去北京。', p: 'Míngtiān wǒ zuò fēijī qù Běijīng.', v: 'Ngày mai tôi đi máy bay đến Bắc Kinh.' },
    { lv: 1, pic: 'taxi', z: '他坐出租车去火车站。', p: 'Tā zuò chūzūchē qù huǒchēzhàn.', v: 'Anh ấy đi taxi đến ga tàu.' },
    { lv: 1, pic: 'hospital', z: '我爸爸在医院工作。', p: 'Wǒ bàba zài yīyuàn gōngzuò.', v: 'Bố tôi làm việc ở bệnh viện.' },
    { lv: 1, pic: 'cat', z: '这只小猫很漂亮。', p: 'Zhè zhī xiǎo māo hěn piàoliang.', v: 'Chú mèo nhỏ này rất đẹp.' },
    { lv: 1, pic: 'dog', z: '我非常喜欢小狗。', p: 'Wǒ fēicháng xǐhuan xiǎo gǒu.', v: 'Tôi rất thích chó con.' },
    { lv: 1, pic: 'rice', z: '中午我吃了米饭。', p: 'Zhōngwǔ wǒ chī le mǐfàn.', v: 'Buổi trưa tôi đã ăn cơm.' },
    { lv: 1, pic: 'computer', z: '桌子上面有一个电脑。', p: 'Zhuōzi shàngmiàn yǒu yí ge diànnǎo.', v: 'Trên bàn có một cái máy tính.' },
    { lv: 1, pic: 'sleep', z: '晚上十点半她睡觉了。', p: 'Wǎnshang shí diǎn bàn tā shuìjiào le.', v: 'Mười giờ rưỡi tối cô ấy đã ngủ.' },
    { lv: 2, pic: 'snow', z: '外面下雪了，天气很冷。', p: 'Wàimiàn xià xuě le, tiānqì hěn lěng.', v: 'Bên ngoài tuyết rơi rồi, trời rất lạnh.' },
    { lv: 2, pic: 'sun', z: '今天是晴天，很暖和。', p: 'Jīntiān shì qíngtiān, hěn nuǎnhuo.', v: 'Hôm nay trời nắng, rất ấm áp.' },
    { lv: 2, pic: 'bus', z: '我每天坐公共汽车上班。', p: 'Wǒ měitiān zuò gōnggòng qìchē shàngbān.', v: 'Ngày nào tôi cũng đi làm bằng xe buýt.' },
    { lv: 2, pic: 'bike', z: '学校离我家很近，我骑自行车去。', p: 'Xuéxiào lí wǒ jiā hěn jìn, wǒ qí zìxíngchē qù.', v: 'Trường gần nhà, tôi đạp xe đi.' },
    { lv: 2, pic: 'phone', z: '他正在看手机呢。', p: 'Tā zhèngzài kàn shǒujī ne.', v: 'Anh ấy đang xem điện thoại.' },
    { lv: 2, pic: 'clock', z: '现在是下午三点十分。', p: 'Xiànzài shì xiàwǔ sān diǎn shí fēn.', v: 'Bây giờ là ba giờ mười phút chiều.' },
    { lv: 2, pic: 'shirt', z: '这件红色的衣服很漂亮。', p: 'Zhè jiàn hóngsè de yīfu hěn piàoliang.', v: 'Chiếc áo màu đỏ này rất đẹp.' },
    { lv: 2, pic: 'run', z: '他每天早上都去跑步。', p: 'Tā měitiān zǎoshang dōu qù pǎobù.', v: 'Sáng nào anh ấy cũng đi chạy bộ.' },
    { lv: 2, pic: 'soccer', z: '弟弟最喜欢踢足球。', p: 'Dìdi zuì xǐhuan tī zúqiú.', v: 'Em trai thích đá bóng nhất.' },
    { lv: 2, pic: 'swim', z: '天气很热，我们去游泳吧。', p: 'Tiānqì hěn rè, wǒmen qù yóuyǒng ba.', v: 'Trời nóng quá, chúng mình đi bơi nhé.' },
    { lv: 2, pic: 'cake', z: '今天是妹妹的生日，生日快乐！', p: 'Jīntiān shì mèimei de shēngrì, shēngrì kuàilè!', v: 'Hôm nay là sinh nhật em gái, chúc mừng sinh nhật!' },
    { lv: 2, pic: 'watermelon', z: '西瓜比苹果便宜一点儿。', p: 'Xīguā bǐ píngguǒ piányi yìdiǎnr.', v: 'Dưa hấu rẻ hơn táo một chút.' }
  ];

  // Bộ câu phán đoán suy luận ★ chuẩn HSK 2 Đọc phần 3 (hoàn toàn tiếng Trung + Pinyin)
  const STAR_BANK = [
    { lv: 1, s: '我昨天没去看电影，在家学习汉语了。', sp: 'Wǒ zuótiān méi qù kàn diànyǐng, zài jiā xuéxí Hànyǔ le.', star: '他昨天看电影了。', starp: 'Tā zuótiān kàn diànyǐng le.', ok: false, why: 'Câu gốc nói 没去看电影 (không đi xem phim) mà ở nhà học tiếng Hán.' },
    { lv: 1, s: '苹果三块钱一个，我买了三个。', sp: 'Píngguǒ sān kuài qián yí ge, wǒ mǎi le sān ge.', star: '苹果一共九块钱。', starp: 'Píngguǒ yígòng jiǔ kuài qián.', ok: true, why: '3 tệ × 3 quả = 9 tệ (九块钱).' },
    { lv: 1, s: '现在七点五十分，我八点去学校。', sp: 'Xiànzài qī diǎn wǔshí fēn, wǒ bā diǎn qù xuéxiào.', star: '他现在已经在学校了。', starp: 'Tā xiànzài yǐjīng zài xuéxiào le.', ok: false, why: 'Còn 10 phút nữa mới đến 8 giờ, lúc này vẫn chưa đến trường.' },
    { lv: 1, s: '我爸爸是医生，我妈妈是老师。', sp: 'Wǒ bàba shì yīshēng, wǒ māma shì lǎoshī.', star: '她妈妈在学校工作。', starp: 'Tā māma zài xuéxiào gōngzuò.', ok: true, why: 'Mẹ là giáo viên (老师), hợp lý với việc làm ở trường học.' },
    { lv: 1, s: '昨天很热，今天下雨了，很冷。', sp: 'Zuótiān hěn rè, jīntiān xià yǔ le, hěn lěng.', star: '今天天气不热。', starp: 'Jīntiān tiānqì bú rè.', ok: true, why: 'Hôm nay trời mưa và rất lạnh → không nóng.' },
    { lv: 1, s: '我不喝茶，请给我一杯水吧。', sp: 'Wǒ bù hē chá, qǐng gěi wǒ yì bēi shuǐ ba.', star: '他想喝水。', starp: 'Tā xiǎng hē shuǐ.', ok: true, why: 'Người nói từ chối trà và xin một cốc nước.' },
    { lv: 2, s: '这件红色的衣服两百块，白色的比红色的便宜五十块。', sp: 'Zhè jiàn hóngsè de yīfu liǎngbǎi kuài, báisè de bǐ hóngsè de piányi wǔshí kuài.', star: '白色的衣服一百五十块。', starp: 'Báisè de yīfu yìbǎi wǔshí kuài.', ok: true, why: '200 − 50 = 150 tệ (一百五十块).' },
    { lv: 2, s: '我家离公司很近，每天走路十分钟就到了。', sp: 'Wǒ jiā lí gōngsī hěn jìn, měitiān zǒulù shí fēnzhōng jiù dào le.', star: '他每天坐公共汽车去公司。', starp: 'Tā měitiān zuò gōnggòng qìchē qù gōngsī.', ok: false, why: 'Câu gốc nói 走路 (đi bộ) 10 phút, không đi xe buýt.' },
    { lv: 2, s: '哥哥去过两次北京，去年去了一次，今年又去了一次。', sp: 'Gēge qùguo liǎng cì Běijīng, qùnián qù le yí cì, jīnnián yòu qù le yí cì.', star: '哥哥一共去过三次北京。', starp: 'Gēge yígòng qùguo sān cì Běijīng.', ok: false, why: 'Tổng là 2 lần (năm ngoái 1 + năm nay 1), không phải 3 lần.' },
    { lv: 2, s: '姐姐正在教室里上课呢，她中午十二点再给你打电话。', sp: 'Jiějie zhèngzài jiàoshì li shàngkè ne, tā zhōngwǔ shí\'èr diǎn zài gěi nǐ dǎ diànhuà.', star: '姐姐现在不能接电话。', starp: 'Jiějie xiànzài bù néng jiē diànhuà.', ok: true, why: 'Chị đang học trong lớp nên hẹn 12 giờ trưa mới gọi lại.' },
    { lv: 2, s: '虽然今天很忙，但是我每天晚上都学习半个小时汉语。', sp: 'Suīrán jīntiān hěn máng, dànshì wǒ měitiān wǎnshang dōu xuéxí bàn ge xiǎoshí Hànyǔ.', star: '他今天晚上也学习汉语。', starp: 'Tā jīntiān wǎnshang yě xuéxí Hànyǔ.', ok: true, why: 'Tuy bận nhưng tối nào cũng học (每天晚上都学习).' },
    { lv: 2, s: '弟弟跑得比我快，但是我游泳游得比他好。', sp: 'Dìdi pǎo de bǐ wǒ kuài, dànshì wǒ yóuyǒng yóu de bǐ tā hǎo.', star: '弟弟游泳比我好。', starp: 'Dìdi yóuyǒng bǐ wǒ hǎo.', ok: false, why: 'Em trai chạy nhanh hơn, nhưng người nói mới là người bơi giỏi hơn.' },
    { lv: 2, s: '因为外面下雪了，所以我们不去踢足球了，在家看电影。', sp: 'Yīnwèi wàimiàn xià xuě le, suǒyǐ wǒmen bú qù tī zúqiú le, zài jiā kàn diànyǐng.', star: '他们今天不踢足球了。', starp: 'Tāmen jīntiān bù tī zúqiú le.', ok: true, why: 'Vì tuyết rơi nên hủy đá bóng để ở nhà xem phim.' },
    { lv: 2, s: '我已经做完第一题了，第二题还没做完。', sp: 'Wǒ yǐjīng zuò wán dì-yī tí le, dì-èr tí hái méi zuò wán.', star: '他两道题都做完了。', starp: 'Tā liǎng dào tí dōu zuò wán le.', ok: false, why: 'Mới xong câu 1, câu 2 vẫn chưa làm xong (还没做完).' },
    { lv: 2, s: '大夫说我生病了，让我每天吃三次药，多休息。', sp: 'Dàifu shuō wǒ shēngbìng le, ràng wǒ měitiān chī sān cì yào, duō xiūxi.', star: '他身体不太好。', starp: 'Tā shēntǐ bú tài hǎo.', ok: true, why: 'Bị ốm (生病了) và phải uống thuốc → sức khỏe không tốt.' }
  ];

  // Bộ hội thoại ngắn 2 lượt + câu hỏi người thứ 3 (chuẩn HSK 1-2 Nghe phần 3/4, 100% tiếng Trung)
  const LISTEN_DIALOG_BANK = [
    { lv: 1, m: '请问，您想喝茶还是喝水？', f: '谢谢，我不想喝茶，给我一杯水吧。', q: '女的想喝什么？', qp: 'Nǚ de xiǎng hē shénme?', opts: [['水', 'shuǐ'], ['茶', 'chá'], ['咖啡', 'kāfēi']], why: 'Người nữ nói: 给我一杯水吧 (Cho tôi một cốc nước).' },
    { lv: 1, m: '王小姐，你女儿今年几岁了？', f: '她今年七岁，明年八岁。', q: '女儿今年几岁？', qp: 'Nǚ\'ér jīnnián jǐ suì?', opts: [['七岁', 'qī suì'], ['八岁', 'bā suì'], ['六岁', 'liù suì']], why: 'Người nữ nói: 她今年七岁 (Năm nay cháu 7 tuổi).' },
    { lv: 1, m: '你昨天去商店买什么了？', f: '我买了一些苹果和一本书。', q: '女的昨天没买什么？', qp: 'Nǚ de zuótiān méi mǎi shénme?', opts: [['衣服', 'yīfu'], ['苹果', 'píngguǒ'], ['书', 'shū']], why: 'Cô ấy mua táo (苹果) và sách (书), không mua quần áo (衣服).' },
    { lv: 1, m: '现在几点了？我们几点去学校？', f: '现在七点半，我们八点去。', q: '他们几点去学校？', qp: 'Tāmen jǐ diǎn qù xuéxiào?', opts: [['八点', 'bā diǎn'], ['七点半', 'qī diǎn bàn'], ['九点', 'jiǔ diǎn']], why: 'Bây giờ 7:30, 8 giờ mới đi trường (我们八点去).' },
    { lv: 1, m: '明天天气怎么样？会下雨吗？', f: '不会下雨，但是很冷。', q: '明天天气怎么样？', qp: 'Míngtiān tiānqì zěnmeyàng?', opts: [['很冷', 'hěn lěng'], ['会下雨', 'huì xià yǔ'], ['很热', 'hěn rè']], why: 'Không mưa nhưng rất lạnh (不会下雨，但是很冷).' },
    { lv: 1, m: '你认识前面那个老师吗？', f: '认识，他是我的汉语老师。', q: '前面那个人是谁？', qp: 'Qiánmiàn nàge rén shì shéi?', opts: [['汉语老师', 'Hànyǔ lǎoshī'], ['医生', 'yīshēng'], ['同学', 'tóngxué']], why: 'Người nữ nói: 他是我的汉语老师.' },
    { lv: 1, m: '你的杯子在哪儿？在桌子上吗？', f: '不在桌子上，在椅子上。', q: '杯子在哪儿？', qp: 'Bēizi zài nǎr?', opts: [['椅子上', 'yǐzi shang'], ['桌子上', 'zhuōzi shang'], ['书包里', 'shūbāo li']], why: 'Không ở trên bàn mà ở trên ghế (在椅子上).' },
    { lv: 1, m: '你怎么去火车站？坐公共汽车吗？', f: '时间太晚了，我坐出租车去。', q: '女的怎么去火车站？', qp: 'Nǚ de zěnme qù huǒchēzhàn?', opts: [['坐出租车', 'zuò chūzūchē'], ['坐公共汽车', 'zuò gōnggòng qìchē'], ['坐飞机', 'zuò fēijī']], why: 'Vì muộn rồi nên cô ấy đi taxi (坐出租车去).' },
    { lv: 2, m: '这件白衣服怎么样？', f: '很漂亮，但是比那件红的贵三十块。我买红的吧。', q: '女的想买哪件衣服？', qp: 'Nǚ de xiǎng mǎi nǎ jiàn yīfu?', opts: [['红的', 'hóng de'], ['白的', 'bái de'], ['黑的', 'hēi de']], why: 'Áo trắng đắt hơn áo đỏ 30 tệ nên cô ấy chọn mua áo đỏ (我买红的吧).' },
    { lv: 2, m: '你每天早上都跑步吗？', f: '对，从六点跑到六点半。', q: '女的每天跑步多长时间？', qp: 'Nǚ de měitiān pǎobù duō cháng shíjiān?', opts: [['半个小时', 'bàn ge xiǎoshí'], ['一个小时', 'yí ge xiǎoshí'], ['十分钟', 'shí fēnzhōng']], why: 'Từ 6:00 đến 6:30 là nửa tiếng (半个小时).' },
    { lv: 2, m: '你怎么没来上班？生病了吗？', f: '我没生病，是我儿子生病了，我要带他去医院。', q: '谁生病了？', qp: 'Shéi shēngbìng le?', opts: [['女的的儿子', 'nǚ de de érzi'], ['女的', 'nǚ de'], ['男的', 'nán de']], why: 'Người nữ nói: 是我儿子生病了 (Con trai tôi bị ốm).' },
    { lv: 2, m: '机场离这儿远吗？', f: '不远，坐出租车十五分钟就到了。', q: '去机场要多长时间？', qp: 'Qù jīchǎng yào duō cháng shíjiān?', opts: [['十五分钟', 'shíwǔ fēnzhōng'], ['五十分钟', 'wǔshí fēnzhōng'], ['一个小时', 'yí ge xiǎoshí']], why: 'Đi taxi 15 phút là tới (十五分钟就到了).' },
    { lv: 2, m: '明天是你妹妹的生日，你准备送她什么？', f: '她喜欢看书，我想给她买两本新书。', q: '女的想送妹妹什么？', qp: 'Nǚ de xiǎng sòng mèimei shénme?', opts: [['书', 'shū'], ['手表', 'shǒubiǎo'], ['衣服', 'yīfu']], why: 'Cô ấy muốn mua hai quyển sách mới (两本新书).' },
    { lv: 2, m: '你去过中国吗？', f: '去过两次，前年去过北京，去年去过上海。', q: '女的去年去哪儿了？', qp: 'Nǚ de qùnián qù nǎr le?', opts: [['上海', 'Shànghǎi'], ['北京', 'Běijīng'], ['越南', 'Yuènán']], why: 'Năm ngoái cô ấy đi Thượng Hải (去年去过上海).' },
    { lv: 2, m: '外面下雪了，今天还去踢足球吗？', f: '不去了，太冷了，我们在房间里看电影吧。', q: '他们今天打算做什么？', qp: 'Tāmen jīntiān dǎsuàn zuò shénme?', opts: [['看电影', 'kàn diànyǐng'], ['踢足球', 'tī zúqiú'], ['跑步', 'pǎobù']], why: 'Vì trời lạnh và có tuyết nên họ ở phòng xem phim (看电影).' },
    { lv: 2, m: '请问，第一题您写完了吗？', f: '第一题写完了，但是第二题我没听懂。', q: '女的哪道题没听懂？', qp: 'Nǚ de nǎ dào tí méi tīng dǒng?', opts: [['第二题', 'dì-èr tí'], ['第一题', 'dì-yī tí'], ['都听懂了', 'dōu tīng dǒng le']], why: 'Câu 1 làm xong, câu 2 chưa nghe hiểu (第二题我没听懂).' }
  ];

  // 13. 12 Bài đọc ngắn phân cấp (Graded Micro-Readers) có chạm-tra-từ tức thì
  const READERS = [
    {
      lv: 1, tag: 'Tin nhắn WeChat', title: 'Làm quen bạn học mới',
      lines: [
        ['小美：你好！你是新同学吗？', 'Xiǎoměi: Nǐ hǎo! Nǐ shì xīn tóngxué ma?', 'Tiểu Mỹ: Chào bạn! Bạn là bạn học mới à?'],
        ['小明：你好！对，我是新同学。我叫小明，我是越南人。', 'Xiǎomíng: Nǐ hǎo! Duì, wǒ shì xīn tóngxué. Wǒ jiào Xiǎomíng, wǒ shì Yuènánrén.', 'Tiểu Minh: Chào bạn! Đúng rồi, mình là bạn học mới. Mình tên Tiểu Minh, mình là người Việt Nam.'],
        ['小美：认识你很高兴！我叫小美，我是中国人。', 'Xiǎoměi: Rènshi nǐ hěn gāoxìng! Wǒ jiào Xiǎoměi, wǒ shì Zhōngguórén.', 'Tiểu Mỹ: Rất vui được quen bạn! Mình là Tiểu Mỹ, người Trung Quốc.'],
        ['小明：你明天上午去学校吗？', 'Xiǎomíng: Nǐ míngtiān shàngwǔ qù xuéxiào ma?', 'Tiểu Minh: Sáng mai bạn có đến trường không?'],
        ['小美：去，我八点去学校。我们一起学习汉语吧！', 'Xiǎoměi: Qù, wǒ bā diǎn qù xuéxiào. Wǒmen yìqǐ xuéxí Hànyǔ ba!', 'Tiểu Mỹ: Có, mình đi lúc 8 giờ. Chúng mình cùng học tiếng Hán nhé!']
      ],
      qs: [
        ['Tiểu Minh là người nước nào?', 'Việt Nam', 'Trung Quốc', 'Bắc Kinh', 'Tiểu Minh nói: 我是越南人.'],
        ['Sáng mai Tiểu Mỹ đến trường lúc mấy giờ?', '8 giờ sáng', '9 giờ sáng', '8 giờ tối', 'Cô ấy nói: 我八点去学校 (hỏi về 明天的上午).']
      ]
    },
    {
      lv: 1, tag: 'Nhật ký ngắn', title: 'Gia đình nhỏ của tôi',
      lines: [
        ['我家有四口人：爸爸、妈妈、姐姐和我。', 'Wǒ jiā yǒu sì kǒu rén: bàba, māma, jiějie hé wǒ.', 'Nhà tôi có bốn người: bố, mẹ, chị gái và tôi.'],
        ['我爸爸是医生，他在医院工作，每天都很忙。', 'Wǒ bàba shì yīshēng, tā zài yīyuàn gōngzuò, měitiān dōu hěn máng.', 'Bố tôi là bác sĩ, bố làm ở bệnh viện, ngày nào cũng rất bận.'],
        ['我妈妈是汉语老师，她在学校工作。', 'Wǒ māma shì Hànyǔ lǎoshī, tā zài xuéxiào gōngzuò.', 'Mẹ tôi là giáo viên tiếng Hán, mẹ làm ở trường học.'],
        ['我和姐姐都是学生。我们家还有一只很漂亮的小猫。', 'Wǒ hé jiějie dōu shì xuésheng. Wǒmen jiā hái yǒu yì zhī hěn piàoliang de xiǎo māo.', 'Tôi và chị gái đều là học sinh. Nhà chúng tôi còn có một chú mèo nhỏ rất đẹp.'],
        ['小猫喜欢在桌子下面睡觉。我非常爱我的家。', 'Xiǎo māo xǐhuan zài zhuōzi xiàmiàn shuìjiào. Wǒ fēicháng ài wǒ de jiā.', 'Mèo con thích ngủ dưới gầm bàn. Tôi rất yêu gia đình mình.']
      ],
      qs: [
        ['Mẹ của người kể làm nghề gì?', 'Giáo viên tiếng Hán', 'Bác sĩ', 'Nhân viên phục vụ', 'Đoạn văn nói: 我妈妈是汉语老师.'],
        ['Chú mèo con thích ngủ ở đâu?', 'Dưới gầm bàn', 'Trên ghế', 'Trên bàn', 'Câu cuối nói: 在桌子下面睡觉.']
      ]
    },
    {
      lv: 1, tag: 'Mua sắm', title: 'Đi chợ hoa quả chiều nay',
      lines: [
        ['今天天气很热，下午我去商店买水果。', 'Jīntiān tiānqì hěn rè, xiàwǔ wǒ qù shāngdiàn mǎi shuǐguǒ.', 'Hôm nay trời rất nóng, buổi chiều tôi ra cửa hàng mua hoa quả.'],
        ['商店在学校前面，离我家很近。', 'Shāngdiàn zài xuéxiào qiánmiàn, lí wǒ jiā hěn jìn.', 'Cửa hàng ở phía trước trường, rất gần nhà tôi.'],
        ['那儿的苹果很大，三块钱一个。', 'Nàr de píngguǒ hěn dà, sān kuài qián yí ge.', 'Táo ở đó rất to, ba tệ một quả.'],
        ['我买了四个苹果，一共十二块钱。', 'Wǒ mǎi le sì ge píngguǒ, yígòng shí\'èr kuài qián.', 'Tôi mua bốn quả táo, tổng cộng mười hai tệ.'],
        ['我还买了一杯冷茶，回家和妈妈一起吃水果。', 'Wǒ hái mǎi le yì bēi lěng chá, huí jiā hé māma yìqǐ chī shuǐguǒ.', 'Tôi còn mua một cốc trà lạnh, về nhà ăn hoa quả cùng mẹ.']
      ],
      qs: [
        ['Cửa hàng nằm ở vị trí nào?', 'Phía trước trường học', 'Phía sau ga tàu', 'Cạnh bệnh viện', 'Câu 2 nói: 商店在学校前面.'],
        ['Người kể đã mua mấy quả táo?', '4 quả (12 tệ)', '3 quả (9 tệ)', '5 quả (15 tệ)', 'Câu 4 nói: 我买了四个苹果，一共十二块钱.']
      ]
    },
    {
      lv: 1, tag: 'Lịch trình', title: 'Một ngày chủ nhật ở nhà',
      lines: [
        ['今天是星期天，我不用去学校。', 'Jīntiān shì xīngqītiān, wǒ bú yòng qù xuéxiào.', 'Hôm nay là Chủ nhật, tôi không cần đến trường.'],
        ['上午九点，我在家喝茶，看汉语书。', 'Shàngwǔ jiǔ diǎn, wǒ zài jiā hē chá, kàn Hànyǔ shū.', 'Chín giờ sáng, tôi uống trà và đọc sách tiếng Hán ở nhà.'],
        ['中午十二点，妈妈做了米饭和鱼，太好吃了！', 'Zhōngwǔ shí\'èr diǎn, māma zuò le mǐfàn hé yú, tài hǎochī le!', 'Mười hai giờ trưa, mẹ nấu cơm và cá, ngon quá trời!'],
        ['下午下雨了，我没去商店，在家看了两个小时电影。', 'Xiàwǔ xià yǔ le, wǒ méi qù shāngdiàn, zài jiā kàn le liǎng ge xiǎoshí diànyǐng.', 'Buổi chiều trời mưa nên tôi không đi cửa hàng, ở nhà xem phim hai tiếng.'],
        ['晚上十点，我给朋友打了一个电话，然后睡觉了。', 'Wǎnshang shí diǎn, wǒ gěi péngyou dǎ le yí ge diànhuà, ránhòu shuìjiào le.', 'Mười giờ tối, tôi gọi một cuộc điện thoại cho bạn rồi đi ngủ.']
      ],
      qs: [
        ['Vì sao buổi chiều người kể không ra cửa hàng?', 'Vì trời mưa', 'Vì trời quá nóng', 'Vì phải đi học', 'Câu 4 nói: 下午下雨了，我没去商店.'],
        ['Buổi tối lúc 10 giờ người kể làm gì?', 'Gọi điện cho bạn rồi đi ngủ', 'Đi xem phim ở rạp', 'Đọc sách tiếng Hán', 'Câu 5 nói: 给朋友打了一个电话，然后睡觉了.']
      ]
    },
    {
      lv: 2, tag: 'Tin nhắn WeChat', title: 'Đổi kế hoạch cuối tuần',
      lines: [
        ['大卫：小兰，明天天气怎么样？我们还去踢足球吗？', 'Dàwèi: Xiǎolán, míngtiān tiānqì zěnmeyàng? Wǒmen hái qù tī zúqiú ma?', 'David: Tiểu Lan, thời tiết ngày mai thế nào? Chúng mình còn đi đá bóng không?'],
        ['小兰：我看了天气预报，明天是阴天，下午可能会下雨。', 'Xiǎolán: Wǒ kàn le tiānqì yùbào, míngtiān shì yīntiān, xiàwǔ kěnéng huì xià yǔ.', 'Tiểu Lan: Mình xem dự báo rồi, mai trời râm, chiều có thể mưa.'],
        ['大卫：啊，因为可能下雨，所以我们不去踢足球了吧。', 'Dàwèi: A, yīnwèi kěnéng xià yǔ, suǒyǐ wǒmen bú qù tī zúqiú le ba.', 'David: À, vì có thể mưa nên mình đừng đi đá bóng nữa nhé.'],
        ['小兰：好啊！明天上午去游泳怎么样？游泳馆离我家很近。', 'Xiǎolán: Hǎo a! Míngtiān shàngwǔ qù yóuyǒng zěnmeyàng? Yóuyǒngguǎn lí wǒ jiā hěn jìn.', 'Tiểu Lan: Được đấy! Sáng mai đi bơi thì sao? Bể bơi gần nhà mình lắm.'],
        ['大卫：太好了！我虽然游泳游得不太快，但是我很喜欢游泳。明天九点见！', 'Dàwèi: Tài hǎo le! Wǒ suīrán yóuyǒng yóu de bú tài kuài, dànshì wǒ hěn xǐhuan yóuyǒng. Míngtiān jiǔ diǎn jiàn!', 'David: Tuyệt quá! Tuy mình bơi không nhanh lắm nhưng mình rất thích bơi. Mai 9 giờ gặp nhé!']
      ],
      qs: [
        ['Cuối cùng hai người hẹn đi đâu vào sáng mai?', 'Đi bơi lúc 9 giờ sáng', 'Đi đá bóng buổi chiều', 'Ở nhà xem phim', 'Tiểu Lan rủ đi bơi (去游泳), David đồng ý hẹn 9 giờ.'],
        ['David tự nhận xét khả năng bơi của mình thế nào?', 'Bơi không nhanh lắm nhưng rất thích', 'Bơi cực nhanh', 'Chưa biết bơi', 'David nói: 虽然游泳游得不太快，但是我很喜欢游泳.']
      ]
    },
    {
      lv: 2, tag: 'Du lịch', title: 'Chuyến đi Bắc Kinh lần thứ hai',
      lines: [
        ['去年十月，我第一次去北京旅游，玩得非常高兴。', 'Qùnián shí yuè, wǒ dì-yī cì qù Běijīng lǚyóu, wán de fēicháng gāoxìng.', 'Tháng 10 năm ngoái tôi lần đầu đi du lịch Bắc Kinh, chơi rất vui.'],
        ['今年我又准备去北京，我已经买好飞机票了。', 'Jīnnián wǒ yòu zhǔnbèi qù Běijīng, wǒ yǐjīng mǎi hǎo fēijīpiào le.', 'Năm nay tôi lại định đi Bắc Kinh, tôi đã mua xong vé máy bay rồi.'],
        ['这次我住在火车站旁边的一家宾馆，从机场到宾馆坐出租车要四十分钟。', 'Zhè cì wǒ zhù zài huǒchēzhàn pángbiān de yì jiā bīnguǎn, cóng jīchǎng dào bīnguǎn zuò chūzūchē yào sìshí fēnzhōng.', 'Lần này tôi ở một khách sạn cạnh ga tàu, từ sân bay về khách sạn đi taxi mất 40 phút.'],
        ['北京十月的天气比七月舒服，不冷也不热，每天都是晴天。', 'Běijīng shí yuè de tiānqì bǐ qī yuè shūfu, bù lěng yě bú rè, měitiān dōu shì qíngtiān.', 'Thời tiết Bắc Kinh tháng 10 dễ chịu hơn tháng 7, không lạnh không nóng, ngày nào cũng nắng.'],
        ['我想再吃一次北京烤鸭，还想给妹妹买一件漂亮的衣服。', 'Wǒ xiǎng zài chī yí cì Běijīng kǎoyā, hái xiǎng gěi mèimei mǎi yí jiàn piàoliang de yīfu.', 'Tôi muốn ăn vịt quay Bắc Kinh thêm lần nữa, còn muốn mua tặng em gái một chiếc áo đẹp.']
      ],
      qs: [
        ['Người kể đến Bắc Kinh bằng phương tiện gì?', 'Máy bay', 'Tàu hỏa', 'Xe buýt', 'Câu 2 nói: 我已经买好飞机票了 (đã mua vé máy bay).'],
        ['Người kể định mua quà gì cho em gái?', 'Một chiếc áo đẹp', 'Một chiếc đồng hồ', 'Hai quyển sách', 'Câu cuối nói: 给妹妹买一件漂亮的衣服.']
      ]
    },
    {
      lv: 2, tag: 'Sức khỏe', title: 'Đừng thức khuya nữa nhé!',
      lines: [
        ['昨天晚上我因为要准备汉语考试，所以十二点才睡觉。', 'Zuótiān wǎnshang wǒ yīnwèi yào zhǔnbèi Hànyǔ kǎoshì, suǒyǐ shí\'èr diǎn cái shuìjiào.', 'Tối qua vì phải chuẩn bị thi tiếng Hán nên 12 giờ tôi mới đi ngủ.'],
        ['今天早上六点起床，只睡了六个小时觉，觉得非常累。', 'Jīntiān zǎoshang liù diǎn qǐchuáng, zhǐ shuì le liù ge xiǎoshí jiào, juéde fēicháng lèi.', 'Sáng nay dậy lúc 6 giờ, chỉ ngủ có 6 tiếng, cảm thấy vô cùng mệt.'],
        ['上午上课的时候，老师说得很快，有两道题我没听懂。', 'Shàngwǔ shàngkè de shíhou, lǎoshī shuō de hěn kuài, yǒu liǎng dào tí wǒ méi tīng dǒng.', 'Sáng đi học thầy nói nhanh, có hai câu tôi nghe không hiểu.'],
        ['下课以后，同学帮我看了一下，给我讲明白了。', 'Xiàkè yǐhòu, tóngxué bāng wǒ kàn le yíxià, gěi wǒ jiǎng míngbai le.', 'Tan học xong, bạn học xem giúp tôi một chút rồi giảng cho tôi hiểu rõ.'],
        ['老师告诉大家：考试前别太晚睡，身体比成绩更重要！', 'Lǎoshī gàosu dàjiā: kǎoshì qián bié tài wǎn shuì, shēntǐ bǐ chéngjì gèng zhòngyào!', 'Thầy dặn mọi người: trước kỳ thi đừng ngủ quá muộn, sức khỏe quan trọng hơn điểm số!']
      ],
      qs: [
        ['Tối qua người kể ngủ mấy tiếng?', '6 tiếng', '8 tiếng', '12 tiếng', 'Từ 12 giờ đêm đến 6 giờ sáng: 只睡了六个小时觉.'],
        ['Ai đã giúp người kể hiểu 2 câu hỏi chưa hiểu?', 'Bạn học cùng lớp', 'Bác sĩ', 'Mẹ', 'Câu 4 nói: 同学帮我看了一下.']
      ]
    },
    {
      lv: 2, tag: 'Hội thoại quán ăn', title: 'Bữa trưa cùng bạn thân',
      lines: [
        ['服务员：欢迎！请问两位想吃点儿什么？', 'Fúwùyuán: Huānyíng! Qǐngwèn liǎng wèi xiǎng chī diǎnr shénme?', 'Phục vụ: Xin chào! Xin hỏi hai vị muốn ăn chút gì?'],
        ['王明：我要一碗牛肉面条。小美，你吃米饭还是吃面条？', 'Wáng Míng: Wǒ yào yì wǎn niúròu miàntiáo. Xiǎoměi, nǐ chī mǐfàn háishi chī miàntiáo?', 'Vương Minh: Tôi lấy một bát mì bò. Tiểu Mỹ, bạn ăn cơm hay ăn mì?'],
        ['小美：我吃米饭，再来一份鱼和西红柿鸡蛋。', 'Xiǎoměi: Wǒ chī mǐfàn, zài lái yí fèn yú hé xīhóngshì jīdàn.', 'Tiểu Mỹ: Mình ăn cơm, thêm một phần cá và trứng xào cà chua.'],
        ['服务员：好的，喝什么呢？今天我们的西瓜汁很便宜。', 'Fúwùyuán: Hǎo de, hē shénme ne? Jīntiān wǒmen de xīguāzhī hěn piányi.', 'Phục vụ: Vâng, còn đồ uống ạ? Hôm nay nước ép dưa hấu bên em rất rẻ.'],
        ['王明：太好了，给我们两杯西瓜汁。请快一点儿，我们一点半要上班。', 'Wáng Míng: Tài hǎo le, gěi wǒmen liǎng bēi xīguāzhī. Qǐng kuài yìdiǎnr, wǒmen yì diǎn bàn yào shàngbān.', 'Vương Minh: Tuyệt quá, cho chúng tôi hai cốc nước dưa hấu. Nhanh chút nhé, 1 giờ rưỡi chúng tôi phải đi làm.']
      ],
      qs: [
        ['Vương Minh gọi món chính gì?', 'Mì bò', 'Cơm và cá', 'Thịt cừu', 'Vương Minh nói: 我要一碗牛肉面条.'],
        ['Vì sao Vương Minh nhờ phục vụ làm nhanh một chút?', 'Vì 1 giờ rưỡi phải đi làm', 'Vì tàu sắp chạy', 'Vì trời sắp mưa', 'Câu cuối nói: 我们一点半要上班.']
      ]
    }
  ];

  // 14. Tiện ích hiển thị Pinyin thanh gốc + chú thích biến điệu (chuẩn sư phạm HSK)
  function sandhiInfo(h, p) {
    const notes = [];
    if (h.includes('不') && /\bbú\b/i.test(p)) {
      notes.push('Đề thi HSK viết thanh gốc <b>bù</b>, nhưng trước thanh 4 đọc biến điệu thành <b>bú</b>.');
    }
    if (h.includes('一') && /\by[íì]\b/i.test(p)) {
      notes.push('Đề thi HSK viết thanh gốc <b>yī</b>; trước thanh 4 đọc <b>yí</b>, trước thanh 1/2/3 đọc <b>yì</b>.');
    }
    if (h === '你好' || h.includes('你好') || h.includes('很好') || h.includes('可以')) {
      notes.push('Hai thanh 3 liền nhau: đề thi giữ dấu thanh 3 gốc, khi nói tiếng đầu đọc lên như thanh 2.');
    }
    return notes;
  }

  // 15. Cây từ ghép theo chữ Hán hạt nhân (Word Families)
  function buildWordFamilies(words) {
    const map = new Map();
    for (const w of words) {
      const chars = [...new Set([...w.h].filter(c => /\p{Script=Han}/u.test(c)))];
      for (const c of chars) {
        if (!map.has(c)) map.set(c, []);
        map.get(c).push(w);
      }
    }
    return [...map.entries()]
      .filter(([, list]) => list.length >= 3)
      .sort((a, b) => b[1].length - a[1].length)
      .slice(0, 32);
  }

  return {
    POS_BY_GROUP, POS_OVERRIDE, SEPARABLE, HV_TRAPS, HV_COLLOQUIAL,
    MNEMONICS, MINIMAL_PAIRS, CONFUSABLE_CHARS, POLYPHONES,
    EXTRA_GRAMMAR, CULTURE_NOTES, EXTRA_SENTENCES, EXTRA_QA,
    PIC_SVG, PIC_BANK, STAR_BANK, LISTEN_DIALOG_BANK, READERS,
    sandhiInfo, buildWordFamilies,
    posOf: w => POS_OVERRIDE[w.h] || POS_BY_GROUP[w.t] || ''
  };
})();
