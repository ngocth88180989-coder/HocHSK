/* Dữ liệu bổ sung: nhập môn, ví dụ, ngữ pháp mở rộng, bảng ghép vần */
window.HSKDATA2 = (function () {
  const SYL = {"ai":["埃","皑","蔼","爱"],"ba":["八","拔","靶","爸"],"ben":["奔",null,"本","笨"],"bu":[null,null,"捕","不"],"cai":["猜","裁","睬","菜"],"cha":["插","茶",null,"岔"],"chi":["吃","持","耻","赤"],"da":["搭","达","打","大"],"dian":["颠",null,"点","电"],"dou":["都",null,"抖","豆"],"du":["督","读","堵","杜"],"duo":["多","夺","躲","跺"],"er":[null,"儿","耳","二"],"ge":["歌","阁","葛","个"],"gou":["钩",null,"狗","垢"],"hao":[null,"壕","好","号"],"he":["喝","和",null,"赫"],"hen":[null,"痕","很","恨"],"hui":["灰","回","毁","会"],"ji":["机","吉","几","迹"],"jia":["家","荚","甲","稼"],"jiao":["蕉","嚼","搅","叫"],"jiu":["揪",null,"九","就"],"kai":["开",null,"凯",null],"kan":["刊",null,"坎","看"],"kuai":[null,null,null,"块"],"lai":[null,"来",null,"赖"],"leng":[null,"楞","冷",null],"li":["哩","离","里","莉"],"ling":[null,"零","岭","另"],"liu":["溜","琉","柳","六"],"mai":[null,"埋","买","卖"],"mao":["猫","茅","铆","茂"],"mei":[null,"没","每","妹"],"na":[null,"拿","哪","那"],"neng":[null,"能",null,null],"ni":["妮","霓","你","匿"],"nian":["拈","年","碾","念"],"qi":["七","棋","起","气"],"qian":["千","钱","遣","欠"],"qing":["青","晴","请","庆"],"qu":["区","渠","取","去"],"re":[null,null,"惹","热"],"ren":[null,"人","忍","认"],"ri":[null,null,null,"日"],"san":["三",null,"伞","散"],"shang":["商",null,"赏","上"],"shao":["烧","勺","少","绍"],"shei":[null,"谁",null,null],"shi":["师","十","始","是"],"shu":["书","赎","薯","述"],"shui":[null,"谁","水","睡"],"shuo":["说",null,null,"朔"],"si":["司",null,"死","四"],"sui":["虽","随","髓","岁"],"ta":["他",null,"塔","挞"],"tai":["胎","抬",null,"太"],"ting":["听","廷","挺",null],"wei":["威","韦","苇","喂"],"wo":["蜗",null,"我","卧"],"wu":["巫","芜","五","务"],"xia":["瞎","匣",null,"下"],"xiang":["厢","翔","想","项"],"xiao":["萧","淆","小","笑"],"xie":["些","鞋","写","谢"],"yi":["一","宜","以","意"],"you":["幽","游","有","右"],"yue":["曰",null,null,"月"],"zai":["栽",null,"宰","在"],"zhe":["遮","哲","者","这"],"zhu":["珠","逐","煮","住"],"zi":["咨",null,"子","字"],"zuo":[null,"昨","左","坐"],"bai":[null,"白","百","败"],"bi":["逼","鼻","比","碧"],"bie":["鳖","别","瘪",null],"chang":["昌","长","敞","唱"],"chu":["出","橱","楚","矗"],"chuan":["穿","椽","喘","串"],"ci":["疵","茨","此","次"],"cong":["聪","从",null,null],"cuo":["磋",null,null,"错"],"dao":["刀",null,"捣","到"],"deng":["灯",null,"等","瞪"],"dong":["东",null,"懂","动"],"dui":["堆",null,null,"对"],"gao":["高",null,"搞","告"],"gei":[null,null,"给",null],"gui":["瑰",null,"轨","贵"],"hai":["咳","还","海","氦"],"hei":["黑",null,null,null],"hong":["轰","红","哄",null],"jian":["歼",null,"茧","件"],"jin":["今",null,"紧","进"],"ke":["柯","壳","渴","课"],"lei":[null,"雷","蕾","累"],"liang":[null,"粮","两","亮"],"lu":[null,"芦","掳","路"],"man":[null,"馒","满","慢"],"mang":[null,"忙","莽",null],"men":["闷","门",null,null],"nan":[null,"男",null,null],"nin":[null,"您",null,null],"nü":[null,null,"女",null],"piao":["飘","瓢",null,"票"],"rang":[null,"瓤","壤","让"],"song":["松",null,"耸","送"],"ti":["踢","题","体","替"],"wai":["歪",null,null,"外"],"wan":["豌","完","晚","腕"],"wang":["汪","王","往","望"],"wen":["瘟","蚊","吻","问"],"xi":["西","习","洗","隙"],"xin":["新",null,null,"衅"],"xing":["星","刑","醒","姓"],"xue":["靴","学","雪","血"],"yao":["邀","瑶","咬","药"],"ye":["椰","爷","也","页"],"yin":["阴","吟","尹","印"],"yu":["迂","鱼","屿","玉"],"yuan":["鸳","元","远","院"],"zhang":["张",null,"掌","丈"],"zhao":["招",null,"找","赵"],"zhen":["真",null,"枕","震"],"zou":["邹",null,"走","奏"],"zui":[null,null,"嘴","最"],"bei":["杯",null,"北","备"],"jing":["京",null,"井","静"],"zu":["租","足","祖",null],"hua":["花","猾",null,"话"],"nao":[null,"挠","脑","闹"],"ying":["英","迎","影","硬"],"fan":["藩","樊","反","饭"],"fei":["飞","肥","匪","吠"],"zhong":["钟",null,"肿","仲"],"gong":["工",null,"巩","贡"],"han":["酣","邯","喊","汉"],"hou":[null,"喉","吼","后"],"mian":[null,"棉","冕","面"],"huo":["豁","活","火","获"],"zhan":["瞻",null,"盏","站"],"tian":["天","田","舔",null],"lao":["捞","劳","老","酪"],"ma":["妈","麻","玛","骂"],"guan":["关",null,"馆","罐"],"mi":["眯","醚","米","觅"],"ming":[null,"明",null,"命"],"peng":["砰","朋","捧","碰"],"guo":["锅","国","果","过"],"huan":["欢","环","缓","换"],"xian":["先","咸","显","现"],"sheng":["生","绳","省","剩"],"jie":["接","截","姐","介"],"zen":[null,null,"怎",null],"yang":["殃","杨","氧","样"],"zhuo":["桌","卓",null,null],"bang":["帮",null,"绑","棒"],"bao":["苞","雹","保","报"],"zhi":["芝","职","纸","志"],"bin":["宾",null,null,"摈"],"lan":[null,"篮","揽","烂"],"qiu":["秋","球",null,null],"di":["堤","迪","抵","第"],"fang":["芳","房","仿","放"],"su":["酥","俗",null,"诉"],"dan":["耽",null,"胆","蛋"],"kao":[null,null,"考","靠"],"lü":[null,"驴","旅","虑"],"niu":[null,"牛","扭",null],"nai":[null,null,"奶","耐"],"chuang":["疮","床","闯","创"],"ban":["班",null,"板","扮"],"shen":["身","神","审","肾"],"bing":["兵",null,"柄","病"],"shou":["收",null,"手","寿"],"biao":["标",null,"表",null],"ran":[null,"然","冉",null],"gua":["瓜",null,"剐","挂"],"yan":["焉","颜","眼","艳"],"rou":[null,"揉",null,"肉"],"suo":["蓑",null,"所",null],"yong":["拥",null,"泳","用"],"yun":["晕","耘","陨","运"],"zao":["遭","凿","早","躁"],"zhun":["谆",null,"准",null],"an":["鞍",null,"俺","按"],"ang":["肮","昂",null,"盎"],"ao":["凹","敖","袄","傲"],"beng":["崩","甭",null,"泵"],"bian":["鞭",null,"贬","变"],"bo":["玻","博",null,null],"ca":["擦",null,null,null],"can":["餐","蚕","惨","灿"],"cang":["苍","藏",null,null],"cao":["操","槽","草",null],"ce":[null,null,null,"厕"],"ceng":[null,"层",null,"蹭"],"chai":["拆","柴",null,null],"chan":["搀","蝉","铲","颤"],"chao":["超","潮","炒",null],"che":["车",null,"扯","撤"],"chen":["郴","臣",null,"趁"],"cheng":["撑","城","逞","秤"],"chong":["充","虫","宠",null],"chou":["抽","酬","瞅","臭"],"chui":["吹","捶",null,null],"chun":["春","醇","蠢",null],"chuo":["戳",null,null,"绰"],"cou":[null,null,null,"凑"],"cu":["粗",null,null,"醋"],"cuan":["蹿","攒",null,"窜"],"cui":["摧",null,null,"脆"],"cun":["村","存",null,"寸"],"dai":["呆",null,"歹","戴"],"dang":["当",null,"党","荡"],"de":[null,"德",null,null],"diao":["碉",null,null,"掉"],"die":["跌","碟",null,null],"ding":["盯",null,"顶","锭"],"diu":["丢",null,null,null],"duan":["端",null,"短","锻"],"dun":["墩",null,null,"钝"],"e":[null,"峨",null,"厄"],"en":["恩",null,null,null],"fa":["发","罚","法","珐"],"fen":["芬","坟","粉","奋"],"feng":["丰","逢","讽","奉"],"fu":["敷","扶","甫","赴"],"ga":[null,"噶","嘎",null],"gai":["该",null,"改","概"],"gan":["甘",null,"赶","赣"],"gang":["冈",null,"岗","杠"],"gen":["根",null,null,null],"geng":["耕",null,"埂","更"],"gu":["辜",null,"鼓","故"],"guai":["乖",null,"拐","怪"],"guang":["光",null,"广","逛"],"gun":[null,null,"辊","棍"],"hang":["夯","杭",null,null],"heng":["哼","衡",null,null],"hu":["呼","瑚","虎","护"],"huai":[null,"槐",null,"坏"],"huang":["荒","黄","幌","晃"],"hun":["荤","魂",null,"混"],"jiang":["僵",null,"蒋","匠"],"jiong":[null,null,"炯",null],"ju":["鞠","菊","矩","聚"],"juan":["捐",null,null,"倦"],"jue":["撅","攫",null,"倔"],"jun":["均",null,null,"峻"],"ka":["喀",null,"卡",null],"kang":["康","扛",null,"抗"],"ken":[null,null,"肯",null],"keng":["坑",null,null,null],"kong":["空",null,"恐","控"],"kou":["抠",null,"口","扣"],"ku":["枯",null,"苦","酷"],"kua":["夸",null,"垮","跨"],"kuan":["宽",null,"款",null],"kuang":["匡","狂",null,"框"],"kui":["亏","葵","傀","馈"],"kun":["坤",null,"捆","困"],"kuo":[null,null,null,"扩"],"la":["垃",null,null,"辣"],"lang":[null,"琅","朗","浪"],"lian":[null,"联","敛","链"],"liao":[null,"聊","了","撂"],"lie":[null,null,null,"列"],"lin":["拎","琳","凛","赁"],"long":[null,"龙","垄",null],"lou":[null,"楼","篓","漏"],"luan":[null,"峦","卵","乱"],"lüe":[null,null,null,"掠"],"lun":["抡","轮",null,"论"],"luo":[null,"萝","裸","洛"],"meng":[null,"萌","锰","梦"],"miao":[null,"苗","藐","庙"],"mie":[null,null,null,"蔑"],"min":[null,"民","抿",null],"miu":[null,null,null,"谬"],"mo":["摸","摹","抹","末"],"mou":[null,"谋","某",null],"mu":[null,null,"拇","墓"],"nei":[null,null,"馁","内"],"nen":[null,null,null,"嫩"],"niang":[null,"娘",null,"酿"],"niao":[null,null,"鸟","尿"],"nie":["捏",null,null,"聂"],"ning":[null,"柠","拧","泞"],"nong":[null,"脓",null,"弄"],"nu":[null,"奴","努","怒"],"nuan":[null,null,"暖",null],"nüe":[null,null,null,"虐"],"nuo":[null,"挪",null,"懦"],"ou":["欧",null,"藕",null],"pa":["啪","爬",null,"帕"],"pai":["拍","牌",null,"湃"],"pan":["攀","盘",null,"盼"],"pang":["乓","庞","耪","胖"],"pao":["抛","咆","跑","炮"],"pei":["呸","培",null,"配"],"pen":["喷","盆",null,null],"pi":["坯","琵","匹","僻"],"pian":["篇",null,null,"骗"],"pie":["瞥",null,"撇",null],"pin":["拼","贫","品","聘"],"ping":["乒","坪",null,null],"po":["坡","婆",null,"破"],"pou":["剖",null,null,null],"pu":["扑","莆","圃","铺"],"qia":["掐",null,null,"恰"],"qiang":["枪","墙","抢","呛"],"qiao":["橇","桥","巧","撬"],"qie":[null,"茄","且","怯"],"qin":["钦","秦","寝","沁"],"qiong":[null,"琼",null,null],"quan":["圈","颧","犬","劝"],"que":["缺","瘸",null,"却"],"qun":[null,"裙",null,null],"rao":[null,"饶","扰","绕"],"reng":["扔","仍",null,null],"rong":[null,"戎","冗",null],"ru":[null,"茹","辱","入"],"ruan":[null,null,"软",null],"rui":[null,null,"蕊","瑞"],"run":[null,null,null,"闰"],"ruo":[null,null,null,"弱"],"sa":["撒",null,"洒","萨"],"sai":["腮",null,null,"赛"],"sang":["桑",null,"嗓","丧"],"sao":["搔",null,"嫂",null],"se":[null,null,null,"瑟"],"sen":["森",null,null,null],"seng":["僧",null,null,null],"sha":["砂","啥","傻","煞"],"shai":["筛",null,null,"晒"],"shan":["珊",null,"闪","擅"],"she":["奢","舌",null,"赦"],"shua":["刷",null,"耍",null],"shuai":["摔",null,"甩","帅"],"shuan":["栓",null,null,null],"shuang":["霜",null,"爽",null],"shun":[null,null,"吮","瞬"],"sou":["搜",null,"擞","嗽"],"suan":["酸",null,null,"蒜"],"sun":["孙",null,"损",null],"tan":["坍","坛","坦","碳"],"tang":["汤","塘","躺","烫"],"tao":["掏","萄","讨","套"],"te":[null,null,null,"特"],"teng":[null,"藤",null,null],"tiao":["挑","迢",null,"眺"],"tie":["贴",null,"铁",null],"tong":["通","桐","桶","痛"],"tou":["偷","投",null,"透"],"tu":["凸","图","土","兔"],"tuan":["湍","团",null,null],"tui":["推","颓","腿","蜕"],"tun":["吞","臀",null,null],"tuo":["拖","鸵","椭","唾"],"wa":["挖","娃","瓦","袜"],"weng":["嗡",null,null,"瓮"],"xiong":["兄","雄",null,null],"xiu":["修",null,"朽","嗅"],"xu":["墟","徐","许","蓄"],"xuan":["轩","悬","选","眩"],"xun":["勋","循",null,"驯"],"ya":["押","芽","雅","亚"],"za":["匝","砸","咋",null],"zan":[null,"咱","攒","暂"],"zang":["赃",null,null,"葬"],"ze":[null,"则",null,null],"zei":[null,"贼",null,null],"zeng":["增",null,null,"赠"],"zha":["渣","札","眨","榨"],"zhai":["摘","宅","窄","债"],"zheng":["蒸",null,"整","政"],"zhou":["舟","轴","肘","咒"],"zhua":["抓",null,"爪",null],"zhuan":["专",null,"转","撰"],"zhuang":["桩",null,null,"撞"],"zhui":["锥",null,null,"赘"],"zong":["鬃",null,"总","纵"],"zuan":[null,null,"纂","钻"],"zun":["尊",null,null,null],"le":[null,null,null,"乐"],"a":["阿",null,null,null],"chuai":["揣",null,null,null],"fo":[null,"佛",null,null],"fou":[null,null,"否",null],"ha":["哈","蛤",null,null],"lia":[null,null,"俩",null],"nang":[null,"囊",null,null],"o":[null,null,null,"哦"],"yo":["哟",null,null,null],"zhuai":[null,null,null,"拽"]};

  // ví dụ bổ sung cho các từ chưa có câu: chữ | pinyin | nghĩa
  const EXTRA = `老师读，我们听。|Lǎoshī dú, wǒmen tīng.|Thầy đọc, chúng tôi nghe.
对不起，我不认识他。|Duìbuqǐ, wǒ bú rènshi tā.|Xin lỗi, tôi không quen anh ấy.
我们去饭店吃饭吧。|Wǒmen qù fàndiàn chī fàn ba.|Chúng ta đi nhà hàng ăn cơm nhé.
我喜欢狗，不喜欢猫。|Wǒ xǐhuan gǒu, bù xǐhuan māo.|Tôi thích chó, không thích mèo.
猫在椅子上。|Māo zài yǐzi shang.|Con mèo ở trên ghế.
你看见我的书了吗？|Nǐ kànjiàn wǒ de shū le ma?|Bạn có thấy sách của tôi không?
今年是二零二六年。|Jīnnián shì èr líng èr liù nián.|Năm nay là năm 2026.
没关系，我们明天再去。|Méi guānxi, wǒmen míngtiān zài qù.|Không sao, mai chúng ta lại đi.
你的杯子在那儿。|Nǐ de bēizi zài nàr.|Cốc của bạn ở đằng kia.
明天你能来吗？|Míngtiān nǐ néng lái ma?|Mai bạn đến được không?
学校前面有一个商店。|Xuéxiào qiánmiàn yǒu yí ge shāngdiàn.|Phía trước trường có một cửa hàng.
我上午去医院。|Wǒ shàngwǔ qù yīyuàn.|Buổi sáng tôi đi bệnh viện.
我晚上十一点睡觉。|Wǒ wǎnshang shíyī diǎn shuìjiào.|Tôi đi ngủ lúc 11 giờ tối.
喂，你好！请问王老师在吗？|Wèi, nǐ hǎo! Qǐngwèn Wáng lǎoshī zài ma?|A lô, chào bạn! Xin hỏi thầy Vương có đó không?
李先生，你好！|Lǐ xiānsheng, nǐ hǎo!|Chào ông Lý!
这个杯子太小了。|Zhège bēizi tài xiǎo le.|Cái cốc này nhỏ quá.
小姐，这个多少钱？|Xiǎojiě, zhège duōshao qián?|Chị ơi, cái này bao nhiêu tiền?
老师，再见！|Lǎoshī, zàijiàn!|Em chào thầy ạ!
这件衣服三百块。|Zhè jiàn yīfu sānbǎi kuài.|Chiếc áo này 300 đồng.
谢谢你的帮助！|Xièxie nǐ de bāngzhù!|Cảm ơn sự giúp đỡ của bạn!
爸爸每天早上看报纸。|Bàba měitiān zǎoshang kàn bàozhǐ.|Sáng nào bố cũng đọc báo.
我们住在火车站旁边的宾馆。|Wǒmen zhù zài huǒchēzhàn pángbiān de bīnguǎn.|Chúng tôi ở khách sạn cạnh ga tàu.
这个电影很长。|Zhège diànyǐng hěn cháng.|Bộ phim này rất dài.
对不起，我写错了。|Duìbuqǐ, wǒ xiě cuò le.|Xin lỗi, tôi viết sai rồi.
大家好！|Dàjiā hǎo!|Chào mọi người!
这是我第一次来中国。|Zhè shì wǒ dì-yī cì lái Zhōngguó.|Đây là lần đầu tiên tôi đến Trung Quốc.
我的狗是黑色的。|Wǒ de gǒu shì hēisè de.|Con chó của tôi màu đen.
请回答我的问题。|Qǐng huídá wǒ de wèntí.|Hãy trả lời câu hỏi của tôi.
学生们都在教室里。|Xuéshengmen dōu zài jiàoshì li.|Học sinh đều ở trong lớp.
请进！|Qǐng jìn!|Mời vào!
我们八点开始上课。|Wǒmen bā diǎn kāishǐ shàngkè.|Tám giờ chúng tôi bắt đầu vào học.
明天可能会下雪。|Míngtiān kěnéng huì xià xuě.|Ngày mai có thể sẽ có tuyết.
我可以坐这儿吗？|Wǒ kěyǐ zuò zhèr ma?|Tôi ngồi đây được không?
我想去北京旅游。|Wǒ xiǎng qù Běijīng lǚyóu.|Tôi muốn đi du lịch Bắc Kinh.
这个商店卖什么？|Zhège shāngdiàn mài shénme?|Cửa hàng này bán gì?
请说慢一点儿。|Qǐng shuō màn yìdiǎnr.|Làm ơn nói chậm một chút.
你今天忙吗？|Nǐ jīntiān máng ma?|Hôm nay bạn có bận không?
我妹妹今年十岁。|Wǒ mèimei jīnnián shí suì.|Em gái tôi năm nay 10 tuổi.
我中午吃面条。|Wǒ zhōngwǔ chī miàntiáo.|Trưa tôi ăn mì.
那个男人是我的老师。|Nàge nánrén shì wǒ de lǎoshī.|Người đàn ông kia là thầy giáo tôi.
您好！您贵姓？|Nín hǎo! Nín guì xìng?|Chào ông/bà! Ông/bà họ gì ạ?
我每天早上喝牛奶。|Wǒ měitiān zǎoshang hē niúnǎi.|Sáng nào tôi cũng uống sữa.
我买了两张火车票。|Wǒ mǎi le liǎng zhāng huǒchēpiào.|Tôi đã mua hai vé tàu.
这个手机三千块。|Zhège shǒujī sānqiān kuài.|Cái điện thoại này 3000 đồng.
你的铅笔在桌子上。|Nǐ de qiānbǐ zài zhuōzi shang.|Bút chì của bạn ở trên bàn.
你身体怎么样？|Nǐ shēntǐ zěnmeyàng?|Sức khỏe bạn thế nào?
你明天有时间吗？|Nǐ míngtiān yǒu shíjiān ma?|Mai bạn có thời gian không?
我有一件事情要告诉你。|Wǒ yǒu yí jiàn shìqing yào gàosu nǐ.|Tôi có một việc muốn nói với bạn.
这块手表很贵。|Zhè kuài shǒubiǎo hěn guì.|Chiếc đồng hồ này rất đắt.
我送你一本书。|Wǒ sòng nǐ yì běn shū.|Tôi tặng bạn một quyển sách.
这是我的猫，它叫小白。|Zhè shì wǒ de māo, tā jiào Xiǎobái.|Đây là con mèo của tôi, nó tên Tiểu Bạch.
这个题我不会。|Zhège tí wǒ bú huì.|Câu này tôi không biết làm.
她很喜欢跳舞。|Tā hěn xǐhuan tiàowǔ.|Cô ấy rất thích nhảy múa.
往前走，就到了。|Wǎng qián zǒu, jiù dào le.|Đi về phía trước là tới.
我在洗衣服。|Wǒ zài xǐ yīfu.|Tôi đang giặt quần áo.
我每天学习两个小时汉语。|Wǒ měitiān xuéxí liǎng ge xiǎoshí Hànyǔ.|Mỗi ngày tôi học tiếng Hán hai tiếng.
她笑得很漂亮。|Tā xiào de hěn piàoliang.|Cô ấy cười rất đẹp.
这是我的新手机。|Zhè shì wǒ de xīn shǒujī.|Đây là điện thoại mới của tôi.
我也是越南人。|Wǒ yě shì Yuènánrén.|Tôi cũng là người Việt Nam.
这个字是什么意思？|Zhège zì shì shénme yìsi?|Chữ này nghĩa là gì?
你会游泳吗？|Nǐ huì yóuyǒng ma?|Bạn biết bơi không?
商店在学校的右边，医院在左边。|Shāngdiàn zài xuéxiào de yòubian, yīyuàn zài zuǒbian.|Cửa hàng ở bên phải trường, bệnh viện ở bên trái.
她丈夫是医生。|Tā zhàngfu shì yīshēng.|Chồng cô ấy là bác sĩ.
这个菜真好吃！|Zhège cài zhēn hǎochī!|Món này ngon thật!
你知道他在哪儿吗？|Nǐ zhīdào tā zài nǎr ma?|Bạn có biết anh ấy ở đâu không?
我在准备考试。|Wǒ zài zhǔnbèi kǎoshì.|Tôi đang chuẩn bị thi.
我的自行车是红色的。|Wǒ de zìxíngchē shì hóngsè de.|Xe đạp của tôi màu đỏ.`.trim().split('\n').map(r => r.split('|'));

  // ngữ pháp mở rộng, theo đúng thứ tự mảng grammar: so với tiếng Việt + lỗi hay gặp [sai, đúng, vì sao]
  const GX = [
    ['Giống “là” trong tiếng Việt, nhưng không dùng 是 trước tính từ.', [['我是很高兴。', '我很高兴。', 'Trước tính từ không dùng 是.']]],
    ['Giống thêm “không?”, “à?” vào cuối câu tiếng Việt.', [['你是学生不是吗？', '你是学生吗？', 'Chỉ cần thêm 吗 vào cuối câu trần thuật.']]],
    ['Giống tiếng Việt: từ để hỏi nằm đúng chỗ của thông tin (Bạn đi đâu? → 你去哪儿？).', [['你去哪儿吗？', '你去哪儿？', 'Câu đã có từ để hỏi thì không thêm 吗.']]],
    ['Giống tiếng Việt “Tôi khỏe”: không cần “là”.', [['我是忙。', '我很忙。', 'Không dùng 是 với tính từ; thêm 很 cho tự nhiên.']]],
    ['有 = có; phủ định duy nhất là 没有 = không có.', [['我不有钱。', '我没有钱。', '有 chỉ phủ định bằng 没.']]],
    ['Khác tiếng Việt: nơi chốn đứng TRƯỚC động từ. “Tôi học ở trường” → 我在学校学习.', [['我学习在学校。', '我在学校学习。', 'Cụm 在 + nơi chốn đặt trước động từ.']]],
    ['Ngược tiếng Việt: “sách của tôi” → 我的书 (tôi + của + sách).', [['书的我', '我的书', 'Người sở hữu đứng trước 的.']]],
    ['Giống “một quyển sách, ba con chó”, nhưng tiếng Trung bắt buộc có lượng từ.', [['三书', '三本书', 'Giữa số và danh từ phải có lượng từ.'], ['二个人', '两个人', 'Trước lượng từ dùng 两, không dùng 二.']]],
    ['Tiếng Việt hay nói “Tôi đi Bắc Kinh ngày mai”; tiếng Trung đặt thời gian trước động từ. Ngày tháng nói từ lớn đến nhỏ, ngược tiếng Việt.', [['我去北京明天。', '我明天去北京。', 'Thời gian không đứng cuối câu.']]],
    ['不 gần “không”, 没 gần “chưa / đã không”.', [['我昨天不去学校。', '我昨天没去学校。', 'Việc trong quá khứ dùng 没.']]],
    ['Gần “còn … thì sao?”.', [['我很好，你吗？', '我很好，你呢？', 'Hỏi ngược lại người khác dùng 呢.']]],
    ['Gần “đã … rồi”, nhưng 了 không phải dấu hiệu thì quá khứ: thói quen trong quá khứ không dùng 了.', [['我没去了。', '我没去。', 'Câu phủ định với 没 không dùng 了.']]],
    ['Tiếng Việt đều nói “biết, có thể, muốn”; tiếng Trung phân biệt rõ ba từ này.', [['我能说汉语一点儿。', '我会说一点儿汉语。', 'Kỹ năng học được dùng 会; 一点儿 đứng trước danh từ.']]],
    ['都 gần “đều”, 太…了 gần “… quá!”.', [['都我们是学生。', '我们都是学生。', '都 đứng sau chủ ngữ, trước động từ.']]],
    ['Giống “đi máy bay đến Bắc Kinh”, nhưng phương tiện đứng trước 去/来.', [['我去北京坐飞机。', '我坐飞机去北京。', 'Phương tiện đứng trước động từ chính.']]],
    ['Gần “… là … đấy”: “Tôi đến hôm qua đấy”.', [['我是昨天来了。', '我是昨天来的。', 'Trong 是…的 không dùng 了.']]],
    ['Gần “đang”.', [['我在吃饭了。', '我在吃饭呢。', 'Hành động đang diễn ra không dùng 了.']]],
    ['Gần “đã từng”.', [['我没去过了北京。', '我没去过北京。', 'Không dùng 了 cùng 没…过.']]],
    ['Gần “đang (để) …”, tả trạng thái còn lại sau hành động.', [['门开着了。', '门开着。', '着 tả trạng thái, không thêm 了.']]],
    ['Khác tiếng Việt “Anh ấy chạy nhanh”: phải có 得 nối động từ với lời đánh giá.', [['他跑很快。', '他跑得很快。', 'Đánh giá hành động cần 得.'], ['他说汉语得很好。', '他说汉语说得很好。', 'Có tân ngữ thì lặp lại động từ.']]],
    ['“A cao hơn B” → A 比 B 高: chữ “hơn” chuyển lên trước B.', [['我比他很高。', '我比他高。', 'Không dùng 很 trong câu so sánh với 比.']]],
    ['Gần “sắp … rồi”.', [['明天快要考试了。', '明天就要考试了。', 'Có thời gian cụ thể thì dùng 就要, không dùng 快要.']]],
    ['Giống “vì … nên …” của tiếng Việt.', [['因为下雨，我所以没去。', '因为下雨，所以我没去。', '所以 đứng đầu vế sau.']]],
    ['Giống “tuy … nhưng …”.', [['虽然很累，我很高兴。', '虽然很累，但是我很高兴。', 'Vế sau nên có 但是.']]],
    ['已经 ≈ “đã”, 还 ≈ “vẫn, còn”, 就 ≈ “đã (sớm)”, “thì”.', [['我已经吃饭。', '我已经吃饭了。', '已经 thường đi cùng 了 cuối câu.']]],
    ['Gần “đừng”.', [['不说话！', '别说话！', 'Khuyên hoặc cấm làm gì dùng 别 / 不要.']]],
    ['Trật tự giống hệt tiếng Việt: “Mẹ bảo tôi đi mua trứng”.', [['妈妈让去我买鸡蛋。', '妈妈让我去买鸡蛋。', 'Người được bảo đứng ngay sau 让.']]],
    ['离 ≈ “cách”, 从…到… ≈ “từ … đến …”.', [['我家从公司很近。', '我家离公司很近。', 'Nói khoảng cách dùng 离.']]],
    ['Gần “… thử”, “… một chút” trong tiếng Việt.', [['我介绍一下你我的朋友。', '我给你介绍一下我的朋友。', 'Người nhận đứng sau 给, trước động từ.']]],
    ['Giống “nghe hiểu, ăn xong, tìm thấy” của tiếng Việt.', [['我不听懂。', '我没听懂。', 'Kết quả chưa đạt được dùng 没.']]],
    ['“Đi hai lần” → 去过两次: số lần đứng sau động từ, như tiếng Việt.', [['我两次去过北京。', '我去过两次北京。', 'Số lần đứng sau động từ.']]],
    ['“Gọi điện cho bạn” → 给你打电话: cụm “cho ai” chuyển lên trước động từ.', [['我打电话你。', '我给你打电话。', '打电话 không nhận người làm tân ngữ; dùng 给 + người.']]]
  ];

  // phân biệt từ dễ nhầm
  const PAIRS = [
    { t: '二 và 两 (đều là “hai”)', rows: [['二 èr', 'Đếm số, số thứ tự, số có nhiều chữ số: 二、十二、第二、二月'], ['两 liǎng', 'Trước lượng từ: 两个人, 两本书, 两点 (2 giờ)']], ex: [['我有两个哥哥。', 'Wǒ yǒu liǎng ge gēge.', 'Tôi có hai anh trai.'], ['今天是二月十二号。', 'Jīntiān shì èr yuè shí\'èr hào.', 'Hôm nay là ngày 12 tháng 2.']] },
    { t: '不 và 没 (đều là “không”)', rows: [['不 bù', 'Hiện tại, tương lai, thói quen, ý muốn; phủ định 是, 会, 想, tính từ'], ['没 méi', 'Việc đã/chưa xảy ra; phủ định 有 (没有)']], ex: [['我不喝咖啡。', 'Wǒ bù hē kāfēi.', 'Tôi không uống cà phê (thói quen).'], ['我今天没喝咖啡。', 'Wǒ jīntiān méi hē kāfēi.', 'Hôm nay tôi chưa uống cà phê.']] },
    { t: '会, 能 và 可以 (đều là “có thể”)', rows: [['会 huì', 'Biết làm nhờ học tập: 会游泳, 会说汉语'], ['能 néng', 'Có khả năng hoặc điều kiện cho phép: 今天能来'], ['可以 kěyǐ', 'Được phép: 我可以进来吗？']], ex: [['我会游泳，但是今天不能游。', 'Wǒ huì yóuyǒng, dànshì jīntiān bù néng yóu.', 'Tôi biết bơi nhưng hôm nay không bơi được.'], ['我可以坐这儿吗？', 'Wǒ kěyǐ zuò zhèr ma?', 'Tôi ngồi đây được không?']] },
    { t: '想 và 要 (đều là “muốn”)', rows: [['想 xiǎng', 'Muốn, mong (nhẹ nhàng); còn có nghĩa “nhớ”'], ['要 yào', 'Muốn chắc chắn, yêu cầu; còn có nghĩa “cần, phải, sắp”']], ex: [['我想去中国旅游。', 'Wǒ xiǎng qù Zhōngguó lǚyóu.', 'Tôi muốn đi du lịch Trung Quốc.'], ['我要一杯咖啡。', 'Wǒ yào yì bēi kāfēi.', 'Tôi lấy một cốc cà phê.']] },
    { t: '再 và 还 (đều là “lại, nữa”)', rows: [['再 zài', 'Lặp lại việc CHƯA xảy ra: 明天再来'], ['还 hái', 'Vẫn, còn; hoặc thêm nữa: 还没吃, 还要一个']], ex: [['请再说一次。', 'Qǐng zài shuō yí cì.', 'Xin nói lại một lần nữa.'], ['他还在睡觉。', 'Tā hái zài shuìjiào.', 'Anh ấy vẫn đang ngủ.']] },
    { t: '的 và 得 (đều đọc là de)', rows: [['的', 'Đứng trước danh từ: 我的书, 漂亮的衣服'], ['得', 'Đứng sau động từ, trước lời đánh giá: 跑得很快']], ex: [['这是我的书。', 'Zhè shì wǒ de shū.', 'Đây là sách của tôi.'], ['他写得很好。', 'Tā xiě de hěn hǎo.', 'Anh ấy viết rất đẹp.']] },
    { t: '知道 và 认识 (đều là “biết”)', rows: [['知道 zhīdào', 'Biết một thông tin, sự việc'], ['认识 rènshi', 'Quen biết người, nhận ra chữ']], ex: [['我知道他的名字。', 'Wǒ zhīdào tā de míngzi.', 'Tôi biết tên anh ấy.'], ['我认识他。', 'Wǒ rènshi tā.', 'Tôi quen anh ấy.']] },
    { t: '几 và 多少 (đều là “bao nhiêu”)', rows: [['几 jǐ', 'Số nhỏ (thường dưới 10), phải có lượng từ: 几个人？'], ['多少 duōshao', 'Số bất kỳ, có thể bỏ lượng từ: 多少钱？']], ex: [['你有几个孩子？', 'Nǐ yǒu jǐ ge háizi?', 'Bạn có mấy con?'], ['你们学校有多少学生？', 'Nǐmen xuéxiào yǒu duōshao xuésheng?', 'Trường bạn có bao nhiêu học sinh?']] },
    { t: '点, 小时 và 分钟 (giờ, tiếng, phút)', rows: [['点 diǎn', 'Thời điểm: 三点 = lúc 3 giờ'], ['小时 xiǎoshí', 'Khoảng thời gian: 三个小时 = 3 tiếng'], ['分钟 fēnzhōng', 'Khoảng thời gian tính bằng phút; thời điểm dùng 分: 三点十分']], ex: [['我八点上班，工作八个小时。', 'Wǒ bā diǎn shàngbān, gōngzuò bā ge xiǎoshí.', 'Tôi đi làm lúc 8 giờ, làm 8 tiếng.']] },
    { t: '去 và 走 (đều là “đi”)', rows: [['去 qù', 'Đi đến một nơi, thường có điểm đến: 去学校'], ['走 zǒu', 'Đi bộ; rời đi: 我们走吧']], ex: [['我去医院。', 'Wǒ qù yīyuàn.', 'Tôi đi bệnh viện.'], ['他已经走了。', 'Tā yǐjīng zǒu le.', 'Anh ấy đi rồi.']] },
    { t: '对 và 是 (trả lời “đúng / vâng”)', rows: [['对 duì', 'Đúng, chính xác: 对，我是越南人'], ['是 shì', 'Là; cũng dùng để xác nhận “vâng, phải”']], ex: [['你是老师吗？——是，我是老师。', 'Nǐ shì lǎoshī ma? — Shì, wǒ shì lǎoshī.', 'Bạn là giáo viên à? – Vâng, tôi là giáo viên.']] },
    { t: '他, 她 và 它 (đều đọc tā)', rows: [['他', 'Anh ấy, ông ấy (nam) hoặc người nói chung'], ['她', 'Cô ấy, bà ấy (nữ)'], ['它', 'Nó (con vật, đồ vật)']], ex: [['他是我哥哥，她是我姐姐。', 'Tā shì wǒ gēge, tā shì wǒ jiějie.', 'Anh ấy là anh trai tôi, cô ấy là chị gái tôi.']] }
  ];

  // 8 nét cơ bản: tên, pinyin, tên Việt, hướng viết, chữ ví dụ, đường SVG (khung 100)
  const STROKES8 = [
    ['横', 'héng', 'Ngang', 'Từ trái sang phải, hơi nhếch lên', '一', 'M15 52 L85 46'],
    ['竖', 'shù', 'Sổ', 'Từ trên thẳng xuống', '十', 'M50 12 L50 88'],
    ['撇', 'piě', 'Phẩy', 'Từ trên phải xuống dưới trái', '人', 'M66 14 Q58 62 18 86'],
    ['点', 'diǎn', 'Chấm', 'Chấm ngắn từ trên xuống, nghiêng phải', '六', 'M42 30 L58 52'],
    ['捺', 'nà', 'Mác', 'Từ trên trái xuống dưới phải, cuối nét đè mạnh', '八', 'M30 18 Q48 60 86 82'],
    ['提', 'tí', 'Hất', 'Từ dưới trái hất lên trên phải', '我', 'M20 70 L78 40'],
    ['折', 'zhé', 'Gập', 'Đang viết thì đổi hướng (vd. ngang rồi gập xuống)', '日', 'M18 28 L76 28 L72 84'],
    ['钩', 'gōu', 'Móc', 'Cuối nét móc ngược lên', '小', 'M52 12 L52 80 L38 68']
  ];
  // 7 quy tắc thứ tự nét: quy tắc, chữ minh họa, giải thích
  const RULES = [
    ['Ngang trước, sổ sau', '十', 'Viết nét ngang 一 rồi mới đến nét sổ 丨.'],
    ['Phẩy trước, mác sau', '人', 'Nét phẩy 丿 bên trái trước, nét mác 乀 bên phải sau.'],
    ['Trên trước, dưới sau', '三', 'Ba nét ngang viết lần lượt từ trên xuống.'],
    ['Trái trước, phải sau', '好', 'Viết bộ 女 bên trái xong mới viết 子 bên phải.'],
    ['Ngoài trước, trong sau', '月', 'Viết khung ngoài trước, hai nét ngang bên trong sau.'],
    ['Vào nhà trước, đóng cửa sau', '国', 'Viết khung, viết phần bên trong, cuối cùng mới đóng nét đáy.'],
    ['Giữa trước, hai bên sau', '小', 'Nét sổ móc ở giữa trước, rồi chấm trái, chấm phải.']
  ];
  // bộ thủ: bộ | tên Hán Việt | nghĩa | chữ ví dụ trong HSK 1–2
  const RADS = `亻|nhân đứng|người|你 他 们 住 做 休
口|khẩu|miệng|吃 喝 叫 吗 呢 哪
女|nữ|phụ nữ|妈 她 姐 妹 好
子|tử|con|字 学 孩
木|mộc|cây, gỗ|椅 桌 校 机
氵|thủy (ba chấm thủy)|nước|没 汉 洗 游 泳 汽
讠|ngôn|lời nói|说 认 识 请 谁 语 课 谢
日|nhật|mặt trời, ngày|明 时 晚 昨 星 是
月|nguyệt|mặt trăng; (nhục) thịt, cơ thể|朋 服 脑 期
忄|tâm đứng|lòng, tình cảm|忙 快 慢
心|tâm|tim, suy nghĩ|想 您 意 思 息
扌|thủ (tay gẩy)|tay, hành động bằng tay|打 找 报
⻊|túc|chân|跑 踢 跳 路
艹|thảo|cỏ, cây|茶 菜 苹 药
宀|miên|mái nhà|家 字 客 室 宾
门|môn|cửa|门 们 问 间
辶|sước|đi, di chuyển|这 进 还 送 远 近 道 运 过
纟|mịch|sợi tơ|红 纸 给 经 绍
钅|kim|kim loại|钱 铅 错 钟
饣|thực|ăn|饭 馆
灬|hỏa (bốn chấm)|lửa|热 点 黑
土|thổ|đất|在 场 坐
目|mục|mắt|看 睡 眼 睛
贝|bối|vỏ sò, tiền bạc|贵 员
刂|đao đứng|dao|到 别
力|lực|sức|动 助 男
雨|vũ|mưa, thời tiết|雪 零
疒|nạch|bệnh|病
⺮|trúc|tre|笔 笑 第 答 篮
王|ngọc|ngọc|玩 现 球
犭|khuyển|chó, thú|狗 猫
广|nghiễm|mái nhà rộng|店 床
走|tẩu|chạy, đi|走 起
马|mã|ngựa (gợi âm “ma”)|吗 妈`.split('\n').map(r => r.split('|'));

  // cách đọc vần gần đúng theo tiếng Việt
  const FINVI = { a: '“a”', o: '“ô” tròn môi; sau b p m f nghe như “ua” (bō ≈ bua)', e: '“ưa/ơ” trong cổ họng (喝 hē ≈ hưa), không đọc “e”', i: '“i”; sau z c s và zh ch sh r đọc như “ư” (字 zì ≈ chư)', u: '“u”', 'ü': 'môi tròn như “u”, lưỡi như “i” (鱼 yú ≈ uy chụm môi)', ai: '“ai”', ei: '“ây” (飞 fēi ≈ phây)', ao: '“ao”', ou: '“âu” (狗 gǒu ≈ cẩu)', an: '“an”', en: '“ân” (本 běn ≈ bẩn)', ang: '“ang”', eng: '“âng” (冷 lěng ≈ lẩng)', ong: '“ung” (红 hóng ≈ húng)', er: '“ơ” rồi uốn đầu lưỡi lên', ia: '“i-a” đọc liền (家 jiā ≈ chi-a)', ie: '“iê” (写 xiě ≈ xiể)', iao: '“i-ao” (小 xiǎo ≈ xi-ảo)', iu: '“iêu” nhẹ, gốc là iou (九 jiǔ ≈ chiểu)', ian: '“iên”, không đọc “i-an” (先 xiān ≈ xiên)', in: '“in”', iang: '“i-ang” đọc liền', ing: '“inh” (星 xīng ≈ xinh)', iong: '“i-ung” (用 yòng ≈ dung)', ua: '“oa” (花 huā ≈ hoa)', uo: '“ua/uô” (我 wǒ ≈ ủa)', uai: '“oai” (快 kuài ≈ khoai)', ui: '“uây”, gốc là uei (对 duì ≈ tuây)', uan: '“oan” (完 wán ≈ oán)', un: '“uân”, gốc là uen (问 wèn ≈ uấn)', uang: '“oang” (王 wáng ≈ oáng)', 'üe': '“uê” chụm môi (学 xué ≈ xuế)', 'üan': '“uyên” (远 yuǎn ≈ uyển)', 'ün': '“uyn” (云 yún ≈ uýn)' };

  // lỗi phát âm người Việt hay mắc
  const PERR = [
    ['Thanh 3 đọc thành thanh hỏi kéo dài', 'Đứng trong câu, thanh 3 thường chỉ hạ thấp rồi dừng (nửa thanh 3). Chỉ đọc đủ “xuống rồi lên” khi đứng một mình hoặc cuối câu.'],
    ['Thanh 4 đọc nhẹ như thanh huyền', 'Bắt đầu từ cao nhất, rơi nhanh và dứt khoát, như khi quát “Đi!”.'],
    ['Thanh 1 đọc thấp như thanh ngang', 'Nâng giọng cao hơn giọng nói bình thường và giữ phẳng.'],
    ['Đọc e như “e” tiếng Việt', 'e đọc gần “ưa/ơ”: 喝 hē, 饿 è. Chỉ trong ie, üe mới đọc như “ê”.'],
    ['Đọc ian thành “an”', 'ian đọc là “iên”: 先 xiān, 钱 qián, 电 diàn.'],
    ['Lẫn -n và -ng', 'an/ang, en/eng, in/ing: -n đầu lưỡi chạm lợi trên, -ng miệng mở, lưỡi lùi về sau.'],
    ['Không uốn lưỡi zh ch sh r, hoặc lẫn với z c s', 'zh ch sh r: cong đầu lưỡi lên vòm miệng. z c s: đầu lưỡi đặt sau răng cửa.'],
    ['Không bật hơi p t k q ch c', 'Các âm này phải bật luồng hơi mạnh; đặt tay trước miệng để kiểm tra.'],
    ['Đọc ü thành u', '女 nǚ khác 怒 nù. Giữ môi tròn nhưng lưỡi ở vị trí “i”.'],
    ['Đọc r như “r” rung', 'r không rung lưỡi, gần “gi” với đầu lưỡi cong: 热 rè, 人 rén.'],
    ['Quên biến điệu 不 và 一', 'Đề thi HSK viết thanh gốc (bù, yī), nhưng khi nói phải đổi: 不是 đọc bú shì, 一个 đọc yí ge, 一起 đọc yìqǐ.']
  ];

  return { SYL, EXTRA, GX, PAIRS, STROKES8, RULES, RADS, FINVI, PERR };
})();
