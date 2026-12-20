/* Module sư phạm Vòng 2 cho Học HSK 1–2:
   - Phủ 100% Mẹo nhớ chữ cho đủ 352/352 chữ Hán HSK 1–2
   - 6 Sơ đồ khẩu hình lưỡi–môi SVG trực quan
   - +24 tranh SVG & PIC_BANK mới (tổng 48 tranh, xóa sạch trùng lặp thi thử HSK 1–2)
   - Ngân hàng từ A–E điền 5 câu liên tiếp chuẩn HSK 1–2 (Word-Bank Blocks)
   - +16 bài Đọc ngắn mới (tổng 24 bài khớp đủ 24 chủ đề)
   - Bảng tra nhanh & Mini-Quiz Lượng từ + Giới từ
   - Bài kiểm tra xếp lớp nhanh 10 câu (Placement Test)
   - Góc Cầu nối HSK 2.0 → HSK 3.0 (40 từ tần suất cao)
*/
window.HSKPedagogyV2 = (function () {
  // 1. Đủ 200 chữ Hán còn lại để phủ 352/352 chữ HSK 1–2 (chuẩn cấu trúc Hình–Thanh & Chiết tự)
  const MNEMONICS_V2 = {
    '八': 'Hai nét phẩy và mác tách rời ra hai bên → số 8 (tám).',
    '爸': 'Hình–Thanh: trên là 父 (cha, gợi nghĩa), dưới là 巴 (bā gợi âm bà) → BỐ.',
    '子': 'Hình em bé quấn tã dang hai tay nhỏ → CON / HẬU TỐ DANH TỪ.',
    '京': 'Hình ngôi lầu cổng thành cao lớn ở kinh đô → KINH ĐÔ (北京 Bắc Kinh).',
    '客': 'Trên có mái nhà (宀), dưới là 各 — người đến nhà chơi → KHÁCH (不客气).',
    '气': 'Hình ba làn hơi bay lên trên không → KHÍ / HƠI (天气 thời tiết).',
    '租': 'Hình–Thanh: bộ Hòa 禾 (lúa/tiền thuê) + 且 → THUÊ (出租车 xe taxi).',
    '话': 'Hình–Thanh: bộ Ngôn 讠 (lời nói) + 舌 (cái lưỡi) → LỜI NÓI / ĐIỆN THOẠI.',
    '的': 'Bộ Bạch 白 + 勺 — trợ từ sở hữu “của” đứng trước danh từ.',
    '脑': 'Bộ Nhục 月 (cơ thể) + phần phải gợi hộp sọ → NÃO (电脑 máy tính).',
    '视': 'Bộ Thị 礻 + 见 (nhìn thấy) → NHÌN / XEM (电视 ti vi).',
    '影': 'Bên trái là 景 (cảnh nắng), phải là 彡 (tia sáng/bóng) → BÓNG / PHIM (电影).',
    '东': 'Mặt trời mọc sau thân cây hướng Đông → PHƯƠNG ĐÔNG (东西 đồ vật).',
    '西': 'Hình tổ chim lúc mặt trời lặn về Tây → PHƯƠNG TÂY (西瓜 dưa hấu).',
    '都': 'Hình–Thanh: 者 + bộ Ấp 阝 (đô thị) → ĐỀU / THỦ ĐÔ.',
    '对': 'Bên trái 又 (bàn tay) + 寸 (thước tấc/chuẩn mực) → ĐÚNG / ĐỐI VỚI.',
    '儿': 'Hai nét chân em bé bước đi (tách rời, khác 几) → CON / NHI HÓA.',
    '机': 'Bộ Mộc 木 (xưa máy làm bằng gỗ) + 几 (jī gợi âm) → MÁY MÓC (飞机, 手机).',
    '钟': 'Hình–Thanh: bộ Kim 钅 (kim loại) + 中 (zhōng gợi âm) → ĐỒNG HỒ / PHÚT (分钟).',
    '兴': 'Ba chấm trên như pháo hoa + khung nâng lên → HỨNG KHỞI (高兴 vui vẻ).',
    '个': 'Trên là 人 (người), dưới là nét sổ 丨 (một chiếc) → CÁI / CHIẾC (lượng từ chung).',
    '工': 'Hình chiếc thước thợ nối trời và đất → CÔNG VIỆC / THỢ (工作).',
    '作': 'Bộ Nhân đứng 亻 (người) + 乍 → LÀM VIỆC (工作).',
    '号': 'Trên có 口 (miệng gọi), dưới là 丂 → SỐ HIỆU / NGÀY TRONG THÁNG.',
    '和': 'Bộ Hòa 禾 (lúa) + 口 (miệng) — ai cũng có lúa ăn thì hòa thuận → VÀ / HÒA.',
    '很': 'Bộ Xích 彳 (bước chân) + 艮 (gợi âm) → RẤT.',
    '后': 'Dưới có 口, nét phẩy bao trên → PHÍA SAU / SAU NÀY.',
    '面': 'Khung vuông bao quanh khuôn mặt → MẶT / BỀ MẶT / MÌ (面条).',
    '会': 'Trên là 人 (mái họp), dưới là 云 (mây/nói) → BIẾT / SẼ / HỘI HỌP.',
    '站': 'Bộ Lập 立 (đứng) + 占 (zhàn gợi âm) → ĐỨNG / TRẠM GA (火车站).',
    '几': 'Hình cái bàn trà nhỏ có hai nét nối góc trên → MẤY (số nhỏ).',
    '叫': 'Bộ Khẩu 口 (miệng) + 丩 (gợi âm) → GỌI / TÊN LÀ.',
    '今': 'Trên là mái 人, dưới đóng chốt giữ thời điểm này → HÔM NAY (今天, 今年).',
    '九': 'Hình cánh tay cong vươn hết cỡ → số 9 (chín).',
    '见': 'Bộ Mục 目 (mắt) đặt trên đôi chân 儿 → NHÌN THẤY / GẶP (再见).',
    '块': 'Hình–Thanh: bộ Thổ 土 (miếng đất) + 夬 (kuài gợi âm) → MIẾNG / ĐỒNG TIỀN.',
    '来': 'Hình bông lúa mạch trĩu hạt mang về → ĐẾN (khác 米 có nét trên cao hơn).',
    '老': 'Hình cụ già chống gậy có mái tóc dài → GIÀ / THẦY CÔ (老师).',
    '师': 'Nét sổ trái + 币 — người dẫn dắt đám đông → THẦY GIÁO (老师).',
    '了': 'Hình em bé quấn tã gọn một nét móc (bỏ nét ngang của 子) → RỒI.',
    '里': 'Ruộng 田 đặt trên đất 土 → BÊN TRONG / DẶM.',
    '零': 'Hình–Thanh: trên là 雨 (mưa rơi hạt nhỏ), dưới là 令 (líng gợi âm) → SỐ 0.',
    '六': 'Chấm trên, ngang giữa, hai chân đứng vững → số 6 (sáu).',
    '系': 'Trên có nét phẩy nối với bộ Mịch 糸 (sợi dây buộc) → LIÊN HỆ (没关系).',
    '名': 'Chiều tối 夕 trời tối không thấy mặt, dùng miệng 口 xưng tên → TÊN (名字).',
    '哪': 'Bộ Khẩu 口 (miệng hỏi) + 那 (nà) → NÀO / ĐÂU? (哪儿).',
    '那': 'Chỉ tay về phía xa đằng kia → KIA / ĐÓ.',
    '呢': 'Bộ Khẩu 口 (miệng hỏi) + 尼 (ní gợi âm) → THÌ SAO? (trợ từ ngữ khí).',
    '能': 'Chữ tượng hình con gấu khỏe mạnh → CÓ THỂ / NĂNG LỰC.',
    '年': 'Người gánh bó lúa thu hoạch xong một mùa → NĂM.',
    '友': 'Hình hai bàn tay nắm lấy nhau → BẠN BÈ (朋友).',
    '漂': 'Bộ Thủy 氵 (nước) + 票 (piào gợi âm) → NỔI / XINH ĐẸP (漂亮).',
    '亮': 'Ngọn đèn trên lầu cao (高 viết gọn) tỏa sáng → SÁNG / ĐẸP (漂亮).',
    '苹': 'Hình–Thanh: bộ Thảo 艹 (cây) + 平 (píng gợi âm) → TÁO (苹果).',
    '七': 'Một nét ngang cắt qua nét sổ cong móc → số 7 (bảy).',
    '前': 'Trên như mũi thuyền + 月 + 刂 (con dao rẽ nước đi tới) → PHÍA TRƯỚC.',
    '去': 'Người rời khỏi mảnh đất 土 → ĐI.',
    '识': 'Hình–Thanh: bộ Ngôn 讠 (lời nói) + 只 → NHẬN BIẾT / QUEN (认识).',
    '商': 'Mái quán bày hàng có miệng 口 rao bán → THƯƠNG MẠI (商店 cửa hàng).',
    '谁': 'Bộ Ngôn 讠 (lời nói hỏi) + 隹 (chim) → AI?.',
    '什': 'Bộ Nhân đứng 亻 + 十 (shí gợi âm) → CÁI GÌ (trong 什么).',
    '么': 'Nét phẩy + 厶 — âm nhẹ đi kèm 什 (什么), 怎 (怎么).',
    '候': 'Bộ Nhân 亻 đứng ngóng đợi thời khắc → LÚC / KHI (时候).',
    '觉': 'Trên có mái học (学 viết gọn), dưới có 见 (thấy) → CẢM THẤY (觉得) / GIẤC NGỦ (睡觉).',
    '四': 'Khung vuông 囗 chia 4 khoảng bên trong → số 4 (bốn).',
    '同': 'Khung 冂 (cùng mái nhà) + 一 + 口 (cùng một lời) → CÙNG (同学 bạn học).',
    '喂': 'Hình–Thanh: bộ Khẩu 口 (miệng gọi) + 畏 (wèi gợi âm) → A LÔ!.',
    '五': 'Hai nét ngang trên dưới nối bằng đường chéo ở giữa → số 5 (năm).',
    '喜': 'Trên có trống lễ (壴), dưới có miệng 口 cười → VUI / THÍCH (喜欢).',
    '欢': 'Bàn tay 又 + 欠 (há miệng cười) → VUI VẺ (喜欢, 欢迎).',
    '先': 'Đôi chân 儿 bước đi lên phía trước → TRƯỚC / TIÊN SINH (先生).',
    '生': 'Mầm cây non nhú lên khỏi mặt đất 土 → SINH RA / HỌC SINH / BÁC SĨ.',
    '姐': 'Hình–Thanh: bộ Nữ 女 (phụ nữ) + 且 (gợi âm) → CHỊ GÁI (姐姐).',
    '些': 'Trên là 此 (này), dưới là 二 (hai/vài) → MỘT VÀI (一些, 这些).',
    '写': 'Mái 冖 + 与 — tay cầm bút đặt lên giấy viết → VIẾT.',
    '期': 'Hình–Thanh: 其 (qí gợi âm) + 月 (mặt trăng chu kỳ) → KỲ / TUẦN (星期).',
    '习': 'Hình cánh chim non tập vỗ cánh bay đi bay lại → TẬP / ÔN TẬP (学习).',
    '服': 'Bộ Nguyệt/Nhục 月 + 卩 + 又 — ôm vừa thân người → TRANG PHỤC (衣服) / PHỤC VỤ.',
    '医': 'Khung hộp đựng mũi tên (矢) — xưa rút tên chữa thương → Y TẾ (医生, 医院).',
    '院': 'Bộ Phụ 阝 (bức tường) + 完 (trọn vẹn) → KHUÔN VIÊN / BỆNH VIỆN (医院).',
    '再': 'Một nét ngang + khung xếp chồng hai lớp → LẠI / LẦN NỮA (再见).',
    '怎': 'Trên là 乍 (gợi âm), dưới là 心 (suy nghĩ) → THẾ NÀO (怎么).',
    '样': 'Hình–Thanh: bộ Mộc 木 (khuôn gỗ) + 羊 (yáng gợi âm) → DÁNG VẺ / KIỂU (怎么样).',
    '住': 'Hình–Thanh: bộ Nhân đứng 亻 (người) + 主 (zhǔ gợi âm) → Ở / SINH SỐNG.',
    '做': 'Bộ Nhân đứng 亻 (người) + 故 (cũ/việc) → LÀM.',
    '吧': 'Hình–Thanh: bộ Khẩu 口 (ngữ khí) + 巴 (bā gợi âm) → NHÉ / ĐI (đề nghị).',
    '帮': 'Hình–Thanh: 邦 (bāng gợi âm) + 巾 (khăn tay trợ giúp) → GIÚP ĐỠ (帮助).',
    '报': 'Bộ Thủ 扌 (tay) + 卩 + 又 → BÁO TIN / TỜ BÁO (报纸).',
    '宾': 'Mái nhà 宀 + 兵 (gợi âm bīn) → KHÁCH QUÝ (宾馆 khách sạn).',
    '唱': 'Bộ Khẩu 口 (miệng) + 昌 (chāng gợi âm) → HÁT (唱歌).',
    '歌': 'Hình–Thanh: 哥 (gē gợi âm) + 欠 (há miệng hát) → BÀI HÁT (唱歌).',
    '次': 'Hai chấm 冫 + 欠 — thứ tự nối tiếp từng lượt → LẦN (两次).',
    '错': 'Bộ Kim 钅 + 昔 (xưa) — khắc lệch trên kim loại → SAI.',
    '篮': 'Bộ Trúc ⺮ (đan bằng tre) + 监 → CÁI GIỎ / RỔ (打篮球 bóng rổ).',
    '得': 'Bộ Xích 彳 (bước) + 日 + 寸 → ĐẠT ĐƯỢC / TRỢ TỪ BỔ NGỮ (跑得快).',
    '等': 'Bộ Trúc ⺮ + 寺 (chùa) — xếp thẻ tre theo thứ tự chờ → ĐỢI.',
    '弟': 'Hình sợi dây quấn theo thứ tự từ trên xuống → EM TRAI (弟弟).',
    '第': 'Bộ Trúc ⺮ (thẻ tre đánh số) + 弟 (dì gợi âm) → THỨ (第一 thứ nhất).',
    '懂': 'Hình–Thanh: bộ Tâm đứng 忄 (lòng hiểu) + 董 (dǒng gợi âm) → HIỂU.',
    '房': 'Bộ Hộ 户 (cửa phòng) + 方 (fāng gợi âm) → CĂN PHÒNG (房间).',
    '非': 'Hai cánh chim dang ngược chiều nhau → KHÔNG PHẢI / VÔ CÙNG (非常).',
    '常': 'Mái 尚 (gợi âm) + 巾 (lá cờ treo thường xuyên) → THƯỜNG XUYÊN (非常).',
    '务': 'Trên là 夂, dưới là 力 (sức lực) — dốc sức làm nhiệm vụ → PHỤC VỤ (服务员).',
    '员': 'Trên có 口 (người), dưới có 贝 (lương/vỏ sò) → NHÂN VIÊN (服务员).',
    '告': 'Con bò 牛 ở trên miệng 口 — tiếng bò kêu lớn báo tin → BÁO CHO BIẾT (告诉).',
    '诉': 'Bộ Ngôn 讠 (lời nói) + 斥 → KỂ / NÓI CHO BIẾT (告诉).',
    '哥': 'Hai chữ 可 (khả năng) chồng lên nhau — người anh gánh vác gấp đôi → ANH TRAI (哥哥).',
    '公': 'Trên là 八 (chia đều), dưới là 厶 (tư) — chia công bằng → CÔNG CỘNG (公司, 公共汽车).',
    '共': 'Hai bàn tay cùng nâng chung một vật → CHUNG / TỔNG CỘNG (公共, 一共).',
    '汽': 'Hình–Thanh: bộ Thủy 氵 (hơi nước) + 气 (qì gợi âm) → HƠI / ĐỘNG CƠ (公共汽车).',
    '司': 'Khung quản lý + 口 (ra lệnh) → CÔNG TY / QUẢN LÝ (公司).',
    '还': 'Bộ Sước 辶 (đi vòng lại) + 不 → VẪN / CÒN / TRẢ LẠI.',
    '孩': 'Hình–Thanh: bộ Tử 子 (trẻ nhỏ) + 亥 (gợi âm hái) → ĐỨA TRẺ (孩子).',
    '迎': 'Bộ Sước 辶 (bước ra đón) + 卬 → ĐÓN CHÀO (欢迎).',
    '答': 'Bộ Trúc ⺮ + 合 (khớp nhau) → TRẢ LỜI (回答).',
    '场': 'Bộ Thổ 土 (đất rộng) + 扬 viết gọn → BÃI / SÂN (机场 sân bay).',
    '鸡': 'Bàn tay 又 + bộ Điểu 鸟 (loài chim) → CON GÀ (鸡蛋 trứng gà).',
    '蛋': 'Trên là 疋, dưới là 虫 — quả trứng → QUẢ TRỨNG (鸡蛋).',
    '件': 'Bộ Nhân 亻 (người) + 牛 (con bò) — tách từng phần lớn → CHIẾC / VIỆC (lượng từ).',
    '教': 'Bên trái 孝 (dạy dỗ trẻ), bên phải 攵 (tay cầm thước chỉ) → DẠY HỌC (教室).',
    '室': 'Mái nhà 宀 + 至 (đến nơi dừng chân) → CĂN PHÒNG (教室 phòng học).',
    '介': 'Người 人 đứng giữa hai bên để kết nối → GIỚI THIỆU (介绍).',
    '绍': 'Bộ Mịch 纟 (sợi nối) + 召 (gợi âm) → NỐI / GIỚI THIỆU (介绍).',
    '就': 'Bên trái 京 (kinh đô/cao) + 尤 → THÌ / NGAY / CHÍNH LÀ.',
    '咖': 'Phiên âm từ “coffee”: bộ Khẩu 口 (đồ uống) + 加 (jiā → kā) → CÀ PHÊ (咖啡).',
    '啡': 'Phiên âm từ “coffee”: bộ Khẩu 口 (đồ uống) + 非 (fēi gợi âm) → CÀ PHÊ (咖啡).',
    '始': 'Bộ Nữ 女 + 台 — khởi nguồn ban đầu → BẮT ĐẦU (开始).',
    '考': 'Trên là bộ Lão 耂 (thầy lớn tuổi) hỏi bài → THI CỬ (考试).',
    '试': 'Hình–Thanh: bộ Ngôn 讠 + 式 (shì gợi âm) → THỬ / THI (考试).',
    '可': 'Nét ngang + 口 + móc — gật đầu chấp thuận → CÓ THỂ (可以).',
    '以': 'Hình cái cày công cụ → DÙNG / ĐỂ (可以 có thể).',
    '课': 'Bộ Ngôn 讠 (lời giảng) + 果 (kết quả) → BÀI HỌC / TIẾT HỌC.',
    '乐': 'Hình cây đàn cổ có dây rung vui tai → VUI VẺ (快乐) / ÂM NHẠC.',
    '累': 'Trên là 田 (cày ruộng), dưới là 糸 (buộc dây kéo nặng) → MỆT MỎI.',
    '离': 'Hình con thú rời khỏi mạng lưới → RỜI XA / CÁCH (khoảng cách).',
    '两': 'Khung có hai chữ 人 sóng đôi đối xứng → HAI (đi với lượng từ).',
    '旅': 'Bên trái 方 (lá cờ) + người xếp hàng đi xa → DU LỊCH (旅游).',
    '每': 'Trên là 人, dưới là 母 (mẹ chăm từng người) → MỖI (每天).',
    '妹': 'Hình–Thanh: bộ Nữ 女 (phụ nữ) + 未 (gợi âm) → EM GÁI (妹妹).',
    '条': 'Trên là 夂, dưới là 木 (cành cây dài mảnh) → SỢI / CHIẾC DÀI (面条).',
    '奶': 'Hình–Thanh: bộ Nữ 女 (phụ nữ) + 乃 (nǎi gợi âm) → SỮA / BÀ NỘI (牛奶).',
    '旁': 'Trên là 立 + 冖, dưới là 方 (fāng → páng) → BÊN CẠNH (旁边).',
    '边': 'Bộ Sước 辶 (lối đi) + 力 → BÊN / CẠNH (旁边, 左边, 右边).',
    '步': 'Trên là 止 (bàn chân), dưới là 少 — hai bước chân nối tiếp → BƯỚC CHÂN (跑步).',
    '便': 'Bộ Nhân 亻 + 更 (đổi cho thuận lợi) → THUẬN TIỆN / RẺ (便宜).',
    '宜': 'Mái nhà 宀 + 且 (bày mâm cúng ngay ngắn) → THÍCH HỢP / RẺ (便宜).',
    '票': 'Trên là 覀, dưới là 示 (tờ giấy thông báo) → TẤM VÉ (火车票).',
    '妻': 'Hình bàn tay cầm trâm cài tóc cho người phụ nữ 女 → VỢ (妻子).',
    '千': 'Chữ 十 (mười) thêm nét phẩy trên đầu → MỘT NGHÌN (1000).',
    '铅': 'Bộ Kim 钅 (kim loại chì) + 㕣 → CHÌ (铅笔 bút chì).',
    '让': 'Bộ Ngôn 讠 (lời nói) + 上 (nhường lên trên) → NHƯỜNG / BẢO / ĐỂ AI LÀM GÌ.',
    '班': 'Hai chữ 王 (ngọc) tách bởi bộ Đao ở giữa — phân chia ca kíp → CA LÀM / LỚP (上班).',
    '身': 'Hình dáng cơ thể người nhìn nghiêng → THÂN THỂ (身体).',
    '体': 'Bộ Nhân 亻 (người) + 本 (gốc rễ) — gốc của con người là cơ thể → THỂ CHẤT (身体).',
    '事': 'Bàn tay cầm bút ghi chép công việc → SỰ VIỆC (事情).',
    '情': 'Hình–Thanh: bộ Tâm đứng 忄 (cảm xúc) + 青 (qīng gợi âm) → TÌNH CẢM / SỰ VIỆC (事情).',
    '表': 'Áo khoác ngoài lộ rõ mặt → BỀ MẶT / ĐỒNG HỒ (手表).',
    '虽': 'Trên có 口, dưới có 虫 (sâu) → TUY RẰNG (虽然).',
    '然': 'Trên là thịt/chó, dưới là bốn chấm lửa 灬 — nướng lửa → TỰ NHIÊN / VẬY (虽然).',
    '但': 'Hình–Thanh: bộ Nhân 亻 + 旦 (dàn gợi âm) → NHƯNG (但是).',
    '足': 'Trên có 口 (đầu gối), dưới là 止 (bàn chân) → BÀN CHÂN (踢足球).',
    '题': '是 + 页 (trang đầu cuốn sách) → ĐỀ BÀI / CÂU HỎI (问题).',
    '舞': 'Hình vũ công cầm dải lụa múa, dưới có đôi chân bước → NHẢY MÚA (跳舞).',
    '外': 'Chiều tối 夕 + 卜 (xem bói ngoài nhà) → BÊN NGOÀI.',
    '完': 'Mái nhà 宀 + 元 (wán gợi âm) — xây xong cả mái nhà → XONG / HOÀN THÀNH.',
    '往': 'Bộ Xích 彳 (bước đi) + 主 → HƯỚNG VỀ PHÍA (往前走).',
    '为': 'Chấm lửa và nét cong như bàn tay hành động → VÌ / LÀM (为什么, 因为).',
    '希': 'Trên là 乂, dưới là 布 (tấm vải thưa) → HY VỌNG (希望).',
    '望': '亡 + 月 (ngắm trăng) + 王 — ngẩng mặt trông ngóng → MONG ĐỢI (希望).',
    '新': 'Bên trái 亲 (cây gỗ), bên phải 斤 (cái rìu chặt gỗ mới) → MỚI.',
    '姓': 'Bộ Nữ 女 (thời mẫu hệ theo họ mẹ) + 生 (sinh ra) → HỌ (tên họ).',
    '息': 'Trên là 自 (mũi thở), dưới là 心 (tim) — tim mũi điều hòa → NGHỈ NGƠI (休息).',
    '颜': '彦 (đẹp) + 页 (khuôn mặt) → MÀU SẮC / NHAN SẮC (颜色).',
    '色': 'Dáng vẻ lộ ra trên gương mặt → MÀU SẮC (颜色, 红色).',
    '肉': 'Hình miếng thịt có hai đường gân bên trong → THỊT (羊肉).',
    '要': 'Trên là 覀, dưới là 女 — hai tay ôm chặt điều mình cần → MUỐN / CẦN / SẮP.',
    '也': 'Chữ ngắn 3 nét rất quen (có trong 他, 她) → CŨNG.',
    '已': 'Giống hình 己 nhưng nét sổ hơi nhô lên nửa chừng → ĐÃ (已经).',
    '经': 'Bộ Mịch 纟 (sợi dệt) + 巠 → TRẢI QUA / ĐÃ (已经).',
    '意': 'Trên là 音 (âm thanh), dưới là 心 (trái tim) — tiếng nói từ tâm → Ý NGHĨA (意思).',
    '思': 'Trên là 田 (bộ não), dưới là 心 (trái tim) — suy tư bằng đầu và tim → SUY NGHĨ (意思).',
    '因': 'Người 大 nằm trong khung 囗 (tấm chiếu) — dựa vào nguyên nhân → BỞI VÌ (因为).',
    '所': 'Cửa 户 + rìu 斤 — nơi chốn / cho nên → CHO NÊN (所以).',
    '泳': 'Hình–Thanh: bộ Thủy 氵 (nước) + 永 (yǒng gợi âm) → BƠI (游泳).',
    '右': 'Bàn tay cầm thức ăn đưa vào miệng 口 (tay phải) → BÊN PHẢI (右边).',
    '运': 'Bộ Sước 辶 (di chuyển) + 云 (mây trôi) → VẬN ĐỘNG / VẬN CHUYỂN (运动).',
    '张': 'Bộ Cung 弓 (cánh cung) + 长 (kéo dài ra) → CĂNG RA / TỜ (lượng từ).',
    '丈': 'Chữ 十 + nét phẩy dài — đơn vị đo chiều cao đàn ông xưa → CHỒNG (丈夫).',
    '夫': 'Người lớn 大 thêm nét ngang cài trâm trưởng thành → CHỒNG / ĐÀN ÔNG (丈夫).',
    '着': 'Trên là 羊 viết gọn, dưới là 目 (mắt nhìn chằm chằm) → ĐANG (trạng thái).',
    '真': 'Trên là 十, giữa là 目 (mắt nhìn kỹ ba nét ngang), dưới có chân → THẬT.',
    '正': 'Một nét ngang 一 chặn trên 止 (bước ngay ngắn) → CHÍNH / ĐANG (正在).',
    '知': 'Bên trái 矢 (mũi tên bay nhanh), bên phải 口 (nói ngay được) → BIẾT (知道).',
    '道': 'Bộ Sước 辶 (con đường) + 首 (cái đầu dẫn lối) → CON ĐƯỜNG / BIẾT (知道).',
    '准': 'Hai chấm 冫 + 隹 (chim) — ngắm chuẩn mục tiêu → CHUẨN BỊ (准备).',
    '备': 'Trên là 夂, dưới là 田 (tích lương từ ruộng) → CHUẨN BỊ (准备).',
    '自': 'Hình sống mũi — khi chỉ vào mình người xưa chỉ vào mũi → TỰ MÌNH (自行车).',
    '行': 'Hình ngã tư đường phố hai bên → ĐI / ĐƯỢC (自行车 xe đạp).',
    '最': 'Trên là 曰, dưới là 取 (lấy hết phần hơn) → NHẤT.',
    '左': 'Bàn tay cầm thước thợ 工 (tay trái giữ thước) → BÊN TRÁI (左边).'
  };

  // 2. 6 Sơ đồ mặt cắt khoang miệng SVG trực quan cho người mới từ số 0
  const MOUTH_SVG = [
    {
      title: '1. Bật hơi: b vs p',
      tip: 'Hai môi khép kín rồi bật mở. Âm p đẩy luồng hơi mạnh (mũi tên đỏ) làm tờ giấy trước miệng rung rõ.',
      svg: '<svg viewBox="0 0 220 110" aria-hidden="true"><rect width="220" height="110" rx="12" fill="var(--soft)"/><path d="M25 22h110q25 0 25 22v6H95q-15 0-22 14H25z" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><path d="M160 50c-12 0-14 14 0 14" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/><path d="M160 64c-12 0-14 14 0 14" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/><path d="M168 58h36m-8-7 8 7-8 7" fill="none" stroke="var(--red)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><text x="16" y="98" font-size="11" fill="var(--mut)">Hai môi khép → bật luồng hơi ra ngoài</text></svg>'
    },
    {
      title: '2. Đầu lưỡi thẳng: z · c · s',
      tip: 'Đầu lưỡi duỗi thẳng chạm sát mặt sau răng cửa (không cong lên). Tạo tiếng xì nhẹ ở khe răng.',
      svg: '<svg viewBox="0 0 220 110" aria-hidden="true"><rect width="220" height="110" rx="12" fill="var(--soft)"/><path d="M20 26q70-12 130 14v14h-12V44q-50-14-118-6z" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><rect x="148" y="40" width="9" height="18" rx="2" fill="#fff" stroke="var(--ink)" stroke-width="1.8"/><rect x="148" y="64" width="9" height="16" rx="2" fill="#fff" stroke="var(--ink)" stroke-width="1.8"/><path d="M35 84q55-18 110-16" fill="none" stroke="var(--red)" stroke-width="7" stroke-linecap="round"/><circle cx="145" cy="68" r="5" fill="var(--red)"/><text x="16" y="100" font-size="11" fill="var(--mut)">Đầu lưỡi thẳng sau răng cửa (z, c, s)</text></svg>'
    },
    {
      title: '3. Uốn lưỡi: zh · ch · sh · r',
      tip: 'Cong nhẹ đầu lưỡi lên phía sau lợi răng trên (không chạm răng). Giữ nguyên tư thế lưỡi khi phát vần i (đọc gần “ư”).',
      svg: '<svg viewBox="0 0 220 110" aria-hidden="true"><rect width="220" height="110" rx="12" fill="var(--soft)"/><path d="M20 26q70-12 130 14v14h-12V44q-50-14-118-6z" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><rect x="148" y="40" width="9" height="18" rx="2" fill="#fff" stroke="var(--ink)" stroke-width="1.8"/><path d="M35 84q55-6 82-22 10-8 2-20" fill="none" stroke="var(--red)" stroke-width="7" stroke-linecap="round"/><circle cx="118" cy="40" r="5" fill="var(--red)"/><text x="16" y="100" font-size="11" fill="var(--mut)">Đầu lưỡi cong lên sau lợi trên</text></svg>'
    },
    {
      title: '4. Mặt lưỡi: j · q · x',
      tip: 'Đầu lưỡi hạ chạm sau răng dưới, nâng phần MẶT LƯỠI lên sát vòm miệng cứng. Môi kéo hơi dẹt như mỉm cười.',
      svg: '<svg viewBox="0 0 220 110" aria-hidden="true"><rect width="220" height="110" rx="12" fill="var(--soft)"/><path d="M20 26q70-12 130 14v14h-12V44q-50-14-118-6z" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><rect x="148" y="64" width="9" height="16" rx="2" fill="#fff" stroke="var(--ink)" stroke-width="1.8"/><path d="M35 84q35-44 65-42t45 32" fill="none" stroke="var(--red)" stroke-width="7" stroke-linecap="round"/><circle cx="98" cy="42" r="5" fill="var(--red)"/><text x="16" y="100" font-size="11" fill="var(--mut)">Mặt lưỡi nâng sát vòm cứng, đầu lưỡi hạ</text></svg>'
    },
    {
      title: '5. Nguyên âm tròn môi ü (女 · 鱼 · 去)',
      tip: 'Đặt lưỡi ở vị trí chữ “i” (đẩy về trước), đồng thời chu tròn môi nhỏ lại như thổi sáo (hình vòng tròn đỏ).',
      svg: '<svg viewBox="0 0 220 110" aria-hidden="true"><rect width="220" height="110" rx="12" fill="var(--soft)"/><path d="M30 80q45-36 92-28" fill="none" stroke="var(--t3)" stroke-width="7" stroke-linecap="round"/><text x="34" y="34" font-size="12" font-weight="700" fill="var(--t3)">Lưỡi như “i”</text><circle cx="166" cy="54" r="18" fill="none" stroke="var(--red)" stroke-width="5"/><circle cx="166" cy="54" r="6" fill="var(--red)"/><text x="134" y="92" font-size="11" font-weight="700" fill="var(--red)">Môi chu tròn “u”</text></svg>'
    },
    {
      title: '6. Vần mũi -n (trước) vs -ng (sau)',
      tip: '-n (xanh): đầu lưỡi chạm lợi trên, âm gọn. -ng (đỏ): cuống lưỡi nâng về phía ngạc mềm, âm vang qua mũi.',
      svg: '<svg viewBox="0 0 220 110" aria-hidden="true"><rect width="220" height="110" rx="12" fill="var(--soft)"/><path d="M20 26q70-12 130 14" fill="none" stroke="var(--line)" stroke-width="4"/><path d="M35 84q22-46 42-46" fill="none" stroke="var(--red)" stroke-width="6" stroke-linecap="round"/><circle cx="77" cy="36" r="5" fill="var(--red)"/><text x="48" y="22" font-size="11" font-weight="700" fill="var(--red)">-ng (sau)</text><path d="M90 82q32-24 44-42" fill="none" stroke="var(--t3)" stroke-width="6" stroke-linecap="round"/><circle cx="134" cy="40" r="5" fill="var(--t3)"/><text x="128" y="26" font-size="11" font-weight="700" fill="var(--t3)">-n (trước)</text><text x="16" y="101" font-size="11" fill="var(--mut)">So sánh vị trí khép lưỡi: an/ang · in/ing</text></svg>'
    }
  ];

  // 3. +24 Tranh SVG mới & 24 mục PIC_BANK mới (tổng 48 cảnh: 24 HSK 1 + 24 HSK 2, đảm bảo 0% lặp đề thi)
  const PIC_SVG_V2 = {
    school: '<svg viewBox="0 0 80 80"><path d="M12 34L40 16l28 18v30H12z" fill="#fbefd1" stroke="#97601f" stroke-width="2.5" stroke-linejoin="round"/><rect x="33" y="44" width="14" height="20" fill="#bd3926"/><circle cx="40" cy="30" r="5" fill="#fff" stroke="#97601f" stroke-width="2"/></svg>',
    tv: '<svg viewBox="0 0 80 80"><rect x="12" y="22" width="56" height="38" rx="5" fill="#e5ecfa" stroke="#405e9a" stroke-width="2.5"/><path d="M30 66h20M40 60v6M28 14l12 8 12-8" fill="none" stroke="#405e9a" stroke-width="2.5" stroke-linecap="round"/></svg>',
    movie: '<svg viewBox="0 0 80 80"><rect x="14" y="20" width="52" height="42" rx="5" fill="#fbe8de" stroke="#bd3926" stroke-width="2.5"/><polygon points="35,32 52,41 35,50" fill="#bd3926"/><path d="M14 29h52" stroke="#bd3926" stroke-width="2"/></svg>',
    cup: '<svg viewBox="0 0 80 80"><path d="M22 20h30l-4 44H26z" fill="#e5ecfa" stroke="#1f6fc4" stroke-width="2.5" stroke-linejoin="round"/><path d="M24 38h26" stroke="#1f6fc4" stroke-width="2" stroke-dasharray="4 3"/></svg>',
    table: '<svg viewBox="0 0 80 80"><rect x="12" y="28" width="56" height="8" rx="2" fill="#d9a87e" stroke="#97601f" stroke-width="2.5"/><path d="M18 36v28M62 36v28M26 36v20M54 36v20" stroke="#97601f" stroke-width="3" stroke-linecap="round"/></svg>',
    chair: '<svg viewBox="0 0 80 80"><path d="M24 16v48M56 42v22M24 42h32M24 24h24" fill="none" stroke="#97601f" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    family: '<svg viewBox="0 0 80 80"><circle cx="24" cy="28" r="7" fill="#fbe8de" stroke="#bd3926" stroke-width="2.2"/><circle cx="56" cy="28" r="7" fill="#def0e7" stroke="#21665b" stroke-width="2.2"/><circle cx="40" cy="36" r="5.5" fill="#fbefd1" stroke="#97601f" stroke-width="2.2"/><path d="M14 58c0-10 20-10 20 0M46 58c0-10 20-10 20 0M32 60c0-8 16-8 16 0" fill="none" stroke="#242b2a" stroke-width="2.5" stroke-linecap="round"/></svg>',
    money: '<svg viewBox="0 0 80 80"><rect x="12" y="24" width="56" height="34" rx="5" fill="#def0e7" stroke="#1f8a4c" stroke-width="2.5"/><circle cx="40" cy="41" r="10" fill="#fff" stroke="#1f8a4c" stroke-width="2"/><text x="40" y="46" text-anchor="middle" font-size="14" font-weight="700" fill="#1f8a4c">¥</text></svg>',
    write: '<svg viewBox="0 0 80 80"><path d="M18 62l8-22 30-26 10 10-26 30z" fill="#fbefd1" stroke="#97601f" stroke-width="2.5" stroke-linejoin="round"/><path d="M18 62h44" stroke="#bd3926" stroke-width="2.5" stroke-linecap="round"/></svg>',
    call: '<svg viewBox="0 0 80 80"><path d="M22 20c-4 14 8 36 24 44l10-8-8-10-6 4c-6-4-12-10-16-16l4-6-8-8z" fill="#def0e7" stroke="#21665b" stroke-width="2.5" stroke-linejoin="round"/></svg>',
    doctor: '<svg viewBox="0 0 80 80"><circle cx="40" cy="24" r="10" fill="#fbe8de" stroke="#242b2a" stroke-width="2.2"/><path d="M20 62c0-14 40-14 40 0z" fill="#fff" stroke="#242b2a" stroke-width="2.2"/><path d="M40 44v12M34 50h12" stroke="#c8281f" stroke-width="3" stroke-linecap="round"/></svg>',
    train: '<svg viewBox="0 0 80 80"><rect x="18" y="16" width="44" height="42" rx="8" fill="#e5ecfa" stroke="#405e9a" stroke-width="2.5"/><rect x="24" y="24" width="32" height="16" rx="2" fill="#fff" stroke="#405e9a" stroke-width="2"/><circle cx="28" cy="48" r="3" fill="#bd3926"/><circle cx="52" cy="48" r="3" fill="#bd3926"/><path d="M24 58l-6 8M56 58l6 8M18 64h44" stroke="#405e9a" stroke-width="2.5" stroke-linecap="round"/></svg>',
    coffee: '<svg viewBox="0 0 80 80"><path d="M20 30h32v20a12 12 0 0 1-12 12h-8a12 12 0 0 1-12-12z" fill="#d9a87e" stroke="#6f4421" stroke-width="2.5"/><path d="M52 35h6a5 5 0 0 1 0 10h-6M30 22c0-4 4-4 4-8M40 22c0-4 4-4 4-8" fill="none" stroke="#6f4421" stroke-width="2.5" stroke-linecap="round"/></svg>',
    noodle: '<svg viewBox="0 0 80 80"><path d="M16 42h48a24 24 0 0 1-48 0z" fill="#fbefd1" stroke="#bd3926" stroke-width="2.5"/><path d="M24 42V22M32 42V20M40 42V22M48 42V24M20 22h40" fill="none" stroke="#97601f" stroke-width="2.5" stroke-linecap="round"/></svg>',
    milk: '<svg viewBox="0 0 80 80"><path d="M28 24l6-10h12l6 10v40H28z" fill="#fff" stroke="#1f6fc4" stroke-width="2.5" stroke-linejoin="round"/><path d="M28 38h24" stroke="#1f6fc4" stroke-width="2"/><rect x="34" y="44" width="12" height="10" rx="2" fill="#e5ecfa"/></svg>',
    egg: '<svg viewBox="0 0 80 80"><ellipse cx="40" cy="42" rx="18" ry="24" fill="#fbefd1" stroke="#97601f" stroke-width="2.5"/><circle cx="40" cy="46" r="7" fill="#ffd43b"/></svg>',
    fish: '<svg viewBox="0 0 80 80"><path d="M16 40c10-16 32-16 44 0-12 16-34 16-44 0zm44 0l10-10v20z" fill="#e5ecfa" stroke="#1f6fc4" stroke-width="2.5" stroke-linejoin="round"/><circle cx="28" cy="38" r="2.5" fill="#242b2a"/></svg>',
    paper: '<svg viewBox="0 0 80 80"><rect x="16" y="16" width="48" height="50" rx="4" fill="#fff" stroke="#242b2a" stroke-width="2.5"/><rect x="24" y="24" width="16" height="14" fill="#fbe8de"/><path d="M46 26h12M46 34h12M24 46h34M24 54h26" stroke="#242b2a" stroke-width="2.2" stroke-linecap="round"/></svg>',
    watch: '<svg viewBox="0 0 80 80"><rect x="32" y="10" width="16" height="60" rx="3" fill="#fbe8de" stroke="#97601f" stroke-width="2"/><circle cx="40" cy="40" r="16" fill="#fff" stroke="#bd3926" stroke-width="2.5"/><path d="M40 30v10l7 4" fill="none" stroke="#242b2a" stroke-width="2.5" stroke-linecap="round"/></svg>',
    pill: '<svg viewBox="0 0 80 80"><rect x="18" y="30" width="44" height="20" rx="10" transform="rotate(-30 40 40)" fill="#ffd8d0" stroke="#c8281f" stroke-width="2.5"/><path d="M35 31l10 18" stroke="#c8281f" stroke-width="2.5"/></svg>',
    sing: '<svg viewBox="0 0 80 80"><circle cx="30" cy="54" r="8" fill="#fbe8de" stroke="#bd3926" stroke-width="2.5"/><circle cx="56" cy="46" r="8" fill="#fbe8de" stroke="#bd3926" stroke-width="2.5"/><path d="M38 54V22l26-6v30" fill="none" stroke="#bd3926" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    basket: '<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="24" fill="#f5a43a" stroke="#97601f" stroke-width="2.5"/><path d="M16 40h48M40 16v48M22 24c10 10 10 22 0 32M58 24c-10 10-10 22 0 32" fill="none" stroke="#97601f" stroke-width="2"/></svg>',
    hotel: '<svg viewBox="0 0 80 80"><rect x="18" y="14" width="44" height="52" rx="4" fill="#e5ecfa" stroke="#405e9a" stroke-width="2.5"/><path d="M26 24h8M46 24h8M26 36h8M46 36h8M35 66V50h10v16" fill="none" stroke="#405e9a" stroke-width="2.5" stroke-linecap="round"/></svg>',
    door: '<svg viewBox="0 0 80 80"><rect x="22" y="14" width="36" height="54" rx="2" fill="#fbefd1" stroke="#97601f" stroke-width="2.5"/><circle cx="50" cy="42" r="3" fill="#bd3926"/></svg>'
  };

  const PIC_BANK_V2 = [
    { lv: 1, pic: 'school', z: '我上午八点去学校。', p: 'Wǒ shàngwǔ bā diǎn qù xuéxiào.', v: 'Tám giờ sáng tôi đến trường.' },
    { lv: 1, pic: 'tv', z: '他儿子在看电视。', p: 'Tā érzi zài kàn diànshì.', v: 'Con trai anh ấy đang xem ti vi.' },
    { lv: 1, pic: 'movie', z: '明天我们一起去看电影。', p: 'Míngtiān wǒmen yìqǐ qù kàn diànyǐng.', v: 'Ngày mai chúng tôi cùng đi xem phim.' },
    { lv: 1, pic: 'cup', z: '我想喝一杯冷水。', p: 'Wǒ xiǎng hē yì bēi lěng shuǐ.', v: 'Tôi muốn uống một cốc nước lạnh.' },
    { lv: 1, pic: 'table', z: '书在桌子上。', p: 'Shū zài zhuōzi shang.', v: 'Sách ở trên bàn.' },
    { lv: 1, pic: 'chair', z: '小猫在椅子下面。', p: 'Xiǎo māo zài yǐzi xiàmiàn.', v: 'Mèo con ở dưới ghế.' },
    { lv: 1, pic: 'family', z: '我家有三口人：爸爸、妈妈和我。', p: 'Wǒ jiā yǒu sān kǒu rén: bàba, māma hé wǒ.', v: 'Nhà tôi có ba người: bố, mẹ và tôi.' },
    { lv: 1, pic: 'money', z: '这个东西五十块钱。', p: 'Zhège dōngxi wǔshí kuài qián.', v: 'Món đồ này năm mươi tệ.' },
    { lv: 1, pic: 'write', z: '学生在写汉字。', p: 'Xuésheng zài xiě Hànzì.', v: 'Học sinh đang viết chữ Hán.' },
    { lv: 1, pic: 'call', z: '他在给朋友打电话。', p: 'Tā zài gěi péngyou dǎ diànhuà.', v: 'Anh ấy đang gọi điện cho bạn.' },
    { lv: 1, pic: 'doctor', z: '李医生工作非常忙。', p: 'Lǐ yīshēng gōngzuò fēicháng máng.', v: 'Bác sĩ Lý làm việc rất bận.' },
    { lv: 1, pic: 'train', z: '火车站离这儿不远。', p: 'Huǒchēzhàn lí zhèr bù yuǎn.', v: 'Ga tàu hỏa cách đây không xa.' },
    { lv: 2, pic: 'coffee', z: '请给我一杯热咖啡。', p: 'Qǐng gěi wǒ yì bēi rè kāfēi.', v: 'Cho tôi một cốc cà phê nóng.' },
    { lv: 2, pic: 'noodle', z: '中午我吃了一碗面条。', p: 'Zhōngwǔ wǒ chī le yì wǎn miàntiáo.', v: 'Buổi trưa tôi đã ăn một bát mì.' },
    { lv: 2, pic: 'milk', z: '妹妹每天早上喝牛奶。', p: 'Mèimei měitiān zǎoshang hē niúnǎi.', v: 'Em gái sáng nào cũng uống sữa.' },
    { lv: 2, pic: 'egg', z: '妈妈让我去买鸡蛋。', p: 'Māma ràng wǒ qù mǎi jīdàn.', v: 'Mẹ bảo tôi đi mua trứng gà.' },
    { lv: 2, pic: 'fish', z: '这个饭店的鱼很好吃。', p: 'Zhège fàndiàn de yú hěn hǎochī.', v: 'Cá ở nhà hàng này rất ngon.' },
    { lv: 2, pic: 'paper', z: '爸爸正在房间里看报纸。', p: 'Bàba zhèngzài fángjiān li kàn bàozhǐ.', v: 'Bố đang đọc báo trong phòng.' },
    { lv: 2, pic: 'watch', z: '这块新手表很贵。', p: 'Zhè kuài xīn shǒubiǎo hěn guì.', v: 'Chiếc đồng hồ mới này rất đắt.' },
    { lv: 2, pic: 'pill', z: '生病了要每天吃三次药。', p: 'Shēngbìng le yào měitiān chī sān cì yào.', v: 'Bị ốm phải uống thuốc mỗi ngày ba lần.' },
    { lv: 2, pic: 'sing', z: '姐姐唱歌唱得非常好听。', p: 'Jiějie chànggē chàng de fēicháng hǎotīng.', v: 'Chị gái hát vô cùng hay.' },
    { lv: 2, pic: 'basket', z: '哥哥周末喜欢打篮球。', p: 'Gēge zhōumò xǐhuan dǎ lánqiú.', v: 'Cuối tuần anh trai thích chơi bóng rổ.' },
    { lv: 2, pic: 'hotel', z: '我们住在火车站旁边的宾馆。', p: 'Wǒmen zhù zài huǒchēzhàn pángbiān de bīnguǎn.', v: 'Chúng tôi ở khách sạn cạnh ga tàu.' },
    { lv: 2, pic: 'door', z: '门开着，请进吧。', p: 'Mén kāi zhe, qǐng jìn ba.', v: 'Cửa đang mở, mời vào đi.' }
  ];

  // 4. Ngân hàng 5 từ A–E điền 5 câu liên tiếp chuẩn format Đọc HSK 1–2 (mỗi từ dùng 1 lần)
  const WORD_BANK_BLOCKS = [
    {
      lv: 1,
      bank: [['老师', 'lǎoshī'], ['苹果', 'píngguǒ'], ['医生', 'yīshēng'], ['杯子', 'bēizi'], ['学校', 'xuéxiào']],
      items: [
        { s: '我爸爸在医院工作，他是＿。', sp: 'Wǒ bàba zài yīyuàn gōngzuò, tā shì __.', ans: 2, full: '我爸爸在医院工作，他是医生。', fp: 'Wǒ bàba zài yīyuàn gōngzuò, tā shì yīshēng.', v: 'Bố tôi làm ở bệnh viện, ông là bác sĩ.' },
        { s: '桌子上有一个＿，里面有茶。', sp: 'Zhuōzi shang yǒu yí ge __, lǐmiàn yǒu chá.', ans: 3, full: '桌子上有一个杯子，里面有茶。', fp: 'Zhuōzi shang yǒu yí ge bēizi, lǐmiàn yǒu chá.', v: 'Trên bàn có một cái cốc, bên trong có trà.' },
        { s: '我每天上午八点去＿学习。', sp: 'Wǒ měitiān shàngwǔ bā diǎn qù __ xuéxí.', ans: 4, full: '我每天上午八点去学校学习。', fp: 'Wǒ měitiān shàngwǔ bā diǎn qù xuéxiào xuéxí.', v: 'Sáng nào 8 giờ tôi cũng đến trường học.' },
        { s: '李＿教我们说汉语。', sp: 'Lǐ __ jiāo wǒmen shuō Hànyǔ.', ans: 0, full: '李老师教我们说汉语。', fp: 'Lǐ lǎoshī jiāo wǒmen shuō Hànyǔ.', v: 'Thầy Lý dạy chúng tôi nói tiếng Hán.' },
        { s: '这些＿三块钱一个，很好吃。', sp: 'Zhèxiē __ sān kuài qián yí ge, hěn hǎochī.', ans: 1, full: '这些苹果三块钱一个，很好吃。', fp: 'Zhèxiē píngguǒ sān kuài qián yí ge, hěn hǎochī.', v: 'Mấy quả táo này ba tệ một quả, rất ngon.' }
      ]
    },
    {
      lv: 1,
      bank: [['坐', 'zuò'], ['喝', 'hē'], ['买', 'mǎi'], ['看', 'kàn'], ['写', 'xiě']],
      items: [
        { s: '明天我＿飞机去北京。', sp: 'Míngtiān wǒ __ fēijī qù Běijīng.', ans: 0, full: '明天我坐飞机去北京。', fp: 'Míngtiān wǒ zuò fēijī qù Běijīng.', v: 'Ngày mai tôi đi máy bay đến Bắc Kinh.' },
        { s: '我想＿一杯热茶。', sp: 'Wǒ xiǎng __ yì bēi rè chá.', ans: 1, full: '我想喝一杯热茶。', fp: 'Wǒ xiǎng hē yì bēi rè chá.', v: 'Tôi muốn uống một cốc trà nóng.' },
        { s: '这个汉字我会读，但是不会＿。', sp: 'Zhège Hànzì wǒ huì dú, dànshì bú huì __.', ans: 4, full: '这个汉字我会读，但是不会写。', fp: 'Zhège Hànzì wǒ huì dú, dànshì bú huì xiě.', v: 'Chữ Hán này tôi biết đọc nhưng không biết viết.' },
        { s: '昨天我去商店＿了一件新衣服。', sp: 'Zuótiān wǒ qù shāngdiàn __ le yí jiàn xīn yīfu.', ans: 2, full: '昨天我去商店买了一件新衣服。', fp: 'Zuótiān wǒ qù shāngdiàn mǎi le yí jiàn xīn yīfu.', v: 'Hôm qua tôi ra cửa hàng mua một chiếc áo mới.' },
        { s: '星期天我们一起去＿电影吧。', sp: 'Xīngqītiān wǒmen yìqǐ qù __ diànyǐng ba.', ans: 3, full: '星期天我们一起去看电影吧。', fp: 'Xīngqītiān wǒmen yìqǐ qù kàn diànyǐng ba.', v: 'Chủ nhật chúng mình cùng đi xem phim nhé.' }
      ]
    },
    {
      lv: 2,
      bank: [['离', 'lí'], ['比', 'bǐ'], ['因为', 'yīnwèi'], ['正在', 'zhèngzài'], ['已经', 'yǐjīng']],
      items: [
        { s: '机场＿我家不太远，坐出租车二十分钟就到。', sp: 'Jīchǎng __ wǒ jiā bú tài yuǎn, zuò chūzūchē èrshí fēnzhōng jiù dào.', ans: 0, full: '机场离我家不太远，坐出租车二十分钟就到。', fp: 'Jīchǎng lí wǒ jiā bú tài yuǎn, zuò chūzūchē èrshí fēnzhōng jiù dào.', v: 'Sân bay cách nhà tôi không xa lắm, đi taxi 20 phút là tới.' },
        { s: '＿外面下雪了，所以我们不去跑步了。', sp: '__ wàimiàn xià xuě le, suǒyǐ wǒmen bú qù pǎobù le.', ans: 2, full: '因为外面下雪了，所以我们不去跑步了。', fp: 'Yīnwèi wàimiàn xià xuě le, suǒyǐ wǒmen bú qù pǎobù le.', v: 'Vì ngoài trời tuyết rơi rồi nên chúng tôi không đi chạy nữa.' },
        { s: '别打电话了，姐姐＿教室里上课呢。', sp: 'Bié dǎ diànhuà le, jiějie __ jiàoshì li shàngkè ne.', ans: 3, full: '别打电话了，姐姐正在教室里上课呢。', fp: 'Bié dǎ diànhuà le, jiějie zhèngzài jiàoshì li shàngkè ne.', v: 'Đừng gọi điện nữa, chị đang học trong lớp.' },
        { s: '西瓜＿苹果便宜一点儿。', sp: 'Xīguā __ píngguǒ piányi yìdiǎnr.', ans: 1, full: '西瓜比苹果便宜一点儿。', fp: 'Xīguā bǐ píngguǒ piányi yìdiǎnr.', v: 'Dưa hấu rẻ hơn táo một chút.' },
        { s: '第一道题我＿做完了，现在做第二题。', sp: 'Dì-yī dào tí wǒ __ zuò wán le, xiànzài zuò dì-èr tí.', ans: 4, full: '第一道题我已经做完了，现在做第二题。', fp: 'Dì-yī dào tí wǒ yǐjīng zuò wán le, xiànzài zuò dì-èr tí.', v: 'Câu thứ nhất tôi đã làm xong rồi, giờ làm câu hai.' }
      ]
    },
    {
      lv: 2,
      bank: [['便宜', 'piányi'], ['生病', 'shēngbìng'], ['介绍', 'jièshào'], ['准备', 'zhǔnbèi'], ['旅游', 'lǚyóu']],
      items: [
        { s: '我给你＿一下，这是我的新同学王明。', sp: 'Wǒ gěi nǐ __ yíxià, zhè shì wǒ de xīn tóngxué Wáng Míng.', ans: 2, full: '我给你介绍一下，这是我的新同学王明。', fp: 'Wǒ gěi nǐ jièshào yíxià, zhè shì wǒ de xīn tóngxué Wáng Míng.', v: 'Để tôi giới thiệu một chút, đây là bạn học mới Vương Minh.' },
        { s: '去年十月我第一次去北京＿。', sp: 'Qùnián shí yuè wǒ dì-yī cì qù Běijīng __.', ans: 4, full: '去年十月我第一次去北京旅游。', fp: 'Qùnián shí yuè wǒ dì-yī cì qù Běijīng lǚyóu.', v: 'Tháng 10 năm ngoái tôi lần đầu đi du lịch Bắc Kinh.' },
        { s: '他＿了，医生让他多休息。', sp: 'Tā __ le, yīshēng ràng tā duō xiūxi.', ans: 1, full: '他生病了，医生让他多休息。', fp: 'Tā shēngbìng le, yīshēng ràng tā duō xiūxi.', v: 'Anh ấy bị ốm rồi, bác sĩ dặn anh nghỉ ngơi nhiều.' },
        { s: '明天就要考试了，你＿好了吗？', sp: 'Míngtiān jiù yào kǎoshì le, nǐ __ hǎo le ma?', ans: 3, full: '明天就要考试了，你准备好了吗？', fp: 'Míngtiān jiù yào kǎoshì le, nǐ zhǔnbèi hǎo le ma?', v: 'Ngày mai thi rồi, bạn chuẩn bị xong chưa?' },
        { s: '这家商店的衣服很漂亮，也很＿。', sp: 'Zhè jiā shāngdiàn de yīfu hěn piàoliang, yě hěn __.', ans: 0, full: '这家商店的衣服很漂亮，也很便宜。', fp: 'Zhè jiā shāngdiàn de yīfu hěn piàoliang, yě hěn piányi.', v: 'Quần áo cửa hàng này rất đẹp, cũng rất rẻ.' }
      ]
    }
  ];

  // 5. +16 Bài Đọc ngắn mới (ghép với 8 bài sẵn có = 24 bài khớp 1-1 với 24 chủ đề!)
  const READERS_V2 = [
    {
      lv: 1, tag: 'Trong lớp', title: 'Sách của ai trên bàn?',
      lines: [
        ['下课了，教室里只有我和小美。', 'Xiàkè le, jiàoshì li zhǐ yǒu wǒ hé Xiǎoměi.', 'Tan học rồi, trong lớp chỉ còn tôi và Tiểu Mỹ.'],
        ['我看见桌子上有一本新的汉语书。', 'Wǒ kànjiàn zhuōzi shang yǒu yì běn xīn de Hànyǔ shū.', 'Tôi thấy trên bàn có một quyển sách tiếng Hán mới.'],
        ['我问小美：这是你的书吗？', 'Wǒ wèn Xiǎoměi: zhè shì nǐ de shū ma?', 'Tôi hỏi Tiểu Mỹ: đây có phải sách của bạn không?'],
        ['她说：不是我的，我的书在书包里。这可能是王老师的书。', 'Tā shuō: bú shì wǒ de, wǒ de shū zài shūbāo li. Zhè kěnéng shì Wáng lǎoshī de shū.', 'Cô ấy nói: không phải của mình, sách mình ở trong cặp. Có lẽ đây là sách của thầy Vương.'],
        ['我们一起把书给了王老师，老师说：谢谢你们！', 'Wǒmen yìqǐ bǎ shū gěi le Wáng lǎoshī, lǎoshī shuō: xièxie nǐmen!', 'Chúng tôi cùng đưa sách cho thầy Vương, thầy nói: cảm ơn các em!']
      ],
      qs: [
        ['Quyển sách mới trên bàn là của ai?', 'Thầy Vương', 'Tiểu Mỹ', 'Người kể', 'Tiểu Mỹ nói đó có lẽ là sách thầy Vương và họ đã mang trả thầy.'],
        ['Sách của Tiểu Mỹ đang ở đâu?', 'Trong cặp sách', 'Trên bàn', 'Ở nhà', 'Câu 4 nói: 我的书在书包里.']
      ]
    },
    {
      lv: 1, tag: 'Sinh nhật', title: 'Quà sinh nhật cho em nhỏ',
      lines: [
        ['明天是六月十二号，是我妹妹的生日。', 'Míngtiān shì liù yuè shí\'èr hào, shì wǒ mèimei de shēngrì.', 'Ngày mai 12 tháng 6 là sinh nhật em gái tôi.'],
        ['妹妹今年七岁，她非常喜欢小猫和小狗。', 'Mèimei jīnnián qī suì, tā fēicháng xǐhuan xiǎo māo hé xiǎo gǒu.', 'Em gái năm nay bảy tuổi, bé rất thích mèo con và chó con.'],
        ['妈妈给妹妹买了一件漂亮的红衣服。', 'Māma gěi mèimei mǎi le yí jiàn piàoliang de hóng yīfu.', 'Mẹ mua tặng em gái một chiếc áo đỏ rất đẹp.'],
        ['我想买两本画书送给她。', 'Wǒ xiǎng mǎi liǎng běn huàshū sòng gěi tā.', 'Tôi muốn mua hai quyển sách tranh tặng em ấy.'],
        ['明天晚上我们全家在家一起吃米饭和水果。', 'Míngtiān wǎnshang wǒmen quánjiā zài jiā yìqǐ chī mǐfàn hé shuǐguǒ.', 'Tối mai cả nhà chúng tôi ở nhà cùng ăn cơm và hoa quả.']
      ],
      qs: [
        ['Sinh nhật em gái vào ngày nào?', 'Ngày 12 tháng 6', 'Ngày 6 tháng 12', 'Ngày 7 tháng 6', 'Câu đầu nói: 明天是六月十二号，是我妹妹的生日.'],
        ['Mẹ đã mua quà gì cho em gái?', 'Một chiếc áo đỏ đẹp', 'Hai quyển sách tranh', 'Một chú mèo nhỏ', 'Câu 3 nói: 妈妈给妹妹买了一件漂亮的红衣服.']
      ]
    },
    {
      lv: 1, tag: 'Tìm đồ', title: 'Cái cốc yêu thích đâu rồi?',
      lines: [
        ['今天上午我想喝茶，但是找不到我的杯子。', 'Jīntiān shàngwǔ wǒ xiǎng hē chá, dànshì zhǎo bú dào wǒ de bēizi.', 'Sáng nay tôi muốn uống trà nhưng không tìm thấy cái cốc của mình.'],
        ['我看了桌子上，只有电脑和一本书。', 'Wǒ kàn le zhuōzi shang, zhǐ yǒu diànnǎo hé yì běn shū.', 'Tôi nhìn trên bàn, chỉ có máy tính và một quyển sách.'],
        ['我问妈妈：你看见我的杯子了吗？', 'Wǒ wèn māma: nǐ kànjiàn wǒ de bēizi le ma?', 'Tôi hỏi mẹ: mẹ có thấy cái cốc của con không?'],
        ['妈妈笑着说：你昨天晚上看电视的时候放在椅子旁边了。', 'Māma xiào zhe shuō: nǐ zuótiān wǎnshang kàn diànshì de shíhou fàng zài yǐzi pángbiān le.', 'Mẹ cười bảo: tối qua con xem ti vi đã để cạnh cái ghế rồi.'],
        ['我一看，果然在椅子旁边！', 'Wǒ yí kàn, guǒrán zài yǐzi pángbiān!', 'Tôi nhìn qua, quả nhiên ở ngay cạnh ghế!']
      ],
      qs: [
        ['Trên bàn của người kể có những gì?', 'Máy tính và một quyển sách', 'Cái cốc và ấm trà', 'Ti vi và điện thoại', 'Câu 2 nói: 只有电脑和一本书.'],
        ['Cuối cùng cái cốc được tìm thấy ở đâu?', 'Bên cạnh cái ghế', 'Dưới gầm bàn', 'Trong nhà bếp', 'Câu cuối nói: 果然在椅子旁边.']
      ]
    },
    {
      lv: 1, tag: 'Hẹn giờ', title: 'Đừng đến muộn nhé!',
      lines: [
        ['现在是上午七点四十分。', 'Xiànzài shì shàngwǔ qī diǎn sìshí fēn.', 'Bây giờ là bảy giờ bốn mươi phút sáng.'],
        ['我八点在学校上课，现在还有二十分钟。', 'Wǒ bā diǎn zài xuéxiào shàngkè, xiànzài hái yǒu èrshí fēnzhōng.', 'Tám giờ tôi vào học ở trường, giờ còn hai mươi phút nữa.'],
        ['同学给我打电话说：快一点儿，今天老师要检查作业。', 'Tóngxué gěi wǒ dǎ diànhuà shuō: kuài yìdiǎnr, jīntiān lǎoshī yào jiǎnchá zuòyè.', 'Bạn học gọi điện bảo tôi: nhanh chút nhé, hôm nay thầy kiểm tra bài tập.'],
        ['我很快喝了一杯水，拿上书就出门了。', 'Wǒ hěn kuài hē le yì bēi shuǐ, ná shàng shū jiù chūmén le.', 'Tôi uống nhanh một cốc nước, cầm sách rồi ra khỏi nhà ngay.'],
        ['七点五十五分我到了教室，没有迟到！', 'Qī diǎn wǔshíwǔ fēn wǒ dào le jiàoshì, méi yǒu chídào!', 'Bảy giờ năm mươi lăm tôi đã đến lớp, không bị muộn!']
      ],
      qs: [
        ['Người kể vào học lúc mấy giờ?', '8 giờ sáng', '7 giờ 40', '7 giờ 55', 'Câu 2 nói: 我八点在学校上课.'],
        ['Người kể đến lớp sớm hơn giờ học mấy phút?', '5 phút', '20 phút', '10 phút', 'Đến lúc 7:55, giờ học là 8:00 → sớm 5 phút.']
      ]
    },
    {
      lv: 1, tag: 'Quán trà', title: 'Mời bạn uống trà chiều',
      lines: [
        ['星期六下午，我的中国朋友来我家玩。', 'Xīngqīliù xiàwǔ, wǒ de Zhōngguó péngyou lái wǒ jiā wán.', 'Chiều thứ Bảy, bạn người Trung Quốc đến nhà tôi chơi.'],
        ['我问他：请坐，你想喝茶还是喝咖啡？', 'Wǒ wèn tā: qǐng zuò, nǐ xiǎng hē chá háishi hē kāfēi?', 'Tôi hỏi cậu ấy: mời ngồi, bạn muốn uống trà hay cà phê?'],
        ['他说：谢谢，我喜欢喝中国热茶，不想喝咖啡。', 'Tā shuō: xièxie, wǒ xǐhuan hē Zhōngguó rè chá, bù xiǎng hē kāfēi.', 'Cậu ấy nói: cảm ơn, mình thích uống trà nóng Trung Quốc, không muốn uống cà phê.'],
        ['我给他倒了一杯茶，还拿了一些苹果。', 'Wǒ gěi tā dào le yì bēi chá, hái ná le yìxiē píngguǒ.', 'Tôi rót cho cậu ấy một tách trà, còn lấy thêm ít táo.'],
        ['我们一边喝茶一边说汉语，非常高兴。', 'Wǒmen yìbiān hē chá yìbiān shuō Hànyǔ, fēicháng gāoxìng.', 'Chúng tôi vừa uống trà vừa nói tiếng Hán, rất vui vẻ.']
      ],
      qs: [
        ['Người bạn muốn uống đồ uống gì?', 'Trà nóng', 'Cà phê', 'Nước lạnh', 'Cậu ấy nói: 我喜欢喝中国热茶.'],
        ['Hai người đã làm gì vào chiều thứ Bảy?', 'Vừa uống trà vừa luyện nói tiếng Hán', 'Đi xem phim ở rạp', 'Đi mua sắm ở cửa hàng', 'Câu cuối nói: 一边喝茶一边说汉语.']
      ]
    },
    {
      lv: 1, tag: 'Thời tiết', title: 'Thời tiết bốn mùa Hà Nội',
      lines: [
        ['我住在越南，这儿的天气夏天很热。', 'Wǒ zhù zài Yuènán, zhèr de tiānqì xiàtiān hěn rè.', 'Tôi sống ở Việt Nam, thời tiết ở đây mùa hè rất nóng.'],
        ['昨天很热，但是今天上午下雨了。', 'Zuótiān hěn rè, dànshì jīntiān shàngwǔ xià yǔ le.', 'Hôm qua rất nóng, nhưng sáng nay trời đổ mưa rồi.'],
        ['下雨以后，今天不热了，有一点儿冷。', 'Xià yǔ yǐhòu, jīntiān bú rè le, yǒu yìdiǎnr lěng.', 'Sau khi mưa, hôm nay hết nóng rồi, có hơi lạnh một chút.'],
        ['妈妈告诉我：今天多穿一件衣服，别感冒了。', 'Māma gàosu wǒ: jīntiān duō chuān yí jiàn yīfu, bié gǎnmào le.', 'Mẹ dặn tôi: hôm nay mặc thêm một chiếc áo, kẻo bị cảm lạnh.'],
        ['我最喜欢不冷也不热的晴天。', 'Wǒ zuì xǐhuan bù lěng yě bú rè de qíngtiān.', 'Tôi thích nhất những ngày nắng không lạnh cũng không nóng.']
      ],
      qs: [
        ['Thời tiết hôm nay thế nào sau cơn mưa?', 'Không nóng nữa, hơi lạnh một chút', 'Vẫn rất nóng', 'Có tuyết rơi', 'Câu 3 nói: 今天不热了，有一点儿冷.'],
        ['Người kể thích kiểu thời tiết nào nhất?', 'Trời nắng không lạnh không nóng', 'Trời mưa to', 'Mùa hè nắng nóng', 'Câu cuối nói: 最喜欢不冷也不热的晴天.']
      ]
    },
    {
      lv: 1, tag: 'Đi lại', title: 'Ra ga tàu đón ông bà',
      lines: [
        ['今天下午三点，我爸爸坐火车回来了。', 'Jīntiān xiàwǔ sān diǎn, wǒ bàba zuò huǒchē huílai le.', 'Ba giờ chiều nay bố tôi đi tàu hỏa trở về.'],
        ['火车站离我家有点儿远，坐公共汽车要四十分钟。', 'Huǒchēzhàn lí wǒ jiā yǒudiǎnr yuǎn, zuò gōnggòng qìchē yào sìshí fēnzhōng.', 'Ga tàu hơi xa nhà tôi, đi xe buýt mất 40 phút.'],
        ['我和妈妈两点半坐出租车去火车站。', 'Wǒ hé māma liǎng diǎn bàn zuò chūzūchē qù huǒchēzhàn.', 'Hai giờ rưỡi tôi và mẹ đi taxi ra ga tàu.'],
        ['出租车很快，十五分钟就到了。', 'Chūzūchē hěn kuài, shíwǔ fēnzhōng jiù dào le.', 'Taxi rất nhanh, mười lăm phút là tới nơi.'],
        ['三点钟我们看见爸爸出来了，大家都很高兴。', 'Sān diǎnzhōng wǒmen kànjiàn bàba chūlai le, dàjiā dōu hěn gāoxìng.', 'Đúng ba giờ chúng tôi thấy bố bước ra, ai cũng vui mừng.']
      ],
      qs: [
        ['Hai mẹ con ra ga tàu bằng phương tiện gì?', 'Xe taxi', 'Xe buýt', 'Xe đạp', 'Câu 3 nói: 两点半坐出租车去火车站.'],
        ['Hai mẹ con đến ga tàu lúc mấy giờ?', '2 giờ 45 phút', '3 giờ 10 phút', '2 giờ 30 phút', 'Đi lúc 2:30, mất 15 phút → đến lúc 2:45.']
      ]
    },
    {
      lv: 1, tag: 'Nghề nghiệp', title: 'Thầy giáo và bác sĩ',
      lines: [
        ['我有两个好朋友，一个叫大明，一个叫小红。', 'Wǒ yǒu liǎng ge hǎo péngyou, yí ge jiào Dàmíng, yí ge jiào Xiǎohóng.', 'Tôi có hai người bạn thân, một người tên Đại Minh, một người tên Tiểu Hồng.'],
        ['大明不是学生，他已经工作三年了。', 'Dàmíng bú shì xuésheng, tā yǐjīng gōngzuò sān nián le.', 'Đại Minh không phải sinh viên, anh ấy đã đi làm ba năm rồi.'],
        ['他是医院的医生，每天帮助很多病人。', 'Tā shì yīyuàn de yīshēng, měitiān bāngzhù hěn duō bìngrén.', 'Anh ấy là bác sĩ ở bệnh viện, mỗi ngày giúp rất nhiều bệnh nhân.'],
        ['小红是汉语老师，她在北京一所学校教书。', 'Xiǎohóng shì Hànyǔ lǎoshī, tā zài Běijīng yì suǒ xuéxiào jiāoshū.', 'Tiểu Hồng là giáo viên tiếng Hán, cô ấy dạy học ở một trường tại Bắc Kinh.'],
        ['他们虽然工作都很忙，但是周末常常一起喝茶聊天。', 'Tāmen suīrán gōngzuò dōu hěn máng, dànshì zhōumò chángcháng yìqǐ hē chá liáotiān.', 'Tuy công việc đều bận nhưng cuối tuần họ thường cùng uống trà trò chuyện.']
      ],
      qs: [
        ['Đại Minh làm nghề gì?', 'Bác sĩ', 'Giáo viên tiếng Hán', 'Sinh viên', 'Câu 3 nói: 他是医院的医生.'],
        ['Tiểu Hồng đang sống và dạy học ở thành phố nào?', 'Bắc Kinh', 'Hà Nội', 'Thượng Hải', 'Câu 4 nói: 她在北京一所学校教书.']
      ]
    },
    {
      lv: 2, tag: 'Cuộc gọi', title: 'Gọi điện hẹn giờ họp',
      lines: [
        ['喂，你好！请问王先生在公司吗？', 'Wèi, nǐ hǎo! Qǐngwèn Wáng xiānsheng zài gōngsī ma?', 'A lô, xin chào! Xin hỏi ông Vương có ở công ty không?'],
        ['不好意思，他正在开会呢，现在不能接电话。', 'Bù hǎoyìsi, tā zhèngzài kāihuì ne, xiànzài bù néng jiē diànhuà.', 'Ngại quá, anh ấy đang họp, hiện chưa nghe điện thoại được.'],
        ['请问他什么时候开完会？', 'Qǐngwèn tā shénme shíhou kāi wán huì?', 'Xin hỏi khi nào anh ấy họp xong?'],
        ['大概下午四点半。您可以留一下电话号码吗？', 'Dàgài xiàwǔ sì diǎn bàn. Nín kěyǐ liú yíxià diànhuà hàomǎ ma?', 'Khoảng bốn giờ rưỡi chiều. Ngài có thể để lại số điện thoại không?'],
        ['好的，请告诉他，晚上六点我再给他打电话。', 'Hǎo de, qǐng gàosu tā, wǎnshang liù diǎn wǒ zài gěi tā dǎ diànhuà.', 'Được rồi, nhờ nhắn anh ấy 6 giờ tối tôi sẽ gọi lại.']
      ],
      qs: [
        ['Vì sao ông Vương không thể nghe máy ngay lúc đó?', 'Vì đang họp', 'Vì đang đi công tác', 'Vì đã về nhà', 'Câu 2 nói: 他正在开会呢.'],
        ['Người gọi dự định gọi lại lúc mấy giờ?', '6 giờ tối', '4 giờ rưỡi chiều', '8 giờ sáng mai', 'Câu cuối nói: 晚上六点我再给他打电话.']
      ]
    },
    {
      lv: 2, tag: 'Chỉ đường', title: 'Đường từ nhà đến công ty mới',
      lines: [
        ['我上个月换了新工作，新公司离我家有点儿远。', 'Wǒ shàng ge yuè huàn le xīn gōngzuò, xīn gōngsī lí wǒ jiā yǒudiǎnr yuǎn.', 'Tháng trước tôi đổi việc mới, công ty mới hơi xa nhà.'],
        ['以前我去公司走路只要十分钟，现在不行了。', 'Yǐqián wǒ qù gōngsī zǒulù zhǐ yào shí fēnzhōng, xiànzài bù xíng le.', 'Trước kia tôi đi bộ tới công ty chỉ mất 10 phút, giờ không được nữa.'],
        ['现在从我家到公司，我先骑自行车五分钟到车站。', 'Xiànzài cóng wǒ jiā dào gōngsī, wǒ xiān qí zìxíngchē wǔ fēnzhōng dào chēzhàn.', 'Giờ từ nhà đến công ty, tôi đạp xe 5 phút ra bến xe trước.'],
        ['然后再坐二十分钟公共汽车，下车往右边走两分钟就到。', 'Ránhòu zài zuò èrshí fēnzhōng gōnggòng qìchē, xiàchē wǎng yòubian zǒu liǎng fēnzhōng jiù dào.', 'Sau đó đi xe buýt 20 phút, xuống xe rẽ phải đi bộ 2 phút là tới.'],
        ['虽然路远了一点儿，但是新公司的同事都非常友好。', 'Suīrán lù yuǎn le yìdiǎnr, dànshì xīn gōngsī de tóngshì dōu fēicháng yǒuhǎo.', 'Tuy đường xa hơn một chút nhưng đồng nghiệp ở công ty mới rất thân thiện.']
      ],
      qs: [
        ['Xuống xe buýt xong, người kể đi hướng nào để tới công ty?', 'Đi về bên phải 2 phút', 'Đi về bên trái 5 phút', 'Đi thẳng 10 phút', 'Câu 4 nói: 下车往右边走两分钟就到.'],
        ['Tổng thời gian đi làm hiện nay khoảng bao nhiêu phút?', 'Khoảng 27 phút', '10 phút', '50 phút', '5 phút xe đạp + 20 phút xe buýt + 2 phút đi bộ = 27 phút.']
      ]
    },
    {
      lv: 2, tag: 'Mua quần áo', title: 'So sánh hai chiếc áo khoác',
      lines: [
        ['天气越来越冷了，今天我和姐姐去商店买衣服。', 'Tiānqì yuèláiyuè lěng le, jīntiān wǒ hé jiějie qù shāngdiàn mǎi yīfu.', 'Trời ngày càng lạnh, hôm nay tôi và chị ra cửa hàng mua quần áo.'],
        ['我看见两件衣服都很漂亮，一件是红色的，一件是黑色的。', 'Wǒ kànjiàn liǎng jiàn yīfu dōu hěn piàoliang, yí jiàn shì hóngsè de, yí jiàn shì hēisè de.', 'Tôi thấy hai chiếc áo đều đẹp, một chiếc màu đỏ, một chiếc màu đen.'],
        ['红色的三百块，黑色的比红色的便宜五十块。', 'Hóngsè de sānbǎi kuài, hēisè de bǐ hóngsè de piányi wǔshí kuài.', 'Chiếc đỏ ba trăm tệ, chiếc đen rẻ hơn chiếc đỏ năm mươi tệ.'],
        ['姐姐说：你穿黑色的很好看，而且也便宜一点儿。', 'Jiějie shuō: nǐ chuān hēisè de hěn hǎokàn, érqiě yě piányi yìdiǎnr.', 'Chị nói: em mặc chiếc đen rất hợp, hơn nữa lại rẻ hơn chút.'],
        ['最后我买了黑色的，花了两百五十块。', 'Zuìhòu wǒ mǎi le hēisè de, huā le liǎngbǎi wǔshí kuài.', 'Cuối cùng tôi mua chiếc màu đen, hết hai trăm năm mươi tệ.']
      ],
      qs: [
        ['Chiếc áo màu đen giá bao nhiêu tiền?', '250 tệ', '300 tệ', '350 tệ', 'Chiếc đỏ 300 tệ, chiếc đen rẻ hơn 50 tệ → 250 tệ.'],
        ['Vì sao người kể chọn mua chiếc màu đen?', 'Mặc đẹp và rẻ hơn chiếc đỏ', 'Chiếc đỏ hết cỡ', 'Chỉ có màu đen', 'Chị gái khuyên mặc đẹp và lại rẻ hơn.']
      ]
    },
    {
      lv: 2, tag: 'Thể thao', title: 'Thói quen chạy bộ buổi sáng',
      lines: [
        ['以前我身体不太好，常常觉得很累。', 'Yǐqián wǒ shēntǐ bú tài hǎo, chángcháng juéde hěn lèi.', 'Trước kia sức khỏe tôi không tốt lắm, thường thấy mệt.'],
        ['从去年开始，我每天早上六点起床去公园跑步。', 'Cóng qùnián kāishǐ, wǒ měitiān zǎoshang liù diǎn qǐchuáng qù gōngyuán pǎobù.', 'Từ năm ngoái, sáng nào 6 giờ tôi cũng dậy ra công viên chạy bộ.'],
        ['刚开始的时候，我跑得很慢，十分钟就累了。', 'Gāng kāishǐ de shíhou, wǒ pǎo de hěn màn, shí fēnzhōng jiù lèi le.', 'Lúc mới bắt đầu tôi chạy rất chậm, 10 phút đã mệt rồi.'],
        ['现在我每天能跑半个小时，而且跑得比以前快多了。', 'Xiànzài wǒ měitiān néng pǎo bàn ge xiǎoshí, érqiě pǎo de bǐ yǐqián kuài duō le.', 'Giờ mỗi ngày tôi chạy được nửa tiếng, hơn nữa nhanh hơn trước nhiều.'],
        ['运动以后，我晚上睡得很好，身体也更健康了。', 'Yùndòng yǐhòu, wǒ wǎnshang shuì de hěn hǎo, shēntǐ yě gèng jiànkāng le.', 'Sau khi tập thể thao, tối tôi ngủ rất ngon và cơ thể khỏe mạnh hơn.']
      ],
      qs: [
        ['Bây giờ người kể chạy bộ mỗi ngày bao lâu?', 'Nửa tiếng (30 phút)', '10 phút', '2 tiếng', 'Câu 4 nói: 现在我每天能跑半个小时.'],
        ['Nhờ tập thể thao, cuộc sống người kể thay đổi thế nào?', 'Tối ngủ ngon và khỏe mạnh hơn', 'Dậy muộn hơn trước', 'Không còn đi làm', 'Câu cuối nói: 晚上睡得很好，身体也更健康了.']
      ]
    },
    {
      lv: 2, tag: 'Sân bay', title: 'Đón bạn thân ở sân bay',
      lines: [
        ['今天下午两点，我的越南朋友坐飞机来北京旅游。', 'Jīntiān xiàwǔ liǎng diǎn, wǒ de Yuènán péngyou zuò fēijī lái Běijīng lǚyóu.', 'Hai giờ chiều nay bạn người Việt của tôi bay sang Bắc Kinh du lịch.'],
        ['机场的人非常多，我先给他发了一条微信。', 'Jīchǎng de rén fēicháng duō, wǒ xiān gěi tā fā le yì tiáo Wēixìn.', 'Sân bay đông người lắm, tôi nhắn trước cho cậu ấy một tin WeChat.'],
        ['我问他：你今天穿着什么颜色的衣服？', 'Wǒ wèn tā: nǐ jīntiān chuān zhe shénme yánsè de yīfu?', 'Tôi hỏi cậu ấy: hôm nay bạn mặc áo màu gì?'],
        ['他回答说：我穿着一件白色衬衫，戴着一块黑手表，就站在出口旁边。', 'Tā huídá shuō: wǒ chuān zhe yí jiàn báisè chènshān, dài zhe yí kuài hēi shǒubiǎo, jiù zhàn zài chūkǒu pángbiān.', 'Cậu ấy trả lời: mình mặc áo sơ mi trắng, đeo đồng hồ đen, đứng ngay cạnh cửa ra.'],
        ['我很快找到了他，高兴地说：欢迎你来北京！', 'Wǒ hěn kuài zhǎo dào le tā, gāoxìng de shuō: huānyíng nǐ lái Běijīng!', 'Tôi tìm thấy cậu ấy ngay, vui vẻ nói: chào mừng bạn đến Bắc Kinh!']
      ],
      qs: [
        ['Người bạn mặc áo màu gì để dễ nhận ra?', 'Áo sơ mi trắng', 'Áo khoác đen', 'Áo màu đỏ', 'Câu 4 nói: 穿着一件白色衬衫.'],
        ['Người bạn đang đứng chờ ở đâu?', 'Ngay cạnh cửa ra', 'Trong quán cà phê', 'Ngoài bãi đỗ xe', 'Câu 4 nói: 就站在出口旁边.']
      ]
    },
    {
      lv: 2, tag: 'Vé tàu', title: 'Suýt lỡ chuyến tàu sáng',
      lines: [
        ['今天早上我要坐八点十分的火车去上海。', 'Jīntiān zǎoshang wǒ yào zuò bā diǎn shí fēn de huǒchē qù Shànghǎi.', 'Sáng nay tôi phải đi chuyến tàu 8 giờ 10 phút tới Thượng Hải.'],
        ['七点半的时候，路上的车非常多，我心里很着急。', 'Qī diǎn bàn de shíhou, lù shang de chē fēicháng duō, wǒ xīnli hěn zháojí.', 'Lúc 7 giờ rưỡi đường rất đông xe, trong lòng tôi lo lắng lắm.'],
        ['出租车司机说：别着急，还有四十分钟，一定能赶上。', 'Chūzūchē sījī shuō: bié zháojí, hái yǒu sìshí fēnzhōng, yídìng néng gǎnshàng.', 'Bác tài taxi nói: đừng lo, còn 40 phút nữa, chắc chắn kịp.'],
        ['八点零二分我到了火车站，听见广播说火车就要开了！', 'Bā diǎn líng èr fēn wǒ dào le huǒchēzhàn, tīngjiàn guǎngbō shuō huǒchē jiù yào kāi le!', '8 giờ 02 phút tôi tới ga, nghe loa báo tàu sắp chạy rồi!'],
        ['我跑得非常快，终于上了车，松了一口气。', 'Wǒ pǎo de fēicháng kuài, zhōngyú shàng le chē, sōng le yì kǒu qì.', 'Tôi chạy thật nhanh, cuối cùng cũng lên được tàu, thở phào nhẹ nhõm.']
      ],
      qs: [
        ['Chuyến tàu đi Thượng Hải khởi hành lúc mấy giờ?', '8 giờ 10 phút sáng', '7 giờ 30 phút sáng', '8 giờ 02 phút sáng', 'Câu đầu nói: 八点十分的火车.'],
        ['Cuối cùng người kể có lên kịp tàu không?', 'Có, chạy nhanh nên lên kịp', 'Không, bị lỡ tàu', 'Đổi sang đi máy bay', 'Câu cuối nói: 终于上了车 (cuối cùng đã lên được tàu).']
      ]
    },
    {
      lv: 2, tag: 'Học tập', title: 'Nhờ bạn giải thích bài khó',
      lines: [
        ['明天有汉语考试，我今天在教室里复习。', 'Míngtiān yǒu Hànyǔ kǎoshì, wǒ jīntiān zài jiàoshì li fùxí.', 'Ngày mai có kỳ thi tiếng Hán, hôm nay tôi ôn bài trong lớp.'],
        ['前十道题都很容易，我二十分钟就做完了。', 'Qián shí dào tí dōu hěn róngyì, wǒ èrshí fēnzhōng jiù zuò wán le.', 'Mười câu đầu đều rất dễ, 20 phút tôi đã làm xong.'],
        ['但是最后一道题有点儿难，我看了两次也没看懂。', 'Dànshì zuìhòu yí dào tí yǒudiǎnr nán, wǒ kàn le liǎng cì yě méi kàn dǒng.', 'Nhưng câu cuối hơi khó, tôi xem hai lần rồi vẫn chưa hiểu.'],
        ['我问旁边的同学：你可以帮我看一下这道题吗？', 'Wǒ wèn pángbiān de tóngxué: nǐ kěyǐ bāng wǒ kàn yíxià zhè dào tí ma?', 'Tôi hỏi bạn ngồi cạnh: bạn xem giúp mình câu này một chút được không?'],
        ['他耐心地给我讲了一遍，我一下子就听懂了！', 'Tā nàixīn de gěi wǒ jiǎng le yí biàn, wǒ yíxiàzi jiù tīng dǒng le!', 'Cậu ấy kiên nhẫn giảng cho tôi một lượt, tôi hiểu ngay lập tức!']
      ],
      qs: [
        ['Người kể làm 10 câu đầu mất bao lâu?', '20 phút', '1 tiếng', '2 lần', 'Câu 2 nói: 二十分钟就做完了.'],
        ['Người kể đã giải quyết câu khó bằng cách nào?', 'Nhờ bạn học ngồi bên cạnh giảng giúp', 'Bỏ qua không làm', 'Gọi điện cho mẹ', 'Câu 4-5 kể việc nhờ bạn học bên cạnh giảng giúp và đã hiểu.']
      ]
    },
    {
      lv: 2, tag: 'Tặng quà', title: 'Chọn quà sinh nhật cho bố',
      lines: [
        ['下个星期天是我爸爸的生日，我想送他一件礼物。', 'Xià ge xīngqītiān shì wǒ bàba de shēngrì, wǒ xiǎng sòng tā yí jiàn lǐwù.', 'Chủ nhật tuần sau là sinh nhật bố tôi, tôi muốn tặng bố một món quà.'],
        ['爸爸每天早上都看报纸、喝中国茶。', 'Bàba měitiān zǎoshang dōu kàn bàozhǐ, hē Zhōngguó chá.', 'Sáng nào bố cũng đọc báo và uống trà Trung Quốc.'],
        ['哥哥说：我们一起给爸爸买一盒好茶和一个新茶杯吧。', 'Gēge shuō: wǒmen yìqǐ gěi bàba mǎi yì hé hǎo chá hé yí ge xīn chábēi ba.', 'Anh trai bảo: anh em mình cùng mua tặng bố một hộp trà ngon và một cái tách trà mới nhé.'],
        ['我觉得这个主意太好了！明天下午我们一起去商店看看。', 'Wǒ juéde zhège zhǔyi tài hǎo le! Míngtiān xiàwǔ wǒmen yìqǐ qù shāngdiàn kànkan.', 'Tôi thấy ý kiến này tuyệt lắm! Chiều mai hai anh em cùng đi cửa hàng xem thử.'],
        ['希望爸爸收到礼物的时候会非常高兴！', 'Xīwàng bàba shōudào lǐwù de shíhou huì fēicháng gāoxìng!', 'Hy vọng lúc nhận quà bố sẽ vô cùng vui vẻ!']
      ],
      qs: [
        ['Hai anh em dự định mua quà gì tặng bố?', 'Một hộp trà ngon và một tách trà mới', 'Một chiếc đồng hồ treo tường', 'Một tờ báo và một chiếc áo', 'Câu 3 nói: 买一盒好茶和一个新茶杯.'],
        ['Thói quen mỗi sáng của bố là gì?', 'Đọc báo và uống trà', 'Chạy bộ và bơi lội', 'Xem phim và nghe nhạc', 'Câu 2 nói: 每天早上都看报纸、喝中国茶.']
      ]
    }
  ];

  // 6. Bảng tra nhanh Lượng từ (量词) + Giới từ cốt lõi + Mini-Quiz 15 câu Lượng từ
  const MEASURES = [
    ['个', 'gè', 'cái, người (lượng từ đa năng nhất)', '一个人 · 三个苹果 · 一个小时'],
    ['本', 'běn', 'quyển, cuốn (sách, vở, từ điển)', '一本书 · 两本汉语书'],
    ['块', 'kuài', 'đồng (tiền); miếng; chiếc (đồng hồ)', '十块钱 · 一块手表'],
    ['件', 'jiàn', 'chiếc (áo, quần áo); sự việc', '一件衣服 · 一件事情'],
    ['口', 'kǒu', 'nhân khẩu (thành viên gia đình)', '我家有四口人'],
    ['杯', 'bēi', 'cốc, tách, ly (đồ uống)', '一杯茶 · 两杯咖啡'],
    ['张', 'zhāng', 'tờ, tấm, chiếc (vật phẳng: vé, giấy, bàn)', '两张火车票 · 一张纸 · 一张桌子'],
    ['次', 'cì', 'lần (đếm số lần hành động)', '去过两次北京 · 每天吃三次药'],
    ['岁', 'suì', 'tuổi (trực tiếp sau số, không cần 个)', '今年五岁 · 妹妹十岁了'],
    ['只', 'zhī', 'con (động vật nhỏ: mèo, chó)', '一只小猫 · 两只小狗'],
    ['碗', 'wǎn', 'bát, chén (cơm, mì)', '一碗米饭 · 两碗面条'],
    ['支', 'zhī', 'cây (vật dài mảnh: bút chì)', '一支铅笔'],
    ['道', 'dào', 'câu (bài tập, đề thi)', '这道题 · 两道题'],
    ['辆', 'liàng', 'chiếc (xe có bánh: xe đạp, ô tô)', '一辆自行车 · 一辆出租车'],
    ['些', 'xiē', 'một vài, những (chỉ dùng với 一, 这, 那)', '一些水果 · 这些题'],
    ['家', 'jiā', 'tòa, cửa hàng, công ty, khách sạn', '一家商店 · 这家宾馆']
  ];

  const PREPS = [
    ['在', 'zài', 'ở, tại (địa điểm hành động)', '我在学校学习汉语。(Đặt TRƯỚC động từ)'],
    ['从', 'cóng', 'từ (điểm xuất phát: nơi chốn / thời gian)', '从我家到公司 · 从八点到十点'],
    ['离', 'lí', 'cách (khoảng cách giữa 2 mốc A và B)', '我家离学校很近。(Không dùng 从!)'],
    ['往', 'wǎng', 'về phía (chỉ hướng di chuyển)', '往前走 · 往右边走'],
    ['给', 'gěi', 'cho, giúp (đưa người nhận lên trước V)', '给你打电话 · 给妹妹买书'],
    ['比', 'bǐ', 'so với (so sánh hơn kém)', '哥哥比我高。(Không dùng 很 trước tính từ!)']
  ];

  const MEASURE_QUIZ = [
    ['我买了三＿书。', '本', '个', '件', 'Đếm sách dùng lượng từ 本 (běn).'],
    ['这＿衣服非常漂亮。', '件', '本', '口', 'Đếm áo, quần áo dùng 件 (jiàn).'],
    ['我家有四＿人。', '口', '张', '本', 'Đếm thành viên gia đình dùng 口 (kǒu) hoặc 个.'],
    ['请给我一＿热茶。', '杯', '块', '张', 'Đếm đồ uống theo cốc/tách dùng 杯 (bēi).'],
    ['我买了两＿火车票。', '张', '本', '口', 'Vé tàu, giấy, ảnh (vật phẳng mỏng) dùng 张 (zhāng).'],
    ['苹果三＿钱一个。', '块', '件', '次', 'Đơn vị tiền nói hàng ngày dùng 块 (kuài).'],
    ['我去过两＿北京。', '次', '个', '张', 'Đếm số lần thực hiện hành động dùng động lượng từ 次 (cì).'],
    ['这＿手表是白色的。', '块', '本', '杯', 'Đồng hồ đeo tay dùng lượng từ 块 (kuài).'],
    ['我有一＿事情要告诉你。', '件', '张', '碗', 'Sự việc (事情) dùng lượng từ 件 (jiàn).'],
    ['妹妹今年十＿了。', '岁', '个', '次', 'Tuổi (岁) đứng trực tiếp sau số, không thêm 个.'],
    ['我中午吃了一＿面条。', '碗', '本', '件', 'Mì, cơm đựng trong bát dùng 碗 (wǎn).'],
    ['这＿题我没听懂。', '道', '杯', '口', 'Đề bài, câu hỏi thi (题) dùng lượng từ 道 (dào).'],
    ['他有一＿很漂亮的小猫。', '只', '本', '张', 'Động vật nhỏ (mèo, chó) dùng 只 (zhī).'],
    ['桌子上放着一＿铅笔。', '支', '碗', '件', 'Bút chì, bút bi (vật dài mảnh) dùng 支 (zhī).'],
    ['商店里有很多＿水果。', '种', '本', '口', 'Hoặc 一些水果; đếm loại trái cây dùng 种 (zhǒng).']
  ];
  // Sửa câu cuối để bám 100% bảng 16 lượng từ đã học (辆 cho xe đạp)
  MEASURE_QUIZ[14] = ['我买了一＿新自行车。', '辆', '本', '杯', 'Xe có bánh (xe đạp, ô tô, taxi) dùng 辆 (liàng).'];

  // 7. Bài kiểm tra xếp lớp nhanh 10 câu (Placement Test 2 phút)
  const PLACEMENT_QS = [
    { tier: 0, q: 'Khi nói liền lời chào “你好” (nǐ hǎo), tiếng đầu đọc thế nào?', opts: ['Đi lên như thanh 2 (ní hǎo)', 'Giữ ngang cao (nī hǎo)', 'Rơi mạnh xuống (nì hǎo)'], why: 'Hai thanh 3 liền nhau: tiếng đầu biến điệu sang thanh 2.' },
    { tier: 0, q: 'Trong Pinyin, chữ “qù” (去 – đi) phát âm phần vần thế nào?', opts: ['Giữ lưỡi như i, chu tròn môi như u (ü)', 'Đọc tròn môi như u bình thường', 'Đọc thành “cu” không bật hơi'], why: 'Sau j, q, x, y chữ u luôn đọc là ü và q phải bật hơi mạnh.' },
    { tier: 0, q: 'Chữ nào dưới đây có nghĩa là “Mẹ”?', opts: ['妈 (mā)', '马 (mǎ)', '吗 (ma)'], why: '妈 có bộ Nữ 女 (phụ nữ) + 马 gợi âm ma, đọc thanh 1.' },
    { tier: 1, q: 'Câu nào ĐÚNG trật tự ngữ pháp tiếng Trung cho “Tôi học tiếng Hán ở trường”?', opts: ['我在学校学习汉语。', '我学习汉语在学校。', '我是学习汉语在学校。'], why: 'Nơi chốn (在学校) luôn đứng TRƯỚC động từ (学习).' },
    { tier: 1, q: 'Điền từ đúng: “我昨天＿去商店。” (Hôm qua tôi không đi cửa hàng)', opts: ['没', '不', '不是'], why: 'Phủ định hành động không xảy ra trong quá khứ dùng 没 (méi).' },
    { tier: 1, q: 'Nói “hai quyển sách” trong tiếng Trung là gì?', opts: ['两本书', '二本书', '两书'], why: 'Bắt buộc có lượng từ 本 và trước lượng từ số 2 dùng 两.' },
    { tier: 2, q: 'Câu nào đúng cho “Anh ấy chạy rất nhanh”?', opts: ['他跑得很快。', '他跑很快。', '他跑的很快。'], why: 'Đánh giá mức độ hành động cần trợ từ 得 sau động từ.' },
    { tier: 2, q: 'Câu nào đúng cho “Hôm nay nóng hơn hôm qua”?', opts: ['今天比昨天热。', '今天比昨天很热。', '今天热比昨天。'], why: 'Mẫu A 比 B + Tính từ; không đặt 很 trước tính từ trong câu chữ 比.' },
    { tier: 2, q: 'Chọn câu đúng với động từ ly hợp 睡觉 (“Tôi đã ngủ 8 tiếng”):', opts: ['我睡了八个小时觉。', '我睡觉了八个小时。', '我八个小时睡觉了。'], why: '睡觉 là động từ ly hợp, thời lượng phải đặt vào giữa 睡 và 觉.' },
    { tier: 2, q: 'Chọn câu nhấn mạnh phương tiện của việc ĐÃ xảy ra (“Tôi đến bằng máy bay đấy”):', opts: ['我是坐飞机来的。', '我是坐飞机来了。', '我坐飞机是来的。'], why: 'Cấu trúc 是…的 nhấn mạnh cách thức/thời gian/nơi chốn của việc đã biết và không dùng 了.' }
  ];

  // 8. Góc Cầu nối HSK 2.0 → HSK 3.0 (36 từ tần suất cực cao giúp chuyển tiếp mượt mà sang HSK 3)
  const HSK30_BRIDGE = `地铁|dìtiě|tàu điện ngầm|我坐地铁去公司。|Wǒ zuò dìtiě qù gōngsī.|Tôi đi tàu điện ngầm đến công ty.
超市|chāoshì|siêu thị|我去超市买水果。|Wǒ qù chāoshì mǎi shuǐguǒ.|Tôi đi siêu thị mua hoa quả.
公园|gōngyuán|công viên|爷爷在公园跑步。|Yéye zài gōngyuán pǎobù.|Ông nội chạy bộ ở công viên.
银行|yínháng|ngân hàng|银行在医院旁边。|Yínháng zài yīyuàn pángbiān.|Ngân hàng ở cạnh bệnh viện.
图书馆|túshūguǎn|thư viện|我在图书馆看书。|Wǒ zài túshūguǎn kàn shū.|Tôi đọc sách ở thư viện.
早饭|zǎofàn|bữa sáng|我七点吃早饭。|Wǒ qī diǎn chī zǎofàn.|Tôi ăn sáng lúc bảy giờ.
午饭|wǔfàn|bữa trưa|我们一起吃午饭吧。|Wǒmen yìqǐ chī wǔfàn ba.|Chúng mình cùng ăn trưa nhé.
晚饭|wǎnfàn|bữa tối|妈妈在做晚饭。|Māma zài zuò wǎnfàn.|Mẹ đang nấu bữa tối.
周末|zhōumò|cuối tuần|周末你想去哪儿玩？|Zhōumò nǐ xiǎng qù nǎr wán?|Cuối tuần bạn muốn đi đâu chơi?
刚才|gāngcái|vừa nãy|他刚才出去了。|Tā gāngcái chūqu le.|Anh ấy vừa mới đi ra ngoài.
以后|yǐhòu|sau này, sau khi|下课以后我回家。|Xiàkè yǐhòu wǒ huí jiā.|Tan học xong tôi về nhà.
以前|yǐqián|trước đây, trước khi|以前我不会说汉语。|Yǐqián wǒ bú huì shuō Hànyǔ.|Trước đây tôi không biết nói tiếng Hán.
一直|yìzhí|luôn luôn, đi thẳng|往前一直走就到。|Wǎng qián yìzhí zǒu jiù dào.|Đi thẳng mãi về phía trước là tới.
应该|yīnggāi|nên, phải|你应该多休息。|Nǐ yīnggāi duō xiūxi.|Bạn nên nghỉ ngơi nhiều.
需要|xūyào|cần|我需要你的帮助。|Wǒ xūyào nǐ de bāngzhù.|Tôi cần sự giúp đỡ của bạn.
容易|róngyì|dễ dàng|这道题很容易。|Zhè dào tí hěn róngyì.|Câu này rất dễ.
难|nán|khó|汉语语法不太难。|Hànyǔ yǔfǎ bú tài nán.|Ngữ pháp tiếng Hán không khó lắm.
明白|míngbai|hiểu rõ|我听明白了。|Wǒ tīng míngbai le.|Tôi nghe hiểu rõ rồi.
忘记|wàngjì|quên|别忘记带手机。|Bié wàngjì dài shǒujī.|Đừng quên mang điện thoại.
记得|jìde|nhớ|我还记得他的名字。|Wǒ hái jìde tā de míngzi.|Tôi vẫn nhớ tên anh ấy.
打算|dǎsuàn|dự định|今年我打算去中国。|Jīnnián wǒ dǎsuàn qù Zhōngguó.|Năm nay tôi dự định đi Trung Quốc.
决定|juédìng|quyết định|我决定每天学习汉语。|Wǒ juédìng měitiān xuéxí Hànyǔ.|Tôi quyết định mỗi ngày học tiếng Hán.
干净|gānjìng|sạch sẽ|这个房间非常干净。|Zhège fángjiān fēicháng gānjìng.|Căn phòng này rất sạch sẽ.
舒服|shūfu|thoải mái, dễ chịu|今天天气很舒服。|Jīntiān tiānqì hěn shūfu.|Thời tiết hôm nay rất dễ chịu.
健康|jiànkāng|khỏe mạnh|运动让身体更健康。|Yùndòng ràng shēntǐ gèng jiànkāng.|Vận động giúp cơ thể khỏe mạnh hơn.
重要|zhòngyào|quan trọng|健康比钱更重要。|Jiànkāng bǐ qián gèng zhòngyào.|Sức khỏe quan trọng hơn tiền.
方便|fāngbiàn|thuận tiện|坐地铁非常方便。|Zuò dìtiě fēicháng fāngbiàn.|Đi tàu điện ngầm rất thuận tiện.
一样|yíyàng|giống nhau|我和他一样高。|Wǒ hé tā yíyàng gāo.|Tôi cao bằng anh ấy.
或者|huòzhě|hoặc là (câu kể)|喝茶或者咖啡都可以。|Hē chá huòzhě kāfēi dōu kěyǐ.|Uống trà hay cà phê đều được.
还是|háishi|hay là (câu hỏi)|你喝茶还是喝咖啡？|Nǐ hē chá háishi hē kāfēi?|Bạn uống trà hay uống cà phê?
先|xiān|trước (làm gì trước)|你先休息一下吧。|Nǐ xiān xiūxi yíxià ba.|Bạn nghỉ một lát trước đi.
然后|ránhòu|sau đó|先吃饭，然后去看电影。|Xiān chī fàn, ránhòu qù kàn diànyǐng.|Ăn cơm trước, sau đó đi xem phim.
如果|rúguǒ|nếu như|如果明天不下雨，我们就去。|Rúguǒ míngtiān bú xià yǔ, wǒmen jiù qù.|Nếu ngày mai không mưa thì chúng mình đi.
经常|jīngcháng|thường xuyên|我经常在网上学习。|Wǒ jīngcháng zài wǎngshàng xuéxí.|Tôi thường xuyên học trên mạng.
办法|bànfǎ|cách giải quyết|这个办法很好。|Zhège bànfǎ hěn hǎo.|Cách này rất hay.
作业|zuòyè|bài tập về nhà|我已经写完作业了。|Wǒ yǐjīng xiě wán zuòyè le.|Tôi đã làm xong bài tập rồi.`.trim().split('\n').map(r => {
    const [h, p, v, ez, ep, ev] = r.split('|');
    return { h, p, v, ez, ep, ev };
  });

  // 9. Cẩm nang phổ cập kiến thức cho người bắt đầu từ con số 0 (Học gì? Để làm gì? Học thế nào?)
  const BEGINNER_GUIDE = {
    pillars: [
      {
        num: '1', tag: 'Đọc được mọi từ ngay ngày đầu', title: 'Pinyin (Phiên âm Latin)',
        exZh: '你好', exPy: 'nǐ hǎo',
        what: 'Là dòng chữ cái Latin ghi cách phát âm tiếng Trung (giống bảng chữ cái đánh vần). Chữ Hán không đánh vần được trực tiếp, nên Pinyin chính là “chìa khóa” giúp bạn đọc được và gõ tiếng Trung trên điện thoại/máy tính.',
        why: 'Học chắc Pinyin trong Tuần 1 giúp bạn tự tra từ điển, tự đọc mọi câu mới và gõ tin nhắn tiếng Trung với người bản xứ.'
      },
      {
        num: '2', tag: 'Tránh nói nhầm ý dở khóc dở cười', title: '4 Thanh điệu + Thanh nhẹ',
        exZh: '妈 · 马', exPy: 'mā (mẹ) · mǎ (ngựa)',
        what: 'Giống 6 dấu thanh của tiếng Việt (ngang, sắc, huyền, hỏi, ngã, nặng). Tiếng Trung có 4 đường giọng chính (1 ngang cao, 2 đi lên, 3 hạ thấp rồi nhấc, 4 rơi nhanh) và 1 thanh nhẹ.',
        why: 'Cùng âm “ma”, sai dấu là gọi “mẹ” thành “ngựa” hay “mắng”; sai dấu ở “qǐngwèn” (xin hỏi) dễ nghe thành “qǐngwěn” (xin hôn). Vì vậy phải luyện tai & đường giọng trước tiên!'
      },
      {
        num: '3', tag: 'Nhìn biển hiệu, thực đơn & tin nhắn', title: 'Chữ Hán & Bộ thủ',
        exZh: '你 · 他', exPy: 'cùng có 亻 (người)',
        what: 'Chữ Hán không phải nét vẽ ngẫu nhiên mà ghép từ các “mảnh lắp ghép” lặp lại gọi là Bộ thủ (ví dụ 亻 chỉ người, 氵 chỉ nước, 口 chỉ miệng). Ngoài ra nhiều chữ có âm Hán Việt gần tiếng Việt (như 学生 = học sinh).',
        why: 'Bạn KHÔNG cần viết đẹp ngay tuần đầu — chỉ cần quen mắt nhận diện từng mảnh quen để đọc được menu, bảng chỉ dẫn, tin nhắn WeChat và đề thi HSK.'
      },
      {
        num: '4', tag: 'Nói được câu hoàn chỉnh ngay', title: 'Từ vựng & Mẫu câu (Ngữ pháp)',
        exZh: '我喝茶', exPy: 'Tôi + uống + trà',
        what: 'Tin vui cho người Việt: ngữ pháp tiếng Trung HSK 1–2 rất dễ — KHÔNG chia động từ theo thì quá khứ/tương lai như tiếng Anh, trật tự câu cơ bản (Ai + Làm gì + Cái gì) gần giống tiếng Việt!',
        why: 'Chỉ cần khoảng 150 từ HSK 1 là bạn đã ghép được hàng trăm câu giao tiếp sinh tồn (chào hỏi, gọi món, hỏi giá, hỏi đường); lên 300 từ HSK 2 là trò chuyện đời sống khá thoải mái.'
      }
    ],
    week1Myth: {
      title: 'Tại sao Tuần 1 có những chữ lạ như 麻 (tê), 骂 (mắng), 趴 (nằm sấp)?',
      body: 'Nhiều người mới thấy các chữ này sẽ thắc mắc: “Học chữ mắng hay nằm sấp để làm gì?”. Thực ra Tuần 1 là tuần TẬP GYM CHO TAI VÀ CƠ MIỆNG (luyện 4 thanh điệu và hơi bật b/p). Các chữ 麻, 骂, 趴 chỉ là bộ ví dụ kinh điển toàn thế giới dùng để bạn nghe ra sự khác biệt giữa 4 dấu thanh và hơi bật — bạn CHƯA CẦN thuộc mặt chữ hay tập viết chúng! Từ Tuần 2 trở đi, 100% bài học sẽ là từ vựng và tình huống giao tiếp thực tế hàng ngày.'
    },
    dailySteps: [
      { time: '10 phút', title: '1. Đi 1 buổi trong “Học theo tuần”', desc: 'Mỗi buổi chỉ có 4 bước ngắn (Nghe & hiểu → Ghép câu → Hội thoại → Tự nói). Không cần học thuộc lòng 100% trong 1 ngày, cứ đi hết 4 bước là xong nhiệm vụ.' },
      { time: '3 phút', title: '2. Bấm “⚡ Ôn nhanh 5 phút” hoặc Thẻ nhớ SRS', desc: 'Từ nào bạn vừa học xong sẽ tự động được đưa vào Thẻ nhớ thông minh (SRS). Máy tự tính đúng lúc bạn sắp quên để nhắc lại — đây là bí quyết nhớ lâu không cần học vẹt.' },
      { time: '2 phút', title: '3. Nói thành tiếng & Chấm phát âm', desc: 'Bấm nút Luyện phát âm (Cấp 1 miễn phí hoặc AI Giảng viên Cấp 2) hoặc vào mục Chấm hội thoại đóng vai để miệng quen phát âm tiếng Trung ngay từ tuần đầu, tránh “học câm”.' }
    ],
    hskSummary: [
      { lv: 'Tuần 1', name: 'Xây nền Phát âm & Pinyin', desc: 'Biết đọc Pinyin, phân biệt 4 thanh điệu, hơi bật b/p, tròn môi ü và chào hỏi giới thiệu tên.' },
      { lv: 'Tuần 2–4', name: 'HSK 1 (~150 từ · Sinh tồn)', desc: 'Giao tiếp các tình huống cơ bản nhất: làm quen, gia đình, hỏi giờ, mua đồ, gọi món, hỏi đường, kể chuyện đơn giản.' },
      { lv: 'Tuần 5–7', name: 'HSK 2 (~300 từ · Đời sống)', desc: 'Mở rộng diễn đạt tự nhiên: gọi điện, du lịch, so sánh giá, hẹn gặp, kể trải nghiệm đã từng làm, đọc hiểu đoạn văn ngắn.' },
      { lv: 'Tuần 8', name: 'Tổng ôn & Thi thử HSK 1–2', desc: 'Ghép toàn bộ 6 nhóm chủ đề, đóng vai hội thoại hoàn chỉnh và làm đề thi thử chấm điểm chuẩn HSK.' }
    ]
  };

  const WEEK_GUIDES = [
    { stage: 'Giai đoạn 1 · Xây nền phát âm (Chưa cần thuộc nhiều chữ Hán)', outcome: 'Tự đọc được Pinyin, kiểm soát 4 thanh điệu, không nhầm hơi bật b/p và tự giới thiệu tên bằng tiếng Trung.', tip: 'Đừng cố nhớ hết mặt chữ ở Tuần 1 — hãy ưu tiên nghe nhiều, nhại theo thành tiếng và quen tai với 4 thanh điệu.' },
    { stage: 'Giai đoạn 2 · HSK 1 (Giao tiếp sinh tồn · Phần 1/3)', outcome: 'Tự tin chào hỏi người mới gặp, hỏi tên, quốc tịch, giới thiệu thành viên gia đình và nói ngày tháng năm sinh.', tip: 'Mỗi buổi có 6 từ thực tế — hoàn thành buổi học là từ tự vào Thẻ nhớ SRS để ôn lại sau 1 ngày.' },
    { stage: 'Giai đoạn 2 · HSK 1 (Giao tiếp sinh tồn · Phần 2/3)', outcome: 'Hỏi đồ vật ở đâu, hẹn giờ gặp mặt, gọi trà/đồ uống và trò chuyện tự nhiên ở lớp học hoặc ở nhà.', tip: 'Chú ý mẫu câu có chữ 在 (ở đâu) và cách nói giờ — đây là 2 mẫu câu xuất hiện dày đặc nhất trong đề HSK 1.' },
    { stage: 'Giai đoạn 2 · HSK 1 (Giao tiếp sinh tồn · Phần 3/3)', outcome: 'Đi mua sắm hỏi giá, hỏi đường, nói chuyện thời tiết và kể lại việc đã làm (dùng chữ 了). Đủ nền tảng thi thử HSK 1!', tip: 'Sau tuần 4, bạn đã có thể làm thử 1 đề Thi thử HSK 1 (40 câu) để kiểm tra trình độ thực tế.' },
    { stage: 'Giai đoạn 3 · HSK 2 (Giao tiếp đời sống · Phần 1/3)', outcome: 'Nói chuyện điện thoại, mô tả hành động đang diễn ra, kể trải nghiệm đã từng đi đâu (过) và so sánh hơn kém khi mua đồ (比).', tip: 'Từ Tuần 5 trở đi, hãy kết hợp mục “Đọc ngắn (24 bài)” để quen mắt đọc đoạn văn không phụ thuộc Pinyin.' },
    { stage: 'Giai đoạn 3 · HSK 2 (Giao tiếp đời sống · Phần 2/3)', outcome: 'Kể về thể thao/sở thích, hỏi thăm sức khỏe, giải thích nguyên nhân (因为…所以…) và thay đổi lịch hẹn lịch sự.', tip: 'Thử dùng chế độ “🎙 Chấm hội thoại” để đóng vai thật và nhận phiếu điểm /100 sau mỗi bài.' },
    { stage: 'Giai đoạn 3 · HSK 2 (Giao tiếp đời sống · Phần 3/3)', outcome: 'Đón bạn ở sân bay/ga tàu, nhờ người khác giúp đỡ lịch sự, tặng quà và mô tả khoảng cách, thời lượng chuyến đi.', tip: 'Hãy che Pinyin ở bước Hội thoại để rèn phản xạ nhận mặt chữ Hán thật như khi thi HSK 2.' },
    { stage: 'Giai đoạn 4 · Về đích & Kiểm định trình độ HSK 1–2', outcome: 'Tổng hợp toàn bộ 307 từ, 37 mẫu ngữ pháp, tự tin đóng vai hội thoại dài và đạt từ 120–180+/200 điểm đề thi thử HSK 2.', tip: 'Ưu tiên mở “Sổ lỗi” và làm 2–3 đề Thi thử HSK 2 ở chế độ chuẩn để quen áp lực thời gian.' }
  ];

  const WEEK1_WHY = [
    {
      short: 'Biết cách nhìn dòng Pinyin để đọc chữ đầu tiên và chào “你好” tự nhiên · Chưa cần viết tay',
      why: 'Giúp bạn hiểu cấu trúc của MỘT từ tiếng Trung (Chữ Hán để nhìn · Pinyin để đọc · Hán Việt để liên tưởng nghĩa) và bật miệng nói được lời chào đầu tiên.',
      focus: 'Biết nhìn dòng Pinyin (nǐ hǎo) để đọc. Mẹo nhỏ: khi chào 你好, tiếng đầu đọc hơi đi lên giống dấu sắc (ní hǎo) cho thuận miệng — bạn sẽ học kỹ 4 dấu thanh ở Buổi 2.',
      skip: 'Chưa cần tập viết chữ 你, 好 trên giấy hôm nay.'
    },
    {
      short: 'Luyện tai & miệng phân biệt 4 dấu thanh (tránh gọi “mẹ” thành “ngựa”) · Chưa cần thuộc chữ 麻, 骂',
      why: 'Tiếng Trung phân biệt nghĩa bằng 4 thanh điệu — giống 6 dấu tiếng Việt. Nếu đọc sai thanh, bạn định gọi “mẹ” (mā) có thể bị nghe thành “ngựa” (mǎ) hoặc “mắng” (mà)! Buổi này giúp tai bạn nghe ra và miệng điều khiển chuẩn cả 4 đường giọng.',
      focus: 'CHỈ CẦN nghe phân biệt và đọc chuẩn 4 đường giọng: 1 ngang cao (→), 2 đi lên (↗), 3 hạ thấp rồi nhấc (↘↗), 4 rơi nhanh dứt khoát (↘).',
      skip: 'KHÔNG CẦN nhớ mặt chữ hay cách viết 麻 (tê), 骂 (mắng) — chúng chỉ là bộ ví dụ luyện tai kinh điển để làm nổi bật 4 thanh!'
    },
    {
      short: 'Phân biệt hơi bật b / p (mẹo tờ giấy trước miệng) và thanh nhẹ · Chưa cần thuộc chữ 趴',
      why: 'Người Việt hay đọc nhầm các cặp bật hơi của tiếng Trung (b/p, d/t, g/k), khiến người Trung nghe nhầm từ (ví dụ “bố” bàba nghe thành “sợ” pà). Buổi này dùng mẹo tờ giấy trước miệng để bạn làm chủ hơi bật và thanh nhẹ ngay từ đầu.',
      focus: 'Cảm nhận sự khác nhau giữa b (không bật hơi) và p (luồng hơi đẩy mạnh làm rung giấy), đồng thời đọc nhẹ âm thứ hai trong 爸爸 (bàba).',
      skip: 'Chữ 趴 (nằm sấp) chỉ để luyện hơi bật — bạn KHÔNG cần học thuộc mặt chữ này.'
    },
    {
      short: 'Đọc đúng âm tròn môi ü (dùng rất nhiều trong 女, 去, 鱼, 学习) · Chưa cần thuộc hết bảng vần',
      why: 'Âm ü (tròn môi như u nhưng lưỡi ở vị trí i) là âm tiếng Việt không có, nhưng xuất hiện liên tục trong các từ siêu phổ biến như 女 (nữ), 去 (đi), 鱼 (cá), 学习 (học tập). Học đúng hôm nay sẽ tránh ngọng cả trăm từ về sau.',
      focus: 'Tập ghép phụ âm đầu + vần, giữ lưỡi ở chữ “i” rồi chu tròn môi để phát chuẩn nǚ, và hiểu dấu nháy trong nǚ’ér để tách 2 nhịp rõ ràng.',
      skip: 'Chưa cần nhớ hết toàn bộ bảng vần hôm nay — bạn có thể tra lại bất cứ lúc nào ở mục Phát âm.'
    },
    {
      short: 'Nói câu giao tiếp thực tế đầu tiên: tự giới thiệu tên của bạn và hỏi lại “Còn bạn?”',
      why: 'Áp dụng ngay Pinyin và thanh điệu vừa học vào câu giao tiếp thực tế ĐẦU TIÊN ngoài đời: chào hỏi, tự giới thiệu tên của chính bạn và hỏi lại tên đối phương lịch sự.',
      focus: 'Thuộc miệng khung câu “我叫 + [Tên bạn]。你呢？” (Mình tên là… Còn bạn?) để dùng được ngay lập tức.',
      skip: 'Nếu quên tên mẫu “小明 (Tiểu Minh)” không sao — hãy thay thẳng bằng tên thật của bạn!'
    },
    {
      short: 'Hiểu chữ Hán ghép từ mảnh quen (bộ 亻 chỉ người trong 你, 他) · Chưa cần nhớ 34 bộ thủ',
      why: 'Giải tỏa nỗi sợ “chữ Hán khó nhớ như vẽ tranh”. Bạn sẽ thấy chữ Hán ghép từ các mảnh lặp lại gọi là Bộ thủ (như bộ 亻 xuất hiện trong hàng chục chữ chỉ người: 你 bạn, 他 anh ấy, 们 các…).',
      focus: 'Hiểu khái niệm “nét” và nhận ra mảnh 亻 (người) bên trái để phân biệt nhanh 你 (bạn) với 他 (anh ấy).',
      skip: 'Chưa cần học thuộc 34 bộ thủ trong 1 ngày — các bộ thủ khác sẽ xuất hiện dần tự nhiên từ Tuần 2.'
    },
    {
      short: 'Ghép toàn bộ Tuần 1 thành đoạn chào hỏi & làm quen 3 lượt trôi chảy',
      why: 'Chốt lại toàn bộ Tuần 1 bằng một cuộc đối thoại làm quen 3 lượt hoàn chỉnh — biến kiến thức phát âm rời rạc thành phản xạ giao tiếp thực sự trước khi bước sang HSK 1 ở Tuần 2.',
      focus: 'Tự nói trôi chảy cả 3 câu: Chào (你好) → Giới thiệu tên (我叫…) → Hỏi lại (你呢？) mà không cần nhìn chữ.',
      skip: 'Đừng lo nếu tốc độ còn chậm — nói đúng thanh điệu và tự tin là bạn đã vượt qua cửa ải khó nhất của tiếng Trung!'
    }
  ];

  // Gộp thẳng dữ liệu V2 vào HSKPedagogy nếu đã nạp
  if (window.HSKPedagogy) {
    Object.assign(window.HSKPedagogy.MNEMONICS, MNEMONICS_V2);
    Object.assign(window.HSKPedagogy.PIC_SVG, PIC_SVG_V2);
    window.HSKPedagogy.PIC_BANK.push(...PIC_BANK_V2);
    window.HSKPedagogy.READERS.push(...READERS_V2);
  }

  return {
    MNEMONICS_V2, MOUTH_SVG, PIC_SVG_V2, PIC_BANK_V2,
    WORD_BANK_BLOCKS, READERS_V2, MEASURES, PREPS,
    MEASURE_QUIZ, PLACEMENT_QS, HSK30_BRIDGE,
    BEGINNER_GUIDE, WEEK_GUIDES, WEEK1_WHY
  };
})();
