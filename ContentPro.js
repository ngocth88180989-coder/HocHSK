/* ============================================================================
   ContentPro.js — Nâng cấp nội dung & kỹ năng chuyên sâu (Giai đoạn 1 → 2 → 3)
   - GĐ1: Phủ 100% 307 từ vào lộ trình 8 tuần, mở rộng 3x kho đề thi thử HSK 1–2,
          bộ 222 bài tập Grammar Drill cho đủ 37 chủ điểm ngữ pháp.
   - GĐ2: 20 chùm Chữ Hình Thanh (形声字), 36 bài Dịch & Viết câu Việt → Trung
          bắt lỗi Việt, Nghe điền khuyết 3 tốc độ, Biến điệu câu dài, 10 kịch bản AI Free-Talk.
   - GĐ3: +12 Hội thoại thực chiến dài (8–10 lượt), +12 Bài đọc mở rộng (8 câu),
          80 câu Giao tiếp Sinh tồn (8 chủ đề) & Công thức chấm Năng lực 6 kỹ năng.
   ============================================================================ */
window.HSKPro = (function () {
  /* ==========================================================================
     GIAI ĐOẠN 1A: NGÂN HÀNG ĐỀ THI THỬ MỞ RỘNG (GẤP 3× — HẾT LẶP ĐỀ!)
     ========================================================================== */

  // +18 Hội thoại Nghe P3 HSK 1 (tổng 26) & +18 Hội thoại Nghe P3 HSK 2 (tổng 26)
  const EXTRA_LISTEN_DIALOG = [
    // HSK 1 (+18)
    { lv: 1, m: '请问，这儿有茶吗？', f: '有，我们有热茶，也有冷水。', q: '女的说这儿有什么？', qp: 'Nǚ de shuō zhèr yǒu shénme?', opts: [['热茶和冷水', 'rè chá hé lěng shuǐ'], ['咖啡和牛奶', 'kāfēi hé niúnǎi'], ['苹果和米饭', 'píngguǒ hé mǐfàn']], why: 'Người nữ nói quán có trà nóng (热茶) và nước lạnh (冷水).' },
    { lv: 1, m: '你什么时候去北京？', f: '下个月五号，我和朋友一起去。', q: '女的什么时候去北京？', qp: 'Nǚ de shénme shíhou qù Běijīng?', opts: [['下个月五号', 'xià ge yuè wǔ hào'], ['明天上午', 'míngtiān shàngwǔ'], ['今天下午', 'jīntiān xiàwǔ']], why: 'Người nữ nói mùng 5 tháng sau (下个月五号) đi Bắc Kinh cùng bạn.' },
    { lv: 1, m: '王小姐，你认识那个人吗？', f: '认识，他是我们学校的汉语老师。', q: '那个人做什么工作？', qp: 'Nàge rén zuò shénme gōngzuò?', opts: [['汉语老师', 'Hànyǔ lǎoshī'], ['医院医生', 'yīyuàn yīshēng'], ['饭店服务员', 'fàndiàn fúwùyuán']], why: 'Người nữ xác nhận người kia là giáo viên tiếng Hán của trường (汉语老师).' },
    { lv: 1, m: '你今天中午想吃什么？', f: '我想吃米饭和菜，不想吃苹果。', q: '女的中午想吃什么？', qp: 'Nǚ de zhōngwǔ xiǎng chī shénme?', opts: [['米饭和菜', 'mǐfàn hé cài'], ['苹果和茶', 'píngguǒ hé chá'], ['面条和鱼', 'miàntiáo hé yú']], why: 'Người nữ muốn ăn cơm và món ăn (米饭和菜).' },
    { lv: 1, m: '对不起，我来晚了。', f: '没关系，我也刚到五分钟。', q: '女的怎么说？', qp: 'Nǚ de zěnme shuō?', opts: [['没关系', 'méi guānxi'], ['不客气', 'bú kèqi'], ['再见', 'zàijiàn']], why: 'Đáp lại lời xin lỗi 对不起 là 没关系 (không sao đâu).' },
    { lv: 1, m: '这个杯子多少钱？', f: '小的十块，大的十五块。', q: '大的杯子多少钱？', qp: 'Dà de bēizi duōshao qián?', opts: [['十五块', 'shíwǔ kuài'], ['十块', 'shí kuài'], ['五十块', 'wǔshí kuài']], why: 'Cốc nhỏ 10 tệ, cốc lớn 15 tệ (大的十五块).' },
    { lv: 1, m: '你家有几口人？', f: '四口人：爸爸、妈妈、姐姐和我。', q: '女的家有几口人？', qp: 'Nǚ de jiā yǒu jǐ kǒu rén?', opts: [['四口人', 'sì kǒu rén'], ['三口人', 'sān kǒu rén'], ['五口人', 'wǔ kǒu rén']], why: 'Nhà người nữ có 4 người (四口人).' },
    { lv: 1, m: '喂，请问张医生在吗？', f: '他现在在医院工作，下午六点回家。', q: '张医生现在在哪儿？', qp: 'Zhāng yīshēng xiànzài zài nǎr?', opts: [['在医院', 'zài yīyuàn'], ['在家里', 'zài jiā li'], ['在商店', 'zài shāngdiàn']], why: 'Bác sĩ Trương hiện đang làm việc ở bệnh viện (在医院).' },
    { lv: 1, m: '桌子上有什么？', f: '有一台电脑和三本汉语书。', q: '桌子上有几本汉语书？', qp: 'Zhuōzi shang yǒu jǐ běn Hànyǔ shū?', opts: [['三本', 'sān běn'], ['一本', 'yì běn'], ['两本', 'liǎng běn']], why: 'Trên bàn có 1 máy tính và 3 quyển sách tiếng Hán (三本).' },
    { lv: 1, m: '你女儿今年几岁了？', f: '她今年八岁，很喜欢看书。', q: '女的的女儿多大了？', qp: 'Nǚ de de nǚ’ér duō dà le?', opts: [['八岁', 'bā suì'], ['六岁', 'liù suì'], ['九岁', 'jiǔ suì']], why: 'Con gái người nữ năm nay 8 tuổi (八岁).' },
    { lv: 1, m: '明天天气怎么样？', f: '明天不冷也不热，不会下雨。', q: '明天会下雨吗？', qp: 'Míngtiān huì xià yǔ ma?', opts: [['不会下雨', 'bú huì xià yǔ'], ['会下大雨', 'huì xià dàyǔ'], ['非常冷', 'fēicháng lěng']], why: 'Người nữ nói ngày mai sẽ không mưa (不会下雨).' },
    { lv: 1, m: '你怎么去火车站？', f: '我坐出租车去，二十分钟就到。', q: '女的怎么去火车站？', qp: 'Nǚ de zěnme qù huǒchēzhàn?', opts: [['坐出租车', 'zuò chūzūchē'], ['坐飞机', 'zuò fēijī'], ['走着去', 'zǒu zhe qù']], why: 'Người nữ đi taxi (坐出租车) ra ga tàu hỏa.' },
    { lv: 1, m: '你的小猫在哪儿呢？', f: '它在椅子下面睡觉呢。', q: '小猫在哪儿？', qp: 'Xiǎo māo zài nǎr?', opts: [['椅子下面', 'yǐzi xiàmiàn'], ['桌子上面', 'zhuōzi shàngmiàn'], ['学校前面', 'xuéxiào qiánmiàn']], why: 'Mèo con đang ngủ dưới ghế (椅子下面).' },
    { lv: 1, m: '你昨天晚上做什么了？', f: '我在家看电影，十一点才睡觉。', q: '女的昨天晚上几点睡觉？', qp: 'Nǚ de zuótiān wǎnshang jǐ diǎn shuìjiào?', opts: [['十一点', 'shíyī diǎn'], ['九点', 'jiǔ diǎn'], ['十点', 'shí diǎn']], why: 'Tối qua 11 giờ (十一点) người nữ mới đi ngủ.' },
    { lv: 1, m: '你会写这个汉字吗？', f: '我会读，但是不会写。', q: '女的会做什么？', qp: 'Nǚ de huì zuò shénme?', opts: [['会读不会写', 'huì dú bú huì xiě'], ['会写不会读', 'huì xiě bú huì dú'], ['都会', 'dōu huì']], why: 'Người nữ biết đọc nhưng chưa biết viết (会读，但是不会写).' },
    { lv: 1, m: '你买了几件衣服？', f: '我买了两件，一件给妈妈，一件给自己。', q: '女的买了多少件衣服？', qp: 'Nǚ de mǎi le duōshao jiàn yīfu?', opts: [['两件', 'liǎng jiàn'], ['一件', 'yí jiàn'], ['三件', 'sān jiàn']], why: 'Người nữ mua 2 chiếc áo (两件).' },
    { lv: 1, m: '今天星期几？', f: '今天星期四，明天我们去看电影吧。', q: '他们星期几去看电影？', qp: 'Tāmen xīngqī jǐ qù kàn diànyǐng?', opts: [['星期五', 'xīngqīwǔ'], ['星期四', 'xīngqīsì'], ['星期六', 'xīngqīliù']], why: 'Hôm nay thứ Năm (星期四), ngày mai là thứ Sáu (星期五).' },
    { lv: 1, m: '谢谢你的水果！', f: '不客气，你喜欢吃苹果吗？', q: '男的为什么说谢谢？', qp: 'Nán de wèishénme shuō xièxie?', opts: [['女的给了水果', 'nǚ de gěi le shuǐguǒ'], ['女的请喝茶', 'nǚ de qǐng hē chá'], ['女的借了书', 'nǚ de jiè le shū']], why: 'Người nam cảm ơn vì người nữ tặng hoa quả (水果).' },

    // HSK 2 (+18)
    { lv: 2, m: '你每天早上几点起床？', f: '我六点半起床，七点吃早饭，八点上班。', q: '女的几点上班？', qp: 'Nǚ de jǐ diǎn shàngbān?', opts: [['八点', 'bā diǎn'], ['六点半', 'liù diǎn bàn'], ['七点', 'qī diǎn']], why: '6h30 dậy, 7h ăn sáng, 8h đi làm (八点上班).' },
    { lv: 2, m: '这件红色的衣服怎么样？', f: '颜色很漂亮，就是有点儿贵，我们再看看吧。', q: '女的为什么没买？', qp: 'Nǚ de wèishénme méi mǎi?', opts: [['有点儿贵', 'yǒudiǎnr guì'], ['颜色不好看', 'yánsè bù hǎokàn'], ['太小了', 'tài xiǎo le']], why: 'Màu rất đẹp nhưng hơi đắt (有点儿贵).' },
    { lv: 2, m: '听说你去过上海？', f: '去过两次，那儿的饭菜很好吃。', q: '女的去过几次上海？', qp: 'Nǚ de qùguo jǐ cì Shànghǎi?', opts: [['两次', 'liǎng cì'], ['一次', 'yí cì'], ['三次', 'sān cì']], why: 'Người nữ đã đến Thượng Hải 2 lần (去过两次).' },
    { lv: 2, m: '外边下雪了，真冷！', f: '是啊，你多穿一件衣服再出去吧。', q: '女的让男的做什么？', qp: 'Nǚ de ràng nán de zuò shénme?', opts: [['多穿一件衣服', 'duō chuān yí jiàn yīfu'], ['别出去买菜', 'bié chūqù mǎi cài'], ['喝一杯冷水', 'hē yì bēi lěng shuǐ']], why: 'Trời tuyết lạnh, người nữ bảo mặc thêm một chiếc áo (多穿一件衣服).' },
    { lv: 2, m: '你哥哥跑得真快！', f: '他每天都在学校跑步，运动对身体很好。', q: '女的的哥哥每天做什么？', qp: 'Nǚ de de gēge měitiān zuò shénme?', opts: [['跑步', 'pǎobù'], ['游泳', 'yóuyǒng'], ['踢足球', 'tī zúqiú']], why: 'Anh trai cô ấy ngày nào cũng chạy bộ ở trường (每天都在学校跑步).' },
    { lv: 2, m: '从这儿到机场要多长时间？', f: '坐公共汽车要一个小时，坐出租车只要三十分钟。', q: '坐出租车去机场要多久？', qp: 'Zuò chūzūchē qù jīchǎng yào duōjiǔ?', opts: [['三十分钟', 'sānshí fēnzhōng'], ['一个小时', 'yí ge xiǎoshí'], ['两个小时', 'liǎng ge xiǎoshí']], why: 'Đi xe buýt mất 1 tiếng, đi taxi chỉ mất 30 phút (三十分钟).' },
    { lv: 2, m: '你怎么没吃早饭？', f: '早上起床晚了，来不及，所以我只喝了一杯牛奶。', q: '女的早上喝了什么？', qp: 'Nǚ de zǎoshang hē le shénme?', opts: [['一杯牛奶', 'yì bēi niúnǎi'], ['一杯咖啡', 'yì bēi kāfēi'], ['一碗面条', 'yì wǎn miàntiáo']], why: 'Cô ấy chỉ kịp uống một cốc sữa (一杯牛奶).' },
    { lv: 2, m: '今天考试难不难？', f: '听力很容易，但是阅读有两道题我没看懂。', q: '女的觉得什么容易？', qp: 'Nǚ de juéde shénme róngyì?', opts: [['听力', 'tīnglì'], ['阅读', 'yuèdú'], ['写字', 'xiězì']], why: 'Cô ấy thấy phần Nghe (听力) rất dễ.' },
    { lv: 2, m: '快八点了，电影要开始了！', f: '别着急，电影院离我们家很近，走五分钟就到。', q: '电影院离他们家远吗？', qp: 'Diànyǐngyuàn lí tāmen jiā yuǎn ma?', opts: [['很近', 'hěn jìn'], ['非常远', 'fēicháng yuǎn'], ['要坐飞机', 'yào zuò fēijī']], why: 'Rạp phim rất gần nhà (很近), đi bộ 5 phút là tới.' },
    { lv: 2, m: '你为什么没去打篮球？', f: '因为我生病了，医生让我多休息几天。', q: '男的为什么没去打篮球？', qp: 'Nán de wèishénme méi qù dǎ lánqiú?', opts: [['生病了', 'shēngbìng le'], ['太忙了', 'tài máng le'], ['下雨了', 'xià yǔ le']], why: 'Người nam bị ốm (生病了), bác sĩ dặn nghỉ ngơi.' },
    { lv: 2, m: '妹妹比姐姐高吗？', f: '是的，妹妹虽然小两岁，但是比姐姐还高。', q: '谁更高？', qp: 'Shéi gèng gāo?', opts: [['妹妹', 'mèimei'], ['姐姐', 'jiějie'], ['一样高', 'yíyàng gāo']], why: 'Em gái tuy nhỏ hơn 2 tuổi nhưng cao hơn chị gái (妹妹比姐姐高).' },
    { lv: 2, m: '请帮我把门关上吧，外边太吵了。', f: '好的，我马上去关。', q: '男的让女的做什么？', qp: 'Nán de ràng nǚ de zuò shénme?', opts: [['关门', 'guān mén'], ['开门', 'kāi mén'], ['买票', 'mǎi piào']], why: 'Bên ngoài ồn nên người nam nhờ đóng cửa (关门).' },
    { lv: 2, m: '这本书我已经看完了，借给你看吧。', f: '太好了，谢谢你！我找这本书找了很久。', q: '男的看完这本书了吗？', qp: 'Nán de kàn wán zhè běn shū le ma?', opts: [['看完了', 'kàn wán le'], ['还没开始', 'hái méi kāishǐ'], ['不想看', 'bù xiǎng kàn']], why: 'Người nam nói đã đọc xong rồi (已经看完了).' },
    { lv: 2, m: '你觉得这个宾馆怎么样？', f: '房间很大，也很干净，就是离火车站有点儿远。', q: '这个宾馆有什么缺点？', qp: 'Zhège bīnguǎn yǒu shénme quēdiǎn?', opts: [['离火车站有点儿远', 'lí huǒchēzhàn yǒudiǎnr yuǎn'], ['房间太小', 'fángjiān tài xiǎo'], ['不够干净', 'bú gòu gānjìng']], why: 'Phòng rộng và sạch, chỉ hơi xa ga tàu hỏa (离火车站有点儿远).' },
    { lv: 2, m: '你手里拿着什么呢？', f: '这是给老师买的生日礼物，一块新手表。', q: '女的买了什么礼物？', qp: 'Nǚ de mǎi le shénme lǐwù?', opts: [['一块手表', 'yí kuài shǒubiǎo'], ['一件衣服', 'yí jiàn yīfu'], ['一本书', 'yì běn shū']], why: 'Quà sinh nhật tặng thầy là một chiếc đồng hồ đeo tay mới (手表).' },
    { lv: 2, m: '别看电视了，快去准备明天的课吧。', f: '我已经准备好了，再看十分钟就去睡觉。', q: '女的准备明天的课了吗？', qp: 'Nǚ de zhǔnbèi míngtiān de kè le ma?', opts: [['准备好了', 'zhǔnbèi hǎo le'], ['还没准备', 'hái méi zhǔnbèi'], ['明天没课', 'míngtiān méi kè']], why: 'Cô ấy nói đã chuẩn bị xong rồi (已经准备好了).' },
    { lv: 2, m: '我们中午去吃鱼还是吃面条？', f: '都可以，不过那家饭店的鱼做得非常好吃。', q: '女的更想吃什么？', qp: 'Nǚ de gèng xiǎng chī shénme?', opts: [['吃鱼', 'chī yú'], ['吃鸡蛋', 'chī jīdàn'], ['吃西瓜', 'chī xīguā']], why: 'Cô ấy gợi ý món cá của nhà hàng kia làm rất ngon (鱼做得非常好吃).' },
    { lv: 2, m: '请问，去医院怎么走？', f: '往前一直走，到前面那个路口往左转就到了。', q: '去医院要往哪边转？', qp: 'Qù yīyuàn yào wǎng nǎ biān zhuǎn?', opts: [['往左转', 'wǎng zuǒ zhuǎn'], ['往右转', 'wǎng yòu zhuǎn'], ['往后走', 'wǎng hòu zǒu']], why: 'Đi thẳng rồi đến ngã tư rẽ trái (往左转).' }
  ];

  // +14 Suy luận ★ HSK 1 (tổng 20) & +16 Suy luận ★ HSK 2 (tổng 25)
  const EXTRA_STAR = [
    // HSK 1 (+14)
    { lv: 1, s: '我上午九点去学校，下午四点回家。', sp: 'Wǒ shàngwǔ jiǔ diǎn qù xuéxiào, xiàwǔ sì diǎn huí jiā.', star: '我下午四点去学校。', starp: 'Wǒ xiàwǔ sì diǎn qù xuéxiào.', ok: 0, why: 'Sai: 9h sáng mới đến trường, 4h chiều là về nhà (回家).' },
    { lv: 1, s: '王老师有两个孩子，一个儿子，一个女儿。', sp: 'Wáng lǎoshī yǒu liǎng ge háizi, yí ge érzi, yí ge nǚ’ér.', star: '王老师有一个女儿。', starp: 'Wáng lǎoshī yǒu yí ge nǚ’ér.', ok: 1, why: 'Đúng: Thầy Vương có 1 con trai và 1 con gái.' },
    { lv: 1, s: '今天很冷，我不想出去，在家喝热茶。', sp: 'Jīntiān hěn lěng, wǒ bù xiǎng chūqù, zài jiā hē rè chá.', star: '今天天气很热。', starp: 'Jīntiān tiānqì hěn rè.', ok: 0, why: 'Sai: Đoạn văn nói hôm nay rất lạnh (很冷).' },
    { lv: 1, s: '我和朋友星期六一起去商店买水果。', sp: 'Wǒ hé péngyou xīngqīliù yìqǐ qù shāngdiàn mǎi shuǐguǒ.', star: '我们星期六去买水果。', starp: 'Wǒmen xīngqīliù qù mǎi shuǐguǒ.', ok: 1, why: 'Đúng: Thứ Bảy hai người cùng đi cửa hàng mua hoa quả.' },
    { lv: 1, s: '桌子上有一台电脑，没有书。', sp: 'Zhuōzi shang yǒu yì tái diànnǎo, méiyǒu shū.', star: '桌子上有书。', starp: 'Zhuōzi shang yǒu shū.', ok: 0, why: 'Sai: Trên bàn chỉ có máy tính, KHÔNG có sách (没有书).' },
    { lv: 1, s: '李先生是医生，他在北京医院工作。', sp: 'Lǐ xiānsheng shì yīshēng, tā zài Běijīng yīyuàn gōngzuò.', star: '李先生在医院工作。', starp: 'Lǐ xiānsheng zài yīyuàn gōngzuò.', ok: 1, why: 'Đúng: Ông Lý là bác sĩ làm việc ở bệnh viện Bắc Kinh.' },
    { lv: 1, s: '我会说一点儿汉语，但是不会写汉字。', sp: 'Wǒ huì shuō yìdiǎnr Hànyǔ, dànshì bú huì xiě Hànzì.', star: '我会写很多汉字。', starp: 'Wǒ huì xiě hěn duō Hànzì.', ok: 0, why: 'Sai: Người nói chỉ biết nói chút tiếng Hán, chưa biết viết chữ Hán (不会写).' },
    { lv: 1, s: '这件衣服很好看，只要八十块钱。', sp: 'Zhè jiàn yīfu hěn hǎokàn, zhǐ yào bāshí kuài qián.', star: '这件衣服八十块。', starp: 'Zhè jiàn yīfu bāshí kuài.', ok: 1, why: 'Đúng: Chiếc áo này giá 80 tệ (八十块).' },
    { lv: 1, s: '小狗在椅子后面，小猫在桌子上面。', sp: 'Xiǎo gǒu zài yǐzi hòumiàn, xiǎo māo zài zhuōzi shàngmiàn.', star: '小狗在桌子上面。', starp: 'Xiǎo gǒu zài zhuōzi shàngmiàn.', ok: 0, why: 'Sai: Chó con ở sau ghế (椅子后面), mèo con mới ở trên bàn.' },
    { lv: 1, s: '明天是妈妈的生日，我要买一个大苹果和一块蛋糕。', sp: 'Míngtiān shì māma de shēngrì, wǒ yào mǎi yí ge dà píngguǒ hé yí kuài dàngāo.', star: '妈妈的生日是明天。', starp: 'Māma de shēngrì shì míngtiān.', ok: 1, why: 'Đúng: Ngày mai chính là sinh nhật mẹ.' },
    { lv: 1, s: '我坐飞机去中国，不坐火车。', sp: 'Wǒ zuò fēijī qù Zhōngguó, bú zuò huǒchē.', star: '我坐火车去中国。', starp: 'Wǒ zuò huǒchē qù Zhōngguó.', ok: 0, why: 'Sai: Người nói đi máy bay (坐飞机), không đi tàu hỏa.' },
    { lv: 1, s: '这个饭店的米饭和菜都很好吃。', sp: 'Zhège fàndiàn de mǐfàn hé cài dōu hěn hǎochī.', star: '这个饭店的菜很好吃。', starp: 'Zhège fàndiàn de cài hěn hǎochī.', ok: 1, why: 'Đúng: Cả cơm và món ăn ở nhà hàng này đều rất ngon.' },
    { lv: 1, s: '我爸爸不喝咖啡，他每天都喝茶。', sp: 'Wǒ bàba bù hē kāfēi, tā měitiān dōu hē chá.', star: '我爸爸每天喝茶。', starp: 'Wǒ bàba měitiān hē chá.', ok: 1, why: 'Đúng: Bố ngày nào cũng uống trà, không uống cà phê.' },
    { lv: 1, s: '现在十一点半了，我还没吃午饭呢。', sp: 'Xiànzài shíyī diǎn bàn le, wǒ hái méi chī wǔfàn ne.', star: '我已经吃午饭了。', starp: 'Wǒ yǐjīng chī wǔfàn le.', ok: 0, why: 'Sai: Người nói vẫn CHƯA ăn trưa (还没吃).' },

    // HSK 2 (+16)
    { lv: 2, s: '虽然今天下雨了，但是我们还是去公园跑步了。', sp: 'Suīrán jīntiān xià yǔ le, dànshì wǒmen háishi qù gōngyuán pǎobù le.', star: '因为下雨，他们没去跑步。', starp: 'Yīnwèi xià yǔ, tāmen méi qù pǎobù.', ok: 0, why: 'Sai: Dù trời mưa họ VẪN đi chạy bộ ở công viên (还是去跑步了).' },
    { lv: 2, s: '我比哥哥小三岁，但是我比他高。', sp: 'Wǒ bǐ gēge xiǎo sān suì, dànshì wǒ bǐ tā gāo.', star: '哥哥比我矮一点儿。', starp: 'Gēge bǐ wǒ ǎi yìdiǎnr.', ok: 1, why: 'Đúng: Tôi cao hơn anh trai → anh trai thấp hơn tôi.' },
    { lv: 2, s: '昨天我写完作业以后，就帮妈妈做晚饭。', sp: 'Zuótiān wǒ xiě wán zuòyè yǐhòu, jiù bāng māma zuò wǎnfàn.', star: '我先写作业，再做晚饭。', starp: 'Wǒ xiān xiě zuòyè, zài zuò wǎnfàn.', ok: 1, why: 'Đúng: Làm xong bài tập rồi (以后) mới giúp mẹ nấu cơm.' },
    { lv: 2, s: '这本书我找了三天，最后在书包里找到了。', sp: 'Zhè běn shū wǒ zhǎo le sān tiān, zuìhòu zài shūbāo li zhǎodào le.', star: '这本书现在还没找到。', starp: 'Zhè běn shū xiànzài hái méi zhǎodào.', ok: 0, why: 'Sai: Cuối cùng đã tìm thấy trong cặp sách rồi (找到了).' },
    { lv: 2, s: '医生说我最近太累了，让我每天早点儿休息。', sp: 'Yīshēng shuō wǒ zuìjìn tài lèi le, ràng wǒ měitiān zǎodiǎnr xiūxi.', star: '医生希望我多休息。', starp: 'Yīshēng xīwàng wǒ duō xiūxi.', ok: 1, why: 'Đúng: Bác sĩ bảo tôi gần đây quá mệt, cần nghỉ ngơi sớm.' },
    { lv: 2, s: '我们学校离地铁站很近，走路只要五分钟。', sp: 'Wǒmen xuéxiào lí dìtiězhàn hěn jìn, zǒulù zhǐ yào wǔ fēnzhōng.', star: '学校离地铁站很远。', starp: 'Xuéxiào lí dìtiězhàn hěn yuǎn.', ok: 0, why: 'Sai: Rất gần (很近), đi bộ chỉ mất 5 phút.' },
    { lv: 2, s: '他去过三次中国，非常喜欢吃北京烤鸭。', sp: 'Tā qùguo sān cì Zhōngguó, fēicháng xǐhuan chī Běijīng kǎoyā.', star: '他第一次来中国。', starp: 'Tā dì-yī cì lái Zhōngguó.', ok: 0, why: 'Sai: Anh ấy đã đi Trung Quốc 3 lần rồi (去过三次).' },
    { lv: 2, s: '姐姐唱歌唱得非常好听，大家都喜欢听她唱歌。', sp: 'Jiějie chànggē chàng de fēicháng hǎotīng, dàjiā dōu xǐhuan tīng tā chànggē.', star: '姐姐很会唱歌。', starp: 'Jiějie hěn huì chànggē.', ok: 1, why: 'Đúng: Chị gái hát cực kỳ hay (唱得非常好听).' },
    { lv: 2, s: '门开着，灯也亮着，但是房间里没有人。', sp: 'Mén kāi zhe, dēng yě liàng zhe, dànshì fángjiān li méiyǒu rén.', star: '房间里现在有人。', starp: 'Fángjiān li xiànzài yǒu rén.', ok: 0, why: 'Sai: Cửa mở, đèn sáng nhưng KHÔNG có ai trong phòng (没有人).' },
    { lv: 2, s: '我以前不会游泳，去年在学校学会了。', sp: 'Wǒ yǐqián bú huì yóuyǒng, qùnián zài xuéxiào xuéhuì le.', star: '我现在会游泳了。', starp: 'Wǒ xiànzài huì yóuyǒng le.', ok: 1, why: 'Đúng: Năm ngoái đã học biết bơi rồi (学会了).' },
    { lv: 2, s: '外边太冷了，别喝冷水，喝点儿热牛奶吧。', sp: 'Wàibian tài lěng le, bié hē lěng shuǐ, hē diǎnr rè niúnǎi ba.', star: '说话人建议喝热牛奶。', starp: 'Shuōhuàrén jiànyì hē rè niúnǎi.', ok: 1, why: 'Đúng: Người nói khuyên uống chút sữa nóng thay vì nước lạnh.' },
    { lv: 2, s: '早上我八点就到了公司，比同事早了半个小时。', sp: 'Zǎoshang wǒ bā diǎn jiù dào le gōngsī, bǐ tóngshì zǎo le bàn ge xiǎoshí.', star: '同事八点半到公司。', starp: 'Tóngshì bā diǎn bàn dào gōngsī.', ok: 1, why: 'Đúng: Tôi đến lúc 8h, sớm hơn đồng nghiệp nửa tiếng → đồng nghiệp đến lúc 8h30.' },
    { lv: 2, s: '这道题我做错了，请老师再给我讲一下。', sp: 'Zhè dào tí wǒ zuòcuò le, qǐng lǎoshī zài gěi wǒ jiǎng yíxià.', star: '我做对了这道题。', starp: 'Wǒ zuòduì le zhè dào tí.', ok: 0, why: 'Sai: Tôi đã làm SAI câu này (做错了) nên nhờ thầy giảng lại.' },
    { lv: 2, s: '火车九点开，我们现在出发，时间还来得及。', sp: 'Huǒchē jiǔ diǎn kāi, wǒmen xiànzài chūfā, shíjiān hái láidejí.', star: '他们现在出发太晚了。', starp: 'Tāmen xiànzài chūfā tài wǎn le.', ok: 0, why: 'Sai: Thời gian vẫn còn kịp (还来得及).' },
    { lv: 2, s: '桌上的西瓜已经切好了，快拿一块吃吧。', sp: 'Zhuō shang de xīguā yǐjīng qiē hǎo le, kuài ná yí kuài chī ba.', star: '现在可以吃西瓜了。', starp: 'Xiànzài kěyǐ chī xīguā le.', ok: 1, why: 'Đúng: Dưa hấu đã bổ sẵn rồi (已经切好了).' },
    { lv: 2, s: '弟弟每天晚上十点睡觉，从来不熬夜。', sp: 'Dìdi měitiān wǎnshang shí diǎn shuìjiào, cónglái bù áoyè.', star: '弟弟睡得很早。', starp: 'Dìdi shuì de hěn zǎo.', ok: 1, why: 'Đúng: 10h tối đã đi ngủ và không bao giờ thức khuya.' }
  ];

  // +4 Bộ Ngân hàng từ A–E HSK 1 (tổng 6 bộ) & +4 Bộ HSK 2 (tổng 6 bộ)
  const EXTRA_WORD_BANKS = [
    {
      lv: 1,
      bank: [['米饭', 'mǐfàn'], ['医生', 'yīshēng'], ['星期', 'xīngqī'], ['电脑', 'diànnǎo'], ['朋友', 'péngyou']],
      items: [
        { s: '今天是＿五，明天不上班。', sp: 'Jīntiān shì _ wǔ, míngtiān bú shàngbān.', ans: 2, full: '今天是星期五，明天不上班。', fp: 'Jīntiān shì xīngqīwǔ, míngtiān bú shàngbān.', v: 'Hôm nay là thứ Sáu, mai không đi làm.' },
        { s: '我中午想吃＿和热菜。', sp: 'Wǒ zhōngwǔ xiǎng chī _ hé rè cài.', ans: 0, full: '我中午想吃米饭和热菜。', fp: 'Wǒ zhōngwǔ xiǎng chī mǐfàn hé rè cài.', v: 'Trưa nay tôi muốn ăn cơm và món nóng.' },
        { s: '他是我最好的中国＿。', sp: 'Tā shì wǒ zuì hǎo de Zhōngguó _.', ans: 4, full: '他是我最好的中国朋友。', fp: 'Tā shì wǒ zuì hǎo de Zhōngguó péngyou.', v: 'Anh ấy là người bạn Trung Quốc tốt nhất của tôi.' },
        { s: '桌子上有我的新＿。', sp: 'Zhuōzi shang yǒu wǒ de xīn _.', ans: 3, full: '桌子上有我的新电脑。', fp: 'Zhuōzi shang yǒu wǒ de xīn diànnǎo.', v: 'Trên bàn có chiếc máy tính mới của tôi.' },
        { s: '爸爸在医院工作，他是＿。', sp: 'Bàba zài yīyuàn gōngzuò, tā shì _.', ans: 1, full: '爸爸在医院工作，他是医生。', fp: 'Bàba zài yīyuàn gōngzuò, tā shì yīshēng.', v: 'Bố làm việc ở bệnh viện, bố là bác sĩ.' }
      ]
    },
    {
      lv: 1,
      bank: [['飞机', 'fēijī'], ['衣服', 'yīfu'], ['水果', 'shuǐguǒ'], ['天气', 'tiānqì'], ['电影', 'diànyǐng']],
      items: [
        { s: '今天北京的＿非常冷。', sp: 'Jīntiān Běijīng de _ fēicháng lěng.', ans: 3, full: '今天北京的天气非常冷。', fp: 'Jīntiān Běijīng de tiānqì fēicháng lěng.', v: 'Thời tiết Bắc Kinh hôm nay vô cùng lạnh.' },
        { s: '我们晚上一起去看＿吧。', sp: 'Wǒmen wǎnshang yìqǐ qù kàn _ ba.', ans: 4, full: '我们晚上一起去看电影吧。', fp: 'Wǒmen wǎnshang yìqǐ qù kàn diànyǐng ba.', v: 'Tối nay chúng mình cùng đi xem phim nhé.' },
        { s: '妈妈去商店买了很多＿。', sp: 'Māma qù shāngdiàn mǎi le hěn duō _.', ans: 2, full: '妈妈去商店买了很多水果。', fp: 'Māma qù shāngdiàn mǎi le hěn duō shuǐguǒ.', v: 'Mẹ ra cửa hàng mua rất nhiều hoa quả.' },
        { s: '这件黑色的＿真漂亮。', sp: 'Zhè jiàn hēisè de _ zhēn piàoliang.', ans: 1, full: '这件黑色的衣服真漂亮。', fp: 'Zhè jiàn hēisè de yīfu zhēn piàoliang.', v: 'Chiếc áo màu đen này thật đẹp.' },
        { s: '下个月我坐＿去上海。', sp: 'Xià ge yuè wǒ zuò _ qù Shànghǎi.', ans: 0, full: '下个月我坐飞机去上海。', fp: 'Xià ge yuè wǒ zuò fēijī qù Shànghǎi.', v: 'Tháng sau tôi đi máy bay đến Thượng Hải.' }
      ]
    },
    {
      lv: 1,
      bank: [['对不起', 'duìbuqǐ'], ['不客气', 'bú kèqi'], ['没关系', 'méi guānxi'], ['再见', 'zàijiàn'], ['高兴', 'gāoxìng']],
      items: [
        { s: '认识你我非常＿。', sp: 'Rènshi nǐ wǒ fēicháng _.', ans: 4, full: '认识你我非常高兴。', fp: 'Rènshi nǐ wǒ fēicháng gāoxìng.', v: 'Quen biết bạn tôi rất vui.' },
        { s: '＿，我来晚了十分钟。', sp: '_, wǒ lái wǎn le shí fēnzhōng.', ans: 0, full: '对不起，我来晚了十分钟。', fp: 'Duìbuqǐ, wǒ lái wǎn le shí fēnzhōng.', v: 'Xin lỗi, tôi đến muộn 10 phút.' },
        { s: '＿，我也刚到。', sp: '_, wǒ yě gāng dào.', ans: 2, full: '没关系，我也刚到。', fp: 'Méi guānxi, wǒ yě gāng dào.', v: 'Không sao đâu, tôi cũng vừa mới tới.' },
        { s: '谢谢你的帮助！——＿。', sp: 'Xièxie nǐ de bāngzhù! — _.', ans: 1, full: '谢谢你的帮助！——不客气。', fp: 'Xièxie nǐ de bāngzhù! — Bú kèqi.', v: 'Cảm ơn sự giúp đỡ của bạn! — Đừng khách sáo.' },
        { s: '明天见，老师＿！', sp: 'Míngtiān jiàn, lǎoshī _!', ans: 3, full: '明天见，老师再见！', fp: 'Míngtiān jiàn, lǎoshī zàijiàn!', v: 'Hẹn ngày mai, em chào thầy ạ!' }
      ]
    },
    {
      lv: 1,
      bank: [['前面', 'qiánmiàn'], ['后面', 'hòumiàn'], ['商店', 'shāngdiàn'], ['饭店', 'fàndiàn'], ['椅子', 'yǐzi']],
      items: [
        { s: '请坐在这把＿上休息一下。', sp: 'Qǐng zuò zài zhè bǎ _ shang xiūxi yíxià.', ans: 4, full: '请坐在这把椅子上休息一下。', fp: 'Qǐng zuò zài zhè bǎ yǐzi shang xiūxi yíxià.', v: 'Mời ngồi lên chiếc ghế này nghỉ một lát.' },
        { s: '我们去那家中国＿吃饭吧。', sp: 'Wǒmen qù nà jiā Zhōngguó _ chī fàn ba.', ans: 3, full: '我们去那家中国饭店吃饭吧。', fp: 'Wǒmen qù nà jiā Zhōngguó fàndiàn chī fàn ba.', v: 'Chúng mình đến nhà hàng Trung Quốc kia ăn cơm nhé.' },
        { s: '学校＿有一个大公园。', sp: 'Xuéxiào _ yǒu yí ge dà gōngyuán.', ans: 0, full: '学校前面有一个大公园。', fp: 'Xuéxiào qiánmiàn yǒu yí ge dà gōngyuán.', v: 'Phía trước trường có một công viên lớn.' },
        { s: '我想去＿买两个杯子。', sp: 'Wǒ xiǎng qù _ mǎi liǎng ge bēizi.', ans: 2, full: '我想去商店买两个杯子。', fp: 'Wǒ xiǎng qù shāngdiàn mǎi liǎng ge bēizi.', v: 'Tôi muốn đi cửa hàng mua hai cái cốc.' },
        { s: '小猫藏在门＿呢。', sp: 'Xiǎo māo cáng zài mén _ ne.', ans: 1, full: '小猫藏在门后面呢。', fp: 'Xiǎo māo cáng zài mén hòumiàn ne.', v: 'Mèo con đang trốn sau cánh cửa đấy.' }
      ]
    },
    // HSK 2 (+4)
    {
      lv: 2,
      bank: [['已经', 'yǐjīng'], ['正在', 'zhèngzài'], ['虽然', 'suīrán'], ['因为', 'yīnwèi'], ['所以', 'suǒyǐ']],
      items: [
        { s: '＿下雨了，我没去跑步。', sp: '_ xià yǔ le, wǒ méi qù pǎobù.', ans: 3, full: '因为下雨了，我没去跑步。', fp: 'Yīnwèi xià yǔ le, wǒ méi qù pǎobù.', v: 'Vì trời mưa nên tôi không đi chạy bộ.' },
        { s: '他＿给妈妈打电话呢。', sp: 'Tā _ gěi māma dǎ diànhuà ne.', ans: 1, full: '他正在给妈妈打电话呢。', fp: 'Tā zhèngzài gěi māma dǎ diànhuà ne.', v: 'Anh ấy đang gọi điện cho mẹ.' },
        { s: '＿很忙，但是他每天都运动。', sp: '_ hěn máng, dànshì tā měitiān dōu yùndòng.', ans: 2, full: '虽然很忙，但是他每天都运动。', fp: 'Suīrán hěn máng, dànshì tā měitiān dōu yùndòng.', v: 'Tuy rất bận nhưng ngày nào anh ấy cũng vận động.' },
        { s: '我＿吃完早饭了。', sp: 'Wǒ _ chī wán zǎofàn le.', ans: 0, full: '我已经吃完早饭了。', fp: 'Wǒ yǐjīng chī wán zǎofàn le.', v: 'Tôi đã ăn sáng xong rồi.' },
        { s: '天气太冷，＿我要多穿衣服。', sp: 'Tiānqì tài lěng, _ wǒ yào duō chuān yīfu.', ans: 4, full: '天气太冷，所以我要多穿衣服。', fp: 'Tiānqì tài lěng, suǒyǐ wǒ yào duō chuān yīfu.', v: 'Trời lạnh quá nên tôi phải mặc thêm áo.' }
      ]
    },
    {
      lv: 2,
      bank: [['咖啡', 'kāfēi'], ['面条', 'miàntiáo'], ['牛奶', 'niúnǎi'], ['鸡蛋', 'jīdàn'], ['西瓜', 'xīguā']],
      items: [
        { s: '夏天吃一块冰＿真舒服。', sp: 'Xiàtiān chī yí kuài bīng _ zhēn shūfu.', ans: 4, full: '夏天吃一块冰西瓜真舒服。', fp: 'Xiàtiān chī yí kuài bīng xīguā zhēn shūfu.', v: 'Mùa hè ăn một miếng dưa hấu mát thật dễ chịu.' },
        { s: '我早上喜欢吃一个＿。', sp: 'Wǒ zǎoshang xǐhuan chī yí ge _.', ans: 3, full: '我早上喜欢吃一个鸡蛋。', fp: 'Wǒ zǎoshang xǐhuan chī yí ge jīdàn.', v: 'Buổi sáng tôi thích ăn một quả trứng gà.' },
        { s: '请问，这儿有热＿吗？', sp: 'Qǐngwèn, zhèr yǒu rè _ ma?', ans: 0, full: '请问，这儿有热咖啡吗？', fp: 'Qǐngwèn, zhèr yǒu rè kāfēi ma?', v: 'Xin hỏi ở đây có cà phê nóng không?' },
        { s: '妹妹每天睡觉前喝一杯＿。', sp: 'Mèimei měitiān shuìjiào qián hē yì bēi _.', ans: 2, full: '妹妹每天睡觉前喝一杯牛奶。', fp: 'Mèimei měitiān shuìjiào qián hē yì bēi niúnǎi.', v: 'Em gái mỗi tối trước khi ngủ uống một cốc sữa.' },
        { s: '中午我想吃一碗牛肉＿。', sp: 'Zhōngwǔ wǒ xiǎng chī yì wǎn niúròu _.', ans: 1, full: '中午我想吃一碗牛肉面条。', fp: 'Zhōngwǔ wǒ xiǎng chī yì wǎn niúròu miàntiáo.', v: 'Trưa nay tôi muốn ăn một bát mì thịt bò.' }
      ]
    },
    {
      lv: 2,
      bank: [['宾馆', 'bīnguǎn'], ['机场', 'jīchǎng'], ['教室', 'jiàoshì'], ['公司', 'gōngsī'], ['旁边', 'pángbiān']],
      items: [
        { s: '学生们都在＿里上课。', sp: 'Xuéshengmen dōu zài _ li shàngkè.', ans: 2, full: '学生们都在教室里上课。', fp: 'Xuéshengmen dōu zài jiàoshì li shàngkè.', v: 'Các học sinh đều đang học trong lớp.' },
        { s: '去旅游时我们住在火车站＿。', sp: 'Qù lǚyóu shí wǒmen zhù zài huǒchēzhàn _.', ans: 4, full: '去旅游时我们住在火车站旁边。', fp: 'Qù lǚyóu shí wǒmen zhù zài huǒchēzhàn pángbiān.', v: 'Khi đi du lịch chúng tôi ở ngay cạnh ga tàu hỏa.' },
        { s: '这家＿的房间又大又干净。', sp: 'Zhè jiā _ de fángjiān yòu dà yòu gānjìng.', ans: 0, full: '这家宾馆的房间又大又干净。', fp: 'Zhè jiā bīnguǎn de fángjiān yòu dà yòu gānjìng.', v: 'Phòng khách sạn này vừa rộng vừa sạch.' },
        { s: '明天上午我要去＿接朋友。', sp: 'Míngtiān shàngwǔ wǒ yào qù _ jiē péngyou.', ans: 1, full: '明天上午我要去机场接朋友。', fp: 'Míngtiān shàngwǔ wǒ yào qù jīchǎng jiē péngyou.', v: 'Sáng mai tôi phải ra sân bay đón bạn.' },
        { s: '爸爸八点就到＿工作了。', sp: 'Bàba bā diǎn jiù dào _ gōngzuò le.', ans: 3, full: '爸爸八点就到公司工作了。', fp: 'Bàba bā diǎn jiù dào gōngzuò le.'.replace('gōngzuò','gōngsī gōngzuò'), v: 'Tám giờ bố đã đến công ty làm việc rồi.' }
      ]
    },
    {
      lv: 2,
      bank: [['手表', 'shǒubiǎo'], ['报纸', 'bàozhǐ'], ['眼睛', 'yǎnjing'], ['礼物', 'lǐwù'], ['问题', 'wèntí']],
      items: [
        { s: '爷爷每天早上喜欢看＿。', sp: 'Yéye měitiān zǎoshang xǐhuan kàn _.', ans: 1, full: '爷爷每天早上喜欢看报纸。', fp: 'Yéye měitiān zǎoshang xǐhuan kàn bàozhǐ.', v: 'Ông nội sáng nào cũng thích đọc báo.' },
        { s: '请大家回答老师的＿。', sp: 'Qǐng dàjiā huídá lǎoshī de _.', ans: 4, full: '请大家回答老师的问题。', fp: 'Qǐng dàjiā huídá lǎoshī de wèntí.', v: 'Mời mọi người trả lời câu hỏi của thầy.' },
        { s: '她的＿又大又漂亮。', sp: 'Tā de _ yòu dà yòu piàoliang.', ans: 2, full: '她的眼睛又大又漂亮。', fp: 'Tā de yǎnjing yòu dà yòu piàoliang.', v: 'Đôi mắt cô ấy vừa to vừa đẹp.' },
        { s: '生日快乐！这是给你的＿。', sp: 'Shēngrì kuàilè! Zhè shì gěi nǐ de _.', ans: 3, full: '生日快乐！这是给你的礼物。', fp: 'Shēngrì kuàilè! Zhè shì gěi nǐ de lǐwù.', v: 'Chúc mừng sinh nhật! Đây là quà tặng bạn.' },
        { s: '这块新＿非常贵。', sp: 'Zhè kuài xīn _ fēicháng guì.', ans: 0, full: '这块新手表非常贵。', fp: 'Zhè kuài xīn shǒubiǎo fēicháng guì.', v: 'Chiếc đồng hồ đeo tay mới này rất đắt.' }
      ]
    }
  ];

  /* ==========================================================================
     GIAI ĐOẠN 1B: PHỦ 100% 307/307 TỪ VÀO LỘ TRÌNH 8 TUẦN
     (Tự động nhóm 181 từ chưa nằm trong 24 bài chủ đề thành 18 gói bổ trợ
      gắn vào các buổi ôn/đóng vai Tuần 2–7 để đạt phủ sóng 100% HSK 1–2!)
     ========================================================================== */
  function buildExtraWordPacks(D, course) {
    const covered = new Set(course.flatMap(b => b.words));
    const miss1 = D.words.filter(w => w.lv === 1 && !covered.has(w.h));
    const miss2 = D.words.filter(w => w.lv === 2 && !covered.has(w.h));
    // Ưu tiên từ giao tiếp, động từ, ăn uống, gia đình trước
    const prio = ['gt', 'au', 'gd', 'dt', 'tg', 'nc', 'so', 'tt', 'dv', 'ht'];
    const sortByPrio = a => a.slice().sort((x, y) => (prio.indexOf(x.t) + 99) % 99 - (prio.indexOf(y.t) + 99) % 99);
    const splitInto = (arr, n) => {
      const out = []; let k = 0;
      for (let i = 0; i < n; i++) {
        const c = Math.round((arr.length - k) / (n - i));
        out.push(arr.slice(k, k + c));
        k += c;
      }
      return out;
    };
    const p1 = splitInto(sortByPrio(miss1), 9); // 9 buổi ôn/đóng vai của Tuần 2–4 (HSK 1)
    const p2 = splitInto(sortByPrio(miss2), 9); // 9 buổi ôn/đóng vai của Tuần 5–7 (HSK 2)
    // Gắn vào các ngày 3, 6, 7 mỗi tuần của Tuần 2,3,4 (HSK1) và Tuần 5,6,7 (HSK2):
    const slots1 = [10, 13, 14, 17, 20, 21, 24, 27, 28];
    const slots2 = [31, 34, 35, 38, 41, 42, 45, 48, 49];
    const map = {};
    slots1.forEach((dayNum, idx) => { map[dayNum] = p1[idx]; });
    slots2.forEach((dayNum, idx) => { map[dayNum] = p2[idx]; });
    return map;
  }

  /* ==========================================================================
     GIAI ĐOẠN 1C: PHÒNG LUYỆN NGỮ PHÁP CHUYÊN SÂU (37 CHỦ ĐIỂM × 6 CÂU)
     Sinh động & chuẩn sư phạm từ chính mẫu câu, lỗi sai X.GX và từ vựng từng chủ điểm
     ========================================================================== */
  const GRAM_DRILL_EXTRA = {
    0: [['她＿我的汉语老师。', '是', ['有', '在'], 'Dùng 是 nối chủ ngữ với nghề nghiệp/danh tính.'], ['哪句是正确的？', '我不是医生。', ['我没是医生。', '我不医生。'], 'Phủ định của 是 luôn dùng 不 (不是), không dùng 没.']],
    3: [['今天天气＿热。', '很', ['是', '有'], 'Trước tính từ dùng phó từ mức độ 很, KHÔNG dùng 是!'], ['哪句是正确的？', '这个苹果很好吃。', ['这个苹果是很好吃。', '这个苹果有好吃。'], 'Bỏ 是 trước tính từ vị ngữ.']],
    9: [['昨天我＿去学校。', '没', ['不', '不是'], 'Việc chưa/không xảy ra trong quá khứ dùng 没 (没去).'], ['我平时＿喝咖啡。', '不', ['没', '没有'], 'Thói quen ở hiện tại dùng 不 (不喝).']],
    11: [['我昨天买＿一本书。', '了', ['着', '过'], 'Hành động đã hoàn thành trong quá khứ dùng 了 sau động từ.'], ['我昨天没＿饭。', '吃', ['吃了', '吃着'], 'Câu phủ định với 没 KHÔNG đi kèm 了!']],
    17: [['你去＿北京吗？', '过', ['着', '了'], 'Hỏi trải nghiệm "đã từng" dùng 过 sau động từ.'], ['我以前没看＿这个电影。', '过', ['了', '正在'], 'Phủ định trải nghiệm dùng 没 + V + 过.']],
    19: [['他跑＿非常快。', '得', ['的', '地'], 'Sau động từ để đánh giá mức độ dùng 得 (跑得快).'], ['哪句是正确的？', '她说汉语说得很好。', ['她说汉语很好。', '她说得汉语很好。'], 'Khi có tân ngữ phải lặp lại động từ trước 得: 说汉语说得很好.']],
    20: [['今天＿昨天冷。', '比', ['更', '很'], 'Cấu trúc so sánh hơn: A + 比 + B + Tính từ.'], ['哪句是正确的？', '我比哥哥高一点儿。', ['我比哥哥很高。', '我很高比哥哥。'], 'Trong câu 比 KHÔNG dùng 很; muốn nói chênh lệch dùng 一点儿/得多 sau tính từ.']]
  };

  function buildGrammarDrill(gi, D, X) {
    const g = D.grammar[gi];
    const gx = X.GX[gi];
    const qs = [];
    // 1. Từ lỗi sai kinh điển trong X.GX (nếu có) -> câu hỏi "Chọn câu ĐÚNG"
    if (gx && Array.isArray(gx[1])) {
      for (const [bad, good, why] of gx[1]) {
        qs.push({ kind: 'fix', prompt: 'Chọn câu viết ĐÚNG ngữ pháp tiếng Trung:', ans: good, dist: [bad], expl: why });
      }
    }
    // 2. Từ câu hỏi chuyên biệt GRAM_DRILL_EXTRA (nếu có)
    if (GRAM_DRILL_EXTRA[gi]) {
      for (const [pr, ans, dist, expl] of GRAM_DRILL_EXTRA[gi]) {
        qs.push({ kind: 'fill', prompt: pr, ans, dist, expl });
      }
    }
    // 3. Từ các câu ví dụ trong chính chủ điểm g.ex -> tạo câu điền từ khóa & câu sắp xếp/chọn nghĩa
    const keyTokens = [...g.t.matchAll(/[\p{Script=Han}]+/gu)].map(m => m[0]).filter(t => t.length <= 2);
    const commonDist = ['的', '了', '吗', '呢', '在', '是', '不', '没', '很', '比', '过', '着', '得', '会', '要', '把', '给', '让', '离', '从'];
    for (const [z, p, v] of (g.ex || [])) {
      const hit = keyTokens.find(tk => z.includes(tk));
      if (hit) {
        const blanked = z.replace(hit, '＿');
        const dist = commonDist.filter(x => x !== hit && !z.includes(x)).slice(0, 2);
        qs.push({ kind: 'fill', prompt: `Điền từ đúng vào chỗ trống:<br><b class="zh" style="font-size:23px">${blanked}</b><div class="mut" style="font-size:14px">Nghĩa: ${v}</div>`, ans: hit, dist, expl: `Câu đúng: ${z} (${p}) — ${v}` });
      }
      // Câu dịch nghĩa ngược Việt -> chọn câu Trung đúng cấu trúc
      const otherEx = D.grammar.filter((_, idx) => idx !== gi).flatMap(og => og.ex || []);
      const d2 = otherEx.filter(oe => oe[0] !== z).slice(gi * 2 % Math.max(1, otherEx.length - 2), (gi * 2 % Math.max(1, otherEx.length - 2)) + 2).map(oe => oe[0]);
      if (d2.length === 2) {
        qs.push({ kind: 'pick', prompt: `Chọn câu tiếng Trung diễn đạt đúng ý:<br><b>“${v}”</b>`, ans: z, dist: d2, expl: `${z} (${p}) — cấu trúc: ${g.s}` });
      }
    }
    // Nếu vẫn dưới 5 câu, sinh thêm câu chọn nghĩa tiếng Việt từ ví dụ của chủ điểm
    const allEx = D.grammar.flatMap(og => og.ex || []);
    for (const [z, p, v] of (g.ex || [])) {
      if (qs.length >= 6) break;
      const d3 = allEx.filter(oe => oe[2] !== v).slice((gi * 3 + qs.length) % Math.max(1, allEx.length - 2), ((gi * 3 + qs.length) % Math.max(1, allEx.length - 2)) + 2).map(oe => oe[2]);
      if (d3.length === 2) qs.push({ kind: 'mean', prompt: `Câu sau nghĩa là gì?<br><b class="zh" style="font-size:23px">${z}</b><div class="mut" style="font-size:14px">${p}</div>`, ans: v, dist: d3, expl: `${z} (${p}) = ${v}` });
    }
    return qs.slice(0, 6);
  }

  /* ==========================================================================
     GIAI ĐOẠN 2A: 20 CHÙM CHỮ HÌNH THANH (形声字 — NHỚ 1 GỐC THUỘC CẢ CHÙM)
     ========================================================================== */
  const PHONETIC_FAMILIES = [
    { root: '马', rpy: 'mǎ', rmean: 'ngựa', chars: [['妈', 'mā', 'mẹ', '女 (nữ) + 马 (gợi âm ma)'], ['吗', 'ma', 'không? (hỏi)', '口 (miệng) + 马 (gợi âm ma)'], ['马', 'mǎ', 'ngựa', 'chữ gốc']] },
    { root: '青', rpy: 'qīng', rmean: 'xanh trong', chars: [['请', 'qǐng', 'mời, xin', '讠(lời nói) + 青 (gợi âm qing)'], ['晴', 'qíng', 'trời nắng', '日 (mặt trời) + 青'], ['清', 'qīng', 'trong sạch', '氵(nước) + 青']] },
    { root: '巴', rpy: 'bā', rmean: 'bám, mong', chars: [['爸', 'bà', 'bố', '父 (cha) + 巴 (gợi âm ba)'], ['吧', 'ba', 'nhé, đi (trợ từ)', '口 (miệng) + 巴']] },
    { root: '也', rpy: 'yě', rmean: 'cũng', chars: [['他', 'tā', 'anh ấy', '亻(người) + 也'], ['她', 'tā', 'cô ấy', '女 (nữ) + 也'], ['地', 'dì', 'đất', '土 (đất) + 也']] },
    { root: '门', rpy: 'mén', rmean: 'cửa', chars: [['问', 'wèn', 'hỏi', '门 (cửa) + 口 (miệng hỏi trước cửa)'], ['们', 'men', 'các (số nhiều)', '亻(người) + 门 (gợi âm men)']] },
    { root: '可', rpy: 'kě', rmean: 'có thể', chars: [['哥', 'gē', 'anh trai', 'hai chữ 可 chồng lên nhau'], ['河', 'hé', 'con sông', '氵(nước) + 可 (gợi âm ke/he)']] },
    { root: '主', rpy: 'zhǔ', rmean: 'chủ', chars: [['住', 'zhù', 'sống ở', '亻(người) + 主 (gợi âm zhu)'], ['注', 'zhù', 'chú ý', '氵(nước) + 主']] },
    { root: '方', rpy: 'fāng', rmean: 'phương hướng', chars: [['房', 'fáng', 'phòng, nhà', '户 (cửa nhà) + 方 (gợi âm fang)'], ['放', 'fàng', 'đặt, để', '方 + 攵 (tay)'], ['旁', 'páng', 'bên cạnh', '立 + 方']] },
    { root: '包', rpy: 'bāo', rmean: 'bọc, túi', chars: [['跑', 'pǎo', 'chạy', '⻊(chân) + 包 (gợi âm bao/pao)'], ['饱', 'bǎo', 'no bụng', '饣(ăn) + 包']] },
    { root: '元', rpy: 'yuán', rmean: 'đồng tiền, đầu tiên', chars: [['远', 'yuǎn', 'xa', '辶(con đường) + 元 (gợi âm yuan)'], ['玩', 'wán', 'chơi', '王 (ngọc) + 元']] },
    { root: '工', rpy: 'gōng', rmean: 'công việc', chars: [['红', 'hóng', 'màu đỏ', '纟(sợi tơ) + 工 (gợi âm ong)'], ['空', 'kōng', 'trống, bầu trời', '穴 (hang) + 工']] },
    { root: '交', rpy: 'jiāo', rmean: 'giao nhau', chars: [['校', 'xiào', 'trường học', '木 (cây gỗ) + 交 (gợi âm xiao/jiao)'], ['较', 'jiào', 'khá, so sánh', '车 (xe) + 交']] },
    { root: '令', rpy: 'lìng', rmean: 'lệnh', chars: [['冷', 'lěng', 'lạnh', '冫(băng) + 令 (gợi âm leng)'], ['零', 'líng', 'số không', '雨 (mưa) + 令 (gợi âm ling)']] },
    { root: '反', rpy: 'fǎn', rmean: 'ngược lại', chars: [['饭', 'fàn', 'cơm', '饣(ăn) + 反 (gợi âm fan)'], ['板', 'bǎn', 'tấm ván, bảng', '木 (gỗ) + 反']] },
    { root: '中', rpy: 'zhōng', rmean: 'ở giữa', chars: [['钟', 'zhōng', 'đồng hồ, phút', '钅(kim loại) + 中 (gợi âm zhong)'], ['种', 'zhǒng', 'loại, trồng', '禾 (lúa) + 中']] },
    { root: '分', rpy: 'fēn', rmean: 'chia, phút', chars: [['份', 'fèn', 'phần, suất', '亻(người) + 分'], ['粉', 'fěn', 'bột, màu hồng', '米 (gạo) + 分']] },
    { root: '白', rpy: 'bái', rmean: 'màu trắng', chars: [['百', 'bǎi', 'một trăm', '一 + 白 (gợi âm bai)'], ['的', 'de', 'của', '白 + 勺']] },
    { root: '每', rpy: 'měi', rmean: 'mỗi', chars: [['海', 'hǎi', 'biển', '氵(nước) + 每'], ['梅', 'méi', 'hoa mai', '木 (cây) + 每']] },
    { root: '票', rpy: 'piào', rmean: 'vé', chars: [['漂', 'piào', 'đẹp (漂亮)', '氵(nước) + 票 (gợi âm piao)'], ['票', 'piào', 'vé tàu/xe', 'chữ gốc']] },
    { root: '羊', rpy: 'yáng', rmean: 'con cừu', chars: [['样', 'yàng', 'dáng vẻ (怎么样)', '木 + 羊 (gợi âm yang)'], ['洋', 'yáng', 'đại dương', '氵(nước) + 羊']] }
  ];

  /* ==========================================================================
     GIAI ĐOẠN 2B: 36 BÀI DỊCH & VIẾT CÂU VIỆT → TRUNG (BẮT LỖI NGƯỜI VIỆT!)
     ========================================================================== */
  const TRANSLATION_TASKS = [
    // HSK 1 (18 câu)
    { lv: 1, vi: 'Tôi là học sinh, không phải giáo viên.', zh: '我是学生，不是老师。', py: 'Wǒ shì xuésheng, bú shì lǎoshī.', bank: ['我','是','学生','不是','老师'], traps: [{ re: /没是/, msg: 'Phủ định của 是 luôn dùng 不 (不是), không dùng 没是.' }] },
    { lv: 1, vi: 'Tôi rất thích uống trà Trung Quốc.', zh: '我很喜欢喝中国茶。', py: 'Wǒ hěn xǐhuan hē Zhōngguó chá.', bank: ['我','很','喜欢','喝','中国','茶'], traps: [{ re: /茶中国/, msg: 'Định ngữ đứng TRƯỚC danh từ: phải là 中国茶 (trà Trung Quốc), không viết 茶中国!' }] },
    { lv: 1, vi: 'Hôm nay thời tiết rất nóng.', zh: '今天天气很热。', py: 'Jīntiān tiānqì hěn rè.', bank: ['今天','天气','很','热'], traps: [{ re: /是很热/, msg: 'Lỗi kinh điển của người Việt: bỏ 是 trước tính từ! Viết 很热 chứ không viết 是很热.' }] },
    { lv: 1, vi: 'Tám giờ sáng tôi đến trường.', zh: '我上午八点去学校。', py: 'Wǒ shàngwǔ bā diǎn qù xuéxiào.', bank: ['我','上午','八点','去','学校'], traps: [{ re: /去学校.*八点/, msg: 'Trật tự STPVO: Thời gian (上午八点) phải đặt TRƯỚC hành động (去学校)!' }] },
    { lv: 1, vi: 'Mẹ đang ở nhà nấu cơm.', zh: '妈妈在家做饭。', py: 'Māma zài jiā zuò fàn.', bank: ['妈妈','在','家','做饭'], traps: [{ re: /做饭在家/, msg: 'Trật tự STPVO: Nơi chốn (在家) phải đặt TRƯỚC hành động (做饭)!' }] },
    { lv: 1, vi: 'Tôi có hai quyển sách tiếng Hán.', zh: '我有两本汉语书。', py: 'Wǒ yǒu liǎng běn Hànyǔ shū.', bank: ['我','有','两','本','汉语','书'], traps: [{ re: /二本/, msg: 'Trước lượng từ 本 phải dùng 两 (两本书), không dùng 二!' }, { re: /两汉语书|两书/, msg: 'Thiếu lượng từ 本 giữa số 两 và danh từ 书!' }] },
    { lv: 1, vi: 'Xin hỏi cái cốc này bao nhiêu tiền?', zh: '请问这个杯子多少钱？', py: 'Qǐngwèn zhège bēizi duōshao qián?', bank: ['请问','这个','杯子','多少钱'], traps: [{ re: /几钱/, msg: 'Hỏi giá tiền dùng 多少钱, không dùng 几钱.' }] },
    { lv: 1, vi: 'Hôm qua tôi không đi cửa hàng.', zh: '昨天我没去商店。', py: 'Zuótiān wǒ méi qù shāngdiàn.', bank: ['昨天','我','没','去','商店'], traps: [{ re: /不去/, msg: 'Hành động không xảy ra trong quá khứ (昨天) dùng 没 (没去), không dùng 不!' }] },
    { lv: 1, vi: 'Con mèo ở trên ghế.', zh: '猫在椅子上。', py: 'Māo zài yǐzi shang.', bank: ['猫','在','椅子','上'], traps: [{ re: /上椅子/, msg: 'Phương vị từ 上 đặt SAU danh từ: 椅子上 (trên ghế).' }] },
    { lv: 1, vi: 'Tôi đi taxi ra ga tàu hỏa.', zh: '我坐出租车去火车站。', py: 'Wǒ zuò chūzūchē qù huǒchēzhàn.', bank: ['我','坐','出租车','去','火车站'], traps: [{ re: /去火车站坐/, msg: 'Phương tiện (坐出租车) đặt TRƯỚC động từ đi (去火车站).' }] },
    { lv: 1, vi: 'Anh ấy biết nói một chút tiếng Hán.', zh: '他会说一点儿汉语。', py: 'Tā huì shuō yìdiǎnr Hànyǔ.', bank: ['他','会','说','一点儿','汉语'], traps: [{ re: /汉语一点儿/, msg: '一点儿 đặt TRƯỚC danh từ: 一点儿汉语.' }] },
    { lv: 1, vi: 'Quyển sách kia là của bạn tôi.', zh: '那本书是我朋友的。', py: 'Nà běn shū shì wǒ péngyou de.', bank: ['那','本','书','是','我','朋友','的'], traps: [{ re: /书的/, msg: 'Sở hữu dùng của ở sau chủ sở hữu: 我朋友的.' }] },
    { lv: 1, vi: 'Xin lỗi, tôi không quen ông ấy.', zh: '对不起，我不认识他。', py: 'Duìbuqǐ, wǒ bú rènshi tā.', bank: ['对不起','我','不','认识','他'], traps: [{ re: /不知道他/, msg: 'Quen biết người dùng 认识 (không dùng 知道).' }] },
    { lv: 1, vi: 'Ngày mai chúng mình cùng đi xem phim nhé.', zh: '明天我们一起去看电影吧。', py: 'Míngtiān wǒmen yìqǐ qù kàn diànyǐng ba.', bank: ['明天','我们','一起','去','看','电影','吧'], traps: [{ re: /看电影一起/, msg: '一起 (cùng nhau) đặt TRƯỚC động từ (一起去看电影).' }] },
    { lv: 1, vi: 'Bạn có mấy người anh trai?', zh: '你有几个哥哥？', py: 'Nǐ yǒu jǐ ge gēge?', bank: ['你','有','几','个','哥哥'], traps: [{ re: /几哥哥/, msg: 'Sau 几 bắt buộc có lượng từ 个: 几个哥哥.' }] },
    { lv: 1, vi: 'Phía trước bệnh viện có một nhà hàng.', zh: '医院前面有一个饭店。', py: 'Yīyuàn qiánmiàn yǒu yí ge fàndiàn.', bank: ['医院','前面','有','一个','饭店'], traps: [{ re: /前面医院/, msg: 'Đặt địa điểm trước phương vị từ: 医院前面 (phía trước bệnh viện).' }] },
    { lv: 1, vi: 'Tôi đã ăn cơm rồi.', zh: '我吃饭了。', py: 'Wǒ chī fàn le.', bank: ['我','吃','饭','了'], traps: [] },
    { lv: 1, vi: 'Cảm ơn sự giúp đỡ của bạn!', zh: '谢谢你的帮助！', py: 'Xièxie nǐ de bāngzhù!', bank: ['谢谢','你','的','帮助'], traps: [{ re: /帮助的你/, msg: 'Định ngữ sở hữu đặt trước: 你的帮助.' }] },
    // HSK 2 (18 câu)
    { lv: 2, vi: 'Tôi cao hơn anh trai một chút.', zh: '我比哥哥高一点儿。', py: 'Wǒ bǐ gēge gāo yìdiǎnr.', bank: ['我','比','哥哥','高','一点儿'], traps: [{ re: /很高/, msg: 'Trong câu so sánh 比 KHÔNG dùng 很!' }, { re: /高比/, msg: 'Cấu trúc đúng là A + 比 + B + Tính từ.' }] },
    { lv: 2, vi: 'Bạn đã từng đi Bắc Kinh chưa?', zh: '你去过北京吗？', py: 'Nǐ qùguo Běijīng ma?', bank: ['你','去','过','北京','吗'], traps: [{ re: /去了北京/, msg: 'Hỏi trải nghiệm "đã từng" dùng 过 (去过), không dùng 了.' }] },
    { lv: 2, vi: 'Anh ấy đang gọi điện cho mẹ.', zh: '他正在给妈妈打电话。', py: 'Tā zhèngzài gěi māma dǎ diànhuà.', bank: ['他','正在','给','妈妈','打电话'], traps: [{ re: /打电话给妈妈|打电话妈妈/, msg: 'Đưa cụm 给妈妈 lên TRƯỚC động từ 打电话!' }] },
    { lv: 2, vi: 'Vì trời mưa nên tôi ở nhà nghỉ ngơi.', zh: '因为下雨了，所以我在家休息。', py: 'Yīnwèi xià yǔ le, suǒyǐ wǒ zài jiā xiūxi.', bank: ['因为','下雨了','所以','我','在家','休息'], traps: [{ re: /休息在家/, msg: 'Nơi chốn 在家 đặt trước động từ 休息.' }] },
    { lv: 2, vi: 'Tuy hôm nay rất bận nhưng tôi vẫn học tiếng Hán.', zh: '虽然今天很忙，但是我还是学习汉语。', py: 'Suīrán jīntiān hěn máng, dànshì wǒ háishi xuéxí Hànyǔ.', bank: ['虽然','今天','很忙','但是','我','还是','学习','汉语'], traps: [] },
    { lv: 2, vi: 'Chị gái nói tiếng Hán rất tốt.', zh: '姐姐说汉语说得很好。', py: 'Jiějie shuō Hànyǔ shuō de hěn hǎo.', bank: ['姐姐','说','汉语','说得','很好'], traps: [{ re: /说的/, msg: 'Bổ ngữ trạng thái sau động từ phải dùng 得 (说得), không dùng 的!' }] },
    { lv: 2, vi: 'Nhà tôi cách trường không xa.', zh: '我家离学校不远。', py: 'Wǒ jiā lí xuéxiào bù yuǎn.', bank: ['我家','离','学校','不远'], traps: [{ re: /从学校不远/, msg: 'Nói khoảng cách xa/gần dùng 离 (A 离 B 很近/不远), không dùng 从.' }] },
    { lv: 2, vi: 'Bác sĩ bảo tôi uống nhiều nước nóng.', zh: '医生让我多喝热水。', py: 'Yīshēng ràng wǒ duō hē rè shuǐ.', bank: ['医生','让','我','多','喝','热水'], traps: [{ re: /喝多/, msg: '多 (nhiều) bổ nghĩa cho hành động đặt TRƯỚC động từ: 多喝热水!' }] },
    { lv: 2, vi: 'Đừng xem ti vi nữa, sắp vào học rồi.', zh: '别看电视了，要上课了。', py: 'Bié kàn diànshì le, yào shàngkè le.', bank: ['别','看','电视','了','要','上课','了'], traps: [{ re: /不看电视/, msg: 'Khuyên ngăn "đừng làm gì" dùng 别 (别…了).' }] },
    { lv: 2, vi: 'Tôi đã đi Trung Quốc hai lần rồi.', zh: '我去过两次中国。', py: 'Wǒ qùguo liǎng cì Zhōngguó.', bank: ['我','去过','两次','中国'], traps: [{ re: /两次去过/, msg: 'Số lần (两次) đặt SAU động từ 去过!' }, { re: /二次/, msg: 'Hai lần dùng 两次, không dùng 二次.' }] },
    { lv: 2, vi: 'Từ nhà đến công ty mất nửa tiếng.', zh: '从家到公司要半个小时。', py: 'Cóng jiā dào gōngsī yào bàn ge xiǎoshí.', bank: ['从','家','到','公司','要','半个','小时'], traps: [] },
    { lv: 2, vi: 'Cửa đang mở, mời vào đi.', zh: '门开着，请进吧。', py: 'Mén kāi zhe, qǐng jìn ba.', bank: ['门','开','着','请进','吧'], traps: [{ re: /开了/, msg: 'Trạng thái duy trì "đang mở" dùng 着 (开着).' }] },
    { lv: 2, vi: 'Xin hãy đợi tôi một chút.', zh: '请等我一下。', py: 'Qǐng děng wǒ yíxià.', bank: ['请','等','我','一下'], traps: [] },
    { lv: 2, vi: 'Hôm qua tôi chưa nghe hiểu câu đó.', zh: '昨天我没听懂那句话。', py: 'Zuótiān wǒ méi tīngdǒng nà jù huà.', bank: ['昨天','我','没','听懂','那句话'], traps: [{ re: /不听懂/, msg: 'Phủ định bổ ngữ kết quả chưa đạt được dùng 没 (没听懂)!' }] },
    { lv: 2, vi: 'Mỗi sáng tôi đều uống một cốc sữa.', zh: '我每天早上都喝一杯牛奶。', py: 'Wǒ měitiān zǎoshang dōu hē yì bēi niúnǎi.', bank: ['我','每天','早上','都','喝','一杯','牛奶'], traps: [{ re: /每天早上喝/, msg: 'Với 每天 (mỗi ngày), tiếng Trung thường có 都 trước động từ: 每天…都…' }] },
    { lv: 2, vi: 'Tôi đến Bắc Kinh bằng máy bay.', zh: '我是坐飞机来北京的。', py: 'Wǒ shì zuò fēijī lái Běijīng de.', bank: ['我','是','坐飞机','来','北京','的'], traps: [] },
    { lv: 2, vi: 'Bạn muốn uống trà hay uống cà phê?', zh: '你想喝茶还是喝咖啡？', py: 'Nǐ xiǎng hē chá háishi hē kāfēi?', bank: ['你','想','喝茶','还是','喝咖啡'], traps: [{ re: /或者/, msg: 'Trong CÂU HỎI lựa chọn dùng 还是 (không dùng 或者)!' }] },
    { lv: 2, vi: 'Ăn cơm xong rồi chúng ta đi dạo nhé.', zh: '吃完饭以后我们去走走吧。', py: 'Chī wán fàn yǐhòu wǒmen qù zǒuzou ba.', bank: ['吃完饭','以后','我们','去','走走','吧'], traps: [] }
  ];

  /* ==========================================================================
     GIAI ĐOẠN 2C: BIẾN ĐIỆU & NỐI ÂM TRONG CÂU DÀI (CONNECTED SPEECH)
     ========================================================================== */
  const SANDHI_SENTENCES = [
    { z: '我也很好。', py: 'Wǒ yě hěn hǎo.', speakPy: 'Wó yě hén hǎo.', v: 'Tôi cũng rất khỏe.', note: 'Tách cụm 我也 / 很好 → 我 đọc thành 2 (wó), 很 đọc thành 2 (hén).' },
    { z: '我想买一本书。', py: 'Wǒ xiǎng mǎi yì běn shū.', speakPy: 'Wó xiǎng mǎi yì běn shū.', v: 'Tôi muốn mua một quyển sách.', note: '我想 biến điệu wó xiǎng; 一 trước thanh 3 (běn) đổi thành thanh 4 (yì).' },
    { z: '我不是老师，我是学生。', py: 'Wǒ bú shì lǎoshī, wǒ shì xuésheng.', speakPy: 'Wǒ bú shì lǎoshī, wǒ shì xuésheng.', v: 'Tôi không phải giáo viên, tôi là học sinh.', note: '不 trước thanh 4 (shì) đổi sang thanh 2 (bú); 老师 giữ nửa thanh 3 ở lǎo.' },
    { z: '请问，一个苹果多少钱？', py: 'Qǐngwèn, yí ge píngguǒ duōshao qián?', speakPy: 'Qǐngwèn, yí ge píngguǒ duōshao qián?', v: 'Xin hỏi một quả táo bao nhiêu tiền?', note: '一 trước lượng từ 个 (gốc thanh 4) đọc thành thanh 2 (yí ge).' },
    { z: '明天我们一起去买水果。', py: 'Míngtiān wǒmen yìqǐ qù mǎi shuǐguǒ.', speakPy: 'Míngtiān wǒmen yìqǐ qù mái shuǐguǒ.', v: 'Ngày mai chúng mình cùng đi mua hoa quả.', note: '一起 đọc yìqǐ; 买水果 có 3 thanh 3 liền nhau → mái shuí guǒ (nhẹ nhàng).' },
    { z: '他不想去，他很累。', py: 'Tā bù xiǎng qù, tā hěn lèi.', speakPy: 'Tā bù xiǎng qù, tā hěn lèi.', v: 'Anh ấy không muốn đi, anh ấy rất mệt.', note: '不 trước thanh 3 giữ nguyên thanh 4 (bù); 很 trước thanh 4 chỉ hạ nửa thanh 3.' },
    { z: '请给我一杯热茶。', py: 'Qǐng gěi wǒ yì bēi rè chá.', speakPy: 'Qíng géi wǒ yì bēi rè chá.', v: 'Cho tôi một cốc trà nóng.', note: '请给我 3 thanh 3 liền → Qíng géi wǒ; 一杯 đổi thành yì bēi.' },
    { z: '你姐姐很漂亮！', py: 'Nǐ jiějie hěn piàoliang!', speakPy: 'Ní jiějie hěn piàoliang!', v: 'Chị gái bạn rất đẹp!', note: '你 trước 姐 (thanh 3) đọc đi lên ní; 姐 thứ 2 đọc thanh nhẹ jie.' }
  ];

  /* ==========================================================================
     GIAI ĐOẠN 2D: 10 TÌNH HUỐNG AI TRÒ CHUYỆN TỰ DO (FREE-TALK ROLEPLAY)
     ========================================================================== */
  const FREE_TALK_SCENES = [
    { id: 'cafe', title: '1. Gọi trà sữa & cà phê', lv: 1, aiRole: 'Nhân viên quán', openerZh: '你好！欢迎光临！请问你想喝什么？', openerPy: 'Nǐ hǎo! Huānyíng guānglín! Qǐngwèn nǐ xiǎng hē shénme?', openerVi: 'Chào bạn! Chào mừng đến quán! Xin hỏi bạn muốn uống gì?', hints: ['我要一杯热茶。', '请问，咖啡多少钱？'], goal: 'Gọi 1 đồ uống, hỏi giá và cảm ơn.' },
    { id: 'meet', title: '2. Làm quen bạn học mới', lv: 1, aiRole: 'Bạn học Tiểu Minh', openerZh: '你好！我叫小明，我是中国人。你叫什么名字？', openerPy: 'Nǐ hǎo! Wǒ jiào Xiǎomíng, wǒ shì Zhōngguórén. Nǐ jiào shénme míngzi?', openerVi: 'Chào bạn! Mình tên Tiểu Minh, mình là người Trung Quốc. Bạn tên gì?', hints: ['你好！我叫…，我是越南人。', '认识你很高兴！'], goal: 'Giới thiệu tên, quốc tịch và hỏi thăm việc học.' },
    { id: 'shop', title: '3. Mua quần áo & mặc cả', lv: 1, aiRole: 'Chủ cửa hàng', openerZh: '你好！想买什么衣服？这件黑色的很漂亮。', openerPy: 'Nǐ hǎo! Xiǎng mǎi shénme yīfu? Zhè jiàn hēisè de hěn piàoliang.', openerVi: 'Chào bạn! Bạn muốn mua áo gì? Chiếc màu đen này đẹp lắm.', hints: ['这件衣服多少钱？', '太贵了，便宜一点儿吧！'], goal: 'Hỏi giá, chê hơi đắt và mặc cả.' },
    { id: 'food', title: '4. Gọi món ở nhà hàng', lv: 1, aiRole: 'Phục vụ nhà hàng', openerZh: '欢迎！请问几位？今天想吃什么菜？', openerPy: 'Huānyíng! Qǐngwèn jǐ wèi? Jīntiān xiǎng chī shénme cài?', openerVi: 'Chào mừng! Xin hỏi mấy người ạ? Hôm nay bạn muốn ăn món gì?', hints: ['两位。我要一碗面条和一盘鱼。', '请给我两杯热茶。'], goal: 'Nói số người, gọi 2 món ăn và 1 đồ uống.' },
    { id: 'way', title: '5. Hỏi đường ra ga tàu', lv: 2, aiRole: 'Người đi đường', openerZh: '你好！请问有什么我可以帮你的吗？', openerPy: 'Nǐ hǎo! Qǐngwèn yǒu shénme wǒ kěyǐ bāng nǐ de ma?', openerVi: 'Chào bạn! Xin hỏi tôi có thể giúp gì cho bạn không?', hints: ['请问，火车站离这儿远吗？', '怎么去火车站？'], goal: 'Hỏi đường, khoảng cách và phương tiện đi.' },
    { id: 'hotel', title: '6. Nhận phòng khách sạn', lv: 2, aiRole: 'Lễ tân khách sạn', openerZh: '您好！欢迎来到北京宾馆，请问您住几天？', openerPy: 'Nín hǎo! Huānyíng láidào Běijīng bīnguǎn, qǐngwèn nín zhù jǐ tiān?', openerVi: 'Xin chào! Chào mừng đến khách sạn Bắc Kinh, bạn ở mấy ngày ạ?', hints: ['我住三天，要一个安静的房间。', '请问，早饭几点开始？'], goal: 'Nói số ngày ở, yêu cầu phòng và hỏi giờ ăn sáng.' },
    { id: 'doc', title: '7. Đi khám bác sĩ', lv: 2, aiRole: 'Bác sĩ Vương', openerZh: '你好！请问你哪儿不舒服？', openerPy: 'Nǐ hǎo! Qǐngwèn nǐ nǎr bù shūfu?', openerVi: 'Chào bạn! Bạn thấy không khỏe ở đâu?', hints: ['我生病了，有点儿发烧。', '我需要吃药吗？'], goal: 'Nói triệu chứng và hỏi bác sĩ có cần uống thuốc không.' },
    { id: 'plan', title: '8. Rủ bạn đi chơi cuối tuần', lv: 2, aiRole: 'Bạn thân Tiểu Mỹ', openerZh: '周末你有什么打算？我们一起出去玩吧！', openerPy: 'Zhōumò nǐ yǒu shénme dǎsuàn? Wǒmen yìqǐ chūqù wán ba!', openerVi: 'Cuối tuần bạn định làm gì? Chúng mình cùng đi chơi nhé!', hints: ['好啊！我们去看电影还是去公园？', '星期六上午九点见面吧。'], goal: 'Thống nhất hoạt động và hẹn giờ gặp.' },
    { id: 'fam', title: '9. Kể về gia đình & sở thích', lv: 1, aiRole: 'Thầy giáo Lý', openerZh: '你家有几口人？你周末喜欢做什么运动？', openerPy: 'Nǐ jiā yǒu jǐ kǒu rén? Nǐ zhōumò xǐhuan zuò shénme yùndòng?', openerVi: 'Nhà bạn có mấy người? Cuối tuần bạn thích chơi môn thể thao nào?', hints: ['我家有四口人。', '我喜欢跑步和打篮球。'], goal: 'Kể số thành viên gia đình và 1 sở thích.' },
    { id: 'trip', title: '10. Kể về chuyến du lịch', lv: 2, aiRole: 'Đồng nghiệp', openerZh: '听说你去过中国旅游，你觉得那儿怎么样？', openerPy: 'Tīngshuō nǐ qùguo Zhōngguó lǚyóu, nǐ juéde nàr zěnmeyàng?', openerVi: 'Nghe nói bạn từng đi du lịch Trung Quốc, bạn thấy nơi đó thế nào?', hints: ['我去过北京，那儿很漂亮！', '中国菜非常好喝，也很好吃。'], goal: 'Kể trải nghiệm (dùng 过) và nhận xét đồ ăn/thời tiết.' }
  ];

  async function callFreeTalkAI({ apiKey, model = 'gemini-2.5-flash', scene, history, userMsg }) {
    if (!apiKey) throw new Error('Cần dán Gemini API Key miễn phí trong ⚙ Cài đặt (mục 6) để trò chuyện tự do với AI.');
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey.trim())}`;
    const histText = history.map(h => `${h.who === 'ai' ? scene.aiRole : 'Học viên'}: ${h.zh}`).join('\n');
    const prompt = `Bạn đang nhập vai "${scene.aiRole}" trong tình huống luyện nói tiếng Trung HSK ${scene.lv}: "${scene.title}".
Mục tiêu của học viên: ${scene.goal}.
Lịch sử hội thoại:
${histText}
Học viên vừa nói/nhắn: "${userMsg}"

Hãy phản hồi như một người Trung Quốc thân thiện, CHỈ dùng từ vựng & cấu trúc ngắn gọn trong tầm HSK 1-2 (1-2 câu ngắn) để học viên dễ hiểu.
Trả về DUY NHẤT JSON đúng cấu trúc:
{
  "replyZh": "<câu trả lời bằng chữ Hán ngắn gọn HSK 1-2>",
  "replyPy": "<Pinyin có dấu chuẩn của replyZh>",
  "replyVi": "<nghĩa tiếng Việt tự nhiên của replyZh>",
  "feedback": "<nhận xét 1 câu ngắn về câu học viên vừa nói: đã đúng chưa, có lỗi ngữ pháp/từ vựng gì không>",
  "betterZh": "<cách nói tự nhiên hơn bằng chữ Hán nếu học viên có lỗi, hoặc để chuỗi rỗng nếu đã rất tốt>",
  "betterPy": "<Pinyin của betterZh nếu có>",
  "suggestions": ["<gợi ý câu đáp ngắn 1 bằng chữ Hán>", "<gợi ý câu đáp ngắn 2 bằng chữ Hán>"]
}`;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.4, responseMimeType: 'application/json' }
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      if (res.status === 429) throw new Error('Đã chạm giới hạn lượt miễn phí (429). Chờ 1 phút rồi nhắn tiếp nhé.');
      throw new Error(data?.error?.message || `Lỗi API (${res.status})`);
    }
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    return JSON.parse(raw.replace(/^```json\s*|\s*```$/g, '').trim());
  }

  /* ==========================================================================
     GIAI ĐOẠN 3A: +12 HỘI THOẠI THỰC CHIẾN DÀI (8 LƯỢT/BÀI · CÓ TÌNH HUỐNG PHÁT SINH)
     ========================================================================== */
  const EXTRA_LONG_DIALOGUES = [
    { lv: 1, t: 'Thực chiến 1 · Quán hết món & gọi thay thế', l: [
      ['A', '你好，请问两位吗？这边请坐。', 'Nǐ hǎo, qǐngwèn liǎng wèi ma? Zhèbiān qǐng zuò.', 'Chào bạn, hai người phải không? Mời ngồi bên này.'],
      ['B', '谢谢。请给我看一下菜单。', 'Xièxie. Qǐng gěi wǒ kàn yíxià càidān.', 'Cảm ơn. Cho tôi xem thực đơn một chút.'],
      ['A', '好的，您今天想吃点儿什么？', 'Hǎo de, nín jīntiān xiǎng chī diǎnr shénme?', 'Vâng, hôm nay anh/chị muốn ăn gì ạ?'],
      ['B', '我要一盘鱼和两碗米饭。', 'Wǒ yào yì pán yú hé liǎng wǎn mǐfàn.', 'Tôi lấy một đĩa cá và hai bát cơm.'],
      ['A', '对不起，今天的鱼已经卖完了。', 'Duìbuqǐ, jīntiān de yú yǐjīng mài wán le.', 'Xin lỗi, cá hôm nay đã bán hết mất rồi ạ.'],
      ['B', '没关系，那我要一碗牛肉面条吧。', 'Méi guānxi, nà wǒ yào yì wǎn niúròu miàntiáo ba.', 'Không sao, vậy tôi lấy một bát mì bò nhé.'],
      ['A', '请问要喝茶还是喝水？', 'Qǐngwèn yào hē chá háishi hē shuǐ?', 'Xin hỏi uống trà hay uống nước ạ?'],
      ['B', '两杯热茶，谢谢！', 'Liǎng bēi rè chá, xièxie!', 'Hai cốc trà nóng, cảm ơn!']
    ]},
    { lv: 1, t: 'Thực chiến 2 · Mua trà sữa chọn đá & đường', l: [
      ['A', '欢迎光临！请问想喝点儿什么？', 'Huānyíng guānglín! Qǐngwèn xiǎng hē diǎnr shénme?', 'Chào mừng! Xin hỏi bạn muốn uống gì?'],
      ['B', '你好，我要一杯奶茶。', 'Nǐ hǎo, wǒ yào yì bēi nǎichá.', 'Chào bạn, tôi lấy một cốc trà sữa.'],
      ['A', '请问要大杯还是中杯？', 'Qǐngwèn yào dà bēi háishi zhōng bēi?', 'Xin hỏi lấy cốc lớn hay cốc vừa?'],
      ['B', '大杯。不要太甜，少放一点儿糖。', 'Dà bēi. Bú yào tài tián, shǎo fàng yìdiǎnr táng.', 'Cốc lớn. Đừng ngọt quá, cho ít đường một chút.'],
      ['A', '要冰的还是热的？', 'Yào bīng de háishi rè de?', 'Lấy lạnh hay nóng ạ?'],
      ['B', '少冰的吧。请问多少钱？', 'Shǎo bīng de ba. Qǐngwèn duōshao qián?', 'Ít đá nhé. Xin hỏi bao nhiêu tiền?'],
      ['A', '一共十八块钱，可以在这儿扫码。', 'Yígòng shíbā kuài qián, kěyǐ zài zhèr sǎomǎ.', 'Tổng cộng 18 tệ, có thể quét mã ở đây ạ.'],
      ['B', '好的，付完了，谢谢你！', 'Hǎo de, fù wán le, xièxie nǐ!', 'Được rồi, thanh toán xong rồi, cảm ơn bạn!']
    ]},
    { lv: 1, t: 'Thực chiến 3 · Mua áo hỏi thử & mặc cả', l: [
      ['A', '小姐，想买什么衣服？随便看看！', 'Xiǎojiě, xiǎng mǎi shénme yīfu? Suíbiàn kànkan!', 'Chị ơi, muốn mua áo gì ạ? Cứ xem tự nhiên!'],
      ['B', '我想看那件白色的衣服。', 'Wǒ xiǎng kàn nà jiàn báisè de yīfu.', 'Tôi muốn xem chiếc áo màu trắng kia.'],
      ['A', '这件非常好看，您可以试一下。', 'Zhè jiàn fēicháng hǎokàn, nín kěyǐ shì yíxià.', 'Chiếc này rất đẹp, chị có thể thử một chút.'],
      ['B', '有点儿小，有大一点儿的吗？', 'Yǒudiǎnr xiǎo, yǒu dà yìdiǎnr de ma?', 'Hơi nhỏ, có cái lớn hơn một chút không?'],
      ['A', '有，这件大号的很合适！', 'Yǒu, zhè jiàn dà hào de hěn héshì!', 'Có ạ, chiếc cỡ lớn này rất vừa!'],
      ['B', '多少钱一件？', 'Duōshao qián yí jiàn?', 'Bao nhiêu tiền một chiếc?'],
      ['A', '一百二十块。', 'Yìbǎi èrshí kuài.', '120 tệ ạ.'],
      ['B', '太贵了，一百块卖不卖？卖的话我现在就买。', 'Tài guì le, yìbǎi kuài mài bú mài? Mài dehuà wǒ xiànzài jiù mǎi.', 'Đắt quá, 100 tệ có bán không? Bán thì tôi mua ngay bây giờ.']
    ]},
    { lv: 1, t: 'Thực chiến 4 · Lạc đường hỏi cảnh sát/người dân', l: [
      ['A', '你好，请问附近有地铁站吗？', 'Nǐ hǎo, qǐngwèn fùjìn yǒu dìtiězhàn ma?', 'Chào bạn, xin hỏi gần đây có ga tàu điện ngầm không?'],
      ['B', '有，离这儿不远。你想去哪儿？', 'Yǒu, lí zhèr bù yuǎn. Nǐ xiǎng qù nǎr?', 'Có, cách đây không xa. Bạn muốn đi đâu?'],
      ['A', '我想去北京火车站。', 'Wǒ xiǎng qù Běijīng huǒchēzhàn.', 'Tôi muốn đến ga tàu hỏa Bắc Kinh.'],
      ['B', '那你往前一直走，走五分钟。', 'Nà nǐ wǎng qián yìzhí zǒu, zǒu wǔ fēnzhōng.', 'Vậy bạn cứ đi thẳng phía trước 5 phút.'],
      ['A', '然后往左转还是往右转？', 'Ránhòu wǎng zuǒ zhuǎn háishi wǎng yòu zhuǎn?', 'Sau đó rẽ trái hay rẽ phải ạ?'],
      ['B', '看到一个大商店就往右转，地铁站就在商店旁边。', 'Kàndào yí ge dà shāngdiàn jiù wǎng yòu zhuǎn, dìtiězhàn jiù zài shāngdiàn pángbiān.', 'Thấy một cửa hàng lớn thì rẽ phải, ga tàu điện ngay cạnh đó.'],
      ['A', '坐地铁到火车站要多长时间？', 'Zuò dìtiě dào huǒchēzhàn yào duō cháng shíjiān?', 'Đi tàu điện tới ga mất bao lâu?'],
      ['B', '大概二十分钟就到了，很快的！', 'Dàgài èrshí fēnzhōng jiù dào le, hěn kuài de!', 'Khoảng 20 phút là tới, nhanh lắm!']
    ]},
    { lv: 1, t: 'Thực chiến 5 · Kết bạn WeChat lần đầu gặp', l: [
      ['A', '你好！你是新来的同学吗？', 'Nǐ hǎo! Nǐ shì xīn lái de tóngxué ma?', 'Chào bạn! Bạn là bạn học mới đến phải không?'],
      ['B', '是的，我叫阿明，是从越南来的。', 'Shì de, wǒ jiào Ā Míng, shì cóng Yuènán lái de.', 'Đúng rồi, mình tên Minh, đến từ Việt Nam.'],
      ['A', '欢迎你！我叫小丽，认识你很高兴。', 'Huānyíng nǐ! Wǒ jiào Xiǎolì, rènshi nǐ hěn gāoxìng.', 'Chào mừng bạn! Mình tên Tiểu Lệ, rất vui được quen bạn.'],
      ['B', '我的汉语说得还不太好，请多多帮助！', 'Wǒ de Hànyǔ shuō de hái bú tài hǎo, qǐng duōduō bāngzhù!', 'Tiếng Hán mình nói chưa tốt lắm, mong bạn giúp đỡ nhiều!'],
      ['A', '别客气，你说得很清楚！我们可以加个微信吗？', 'Bié kèqi, nǐ shuō de hěn qīngchu! Wǒmen kěyǐ jiā ge Wēixìn ma?', 'Đừng khách sáo, bạn nói rất rõ ràng! Mình kết bạn WeChat nhé?'],
      ['B', '太好了！我扫你的还是你扫我的？', 'Tài hǎo le! Wǒ sǎo nǐ de háishi nǐ sǎo wǒ de?', 'Tuyệt quá! Mình quét mã của bạn hay bạn quét của mình?'],
      ['A', '你扫我吧。以后有问题随时给我发消息！', 'Nǐ sǎo wǒ ba. Yǐhòu yǒu wèntí suíshí gěi wǒ fā xiāoxi!', 'Bạn quét mình đi. Sau này có thắc mắc cứ nhắn tin cho mình bất cứ lúc nào!'],
      ['B', '好的，谢谢小丽，明天教室见！', 'Hǎo de, xièxie Xiǎolì, míngtiān jiàoshì jiàn!', 'Ok, cảm ơn Tiểu Lệ, hẹn mai gặp ở lớp!']
    ]},
    { lv: 1, t: 'Thực chiến 6 · Gọi taxi đi sân bay kịp chuyến', l: [
      ['A', '师傅，您好！我去机场。', 'Shīfu, nín hǎo! Wǒ qù jīchǎng.', 'Bác tài ơi, chào bác! Cháu đi sân bay.'],
      ['B', '好的，请坐好。您的飞机几点起飞？', 'Hǎo de, qǐng zuò hǎo. Nín de fēijī jǐ diǎn qǐfēi?', 'Được rồi, ngồi chắc nhé. Máy bay mấy giờ cất cánh?'],
      ['A', '下午三点，现在一点半，来得及吗？', 'Xiàwǔ sān diǎn, xiànzài yì diǎn bàn, láidejí ma?', 'Ba giờ chiều, giờ mới 1 rưỡi, có kịp không bác?'],
      ['B', '今天路上不堵车，四十分钟就能到。', 'Jīntiān lùshang bù dǔchē, sìshí fēnzhōng jiù néng dào.', 'Hôm nay đường không tắc, 40 phút là tới thôi.'],
      ['A', '太好了！可以开一点儿空调吗？车里有点儿热。', 'Tài hǎo le! Kěyǐ kāi yìdiǎnr kōngtiáo ma? Chē li yǒudiǎnr rè.', 'May quá! Bác bật chút điều hòa được không, trong xe hơi nóng.'],
      ['B', '没问题，马上开。您去旅游还是出差？', 'Méi wèntí, mǎshàng kāi. Nín qù lǚyóu háishi chūchāi?', 'Không vấn đề, bật ngay đây. Bạn đi du lịch hay công tác?'],
      ['A', '我去北京旅游，玩一个星期。', 'Wǒ qù Běijīng lǚyóu, wán yí ge xīngqī.', 'Cháu đi Bắc Kinh du lịch chơi một tuần.'],
      ['B', '到了，一共六十五块钱，别忘了拿行李！', 'Dào le, yígòng liùshíwǔ kuài qián, bié wàng le ná xíngli!', 'Tới rồi, tổng cộng 65 tệ, đừng quên lấy hành lý nhé!']
    ]},
    { lv: 2, t: 'Thực chiến 7 · Nhận phòng khách sạn & xin đổi phòng', l: [
      ['A', '您好，我在网上订了一个房间，我姓阮。', 'Nín hǎo, wǒ zài wǎngshàng dìng le yí ge fángjiān, wǒ xìng Ruǎn.', 'Xin chào, tôi đã đặt một phòng trên mạng, tôi họ Nguyễn.'],
      ['B', '请给我看一下您的护照。您订了三晚，对吗？', 'Qǐng gěi wǒ kàn yíxià nín de hùzhào. Nín dìng le sān wǎn, duì ma?', 'Cho tôi xem hộ chiếu của anh/chị. Anh/chị đặt 3 đêm phải không?'],
      ['A', '对。请问有安静一点儿的房间吗？', 'Duì. Qǐngwèn yǒu ānjìng yìdiǎnr de fángjiān ma?', 'Đúng. Xin hỏi có phòng nào yên tĩnh một chút không?'],
      ['B', '有的，我给您安排在八楼，离马路比较远。', 'Yǒu de, wǒ gěi nín ānpái zài bā lóu, lí mǎlù bǐjiào yuǎn.', 'Có ạ, tôi xếp ở tầng 8, khá xa mặt đường.'],
      ['A', '太好了。请问房间里有无线网吗？', 'Tài hǎo le. Qǐngwèn fángjiān li yǒu wúxiànwǎng ma?', 'Tuyệt quá. Trong phòng có Wi-Fi không?'],
      ['B', '有，密码写在房卡后面。', 'Yǒu, mìmǎ xiě zài fángkǎ hòumiàn.', 'Có ạ, mật khẩu ghi sau thẻ phòng.'],
      ['A', '早饭在几楼，几点开始？', 'Zǎofàn zài jǐ lóu, jǐ diǎn kāishǐ?', 'Bữa sáng ở tầng mấy, mấy giờ bắt đầu?'],
      ['B', '在二楼，每天早上七点到九点半。祝您住得愉快！', 'Zài èr lóu, měitiān zǎoshang qī diǎn dào jiǔ diǎn bàn. Zhù nín zhù de yúkuài!', 'Ở tầng 2, mỗi sáng 7h đến 9h30. Chúc anh/chị nghỉ ngơi vui vẻ!']
    ]},
    { lv: 2, t: 'Thực chiến 8 · Đi khám bệnh & hỏi cách uống thuốc', l: [
      ['A', '医生您好，我昨天晚上开始发烧，头也很疼。', 'Yīshēng nín hǎo, wǒ zuótiān wǎnshang kāishǐ fāshāo, tóu yě hěn téng.', 'Chào bác sĩ, từ tối qua tôi bắt đầu sốt, đầu cũng rất đau.'],
      ['B', '您咳嗽吗？嗓子疼不疼？', 'Nín késou ma? Sǎngzi téng bù téng?', 'Bạn có ho không? Cổ họng có đau không?'],
      ['A', '有一点儿咳嗽，昨天天气太冷，我穿得太少了。', 'Yǒu yìdiǎnr késou, zuótiān tiānqì tài lěng, wǒ chuān de tài shǎo le.', 'Có ho một chút, hôm qua trời lạnh quá mà tôi mặc ít áo.'],
      ['B', '您感冒了，问题不大，不用太担心。', 'Nín gǎnmào le, wèntí bú dà, búyòng tài dānxīn.', 'Bạn bị cảm lạnh thôi, không nghiêm trọng, đừng quá lo.'],
      ['A', '请问需要吃药吗？', 'Qǐngwèn xūyào chī yào ma?', 'Xin hỏi có cần uống thuốc không ạ?'],
      ['B', '要吃药，每天三次，每次两片，饭后吃。', 'Yào chī yào, měitiān sān cì, měi cì liǎng piàn, fànhòu chī.', 'Cần uống thuốc, ngày 3 lần, mỗi lần 2 viên, uống sau bữa ăn.'],
      ['A', '我还可以去运动吗？', 'Wǒ hái kěyǐ qù yùndòng ma?', 'Tôi còn đi tập thể thao được không?'],
      ['B', '这几天别运动，多喝热水，多休息很快就会好。', 'Zhè jǐ tiān bié yùndòng, duō hē rè shuǐ, duō xiūxi hěn kuài jiù huì hǎo.', 'Mấy hôm nay đừng tập, uống nhiều nước nóng, nghỉ ngơi nhiều là mau khỏi.']
    ]},
    { lv: 2, t: 'Thực chiến 9 · Hẹn gặp bị trễ vì tắc đường', l: [
      ['A', '喂，小王，你到电影院了吗？', 'Wèi, Xiǎo Wáng, nǐ dào diànyǐngyuàn le ma?', 'A lô Tiểu Vương, cậu đến rạp phim chưa?'],
      ['B', '真对不起！我在出租车上，前面堵车了。', 'Zhēn duìbuqǐ! Wǒ zài chūzūchē shang, qiánmiàn dǔchē le.', 'Thật xin lỗi! Tớ đang trên taxi, phía trước tắc đường rồi.'],
      ['A', '没关系，电影七点半才开始，还有二十分钟。', 'Méi guānxi, diànyǐng qī diǎn bàn cái kāishǐ, hái yǒu èrshí fēnzhōng.', 'Không sao, 7h30 phim mới chiếu, vẫn còn 20 phút nữa.'],
      ['B', '我大概十五分钟以后能到，你买票了吗？', 'Wǒ dàgài shíwǔ fēnzhōng yǐhòu néng dào, nǐ mǎi piào le ma?', 'Khoảng 15 phút nữa tớ tới, cậu mua vé chưa?'],
      ['A', '我已经买好了，也买了两杯热咖啡。', 'Wǒ yǐjīng mǎi hǎo le, yě mǎi le liǎng bēi rè kāfēi.', 'Tớ mua xong rồi, cũng mua sẵn hai cốc cà phê nóng.'],
      ['B', '太谢谢你了！一会儿看完电影我请你吃晚饭。', 'Tài xièxie nǐ le! Yíhuìr kàn wán diànyǐng wǒ qǐng nǐ chī wǎnfàn.', 'Cảm ơn cậu quá! Lát xem xong tớ mời cậu ăn tối.'],
      ['A', '好啊，别着急，路上注意安全。', 'Hǎo a, bié zháojí, lùshang zhùyì ānquán.', 'Ok, đừng vội, đi đường chú ý an toàn nhé.'],
      ['B', '好的，一会儿门口见！', 'Hǎo de, yíhuìr ménkǒu jiàn!', 'Ừ, lát gặp ở cổng nhé!']
    ]},
    { lv: 2, t: 'Thực chiến 10 · Trao đổi công việc với đồng nghiệp', l: [
      ['A', '李经理，您好！昨天的邮件您看完了吗？', 'Lǐ jīnglǐ, nín hǎo! Zuótiān de yóujiàn nín kàn wán le ma?', 'Chào giám đốc Lý! Email hôm qua anh xem xong chưa ạ?'],
      ['B', '看完了，你的计划写得很清楚。', 'Kàn wán le, nǐ de jìhuà xiě de hěn qīngchu.', 'Xem xong rồi, kế hoạch của bạn viết rất rõ ràng.'],
      ['A', '谢谢经理！还有需要修改的地方吗？', 'Xièxie jīnglǐ! Hái yǒu xūyào xiūgǎi de dìfang ma?', 'Cảm ơn giám đốc! Còn chỗ nào cần chỉnh sửa không ạ?'],
      ['B', '时间安排可以再早两天，其他都没问题。', 'Shíjiān ānpái kěyǐ zài zǎo liǎng tiān, qítā dōu méi wèntí.', 'Lịch thời gian có thể đẩy sớm 2 ngày, còn lại không vấn đề gì.'],
      ['A', '明白了，我今天下午改好再发给您。', 'Míngbai le, wǒ jīntiān xiàwǔ gǎi hǎo zài fā gěi nín.', 'Em hiểu rồi, chiều nay sửa xong em gửi lại anh.'],
      ['B', '明天上午十点我们开个短会，一起讨论一下。', 'Míngtiān shàngwǔ shí diǎn wǒmen kāi ge duǎn huì, yìqǐ tǎolùn yíxià.', '10 giờ sáng mai chúng ta họp nhanh thảo luận thêm nhé.'],
      ['A', '好的，在三楼会议室吗？', 'Hǎo de, zài sān lóu huìyìshì ma?', 'Vâng, ở phòng họp tầng 3 phải không ạ?'],
      ['B', '对，请通知一下其他同事。辛苦了！', 'Duì, qǐng tōngzhī yíxià qítā tóngshì. Xīnkǔ le!', 'Đúng, báo giúp các đồng nghiệp khác nhé. Vất vả rồi!']
    ]},
    { lv: 2, t: 'Thực chiến 11 · Đặt giao đồ ăn & sửa địa chỉ', l: [
      ['A', '喂，您好！我是外卖员，您的午饭到了。', 'Wèi, nín hǎo! Wǒ shì wàimàiyuán, nín de wǔfàn dào le.', 'A lô chào bạn! Tôi là shipper, cơm trưa của bạn tới rồi.'],
      ['B', '你好！我已经在大楼门口等着了，怎么没看到你？', 'Nǐ hǎo! Wǒ yǐjīng zài dàlóu ménkǒu děng zhe le, zěnme méi kàndào nǐ?', 'Chào bạn! Tôi đang đứng đợi ở cổng tòa nhà, sao không thấy bạn?'],
      ['A', '您是在东门还是西门？我在东门这边。', 'Nín shì zài dōngmén háishi xīmén? Wǒ zài dōngmén zhèbiān.', 'Bạn đang ở cổng Đông hay cổng Tây? Tôi ở bên cổng Đông.'],
      ['B', '哎呀，我在西门！不好意思，写错门了。', 'Āiyā, wǒ zài xīmén! Bù hǎoyìsi, xiěcuò mén le.', 'Ôi, tôi ở cổng Tây! Ngại quá, ghi nhầm cổng rồi.'],
      ['A', '没关系，我骑车过去只要两分钟。', 'Méi guānxi, wǒ qíchē guòqu zhǐ yào liǎng fēnzhōng.', 'Không sao, tôi chạy xe qua chỉ mất 2 phút.'],
      ['B', '太感谢了！我穿着一件蓝色衣服。', 'Tài gǎnxiè le! Wǒ chuān zhe yí jiàn lánsè yīfu.', 'Cảm ơn nhiều quá! Tôi đang mặc một chiếc áo xanh dương.'],
      ['A', '看到您了！这是您的米饭和热汤，小心烫。', 'Kàndào nín le! Zhè shì nín de mǐfàn hé rè tāng, xiǎoxīn tàng.', 'Thấy bạn rồi! Đây là cơm và canh nóng, cẩn thận bỏng nhé.'],
      ['B', '谢谢，辛苦了！祝你工作顺利！', 'Xièxie, xīnkǔ le! Zhù nǐ gōngzuò shùnlì!', 'Cảm ơn, vất vả rồi! Chúc bạn làm việc thuận lợi!']
    ]},
    { lv: 2, t: 'Thực chiến 12 · Thảo luận kế hoạch học tiếng Trung', l: [
      ['A', '你学习汉语多长时间了？说得真流利！', 'Nǐ xuéxí Hànyǔ duō cháng shíjiān le? Shuō de zhēn liúlì!', 'Bạn học tiếng Hán bao lâu rồi? Nói trôi chảy thật đấy!'],
      ['B', '哪里哪里，我只学了两个月。', 'Nǎli nǎli, wǒ zhǐ xué le liǎng ge yuè.', 'Đâu có đâu có, mình mới học 2 tháng thôi.'],
      ['A', '才两个月？你是怎么学的？', 'Cái liǎng ge yuè? Nǐ shì zěnme xué de?', 'Mới 2 tháng thôi á? Bạn học bằng cách nào vậy?'],
      ['B', '我每天花十五分钟学新词，然后练习开口说话。', 'Wǒ měitiān huā shíwǔ fēnzhōng xué xīn cí, ránhòu liànxí kāikǒu shuōhuà.', 'Mỗi ngày mình dành 15 phút học từ mới rồi tập mở miệng nói.'],
      ['A', '你觉得写汉字难不难？', 'Nǐ juéde xiě Hànzì nán bù nán?', 'Bạn thấy viết chữ Hán có khó không?'],
      ['B', '刚开始觉得有点儿难，记住部首以后就容易多了。', 'Gāng kāishǐ juéde yǒudiǎnr nán, jìzhù bùshǒu yǐhòu jiù róngyì duō le.', 'Mới đầu thấy hơi khó, nhớ được bộ thủ rồi thì dễ hơn nhiều.'],
      ['A', '你打算什么时候参加考试？', 'Nǐ dǎsuàn shénme shíhou cānjiā kǎoshì?', 'Bạn dự định khi nào đi thi?'],
      ['B', '下个月我想先考二级，希望可以考到一百八十分！', 'Xià ge yuè wǒ xiǎng xiān kǎo èr jí, xīwàng kěyǐ kǎo dào yìbǎi bāshí fēn!', 'Tháng sau mình muốn thi HSK 2 trước, hy vọng đạt 180 điểm!']
    ]}
  ];

  /* ==========================================================================
     GIAI ĐOẠN 3B: +12 BÀI ĐỌC MỞ RỘNG (8 CÂU/BÀI · 3 CÂU HỎI ĐỌC HIỂU)
     ========================================================================== */
  const EXTRA_LONG_READERS = [
    { lv: 1, tag: 'Nhật ký', title: 'Ngày cuối tuần ở nhà', lines: [
      ['今天是星期天，天气非常好。', 'Jīntiān shì xīngqītiān, tiānqì fēicháng hǎo.', 'Hôm nay là Chủ Nhật, thời tiết vô cùng đẹp.'],
      ['我早上八点起床，喝了一杯热茶。', 'Wǒ zǎoshang bā diǎn qǐchuáng, hē le yì bēi rè chá.', 'Sáng tôi dậy lúc 8 giờ, uống một cốc trà nóng.'],
      ['九点我和妈妈去商店买水果和菜。', 'Jiǔ diǎn wǒ hé māma qù shāngdiàn mǎi shuǐguǒ hé cài.', '9 giờ tôi cùng mẹ đi cửa hàng mua hoa quả và rau.'],
      ['商店里的苹果又大又红，我们买了五个。', 'Shāngdiàn li de píngguǒ yòu dà yòu hóng, wǒmen mǎi le wǔ ge.', 'Táo trong cửa hàng vừa to vừa đỏ, chúng tôi mua 5 quả.'],
      ['中午妈妈做了米饭和鱼，非常好吃。', 'Zhōngwǔ māma zuò le mǐfàn hé yú, fēicháng hǎochī.', 'Trưa mẹ nấu cơm và cá, vô cùng ngon.'],
      ['下午我在房间里看了一本汉语书。', 'Xiàwǔ wǒ zài fángjiān li kàn le yì běn Hànyǔ shū.', 'Chiều tôi đọc một quyển sách tiếng Hán trong phòng.'],
      ['晚上全家人一起看了一个中国电影。', 'Wǎnshang quánjiārén yìqǐ kàn le yí ge Zhōngguó diànyǐng.', 'Tối cả nhà cùng xem một bộ phim Trung Quốc.'],
      ['今天虽然没去远的地方，但是我非常高兴！', 'Jīntiān suīrán méi qù yuǎn de dìfang, dànshì wǒ fēicháng gāoxìng!', 'Hôm nay tuy không đi xa nhưng tôi rất vui!']
    ], qs: [
      ['Tác giả và mẹ đi cửa hàng mua gì?', 'Hoa quả và rau', 'Quần áo mới', 'Sách tiếng Hán', 'Câu 3: 去商店买水果和菜.'],
      ['Họ đã mua mấy quả táo?', '5 quả', '3 quả', '8 quả', 'Câu 4: 我们买了五个.'],
      ['Buổi tối cả gia đình làm gì?', 'Xem phim Trung Quốc', 'Đi nhà hàng', 'Đi công viên', 'Câu 7: 一起看了一个中国电影.']
    ]},
    { lv: 1, tag: 'Tin nhắn WeChat', title: 'Rủ bạn ăn trưa gần trường', lines: [
      ['小美，你下课了吗？', 'Xiǎoměi, nǐ xiàkè le ma?', 'Tiểu Mỹ ơi, cậu tan học chưa?'],
      ['刚下课，我现在在教室前面呢。', 'Gāng xiàkè, wǒ xiànzài zài jiàoshì qiánmiàn ne.', 'Vừa tan học, tớ đang ở trước phòng học nè.'],
      ['我们学校旁边新开了一家饭店。', 'Wǒmen xuéxiào pángbiān xīn kāi le yì jiā fàndiàn.', 'Cạnh trường mình mới mở một nhà hàng.'],
      ['听说那儿的米饭和面条都很便宜。', 'Tīngshuō nàr de mǐfàn hé miàntiáo dōu hěn piányi.', 'Nghe nói cơm và mì ở đó đều rất rẻ.'],
      ['一碗面条只要十五块钱。', 'Yì wǎn miàntiáo zhǐ yào shíwǔ kuài qián.', 'Một bát mì chỉ 15 tệ.'],
      ['好啊！我今天非常饿，我们现在就去吧。', 'Hǎo a! Wǒ jīntiān fēicháng è, wǒmen xiànzài jiù qù ba.', 'Được đấy! Hôm nay tớ đói quá, đi ngay bây giờ nhé.'],
      ['王明也想一起去，他在商店买水呢。', 'Wáng Míng yě xiǎng yìqǐ qù, tā zài shāngdiàn mǎi shuǐ ne.', 'Vương Minh cũng muốn đi cùng, cậu ấy đang mua nước ở cửa hàng.'],
      ['没问题，我们在饭店门口等他五分钟。', 'Méi wèntí, wǒmen zài fàndiàn ménkǒu děng tā wǔ fēnzhōng.', 'Không vấn đề, mình đợi cậu ấy 5 phút ở cổng nhà hàng.']
    ], qs: [
      ['Nhà hàng mới mở nằm ở đâu?', 'Cạnh trường học', 'Trong ga tàu', 'Sau bệnh viện', 'Câu 3: 学校旁边新开了一家饭店.'],
      ['Một bát mì ở đó giá bao nhiêu?', '15 tệ', '10 tệ', '25 tệ', 'Câu 5: 只要十五块钱.'],
      ['Vương Minh đang làm gì?', 'Mua nước ở cửa hàng', 'Đang học trên lớp', 'Đang về nhà', 'Câu 7: 在商店买水呢.']
    ]},
    { lv: 1, tag: 'Giới thiệu', title: 'Gia đình bác sĩ Vương', lines: [
      ['我的朋友叫王力，今年二十八岁。', 'Wǒ de péngyou jiào Wáng Lì, jīnnián èrshíbā suì.', 'Bạn tôi tên Vương Lực, năm nay 28 tuổi.'],
      ['他在一家大医院工作，是一位好医生。', 'Tā zài yì jiā dà yīyuàn gōngzuò, shì yí wèi hǎo yīshēng.', 'Anh ấy làm ở một bệnh viện lớn, là một bác sĩ giỏi.'],
      ['王力每天上午七点半坐出租车去医院。', 'Wáng Lì měitiān shàngwǔ qī diǎn bàn zuò chūzūchē qù yīyuàn.', 'Mỗi sáng 7h30 Vương Lực đi taxi đến bệnh viện.'],
      ['他太太在学校教汉语，学生们都很喜欢她。', 'Tā tàitai zài xuéxiào jiāo Hànyǔ, xuéshengmen dōu hěn xǐhuan tā.', 'Vợ anh ấy dạy tiếng Hán ở trường, học sinh đều rất quý cô ấy.'],
      ['他们有一个女儿，今年六岁了。', 'Tāmen yǒu yí ge nǚ’ér, jīnnián liù suì le.', 'Họ có một cô con gái, năm nay 6 tuổi.'],
      ['女儿很喜欢画画，家里还有一只小白猫。', 'Nǚ’ér hěn xǐhuan huàhuà, jiā li hái yǒu yì zhī xiǎo báimāo.', 'Con gái thích vẽ tranh, nhà còn nuôi một chú mèo trắng nhỏ.'],
      ['星期六晚上，他们常常去公园走路。', 'Xīngqīliù wǎnshang, tāmen chángcháng qù gōngyuán zǒulù.', 'Tối thứ Bảy họ thường đi dạo ở công viên.'],
      ['我下个月想去他们家喝茶聊天。', 'Wǒ xià ge yuè xiǎng qù tāmen jiā hē chá liáotiān.', 'Tháng sau tôi muốn đến nhà họ uống trà trò chuyện.']
    ], qs: [
      ['Vợ của Vương Lực làm nghề gì?', 'Giáo viên tiếng Hán', 'Bác sĩ bệnh viện', 'Nhân viên cửa hàng', 'Câu 4: 在学校教汉语.'],
      ['Nhà Vương Lực nuôi con vật gì?', 'Một chú mèo trắng', 'Một chú chó đen', 'Hai con cá', 'Câu 6: 一只小白猫.'],
      ['Tối thứ Bảy gia đình anh ấy thường làm gì?', 'Đi dạo công viên', 'Đi xem phim', 'Đi siêu thị', 'Câu 7: 常常去公园走路.']
    ]},
    { lv: 1, tag: 'Mua sắm', title: 'Đi chọn quà sinh nhật bố', lines: [
      ['这个星期五是我爸爸五十岁生日。', 'Zhège xīngqīwǔ shì wǒ bàba wǔshí suì shēngrì.', 'Thứ Sáu này là sinh nhật 50 tuổi của bố tôi.'],
      ['我不知道买什么礼物好，就问了姐姐。', 'Wǒ bù zhīdào mǎi shénme lǐwù hǎo, jiù wèn le jiějie.', 'Tôi không biết mua quà gì nên hỏi chị gái.'],
      ['姐姐说爸爸很喜欢喝茶，也喜欢看报纸。', 'Jiějie shuō bàba hěn xǐhuan hē chá, yě xǐhuan kàn bàozhǐ.', 'Chị nói bố rất thích uống trà và đọc báo.'],
      ['所以我决定去商店买一个漂亮的茶杯。', 'Suǒyǐ wǒ juédìng qù shāngdiàn mǎi yí ge piàoliang de chábēi.', 'Vì vậy tôi quyết định ra cửa hàng mua một chiếc cốc trà đẹp.'],
      ['姐姐给爸爸买了一件蓝色的衣服。', 'Jiějie gěi bàba mǎi le yí jiàn lánsè de yīfu.', 'Chị gái mua tặng bố một chiếc áo màu xanh dương.'],
      ['茶杯六十块，衣服一百五十块。', 'Chábēi liùshí kuài, yīfu yìbǎi wǔshí kuài.', 'Cốc trà 60 tệ, chiếc áo 150 tệ.'],
      ['妈妈说明天晚上我们在家做爸爸最爱吃的菜。', 'Māma shuō míngtiān wǎnshang wǒmen zài jiā zuò bàba zuì ài chī de cài.', 'Mẹ nói tối mai cả nhà tự nấu món bố thích ăn nhất.'],
      ['我想爸爸看到礼物一定会非常高兴！', 'Wǒ xiǎng bàba kàndào lǐwù yídìng huì fēicháng gāoxìng!', 'Tôi tin bố thấy quà nhất định sẽ rất vui!']
    ], qs: [
      ['Tác giả mua quà gì tặng bố?', 'Một chiếc cốc trà', 'Một chiếc áo xanh', 'Một chiếc đồng hồ', 'Câu 4: 买一个漂亮的茶杯.'],
      ['Chiếc cốc trà giá bao nhiêu?', '60 tệ', '50 tệ', '150 tệ', 'Câu 6: 茶杯六十块.'],
      ['Gia đình tổ chức ăn tối sinh nhật ở đâu?', 'Ở nhà tự nấu', 'Ở nhà hàng lớn', 'Ở khách sạn', 'Câu 7: 在家做爸爸最爱吃的菜.']
    ]},
    { lv: 1, tag: 'Học tập', title: 'Một ngày học tiếng Trung của tôi', lines: [
      ['我是越南学生，今年开始学习汉语。', 'Wǒ shì Yuènán xuésheng, jīnnián kāishǐ xuéxí Hànyǔ.', 'Tôi là học sinh Việt Nam, năm nay bắt đầu học tiếng Hán.'],
      ['早上七点，我一边吃早饭一边听汉语。', 'Zǎoshang qī diǎn, wǒ yìbiān chī zǎofàn yìbiān tīng Hànyǔ.', '7 giờ sáng tôi vừa ăn sáng vừa nghe tiếng Hán.'],
      ['上午九点我用电脑学十个新词。', 'Shàngwǔ jiǔ diǎn wǒ yòng diànnǎo xué shí ge xīn cí.', '9 giờ sáng tôi dùng máy tính học 10 từ mới.'],
      ['我最喜欢练习读四个声调。', 'Wǒ zuì xǐhuan liànxí dú sì ge shēngdiào.', 'Tôi thích nhất là luyện đọc 4 thanh điệu.'],
      ['中午休息的时候，我复习昨天学的字。', 'Zhōngwǔ xiūxi de shíhou, wǒ fùxí zuótiān xué de zì.', 'Lúc nghỉ trưa tôi ôn lại chữ đã học hôm qua.'],
      ['下午我常常写五个汉字，记住它们的部首。', 'Xiàwǔ wǒ chángcháng xiě wǔ ge Hànzì, jìzhù tāmen de bùshǒu.', 'Buổi chiều tôi thường tập viết 5 chữ Hán, nhớ bộ thủ của chúng.'],
      ['晚上我给中国朋友发微信，用汉语聊天。', 'Wǎnshang wǒ gěi Zhōngguó péngyou fā Wēixìn, yòng Hànyǔ liáotiān.', 'Tối tôi nhắn WeChat trò chuyện bằng tiếng Hán với bạn Trung Quốc.'],
      ['每天学一点儿，现在我已经能说很多句子了！', 'Měitiān xué yìdiǎnr, xiànzài wǒ yǐjīng néng shuō hěn duō jùzi le!', 'Mỗi ngày học một chút, giờ tôi đã nói được nhiều câu rồi!']
    ], qs: [
      ['Mỗi sáng tác giả học bao nhiêu từ mới?', '10 từ mới', '5 từ mới', '20 từ mới', 'Câu 3: 学十个新词.'],
      ['Buổi tối tác giả luyện tiếng Hán bằng cách nào?', 'Nhắn WeChat với bạn Trung Quốc', 'Đi ra cửa hàng', 'Xem ti vi', 'Câu 7: 给中国朋友发微信，用汉语聊天.'],
      ['Tác giả ôn bài cũ vào lúc nào?', 'Lúc nghỉ trưa', 'Trước khi ăn sáng', 'Lúc 11 giờ đêm', 'Câu 5: 中午休息的时候，复习昨天学的字.']
    ]},
    { lv: 1, tag: 'Thời tiết', title: 'Bốn mùa ở Bắc Kinh', lines: [
      ['我非常喜欢北京，但是北京的天气变化很大。', 'Wǒ fēicháng xǐhuan Běijīng, dànshì Běijīng de tiānqì biànhuà hěn dà.', 'Tôi rất thích Bắc Kinh nhưng thời tiết thay đổi lớn.'],
      ['春天风有点儿大，不过花开得很漂亮。', 'Chūntiān fēng yǒudiǎnr dà, búguò huā kāi de hěn piàoliang.', 'Mùa xuân gió hơi to nhưng hoa nở rất đẹp.'],
      ['夏天非常热，大家喜欢吃冰西瓜、喝冷水。', 'Xiàtiān fēicháng rè, dàjiā xǐhuan chī bīng xīguā, hē lěng shuǐ.', 'Mùa hè rất nóng, mọi người thích ăn dưa hấu mát, uống nước lạnh.'],
      ['秋天是北京最舒服的季节，不冷也不热。', 'Qiūtiān shì Běijīng zuì shūfu de jìjié, bù lěng yě bú rè.', 'Mùa thu là mùa dễ chịu nhất ở Bắc Kinh, không lạnh không nóng.'],
      ['秋天常常是晴天，非常适合去旅游。', 'Qiūtiān chángcháng shì qíngtiān, fēicháng shìhé qù lǚyóu.', 'Mùa thu thường nắng đẹp, rất hợp đi du lịch.'],
      ['冬天非常冷，有时候还会下大雪。', 'Dōngtiān fēicháng lěng, yǒu shíhou hái huì xià dàxuě.', 'Mùa đông rất lạnh, có khi còn có tuyết rơi dày.'],
      ['如果冬天来北京，一定要多穿厚衣服。', 'Rúguǒ dōngtiān lái Běijīng, yídìng yào duō chuān hòu yīfu.', 'Nếu mùa đông đến Bắc Kinh nhất định phải mặc nhiều áo dày.'],
      ['你最想在哪个季节去北京玩呢？', 'Nǐ zuì xiǎng zài nǎge jìjié qù Běijīng wán ne?', 'Bạn muốn đi chơi Bắc Kinh vào mùa nào nhất?']
    ], qs: [
      ['Mùa nào ở Bắc Kinh dễ chịu nhất?', 'Mùa thu', 'Mùa hè', 'Mùa đông', 'Câu 4: 秋天是北京最舒服的季节.'],
      ['Mùa hè mọi người thích ăn gì?', 'Dưa hấu mát', 'Cơm nóng', 'Mì thịt bò', 'Câu 3: 吃冰西瓜.'],
      ['Nếu đến Bắc Kinh mùa đông cần chú ý điều gì?', 'Mặc nhiều áo dày', 'Mang theo kính râm', 'Mua nhiều quạt', 'Câu 7: 一定要多穿厚衣服.']
    ]},
    // HSK 2 (+6)
    { lv: 2, tag: 'Review Du lịch', title: 'Chuyến đi Thượng Hải 3 ngày', lines: [
      ['上个月我和两个朋友坐火车去了上海。', 'Shàng ge yuè wǒ hé liǎng ge péngyou zuò huǒchē qù le Shànghǎi.', 'Tháng trước tôi cùng 2 bạn đi tàu hỏa đến Thượng Hải.'],
      ['从北京坐高铁到上海只要四个半小时，非常方便。', 'Cóng Běijīng zuò gāotiě dào Shànghǎi zhǐ yào sì ge bàn xiǎoshí, fēicháng fāngbiàn.', 'Đi tàu cao tốc từ Bắc Kinh tới Thượng Hải chỉ mất 4 tiếng rưỡi, rất tiện.'],
      ['我们住在地铁站旁边的一家宾馆，房间干净又安静。', 'Wǒmen zhù zài dìtiězhàn pángbiān de yì jiā bīnguǎn, fángjiān gānjìng yòu ānjìng.', 'Chúng tôi ở khách sạn cạnh ga tàu điện, phòng vừa sạch vừa yên tĩnh.'],
      ['第一天晚上我们去看了黄浦江的夜景，漂亮极了。', 'Dì-yī tiān wǎnshang wǒmen qù kàn le Huángpǔjiāng de yèjǐng, piàoliang jí le.', 'Tối ngày đầu chúng tôi ngắm cảnh đêm sông Hoàng Phố, đẹp tuyệt vời.'],
      ['第二天虽然下了一点儿雨，但是我们还是逛了很多商店。', 'Dì-èr tiān suīrán xià le yìdiǎnr yǔ, dànshì wǒmen háishi guàng le hěn duō shāngdiàn.', 'Ngày thứ 2 tuy mưa nhẹ nhưng chúng tôi vẫn dạo nhiều cửa hàng.'],
      ['上海的菜比北京的甜一点儿，我非常喜欢吃小笼包。', 'Shànghǎi de cài bǐ Běijīng de tián yìdiǎnr, wǒ fēicháng xǐhuan chī xiǎolóngbāo.', 'Món Thượng Hải ngọt hơn Bắc Kinh chút, tôi rất thích ăn tiểu long bao.'],
      ['第三天下午我给家人买了茶叶和点心当礼物。', 'Dì-sān tiān xiàwǔ wǒ gěi jiārén mǎi le cháyè hé diǎnxin dāng lǐwù.', 'Chiều ngày 3 tôi mua trà và bánh làm quà cho gia đình.'],
      ['这趟旅行虽然很累，但是我觉得特别开心，以后还想再去！', 'Zhè tàng lǚxíng suīrán hěn lèi, dànshì wǒ juéde tèbié kāixīn, yǐhòu hái xiǎng zài qù!', 'Chuyến đi tuy mệt nhưng cực kỳ vui, sau này vẫn muốn đi lại!']
    ], qs: [
      ['Họ đến Thượng Hải bằng phương tiện gì?', 'Tàu cao tốc / tàu hỏa', 'Máy bay', 'Xe buýt', 'Câu 1–2: 坐火车 / 高铁.'],
      ['Món ăn Thượng Hải khác Bắc Kinh ở điểm nào?', 'Ngọt hơn một chút', 'Cay hơn nhiều', 'Mặn hơn nhiều', 'Câu 6: 比北京的甜一点儿.'],
      ['Ngày thứ 3 tác giả mua gì làm quà?', 'Trà và bánh', 'Đồng hồ', 'Quần áo', 'Câu 7: 买了茶叶和点心.']
    ]},
    { lv: 2, tag: 'Sức khỏe', title: 'Bí quyết giữ sức khỏe của anh trai', lines: [
      ['去年哥哥工作非常忙，经常熬夜，也不怎么运动。', 'Qùnián gēge gōngzuò fēicháng máng, jīngcháng áoyè, yě bù zěnme yùndòng.', 'Năm ngoái anh trai rất bận, hay thức khuya và ít vận động.'],
      ['因为休息不够，他去年生了三次病，身体很弱。', 'Yīnwèi xiūxi bú gòu, tā qùnián shēng le sān cì bìng, shēntǐ hěn ruò.', 'Vì nghỉ không đủ, năm ngoái anh ấy ốm 3 lần, sức khỏe rất yếu.'],
      ['医生告诉他，健康比工作更重要。', 'Yīshēng gàosu tā, jiànkāng bǐ gōngzuò gèng zhòngyào.', 'Bác sĩ nói với anh ấy sức khỏe quan trọng hơn công việc.'],
      ['从今年一月开始，哥哥决定改变生活习惯。', 'Cóng jīnnián yīyuè kāishǐ, gēge juédìng gǎibiàn shēnghuó xíguàn.', 'Từ tháng 1 năm nay, anh quyết định đổi thói quen sống.'],
      ['他每天早上六点半起床，去公园跑步半个小时。', 'Tā měitiān zǎoshang liù diǎn bàn qǐchuáng, qù gōngyuán pǎobù bàn ge xiǎoshí.', 'Mỗi sáng anh dậy 6h30, ra công viên chạy bộ nửa tiếng.'],
      ['以前他早上只喝咖啡，现在每天都吃鸡蛋和牛奶。', 'Yǐqián tā zǎoshang zhǐ hē kāfēi, xiànzài měitiān dōu chī jīdàn hé niúnǎi.', 'Trước đây sáng anh chỉ uống cà phê, nay ngày nào cũng ăn trứng và sữa.'],
      ['周末他还约朋友一起打篮球或者游泳。', 'Zhōumò tā hái yuē péngyou yìqǐ dǎ lánqiú huòzhě yóuyǒng.', 'Cuối tuần anh còn rủ bạn chơi bóng rổ hoặc bơi.'],
      ['半年以后，哥哥一次病也没生过，精神比以前好多了！', 'Bàn nián yǐhòu, gēge yí cì bìng yě méi shēngguo, jīngshen bǐ yǐqián hǎo duō le!', 'Sau nửa năm, anh chưa ốm lần nào, tinh thần tốt hơn trước rất nhiều!']
    ], qs: [
      ['Năm ngoái anh trai bị ốm mấy lần?', '3 lần', '1 lần', 'Chưa ốm lần nào', 'Câu 2: 生了三次病.'],
      ['Hiện tại sáng nào anh ấy cũng ăn gì?', 'Trứng và sữa', 'Chỉ uống cà phê', 'Mì và cá', 'Câu 6: 吃鸡蛋和牛奶.'],
      ['Cuối tuần anh ấy chơi môn thể thao nào?', 'Bóng rổ hoặc bơi lội', 'Chỉ ở nhà ngủ', 'Chơi bóng đá', 'Câu 7: 打篮球或者游泳.']
    ]},
    { lv: 2, tag: 'Review Quán ăn', title: 'Quán mì ngon gần ga tàu', lines: [
      ['昨天中午同事带我去了一家老面馆。', 'Zuótiān zhōngwǔ tóngshì dài wǒ qù le yì jiā lǎo miànguǎn.', 'Trưa qua đồng nghiệp dẫn tôi tới một quán mì lâu đời.'],
      ['这家店离我们公司不远，走路大概十分钟。', 'Zhè jiā diàn lí wǒmen gōngsī bù yuǎn, zǒulù dàgài shí fēnzhōng.', 'Quán này không xa công ty, đi bộ khoảng 10 phút.'],
      ['虽然店面不太大，但是中午人特别多，还要排队。', 'Suīrán diànmiàn bú tài dà, dànshì zhōngwǔ rén tèbié duō, hái yào páiduì.', 'Tuy quán không lớn nhưng trưa cực đông, còn phải xếp hàng.'],
      ['我们等了十分钟才找到座位。', 'Wǒmen děng le shí fēnzhōng cái zhǎodào zuòwèi.', 'Chúng tôi đợi 10 phút mới có chỗ ngồi.'],
      ['我点了一碗牛肉面条，同事点了一碗鸡蛋面。', 'Wǒ diǎn le yì wǎn niúròu miàntiáo, tóngshì diǎn le yì wǎn jīdàn miàn.', 'Tôi gọi 1 bát mì bò, đồng nghiệp gọi 1 bát mì trứng.'],
      ['面条做得又香又滑，牛肉给得也很多。', 'Miàntiáo zuò de yòu xiāng yòu huá, niúròu gěi de yě hěn duō.', 'Mì làm vừa thơm vừa mềm mượt, thịt bò cho cũng rất nhiều.'],
      ['最重要的是价格很便宜，两碗面一共才四十二块。', 'Zuì zhòngyào de shì jiàgé hěn piányi, liǎng wǎn miàn yígòng cái sìshí’èr kuài.', 'Quan trọng nhất là giá rẻ, 2 bát tổng cộng chỉ 42 tệ.'],
      ['以后不想做饭的时候，我一定常来这儿吃！', 'Yǐhòu bù xiǎng zuò fàn de shíhou, wǒ yídìng cháng lái zhèr chī!', 'Sau này lúc lười nấu cơm tôi nhất định sẽ hay tới đây ăn!']
    ], qs: [
      ['Đi bộ từ công ty tới quán mì mất bao lâu?', 'Khoảng 10 phút', 'Nửa tiếng', '30 phút đi xe', 'Câu 2: 走路大概十分钟.'],
      ['Hai bát mì tổng cộng hết bao nhiêu tiền?', '42 tệ', '20 tệ', '60 tệ', 'Câu 7: 两碗面一共才四十二块.'],
      ['Tại sao buổi trưa họ phải đợi 10 phút?', 'Vì khách rất đông, phải xếp hàng', 'Vì quán đóng cửa', 'Vì hết mì bò', 'Câu 3–4: 人特别多，还要排队.']
    ]},
    { lv: 2, tag: 'Trải nghiệm', title: 'Lần đầu tự đi mua đồ không cần phiên dịch', lines: [
      ['以前我去中国出差，买东西都要同事帮忙翻译。', 'Yǐqián wǒ qù Zhōngguó chūchāi, mǎi dōngxi dōu yào tóngshì bāngmáng fānyì.', 'Trước đây đi công tác Trung Quốc, mua gì tôi cũng phải nhờ đồng nghiệp dịch.'],
      ['今年我坚持学了三个月汉语，决定自己试一次。', 'Jīnnián wǒ jiānchí xué le sān ge yuè Hànyǔ, juédìng zìjǐ shì yí cì.', 'Năm nay tôi kiên trì học 3 tháng tiếng Hán, quyết định tự thử một lần.'],
      ['昨天下午我一个人进了宾馆旁边的大商场。', 'Zuótiān xiàwǔ wǒ yí ge rén jìn le bīnguǎn pángbiān de dà shāngchǎng.', 'Chiều qua tôi một mình vào trung tâm thương mại cạnh khách sạn.'],
      ['我想给妹妹买一块白色的新手表。', 'Wǒ xiǎng gěi mèimei mǎi yí kuài báisè de xīn shǒubiǎo.', 'Tôi muốn mua cho em gái một chiếc đồng hồ trắng mới.'],
      ['刚开始我有点儿紧张，怕服务员听不懂我说的话。', 'Gāng kāishǐ wǒ yǒudiǎnr jǐnzhāng, pà fúwùyuán tīng bù dǒng wǒ shuō de huà.', 'Lúc đầu hơi hồi hộp, sợ nhân viên không hiểu tôi nói.'],
      ['没想到我说慢一点儿，服务员完全听明白了！', 'Méi xiǎngdào wǒ shuō màn yìdiǎnr, fúwùyuán wánquán tīng míngbai le!', 'Không ngờ tôi nói chậm chút là nhân viên hiểu hoàn toàn!'],
      ['我还问了能不能便宜一点儿，她笑着给我打了折。', 'Wǒ hái wèn le néng bù néng piányi yìdiǎnr, tā xiào zhe gěi wǒ dǎ le zhé.', 'Tôi còn hỏi có bớt chút không, cô ấy cười rồi giảm giá cho tôi.'],
      ['拿到手表的那一刻，我觉得学汉语真的太有意思了！', 'Nádào shǒubiǎo de nà yí kè, wǒ juéde xué Hànyǔ zhēn de tài yǒuyìsi le!', 'Khoảnh khắc cầm đồng hồ, tôi thấy học tiếng Hán thật quá thú vị!']
    ], qs: [
      ['Tác giả đi mua gì cho em gái?', 'Một chiếc đồng hồ trắng', 'Một đôi giày đen', 'Một quyển sách', 'Câu 4: 买一块白色的新手表.'],
      ['Nhân viên có hiểu tiếng Trung của tác giả không?', 'Hiểu hoàn toàn và còn giảm giá', 'Không hiểu nên gọi phiên dịch', 'Chỉ hiểu một nửa', 'Câu 6–7: 完全听明白了 + 给打了折.'],
      ['Tác giả đã kiên trì học tiếng Hán bao lâu?', '3 tháng', '3 năm', '1 tuần', 'Câu 2: 学了三个月汉语.']
    ]},
    { lv: 2, tag: 'Tin nhắn WeChat', title: 'Đổi lịch hẹn vì trời mưa to', lines: [
      ['阿兰，外边下大雨了，你出门了吗？', 'Ā Lán, wàibian xià dàyǔ le, nǐ chūmén le ma?', 'Lan ơi, ngoài trời mưa to rồi, cậu ra khỏi nhà chưa?'],
      ['还没呢，我刚换好衣服，正准备出发。', 'Hái méi ne, wǒ gāng huànhǎo yīfu, zhèng zhǔnbèi chūfā.', 'Chưa, tớ vừa thay xong đồ, đang chuẩn bị đi.'],
      ['天气预报说这场雨要下到晚上六点。', 'Tiānqì yùbào shuō zhè chǎng yǔ yào xià dào wǎnshang liù diǎn.', 'Dự báo thời tiết nói trận mưa này kéo dài tới 6h tối.'],
      ['那我们今天别去公园拍照了吧，太不方便了。', 'Nà wǒmen jīntiān bié qù gōngyuán pāizhào le ba, tài bù fāngbiàn le.', 'Vậy hôm nay đừng đi công viên chụp ảnh nữa, bất tiện quá.'],
      ['同意！不过我还是想见你，要不我们去咖啡馆聊天？', 'Tóngyì! Búguò wǒ háishi xiǎng jiàn nǐ, yàobu wǒmen qù kāfēiguǎn liáotiān?', 'Đồng ý! Nhưng tớ vẫn muốn gặp cậu, hay mình ra quán cà phê trò chuyện?'],
      ['好主意！去地铁站旁边那家吧，不用走太多路。', 'Hǎo zhǔyi! Qù dìtiězhàn pángbiān nà jiā ba, búyòng zǒu tài duō lù.', 'Ý hay đấy! Ra quán cạnh ga tàu điện đi, đỡ phải đi bộ nhiều.'],
      ['行，那我们下午三点见，你别忘了带伞！', 'Xíng, nà wǒmen xiàwǔ sān diǎn jiàn, nǐ bié wàng le dài sǎn!', 'Ok, vậy 3h chiều gặp nhé, cậu đừng quên mang ô!'],
      ['放心，我已经拿好伞了，一会儿见！', 'Fàngxīn, wǒ yǐjīng ná hǎo sǎn le, yíhuìr jiàn!', 'Yên tâm, tớ cầm sẵn ô rồi, lát gặp!']
    ], qs: [
      ['Kế hoạch ban đầu của hai người là gì?', 'Đi công viên chụp ảnh', 'Đi xem phim', 'Đi mua quần áo', 'Câu 4: 去公园拍照.'],
      ['Cuối cùng họ đổi sang đi đâu?', 'Quán cà phê cạnh ga tàu điện', 'Ở nhà ngủ', 'Đi bệnh viện', 'Câu 5–6: 去地铁站旁边那家咖啡馆.'],
      ['Họ hẹn gặp nhau lúc mấy giờ?', '3 giờ chiều', '6 giờ tối', '9 giờ sáng', 'Câu 7: 下午三点见.']
    ]},
    { lv: 2, tag: 'Đời sống', title: 'Chú mèo thông minh trong nhà', lines: [
      ['我家有一只三岁的黑猫，名字叫“小黑”。', 'Wǒ jiā yǒu yì zhī sān suì de hēimāo, míngzi jiào “Xiǎohēi”.', 'Nhà tôi có một chú mèo đen 3 tuổi tên là “Tiểu Hắc”.'],
      ['小黑的眼睛又圆又亮，非常可爱。', 'Xiǎohēi de yǎnjing yòu yuán yòu liàng, fēicháng kě’ài.', 'Đôi mắt Tiểu Hắc vừa tròn vừa sáng, vô cùng đáng yêu.'],
      ['它每天早上七点都会跑到床边叫我起床。', 'Tā měitiān zǎoshang qī diǎn dōu huì pǎo dào chuángbiān jiào wǒ qǐchuáng.', 'Sáng nào 7 giờ nó cũng chạy tới bên giường gọi tôi dậy.'],
      ['比我的手机闹钟还准时！', 'Bǐ wǒ de shǒujī nàozhōng hái zhǔnshí!', 'Còn đúng giờ hơn cả báo thức điện thoại của tôi!'],
      ['白天我去上班的时候，它常常在椅子上睡觉。', 'Báitiān wǒ qù shàngbān de shíhou, tā chángcháng zài yǐzi shang shuìjiào.', 'Ban ngày tôi đi làm thì nó hay ngủ trên ghế.'],
      ['晚上我一开门回家，它就马上跑过来迎接我。', 'Wǎnshang wǒ yì kāimén huí jiā, tā jiù mǎshàng pǎo guòlai yíngjiē wǒ.', 'Tối tôi vừa mở cửa về nhà, nó lập tức chạy ra đón.'],
      ['小黑最喜欢吃鱼，但是绝对不喝牛奶。', 'Xiǎohēi zuì xǐhuan chī yú, dànshì juéduì bù hē niúnǎi.', 'Tiểu Hắc thích ăn cá nhất nhưng tuyệt đối không uống sữa.'],
      ['虽然照顾它要花一点儿时间，但它让我的家非常温暖。', 'Suīrán zhàogù tā yào huā yìdiǎnr shíjiān, dàn tā ràng wǒ de jiā fēicháng wēnnuǎn.', 'Tuy chăm nó tốn chút thời gian nhưng nó làm nhà tôi rất ấm áp.']
    ], qs: [
      ['Tiểu Hắc gọi chủ dậy lúc mấy giờ?', '7 giờ sáng', '6 giờ sáng', '9 giờ sáng', 'Câu 3: 每天早上七点叫我起床.'],
      ['Tiểu Hắc thích ăn gì và KHÔNG uống gì?', 'Thích ăn cá, không uống sữa', 'Thích uống sữa, không ăn cá', 'Thích ăn táo', 'Câu 7: 最喜欢吃鱼，绝对不喝牛奶.'],
      ['Ban ngày lúc chủ đi làm, Tiểu Hắc hay làm gì?', 'Ngủ trên ghế', 'Chạy ra công viên', 'Xem ti vi', 'Câu 5: 常常在椅子上睡觉.']
    ]}
  ];

  /* ==========================================================================
     GIAI ĐOẠN 3C: GÓI GIAO TIẾP SINH TỒN (8 CHỦ ĐỀ · 64 CÂU VÀNG THỰC DỤNG)
     ========================================================================== */
  const SURVIVAL_PHRASES = [
    { cat: '1. Sân bay & Nhập cảnh', items: [
      ['你好，这是我的护照。', 'Nǐ hǎo, zhè shì wǒ de hùzhào.', 'Chào bạn, đây là hộ chiếu của tôi.'],
      ['我来中国旅游，住五天。', 'Wǒ lái Zhōngguó lǚyóu, zhù wǔ tiān.', 'Tôi đến Trung Quốc du lịch, ở 5 ngày.'],
      ['请问，登机口在哪儿？', 'Qǐngwèn, dēngjīkǒu zài nǎr?', 'Xin hỏi cổng lên máy bay ở đâu?'],
      ['请问，在哪儿拿行李？', 'Qǐngwèn, zài nǎr ná xíngli?', 'Xin hỏi lấy hành lý ở đâu?'],
      ['我的行李不见了，请帮帮我。', 'Wǒ de xíngli bújiàn le, qǐng bāngbang wǒ.', 'Hành lý tôi bị thất lạc rồi, xin giúp tôi.'],
      ['请问，去市中心坐哪路车？', 'Qǐngwèn, qù shìzhōngxīn zuò nǎ lù chē?', 'Xin hỏi đi trung tâm thành phố đi xe tuyến nào?'],
      ['请问，这儿可以换钱吗？', 'Qǐngwèn, zhèr kěyǐ huànqián ma?', 'Xin hỏi ở đây đổi tiền được không?'],
      ['洗手间在哪儿？', 'Xǐshǒujiān zài nǎr?', 'Nhà vệ sinh ở đâu ạ?']
    ]},
    { cat: '2. Nhà hàng & Trà sữa', items: [
      ['服务员，请给我菜单。', 'Fúwùyuán, qǐng gěi wǒ càidān.', 'Phục vụ ơi, cho tôi xin thực đơn.'],
      ['请问，有什么推荐的菜？', 'Qǐngwèn, yǒu shénme tuījiàn de cài?', 'Xin hỏi quán có món nào ngon gợi ý không?'],
      ['不要太辣，微辣就可以。', 'Bú yào tài là, wēilà jiù kěyǐ.', 'Đừng cay quá, cay nhẹ là được.'],
      ['请不要放香菜。', 'Qǐng bú yào fàng xiāngcài.', 'Xin đừng cho rau mùi.'],
      ['少冰，半糖，谢谢！', 'Shǎo bīng, bàn táng, xièxie!', 'Ít đá, nửa đường, cảm ơn!'],
      ['在这儿吃还是打包？——打包。', 'Zài zhèr chī háishi dǎbāo? — Dǎbāo.', 'Ăn tại chỗ hay mang về? — Mang về ạ.'],
      ['服务员，买单！', 'Fúwùyuán, mǎidān!', 'Phục vụ ơi, tính tiền!'],
      ['可以用微信或者支付宝吗？', 'Kěyǐ yòng Wēixìn huòzhě Zhīfùbǎo ma?', 'Thanh toán bằng WeChat hay Alipay được không?']
    ]},
    { cat: '3. Mua sắm & Mặc cả', items: [
      ['我先随便看看，谢谢。', 'Wǒ xiān suíbiàn kànkan, xièxie.', 'Tôi xem qua một chút trước nhé, cảm ơn.'],
      ['请问，这个多少钱？', 'Qǐngwèn, zhège duōshao qián?', 'Xin hỏi cái này bao nhiêu tiền?'],
      ['我可以试一下吗？', 'Wǒ kěyǐ shì yíxià ma?', 'Tôi thử một chút được không?'],
      ['有别的颜色吗？', 'Yǒu biéde yánsè ma?', 'Có màu khác không?'],
      ['有大一点儿的号吗？', 'Yǒu dà yìdiǎnr de hào ma?', 'Có cỡ lớn hơn một chút không?'],
      ['太贵了，能便宜一点儿吗？', 'Tài guì le, néng piányi yìdiǎnr ma?', 'Đắt quá, bớt một chút được không?'],
      ['我要这个，请帮我包起来。', 'Wǒ yào zhège, qǐng bāng wǒ bāo qǐlai.', 'Tôi lấy cái này, gói giúp tôi nhé.'],
      ['请问可以退换吗？', 'Qǐngwèn kěyǐ tuìhuàn ma?', 'Xin hỏi có đổi trả được không?']
    ]},
    { cat: '4. Taxi & Tàu điện ngầm', items: [
      ['师傅，请去这个地址。', 'Shīfu, qǐng qù zhège dìzhǐ.', 'Bác tài ơi, chở cháu đến địa chỉ này.'],
      ['请问，到那儿大概要多久？', 'Qǐngwèn, dào nàr dàgài yào duōjiǔ?', 'Xin hỏi đến đó khoảng bao lâu?'],
      ['就在前面路口停一下。', 'Jiù zài qiánmiàn lùkǒu tíng yíxià.', 'Dừng ngay ở ngã tư phía trước nhé.'],
      ['请问，怎么买地铁票？', 'Qǐngwèn, zěnme mǎi dìtiěpiào?', 'Xin hỏi mua vé tàu điện ngầm thế nào?'],
      ['去火车站要换车吗？', 'Qù huǒchēzhàn yào huànchē ma?', 'Đi ga tàu hỏa có phải chuyển tuyến không?'],
      ['请问，这一站是哪儿？', 'Qǐngwèn, zhè yí zhàn shì nǎr?', 'Xin hỏi trạm này là ở đâu?'],
      ['不好意思，借过一下！', 'Bù hǎoyìsi, jièguò yíxià!', 'Ngại quá, cho tôi đi nhờ qua chút!'],
      ['请开慢一点儿，谢谢。', 'Qǐng kāi màn yìdiǎnr, xièxie.', 'Xin chạy chậm một chút, cảm ơn.']
    ]},
    { cat: '5. Khách sạn', items: [
      ['你好，我订了房间，想办入住。', 'Nǐ hǎo, wǒ dìng le fángjiān, xiǎng bàn rùzhù.', 'Chào bạn, tôi đã đặt phòng, muốn làm thủ tục nhận phòng.'],
      ['请问，无线网密码是多少？', 'Qǐngwèn, wúxiànwǎng mìmǎ shì duōshao?', 'Xin hỏi mật khẩu Wi-Fi là gì?'],
      ['房间里没有热水，能来看一下吗？', 'Fángjiān li méiyǒu rè shuǐ, néng lái kàn yíxià ma?', 'Phòng không có nước nóng, qua xem giúp được không?'],
      ['请问，可以寄放行李吗？', 'Qǐngwèn, kěyǐ jìfàng xíngli ma?', 'Xin hỏi có gửi hành lý tạm được không?'],
      ['我想办退房，这是房卡。', 'Wǒ xiǎng bàn tuìfáng, zhè shì fángkǎ.', 'Tôi muốn trả phòng, đây là thẻ phòng.'],
      ['请帮我多拿一床被子。', 'Qǐng bāng wǒ duō ná yì chuáng bèizi.', 'Lấy thêm giúp tôi một chiếc chăn.'],
      ['能帮我叫一辆出租车吗？', 'Néng bāng wǒ jiào yí liàng chūzūchē ma?', 'Gọi giúp tôi một chiếc taxi được không?'],
      ['房间很干净，住得很舒服！', 'Fángjiān hěn gānjìng, zhù de hěn shūfu!', 'Phòng rất sạch, ở rất thoải mái!']
    ]},
    { cat: '6. Bệnh viện & Khẩn cấp', items: [
      ['救命！请帮我叫警察！', 'Jiùmìng! Qǐng bāng wǒ jiào jǐngchá!', 'Cứu với! Gọi cảnh sát giúp tôi!'],
      ['我迷路了，请问怎么回宾馆？', 'Wǒ mílù le, qǐngwèn zěnme huí bīnguǎn?', 'Tôi bị lạc đường rồi, hỏi về khách sạn đi đường nào?'],
      ['我的手机丢了。', 'Wǒ de shǒujī diū le.', 'Điện thoại của tôi bị mất rồi.'],
      ['我头疼，也有点儿发烧。', 'Wǒ tóuténg, yě yǒudiǎnr fāshāo.', 'Tôi đau đầu và cũng hơi sốt.'],
      ['我肚子疼，想去医院。', 'Wǒ dùzi téng, xiǎng qù yīyuàn.', 'Tôi đau bụng, muốn đi bệnh viện.'],
      ['请问，附近有药店吗？', 'Qǐngwèn, fùjìn yǒu yàodiàn ma?', 'Xin hỏi gần đây có hiệu thuốc không?'],
      ['我对海鲜过敏。', 'Wǒ duì hǎixiān guòmǐn.', 'Tôi bị dị ứng hải sản.'],
      ['请说慢一点儿，我听不懂。', 'Qǐng shuō màn yìdiǎnr, wǒ tīng bù dǒng.', 'Xin nói chậm một chút, tôi không nghe hiểu.']
    ]},
    { cat: '7. Kết bạn & WeChat', items: [
      ['很高兴认识你！', 'Hěn gāoxìng rènshi nǐ!', 'Rất vui được quen biết bạn!'],
      ['我们可以加个微信吗？', 'Wǒmen kěyǐ jiā ge Wēixìn ma?', 'Chúng mình kết bạn WeChat nhé?'],
      ['你有空的时候一起喝咖啡吧！', 'Nǐ yǒukòng de shíhou yìqǐ hē kāfēi ba!', 'Khi nào rảnh cùng đi uống cà phê nhé!'],
      ['不好意思，让你久等了！', 'Bù hǎoyìsi, ràng nǐ jiǔděng le!', 'Ngại quá, để bạn đợi lâu rồi!'],
      ['真棒！太厉害了！', 'Zhēn bàng! Tài lìhai le!', 'Tuyệt quá! Giỏi quá đi mất!'],
      ['不好意思，我刚才没看到消息。', 'Bù hǎoyìsi, wǒ gāngcái méi kàndào xiāoxi.', 'Xin lỗi, vừa nãy mình không thấy tin nhắn.'],
      ['祝你周末愉快！', 'Zhù nǐ zhōumò yúkuài!', 'Chúc bạn cuối tuần vui vẻ!'],
      ['保持联系，路上小心！', 'Bǎochí liánxì, lùshang xiǎoxīn!', 'Giữ liên lạc nhé, đi đường cẩn thận!']
    ]},
    { cat: '8. Công việc & Đối tác cơ bản', items: [
      ['您好，这是我的名片。', 'Nín hǎo, zhè shì wǒ de míngpiàn.', 'Chào anh/chị, đây là danh thiếp của tôi.'],
      ['请问，怎么称呼您？', 'Qǐngwèn, zěnme chēnghu nín?', 'Xin hỏi quý danh của anh/chị là gì?'],
      ['好的，收到，我马上处理。', 'Hǎo de, shōudào, wǒ mǎshàng chǔlǐ.', 'Vâng, đã nhận, tôi xử lý ngay.'],
      ['不好意思，打扰您一下。', 'Bù hǎoyìsi, dǎrǎo nín yíxià.', 'Xin lỗi, làm phiền anh/chị một chút.'],
      ['这个问题我们需要再确认一下。', 'Zhège wèntí wǒmen xūyào zài quèrèn yíxià.', 'Vấn đề này chúng ta cần xác nhận lại một chút.'],
      ['请问，明天上午十点方便开会吗？', 'Qǐngwèn, míngtiān shàngwǔ shí diǎn fāngbiàn kāihuì ma?', 'Xin hỏi 10h sáng mai có tiện họp không?'],
      ['感谢您的支持与合作！', 'Gǎnxiè nín de zhīchí yǔ hézuò!', 'Cảm ơn sự ủng hộ và hợp tác của anh/chị!'],
      ['辛苦了，早点儿休息！', 'Xīnkǔ le, zǎodiǎnr xiūxi!', 'Vất vả rồi, nghỉ ngơi sớm nhé!']
    ]}
  ];

  /* ==========================================================================
     GIAI ĐOẠN 3D: TÍNH TOÁN BẢNG NĂNG LỰC 6 TRỤ CỘT & CHỈ SỐ SẴN SÀNG THI HSK
     ========================================================================== */
  function computeReadiness(S, D, Ped) {
    const calcFor = lv => {
      const ws = D.words.filter(w => lv === 1 ? w.lv === 1 : true);
      const learnedW = ws.filter(w => S.srs && S.srs[w.id]).length;
      const vocabPct = Math.round(learnedW * 100 / Math.max(1, ws.length));

      const gs = D.grammar.map((g, i) => ({ g, i })).filter(x => lv === 1 ? x.g.lv === 1 : true);
      const gramDone = gs.filter(x => (S.gram && S.gram[x.i]) || (S.gramDrill && S.gramDrill[x.i] >= 5)).length;
      const gramPct = Math.round(gramDone * 100 / Math.max(1, gs.length));

      const chars = [...new Set(ws.flatMap(w => [...w.h].filter(c => /\p{Script=Han}/u.test(c))))];
      const wrDone = chars.filter(c => S.wr && S.wr[c]).length;
      const transDone = Object.keys(S.transDone || {}).length;
      const writePct = Math.min(100, Math.round((wrDone / Math.max(1, chars.length)) * 65 + Math.min(1, transDone / (lv === 1 ? 10 : 20)) * 35));

      const tests = (S.tests || []).filter(t => t.lv === lv);
      const bestNghe = tests.length ? Math.max(...tests.map(t => Number(t.ng) || 0)) : 0;
      const bestDoc = tests.length ? Math.max(...tests.map(t => Number(t.dc) || 0)) : 0;
      const clozeDone = S.clozeOk || 0;
      const readDone = Object.keys(S.readDone || {}).length;
      const wkDone = Object.values((S.weekLessons && S.weekLessons.done) || {}).filter(Boolean).length;
      const wkTarget = lv === 1 ? 28 : 56;

      const listenPct = Math.min(100, Math.round(Math.max(bestNghe, Math.min(80, (wkDone / wkTarget) * 55 + clozeDone * 3))));
      const readPct = Math.min(100, Math.round(Math.max(bestDoc, Math.min(85, (wkDone / wkTarget) * 45 + readDone * 4))));

      const rpAvgList = Object.values(S.rpBest || {});
      const rpAvg = rpAvgList.length ? rpAvgList.reduce((a, b) => a + b, 0) / rpAvgList.length : 0;
      const speakPct = Math.min(100, Math.round(Math.min(60, (wkDone / wkTarget) * 50) + (rpAvg ? rpAvg * 0.45 : Math.min(40, (S.pronHits || 0) * 5))));

      const overall = Math.round(vocabPct * 0.25 + gramPct * 0.18 + listenPct * 0.2 + readPct * 0.17 + speakPct * 0.1 + writePct * 0.1);

      const gaps = [];
      if (vocabPct < 80) gaps.push(`cần nạp thêm ${ws.length - learnedW} từ vựng (vào Học theo tuần / Thẻ nhớ)`);
      if (gramPct < 70) gaps.push(`luyện thêm ${gs.length - gramDone} chủ điểm trong Phòng luyện Ngữ pháp`);
      if (bestNghe < 70) gaps.push('luyện thêm Nghe điền khuyết 3 tốc độ & làm 1 đề Thi thử');
      if (speakPct < 60) gaps.push('thử 1–2 bài Chấm hội thoại (Đóng vai) để tăng phản xạ nói');
      if (writePct < 50) gaps.push('luyện thêm Dịch & Viết câu Việt → Trung');

      return {
        lv, overall,
        pillars: [
          { name: 'Từ vựng', pct: vocabPct, sub: `${learnedW}/${ws.length} từ`, go: 'the-nho' },
          { name: 'Ngữ pháp', pct: gramPct, sub: `${gramDone}/${gs.length} chủ điểm`, go: 'ngu-phap' },
          { name: 'Nghe hiểu', pct: listenPct, sub: bestNghe ? `Cao nhất ${bestNghe}/100` : `${clozeDone} câu Cloze`, go: 'luyen-tap' },
          { name: 'Đọc hiểu', pct: readPct, sub: bestDoc ? `Cao nhất ${bestDoc}/100` : `${readDone} bài đọc`, go: 'doc-ngan' },
          { name: 'Nói & Phát âm', pct: speakPct, sub: rpAvgList.length ? `${rpAvgList.length} bài chấm nói` : 'Chưa chấm hội thoại', go: 'hoi-thoai' },
          { name: 'Viết nét & Câu', pct: writePct, sub: `${wrDone} chữ · ${transDone} câu dịch`, go: 'luyen-viet' }
        ],
        tip: overall >= 80
          ? `Bạn đã sẵn sàng rất tốt cho kỳ thi HSK ${lv}! Hãy làm 1–2 đề Thi thử ở chế độ phòng thi nghiêm ngặt để chốt điểm >160/200.`
          : `Gợi ý ưu tiên để đạt chuẩn HSK ${lv}: ${gaps.slice(0, 2).join('; ')}.`
      };
    };
    return { hsk1: calcFor(1), hsk2: calcFor(2) };
  }

  // Gộp tự động ngân hàng mở rộng vào HSKPedagogy / HSKPedagogyV2 / HSKDATA khi nạp
  if (window.HSKPedagogy) {
    window.HSKPedagogy.LISTEN_DIALOG_BANK.push(...EXTRA_LISTEN_DIALOG);
    window.HSKPedagogy.STAR_BANK.push(...EXTRA_STAR);
    window.HSKPedagogy.READERS.push(...EXTRA_LONG_READERS);
  }
  if (window.HSKPedagogyV2) {
    window.HSKPedagogyV2.WORD_BANK_BLOCKS.push(...EXTRA_WORD_BANKS);
  }

  return {
    EXTRA_LISTEN_DIALOG, EXTRA_STAR, EXTRA_WORD_BANKS,
    buildExtraWordPacks, buildGrammarDrill,
    PHONETIC_FAMILIES, TRANSLATION_TASKS, SANDHI_SENTENCES, FREE_TALK_SCENES, callFreeTalkAI,
    EXTRA_LONG_DIALOGUES, EXTRA_LONG_READERS, SURVIVAL_PHRASES, computeReadiness
  };
})();
