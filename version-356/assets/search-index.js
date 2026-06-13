var SEARCH_ITEMS = [
  {
    "title": "一日冬春",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "爱情、奇幻",
    "oneLine": "他永远被困在冬天结束的前一天,直到一个只能活到春天的女孩教会他告别。",
    "link": "movie-1.html",
    "cover": "./1.jpg"
  },
  {
    "title": "天下一大乐",
    "region": "中国香港",
    "type": "电影",
    "year": "1995",
    "genre": "喜剧/古装/动作",
    "oneLine": "清朝末年,一家濒临倒闭的戏班里,几个倒霉蛋被卷入了一场关乎传国玉玺的荒唐闹剧。",
    "link": "movie-2.html",
    "cover": "./2.jpg"
  },
  {
    "title": "大家,再见",
    "region": "日本",
    "type": "电影",
    "year": "2025",
    "genre": "剧情,家庭",
    "oneLine": "一栋即将拆迁的老旧公寓里,最后八个住户决定用七天时间,帮彼此完成最后的遗憾。",
    "link": "movie-3.html",
    "cover": "./3.jpg"
  },
  {
    "title": "不予警告",
    "region": "德国",
    "type": "电影",
    "year": "2024",
    "genre": "惊悚/犯罪",
    "oneLine": "六名网络霸凌的施暴者,被神秘人关进废弃法庭,被迫参加一场直播审判,罪名成立者将被立即处决。",
    "link": "movie-4.html",
    "cover": "./4.jpg"
  },
  {
    "title": "心机扫描",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "科幻/惊悚",
    "oneLine": "为了通过精英面试,他伪造了脑电波扫描结果,却发现这家公司正在批量清除“不合格”的人类。",
    "link": "movie-5.html",
    "cover": "./5.jpg"
  },
  {
    "title": "我的鄂尔多斯",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2012",
    "genre": "剧情,家庭",
    "oneLine": "鄂尔多斯煤田暴富热潮中,一家三代牧民在金钱、草原与传统之间艰难抉择。",
    "link": "movie-6.html",
    "cover": "./6.jpg"
  },
  {
    "title": "聊斋之极道天师",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "奇幻/动作/喜剧",
    "oneLine": "黑帮大佬被女鬼缠身,找来的天师却是个只会“物理超度”的前搏击冠军。",
    "link": "movie-7.html",
    "cover": "./7.jpg"
  },
  {
    "title": "龙霸天下",
    "region": "美国",
    "type": "电影",
    "year": "2026",
    "genre": "动作,奇幻,冒险",
    "oneLine": "沉睡千年的巨龙在纽约苏醒,唯一能驾驭它的,是个不会骑自行车的华裔外卖骑手。",
    "link": "movie-8.html",
    "cover": "./8.jpg"
  },
  {
    "title": "粉红拉",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,同性",
    "oneLine": "夜班女出租车司机“粉红拉”搭载了形形色色的人,直到一个神秘女孩上车,揭开了她尘封的情伤。",
    "link": "movie-9.html",
    "cover": "./9.jpg"
  },
  {
    "title": "买凶拍人",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "犯罪/黑色幽默",
    "oneLine": "一个过气杀手接单时遇到一个想当导演的委托人,要求他把杀人过程拍成“有电影感”的短片。",
    "link": "movie-10.html",
    "cover": "./10.jpg"
  },
  {
    "title": "字画情缘",
    "region": "中国台湾/日本",
    "type": "电影",
    "year": "2024",
    "genre": "爱情/文艺/历史",
    "oneLine": "台北一位修复古字画的女生发现自己修复的每一幅作品,都藏着一个日本男人写给从未谋面的她的情诗。",
    "link": "movie-11.html",
    "cover": "./11.jpg"
  },
  {
    "title": "治安官",
    "region": "美国",
    "type": "电影",
    "year": "2026",
    "genre": "西部、剧情、惊悚",
    "oneLine": "一位退休治安官回到小镇,却发现新的执法者比罪犯更残暴。",
    "link": "movie-12.html",
    "cover": "./12.jpg"
  },
  {
    "title": "双面惊悚",
    "region": "英国",
    "type": "剧集",
    "year": "2024",
    "genre": "悬疑,惊悚,心理",
    "oneLine": "她醒来发现自己杀了人,但心理医生说她有七个人格,而第七个人格正在操控一切。",
    "link": "movie-13.html",
    "cover": "./13.jpg"
  },
  {
    "title": "豹啸",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2023",
    "genre": "悬疑/冒险",
    "oneLine": "1923年,一只刻满符咒的青铜豹在河南出土,引来日本人、土匪和军阀,守护它的只有三个乳臭未干的年轻人。",
    "link": "movie-14.html",
    "cover": "./14.jpg"
  },
  {
    "title": "幸运的丹尼尔",
    "region": "英国",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧/剧情",
    "oneLine": "丹尼尔是世界上最倒霉的人,直到有一天,他的霉运开始精准地转移到他讨厌的人身上。",
    "link": "movie-15.html",
    "cover": "./15.jpg"
  },
  {
    "title": "重访",
    "region": "法国",
    "type": "电影",
    "year": "2027",
    "genre": "悬疑/心理",
    "oneLine": "为了寻找失踪的女儿,父亲每天都会“重置”到女儿失踪当天的早晨,但每次重访,真相都变得更恐怖。",
    "link": "movie-16.html",
    "cover": "./16.jpg"
  },
  {
    "title": "立食师列传",
    "region": "日本",
    "type": "剧集",
    "year": "2024",
    "genre": "剧情/美食",
    "oneLine": "东京一家只能站着吃的小店里,每碗面条背后都藏着一个食客的人生转折。",
    "link": "movie-17.html",
    "cover": "./17.jpg"
  },
  {
    "title": "鸟姐妹的反差生活第二季",
    "region": "美国",
    "type": "动画剧集",
    "year": "2024",
    "genre": "喜剧、动画",
    "oneLine": "乌鸦邦尼和麻雀克洛伊互换身体后,发现对方“摆烂”或“内卷”的生活同样糟糕。",
    "link": "movie-18.html",
    "cover": "./18.jpg"
  },
  {
    "title": "最美中轴线第二季",
    "region": "中国大陆",
    "type": "综艺",
    "year": "2025",
    "genre": "文化/音乐真人秀/城市探索",
    "oneLine": "音乐人深入钟鼓楼到永定门的七段遗址,用民乐、电子和戏曲重构中轴线的声音记忆。",
    "link": "movie-19.html",
    "cover": "./19.jpg"
  },
  {
    "title": "黑鹰追缉令2",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "动作,惊悚",
    "oneLine": "退役特种兵“黑鹰”被前东家诬陷,身价一亿美金悬赏,全世界最强杀手都来“猎杀”他。",
    "link": "movie-20.html",
    "cover": "./20.jpg"
  },
  {
    "title": "五个便士",
    "region": "英国",
    "type": "电影",
    "year": "2016",
    "genre": "剧情/历史",
    "oneLine": "二战后的伦敦废墟上,一个失去声音的女孩,用一枚捡到的五个便士硬币,换了一把口琴。",
    "link": "movie-21.html",
    "cover": "./21.jpg"
  },
  {
    "title": "玛丽亚·泽夫",
    "region": "德国",
    "type": "电影",
    "year": "2026",
    "genre": "历史传记",
    "oneLine": "二战期间,一名普通的德国家庭主妇因不忍屠杀,成为向盟军传递情报的双面间谍,代号“夜莺”。",
    "link": "movie-22.html",
    "cover": "./22.jpg"
  },
  {
    "title": "急先锋横扫罪恶城",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "动作/警匪",
    "oneLine": "一支秘密国际特警队“急先锋”潜入虚拟罪恶之城,必须在48小时内抓获能入侵全球监控系统的黑客“幽灵”。",
    "link": "movie-23.html",
    "cover": "./23.jpg"
  },
  {
    "title": "李大钊",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "历史,传记",
    "oneLine": "聚焦李大钊生命最后38小时,铁窗内他与不同人物的思想交锋。",
    "link": "movie-24.html",
    "cover": "./24.jpg"
  },
  {
    "title": "毁灭者",
    "region": "美国",
    "type": "电影",
    "year": "2027",
    "genre": "科幻/动作",
    "oneLine": "核战后,一个被改造成半机甲的死刑犯,被派回辐射区执行最后一次任务:找回他失散的女儿。",
    "link": "movie-25.html",
    "cover": "./25.jpg"
  },
  {
    "title": "私人保镖",
    "region": "中国香港",
    "type": "电视剧",
    "year": "2024",
    "genre": "动作、悬疑、爱情",
    "oneLine": "顶级私人保镖奉命保护一个傲娇女总裁,却发现刺杀阴谋背后藏着十年前的血案。",
    "link": "movie-26.html",
    "cover": "./26.jpg"
  },
  {
    "title": "冷面笑匠",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "剧情,传记,喜剧",
    "oneLine": "他是一个让全香港笑了三十年的喜剧宗师,但没人知道,他患了严重的表情缺失症,根本笑不出来。",
    "link": "movie-27.html",
    "cover": "./27.jpg"
  },
  {
    "title": "加布里埃拉,丁香和肉桂",
    "region": "巴西",
    "type": "电影",
    "year": "2023",
    "genre": "爱情/文艺",
    "oneLine": "她用丁香和肉桂调制出一道菜,吃下去的人会记起前世的爱情。",
    "link": "movie-28.html",
    "cover": "./28.jpg"
  },
  {
    "title": "宫本武藏",
    "region": "日本",
    "type": "电影",
    "year": "2025",
    "genre": "动作/传记",
    "oneLine": "那个追求“天下无双”的剑客,在无数次生死对决中找到了剑道之外的答案。",
    "link": "movie-29.html",
    "cover": "./29.jpg"
  },
  {
    "title": "难以启齿",
    "region": "中国台湾",
    "type": "剧集",
    "year": "2026",
    "genre": "剧情/家庭/同性",
    "oneLine": "回到乡下照顾阿尔茨海默症父亲的中年男同,却发现父亲遗忘全世界前,唯一记得的是他少年时的男友。",
    "link": "movie-30.html",
    "cover": "./30.jpg"
  },
  {
    "title": "弊家伙...搅大咗",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧,爱情",
    "oneLine": "一对发誓不婚的炮友意外怀孕,两人为了争夺“单亲抚养权”互相搞破坏,却在对战中真的爱上了对方。",
    "link": "movie-31.html",
    "cover": "./31.jpg"
  },
  {
    "title": "星梦缘",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "青春/励志/歌舞",
    "oneLine": "五个被淘汰的“回锅肉”练习生组了个“废物团”,意外因为直播翻车现场红了。",
    "link": "movie-32.html",
    "cover": "./32.jpg"
  },
  {
    "title": "那些曾经",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2023",
    "genre": "青春/成长/怀旧",
    "oneLine": "五个90后的二十年,从非典口罩到奥运志愿服,从QQ空间到朋友圈三天可见。",
    "link": "movie-33.html",
    "cover": "./33.jpg"
  },
  {
    "title": "情欲暗潮",
    "region": "丹麦",
    "type": "电影",
    "year": "2020",
    "genre": "剧情/惊悚",
    "oneLine": "溺水后被救活的女人性情大变,她开始引诱救她的男人,并试图杀死自己。",
    "link": "movie-34.html",
    "cover": "./34.jpg"
  },
  {
    "title": "上海异人娼馆",
    "region": "日本/中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/情色/历史",
    "oneLine": "1938年的上海租界,一家由白俄贵族经营的秘密俱乐部里,三位女性的命运在乱世中纠缠绞杀。",
    "link": "movie-35.html",
    "cover": "./35.jpg"
  },
  {
    "title": "我的博士老公",
    "region": "中国台湾",
    "type": "电影",
    "year": "2025",
    "genre": "剧情、家庭、都市",
    "oneLine": "妻子的年薪是老公的二十倍,而老公唯一的“财产”是一篇被拒稿了五次的博士论文。",
    "link": "movie-36.html",
    "cover": "./36.jpg"
  },
  {
    "title": "战争房间",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "惊悚/战争",
    "oneLine": "三名不同阵营的狙击手被困在同一间废弃公寓里,而门外,一架失控的无人机正在监听他们每一句谎言。",
    "link": "movie-37.html",
    "cover": "./37.jpg"
  },
  {
    "title": "步兵唔易做",
    "region": "中国香港",
    "type": "电影",
    "year": "2018",
    "genre": "动作/喜剧",
    "oneLine": "两个被贬为“步兵”的巡逻警察,无意中撞破大毒枭交易,要逆袭上位。",
    "link": "movie-38.html",
    "cover": "./38.jpg"
  },
  {
    "title": "去他的世界第二季",
    "region": "英国",
    "type": "剧集",
    "year": "2024",
    "genre": "喜剧/剧情/爱情",
    "oneLine": "詹姆斯与艾莉莎侥幸活了下来,但等待他们的不是幸福生活,而是缓刑、心理创伤和更操蛋的成人世界。",
    "link": "movie-39.html",
    "cover": "./39.jpg"
  },
  {
    "title": "超越火战士",
    "region": "日本",
    "type": "剧集",
    "year": "2020",
    "genre": "动作/科幻/特摄",
    "oneLine": "一支拥有控火超能力的特殊消防队,必须在城市被异火吞噬前找到火的源头。",
    "link": "movie-40.html",
    "cover": "./40.jpg"
  },
  {
    "title": "爱在青春收成时",
    "region": "中国台湾",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/爱情/乡村",
    "oneLine": "台北失意的农学硕士回到云林乡下种田,却和隔壁种西瓜的农夫之子,谈了一场像作物一样缓慢生长的恋爱。",
    "link": "movie-41.html",
    "cover": "./41.jpg"
  },
  {
    "title": "误杀瞒天记",
    "region": "印度",
    "type": "电影",
    "year": "2024",
    "genre": "犯罪/悬疑",
    "oneLine": "一个只有小学文化的父亲,为了给女儿脱罪,利用电影中学来的剪辑技巧,为全家做了一整套“记忆篡改”。",
    "link": "movie-42.html",
    "cover": "./42.jpg"
  },
  {
    "title": "腿",
    "region": "中国台湾",
    "type": "电影",
    "year": "2020",
    "genre": "剧情,喜剧,黑色幽默",
    "oneLine": "丈夫因截肢手术失败去世,妻子在医院撒泼打滚,只为了要回那条已经腐烂、被当作医疗垃圾丢弃的坏腿。",
    "link": "movie-43.html",
    "cover": "./43.jpg"
  },
  {
    "title": "瓦尼塔斯的笔记",
    "region": "日本",
    "type": "TV Series",
    "year": "2024",
    "genre": "动画/悬疑/奇幻",
    "oneLine": "19世纪巴黎,一名人类少年手持禁忌的“瓦尼塔斯之书”,开始对吸血鬼进行处刑。",
    "link": "movie-44.html",
    "cover": "./44.jpg"
  },
  {
    "title": "作家不跳舞:等待贝克特",
    "region": "法国,爱尔兰",
    "type": "电影",
    "year": "2025",
    "genre": "剧情,传记,文艺",
    "oneLine": "1969年,诺奖得主贝克特躲在巴黎旅馆拒绝一切采访,一个不知名的小记者用一封手写信敲开了他的房门。",
    "link": "movie-45.html",
    "cover": "./45.jpg"
  },
  {
    "title": "瓶中美人",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/传记",
    "oneLine": "根据女诗人西尔维娅·普拉斯真实人生改编,聚焦她在剑桥求学、婚姻崩塌及精神崩溃的临界点。",
    "link": "movie-46.html",
    "cover": "./46.jpg"
  },
  {
    "title": "书记日记",
    "region": "中国内地",
    "type": "电视剧",
    "year": "2020",
    "genre": "剧情/乡村",
    "oneLine": "一本偶然被发现的旧日记,记录了一位驻村第一书记在贫困村的最后一百天。",
    "link": "movie-47.html",
    "cover": "./47.jpg"
  },
  {
    "title": "少年时代",
    "region": "中国台湾",
    "type": "电影",
    "year": "2023",
    "genre": "剧情/家庭",
    "oneLine": "1994年,彰化小镇上,一个迷恋迈克尔·杰克逊的男孩,试图用一场模仿秀留住要离婚的父母。",
    "link": "movie-48.html",
    "cover": "./48.jpg"
  },
  {
    "title": "古田会议",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "历史,传记",
    "oneLine": "1929年,一场关乎红军生死存亡的会议,在争论与碰撞中确立了“思想建党”的根本原则。",
    "link": "movie-49.html",
    "cover": "./49.jpg"
  },
  {
    "title": "相棒剧场版2",
    "region": "日本",
    "type": "电影",
    "year": "2010",
    "genre": "悬疑,犯罪,剧情",
    "oneLine": "杉下右京在调查一起看似普通的爆炸案时,发现线索指向了日本驻外使馆的秘密外交丑闻,而他的搭档却被绑架成了人质。",
    "link": "movie-50.html",
    "cover": "./50.jpg"
  },
  {
    "title": "真人快打传奇:天下之战",
    "region": "美国",
    "type": "动画剧集",
    "year": "2025",
    "genre": "动作、奇幻",
    "oneLine": "来自不同平行宇宙的绝对零度和蝎子被迫联手,对抗一个正在吞噬所有“真人快打”历史的虚空怪物。",
    "link": "movie-51.html",
    "cover": "./51.jpg"
  },
  {
    "title": "自杀聊天室",
    "region": "日本",
    "type": "电视剧",
    "year": "2025",
    "genre": "惊悚,悬疑,社会派",
    "oneLine": "女警潜入暗网自杀群,却发现群主总能先一步“帮”成员死亡。",
    "link": "movie-52.html",
    "cover": "./52.jpg"
  },
  {
    "title": "红色警戒",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2024",
    "genre": "刑侦/动作/反恐",
    "oneLine": "天才排爆手与逃犯哥哥正面交锋,拆除的每一枚炸弹,都指向二十年前的父母案。",
    "link": "movie-53.html",
    "cover": "./53.jpg"
  },
  {
    "title": "月亮上的男人",
    "region": "美国",
    "type": "电影",
    "year": "2022",
    "genre": "喜剧,传记",
    "oneLine": "一个三流演员被CIA雇来假扮登月宇航员,结果直播时他即兴发挥,把国家级骗局变成了荒诞脱口秀。",
    "link": "movie-54.html",
    "cover": "./54.jpg"
  },
  {
    "title": "海阔天空",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2023",
    "genre": "剧情/都市/励志",
    "oneLine": "三个大学好友在互联网浪潮中合伙创业,却在公司上市前夕为了控制权反目成仇。",
    "link": "movie-55.html",
    "cover": "./55.jpg"
  },
  {
    "title": "吸血迷城",
    "region": "美国/英国",
    "type": "电影",
    "year": "2014",
    "genre": "奇幻",
    "oneLine": "伦敦考古学家意外挖出一具活着的吸血鬼木乃伊,他竟是三千年前的法老图坦卡蒙。",
    "link": "movie-56.html",
    "cover": "./56.jpg"
  },
  {
    "title": "卧底战警",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2023",
    "genre": "动作、犯罪",
    "oneLine": "警校精英潜入东南亚最大毒枭集团,却发现自己失散多年的亲兄弟正是毒枭的继承人。",
    "link": "movie-57.html",
    "cover": "./57.jpg"
  },
  {
    "title": "鲁邦三世 次元大介的墓标",
    "region": "日本",
    "type": "动画电影",
    "year": "2023",
    "genre": "动作/犯罪/冒险",
    "oneLine": "为了救出被黑手党绑架的师傅,沉默的枪手次元大介决定挖出自己的“墓标”。",
    "link": "movie-58.html",
    "cover": "./58.jpg"
  },
  {
    "title": "罪恶2020",
    "region": "韩国",
    "type": "电影",
    "year": "2020",
    "genre": "犯罪、悬疑、动作",
    "oneLine": "疫情封锁期间,一名神秘杀手通过网络直播对逃脱法网的恶人们执行审判,全民围观。",
    "link": "movie-59.html",
    "cover": "./59.jpg"
  },
  {
    "title": "宝莱坞之摇滚巨星",
    "region": "印度",
    "type": "电影",
    "year": "2023",
    "genre": "歌舞/爱情/剧情",
    "oneLine": "低种姓的清洁工男孩拥有天籁之音,他戴上面具成为神秘网红巨星,只为和心仪的高种姓女孩站在同一个舞台上。",
    "link": "movie-60.html",
    "cover": "./60.jpg"
  },
  {
    "title": "默多家族:弑亲骇闻",
    "region": "美国",
    "type": "剧集",
    "year": "2025",
    "genre": "犯罪/纪实/剧情",
    "oneLine": "真实罪案改编,讲述南卡罗来纳州显赫的法律世家默多家族,如何因权力欲望走向灭门与弑亲。",
    "link": "movie-61.html",
    "cover": "./61.jpg"
  },
  {
    "title": "对不起,生活",
    "region": "中国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情",
    "oneLine": "一个失败的发明家为了弥补对女儿的亏欠,试图用时光机修正过去,却让全家陷入更大混乱。",
    "link": "movie-62.html",
    "cover": "./62.jpg"
  },
  {
    "title": "亲爱的爸爸",
    "region": "印度",
    "type": "电影",
    "year": "2025",
    "genre": "剧情,家庭,运动",
    "oneLine": "患有渐冻症的前板球国手,用唯一能动的眼睛,通过AI语音合成器,指挥女儿完成了一场不可能的夺冠。",
    "link": "movie-63.html",
    "cover": "./63.jpg"
  },
  {
    "title": "侠捕",
    "region": "中国大陆",
    "type": "网络电影",
    "year": "2024",
    "genre": "武侠/动作/悬疑",
    "oneLine": "六扇门唯一的女捕快在追查暗器杀人案时,发现凶手所用的毒针来自自己十年前灭门的独家暗器谱。",
    "link": "movie-64.html",
    "cover": "./64.jpg"
  },
  {
    "title": "琼楼梦",
    "region": "中国台湾",
    "type": "剧集",
    "year": "2025",
    "genre": "剧情、奇幻、家庭",
    "oneLine": "台北一栋即将被拆除的老宅在最后一夜突然“活”了过来,每个房间都会重现一位曾住过这里的人最重要的一天。",
    "link": "movie-65.html",
    "cover": "./65.jpg"
  },
  {
    "title": "最棒的欧巴桑中岛春子3",
    "region": "日本",
    "type": "剧集",
    "year": "2024",
    "genre": "喜剧/剧情",
    "oneLine": "毒舌又爱管闲事的中岛春子,这次要挑战日本最古老的“女性禁入”传统艺能界。",
    "link": "movie-66.html",
    "cover": "./66.jpg"
  },
  {
    "title": "我的太空女友",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "爱情、科幻、喜剧",
    "oneLine": "一个天文宅男通过自制的射电望远镜联系上了外星女宇航员,对方竟然开着飞船来地球找他谈恋爱。",
    "link": "movie-67.html",
    "cover": "./67.jpg"
  },
  {
    "title": "爱情停损点",
    "region": "中国台湾",
    "type": "电影",
    "year": "2023",
    "genre": "爱情,剧情,都市",
    "oneLine": "恋爱十年分手后,她给自己设定一个停损点:只用三个月来伤心,之后必须重生。",
    "link": "movie-68.html",
    "cover": "./68.jpg"
  },
  {
    "title": "剩者为王",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2025",
    "genre": "都市女性",
    "oneLine": "一家大型广告公司里,最后没结婚、没生孩子的三个“剩女”被老板告知:公司末位淘汰,她们只能活一个。",
    "link": "movie-69.html",
    "cover": "./69.jpg"
  },
  {
    "title": "透明人与蝇男",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "科幻,悬疑,惊悚",
    "oneLine": "一场实验事故造就了两个怪物:一个隐身都市的窥视者,一个拥有复眼的正义猎手,东京陷入连环猎杀。",
    "link": "movie-70.html",
    "cover": "./70.jpg"
  },
  {
    "title": "破刃之剑",
    "region": "日本",
    "type": "动画电影",
    "year": "2024",
    "genre": "机甲战争",
    "oneLine": "在一个无法使用热兵器的世界,唯一能驾驶古代机甲的他,却是个和平主义者。",
    "link": "movie-71.html",
    "cover": "./71.jpg"
  },
  {
    "title": "史酷比!格斗狂热迷",
    "region": "美国",
    "type": "动画电影",
    "year": "2021",
    "genre": "喜剧动画",
    "oneLine": "史酷比和夏奇意外卷入地下摔角联赛,他们必须揭开蒙面摔角手的真面目。",
    "link": "movie-72.html",
    "cover": "./72.jpg"
  },
  {
    "title": "哥斯拉:决战之都",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "动作,科幻",
    "oneLine": "哥斯拉摧毁东京七年后,人类用整座废墟城市改造出一台巨型机甲,与怪兽决一死战。",
    "link": "movie-73.html",
    "cover": "./73.jpg"
  },
  {
    "title": "绝命长征",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "战争/惊悚",
    "oneLine": "一支红军小分队在穿越夹金山时,发现雪地里藏着比敌人更可怕的未知生物。",
    "link": "movie-74.html",
    "cover": "./74.jpg"
  },
  {
    "title": "疯狂店员2",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧",
    "oneLine": "二十年后,那两个话痨便利店店员还在原地说废话,但这次有人偷了他们店里的所有彩票。",
    "link": "movie-75.html",
    "cover": "./75.jpg"
  },
  {
    "title": "导演笔记",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "剧情,悬疑",
    "oneLine": "一位过气导演执导新片时,剧组接二连三发生“意外”,而剧本中的谋杀情节正逐一在现实中上演。",
    "link": "movie-76.html",
    "cover": "./76.jpg"
  },
  {
    "title": "续倒数第二次恋爱",
    "region": "日本",
    "type": "电视剧",
    "year": "2014",
    "genre": "爱情/喜剧/中年",
    "oneLine": "45岁的电视台制片人以为这辈子不会再心动,结果在小城镰仓遇到了一个比她更嘴硬、更怕痛的中年男人。",
    "link": "movie-77.html",
    "cover": "./77.jpg"
  },
  {
    "title": "克莱尔",
    "region": "法国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/恐怖/心理",
    "oneLine": "一个内向的玩偶修复师,发现自己修复的每一个玩偶,都带着她分裂出的另一种人格的记忆。",
    "link": "movie-78.html",
    "cover": "./78.jpg"
  },
  {
    "title": "地球人渣",
    "region": "美国",
    "type": "剧集",
    "year": "2025",
    "genre": "黑色喜剧,剧情",
    "oneLine": "一个制造了金融危机后逍遥法外的金融巨鳄,被外星观察员选中,代表人类接受宇宙审判。",
    "link": "movie-79.html",
    "cover": "./79.jpg"
  },
  {
    "title": "奇异人生马戏团",
    "region": "美国",
    "type": "剧集",
    "year": "2022",
    "genre": "奇幻/剧情",
    "oneLine": "一个逃离家庭的少女加入了一个只在午夜出现的幽灵马戏团,每场表演都会让她失去一段记忆,却换来一个超能力。",
    "link": "movie-80.html",
    "cover": "./80.jpg"
  },
  {
    "title": "跳水男孩",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/运动",
    "oneLine": "五个被体校淘汰的少年,在废弃泳池里靠短视频自学跳水,只为赢回一次被看见的机会。",
    "link": "movie-81.html",
    "cover": "./81.jpg"
  },
  {
    "title": "魔戒三部曲:王者再临",
    "region": "新西兰/美国",
    "type": "电影",
    "year": "2028",
    "genre": "史诗/奇幻/战争",
    "oneLine": "魔戒被毁灭的二十年后,刚铎女王的加冕礼上,索伦的灵魂借由一枚遗落的戒指碎片重生。",
    "link": "movie-82.html",
    "cover": "./82.jpg"
  },
  {
    "title": "茅山打更人",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "悬疑,恐怖,动作",
    "oneLine": "民国小镇,每晚打更人敲响三更锣,听到锣声的人,都会在七天内离奇死去。",
    "link": "movie-83.html",
    "cover": "./83.jpg"
  },
  {
    "title": "咱们的牛百岁",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2024",
    "genre": "喜剧,农村,家庭",
    "oneLine": "在城里混不下去的牛百岁回村发现:全村最懂互联网的不是年轻人,是他七十岁的老爹。",
    "link": "movie-84.html",
    "cover": "./84.jpg"
  },
  {
    "title": "废柴联盟第二季",
    "region": "美国",
    "type": "剧集",
    "year": "2024",
    "genre": "喜剧/校园/荒诞",
    "oneLine": "格林戴尔社区大学的学习小组继续搞事,这次他们发现学校地下藏着一个二战时期的地堡。",
    "link": "movie-85.html",
    "cover": "./85.jpg"
  },
  {
    "title": "安妮回忆录",
    "region": "英国",
    "type": "电影",
    "year": "2021",
    "genre": "剧情/传记",
    "oneLine": "90岁的畅销书女作家安妮开始撰写回忆录,却发现自己的记忆与他人讲述的版本截然不同。",
    "link": "movie-86.html",
    "cover": "./86.jpg"
  },
  {
    "title": "走西口",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2026",
    "genre": "年代,商战,家族",
    "oneLine": "清末民初,山西青年意外获得半张藏宝图,西口之外等待他的不仅是财富更是颠覆家族的秘密。",
    "link": "movie-87.html",
    "cover": "./87.jpg"
  },
  {
    "title": "绝命复制人",
    "region": "美国",
    "type": "电影",
    "year": "2026",
    "genre": "科幻,惊悚",
    "oneLine": "富豪定制了年轻版的自己作为器官备胎,不料复制人觉醒后不仅反抗,还冒充他接管了一切。",
    "link": "movie-88.html",
    "cover": "./88.jpg"
  },
  {
    "title": "国道巡航",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "剧情/公路/犯罪",
    "oneLine": "一条贯穿北境的国道线上,两代卡车司机为守护这条“生命线”与跨国走私集团展开生死竞速。",
    "link": "movie-89.html",
    "cover": "./89.jpg"
  },
  {
    "title": "书灵记",
    "region": "中国大陆",
    "type": "动漫",
    "year": "2020",
    "genre": "奇幻,冒险,古风",
    "oneLine": "现代废柴大学生误入“藏书院”,唤醒了一本沉睡千年的《山海经》书灵,为了回家必须集齐百卷书灵。",
    "link": "movie-90.html",
    "cover": "./90.jpg"
  },
  {
    "title": "克虏伯与克劳斯",
    "region": "德国",
    "type": "剧集",
    "year": "2024",
    "genre": "剧情,犯罪,黑色幽默",
    "oneLine": "一个最讲规矩的德国黑帮老大,与他最不守规矩的犹太管家被迫互换身份,共同追查一笔失踪的家族遗产。",
    "link": "movie-91.html",
    "cover": "./91.jpg"
  },
  {
    "title": "爱的预感",
    "region": "法国",
    "type": "电影",
    "year": "2024",
    "genre": "爱情,奇幻,文艺",
    "oneLine": "女孩在书店翻开一本旧小说,发现里面的男女主角,预言了她和明天将遇见的陌生人的全部对话。",
    "link": "movie-92.html",
    "cover": "./92.jpg"
  },
  {
    "title": "职业杀神",
    "region": "英国",
    "type": "电影",
    "year": "2024",
    "genre": "动作,犯罪,惊悚",
    "oneLine": "顶级杀手为了退休金,接最后一单活,目标是伪装成杀手的普通会计。",
    "link": "movie-93.html",
    "cover": "./93.jpg"
  },
  {
    "title": "鹿王",
    "region": "中国大陆",
    "type": "动画电影",
    "year": "2027",
    "genre": "奇幻,冒险,动作",
    "oneLine": "少年猎户意外救下一只受伤的神鹿,却因此被卷入一场关乎山川存亡的神魔大战。",
    "link": "movie-94.html",
    "cover": "./94.jpg"
  },
  {
    "title": "铁血战士:杀戮之地",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "动作,科幻,恐怖",
    "oneLine": "二战末期,一队美军士兵与一群日军残兵在太平洋孤岛上,同时成为铁血战士的猎物。",
    "link": "movie-95.html",
    "cover": "./95.jpg"
  },
  {
    "title": "边城落日",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "西部/动作",
    "oneLine": "1926年,一个落魄的前清武状元骑马进入甘肃双旗镇,发现镇上的“王法”由一把左轮手枪说了算。",
    "link": "movie-96.html",
    "cover": "./96.jpg"
  },
  {
    "title": "顽皮豹风笛手",
    "region": "英国/法国",
    "type": "动画电影",
    "year": "2026",
    "genre": "喜剧/音乐/家庭",
    "oneLine": "一只粉色的豹子学会了吹风笛,然后整个小镇的老鼠都开始跳舞。",
    "link": "movie-97.html",
    "cover": "./97.jpg"
  },
  {
    "title": "红门兄弟",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "动作消防",
    "oneLine": "性格迥异的亲兄弟同在一个消防中队,一场大火让他们必须在手足之情和职业使命之间做出残酷抉择。",
    "link": "movie-98.html",
    "cover": "./98.jpg"
  },
  {
    "title": "白色强人2粤语",
    "region": "中国香港",
    "type": "剧集",
    "year": "2024",
    "genre": "医疗/剧情",
    "oneLine": "明成北医院权力洗牌,三位性格迥异的“白衣强人”在救人与夺权之间极限拉扯。",
    "link": "movie-99.html",
    "cover": "./99.jpg"
  },
  {
    "title": "不完美的美",
    "region": "法国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/喜剧/生活",
    "oneLine": "一名强迫症严重的艺术品经纪人,被迫与一名唐氏综合征画家结伴横穿法国。",
    "link": "movie-100.html",
    "cover": "./100.jpg"
  },
  {
    "title": "风流战将",
    "region": "中国香港",
    "type": "电视剧",
    "year": "1997",
    "genre": "古装,动作,爱情",
    "oneLine": "风流倜傥的护国大将军意外卷入皇权与江湖的漩涡,在刀光剑影中演绎四段截然不同的红颜劫。",
    "link": "movie-101.html",
    "cover": "./101.jpg"
  },
  {
    "title": "盲少爷的小女仆2023",
    "region": "中国大陆",
    "type": "网剧",
    "year": "2023",
    "genre": "爱情,剧情",
    "oneLine": "为还债成为盲眼少爷的女仆,却发现他暗中密谋一场颠覆家族的复仇。",
    "link": "movie-102.html",
    "cover": "./102.jpg"
  },
  {
    "title": "我是赵传奇",
    "region": "中国内地",
    "type": "剧集",
    "year": "2024",
    "genre": "剧情/传记",
    "oneLine": "一个叫“传奇”的普通小贩,在四十年改革开放浪潮中,三次登顶首富,三次锒铛入狱。",
    "link": "movie-103.html",
    "cover": "./103.jpg"
  },
  {
    "title": "小野田的丛林万夜",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "战争,剧情",
    "oneLine": "二战结束三十年后,日军士兵小野田在菲律宾丛林里依然为一场早已结束的战争而战。",
    "link": "movie-104.html",
    "cover": "./104.jpg"
  },
  {
    "title": "对立面",
    "region": "美国",
    "type": "电影",
    "year": "2020",
    "genre": "惊悚,悬疑",
    "oneLine": "一对失散二十年的双胞胎姐妹重逢后约定互换人生,其中一人却在第七天离奇死亡。",
    "link": "movie-105.html",
    "cover": "./105.jpg"
  },
  {
    "title": "祖先开眼国语",
    "region": "香港",
    "type": "电影",
    "year": "1992",
    "genre": "喜剧,家庭,奇幻",
    "oneLine": "不肖子孙要在祖坟上盖夜总会,气活了棺材里的祖先爷,他带着一群古代鬼魂大闹现代香港。",
    "link": "movie-106.html",
    "cover": "./106.jpg"
  },
  {
    "title": "国家要案",
    "region": "中国",
    "type": "电视剧",
    "year": "2024",
    "genre": "政治,悬疑",
    "oneLine": "一桩看似普通的交通事故,牵出横跨政商两界的惊天腐败网络。",
    "link": "movie-107.html",
    "cover": "./107.jpg"
  },
  {
    "title": "珍与艾玛",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/同性/公路",
    "oneLine": "七十岁的珍查出癌症,她带上绝交了三十年的前女友艾玛,踏上横跨美国的最后旅程。",
    "link": "movie-108.html",
    "cover": "./108.jpg"
  },
  {
    "title": "哥你好",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧/奇幻",
    "oneLine": "傲娇的职场女强人意外穿越回1998年,发现自己竟成了正在追求妈妈的高中傻小子“哥”。",
    "link": "movie-109.html",
    "cover": "./109.jpg"
  },
  {
    "title": "海的誓言",
    "region": "中国大陆",
    "type": "电影",
    "year": "2003",
    "genre": "爱情,剧情",
    "oneLine": "少年在礁石上刻下誓言,十三年后潮水磨平了字,却磨不平两个人错位的人生。",
    "link": "movie-110.html",
    "cover": "./110.jpg"
  },
  {
    "title": "亱亱春宵",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "爱情,剧情,情色",
    "oneLine": "六十年代香港,一名舞女与三个男人的一夜情,却横跨她整个三十年人生。",
    "link": "movie-111.html",
    "cover": "./111.jpg"
  },
  {
    "title": "最后吃人族",
    "region": "印度尼西亚/美国",
    "type": "电影",
    "year": "2024",
    "genre": "恐怖/冒险/惊悚",
    "oneLine": "一支人类学纪录片团队深入巴布亚雨林,发现最后一个食人族部落,而他们拍摄的不是吃人族,而是吃人族最后一个幸存者的复仇。",
    "link": "movie-112.html",
    "cover": "./112.jpg"
  },
  {
    "title": "怒火羔羊国语",
    "region": "香港",
    "type": "电影",
    "year": "2024",
    "genre": "动作,犯罪,悬疑",
    "oneLine": "一名卧底警察被发现惨死,他的搭档与仇家联手,在黑白两道夹缝中追查真相。",
    "link": "movie-113.html",
    "cover": "./113.jpg"
  },
  {
    "title": "令人耳朵腐烂的爱",
    "region": "西班牙",
    "type": "电影",
    "year": "2023",
    "genre": "恐怖爱情",
    "oneLine": "失聪的花店老板爱上了邻居女孩,他用自制的扩音器偷听她的一切,直到声音具象化为腐烂的蛆虫。",
    "link": "movie-114.html",
    "cover": "./114.jpg"
  },
  {
    "title": "逆女泰瑞丝",
    "region": "法国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,惊悚",
    "oneLine": "母亲去世后,泰瑞丝继承了整座葡萄酒庄园,条件是必须和庄园总管结婚,而她决定烧掉一切。",
    "link": "movie-115.html",
    "cover": "./115.jpg"
  },
  {
    "title": "青春无季",
    "region": "日本",
    "type": "电影",
    "year": "2022",
    "genre": "青春剧情",
    "oneLine": "面临废校危机的北海道乡下高中,六个被贴上“废柴”标签的学生,决定靠玩滑板在全国大赛上拯救学校。",
    "link": "movie-116.html",
    "cover": "./116.jpg"
  },
  {
    "title": "牛郎织女",
    "region": "中国大陆",
    "type": "电影",
    "year": "2018",
    "genre": "奇幻/爱情/古装",
    "oneLine": "当织女成为天庭996的纺织女工,牛郎是个欠债的农村光棍,他们的爱情被写成一场营销骗局。",
    "link": "movie-117.html",
    "cover": "./117.jpg"
  },
  {
    "title": "十条命",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "奇幻,家庭,冒险",
    "oneLine": "工作狂爸爸意外被困在了一只猫的身体里,而且只剩下最后一条命,必须在九次鲁莽的猫命用尽前修复与女儿的关系。",
    "link": "movie-118.html",
    "cover": "./118.jpg"
  },
  {
    "title": "独白",
    "region": "法国",
    "type": "电视剧",
    "year": "2017",
    "genre": "剧情/实验",
    "oneLine": "一个房间,一个女人,一盏灯,她用长达四个小时的独白,撕开了一个家庭三代人的伤口。",
    "link": "movie-119.html",
    "cover": "./119.jpg"
  },
  {
    "title": "吉他狂想曲",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/音乐",
    "oneLine": "一把遗失的旧吉他将落魄青年与隐退摇滚传奇的命运悄然相连。",
    "link": "movie-120.html",
    "cover": "./120.jpg"
  },
  {
    "title": "哆基朴的天空",
    "region": "韩国",
    "type": "电影",
    "year": "2023",
    "genre": "动画,家庭,奇幻",
    "oneLine": "一坨被遗弃在乡间小路上的狗屎,梦想长出翅膀,成为夜空中最亮的星星。",
    "link": "movie-121.html",
    "cover": "./121.jpg"
  },
  {
    "title": "妖精琳琳的秘密",
    "region": "日本",
    "type": "动画剧集",
    "year": "2026",
    "genre": "奇幻/治愈/日常",
    "oneLine": "一个能看见妖精的高中女生,发现学校里最孤僻的同学“琳琳”本身就是一只失去记忆的妖精。",
    "link": "movie-122.html",
    "cover": "./122.jpg"
  },
  {
    "title": "妈妈,我不想坐牢",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2020",
    "genre": "剧情/犯罪/家庭",
    "oneLine": "16岁少年因持刀抢劫面临三年刑期,一名女社工试图在他的母亲彻底放弃他之前,拉他一把。",
    "link": "movie-123.html",
    "cover": "./123.jpg"
  },
  {
    "title": "我不是你的黑鬼",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "传记/纪录片/历史",
    "oneLine": "根据詹姆斯·鲍德温未完手稿改编,三名被暗杀的民权领袖与今日美国的隔空对话。",
    "link": "movie-124.html",
    "cover": "./124.jpg"
  },
  {
    "title": "朵儿的战争",
    "region": "中国大陆",
    "type": "电影",
    "year": "2015",
    "genre": "剧情/战争",
    "oneLine": "抗战末期,一个不识字的东北村妇朵儿,用一口铁锅和地里刨出的地雷,独自杀了十七个鬼子。",
    "link": "movie-125.html",
    "cover": "./125.jpg"
  },
  {
    "title": "与凤飞",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "奇幻,爱情,古装",
    "oneLine": "凤凰族公主为报恩嫁给病弱书生,却不知他是百年前封印她的仙君转世,而这场婚姻就是她“还债”的终点。",
    "link": "movie-126.html",
    "cover": "./126.jpg"
  },
  {
    "title": "天上的孩子",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "剧情家庭",
    "oneLine": "一个住在天眼FAST附近的留守儿童,坚信自己能通过射电望远镜听到去世妈妈的声音。",
    "link": "movie-127.html",
    "cover": "./127.jpg"
  },
  {
    "title": "马克再次出击",
    "region": "美国",
    "type": "电影",
    "year": "2026",
    "genre": "动作/喜剧",
    "oneLine": "过气特工马克退休后成为超市保安,当宿敌卷土重来时,他必须用购物车和锅盖再次拯救世界。",
    "link": "movie-128.html",
    "cover": "./128.jpg"
  },
  {
    "title": "我有我的天堂",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/家庭",
    "oneLine": "贵州山村的农妇痴迷唱歌,全村骂她不正经,她却唱上了国家大剧院的舞台。",
    "link": "movie-129.html",
    "cover": "./129.jpg"
  },
  {
    "title": "七彩难兄难弟",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧/剧情/温情",
    "oneLine": "七个在公屋长大的老男孩,因其中一人的葬礼重聚,决定完成年轻时拍一部“七彩电影”的荒唐遗愿。",
    "link": "movie-130.html",
    "cover": "./130.jpg"
  },
  {
    "title": "新七侠五义之屠龙案",
    "region": "中国大陆",
    "type": "网络电影",
    "year": "2025",
    "genre": "武侠,悬疑,古装",
    "oneLine": "一桩灭门惨案牵出前朝“屠龙”密诏,展昭与白玉堂被迫联手,却发现幕后操盘手是包拯。",
    "link": "movie-131.html",
    "cover": "./131.jpg"
  },
  {
    "title": "吃货拯救世界",
    "region": "中国大陆",
    "type": "网络剧",
    "year": "2023",
    "genre": "喜剧,奇幻",
    "oneLine": "平凡的吃货少女意外获得“食神之勺”,每做一道菜就能开启一个拯救异世界的传送门。",
    "link": "movie-132.html",
    "cover": "./132.jpg"
  },
  {
    "title": "风骚坏姊妹",
    "region": "美国",
    "type": "剧集",
    "year": "2022",
    "genre": "喜剧、剧情、青春",
    "oneLine": "保守小镇上的三姐妹合开了一家地下“坏女孩培训班”,专教乖乖女抽烟、逃课和说脏话,直到镇长女儿来报名。",
    "link": "movie-133.html",
    "cover": "./133.jpg"
  },
  {
    "title": "魔战",
    "region": "香港",
    "type": "电影",
    "year": "1984",
    "genre": "恐怖/动作",
    "oneLine": "茅山道士大战南洋降头师,僵尸与蛊虫齐飞,砍刀共符咒一色,只为抢夺一具会流泪的女尸。",
    "link": "movie-134.html",
    "cover": "./134.jpg"
  },
  {
    "title": "自然人性的力量",
    "region": "英国",
    "type": "纪录片/系列片",
    "year": "2025",
    "genre": "自然/哲学",
    "oneLine": "对比人类文明与动物社会,得出惊悚结论:人性中的“善”其实是反自然的后天规训。",
    "link": "movie-135.html",
    "cover": "./135.jpg"
  },
  {
    "title": "雷霆悍将",
    "region": "美国",
    "type": "剧集",
    "year": "2024",
    "genre": "动作/悬疑/警匪",
    "oneLine": "一支精锐特警小队在一次任务中被团灭,唯一幸存者必须在内鬼环伺的警局内部找出真凶。",
    "link": "movie-136.html",
    "cover": "./136.jpg"
  },
  {
    "title": "辣死你妈",
    "region": "马来西亚",
    "type": "电影",
    "year": "2022",
    "genre": "喜剧,恐怖",
    "oneLine": "叛逆少女被妈妈的祖传辣椒酱“辣”进阴间,只有学会做菜才能还阳,但菜谱里藏着家族的杀人史。",
    "link": "movie-137.html",
    "cover": "./137.jpg"
  },
  {
    "title": "水乡危情粤语",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,犯罪,悬疑",
    "oneLine": "广东水乡两大家族因走私水道起冲突,一封意外的匿名信揭开了埋在水底二十年的碎尸案。",
    "link": "movie-138.html",
    "cover": "./138.jpg"
  },
  {
    "title": "去夏威夷的票",
    "region": "日本",
    "type": "电影",
    "year": "2025",
    "genre": "剧情,治愈",
    "oneLine": "癌症晚期的母亲,唯一的心愿是让全家人一起去夏威夷旅行。",
    "link": "movie-139.html",
    "cover": "./139.jpg"
  },
  {
    "title": "我所知道她的二三事",
    "region": "中国香港",
    "type": "电影",
    "year": "2026",
    "genre": "剧情,文艺",
    "oneLine": "一个男人在葬礼上拼凑亡妻的人生碎片,却发现她曾拥有另一个完全不同的身份。",
    "link": "movie-140.html",
    "cover": "./140.jpg"
  },
  {
    "title": "代课教师",
    "region": "中国大陆",
    "type": "电影",
    "year": "2019",
    "genre": "剧情/教育/社会",
    "oneLine": "村小最后一个代课教师在撤点并校前,为仅剩的三名学生上完最后一堂人生课。",
    "link": "movie-141.html",
    "cover": "./141.jpg"
  },
  {
    "title": "三十极夜",
    "region": "美国",
    "type": "电影",
    "year": "2007",
    "genre": "恐怖,惊悚",
    "oneLine": "阿拉斯加小镇进入每年三十天的极夜,一群嗜血吸血鬼趁黑而至,居民只能在无尽黑暗中死战求生。",
    "link": "movie-142.html",
    "cover": "./142.jpg"
  },
  {
    "title": "格斗少年菀得",
    "region": "韩国",
    "type": "电影",
    "year": "2023",
    "genre": "动作,剧情,体育",
    "oneLine": "被全校师生视为“定时炸弹”的问题少年菀得,在地下格斗场遇到了改变他一生的落魄教练。",
    "link": "movie-143.html",
    "cover": "./143.jpg"
  },
  {
    "title": "鬼灭之刃剧场版无限列车篇",
    "region": "日本",
    "type": "动画电影",
    "year": "2020",
    "genre": "动作、奇幻、热血",
    "oneLine": "炭治郎一行登上无限列车,与炎柱炼狱杏寿郎并肩作战,直面能让人类陷入最深美梦的鬼·魇梦。 炭治郎一行登上无限列车,与炎柱炼狱杏寿郎一同对抗下弦之壹·魇梦,闯入一场无法醒来的幸福梦境。",
    "link": "movie-144.html",
    "cover": "./144.jpg"
  },
  {
    "title": "少年师爷之智慧丝路",
    "region": "中国大陆",
    "type": "动画剧集",
    "year": "2025",
    "genre": "冒险,历史,悬疑",
    "oneLine": "天才少年师爷踏上古老丝绸之路,用智慧破解连环谜案,却发现每颗宝石背后都藏着一个惊天秘密。",
    "link": "movie-145.html",
    "cover": "./145.jpg"
  },
  {
    "title": "亲兄弟",
    "region": "中国大陆",
    "type": "电影",
    "year": "2022",
    "genre": "剧情/犯罪",
    "oneLine": "弟弟为供哥哥读书误入诈骗团伙,十年后成为警察的哥哥亲手逮捕了他。",
    "link": "movie-146.html",
    "cover": "./146.jpg"
  },
  {
    "title": "最卑鄙的谋杀",
    "region": "英国",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑,犯罪",
    "oneLine": "一个密闭的暴风雪山庄里,死者留下线索指认凶手就是自己。",
    "link": "movie-147.html",
    "cover": "./147.jpg"
  },
  {
    "title": "军官与绅士",
    "region": "英国",
    "type": "剧集",
    "year": "2024",
    "genre": "爱情,历史",
    "oneLine": "维多利亚时代,一位出身贵族的军官爱上了他服役军舰上的一名男性军需官,两人在风暴与道德夹缝中求生。",
    "link": "movie-148.html",
    "cover": "./148.jpg"
  },
  {
    "title": "莲花",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/悬疑",
    "oneLine": "一只在高原天葬台边盛开的莲花,将三个藏民的命运与一个不可言说的秘密纠缠了二十年。",
    "link": "movie-149.html",
    "cover": "./149.jpg"
  },
  {
    "title": "飞车女童党",
    "region": "中国香港",
    "type": "电影",
    "year": "1993",
    "genre": "动作,剧情,青春",
    "oneLine": "1993年的香港深水埗,四个底层少女靠偷摩托车飙车为生,直到她们偷了一辆属于黑帮大佬的“幸运”车。",
    "link": "movie-150.html",
    "cover": "./150.jpg"
  },
  {
    "title": "命案",
    "region": "中国香港",
    "type": "电影",
    "year": "2023",
    "genre": "犯罪,悬疑,惊悚",
    "oneLine": "一位痴迷风水的命理师,一个天生反社会的茶餐厅少东,一具女尸把他们的八字彻底钉在一起。",
    "link": "movie-151.html",
    "cover": "./1.jpg"
  },
  {
    "title": "家后",
    "region": "中国台湾",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/家庭",
    "oneLine": "一个台南老字号小吃摊面临拆迁,三代女人在一碗碗担仔面里吵出了家的真正味道。",
    "link": "movie-152.html",
    "cover": "./2.jpg"
  },
  {
    "title": "三色之红",
    "region": "法国/波兰",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/心理",
    "oneLine": "退休的窃听专家在监听邻居时,发现整栋楼的所有住户竟然都是同一场灭门案的远亲。",
    "link": "movie-153.html",
    "cover": "./3.jpg"
  },
  {
    "title": "仿形魔",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "恐怖/科幻/悬疑",
    "oneLine": "东京出现一种寄生生物,它会完全复制宿主的外貌和记忆,然后当着本人的面取代他的生活。",
    "link": "movie-154.html",
    "cover": "./4.jpg"
  },
  {
    "title": "血婚新娘",
    "region": "西班牙",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/惊悚/恐怖",
    "oneLine": "她嫁入了这片土地最富有的家族,直到婚礼当晚她才明白,新娘的“初夜”不是给新郎,而是给地下的“它”。",
    "link": "movie-155.html",
    "cover": "./5.jpg"
  },
  {
    "title": "残酷的复仇",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "动作,惊悚,犯罪",
    "oneLine": "退休杀手平静生活被打破,他发现追杀自己的人竟是曾经的“亲生女儿”。",
    "link": "movie-156.html",
    "cover": "./6.jpg"
  },
  {
    "title": "病毒32秒",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "科幻/灾难",
    "oneLine": "一架航班上出现致命病毒,发病前有32秒预警,每次预警后时间会重置,但少一个人。",
    "link": "movie-157.html",
    "cover": "./7.jpg"
  },
  {
    "title": "为了儿童的最大利益",
    "region": "瑞典",
    "type": "电影",
    "year": "2025",
    "genre": "剧情伦理",
    "oneLine": "一对同性恋夫妇为争夺代孕子女的抚养权,揭开了社会福利制度的冰冷面纱。",
    "link": "movie-158.html",
    "cover": "./8.jpg"
  },
  {
    "title": "边境杀手",
    "region": "墨西哥/美国",
    "type": "电影",
    "year": "2023",
    "genre": "动作/惊悚",
    "oneLine": "为了找到杀害妻女的毒枭,一名前特种兵在美墨边境挖了一条直通毒枭老巢的百米地道。",
    "link": "movie-159.html",
    "cover": "./9.jpg"
  },
  {
    "title": "达尔文奖",
    "region": "美国",
    "type": "剧集",
    "year": "2024",
    "genre": "喜剧,黑色幽默",
    "oneLine": "每集讲述一个“通过愚蠢方式杀死自己,淘汰劣质基因”的真实改编荒诞故事。",
    "link": "movie-160.html",
    "cover": "./10.jpg"
  },
  {
    "title": "寡妇春情",
    "region": "中国台湾",
    "type": "电影",
    "year": "1968",
    "genre": "爱情/剧情",
    "oneLine": "海边渔村的年轻寡妇与一个沉默的哑巴逃兵,在禁忌与欲望之间展开了无声的纠缠。",
    "link": "movie-161.html",
    "cover": "./11.jpg"
  },
  {
    "title": "开心快活人",
    "region": "中国香港",
    "type": "电影",
    "year": "1989",
    "genre": "喜剧,动作",
    "oneLine": "一位生性乐观的泊车小弟意外卷入黑帮阴谋,不得不靠车技和运气拯救心上人。",
    "link": "movie-162.html",
    "cover": "./12.jpg"
  },
  {
    "title": "拦截目击者",
    "region": "韩国",
    "type": "电影",
    "year": "2020",
    "genre": "悬疑,犯罪",
    "oneLine": "黑帮杀人案的唯一目击者被警方安置在孤岛别墅,但当杀手杀到时,她发现保护自己的警察,才是真正的内鬼。",
    "link": "movie-163.html",
    "cover": "./13.jpg"
  },
  {
    "title": "降龙神掌苏乞儿",
    "region": "中国大陆",
    "type": "网络电影",
    "year": "2022",
    "genre": "动作、武侠、奇幻",
    "oneLine": "苏乞儿原本只会一套残破的降龙掌,直到他发现自己掌力的来源不是武功,而是体内封印的一条真龙。",
    "link": "movie-164.html",
    "cover": "./14.jpg"
  },
  {
    "title": "巫师与汉娜·蒙塔娜在船上",
    "region": "美国",
    "type": "电影",
    "year": "2023",
    "genre": "奇幻/喜剧/音乐",
    "oneLine": "杰洛特猎魔途中被传送上一艘游轮,偶像汉娜·蒙塔娜正在台上唱《最佳两世界》,魔法与流行乐炸了。",
    "link": "movie-165.html",
    "cover": "./15.jpg"
  },
  {
    "title": "锁住有情天",
    "region": "中国台湾",
    "type": "剧集",
    "year": "2024",
    "genre": "爱情/奇幻/剧情",
    "oneLine": "每当她和室友产生“爱情”的念头,两人就会被一股神秘力量锁在公寓里,直到爱情消失才能出门。",
    "link": "movie-166.html",
    "cover": "./16.jpg"
  },
  {
    "title": "广岛之恋",
    "region": "法国/日本",
    "type": "电影",
    "year": "1959",
    "genre": "爱情,剧情",
    "oneLine": "在核爆废墟上,一名法国女演员与一名日本建筑师纠缠了二十四小时的肉体与回忆。",
    "link": "movie-167.html",
    "cover": "./17.jpg"
  },
  {
    "title": "呼叫助产士 第三季",
    "region": "英国",
    "type": "剧集",
    "year": "2025",
    "genre": "剧情/历史/医学",
    "oneLine": "第三季时间来到1959年,助产士们面对了第一例因核泄漏造成的畸形胎儿。",
    "link": "movie-168.html",
    "cover": "./18.jpg"
  },
  {
    "title": "王牌天神续集",
    "region": "美国",
    "type": "电影",
    "year": "2026",
    "genre": "喜剧,奇幻,剧情",
    "oneLine": "布鲁斯拥有了上帝全部能力,却发现最大的神迹是让世界忘了有神。",
    "link": "movie-169.html",
    "cover": "./19.jpg"
  },
  {
    "title": "柚木家的四兄弟",
    "region": "日本",
    "type": "剧集",
    "year": "2024",
    "genre": "家庭剧情",
    "oneLine": "父母早逝后,四位性格迥异的兄弟在同一个屋檐下,用笨拙的方式守护着这个家。",
    "link": "movie-170.html",
    "cover": "./20.jpg"
  },
  {
    "title": "灵犬莱西",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "家庭,冒险",
    "oneLine": "被卖掉的一只牧羊犬从苏格兰最北端穿越整个英国,只为回到小主人身边,而小主人也在反向寻找它。",
    "link": "movie-171.html",
    "cover": "./21.jpg"
  },
  {
    "title": "神烦警探第一季",
    "region": "美国",
    "type": "电视剧",
    "year": "2013",
    "genre": "喜剧/犯罪",
    "oneLine": "全警局最幼稚的探员和最严肃的新局长,被迫组成最搞笑的犯罪打击搭档。",
    "link": "movie-172.html",
    "cover": "./22.jpg"
  },
  {
    "title": "笨人晚宴",
    "region": "美国",
    "type": "电影",
    "year": "2026",
    "genre": "喜剧,黑色幽默",
    "oneLine": "华尔街精英们每月举办“笨人晚宴”,邀请最蠢的人当玩具,这次他们请了个数学天才。",
    "link": "movie-173.html",
    "cover": "./23.jpg"
  },
  {
    "title": "秘密指挥",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "悬疑/战争",
    "oneLine": "一座与世隔绝的地下指挥所里,五名军官发现他们之中藏着一个身份不明的间谍。",
    "link": "movie-174.html",
    "cover": "./24.jpg"
  },
  {
    "title": "爱·憾事",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/家庭",
    "oneLine": "如果能让母亲临终前原谅自己,你愿意付出什么?他选择带着现在的记忆,回到母亲最恨他的那一天。",
    "link": "movie-175.html",
    "cover": "./25.jpg"
  },
  {
    "title": "钻石舌头",
    "region": "美国",
    "type": "电影",
    "year": "2004",
    "genre": "犯罪/喜剧/动作",
    "oneLine": "一名靠三寸不烂之舌帮黑帮脱罪的律师,某天醒来发现自己说出的每一句话都会成真。",
    "link": "movie-176.html",
    "cover": "./26.jpg"
  },
  {
    "title": "心碎情歌",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "爱情,音乐,剧情",
    "oneLine": "一个过气歌手靠写“心碎情歌”再度翻红,但每一首爆款歌曲,都精准预言了前女友下一段恋情的悲剧结局。",
    "link": "movie-177.html",
    "cover": "./27.jpg"
  },
  {
    "title": "小圆满",
    "region": "中国香港/中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "家庭/喜剧",
    "oneLine": "除夕夜,一家三代人因一锅炖了三天的“团圆汤”被迫直面所有心结与谎言。",
    "link": "movie-178.html",
    "cover": "./28.jpg"
  },
  {
    "title": "商战街",
    "region": "中国香港",
    "type": "剧集",
    "year": "2022",
    "genre": "剧情/商战",
    "oneLine": "中环最不起眼的一条后巷,五个破产的金融骗子联手,准备做空自己曾经打工的千亿财阀。",
    "link": "movie-179.html",
    "cover": "./29.jpg"
  },
  {
    "title": "鬼勾魂",
    "region": "泰国",
    "type": "电视剧",
    "year": "2024",
    "genre": "恐怖,悬疑,灵异",
    "oneLine": "夜夜梦见同一个红衣女人索命,七个互不相识的人发现他们前世是同一个人。",
    "link": "movie-180.html",
    "cover": "./30.jpg"
  },
  {
    "title": "一条叫王子的狗",
    "region": "英国",
    "type": "电影",
    "year": "2020",
    "genre": "家庭/剧情",
    "oneLine": "一条被遗弃的老狗走进了自闭症男孩的世界,用最简单的方式教会了他拥抱与告别。",
    "link": "movie-181.html",
    "cover": "./31.jpg"
  },
  {
    "title": "从山上看",
    "region": "法国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,历史",
    "oneLine": "一名法国哨兵在阿尔卑斯山孤独驻守三年,突然发现山脚下的小镇在一天之内凭空消失了。",
    "link": "movie-182.html",
    "cover": "./32.jpg"
  },
  {
    "title": "幸福保卫战",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2013",
    "genre": "剧情/家庭/喜剧",
    "oneLine": "一对结婚十五年的夫妻,在平淡生活中发起了一场荒诞又认真的“幸福保卫战”。",
    "link": "movie-183.html",
    "cover": "./33.jpg"
  },
  {
    "title": "明星大侦探之明星烧脑时间",
    "region": "中国大陆",
    "type": "综艺/互动剧",
    "year": "2025",
    "genre": "悬疑,推理,真人秀",
    "oneLine": "六位明星被困在直播密室,只有解开自己设计的完美谋杀案才能逃生。",
    "link": "movie-184.html",
    "cover": "./34.jpg"
  },
  {
    "title": "陆小凤传奇之绣花大盗",
    "region": "中国香港",
    "type": "电影",
    "year": "1978",
    "genre": "武侠,悬疑",
    "oneLine": "一个身穿红衣、绣着牡丹的大盗接连犯下惊天大案,爱管闲事的四条眉毛陆小凤再次被卷入迷局。",
    "link": "movie-185.html",
    "cover": "./35.jpg"
  },
  {
    "title": "海上男儿",
    "region": "台湾",
    "type": "电视剧",
    "year": "2024",
    "genre": "剧情/同性/家庭",
    "oneLine": "世代捕鱼的渔村青年爱上外地来的海洋科考队员,父亲说“你如果跟男人跑,就把你绑在船锚上沉海”。",
    "link": "movie-186.html",
    "cover": "./36.jpg"
  },
  {
    "title": "报告王爷,王妃是只猫",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2021",
    "genre": "古装/奇幻/爱情",
    "oneLine": "特警苏小晚意外穿越成战神的王妃,更离谱的是,她每天深夜会变成一只猫,而王爷居然有严重的猫毛过敏。",
    "link": "movie-187.html",
    "cover": "./37.jpg"
  },
  {
    "title": "亡命救护",
    "region": "韩国",
    "type": "电影",
    "year": "2025",
    "genre": "动作,惊悚,犯罪",
    "oneLine": "黑帮老大在救护车上劫持了医生,却发现车上还有一名孕妇、一名警察和被调包的器官冷藏箱。",
    "link": "movie-188.html",
    "cover": "./38.jpg"
  },
  {
    "title": "布杜落水遇救记",
    "region": "法国",
    "type": "电影",
    "year": "1932",
    "genre": "喜剧/爱情",
    "oneLine": "一个巴黎书商救了一个跳河的流浪汉,流浪汉却用恩人的房子、老婆和名声作为回报。",
    "link": "movie-189.html",
    "cover": "./39.jpg"
  },
  {
    "title": "下一个圣诞节见",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "爱情/喜剧/奇幻",
    "oneLine": "单身女教师发誓不过圣诞节,却意外被困在“圣诞前夕”的时间循环里,除非她找到真爱。",
    "link": "movie-190.html",
    "cover": "./40.jpg"
  },
  {
    "title": "艾美的世界",
    "region": "美国",
    "type": "电影",
    "year": "2023",
    "genre": "剧情、奇幻、悬疑",
    "oneLine": "一位精神科医生发现,他那个声称能看到平行宇宙的女病人艾美,描述的场景竟然都真实发生了。",
    "link": "movie-191.html",
    "cover": "./41.jpg"
  },
  {
    "title": "西部联盟",
    "region": "美国",
    "type": "电影",
    "year": "2026",
    "genre": "科幻,西部",
    "oneLine": "在AI统治的废土西部,最后一个人类牛仔必须联合三名觉醒的机器人赏金猎人,去炸毁“母脑”。",
    "link": "movie-192.html",
    "cover": "./42.jpg"
  },
  {
    "title": "好人、巴特与洛基",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "西部犯罪",
    "oneLine": "一个正直的警长、一个油滑的骗子、一个沉默的印第安猎人,三人押送同一名囚犯,却各怀鬼胎。",
    "link": "movie-193.html",
    "cover": "./43.jpg"
  },
  {
    "title": "一棵树",
    "region": "法国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/奇幻",
    "oneLine": "老屋庭院里那棵百年橡树突然开口说话,它说它是家族死去族长的“灵”,要重新决定土地归属。",
    "link": "movie-194.html",
    "cover": "./44.jpg"
  },
  {
    "title": "超极限",
    "region": "日本",
    "type": "动画电影",
    "year": "2021",
    "genre": "科幻,动作,体育",
    "oneLine": "在近未来,足球运动员都操纵着巨型机甲进行比赛,一个失去双腿的天才少年,用脑机接口驾驶机甲,向世界宣告他还能踢。",
    "link": "movie-195.html",
    "cover": "./45.jpg"
  },
  {
    "title": "车队",
    "region": "德国",
    "type": "剧集",
    "year": "2027",
    "genre": "惊悚/悬疑/公路",
    "oneLine": "横跨欧洲的货运线路上,多名卡车司机离奇失踪,一名女司机发现每个案发现场都留下了同一个神秘涂鸦。",
    "link": "movie-196.html",
    "cover": "./46.jpg"
  },
  {
    "title": "太阳总在左边",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "公路/文艺",
    "oneLine": "失去儿子的藏族父亲独自驾车横穿羌塘无人区,副驾驶放着儿子的骨灰,太阳始终在他左边。",
    "link": "movie-197.html",
    "cover": "./47.jpg"
  },
  {
    "title": "小叮当:永无兽传奇",
    "region": "美国",
    "type": "动画电影",
    "year": "2026",
    "genre": "奇幻/冒险/家庭",
    "oneLine": "仙子世界遭冰封,小叮当必须寻找传说中的永无兽,却发现它是一只被全世界遗弃的丑陋幼崽。",
    "link": "movie-198.html",
    "cover": "./48.jpg"
  },
  {
    "title": "克拉",
    "region": "中国大陆/韩国",
    "type": "电影",
    "year": "2024",
    "genre": "科幻/爱情/悬疑",
    "oneLine": "她购买了一个AI恋人完美复制已故男友,却发现真实的男友从未死过,而AI早已有了自我意识。",
    "link": "movie-199.html",
    "cover": "./49.jpg"
  },
  {
    "title": "疯囚长夜",
    "region": "美国",
    "type": "剧集",
    "year": "2024",
    "genre": "惊悚,悬疑,犯罪",
    "oneLine": "一座关押精神病罪犯的孤岛监狱发生停电,看守被杀,十二名囚犯必须在天亮前找出凶手。",
    "link": "movie-200.html",
    "cover": "./50.jpg"
  },
  {
    "title": "威斯康星死亡之旅",
    "region": "美国",
    "type": "电影",
    "year": "2018",
    "genre": "恐怖/惊悚/公路",
    "oneLine": "四个朋友穿越威斯康星州暴风雪中的无人公路,一路遇到求救者、搭车人、抛锚车,没有一个活人。",
    "link": "movie-201.html",
    "cover": "./51.jpg"
  },
  {
    "title": "斯泰拉做出格",
    "region": "德国",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧,剧情,女性",
    "oneLine": "一个模范妻子突然决定“出轨一次就好”,结果出轨对象是她老公的老板,而老板要求长期合作。",
    "link": "movie-202.html",
    "cover": "./52.jpg"
  },
  {
    "title": "快乐的大脚2",
    "region": "美国",
    "type": "电影",
    "year": "2011",
    "genre": "动画/歌舞/家庭",
    "oneLine": "小企鹅埃里克的踢踏舞惊醒了海底沉睡的巨兽,整个帝企鹅家族陷入冰崩危机。",
    "link": "movie-203.html",
    "cover": "./53.jpg"
  },
  {
    "title": "我的小狮王",
    "region": "法国/比利时",
    "type": "电影",
    "year": "2019",
    "genre": "剧情/冒险/家庭",
    "oneLine": "一个10岁男孩和一只被遗弃的小狮子,在非洲大地上展开一场横跨千里的寻家之旅。",
    "link": "movie-204.html",
    "cover": "./54.jpg"
  },
  {
    "title": "骗子的故事",
    "region": "英国",
    "type": "电影",
    "year": "2025",
    "genre": "犯罪/剧情/悬疑",
    "oneLine": "一个骗子向心理医生讲述自己最成功的一场骗局,但医生发现——他才是被骗的那个人。",
    "link": "movie-205.html",
    "cover": "./55.jpg"
  },
  {
    "title": "樱之园",
    "region": "日本",
    "type": "电影",
    "year": "2019",
    "genre": "剧情,家庭,文艺",
    "oneLine": "四名同父异母的姐妹因父亲遗嘱被迫共同经营一座面临倒闭的百年樱桃园,而她们的母亲都曾是父亲的恋人。",
    "link": "movie-206.html",
    "cover": "./56.jpg"
  },
  {
    "title": "大桥梁",
    "region": "中国大陆",
    "type": "电影",
    "year": "2026",
    "genre": "剧情,灾难",
    "oneLine": "一座在建的超级大桥发生垮塌,总工程师发现设计图纸上的签名是自己的亡父。",
    "link": "movie-207.html",
    "cover": "./57.jpg"
  },
  {
    "title": "特殊身份",
    "region": "中国大陆",
    "type": "电影",
    "year": "2013",
    "genre": "动作,犯罪,警匪",
    "oneLine": "顶级卧底在最后任务中身份泄露,一边是警方追杀令,一边是黑帮生死局,他只能靠自己杀出一条血路。",
    "link": "movie-208.html",
    "cover": "./58.jpg"
  },
  {
    "title": "罗宾汉的滑稽冒险",
    "region": "英国",
    "type": "剧集",
    "year": "2024",
    "genre": "喜剧/冒险",
    "oneLine": "谢伍德森林被开发商盯上,罗宾汉带领一帮失业打工人用“合法抗议”的方式劫富济自己。",
    "link": "movie-209.html",
    "cover": "./59.jpg"
  },
  {
    "title": "月光光心慌慌4:煞回人间",
    "region": "美国",
    "type": "电影",
    "year": "2026",
    "genre": "恐怖,惊悚,血腥",
    "oneLine": "在劳瑞死去十年后,万圣节小镇迎来了杀戮狂潮,这一次戴面具的不是迈克尔,而是所有戴上那个面具的人。",
    "link": "movie-210.html",
    "cover": "./60.jpg"
  },
  {
    "title": "美丽舞者",
    "region": "俄罗斯",
    "type": "剧集",
    "year": "2024",
    "genre": "剧情,舞蹈,悬疑",
    "oneLine": "莫斯科大剧院首席舞者意外坠楼,替补舞者上位后,发现首席留下的日记中写着:“她不是自杀,她是被跳死的。",
    "link": "movie-211.html",
    "cover": "./61.jpg"
  },
  {
    "title": "磨坊女人",
    "region": "中国大陆",
    "type": "电影",
    "year": "2005",
    "genre": "剧情/历史/女性",
    "oneLine": "寡妇春枝守着石磨作坊二十年,直到县太爷要拆她的磨坊来修贞节牌坊,她磨出了第一滴血。",
    "link": "movie-212.html",
    "cover": "./62.jpg"
  },
  {
    "title": "毗邻而居",
    "region": "美国",
    "type": "电影",
    "year": "2018",
    "genre": "惊悚/剧情",
    "oneLine": "一对年轻夫妻搬进梦想家园,却发现自己被一群似乎“太完美”的邻居彻底包围监视。",
    "link": "movie-213.html",
    "cover": "./63.jpg"
  },
  {
    "title": "家在南三条",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2022",
    "genre": "剧情/都市/商战",
    "oneLine": "温州商人占领了石家庄南三条,最后被一个卖袜子的河北大爷赶了出去。",
    "link": "movie-214.html",
    "cover": "./64.jpg"
  },
  {
    "title": "琼·杰特:坏名誉",
    "region": "美国",
    "type": "纪录片/音乐传记片",
    "year": "2024",
    "genre": "传记、音乐、摇滚",
    "oneLine": "我想拥有一张坏名誉”,琼·杰特如何用一把吉他和一句口号,撕碎八十年代男性摇滚的统治。",
    "link": "movie-215.html",
    "cover": "./65.jpg"
  },
  {
    "title": "陪你到最后",
    "region": "荷兰",
    "type": "电影",
    "year": "2009",
    "genre": "剧情,爱情",
    "oneLine": "深爱的妻子患上绝症,丈夫在痛苦中不断出轨,他在陪伴与背叛中走向崩溃。",
    "link": "movie-216.html",
    "cover": "./66.jpg"
  },
  {
    "title": "赌侠粤语",
    "region": "香港",
    "type": "电影",
    "year": "1990",
    "genre": "喜剧/动作",
    "oneLine": "街头小赌徒误打误撞成为赌侠传人,却被迫与千门高手决战公海。",
    "link": "movie-217.html",
    "cover": "./67.jpg"
  },
  {
    "title": "死亡飞车:混乱之上",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "动作、惊悚",
    "oneLine": "最疯狂的死亡飞车不在监狱,而在城市街道,所有市民都是观众。",
    "link": "movie-218.html",
    "cover": "./68.jpg"
  },
  {
    "title": "花漾牌手",
    "region": "中国台湾",
    "type": "电影",
    "year": "2023",
    "genre": "喜剧,青春",
    "oneLine": "四个被退社的“废柴”学生,为了保住社团经费,必须在扑克大赛中打败全校最强的王牌战队。",
    "link": "movie-219.html",
    "cover": "./69.jpg"
  },
  {
    "title": "失业生国语",
    "region": "中国香港",
    "type": "电影",
    "year": "1981",
    "genre": "剧情/爱情",
    "oneLine": "一个视音乐为生命的富家子和一个为生活奔波的贫民窟少年,同是天涯失业生,用青春谱写一曲友谊与别离的悲歌。",
    "link": "movie-220.html",
    "cover": "./70.jpg"
  },
  {
    "title": "多情刀客无情刀短刀行",
    "region": "中国台湾",
    "type": "电影",
    "year": "2024",
    "genre": "武侠,动作,剧情",
    "oneLine": "沉默的短刀客被卷入十二年前的江湖恩怨,发现仇人竟是自己失散的父亲。",
    "link": "movie-221.html",
    "cover": "./71.jpg"
  },
  {
    "title": "想唱就唱2013",
    "region": "中国大陆",
    "type": "电影",
    "year": "2013",
    "genre": "剧情,音乐",
    "oneLine": "一张十年前的选秀报名表,让三个被生活磨平棱角的中年人,决定组团去北京找回那个未做完的梦。",
    "link": "movie-222.html",
    "cover": "./72.jpg"
  },
  {
    "title": "塔科马消防队第一季",
    "region": "美国",
    "type": "剧集",
    "year": "2023",
    "genre": "剧情,职业,群像",
    "oneLine": "在华盛顿州塔科马港,一群消防员不仅要对抗吞噬一切的烈焰,更要扑灭各自生活里的暗火。",
    "link": "movie-223.html",
    "cover": "./73.jpg"
  },
  {
    "title": "前任同盟",
    "region": "中国",
    "type": "电影",
    "year": "2024",
    "genre": "爱情喜剧",
    "oneLine": "三个被同一个渣男伤害过的女人,意外结成同盟,联手策划了一场完美复仇。",
    "link": "movie-224.html",
    "cover": "./74.jpg"
  },
  {
    "title": "杜宾巡官:白色毒药",
    "region": "德国",
    "type": "电影",
    "year": "2025",
    "genre": "犯罪/悬疑/动作",
    "oneLine": "杜宾巡官追查一种让人变成僵尸的白色粉末,却发现制毒师是警局内部的人。",
    "link": "movie-225.html",
    "cover": "./75.jpg"
  },
  {
    "title": "安塔与阿布拉历险记",
    "region": "土耳其",
    "type": "电影",
    "year": "2025",
    "genre": "冒险/家庭",
    "oneLine": "伊斯坦布尔大巴扎里,一对兄妹捡到一枚古老的硬币,从而被卷入一场穿梭于历史遗迹的追逐战。",
    "link": "movie-226.html",
    "cover": "./76.jpg"
  },
  {
    "title": "二加二等于三",
    "region": "法国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情、伦理",
    "oneLine": "一对中产夫妻维持11年的三人婚姻,因其中一任“第三者”的离开,数学等式轰然倒塌。",
    "link": "movie-227.html",
    "cover": "./77.jpg"
  },
  {
    "title": "核磁共振",
    "region": "罗马尼亚/德国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/悬疑",
    "oneLine": "一名德国籍罗马尼亚工人返乡后发现镇上开了一家“核磁共振”工厂,而工人们开始集体出现相同幻觉。",
    "link": "movie-228.html",
    "cover": "./78.jpg"
  },
  {
    "title": "北极百货的秋乃小姐",
    "region": "日本",
    "type": "电影",
    "year": "2025",
    "genre": "剧情,奇幻,职场",
    "oneLine": "秋乃在百货公司的员工电梯里按下了不存在的“B5”层,门打开后,她见到了三百年前失踪的创始人。",
    "link": "movie-229.html",
    "cover": "./79.jpg"
  },
  {
    "title": "将恋爱进行到底",
    "region": "日本",
    "type": "电视剧",
    "year": "2020",
    "genre": "爱情,医疗",
    "oneLine": "笨手笨脚的小护士为了追求“抖S”天才医生,拼命考进他的医院,却发现医生是个没有感情的医疗机器。",
    "link": "movie-230.html",
    "cover": "./80.jpg"
  },
  {
    "title": "花果山传",
    "region": "中国",
    "type": "剧集",
    "year": "2025",
    "genre": "古装/奇幻/动作",
    "oneLine": "成为齐天大圣之前,一只普通的石猴如何在弱肉强食的花果山步步为营,建立自己的王国。",
    "link": "movie-231.html",
    "cover": "./81.jpg"
  },
  {
    "title": "我们无法一起学习第一季",
    "region": "日本",
    "type": "动画",
    "year": "2019",
    "genre": "校园恋爱喜剧",
    "oneLine": "贫穷学霸男主被任命为两名天才美少女的私教,但这两个天才的偏科程度令人发指。",
    "link": "movie-232.html",
    "cover": "./82.jpg"
  },
  {
    "title": "圣城的女儿",
    "region": "印度",
    "type": "电影",
    "year": "2021",
    "genre": "剧情,历史,女性",
    "oneLine": "在印度圣城瓦拉纳西,一个低种姓的“庙妓”之女,试图用她那被神“诅咒”的歌声打破千年的枷锁。",
    "link": "movie-233.html",
    "cover": "./83.jpg"
  },
  {
    "title": "朗蒂尼亚姆",
    "region": "英国",
    "type": "电影",
    "year": "2023",
    "genre": "悬疑,剧情,历史",
    "oneLine": "一名考古学家发现“朗蒂尼亚姆”并非传说之城,而是一份被加密的核战避难所坐标。",
    "link": "movie-234.html",
    "cover": "./84.jpg"
  },
  {
    "title": "介于两者之间",
    "region": "法国/德国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,奇幻,悬疑",
    "oneLine": "一个女人在机场中转区醒来,发现自己既没有入境资格,也无法登机,因为她已经死了。",
    "link": "movie-235.html",
    "cover": "./85.jpg"
  },
  {
    "title": "坏孩子",
    "region": "中国台湾",
    "type": "电影",
    "year": "2023",
    "genre": "剧情,犯罪",
    "oneLine": "三好学生深夜纵火烧了校长室,被捕后却说出一句让所有大人沉默的话:“我只是想见我爸。",
    "link": "movie-236.html",
    "cover": "./86.jpg"
  },
  {
    "title": "正当的丑闻",
    "region": "法国",
    "type": "电影",
    "year": "2006",
    "genre": "剧情/悬疑",
    "oneLine": "一名记者发现自己揭露的政坛丑闻,其核心证据竟是被人精心伪造的。",
    "link": "movie-237.html",
    "cover": "./87.jpg"
  },
  {
    "title": "由内而外",
    "region": "法国,德国",
    "type": "电影",
    "year": "2020",
    "genre": "科幻,悬疑",
    "oneLine": "女子走进一家宣称“消除痛苦记忆”的诊所,醒来后发现自己的脸变成了最恨的人。",
    "link": "movie-238.html",
    "cover": "./88.jpg"
  },
  {
    "title": "佐贺偶像是传奇",
    "region": "日本",
    "type": "剧集,动画",
    "year": "2018",
    "genre": "喜剧,音乐,奇幻",
    "oneLine": "七个来自不同时代的僵尸少女被神秘制作人复活,组成史上最不可能的女团拯救佐贺县。",
    "link": "movie-239.html",
    "cover": "./89.jpg"
  },
  {
    "title": "圆梦公司",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2023",
    "genre": "剧情/奇幻",
    "oneLine": "一家看似普通的公司,声称能实现任何梦想,但每个客户都要付出一段记忆作为利息。",
    "link": "movie-240.html",
    "cover": "./90.jpg"
  },
  {
    "title": "暗黑",
    "region": "德国",
    "type": "剧集",
    "year": "2017",
    "genre": "科幻,悬疑,惊悚",
    "oneLine": "德国小镇一名男孩失踪,牵扯出四个家族跨越三代的时空秘密,以及世界末日的真相。",
    "link": "movie-241.html",
    "cover": "./91.jpg"
  },
  {
    "title": "情圣兄弟",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧、爱情",
    "oneLine": "两个恋爱小白成立“情圣工作室”,给客户打造浪漫,自己的感情却一塌糊涂。",
    "link": "movie-242.html",
    "cover": "./92.jpg"
  },
  {
    "title": "漫游",
    "region": "中国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,奇幻,公路",
    "oneLine": "为了寻找失踪30年的父亲,儿子进入父亲的“记忆漫游器”,却发现父亲一生都在一片仅200米的街道上无限循环。",
    "link": "movie-243.html",
    "cover": "./93.jpg"
  },
  {
    "title": "小蝙蝠侠圣诞大冒险",
    "region": "美国",
    "type": "动画电影",
    "year": "2024",
    "genre": "家庭,奇幻,冒险",
    "oneLine": "8岁男孩穿上自制蝙蝠装,要在圣诞夜拯救被“盗贼”绑架的圣诞老人。",
    "link": "movie-244.html",
    "cover": "./94.jpg"
  },
  {
    "title": "噤界",
    "region": "韩国",
    "type": "电影",
    "year": "2025",
    "genre": "恐怖/惊悚",
    "oneLine": "五个醒来发现喉咙被缝合的陌生人,被困在一座废弃医院里,发出声音就会引来地下的致命怪物。",
    "link": "movie-245.html",
    "cover": "./95.jpg"
  },
  {
    "title": "燕云台",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "历史/爱情/古装",
    "oneLine": "辽国宫变,三位萧家姐妹因爱反目,最终大姐萧燕燕以过人手腕,成为摄政太后推行汉制。",
    "link": "movie-246.html",
    "cover": "./96.jpg"
  },
  {
    "title": "花水木",
    "region": "日本",
    "type": "电影",
    "year": "2025",
    "genre": "爱情/剧情",
    "oneLine": "北海道一对情侣从高中到社会,历经十载异地恋与错过,那株花水木见证了他们所有的承诺。",
    "link": "movie-247.html",
    "cover": "./97.jpg"
  },
  {
    "title": "草原歌王",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "音乐/剧情/家庭",
    "oneLine": "一位玩说唱的蒙古族年轻人被迫把唱长调的爷爷从牧区送到城里,一路上两种音乐发生了奇妙的化学反应。",
    "link": "movie-248.html",
    "cover": "./98.jpg"
  },
  {
    "title": "庭院里的女人",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "剧情/家庭",
    "oneLine": "一桩尘封的豪门命案,让被困在庭院里的四个女人,同时踏上了各自的逃亡与觉醒之路。",
    "link": "movie-249.html",
    "cover": "./99.jpg"
  },
  {
    "title": "有话直说",
    "region": "日本",
    "type": "剧集",
    "year": "2025",
    "genre": "喜剧,生活,职场",
    "oneLine": "一个被裁员后患上“口无遮拦症候群”的中年男人,开始在便利店打工时对每个顾客说出真心话。",
    "link": "movie-250.html",
    "cover": "./100.jpg"
  },
  {
    "title": "神鹰敢死队",
    "region": "美国",
    "type": "电影",
    "year": "2026",
    "genre": "动作,战争,冒险",
    "oneLine": "一支被国家抛弃的特种小队,必须潜入毒枭控制的死亡丛林,抢在敌军之前摧毁自己亲手研发的生化武器。",
    "link": "movie-251.html",
    "cover": "./101.jpg"
  },
  {
    "title": "震撼真相",
    "region": "美国",
    "type": "电影",
    "year": "2019",
    "genre": "政治惊悚",
    "oneLine": "一份被军方封存七十年的报告意外曝光,揭露了美国史上最大规模的战争谎言。",
    "link": "movie-252.html",
    "cover": "./102.jpg"
  },
  {
    "title": "育儿大作战",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "家庭,喜剧",
    "oneLine": "患有强迫症的程序员爸爸,遇上了佛系散养的妻子,一场关于“科学育儿”的爆笑核战爆发。",
    "link": "movie-253.html",
    "cover": "./103.jpg"
  },
  {
    "title": "牙狼:魔戒之花",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "特摄/奇幻/动作",
    "oneLine": "黑暗势力以“永生之花”引诱人类堕落,一位继承牙狼之力的年轻画师必须画出斩断欲望的最后一笔。",
    "link": "movie-254.html",
    "cover": "./104.jpg"
  },
  {
    "title": "男人真命苦",
    "region": "日本",
    "type": "电影",
    "year": "2023",
    "genre": "剧情,家庭,社会写实",
    "oneLine": "被公司裁员的单亲爸爸,为了不丢脸每天假装上班,在公园和便利店之间消磨一整天。",
    "link": "movie-255.html",
    "cover": "./105.jpg"
  },
  {
    "title": "一级谋杀",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "犯罪/剧情/惊悚",
    "oneLine": "一位新晋检察官接手看似铁证的谋杀案,却发现凶手竟是三十年前另一桩冤案的受害者。",
    "link": "movie-256.html",
    "cover": "./106.jpg"
  },
  {
    "title": "夏天协奏曲",
    "region": "中国台湾",
    "type": "电影",
    "year": "2025",
    "genre": "爱情/音乐/奇幻",
    "oneLine": "一个失聪的前钢琴天才,在海边遇见了一位只能活在夏天的小提琴手。",
    "link": "movie-257.html",
    "cover": "./107.jpg"
  },
  {
    "title": "愤怒的葡萄2024",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,历史",
    "oneLine": "将经典文学移植到当代美国,讲述一个拉丁裔家庭在通胀和失业潮中,为了生存向西逃亡的现代悲歌。",
    "link": "movie-258.html",
    "cover": "./108.jpg"
  },
  {
    "title": "声不在高",
    "region": "中国大陆",
    "type": "电影",
    "year": "2020",
    "genre": "剧情/音乐/励志",
    "oneLine": "一个重度社恐的声乐老师,接手了全校最吵的差生合唱团,不得不开口说话。",
    "link": "movie-259.html",
    "cover": "./109.jpg"
  },
  {
    "title": "东春",
    "region": "日本",
    "type": "剧集",
    "year": "2023",
    "genre": "家庭/伦理",
    "oneLine": "东京精英女儿辞职回到东北农村老家,发现母亲藏着一本令人震惊的生存日记。",
    "link": "movie-260.html",
    "cover": "./110.jpg"
  },
  {
    "title": "圣米歇尔山:抵抗岁月的侵蚀",
    "region": "法国",
    "type": "纪录片",
    "year": "2024",
    "genre": "纪录/历史",
    "oneLine": "千年修道院圣米歇尔山正在被潮水和大风“吃掉”,一支国际修复队与时间赛跑,抢救这座上帝在人间的堡垒。",
    "link": "movie-261.html",
    "cover": "./111.jpg"
  },
  {
    "title": "舍己救人",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "灾难、动作",
    "oneLine": "一场特大山体滑坡掩埋隧道,退休消防教官与他叛逆的儿子被同时困在生死两端。",
    "link": "movie-262.html",
    "cover": "./112.jpg"
  },
  {
    "title": "酱狗",
    "region": "中国台湾",
    "type": "电影",
    "year": "2021",
    "genre": "剧情/喜剧",
    "oneLine": "生长在韩国但不会韩语的“台韩混血”,在夹缝中求生存,既不是“泡菜”也不是“卤肉饭”。",
    "link": "movie-263.html",
    "cover": "./113.jpg"
  },
  {
    "title": "蜘蛛侠",
    "region": "美国",
    "type": "电影",
    "year": "2026",
    "genre": "动作,科幻,冒险",
    "oneLine": "当平行宇宙的邪恶蜘蛛侠们入侵主世界,一个从未被蜘蛛咬过的普通人被迫穿上了战衣。",
    "link": "movie-264.html",
    "cover": "./114.jpg"
  },
  {
    "title": "重返20岁",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "奇幻/喜剧",
    "oneLine": "七十岁的恶婆婆被雷劈后变回二十岁,她决定参加女团选秀,没想到评委是自家孙女。",
    "link": "movie-265.html",
    "cover": "./115.jpg"
  },
  {
    "title": "疯狂游戏",
    "region": "韩国",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑/惊悚",
    "oneLine": "六人参加高额奖金密室游戏,输的人要被直播处刑,规则只有一个:别信任何人。",
    "link": "movie-266.html",
    "cover": "./116.jpg"
  },
  {
    "title": "奥斯维辛集中营的守卫",
    "region": "波兰/德国",
    "type": "电影",
    "year": "2023",
    "genre": "历史/剧情/战争",
    "oneLine": "九十三岁的退休老人被指控曾是奥斯维辛的纳粹守卫,他承认了,却说自己是“被逼的犹太人”。",
    "link": "movie-267.html",
    "cover": "./117.jpg"
  },
  {
    "title": "月光下的异世界之旅第二季",
    "region": "日本",
    "type": "剧集",
    "year": "2025",
    "genre": "动画/奇幻/冒险",
    "oneLine": "被女神嫌弃而流放下等异世界的男主,在第二季中开始反击诸神。",
    "link": "movie-268.html",
    "cover": "./118.jpg"
  },
  {
    "title": "爱在猫咪疗愈时",
    "region": "日本",
    "type": "电视剧",
    "year": "2023",
    "genre": "治愈,生活,喜剧",
    "oneLine": "一个拒绝与人交流的社恐,被迫接手了一家濒临倒闭的猫咪咖啡馆。",
    "link": "movie-269.html",
    "cover": "./119.jpg"
  },
  {
    "title": "近距交战",
    "region": "中国大陆",
    "type": "电影",
    "year": "2026",
    "genre": "动作,犯罪",
    "oneLine": "一名失手打死人的MMA冠军被判入狱,却在那里遇到了杀父仇人,而他必须隐藏身份与之做盟友。",
    "link": "movie-270.html",
    "cover": "./120.jpg"
  },
  {
    "title": "永顺永和",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "剧情/家庭",
    "oneLine": "湘西山寨里,瘸腿哥哥永顺带着哑巴弟弟永和,为了凑钱给病重的奶奶买药,踏上了偷挖兰草换钱的路。",
    "link": "movie-271.html",
    "cover": "./121.jpg"
  },
  {
    "title": "诡影",
    "region": "泰国",
    "type": "电影",
    "year": "2024",
    "genre": "恐怖,惊悚,悬疑",
    "oneLine": "一个整容失败的女孩惊恐地发现,镜子里自己的倒影开始不听从指挥,并试图在现实中取代她。",
    "link": "movie-272.html",
    "cover": "./122.jpg"
  },
  {
    "title": "玩偶杀手",
    "region": "日本",
    "type": "电影",
    "year": "2012",
    "genre": "恐怖/悬疑/心理",
    "oneLine": "一座废弃人偶馆里,每具人偶的头发都会在月圆之夜变长,因为她们在等凶手回来。",
    "link": "movie-273.html",
    "cover": "./123.jpg"
  },
  {
    "title": "雪花神剑粤语",
    "region": "中国香港",
    "type": "剧集",
    "year": "1997",
    "genre": "武侠/古装/爱情",
    "oneLine": "魔教之女爱上正道大侠,两人创立雪花神剑,但正邪之战逼得他们在雪山顶峰拔剑相向。",
    "link": "movie-274.html",
    "cover": "./124.jpg"
  },
  {
    "title": "诱惑的陷阱",
    "region": "中国香港",
    "type": "电影",
    "year": "1999",
    "genre": "情色,剧情,悬疑",
    "oneLine": "一名商业间谍受雇接近富商,利用美色套取商业机密,却发现自己逐渐爱上了这个猎物,并卷入一场谋杀案。",
    "link": "movie-275.html",
    "cover": "./125.jpg"
  },
  {
    "title": "我自己的情歌",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "音乐",
    "oneLine": "一个坐在轮椅上的过气歌手,和一个有沟通障碍的彪形大汉,结伴去参加前男友的婚礼,只为唱最后一首自己的歌。",
    "link": "movie-276.html",
    "cover": "./126.jpg"
  },
  {
    "title": "致命来电",
    "region": "韩国",
    "type": "电影",
    "year": "2023",
    "genre": "惊悚,犯罪",
    "oneLine": "女白领在地铁上接到电话:她的丈夫被绑架,而绑匪就坐在她旁边,正在手机里对她下达指令。",
    "link": "movie-277.html",
    "cover": "./127.jpg"
  },
  {
    "title": "灼热的马鞍",
    "region": "美国",
    "type": "电影",
    "year": "1974",
    "genre": "喜剧/西部",
    "oneLine": "一个黑人被任命为西部小镇的警长,全镇居民为了赶走他,联手演了一出空城计。",
    "link": "movie-278.html",
    "cover": "./128.jpg"
  },
  {
    "title": "城市管制",
    "region": "美国",
    "type": "电影",
    "year": "2027",
    "genre": "科幻/悬疑/动作",
    "oneLine": "为了降低犯罪率,AI系统“母亲”将所有居民的“犯罪欲望值”显示在头顶,直到一个欲望值为零的人出现了——那是被杀的目标。",
    "link": "movie-279.html",
    "cover": "./129.jpg"
  },
  {
    "title": "大师之手",
    "region": "法国",
    "type": "电影",
    "year": "2023",
    "genre": "剧情,悬疑,惊悚",
    "oneLine": "落魄画家雷诺伪造了一幅大师名画被卢浮宫天价收购,他却因此被全球艺术造假集团追杀,因为他们需要一个真正的天才。",
    "link": "movie-280.html",
    "cover": "./130.jpg"
  },
  {
    "title": "西游记之西梁女国",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "奇幻,爱情,古装",
    "oneLine": "唐僧师徒误入全是女子的西梁女国,这一次唐僧要渡的不是妖怪,而是真情。",
    "link": "movie-281.html",
    "cover": "./131.jpg"
  },
  {
    "title": "断头谷第三季",
    "region": "美国",
    "type": "剧集",
    "year": "2026",
    "genre": "悬疑、奇幻、惊悚",
    "oneLine": "沉睡百年的无头骑士再次现身现代断头谷,而主角伊卡博德发现这次要面对的敌人竟是他自己。",
    "link": "movie-282.html",
    "cover": "./132.jpg"
  },
  {
    "title": "一一九",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "灾难/剧情",
    "oneLine": "一场特大火灾中,消防员、医生、记者与被困者在电话里“119”接线员的调度下展开生死营救。",
    "link": "movie-283.html",
    "cover": "./133.jpg"
  },
  {
    "title": "别样人生",
    "region": "中国大陆",
    "type": "电影",
    "year": "2022",
    "genre": "剧情/文艺",
    "oneLine": "电梯故障让一个社畜在自家楼道里看到了十几种不同选择的平行人生。",
    "link": "movie-284.html",
    "cover": "./134.jpg"
  },
  {
    "title": "杜拉拉追婚记",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "爱情,喜剧",
    "oneLine": "33岁的杜拉拉成为婚恋网站VIP,却发现给自己打分的“完美男友”竟是竞争对手设的局。",
    "link": "movie-285.html",
    "cover": "./135.jpg"
  },
  {
    "title": "在我的尸体之上",
    "region": "日本",
    "type": "电影",
    "year": "2019",
    "genre": "悬疑,恐怖",
    "oneLine": "少女优子死后灵魂困在教学楼,她发现每个新来的霸凌者,都会在第三天离奇死亡在她的尸体前。",
    "link": "movie-286.html",
    "cover": "./136.jpg"
  },
  {
    "title": "盗走林布兰",
    "region": "荷兰/比利时",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧/犯罪/悬疑",
    "oneLine": "一个三流画家被胁迫去博物馆偷伦勃朗的真迹,但他画了一幅足以乱真的赝品打算狸猫换太子,却发现自己拿错了画。",
    "link": "movie-287.html",
    "cover": "./137.jpg"
  },
  {
    "title": "宝莲历险记",
    "region": "中国大陆",
    "type": "电影",
    "year": "2028",
    "genre": "奇幻/冒险",
    "oneLine": "当宝莲灯碎为星辰,少女必须潜入东海深渊,找回神明遗落人间的最后一片温柔。",
    "link": "movie-288.html",
    "cover": "./138.jpg"
  },
  {
    "title": "撼龙天棺",
    "region": "中国大陆",
    "type": "网络电影",
    "year": "2022",
    "genre": "冒险,悬疑,动作",
    "oneLine": "摸金校尉后人意外发现失落文明的“撼龙天棺”,它不仅是宝藏,更是控制龙脉的巨型生物兵器。",
    "link": "movie-289.html",
    "cover": "./139.jpg"
  },
  {
    "title": "一个卡拉布里的孩子",
    "region": "意大利",
    "type": "电影",
    "year": "2020",
    "genre": "剧情/传记",
    "oneLine": "二战前夕,意大利最贫穷的卡拉布里亚山区,一个天生口吃的孩子如何通过“偷听”诗歌,找到了改变命运的声音。",
    "link": "movie-290.html",
    "cover": "./140.jpg"
  },
  {
    "title": "年轻的丈夫们",
    "region": "韩国",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧,剧情,家庭",
    "oneLine": "三个完全不懂照顾孩子的年轻爸爸,组成了一个秘密的“育儿互助会”,在鸡飞狗跳中重新学习如何当一个丈夫。",
    "link": "movie-291.html",
    "cover": "./141.jpg"
  },
  {
    "title": "情诫",
    "region": "西班牙",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑,情色,剧情",
    "oneLine": "富商雇美女测试未婚妻的忠诚度,结果自己先沦陷,而美女正是未婚妻失散多年的妹妹。",
    "link": "movie-292.html",
    "cover": "./142.jpg"
  },
  {
    "title": "稍息立正我爱你",
    "region": "中国台湾",
    "type": "剧集",
    "year": "2024",
    "genre": "爱情/喜剧",
    "oneLine": "一个吊儿郎当的问题少年被父亲送进军校,却在那里遇见了比教官还可怕的初恋。",
    "link": "movie-293.html",
    "cover": "./143.jpg"
  },
  {
    "title": "破了你的防",
    "region": "中国大陆",
    "type": "电影",
    "year": "2026",
    "genre": "喜剧/运动",
    "oneLine": "一家濒临倒闭的养老院,被一群平均年龄72岁的老人组队打进全国电竞大赛八强。",
    "link": "movie-294.html",
    "cover": "./144.jpg"
  },
  {
    "title": "史努比秀第一季",
    "region": "美国",
    "type": "动漫",
    "year": "2021",
    "genre": "喜剧,动画,短片",
    "oneLine": "重新回归2D手绘风格,史努比不再只是躺在狗屋顶上,它开始了脑洞大开的幻想冒险。",
    "link": "movie-295.html",
    "cover": "./145.jpg"
  },
  {
    "title": "堕落天使的回忆录",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "犯罪、爱情、文艺",
    "oneLine": "一个准备退休的杀手,在最后一次任务中爱上目标,对方却在他扣下扳机的前一秒,掏出了一封写给“未来恋人”的信。",
    "link": "movie-296.html",
    "cover": "./146.jpg"
  },
  {
    "title": "谍影雄风",
    "region": "中国",
    "type": "剧集",
    "year": "2026",
    "genre": "悬疑/谍战",
    "oneLine": "1941年的上海,中共地下党员伪装成汪伪特工,却意外发现自己的亲弟弟是军统王牌杀手。",
    "link": "movie-297.html",
    "cover": "./147.jpg"
  },
  {
    "title": "长毛象欢度圣诞",
    "region": "美国",
    "type": "电影",
    "year": "2017",
    "genre": "动画/喜剧/家庭",
    "oneLine": "一只冰封万年的长毛象被圣诞老人的驯鹿意外挖出,醒来后以为自己是圣诞坐骑。",
    "link": "movie-298.html",
    "cover": "./148.jpg"
  },
  {
    "title": "天降爱情",
    "region": "韩国",
    "type": "电视剧",
    "year": "2023",
    "genre": "爱情,奇幻,喜剧",
    "oneLine": "一颗陨石砸中首尔最刻薄的CEO,他醒来后发现自己必须完成外星人给的爱情任务才能保住地球。",
    "link": "movie-299.html",
    "cover": "./149.jpg"
  },
  {
    "title": "独活女子的推荐第二季",
    "region": "日本",
    "type": "电视剧",
    "year": "2021",
    "genre": "剧情,生活",
    "oneLine": "出版社职员五月女惠继续她的“独活”实践,一个人尽情享受高级法餐、天文馆和主题乐园。",
    "link": "movie-300.html",
    "cover": "./150.jpg"
  },
  {
    "title": "再见时光",
    "region": "中国大陆",
    "type": "电影",
    "year": "2017",
    "genre": "剧情/家庭",
    "oneLine": "患有阿尔茨海默症的母亲,记忆永远停留在儿子8岁那年的夏天,年近40的儿子决定陪母亲重新度过那一个暑假。",
    "link": "movie-301.html",
    "cover": "./1.jpg"
  },
  {
    "title": "搞定岳父大人",
    "region": "印度",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧,爱情,家庭",
    "oneLine": "一个穷小子为了配得上富家女友,雇人假扮富豪父母,没想到真岳父竟是他最想掩盖过去的旧债主。",
    "link": "movie-302.html",
    "cover": "./2.jpg"
  },
  {
    "title": "如果风坠落",
    "region": "法国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情科幻",
    "oneLine": "在极端天气肆虐的未来,一座垂直城市里的气象工程师决定隐瞒“风已消失”的事实。",
    "link": "movie-303.html",
    "cover": "./3.jpg"
  },
  {
    "title": "玛莎搭上三个男人",
    "region": "英国",
    "type": "剧集",
    "year": "2019",
    "genre": "喜剧/爱情",
    "oneLine": "普通姑娘玛莎同时交往了三个男人,却发现自己一个都不爱。",
    "link": "movie-304.html",
    "cover": "./4.jpg"
  },
  {
    "title": "印度式救援",
    "region": "印度",
    "type": "电影",
    "year": "2019",
    "genre": "动作,惊悚",
    "oneLine": "三年前被诬陷入狱的工程师,用一套自制的数学公式计算出了地震规律,他要在城市毁灭前完成一场惊天越狱。",
    "link": "movie-305.html",
    "cover": "./5.jpg"
  },
  {
    "title": "反恐特警组第四季",
    "region": "美国",
    "type": "剧集",
    "year": "2026",
    "genre": "动作,犯罪,剧情",
    "oneLine": "一场针对洛杉矶全城的生化袭击威胁,让一支精英特警队必须在72小时内与时间赛跑。",
    "link": "movie-306.html",
    "cover": "./6.jpg"
  },
  {
    "title": "炮灰",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "战争/剧情",
    "oneLine": "一场必败的阻击战前,一群被标记为“炮灰”的士兵,决定死得有尊严。",
    "link": "movie-307.html",
    "cover": "./7.jpg"
  },
  {
    "title": "第三种爱情",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "爱情/奇幻",
    "oneLine": "准备离婚的夫妻被诅咒每周互换一次身体,每次醒来都在不同的人生选择节点。",
    "link": "movie-308.html",
    "cover": "./8.jpg"
  },
  {
    "title": "太空狗:热带冒险",
    "region": "俄罗斯",
    "type": "电影",
    "year": "2024",
    "genre": "动画、喜剧、冒险",
    "oneLine": "两只曾经上过太空的狗狗,误打误撞来到一座热带岛屿,这里的动物居然会说外星语。",
    "link": "movie-309.html",
    "cover": "./9.jpg"
  },
  {
    "title": "护国良相狄仁杰之古墓惊雷",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑古装",
    "oneLine": "洛阳城下惊现千年古墓,墓中壁画预言“武周必亡于雷”,武则天密令狄仁杰三个月内找出“雷”。",
    "link": "movie-310.html",
    "cover": "./10.jpg"
  },
  {
    "title": "异变暴龙",
    "region": "美国/加拿大",
    "type": "电影",
    "year": "2023",
    "genre": "科幻/动作/怪兽",
    "oneLine": "核废料泄露区,一只暴龙变异出超高智商和局部伪装能力,它不再吃人,而是开始猎杀所有持枪者。",
    "link": "movie-311.html",
    "cover": "./11.jpg"
  },
  {
    "title": "小脚板走天涯4",
    "region": "美国",
    "type": "动画电影",
    "year": "1996",
    "genre": "冒险,家庭,音乐",
    "oneLine": "为了寻找传说中的“光明谷”,小脚板带着朋友们闯入了充满巨型昆虫的迷雾森林。",
    "link": "movie-312.html",
    "cover": "./12.jpg"
  },
  {
    "title": "破碎的温柔",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2024",
    "genre": "爱情/剧情",
    "oneLine": "她是失忆的钢琴家,他是她的主治医生,却每晚在她梦里杀死她。",
    "link": "movie-313.html",
    "cover": "./13.jpg"
  },
  {
    "title": "杠上姐妹花",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "剧情/喜剧",
    "oneLine": "性格迥异的亲生姐妹意外成为职场上下级,从家里杠到公司,却联手对抗空降反派。",
    "link": "movie-314.html",
    "cover": "./14.jpg"
  },
  {
    "title": "鸟人",
    "region": "美国",
    "type": "电影",
    "year": "2014",
    "genre": "剧情,喜剧",
    "oneLine": "过气的超级英雄演员,想在百老汇证明自己是艺术家,却始终甩不掉脑内的鸟人声音。",
    "link": "movie-315.html",
    "cover": "./15.jpg"
  },
  {
    "title": "三个男人故事",
    "region": "中国台湾",
    "type": "电影",
    "year": "2025",
    "genre": "剧情,爱情,同性",
    "oneLine": "两男一女的三角恋已经过时了,这次是三个男人横跨二十年的友谊、背叛与深爱。",
    "link": "movie-316.html",
    "cover": "./16.jpg"
  },
  {
    "title": "摩尔庄园2海妖宝藏",
    "region": "中国",
    "type": "动画电影",
    "year": "2012",
    "genre": "奇幻、冒险、儿童",
    "oneLine": "摩尔庄园的海底突然升起一座神秘宫殿,里面藏着可以毁灭整个庄园的海妖宝藏。",
    "link": "movie-317.html",
    "cover": "./17.jpg"
  },
  {
    "title": "意外的第二个孩子",
    "region": "西班牙",
    "type": "电影",
    "year": "2023",
    "genre": "剧情,家庭",
    "oneLine": "一对夫妻在整理婆婆遗物时发现丈夫其实是第二个孩子,而“第一个孩子”从未被提起。",
    "link": "movie-318.html",
    "cover": "./18.jpg"
  },
  {
    "title": "刺猬",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/家庭/社会",
    "oneLine": "哥哥患有重度自闭症,把自己当成一只刺猬,妹妹则带着这只“刺猬”横穿中国去找只存在于想象中的“冬眠森林”。",
    "link": "movie-319.html",
    "cover": "./19.jpg"
  },
  {
    "title": "小丑(1970年电影)",
    "region": "意大利",
    "type": "电影",
    "year": "1970",
    "genre": "剧情/喜剧",
    "oneLine": "年迈小丑发现观众不再为他的跌倒大笑后,决定在最后一场演出中表演一次真正的死亡。",
    "link": "movie-320.html",
    "cover": "./20.jpg"
  },
  {
    "title": "老鹰大作战",
    "region": "法国",
    "type": "动画电影",
    "year": "2024",
    "genre": "动画、冒险、动物",
    "oneLine": "一只被人类打瞎左眼的老鹰,带领全山飞禽向无人机军团宣战。",
    "link": "movie-321.html",
    "cover": "./21.jpg"
  },
  {
    "title": "脚注",
    "region": "以色列",
    "type": "电影",
    "year": "2011",
    "genre": "剧情,喜剧",
    "oneLine": "一辈子默默无闻的老教授,突然得知儿子要抢走他苦等20年的国家最高学术奖。",
    "link": "movie-322.html",
    "cover": "./22.jpg"
  },
  {
    "title": "夏普的传奇",
    "region": "英国",
    "type": "剧集",
    "year": "2024",
    "genre": "传记/运动",
    "oneLine": "上世纪九十年代英格兰天才球星夏普,从曼联崛起、沉沦酒精到最后自我救赎的跌宕一生。",
    "link": "movie-323.html",
    "cover": "./23.jpg"
  },
  {
    "title": "失婴记",
    "region": "美国",
    "type": "电影",
    "year": "1968",
    "genre": "悬疑、恐怖、剧情",
    "oneLine": "年轻孕妇罗斯玛丽怀疑邻居是一群邪教徒,他们想偷走她腹中的孩子献祭。",
    "link": "movie-324.html",
    "cover": "./24.jpg"
  },
  {
    "title": "飞驰吧!少年",
    "region": "中国大陆",
    "type": "电影",
    "year": "2021",
    "genre": "喜剧/运动",
    "oneLine": "四个小镇少年组装一辆废铁赛车,要去打败省城来的百万改装车队。",
    "link": "movie-325.html",
    "cover": "./25.jpg"
  },
  {
    "title": "克里夫兰对阵华尔街",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/喜剧",
    "oneLine": "克里夫兰一个五金店老板发现自己的养老金被华尔街对冲基金做空,决定用扳手和管道胶带讨回公道。",
    "link": "movie-326.html",
    "cover": "./26.jpg"
  },
  {
    "title": "只能亲吻不幸同学了!",
    "region": "日本",
    "type": "剧集",
    "year": "2024",
    "genre": "喜剧/爱情/奇幻",
    "oneLine": "超级幸运的男生与超级不幸的男生接吻后,运气被彻底交换了。",
    "link": "movie-327.html",
    "cover": "./27.jpg"
  },
  {
    "title": "无人驾驶2000",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "科幻/悬疑/惊悚",
    "oneLine": "一名程序员被自己参与设计的无人驾驶出租车困在高速上,时速120公里,车门锁死,刹车失灵,目的地是悬崖。",
    "link": "movie-328.html",
    "cover": "./28.jpg"
  },
  {
    "title": "野兽家族第三季",
    "region": "美国",
    "type": "剧集",
    "year": "2024",
    "genre": "犯罪、剧情",
    "oneLine": "老教父死后,三个子女瓜分毒品网络,最小的弟弟却被发现是卧底警察。",
    "link": "movie-329.html",
    "cover": "./29.jpg"
  },
  {
    "title": "异次元杀阵2:超级立方体",
    "region": "加拿大",
    "type": "电影",
    "year": "2025",
    "genre": "科幻/恐怖",
    "oneLine": "新一代测试者被困入一个会进行时间倒流与平行空间折叠的超级立方体中。",
    "link": "movie-330.html",
    "cover": "./30.jpg"
  },
  {
    "title": "圣剑使的禁咒咏唱",
    "region": "日本",
    "type": "动画",
    "year": "2027",
    "genre": "奇幻/战斗/校园",
    "oneLine": "前世是圣剑使,前世的前世是暗黑皇帝,拥有双重记忆的少年在学院里彻底放飞自我。",
    "link": "movie-331.html",
    "cover": "./31.jpg"
  },
  {
    "title": "璇宫玉女",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "歌舞,爱情,悬疑",
    "oneLine": "1964年,香港最高档的夜总会“璇宫”头牌歌女离奇失踪,一个长相酷似她的乡下女孩被卷入了一场关于身份的夺命游戏。",
    "link": "movie-332.html",
    "cover": "./32.jpg"
  },
  {
    "title": "含笑九泉",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "惊悚,犯罪,剧情",
    "oneLine": "殡仪馆入殓师是个变态杀手,他只杀那些活着时逃脱了法律制裁的恶人。",
    "link": "movie-333.html",
    "cover": "./33.jpg"
  },
  {
    "title": "小镇大法官",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2023",
    "genre": "剧情,喜剧",
    "oneLine": "东北小镇的法官老周,二十年判的唯一“刑案”是邻居家的猪踩了另一家的白菜地。",
    "link": "movie-334.html",
    "cover": "./34.jpg"
  },
  {
    "title": "希特勒的孩子",
    "region": "德国/美国",
    "type": "纪录片/剧情片",
    "year": "2011",
    "genre": "纪录/历史/家族",
    "oneLine": "五位纳粹高官或集中营指挥官的后代,直面父辈罪行,讲述他们如何背负“希特勒的孩子”这个姓氏活着。",
    "link": "movie-335.html",
    "cover": "./35.jpg"
  },
  {
    "title": "对手的心国语",
    "region": "中国台湾",
    "type": "电视剧",
    "year": "2023",
    "genre": "爱情/悬疑",
    "oneLine": "她因为声音像去世的千金小姐,被豪门雇来接近敌对的商业间谍,却在录音笔里听到了自己的“死亡预告”。",
    "link": "movie-336.html",
    "cover": "./36.jpg"
  },
  {
    "title": "紫罗兰与黛西",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "惊悚,犯罪",
    "oneLine": "两个被生活逼入绝境的女服务员决定兼职做“赏金猎人”,但她们杀掉的第一个目标,竟然是来追杀她们的头号杀手。",
    "link": "movie-337.html",
    "cover": "./37.jpg"
  },
  {
    "title": "新年真好",
    "region": "中国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情,家庭",
    "oneLine": "大年三十的绿皮火车上,七个陌生人因为一个走失的孩子,临时成为了一家人。",
    "link": "movie-338.html",
    "cover": "./38.jpg"
  },
  {
    "title": "迷城战将",
    "region": "日本",
    "type": "电影",
    "year": "2007",
    "genre": "科幻,动作",
    "oneLine": "在完全数字化的未来东京,一位老派刑警驾驶着古董机甲,对抗能入侵人类大脑的AI罪犯。",
    "link": "movie-339.html",
    "cover": "./39.jpg"
  },
  {
    "title": "考古夺宝",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "冒险,动作",
    "oneLine": "一支考古队在楼兰古墓发现永生药线索,却引来国际文物贩子追杀,双方在即将坍塌的地宫中展开生死追逐。",
    "link": "movie-340.html",
    "cover": "./40.jpg"
  },
  {
    "title": "弱女情缘",
    "region": "中国台湾",
    "type": "电影",
    "year": "1989",
    "genre": "爱情、剧情",
    "oneLine": "富家千金因病失明后被家族抛弃,唯有一直暗恋她的花农儿子不离不弃。",
    "link": "movie-341.html",
    "cover": "./41.jpg"
  },
  {
    "title": "做头",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑,惊悚",
    "oneLine": "顶级理发师阿鬼的规矩是“不问客人来历”,直到今晚最后一位客人,要他剪掉一桩命案。",
    "link": "movie-342.html",
    "cover": "./42.jpg"
  },
  {
    "title": "鸡兔英雄与暗黑仓鼠",
    "region": "美国",
    "type": "电影",
    "year": "2026",
    "genre": "动画/喜剧/冒险",
    "oneLine": "半鸡半兔的另类英雄“鸡兔”必须阻止疯狂仓鼠科学家用废旧电池统治世界。",
    "link": "movie-343.html",
    "cover": "./43.jpg"
  },
  {
    "title": "和歌子酒第二季",
    "region": "日本",
    "type": "剧集",
    "year": "2023",
    "genre": "美食,生活",
    "oneLine": "26岁的OL和歌子继续穿梭于东京街头小巷,只为寻找那一杯能解除一天疲劳的完美“旨口”。",
    "link": "movie-344.html",
    "cover": "./44.jpg"
  },
  {
    "title": "巾帼枭雄",
    "region": "中国香港",
    "type": "剧集",
    "year": "2024",
    "genre": "历史,战争,女性",
    "oneLine": "1941年香港沦陷,船运女王被迫与日军特务头子联姻,新婚夜她递上的不是交杯酒,而是一份港岛防卫图。",
    "link": "movie-345.html",
    "cover": "./45.jpg"
  },
  {
    "title": "钻石王牌",
    "region": "日本",
    "type": "剧集",
    "year": "2027",
    "genre": "运动/剧情",
    "oneLine": "退役职业棒球手沦为公司棒球队教练,发现手下全是只会PPT的“办公室王牌”。",
    "link": "movie-346.html",
    "cover": "./46.jpg"
  },
  {
    "title": "铁十字勋章",
    "region": "德国",
    "type": "电影",
    "year": "2024",
    "genre": "战争/历史",
    "oneLine": "一个厌恶纳粹的德国士兵被强制授予铁十字勋章,因为他做了一件英雄事迹——但那件事实际上从未发生过。",
    "link": "movie-347.html",
    "cover": "./47.jpg"
  },
  {
    "title": "南海奇侠",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "动作,冒险,奇幻",
    "oneLine": "明朝末年,三位拥有控水异能的南海渔民,联手对抗勾结西洋水鬼的恶霸海盗帮。",
    "link": "movie-348.html",
    "cover": "./48.jpg"
  },
  {
    "title": "斯特拉顿",
    "region": "英国",
    "type": "剧集",
    "year": "2023",
    "genre": "动作,惊悚,犯罪",
    "oneLine": "一名MI6的“清道夫”,专门处理见不得光的肮脏交易。",
    "link": "movie-349.html",
    "cover": "./49.jpg"
  },
  {
    "title": "不夜城",
    "region": "日本",
    "type": "电影",
    "year": "1998",
    "genre": "犯罪/爱情/黑帮",
    "oneLine": "一名中日混血的黑市掮客,在歌舞伎町的不眠夜里,爱上了老大的女人,也是他仇人的女儿。",
    "link": "movie-350.html",
    "cover": "./50.jpg"
  },
  {
    "title": "水星领航员第一季",
    "region": "日本",
    "type": "动画",
    "year": "2025",
    "genre": "科幻/治愈/日常",
    "oneLine": "在火星水星化的新威尼斯,少女们学习成为 gondola 领航员,温柔得让人想哭。",
    "link": "movie-351.html",
    "cover": "./51.jpg"
  },
  {
    "title": "恶心的科学",
    "region": "美国",
    "type": "电影",
    "year": "2021",
    "genre": "喜剧/科幻/恐怖",
    "oneLine": "一名潦倒的生物博士发明了能将人类排泄物转化为燃料的细菌,却意外制造出以粪便为食的巨型怪物。",
    "link": "movie-352.html",
    "cover": "./52.jpg"
  },
  {
    "title": "大班密令之血杀连环粤语",
    "region": "香港",
    "type": "剧集",
    "year": "1988",
    "genre": "犯罪/悬疑",
    "oneLine": "每晚八点半,一个戴京剧脸谱的杀手准时作案,而警方发现的每个死者,都与五年前一桩冤案有关。",
    "link": "movie-353.html",
    "cover": "./53.jpg"
  },
  {
    "title": "诡计",
    "region": "西班牙",
    "type": "剧集",
    "year": "2024",
    "genre": "悬疑,犯罪",
    "oneLine": "一个诈欺师假装患了绝症,骗来三个前男友照顾她,实则是为了找回当年埋藏的比特币。",
    "link": "movie-354.html",
    "cover": "./54.jpg"
  },
  {
    "title": "苍鹭与少年",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "动画,奇幻,冒险",
    "oneLine": "二战中丧母的少年,跟随一只会说话的苍鹭闯入生与死交界的神秘塔楼,寻找母亲留给他的真相。",
    "link": "movie-355.html",
    "cover": "./55.jpg"
  },
  {
    "title": "八仙后传之续命宝葫",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2026",
    "genre": "古装、神话、冒险",
    "oneLine": "铁拐李的葫芦失踪千年后重现人间,但葫芦里装的不是仙药,而是一个会吃掉人类寿命的“续命妖”。",
    "link": "movie-356.html",
    "cover": "./56.jpg"
  },
  {
    "title": "伪装者",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2015",
    "genre": "悬疑,谍战",
    "oneLine": "抗战时期的上海,明家四姐弟各为其主,在同一栋楼里演戏,谁都以为只有自己在伪装。",
    "link": "movie-357.html",
    "cover": "./57.jpg"
  },
  {
    "title": "婚巢",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2023",
    "genre": "剧情、家庭、伦理",
    "oneLine": "为了在大城市买婚房,三对情侣被迫与六位性格迥异的父母挤在同一屋檐下。",
    "link": "movie-358.html",
    "cover": "./58.jpg"
  },
  {
    "title": "第七码",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "科幻/悬疑/动作",
    "oneLine": "她发现自己是一个NPC,而操控她的玩家,正准备删掉这个即将死机的游戏世界。",
    "link": "movie-359.html",
    "cover": "./59.jpg"
  },
  {
    "title": "傻哥的逆袭",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧/剧情",
    "oneLine": "智力低下的傻子捡到一袋钱,被全村嘲笑后,他用最笨的办法开了一家“傻子银行”,最后逼疯了所有聪明人。",
    "link": "movie-360.html",
    "cover": "./60.jpg"
  },
  {
    "title": "恐龙当家国语",
    "region": "中国大陆 (配音版)",
    "type": "动画电影",
    "year": "2015",
    "genre": "动画,冒险",
    "oneLine": "如果小行星没有撞地球,恐龙进化成了农场主,而人类则退化成了......宠物?一只弱小的恐龙和一个小野人踏上回家路。",
    "link": "movie-361.html",
    "cover": "./61.jpg"
  },
  {
    "title": "快兔交通",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "喜剧、剧情",
    "oneLine": "一个濒临倒闭的同城急送公司老板,接到了一个神秘订单:将一只会说人话的兔子玩偶在24小时内送到300公里外。",
    "link": "movie-362.html",
    "cover": "./62.jpg"
  },
  {
    "title": "地球回音",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "科幻,冒险,家庭",
    "oneLine": "三个少年意外收到一串来自地心的神秘信号,从而踏上了一场颠覆科学的奇幻冒险。",
    "link": "movie-363.html",
    "cover": "./63.jpg"
  },
  {
    "title": "风流大侠",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧/武侠/古装",
    "oneLine": "江湖第一“负心汉”大侠楚留香二代,遇到一个只想骗他钱的风流寡妇,两人开启了一场谁先动心谁就输的骗局对决。",
    "link": "movie-364.html",
    "cover": "./64.jpg"
  },
  {
    "title": "天空中的所有光",
    "region": "英国",
    "type": "电影",
    "year": "2023",
    "genre": "科幻/剧情",
    "oneLine": "一座偏远灯塔守护者遇到坠落的星际旅人,对方用光为他重绘了亡妻的记忆,代价是他必须忘掉一切。",
    "link": "movie-365.html",
    "cover": "./65.jpg"
  },
  {
    "title": "百合与直觉",
    "region": "日本",
    "type": "剧集",
    "year": "2019",
    "genre": "剧情、悬疑、女性",
    "oneLine": "一名过气女演员收到大量偷拍照片,她认定是楼下那个温柔的单身妈妈干的,直到发现对方也在被同一人跟踪。",
    "link": "movie-366.html",
    "cover": "./66.jpg"
  },
  {
    "title": "没卵头家",
    "region": "中国台湾",
    "type": "电影",
    "year": "1989",
    "genre": "剧情/黑色幽默",
    "oneLine": "离岛渔村突遭怪病,全村男人集体“失能”,一场荒诞又心酸的尊严保卫战就此打响。",
    "link": "movie-367.html",
    "cover": "./67.jpg"
  },
  {
    "title": "苏珊娜",
    "region": "法国",
    "type": "电影",
    "year": "2022",
    "genre": "剧情/悬疑",
    "oneLine": "失踪七年的苏珊娜突然回家,却带着一个谁也无法接受的秘密。",
    "link": "movie-368.html",
    "cover": "./68.jpg"
  },
  {
    "title": "恋爱星期天",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "爱情/奇幻",
    "oneLine": "咖啡馆店员发现每个星期天都会陷入时间循环,而她唯一能记住的只有那个陌生男人。",
    "link": "movie-369.html",
    "cover": "./69.jpg"
  },
  {
    "title": "斩神之凡尘神域",
    "region": "中国大陆",
    "type": "剧集/动漫",
    "year": "2024",
    "genre": "奇幻/动作/都市",
    "oneLine": "一个能听见“神话回响”的普通大学生,发现自己居住的老旧小区里,邻居们全是退休的远古之神。",
    "link": "movie-370.html",
    "cover": "./70.jpg"
  },
  {
    "title": "镜中花",
    "region": "中国香港",
    "type": "电影",
    "year": "2027",
    "genre": "悬疑/心理",
    "oneLine": "富家千金从镜中看到另一个自己后开始寻找身世,却发现全家人都知道一个她不知道的秘密。",
    "link": "movie-371.html",
    "cover": "./71.jpg"
  },
  {
    "title": "黑河(电影)",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "犯罪/悬疑",
    "oneLine": "东北某工业城市连续发现女性尸块,一位退休老刑警发现凶手抛尸的所有落点连起来是父亲当年排污的暗管图。",
    "link": "movie-372.html",
    "cover": "./72.jpg"
  },
  {
    "title": "戏宇宙第三季",
    "region": "中国大陆",
    "type": "综艺/剧集",
    "year": "2025",
    "genre": "真人秀、剧情",
    "oneLine": "十位濒临失业的戏曲演员被送入“戏宇宙”虚拟空间,必须用戏曲唱腔打败AI创作的“神曲”,才能拯救现实中的剧院。",
    "link": "movie-373.html",
    "cover": "./73.jpg"
  },
  {
    "title": "静静的嘛呢石",
    "region": "中国",
    "type": "电影",
    "year": "2005",
    "genre": "剧情/家庭",
    "oneLine": "藏历新年期间,一出藏戏的排练与一台电视机,搅动了小喇嘛一家平静的生活。",
    "link": "movie-374.html",
    "cover": "./74.jpg"
  },
  {
    "title": "路西法第二季",
    "region": "美国",
    "type": "剧集",
    "year": "2016",
    "genre": "奇幻,犯罪",
    "oneLine": "魔鬼路西法继续在洛杉矶开夜总会、帮警察破案,这一季他妈妈从地狱里爬出来了。",
    "link": "movie-375.html",
    "cover": "./75.jpg"
  },
  {
    "title": "猎魔人:血源",
    "region": "美国",
    "type": "剧集",
    "year": "2024",
    "genre": "奇幻,冒险",
    "oneLine": "天球交汇事件发生的1200年前,第一个猎魔人并非人类,而是一名流浪的精灵战士。",
    "link": "movie-376.html",
    "cover": "./76.jpg"
  },
  {
    "title": "泳队惊魂",
    "region": "泰国",
    "type": "电影",
    "year": "2024",
    "genre": "恐怖,悬疑,运动",
    "oneLine": "大学游泳队接力学妹溺水身亡后,队里每晚都会有人在泳池看到她的倒影,而倒影会杀人。",
    "link": "movie-377.html",
    "cover": "./77.jpg"
  },
  {
    "title": "皮茜",
    "region": "爱尔兰",
    "type": "电影",
    "year": "2016",
    "genre": "剧情/喜剧",
    "oneLine": "四十岁的胖女人开着大货车,带着从戒毒所出来的闺蜜,进行了一场前往葬礼的公路冒险。",
    "link": "movie-378.html",
    "cover": "./78.jpg"
  },
  {
    "title": "边城夺宝记",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "冒险/动作",
    "oneLine": "民国乱世,一封来自云南边城的密函引发多方势力争夺一块能打开古滇国金库的青铜罗盘。",
    "link": "movie-379.html",
    "cover": "./79.jpg"
  },
  {
    "title": "安娜的幻想冒险",
    "region": "英国/加拿大",
    "type": "电影/动画",
    "year": "2024",
    "genre": "动画/奇幻/家庭",
    "oneLine": "生活在寄养家庭的女孩安娜,用一支神奇的笔创造出一个世界,但那个世界的怪物开始爬进现实。",
    "link": "movie-380.html",
    "cover": "./80.jpg"
  },
  {
    "title": "小鬼初恋",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "喜剧,爱情,奇幻",
    "oneLine": "一个活了八十年的“小鬼”附身校草追女孩,结果发现自己才是那个需要学会心碎的人。",
    "link": "movie-381.html",
    "cover": "./81.jpg"
  },
  {
    "title": "玛吉",
    "region": "英国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情、传记",
    "oneLine": "1984年矿工大罢工中,一个矿工妻子如何用一台缝纫机撑起整个社区。",
    "link": "movie-382.html",
    "cover": "./82.jpg"
  },
  {
    "title": "拉普塔",
    "region": "日本",
    "type": "动画电影",
    "year": "2026",
    "genre": "科幻/冒险/奇幻",
    "oneLine": "少女拥有能激活古代飞行岛屿的神秘晶体,两大帝国为此展开了毁灭性的追杀。",
    "link": "movie-383.html",
    "cover": "./83.jpg"
  },
  {
    "title": "远的要命王国偶像大圣战",
    "region": "日本",
    "type": "动画剧集",
    "year": "2020",
    "genre": "奇幻,偶像,热血",
    "oneLine": "一群被召唤到异世界的少女偶像,必须用歌声和舞蹈击败远古巨龙,拯救分裂的王国。",
    "link": "movie-384.html",
    "cover": "./84.jpg"
  },
  {
    "title": "请说你想要什么",
    "region": "法国",
    "type": "电影",
    "year": "2025",
    "genre": "情色,剧情",
    "oneLine": "一对结婚15年的夫妻决定对彼此完全诚实,说出所有性幻想,结果几乎毁掉婚姻。",
    "link": "movie-385.html",
    "cover": "./85.jpg"
  },
  {
    "title": "孤楼求生",
    "region": "韩国",
    "type": "电影",
    "year": "2021",
    "genre": "动作/灾难/惊悚",
    "oneLine": "一夜之间,整栋废弃大楼变成了丧尸的巢穴,他是唯一的活人。",
    "link": "movie-386.html",
    "cover": "./86.jpg"
  },
  {
    "title": "大宅门",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2001",
    "genre": "剧情/历史/家族",
    "oneLine": "百年药铺白家的兴衰史,一个顽劣逆子如何撑起濒临崩塌的家族大宅门。",
    "link": "movie-387.html",
    "cover": "./87.jpg"
  },
  {
    "title": "海岸疑凶",
    "region": "英国",
    "type": "电影",
    "year": "2024",
    "genre": "悬疑,犯罪",
    "oneLine": "宁静的海滨小镇每隔七年就会在退潮时出现一具尸体,女警探发现这竟然和一本古老的潮汐表有关。",
    "link": "movie-388.html",
    "cover": "./88.jpg"
  },
  {
    "title": "表姐,你好嘢!2粤语",
    "region": "中国香港",
    "type": "电影",
    "year": "1992",
    "genre": "喜剧/动作",
    "oneLine": "火爆表姐再次出山,这次她要带着乡下表哥混入国际珠宝大盗内部。",
    "link": "movie-389.html",
    "cover": "./89.jpg"
  },
  {
    "title": "恐惧开始",
    "region": "美国",
    "type": "剧集",
    "year": "2026",
    "genre": "恐怖,心理,悬疑",
    "oneLine": "一座小镇上,每个居民的恐惧都会在午夜零点变成实体,且实体只追杀制造恐惧的人。",
    "link": "movie-390.html",
    "cover": "./90.jpg"
  },
  {
    "title": "我要成为贫民巨星",
    "region": "印度",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/歌舞/励志",
    "oneLine": "住在达拉维贫民窟的垃圾工,因为一段穿着塑料袋模仿知名影帝的15秒视频意外爆红,却要面临来自上层社会的嘲弄。",
    "link": "movie-391.html",
    "cover": "./91.jpg"
  },
  {
    "title": "血源",
    "region": "美国/加拿大",
    "type": "电视剧",
    "year": "2023",
    "genre": "恐怖/悬疑/科幻",
    "oneLine": "一家人搬进乡下祖宅后,发现祖先的基因改造实验,让他们的血液成了怪物的“催情剂”。",
    "link": "movie-392.html",
    "cover": "./92.jpg"
  },
  {
    "title": "一剪芳华",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2023",
    "genre": "年代,剧情,爱情",
    "oneLine": "上海滩最后一代旗袍裁缝,收了个看不懂尺子、只会画漫画的徒弟。徒弟后来设计了宋美龄的旗袍。",
    "link": "movie-393.html",
    "cover": "./93.jpg"
  },
  {
    "title": "玉米上的麻雀",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "文艺/乡村",
    "oneLine": "留守女孩相信,只要麻雀停在玉米上,妈妈就会回来。",
    "link": "movie-394.html",
    "cover": "./94.jpg"
  },
  {
    "title": "滑冰鞋的约定",
    "region": "日本",
    "type": "电影",
    "year": "2023",
    "genre": "动画,青春,治愈",
    "oneLine": "一对童年挚友因滑冰鞋结缘,却在升学时被迫分离,多年后能否守住当年的约定?",
    "link": "movie-395.html",
    "cover": "./95.jpg"
  },
  {
    "title": "饿虎扑羊",
    "region": "台湾",
    "type": "电影",
    "year": "1973",
    "genre": "武侠,动作",
    "oneLine": "虎形拳传人全家被灭门,她隐姓埋名接近仇人,等待致命一扑。",
    "link": "movie-396.html",
    "cover": "./96.jpg"
  },
  {
    "title": "更美好的明天",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/家庭",
    "oneLine": "一座即将关闭的煤矿小镇上,留守的老人与返乡的年轻人之间发生了意想不到的和解。",
    "link": "movie-397.html",
    "cover": "./97.jpg"
  },
  {
    "title": "狼虎相残",
    "region": "日本",
    "type": "电影",
    "year": "2011",
    "genre": "犯罪,动作,黑帮",
    "oneLine": "两个分别被称为“狼”和“虎”的顶级杀手,在最后一次任务中被设计互相残杀,却发现彼此是失散多年的亲兄弟。",
    "link": "movie-398.html",
    "cover": "./98.jpg"
  },
  {
    "title": "大上海的过客",
    "region": "中国香港",
    "type": "电视剧",
    "year": "1992",
    "genre": "剧情/年代",
    "oneLine": "1920年代,一名从东北流落到上海的年轻人,用了十年时间成为法租界大亨,却失去了所有爱的人。",
    "link": "movie-399.html",
    "cover": "./99.jpg"
  },
  {
    "title": "小子布里斯3",
    "region": "法国",
    "type": "电影",
    "year": "2025",
    "genre": "喜剧、动作、冒险",
    "oneLine": "史上最蠢也最酷的冲浪小子布里斯,这次要去阿尔卑斯山上造一个人造浪池。",
    "link": "movie-400.html",
    "cover": "./100.jpg"
  },
  {
    "title": "青春期撞上更年期",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2025",
    "genre": "家庭,喜剧",
    "oneLine": "当叛逆的女儿决定直播退学,事业有成的母亲却迎来了职场中年危机。",
    "link": "movie-401.html",
    "cover": "./101.jpg"
  },
  {
    "title": "残屋尸骸",
    "region": "美国",
    "type": "电影",
    "year": "2015",
    "genre": "恐怖,惊悚",
    "oneLine": "一家六口搬进低价农庄后,在地下室发现了前任屋主留下的一具婴儿尸骸。",
    "link": "movie-402.html",
    "cover": "./102.jpg"
  },
  {
    "title": "鸽战总动员",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "动画喜剧",
    "oneLine": "一群被城市驱逐的广场鸽,为了夺回家园,用鸟屎、羽毛和“鸽斯拉”战术对抗高科技灭鸽机器。",
    "link": "movie-403.html",
    "cover": "./103.jpg"
  },
  {
    "title": "这里的黎明静悄悄",
    "region": "俄罗斯",
    "type": "电影",
    "year": "2025",
    "genre": "战争,剧情",
    "oneLine": "五位女防空兵深入森林阻击德军空降兵,她们用歌声、爱情和生命,换来了一个关于“静悄悄”的黎明。",
    "link": "movie-404.html",
    "cover": "./104.jpg"
  },
  {
    "title": "小孩也疯狂",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧/冒险/家庭",
    "oneLine": "四个四年级小孩为了阻止学校被拆除,制定了一个包含二十七个步骤、十三种伪装、一只羊的疯狂计划。",
    "link": "movie-405.html",
    "cover": "./105.jpg"
  },
  {
    "title": "乘乐高飞",
    "region": "丹麦",
    "type": "电影",
    "year": "2020",
    "genre": "冒险,奇幻,家庭",
    "oneLine": "一个失去搭积木灵感的男孩,发现自己拼出的任何交通工具都能在梦境世界真实运行。",
    "link": "movie-406.html",
    "cover": "./106.jpg"
  },
  {
    "title": "星际旅行4:抢救未来国语",
    "region": "美国",
    "type": "电影",
    "year": "1986",
    "genre": "科幻/冒险",
    "oneLine": "为了拯救地球,柯克船长带着船员回到20世纪,寻找已经灭绝的座头鲸。",
    "link": "movie-407.html",
    "cover": "./107.jpg"
  },
  {
    "title": "豆特么黑",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "黑色喜剧",
    "oneLine": "一颗价值连城的黑豆引发三拨笨贼在深夜便利店上演连环争夺战。",
    "link": "movie-408.html",
    "cover": "./108.jpg"
  },
  {
    "title": "狮界末日",
    "region": "南非/美国",
    "type": "电影",
    "year": "2024",
    "genre": "惊悚/灾难",
    "oneLine": "非法基因实验造出了一群拥有人类智商的狮子,它们开始反攻非洲大陆。",
    "link": "movie-409.html",
    "cover": "./109.jpg"
  },
  {
    "title": "迷离春色芙蓉帐",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "古装/悬疑/情欲",
    "oneLine": "宫廷画师奉命为即将侍寝的嫔妃画像,却发现每一张画像上的女人,三天后都会暴毙在芙蓉帐内。",
    "link": "movie-410.html",
    "cover": "./110.jpg"
  },
  {
    "title": "马罗",
    "region": "美国",
    "type": "电视剧",
    "year": "2025",
    "genre": "剧情/犯罪/西部",
    "oneLine": "蒙大拿州的最后一位牛仔马罗,白天驯马,晚上替被法律抛弃的人执行私刑,直到他发现下一个目标是自己失散十五年的儿子。",
    "link": "movie-411.html",
    "cover": "./111.jpg"
  },
  {
    "title": "超级英雄联盟复仇者第一季",
    "region": "美国",
    "type": "剧集",
    "year": "1999",
    "genre": "动画/动作",
    "oneLine": "美国队长从冰层中醒来,发现世界已被九头蛇渗透,他必须集结五位互不信任的超能者。",
    "link": "movie-412.html",
    "cover": "./112.jpg"
  },
  {
    "title": "有罪",
    "region": "西班牙",
    "type": "电影",
    "year": "2025",
    "genre": "剧情,惊悚,法庭",
    "oneLine": "十二名陪审员中,十一人认定他有罪,只有一人坚持反对,但她发现那十一人都是被害人家属假扮的。",
    "link": "movie-413.html",
    "cover": "./113.jpg"
  },
  {
    "title": "迷失海湾 第一季",
    "region": "英国",
    "type": "剧集",
    "year": "2019",
    "genre": "悬疑,犯罪",
    "oneLine": "一名背负秘密的女警调任到宁静的海湾小镇,却发现连环失踪案与自己的过去紧密相连。",
    "link": "movie-414.html",
    "cover": "./114.jpg"
  },
  {
    "title": "快走维斯纳",
    "region": "俄罗斯",
    "type": "电影",
    "year": "2025",
    "genre": "冒险",
    "oneLine": "为了寻找失踪的科考队母亲,少女带着母亲留下的诡异木偶“维斯纳”,闯入北极圈内传说中的“众神之墓”。",
    "link": "movie-415.html",
    "cover": "./115.jpg"
  },
  {
    "title": "超能敢死队:冰封之城",
    "region": "美国",
    "type": "电影",
    "year": "2026",
    "genre": "喜剧/动作/科幻",
    "oneLine": "纽约盛夏突降冰封末世,超能敢死队发现冰层之下沉睡的远古怨灵正在苏醒。",
    "link": "movie-416.html",
    "cover": "./116.jpg"
  },
  {
    "title": "跳进地理书的旅行第四季",
    "region": "中国大陆",
    "type": "综艺",
    "year": "2026",
    "genre": "真人秀,教育,旅行",
    "oneLine": "本季嘉宾被丢进世界海拔最高的“死亡禁区”可可西里,每解一道地理题才能获得一瓶水。",
    "link": "movie-417.html",
    "cover": "./117.jpg"
  },
  {
    "title": "同居房客粤语",
    "region": "香港",
    "type": "剧集",
    "year": "2024",
    "genre": "爱情/剧情",
    "oneLine": "两个素未谋面的男女合租一套公寓,他们从未同时出现,却通过便条和物件谈了一场恋爱。",
    "link": "movie-418.html",
    "cover": "./118.jpg"
  },
  {
    "title": "赔了夫人又折兵",
    "region": "中国",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧/犯罪",
    "oneLine": "三个笨贼绑架了富家千金,却发现所有人都希望她消失。",
    "link": "movie-419.html",
    "cover": "./119.jpg"
  },
  {
    "title": "又到那种程度",
    "region": "日本",
    "type": "剧集",
    "year": "2023",
    "genre": "爱情,剧情",
    "oneLine": "离婚十年后,一对中年男女在同一家公司重逢,试探彼此是否还能“回到那种程度”。",
    "link": "movie-420.html",
    "cover": "./120.jpg"
  },
  {
    "title": "南极探险",
    "region": "美国",
    "type": "电影",
    "year": "2021",
    "genre": "冒险,纪录片,剧情",
    "oneLine": "一支现代探险队试图重走百年前沙克尔顿的传奇路线,却发现真正的敌人不是冰雪,而是人心。",
    "link": "movie-421.html",
    "cover": "./121.jpg"
  },
  {
    "title": "俗女养成记闽南语版",
    "region": "中国台湾",
    "type": "剧集",
    "year": "2019",
    "genre": "剧情,喜剧,家庭",
    "oneLine": "一个39岁、没房没车没老公的“俗女”,用一口流利的闽南语,讲述自己从台南乡村到台北打拼的爆笑辛酸史。",
    "link": "movie-422.html",
    "cover": "./122.jpg"
  },
  {
    "title": "金色的梦",
    "region": "中国大陆",
    "type": "电影",
    "year": "2026",
    "genre": "剧情/运动/励志",
    "oneLine": "七旬奶奶为给孙子筹集医药费,瞒着家人组建了一支全是老年人的《英雄联盟》战队。",
    "link": "movie-423.html",
    "cover": "./123.jpg"
  },
  {
    "title": "屠龙少年历险记",
    "region": "中国大陆",
    "type": "动画电影",
    "year": "2025",
    "genre": "奇幻,冒险",
    "oneLine": "懦弱少年为救村庄踏上屠龙路,却发现恶龙曾是守护世界的英雄。",
    "link": "movie-424.html",
    "cover": "./124.jpg"
  },
  {
    "title": "亚特兰蒂斯战神",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "动作,奇幻,冒险",
    "oneLine": "沉没的亚特兰蒂斯并非毁灭,而是进行了基因改造,千年后,他们的海神战士重返陆地复仇。",
    "link": "movie-425.html",
    "cover": "./125.jpg"
  },
  {
    "title": "超能锦衣卫·藏龙秘术",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "动作,奇幻",
    "oneLine": "明朝锦衣卫中隐藏着一个超能力部门,他们奉命追查一本能复活巨龙的神秘禁书。",
    "link": "movie-426.html",
    "cover": "./126.jpg"
  },
  {
    "title": "明妮与莫斯科威茨",
    "region": "美国",
    "type": "电影",
    "year": "2022",
    "genre": "剧情爱情",
    "oneLine": "一位有社交恐惧的插画师,误将定时发送的遗书寄给了陌生人莫斯科威茨。",
    "link": "movie-427.html",
    "cover": "./127.jpg"
  },
  {
    "title": "秘门交易丑闻",
    "region": "韩国",
    "type": "电影",
    "year": "2025",
    "genre": "犯罪,悬疑,剧情",
    "oneLine": "一名底层金融分析师发现了政商勾结的秘门交易,却在举报后被全家灭口,只有他活了下来。",
    "link": "movie-428.html",
    "cover": "./128.jpg"
  },
  {
    "title": "白夜追凶",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2026",
    "genre": "悬疑/犯罪",
    "oneLine": "双胞胎兄弟,一个是警察一个是逃犯,他们共用同一个身份追查灭门案真凶,而真凶就在警局内部。",
    "link": "movie-429.html",
    "cover": "./129.jpg"
  },
  {
    "title": "头师父一体",
    "region": "韩国",
    "type": "电影",
    "year": "2001",
    "genre": "喜剧/动作",
    "oneLine": "黑帮二把手奉命去高中卧底保护老大的儿子,却阴差阳错成了最受学生欢迎的“混混老师”,用拳头教出了全校第一。",
    "link": "movie-430.html",
    "cover": "./130.jpg"
  },
  {
    "title": "珀尔",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "恐怖,惊悚,历史",
    "oneLine": "年轻时的珀尔被困在丈夫家的农场,对明星梦的渴望与残酷现实将她一步步逼成恶魔。",
    "link": "movie-431.html",
    "cover": "./131.jpg"
  },
  {
    "title": "名校风暴第五季",
    "region": "西班牙",
    "type": "电视剧",
    "year": "2024",
    "genre": "悬疑,青春,剧情",
    "oneLine": "拉斯恩西纳斯贵族学校再次发生命案,新来的奖学金生将揭开旧案的全部真相。",
    "link": "movie-432.html",
    "cover": "./132.jpg"
  },
  {
    "title": "杀死我的老师",
    "region": "韩国",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑,惊悚,校园",
    "oneLine": "被名师长期PUA的天才学生制定了一套完美的“完美犯罪”计划,却发现老师也曾在少年时杀过人。",
    "link": "movie-433.html",
    "cover": "./133.jpg"
  },
  {
    "title": "商业大时代",
    "region": "中国香港",
    "type": "电视剧",
    "year": "2024",
    "genre": "剧情/商战",
    "oneLine": "为了夺回家族企业,瘫痪的爷爷把全部股份转给了最废物的孙子。",
    "link": "movie-434.html",
    "cover": "./134.jpg"
  },
  {
    "title": "穷街公主",
    "region": "美国",
    "type": "电影",
    "year": "2019",
    "genre": "剧情/青春",
    "oneLine": "洛杉矶贫民窟的黑人少女偷来一件晚礼服参加选美,却意外闯入全国总决赛。",
    "link": "movie-435.html",
    "cover": "./135.jpg"
  },
  {
    "title": "科学魔王",
    "region": "英国",
    "type": "电影",
    "year": "2020",
    "genre": "科幻,惊悚,伦理",
    "oneLine": "一位诺奖得主私下克隆了自己17次,只为用备用身体“收割”器官,直到第18号克隆体拥有了独立意识。",
    "link": "movie-436.html",
    "cover": "./136.jpg"
  },
  {
    "title": "下流人生",
    "region": "韩国",
    "type": "电影",
    "year": "2004",
    "genre": "剧情/黑色/犯罪",
    "oneLine": "黑帮小头目在七十年代韩国军政时期卷入一场议员竞选,他这才发现自己只是大人物棋局里最下流的一颗弃子。",
    "link": "movie-437.html",
    "cover": "./137.jpg"
  },
  {
    "title": "零点锋云2010",
    "region": "中国大陆",
    "type": "电影",
    "year": "2010",
    "genre": "悬疑/犯罪",
    "oneLine": "2010年跨年夜,三位商界大佬被困电梯,谁也不知道,他们中的一人将在零点钟声响起时死去。",
    "link": "movie-438.html",
    "cover": "./138.jpg"
  },
  {
    "title": "新·奥特曼",
    "region": "日本",
    "type": "电影",
    "year": "2026",
    "genre": "科幻/动作/灾难",
    "oneLine": "新一代奥特曼不仅面对地球怪兽,更要面对“人类是否值得拯救”的终极审判。",
    "link": "movie-439.html",
    "cover": "./139.jpg"
  },
  {
    "title": "红衣手记粤语",
    "region": "中国香港",
    "type": "剧集",
    "year": "2004",
    "genre": "剧情/医疗/悬疑",
    "oneLine": "实习护士深夜值班时,总在走廊尽头看见一个穿红衣的女人,而病历上根本没有这个病人。",
    "link": "movie-440.html",
    "cover": "./140.jpg"
  },
  {
    "title": "不合适也要有个限度!",
    "region": "日本",
    "type": "剧集",
    "year": "2024",
    "genre": "喜剧/爱情/社会",
    "oneLine": "昭和出生的老古板课长穿越到令和职场,每一句话都是性骚扰,每一个动作都是职权骚扰。",
    "link": "movie-441.html",
    "cover": "./141.jpg"
  },
  {
    "title": "啦啦队",
    "region": "美国",
    "type": "剧集",
    "year": "2025",
    "genre": "剧情/运动/黑色喜剧",
    "oneLine": "全美冠军高中啦啦队表面光鲜,背地里为了高难度动作集体服用违禁药物,新来的替补队员发现了这个秘密。",
    "link": "movie-442.html",
    "cover": "./142.jpg"
  },
  {
    "title": "命定伴侣",
    "region": "韩国",
    "type": "电视剧",
    "year": "2023",
    "genre": "爱情,奇幻,悬疑",
    "oneLine": "一款“命定伴侣”匹配APP突然统治世界,被强制匹配的两位仇人婚后发现,APP背后的AI正在筛选人类。",
    "link": "movie-443.html",
    "cover": "./143.jpg"
  },
  {
    "title": "茉迪的彩色小屋",
    "region": "加拿大",
    "type": "电影",
    "year": "2016",
    "genre": "剧情/传记/爱情",
    "oneLine": "患有严重关节炎的女人茉迪,用画笔把灰暗的小屋涂满色彩,也慢慢融化了沉默丈夫的内心。",
    "link": "movie-444.html",
    "cover": "./144.jpg"
  },
  {
    "title": "别处",
    "region": "法国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/公路",
    "oneLine": "绝症母亲租了一辆房车,带叛逆女儿沿着法国边境线开,却从不说明目的地。",
    "link": "movie-445.html",
    "cover": "./145.jpg"
  },
  {
    "title": "绕行美国",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "喜剧/公路",
    "oneLine": "倔老头带着自闭症孙子开着破房车横穿美国,只为去NASA看一眼真正的火星照片。",
    "link": "movie-446.html",
    "cover": "./146.jpg"
  },
  {
    "title": "凶案深处",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2025",
    "genre": "悬疑/刑侦",
    "oneLine": "一桩看似简单的抢劫杀人案,竟牵扯出横跨十五年的连环失踪事件,所有线索都指向退休老刑警。",
    "link": "movie-447.html",
    "cover": "./147.jpg"
  },
  {
    "title": "格雷斯的履历",
    "region": "美国",
    "type": "电视剧",
    "year": "2023",
    "genre": "悬疑,职场,惊悚",
    "oneLine": "一名失业编辑盗用了死者的简历入职顶级公司,却发现死者根本没有死。",
    "link": "movie-448.html",
    "cover": "./148.jpg"
  },
  {
    "title": "萨满教的迷恋",
    "region": "韩国",
    "type": "电影",
    "year": "2025",
    "genre": "恐怖、民俗、心理",
    "oneLine": "一名不信萨满教的人类学家为了研究而亲身“降神”,却发现自己被一位三百年前的女萨满的魂魄缠上,要求她完成未竟的活人祭。",
    "link": "movie-449.html",
    "cover": "./149.jpg"
  },
  {
    "title": "年少轻狂第四季",
    "region": "英国",
    "type": "剧集 (6集)",
    "year": "2025",
    "genre": "喜剧/剧情/青春",
    "oneLine": "康纳和 Jock 步入二十岁,一个成了汽修工学徒,一个即将当爸爸,但他们的“捣蛋”基因似乎还没用尽。",
    "link": "movie-450.html",
    "cover": "./150.jpg"
  },
  {
    "title": "廿载风流梦",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "剧情、情色、爱情",
    "oneLine": "一个叱咤香港娱乐界二十年的风流大亨,在千禧年的钟声敲响时,忆起他生命中的五个女人。",
    "link": "movie-451.html",
    "cover": "./1.jpg"
  },
  {
    "title": "我家是个博物馆",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "喜剧/奇幻",
    "oneLine": "母亲去世后,儿子回家处理遗物,发现家里每件老物件都藏着一个时空入口。",
    "link": "movie-452.html",
    "cover": "./2.jpg"
  },
  {
    "title": "当婆婆遇上妈",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "家庭/喜剧",
    "oneLine": "婆婆是退休纪检干部,妈是广场舞领队,两个女人抢着带孙女,把女婿家拆成了战场。",
    "link": "movie-453.html",
    "cover": "./3.jpg"
  },
  {
    "title": "停尸奸",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "恐怖,伦理,犯罪",
    "oneLine": "殡仪馆守夜人李国强靠与女尸“配阴婚”赚黑钱,直到他认出停尸柜里最新的一具尸体,是二十年前失踪的亲妹妹。",
    "link": "movie-454.html",
    "cover": "./4.jpg"
  },
  {
    "title": "血腥星期天",
    "region": "英国",
    "type": "电影",
    "year": "2002",
    "genre": "历史,剧情",
    "oneLine": "1972年1月30日,北爱尔兰德里市民权游行演变成英军屠杀,真实时间线1:1还原。",
    "link": "movie-455.html",
    "cover": "./5.jpg"
  },
  {
    "title": "浪子降魔",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "动作/奇幻/武侠",
    "oneLine": "一个酒鬼降魔师和一个被贬下凡的雷公,联手追杀一只专吃“好人”的妖兽。",
    "link": "movie-456.html",
    "cover": "./6.jpg"
  },
  {
    "title": "伦敦上空的鹰",
    "region": "英国",
    "type": "剧集",
    "year": "2024",
    "genre": "战争历史",
    "oneLine": "不列颠空战中,一个英国飞行员和一个德国飞行员在空中打下对方后,又在雪夜的木屋里相遇了。",
    "link": "movie-457.html",
    "cover": "./7.jpg"
  },
  {
    "title": "爱欲中的夏威夷",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "爱情/剧情",
    "oneLine": "一对结婚十年的夫妻去夏威夷挽救婚姻,他们定下规则:分开度假一周,任意约会陌生人,最后一天坦白一切。",
    "link": "movie-458.html",
    "cover": "./8.jpg"
  },
  {
    "title": "夏小姐的先婚后爱2",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2026",
    "genre": "爱情,喜剧,剧情",
    "oneLine": "夏小姐离婚后与前夫的死对头闪婚,本想气死前夫,却发现自己爱上了“工具人”。",
    "link": "movie-459.html",
    "cover": "./9.jpg"
  },
  {
    "title": "大雄的大魔境",
    "region": "日本",
    "type": "动画电影",
    "year": "2025",
    "genre": "冒险奇幻",
    "oneLine": "大雄在自家后院挖出了通往异世界的入口,那里的哆啦A梦是企图统治人类的最终兵器。",
    "link": "movie-460.html",
    "cover": "./10.jpg"
  },
  {
    "title": "唱爆女子监狱",
    "region": "美国",
    "type": "剧集",
    "year": "2025",
    "genre": "喜剧,音乐",
    "oneLine": "为了减刑,一群暴脾气女囚组成了史上最不和谐的摇滚乐队,却意外唱出了心底的伤疤。",
    "link": "movie-461.html",
    "cover": "./11.jpg"
  },
  {
    "title": "娜希德",
    "region": "伊朗",
    "type": "电影",
    "year": "2023",
    "genre": "剧情,女性,社会",
    "oneLine": "为了争夺女儿的抚养权,一位伊朗女出租车司机在德黑兰的街头载着形形色色的乘客,从她们的讲述中拼凑出自己的出路。",
    "link": "movie-462.html",
    "cover": "./12.jpg"
  },
  {
    "title": "午后三点的彩虹",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "剧情、家庭、治愈",
    "oneLine": "一个患有严重色盲症的父亲,在确诊绝症后决定为自闭症女儿画出“她能看到的三点的彩虹”。",
    "link": "movie-463.html",
    "cover": "./13.jpg"
  },
  {
    "title": "疯狂大宝剑",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧,奇幻",
    "oneLine": "修脚工意外拔出传国玉玺里的生锈宝剑,却被传送到宋朝,成了手持“大保健”的武林盟主。",
    "link": "movie-464.html",
    "cover": "./14.jpg"
  },
  {
    "title": "再见,戈洛温",
    "region": "俄罗斯",
    "type": "电影",
    "year": "2023",
    "genre": "剧情/战争",
    "oneLine": "一战末期,一个被俄军俘虏的奥地利士兵与一个失去双耳的俄国少年,在冰原上进行了一场长达700公里的“回家比赛”。",
    "link": "movie-465.html",
    "cover": "./15.jpg"
  },
  {
    "title": "渔夫日志",
    "region": "日本",
    "type": "电影",
    "year": "2026",
    "genre": "剧情",
    "oneLine": "孤岛灯塔看守人每天钓到的鱼,都会在第二天清晨被人放生,他决定找出这位神秘的“自然小偷”。",
    "link": "movie-466.html",
    "cover": "./16.jpg"
  },
  {
    "title": "看门狗",
    "region": "美国",
    "type": "剧集",
    "year": "2024",
    "genre": "动作,科幻,犯罪,悬疑",
    "oneLine": "拥有全城监控系统后门的流浪汉,发现自己植入的芯片能预测五分钟后的暴力犯罪。",
    "link": "movie-467.html",
    "cover": "./17.jpg"
  },
  {
    "title": "真爱未了情",
    "region": "韩国",
    "type": "电影",
    "year": "2023",
    "genre": "剧情,爱情,奇幻",
    "oneLine": "一对恋人在女主去世前约定“来生再见”,但男主轮回百世,却始终晚一步找到她。",
    "link": "movie-468.html",
    "cover": "./18.jpg"
  },
  {
    "title": "完美起司配方",
    "region": "意大利",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,美食",
    "oneLine": "一位丧失味觉的米其林主厨回到意大利老家,为了拯救家族作坊,必须找回失传了五十年的起司发酵秘方。",
    "link": "movie-469.html",
    "cover": "./19.jpg"
  },
  {
    "title": "白兔糖",
    "region": "日本",
    "type": "剧集",
    "year": "2024",
    "genre": "温情治愈",
    "oneLine": "30岁单身废柴在外公葬礼上,突然多了个6岁的“姨妈”,他决定收养她。 单身大叔领养了外公的私生女,开启了一段鸡飞狗跳又温暖人心的同居生活。",
    "link": "movie-470.html",
    "cover": "./20.jpg"
  },
  {
    "title": "螺旋素描",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "悬疑/奇幻/青春",
    "oneLine": "美术生凌子发现自己每画一幅螺旋素描,就能让时间倒退回15分钟前,直到同学开始一个接一个“消失”。",
    "link": "movie-471.html",
    "cover": "./21.jpg"
  },
  {
    "title": "信赖",
    "region": "日本",
    "type": "剧集",
    "year": "2024",
    "genre": "悬疑,剧情,心理",
    "oneLine": "富豪临终前告诉六个子女:“你们中有一人不是我亲生的,找到他,其他人平分遗产。",
    "link": "movie-472.html",
    "cover": "./22.jpg"
  },
  {
    "title": "摇滚藏獒:乘风破浪",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "动画,音乐,喜剧",
    "oneLine": "一只梦想成为摇滚明星的藏獒,在一次海难中和一只社恐海豚组成了乐队。",
    "link": "movie-473.html",
    "cover": "./23.jpg"
  },
  {
    "title": "卡萨达加",
    "region": "美国",
    "type": "剧集",
    "year": "2026",
    "genre": "恐怖、悬疑、超自然",
    "oneLine": "为了调查姐姐的离奇失踪,一位女记者回到了那个被诅咒的纽约小镇“卡萨达加”,发现这里的人都在做同一个噩梦。",
    "link": "movie-474.html",
    "cover": "./24.jpg"
  },
  {
    "title": "天国与地狱",
    "region": "日本",
    "type": "剧集",
    "year": "2024",
    "genre": "悬疑/犯罪",
    "oneLine": "热血刑警与冷血连环杀手意外灵魂互换,为了不露馅,刑警必须学着像恶魔一样思考,而杀手则潜伏进警队继续杀人。",
    "link": "movie-475.html",
    "cover": "./25.jpg"
  },
  {
    "title": "我的温尼伯",
    "region": "加拿大",
    "type": "电影",
    "year": "2007",
    "genre": "纪录片,剧情",
    "oneLine": "加拿大导演盖伊·马丁用超现实的镜头,讲述他的家乡温尼伯——这座世界上最冷的城市的百年孤独。",
    "link": "movie-476.html",
    "cover": "./26.jpg"
  },
  {
    "title": "海的巨人",
    "region": "挪威/丹麦",
    "type": "电影",
    "year": "2024",
    "genre": "剧情奇幻",
    "oneLine": "北海深海苏醒的远古巨人,开始将岸上人类丢弃的塑料垃圾,一件件扔回陆地。",
    "link": "movie-477.html",
    "cover": "./27.jpg"
  },
  {
    "title": "封神第一部",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "奇幻/战争/史诗",
    "oneLine": "商王殷寿弑父登基,唤醒九尾狐妖,迫使质子旅在忠孝与生存之间做出选择。",
    "link": "movie-478.html",
    "cover": "./28.jpg"
  },
  {
    "title": "反派本色",
    "region": "美国",
    "type": "剧集",
    "year": "2025",
    "genre": "喜剧,犯罪,黑色幽默",
    "oneLine": "一个应聘超级反派“首席破坏官”的普通人发现,毁灭世界的KPI比上班还卷,而且有工会。",
    "link": "movie-479.html",
    "cover": "./29.jpg"
  },
  {
    "title": "中华大丈夫",
    "region": "中国香港",
    "type": "剧集",
    "year": "1998",
    "genre": "动作/剧情/民国",
    "oneLine": "民国武术家“石坚”为救被洋人绑架的爱徒,单枪匹马挑战租界七大格斗流派。",
    "link": "movie-480.html",
    "cover": "./30.jpg"
  },
  {
    "title": "女郎我最兔",
    "region": "美国",
    "type": "电影",
    "year": "2023",
    "genre": "喜剧/爱情",
    "oneLine": "过气兔女郎为了生计,混进一个最古板的姐妹会,教她们如何成为“派对女王”。",
    "link": "movie-481.html",
    "cover": "./31.jpg"
  },
  {
    "title": "迷离春色芙蓉帐",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "情色、悬疑",
    "oneLine": "民国军阀大帅暴毙,七位姨太太被困深宅,72小时找出凶手否则无人可活。",
    "link": "movie-482.html",
    "cover": "./32.jpg"
  },
  {
    "title": "源生罪",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "犯罪/剧情",
    "oneLine": "刚出狱的弟弟试图回归正常社会,却发现身为模范警察的哥哥可能隐藏着他们罪恶家庭的终极秘密。",
    "link": "movie-483.html",
    "cover": "./33.jpg"
  },
  {
    "title": "生命的绿色",
    "region": "日本",
    "type": "动画电影",
    "year": "2023",
    "genre": "剧情/奇幻/治愈",
    "oneLine": "少女死后化为一株藤蔓,爬满整栋废弃大楼,只为再见一次搬走的母亲。",
    "link": "movie-484.html",
    "cover": "./34.jpg"
  },
  {
    "title": "里世界郊游",
    "region": "日本",
    "type": "动画",
    "year": "2024",
    "genre": "悬疑,恐怖,冒险,百合",
    "oneLine": "两个女孩在网络怪谈“里世界”中探险,一个想找回失踪好友,一个想找回自己丢失的记忆,却发现里世界是人心的镜子。",
    "link": "movie-485.html",
    "cover": "./35.jpg"
  },
  {
    "title": "巴西香粉寮",
    "region": "中国香港/巴西",
    "type": "电影",
    "year": "2024",
    "genre": "犯罪/剧情",
    "oneLine": "一名华人卧底在巴西华人区的“香粉寮”制毒工厂中,试图挽救沦为毒枭的亲生弟弟。",
    "link": "movie-486.html",
    "cover": "./36.jpg"
  },
  {
    "title": "柏林夜总会 纳粹眼中钉",
    "region": "德国",
    "type": "电影",
    "year": "2023",
    "genre": "历史,战争",
    "oneLine": "1930年代柏林一家夜总会的变装皇后和犹太歌手,利用表演作为掩护,传递情报,成了纳粹最头疼的眼中钉。",
    "link": "movie-487.html",
    "cover": "./37.jpg"
  },
  {
    "title": "爵迹2:冷血狂宴",
    "region": "中国大陆",
    "type": "电影",
    "year": "2020",
    "genre": "动画/奇幻",
    "oneLine": "为了拯救被白银祭司囚禁的灵魂,麒零一行人深入禁忌之地,揭开了魂术世界的终极秘密。",
    "link": "movie-488.html",
    "cover": "./38.jpg"
  },
  {
    "title": "诅咒录影",
    "region": "韩国",
    "type": "电影",
    "year": "2023",
    "genre": "恐怖,伪纪录",
    "oneLine": "韩国一档网络探灵节目挖出一盘1992年的旧录像带,里面记录了一起“不可能发生”的连环谋杀。",
    "link": "movie-489.html",
    "cover": "./39.jpg"
  },
  {
    "title": "厢上娇婿",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2025",
    "genre": "古装、喜剧、权谋、甜宠",
    "oneLine": "漕帮大小姐被迫招婿,谁知招来的柔弱书生竟是朝廷缉拿的第一号商业鬼才。",
    "link": "movie-490.html",
    "cover": "./40.jpg"
  },
  {
    "title": "再见,总有一天",
    "region": "日本",
    "type": "电影",
    "year": "2010",
    "genre": "爱情,剧情",
    "oneLine": "1970年代曼谷,一位日本商人与未婚妻的闺蜜发生一夜情,25年后机场重逢。",
    "link": "movie-491.html",
    "cover": "./41.jpg"
  },
  {
    "title": "审判长",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "悬疑,犯罪,法律",
    "oneLine": "一位刚正不阿的审判长,在审理一起铁证如山的杀妻案时,被告突然声称“你才是真凶”,并拿出了录像。",
    "link": "movie-492.html",
    "cover": "./42.jpg"
  },
  {
    "title": "千王之王重出江湖国语",
    "region": "中国香港",
    "type": "剧集",
    "year": "2024",
    "genre": "动作/犯罪",
    "oneLine": "隐退二十年的赌术宗师被迫重操旧业,却发现新一代赌坛全是他的私生子。",
    "link": "movie-493.html",
    "cover": "./43.jpg"
  },
  {
    "title": "阿贝尔·冈斯和他的拿破仑",
    "region": "法国",
    "type": "电影",
    "year": "2027",
    "genre": "剧情/传记/历史",
    "oneLine": "关于电影巨人阿贝尔·冈斯如何用生命、疯狂和爱,去拍摄那部影史不朽奇作《拿破仑》的幕后传奇。",
    "link": "movie-494.html",
    "cover": "./44.jpg"
  },
  {
    "title": "关于灰鸽子的歌",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "文艺爱情",
    "oneLine": "城市民谣歌手写下一首关于灰鸽子的歌,却意外找到了歌词里描述的那个女孩。",
    "link": "movie-495.html",
    "cover": "./45.jpg"
  },
  {
    "title": "世界大马戏团",
    "region": "法国,德国",
    "type": "电影",
    "year": "2019",
    "genre": "剧情,奇幻",
    "oneLine": "二战后的废墟上,一个残存的马戏团每天上演着相同的默剧,而那正是小镇居民极力想遗忘的集体罪行。",
    "link": "movie-496.html",
    "cover": "./46.jpg"
  },
  {
    "title": "泰山得子记",
    "region": "美国",
    "type": "电影",
    "year": "2027",
    "genre": "冒险/家庭/动画",
    "oneLine": "当人类学家夫妇把三岁儿子托付给泰山,丛林之王的第一课不是捕猎,而是换尿布。",
    "link": "movie-497.html",
    "cover": "./47.jpg"
  },
  {
    "title": "网球优等生第二季",
    "region": "日本",
    "type": "动画",
    "year": "2015",
    "genre": "运动/励志",
    "oneLine": "理论派网球少年丸尾荣一郎,用数据和笔记本挑战天赋异禀的对手们。",
    "link": "movie-498.html",
    "cover": "./48.jpg"
  },
  {
    "title": "宫本武藏 一乘寺决斗",
    "region": "日本",
    "type": "电影",
    "year": "1965",
    "genre": "动作/传记/历史",
    "oneLine": "宫本武藏手持木刀,孤身闯入吉冈道场,面对的是七十名怀揣杀意的剑客。",
    "link": "movie-499.html",
    "cover": "./49.jpg"
  },
  {
    "title": "金刚王",
    "region": "美国/中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "动作,奇幻",
    "oneLine": "传说中的金刚王不是一只巨猿,而是来自东方神话的四大灵兽之一,它将在现代都市觉醒。",
    "link": "movie-500.html",
    "cover": "./50.jpg"
  },
  {
    "title": "命运理发师",
    "region": "印度",
    "type": "电影",
    "year": "2016",
    "genre": "喜剧/剧情/社会",
    "oneLine": "一个小村庄的理发师发现,选票上的排序能决定他的人生是喜剧还是悲剧。",
    "link": "movie-501.html",
    "cover": "./51.jpg"
  },
  {
    "title": "至尊黑杰克",
    "region": "中国香港",
    "type": "电影",
    "year": "1995",
    "genre": "动作/犯罪/赌术",
    "oneLine": "赌坛至尊“黑杰克”被徒弟背叛后双目失明,十年后他用耳朵和手指重出江湖,挑战亚洲赌王大赛。",
    "link": "movie-502.html",
    "cover": "./52.jpg"
  },
  {
    "title": "潮流教主粤语",
    "region": "中国香港",
    "type": "电视剧",
    "year": "2024",
    "genre": "剧情",
    "oneLine": "过气时装编辑重返职场,面对昔日徒弟的挑衅,她决定用剪刀和布料重新夺回“潮流教主”的宝座。",
    "link": "movie-503.html",
    "cover": "./53.jpg"
  },
  {
    "title": "双面希治阁",
    "region": "英国",
    "type": "剧集",
    "year": "2024",
    "genre": "悬疑/惊悚/传记",
    "oneLine": "一个年轻导演试图还原希区柯克未完成的遗作,却发现剧本里的人正在现实中杀死他。",
    "link": "movie-504.html",
    "cover": "./54.jpg"
  },
  {
    "title": "红鼻子驯鹿鲁道夫",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "动画/家庭",
    "oneLine": "鲁道夫因为发光红鼻子被嘲笑,离家出走后加入一个“驯鹿失败者联盟”,却发现圣诞老人需要他们。",
    "link": "movie-505.html",
    "cover": "./55.jpg"
  },
  {
    "title": "文姬归汉",
    "region": "中国大陆",
    "type": "电影",
    "year": "2026",
    "genre": "历史/剧情/古装",
    "oneLine": "东汉才女蔡文姬被掳匈奴十二载,她以琴为剑,最终归汉时却带回了两个匈奴儿子。",
    "link": "movie-506.html",
    "cover": "./56.jpg"
  },
  {
    "title": "陵园路口",
    "region": "英国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情、犯罪、黑色幽默",
    "oneLine": "经济萧条的小镇上,三个发小决定靠盗卖公墓里的陪葬品来发家致富。",
    "link": "movie-507.html",
    "cover": "./57.jpg"
  },
  {
    "title": "真实猛龙-科学的假设",
    "region": "美国",
    "type": "电影",
    "year": "2026",
    "genre": "伪纪录片/科幻",
    "oneLine": "一群科学家用基因技术和AI复原出“猛龙”,却发现真正的猛龙从未灭绝,而是藏在了数学维度里。",
    "link": "movie-508.html",
    "cover": "./58.jpg"
  },
  {
    "title": "八两金",
    "region": "香港",
    "type": "电影",
    "year": "1989",
    "genre": "剧情,文艺",
    "oneLine": "偷渡美国十六年的出租车司机带着八两金黄金回乡,却发现故乡早已不是记忆中的模样。",
    "link": "movie-509.html",
    "cover": "./59.jpg"
  },
  {
    "title": "出入平安",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "犯罪/动作",
    "oneLine": "黑帮卧底与警察内鬼在一次失败的交易中被迫联手,逃亡路上相互试探,生死一线。",
    "link": "movie-510.html",
    "cover": "./60.jpg"
  },
  {
    "title": "科西嘉的那个夏天",
    "region": "法国",
    "type": "电影",
    "year": "2024",
    "genre": "爱情,剧情,文艺",
    "oneLine": "为了挽回婚姻,她带丈夫来到科西嘉岛,却在这里爱上了岛上唯一的图书管理员。",
    "link": "movie-511.html",
    "cover": "./61.jpg"
  },
  {
    "title": "义勇义勇",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2025",
    "genre": "剧情/历史/战争",
    "oneLine": "九一八后,一群东北逃亡的矿工、猎户和土匪,用血肉之躯筑起了第一道防线。",
    "link": "movie-512.html",
    "cover": "./62.jpg"
  },
  {
    "title": "文明的崛起 第一季",
    "region": "英国",
    "type": "剧集",
    "year": "2024",
    "genre": "纪录片,历史",
    "oneLine": "从第一把石斧到第一座城市,还原人类文明每一步关键跃迁。",
    "link": "movie-513.html",
    "cover": "./63.jpg"
  },
  {
    "title": "天才乐手行不行",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,音乐,励志",
    "oneLine": "拥有绝对音感的自闭症少年被酒吧钢琴手发掘,但他始终无法理解“为了谁而演奏”。",
    "link": "movie-514.html",
    "cover": "./64.jpg"
  },
  {
    "title": "岁月神偷国语",
    "region": "中国香港",
    "type": "电影",
    "year": "2010",
    "genre": "剧情,家庭,怀旧",
    "oneLine": "六十年代的香港深水埗,做鞋的父亲和能干的母亲,用一条窄巷撑起一个家的四十年。",
    "link": "movie-515.html",
    "cover": "./65.jpg"
  },
  {
    "title": "人性与面具",
    "region": "法国",
    "type": "电影",
    "year": "2015",
    "genre": "剧情、心理、悬疑",
    "oneLine": "富豪遗言:家族成员必须戴面具参加72小时假面舞会,期间面具不可摘下,最终存活者得遗产。",
    "link": "movie-516.html",
    "cover": "./66.jpg"
  },
  {
    "title": "银驹",
    "region": "澳大利亚",
    "type": "电影",
    "year": "2024",
    "genre": "冒险",
    "oneLine": "澳大利亚内陆,一匹野性难驯的银色公马,连接了一个自闭症男孩与一个越狱逃犯的逃亡之旅。",
    "link": "movie-517.html",
    "cover": "./67.jpg"
  },
  {
    "title": "顺流而下",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑,冒险,剧情",
    "oneLine": "为撒亡父骨灰,三兄妹沿着科罗拉多河漂流而下,却发现自己正顺流漂向一个河岸连环杀手的狩猎场。",
    "link": "movie-518.html",
    "cover": "./68.jpg"
  },
  {
    "title": "特工次世代",
    "region": "日本",
    "type": "剧集",
    "year": "2026",
    "genre": "科幻,动作,赛博朋克",
    "oneLine": "基因改造过的“完美特工”被淘汰后扔进垃圾城,却发现自己体内沉睡着一个能毁灭母公司的终极程序。",
    "link": "movie-519.html",
    "cover": "./69.jpg"
  },
  {
    "title": "打开门",
    "region": "韩国",
    "type": "电影",
    "year": "2021",
    "genre": "悬疑,惊悚",
    "oneLine": "女主播醒来发现被困在陌生房间,门上有计时器,每打开一扇门就会失去一段最珍贵的记忆。",
    "link": "movie-520.html",
    "cover": "./70.jpg"
  },
  {
    "title": "魔魅俱乐部",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "恐怖/悬疑/邪典",
    "oneLine": "一群沉迷于都市传说的年轻人潜入废弃的“魔魅俱乐部”,发现那里有一盘只要播放就会招来“魔魅”的录像带。",
    "link": "movie-521.html",
    "cover": "./71.jpg"
  },
  {
    "title": "侥幸",
    "region": "中国香港",
    "type": "电影",
    "year": "2023",
    "genre": "犯罪/悬疑/剧情",
    "oneLine": "一个每次都靠“纯粹运气”逃脱法律制裁的金融天才,终于遇上了一起连运气都解释不了的连环谋杀。",
    "link": "movie-522.html",
    "cover": "./72.jpg"
  },
  {
    "title": "绝命终结站4",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "恐怖,惊悚",
    "oneLine": "幸存者从车祸中逃生,却发现死神的名单并非随机,而是一场精心策划的献祭仪式。",
    "link": "movie-523.html",
    "cover": "./73.jpg"
  },
  {
    "title": "那一份纯真",
    "region": "中国台湾",
    "type": "电影",
    "year": "2024",
    "genre": "爱情,青春",
    "oneLine": "搬家时翻出一箱二十年前的手写信,让已为人母的她,再次寻找那个从未见过的笔友。",
    "link": "movie-524.html",
    "cover": "./74.jpg"
  },
  {
    "title": "拜拜啦肉肉",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "喜剧,奇幻,都市",
    "oneLine": "一个胖女孩许愿“想变成瘦子”,结果灵魂与一个厌食症超模互换了身体,才发现瘦也有瘦的牢笼。",
    "link": "movie-525.html",
    "cover": "./75.jpg"
  },
  {
    "title": "倒计时",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "悬疑、科幻",
    "oneLine": "当他醒来发现手腕上多了个死亡倒计时,唯一的活路竟是杀害无辜者。",
    "link": "movie-526.html",
    "cover": "./76.jpg"
  },
  {
    "title": "金桥(电影)",
    "region": "越南",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,爱情,战争",
    "oneLine": "1975年西贡沦陷前夜,一名美国士兵和一名越南女翻译在金桥之上做出了改变一生的选择。",
    "link": "movie-527.html",
    "cover": "./77.jpg"
  },
  {
    "title": "白米炸弹客",
    "region": "台湾",
    "type": "电影",
    "year": "2023",
    "genre": "剧情,犯罪,社会",
    "oneLine": "米农为抗议进口粮倾销,自制无杀伤力“白米炸弹”,意外炸出高层黑幕。",
    "link": "movie-528.html",
    "cover": "./78.jpg"
  },
  {
    "title": "伊丽莎白",
    "region": "英国",
    "type": "电影",
    "year": "2025",
    "genre": "历史/传记/惊悚",
    "oneLine": "伊丽莎白二世去世后,一个惊天秘密曝光:在白金汉宫的地下,还有第三个“永不衰老”的女王克隆体。",
    "link": "movie-529.html",
    "cover": "./79.jpg"
  },
  {
    "title": "古堡屠龙",
    "region": "美国",
    "type": "电影",
    "year": "2027",
    "genre": "动作,奇幻",
    "oneLine": "为了拯救被诅咒的王国,一名哑巴骑士必须潜入一座活着的古堡,杀死盘踞其中的机械巨龙。",
    "link": "movie-530.html",
    "cover": "./80.jpg"
  },
  {
    "title": "总裁别太坏之契约娇妻",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "爱情,剧情,都市",
    "oneLine": "替姐姐嫁给冷面总裁,她签下契约却发现他就是三年前的救命恩人。",
    "link": "movie-531.html",
    "cover": "./81.jpg"
  },
  {
    "title": "空中浩劫第三季",
    "region": "加拿大",
    "type": "剧集",
    "year": "2024",
    "genre": "纪录片/灾难/调查",
    "oneLine": "本季聚焦三起从未公开调查细节的神秘空难,其中一起的官方报告写着:机舱内发现第七个人的指纹。",
    "link": "movie-532.html",
    "cover": "./82.jpg"
  },
  {
    "title": "忙里偷爱",
    "region": "中国",
    "type": "剧集",
    "year": "2024",
    "genre": "爱情喜剧",
    "oneLine": "效率至上的工作狂女总监,遇到了信奉“偷懒哲学”的佛系男实习生,火花四溅。",
    "link": "movie-533.html",
    "cover": "./83.jpg"
  },
  {
    "title": "大内医探",
    "region": "中国香港",
    "type": "电影",
    "year": "1995",
    "genre": "喜剧/古装/动作",
    "oneLine": "一个只会验尸不会治病的仵作被误当成神医召入宫中,恰好赶上皇帝中了奇毒。",
    "link": "movie-534.html",
    "cover": "./84.jpg"
  },
  {
    "title": "侠圣",
    "region": "中国香港",
    "type": "电影",
    "year": "1992",
    "genre": "动作喜剧",
    "oneLine": "顶尖的风水术士被迫保护一块能引发全球金融海啸的“五行陨石”。",
    "link": "movie-535.html",
    "cover": "./85.jpg"
  },
  {
    "title": "惊爆危机",
    "region": "美国",
    "type": "电影",
    "year": "1999",
    "genre": "动作,悬疑",
    "oneLine": "一辆满载儿童的纽约地铁被安放了炸弹,拆弹专家发现凶手竟在实时直播他的每一个动作。",
    "link": "movie-536.html",
    "cover": "./86.jpg"
  },
  {
    "title": "女汉子真爱公式",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "爱情,喜剧,数学",
    "oneLine": "数学系女博士推导出“真爱概率公式”,在拿公司男同事做实验时,算出来最匹配自己的人却是最讨厌的直男上司。",
    "link": "movie-537.html",
    "cover": "./87.jpg"
  },
  {
    "title": "赎罪杀神",
    "region": "香港",
    "type": "电影",
    "year": "2022",
    "genre": "动作/犯罪",
    "oneLine": "一名双手沾满鲜血的杀手在教堂忏悔时,牧师要求他杀死最后一个目标:教堂里那个得了白血病的小女孩。",
    "link": "movie-538.html",
    "cover": "./88.jpg"
  },
  {
    "title": "保持清醒",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "惊悚,心理,悬疑",
    "oneLine": "一个已经连续72小时没睡的男人,发现自己无法分清眼前的心理医生是真人,还是自己的幻觉。",
    "link": "movie-539.html",
    "cover": "./89.jpg"
  },
  {
    "title": "嘿,蠢贼",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "喜剧/犯罪/公路",
    "oneLine": "三个从没出过贵州大山的笨贼,偷了一辆快递车,却发现车厢里全是发给村里留守老人的奇怪包裹。",
    "link": "movie-540.html",
    "cover": "./90.jpg"
  },
  {
    "title": "三利股份今日涨停",
    "region": "中国大陆",
    "type": "电影",
    "year": "2029",
    "genre": "剧情/商战/犯罪",
    "oneLine": "一个网吧包夜的穷小子偶然发现“三利股份”的内幕交易,他决定跟着庄家喝口汤,却差点被撑死。",
    "link": "movie-541.html",
    "cover": "./91.jpg"
  },
  {
    "title": "猛虎突击队",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2024",
    "genre": "动作,战争",
    "oneLine": "七名被开除的特种兵重聚,受命潜入金三角摧毁一支私人武装。",
    "link": "movie-542.html",
    "cover": "./92.jpg"
  },
  {
    "title": "修女伊德",
    "region": "波兰,英国",
    "type": "电影",
    "year": "2014",
    "genre": "剧情",
    "oneLine": "修道院静修六十年的老修女,突然收到一封来自二战的匿名信。",
    "link": "movie-543.html",
    "cover": "./93.jpg"
  },
  {
    "title": "我心狂野",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "爱情,犯罪,公路",
    "oneLine": "一对亡命情侣横穿美国沙漠,身后是追杀他们的毒枭,前方是引诱他们的邪教,而他们只想找到当年私奔时埋下的那盒磁带。",
    "link": "movie-544.html",
    "cover": "./94.jpg"
  },
  {
    "title": "酒佬巨声",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "音乐/剧情",
    "oneLine": "六十岁的庙街酒鬼大叔,用一把捡来的破吉他和一副被酒精毁掉的嗓子,意外成了全港最火的街头网红。",
    "link": "movie-545.html",
    "cover": "./95.jpg"
  },
  {
    "title": "克里斯托多·哈德森",
    "region": "英国",
    "type": "剧集",
    "year": "2027",
    "genre": "传记,剧情,悬疑",
    "oneLine": "揭秘英国天才数学家克里斯托多·哈德森,他曾在二战中破译密码,后来却神秘失踪,疑似被军情六处暗杀。",
    "link": "movie-546.html",
    "cover": "./96.jpg"
  },
  {
    "title": "拯救小鼠拉菲",
    "region": "中国大陆",
    "type": "动画电影",
    "year": "2025",
    "genre": "动画/冒险/儿童",
    "oneLine": "七岁女孩的小鼠拉菲被冲进下水道,她独自闯入地下世界展开一场迷你特工队式救援。",
    "link": "movie-547.html",
    "cover": "./97.jpg"
  },
  {
    "title": "趁青春仍在时",
    "region": "中国台湾",
    "type": "电影",
    "year": "2019",
    "genre": "剧情/爱情",
    "oneLine": "五十岁的女人被诊断为早发性阿尔茨海默症,她决定在彻底遗忘之前,去找十七岁时不告而别的初恋问一句话。",
    "link": "movie-548.html",
    "cover": "./98.jpg"
  },
  {
    "title": "蔚蓝反射 澪 小剧场",
    "region": "日本",
    "type": "剧集",
    "year": "2022",
    "genre": "动画,日常",
    "oneLine": "当魔法少女们脱下战袍,她们的校园日常比打怪还要“水深火热”。",
    "link": "movie-549.html",
    "cover": "./99.jpg"
  },
  {
    "title": "新猛鬼街国语",
    "region": "美国",
    "type": "电影",
    "year": "2010",
    "genre": "恐怖/惊悚",
    "oneLine": "一群青少年发现自己在梦中被同一个满脸刀疤的男人追杀,而失眠并不能阻止死亡降临。",
    "link": "movie-550.html",
    "cover": "./100.jpg"
  },
  {
    "title": "同学麦娜丝",
    "region": "台湾",
    "type": "电影",
    "year": "2023",
    "genre": "剧情/喜剧",
    "oneLine": "四个高中同学在毕业二十年后的一场同学会上重逢,每个人都以为自己是被“减掉”的那个,却不知道别人活得也没多好。",
    "link": "movie-551.html",
    "cover": "./101.jpg"
  },
  {
    "title": "凛冬王第一季",
    "region": "美国",
    "type": "剧集",
    "year": "2023",
    "genre": "剧情,动作,历史,奇幻",
    "oneLine": "被废黜的年轻王子必须在永冻之地联合三支敌对部落,才能夺回熔铁王座。",
    "link": "movie-552.html",
    "cover": "./102.jpg"
  },
  {
    "title": "室踪",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑,恐怖",
    "oneLine": "社恐青年在家里装满了监控,某天回看录像时,发现凌晨三点自己会走出家门,而那时的自己像变了个人。",
    "link": "movie-553.html",
    "cover": "./103.jpg"
  },
  {
    "title": "无家可归",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情,惊悚",
    "oneLine": "一位失去记忆的流浪汉,发现自己竟是揭露城市惊天腐败案的唯一证人。",
    "link": "movie-554.html",
    "cover": "./104.jpg"
  },
  {
    "title": "春蚕",
    "region": "中国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情",
    "oneLine": "1990年代的江南蚕乡,一个目不识丁的老蚕农为了供孙女读书,决定自己学会认字和算账。",
    "link": "movie-555.html",
    "cover": "./105.jpg"
  },
  {
    "title": "左右大丈夫",
    "region": "中国台湾",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧/爱情/家庭",
    "oneLine": "直男癌丈夫意外与妻子互换身体,才发现当家庭主妇比上班累一百倍。",
    "link": "movie-556.html",
    "cover": "./106.jpg"
  },
  {
    "title": "妮克忒",
    "region": "法国",
    "type": "电影",
    "year": "2014",
    "genre": "悬疑,惊悚",
    "oneLine": "自称希腊夜神“妮克忒”的女人绑架了六名有罪的男人,每晚审判一人。",
    "link": "movie-557.html",
    "cover": "./107.jpg"
  },
  {
    "title": "冰与火",
    "region": "美国/加拿大",
    "type": "剧集",
    "year": "2025",
    "genre": "剧情,冒险,生存",
    "oneLine": "1845年,两艘英国皇家海军舰艇驶入北极圈寻找西北航道,船上有一位偷偷伪装成水手的女博物学家。",
    "link": "movie-558.html",
    "cover": "./108.jpg"
  },
  {
    "title": "台北夜蒲团团转",
    "region": "中国台湾",
    "type": "电影",
    "year": "2025",
    "genre": "喜剧/爱情/音乐",
    "oneLine": "一夜之间,台北四组夜店咖因为一场乌龙“电音大赛”,从信义区闹到淡水码头,全程开麦全开嗨。",
    "link": "movie-559.html",
    "cover": "./109.jpg"
  },
  {
    "title": "火烛鬼国语",
    "region": "中国香港",
    "type": "电影",
    "year": "1998",
    "genre": "喜剧/恐怖/灵异",
    "oneLine": "一个倒霉的消防员在旧楼救火时撞见了一个女鬼,女鬼非但不害他,还天天帮他灭火,直到他发现这是自己前世的恋人。",
    "link": "movie-560.html",
    "cover": "./110.jpg"
  },
  {
    "title": "怒战狂心",
    "region": "俄罗斯",
    "type": "电影",
    "year": "2023",
    "genre": "动作,历史,战争",
    "oneLine": "13世纪,被诺夫哥罗德公国流放的狂战士,为了拯救被蒙古大军俘虏的家人,独自掀起了一场血腥风暴。",
    "link": "movie-561.html",
    "cover": "./111.jpg"
  },
  {
    "title": "死亡笔记:最后的名字",
    "region": "日本",
    "type": "电影",
    "year": "2016",
    "genre": "悬疑、奇幻、犯罪",
    "oneLine": "夜神月与L的对决进入白热化,但第三个持有死亡笔记的人出现了。",
    "link": "movie-562.html",
    "cover": "./112.jpg"
  },
  {
    "title": "这些女人",
    "region": "法国",
    "type": "剧集",
    "year": "2023",
    "genre": "剧情/女性",
    "oneLine": "巴黎一座老宅里,祖母、母亲、女儿和外孙女四代女人,因一本日记揭开了一个隐藏六十年的家族谎言。",
    "link": "movie-563.html",
    "cover": "./113.jpg"
  },
  {
    "title": "港都",
    "region": "中国台湾",
    "type": "电视剧",
    "year": "2025",
    "genre": "犯罪、黑帮",
    "oneLine": "基隆港一个鱼贩家族,三代人用渔船走私毒品,却在一次台风夜捞上了一具遗体——那是他们失踪二十年的家主。",
    "link": "movie-564.html",
    "cover": "./114.jpg"
  },
  {
    "title": "旧爱喜欢你",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "爱情/喜剧/剧情",
    "oneLine": "分手十年的毒舌情侣因一档离婚综艺意外重逢,却发现当年分手的录音被公开。",
    "link": "movie-565.html",
    "cover": "./115.jpg"
  },
  {
    "title": "深宅",
    "region": "英国",
    "type": "剧集",
    "year": "2024",
    "genre": "恐怖/古装",
    "oneLine": "被囚禁在地窖十年的女主人,每晚都爬上楼给新来的女主人送茶。",
    "link": "movie-566.html",
    "cover": "./116.jpg"
  },
  {
    "title": "隔窗未了缘",
    "region": "意大利",
    "type": "电影",
    "year": "2023",
    "genre": "剧情,爱情,悬疑",
    "oneLine": "寂寞少妇偷窥对面窗内的英俊邻居,却意外目击了一场谋杀,两人因此卷入危险旋涡。",
    "link": "movie-567.html",
    "cover": "./117.jpg"
  },
  {
    "title": "茅趸王",
    "region": "韩国",
    "type": "电影",
    "year": "2001",
    "genre": "喜剧/运动",
    "oneLine": "一个欠债累累的便利店打工仔,被忽悠去当职业摔角手,专演被人暴打的“沙包”。",
    "link": "movie-568.html",
    "cover": "./118.jpg"
  },
  {
    "title": "榄不住的爱",
    "region": "中国台湾",
    "type": "电视剧",
    "year": "2001",
    "genre": "爱情,青春,运动",
    "oneLine": "为了追到橄榄球队的冷酷四分卫,笨手笨脚的啦啦队长决定在决赛场上来一次“假摔碰瓷”。",
    "link": "movie-569.html",
    "cover": "./119.jpg"
  },
  {
    "title": "梦醒哈瓦那",
    "region": "古巴/西班牙",
    "type": "电影",
    "year": "2024",
    "genre": "音乐/剧情",
    "oneLine": "一位患阿尔茨海默症的90岁老奶奶,每次听到特定的爵士乐就会“变回”1950年代哈瓦那夜总会的头牌歌手。",
    "link": "movie-570.html",
    "cover": "./120.jpg"
  },
  {
    "title": "吕西斯特拉忒",
    "region": "希腊/英国",
    "type": "电影",
    "year": "2026",
    "genre": "喜剧/历史/战争",
    "oneLine": "现代改编,古希腊女人吕西斯特拉忒发起性罢工,但这次是为了阻止一场公司并购战。",
    "link": "movie-571.html",
    "cover": "./121.jpg"
  },
  {
    "title": "丛林精神",
    "region": "巴西",
    "type": "电影",
    "year": "2026",
    "genre": "动画/奇幻/冒险",
    "oneLine": "一名在亚马逊废墟长大的孤儿少女,发现自己竟是雨林最后的精神化身。",
    "link": "movie-572.html",
    "cover": "./122.jpg"
  },
  {
    "title": "无事生非",
    "region": "意大利",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧,剧情",
    "oneLine": "西西里岛一个从没发生过凶杀案的小镇,为了发展旅游,镇长雇佣了一个失业的舞台剧导演,来“伪造”一起完美的谋杀案。",
    "link": "movie-573.html",
    "cover": "./123.jpg"
  },
  {
    "title": "爱情盲选:巴西篇第二季",
    "region": "巴西",
    "type": "剧集/综艺",
    "year": "2024",
    "genre": "爱情,真人秀,社交",
    "oneLine": "六对情侣在不见面的情况下订婚了,当他们终于摘下眼罩,才发现爱情在现实面前有多脆弱。",
    "link": "movie-574.html",
    "cover": "./124.jpg"
  },
  {
    "title": "逃出食人农场",
    "region": "澳大利亚",
    "type": "电影",
    "year": "2025",
    "genre": "恐怖惊悚",
    "oneLine": "四名背包客误入内陆农场,醒来后发现自己是这家变态家庭的“储备粮”。",
    "link": "movie-575.html",
    "cover": "./125.jpg"
  },
  {
    "title": "美味天王国语",
    "region": "中国香港",
    "type": "动画电影",
    "year": "2024",
    "genre": "喜剧、冒险、奇幻",
    "oneLine": "不会做饭的宅男穿越到“美味天国”,必须用厨艺对抗黑暗料理军团。",
    "link": "movie-576.html",
    "cover": "./126.jpg"
  },
  {
    "title": "阿尔伯特",
    "region": "英国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情、奇幻",
    "oneLine": "独居老人玛格丽特收到了已故儿子寄来的人工智能机器人,代号“阿尔伯特”,他长得和儿子一模一样。",
    "link": "movie-577.html",
    "cover": "./127.jpg"
  },
  {
    "title": "优皮情圣",
    "region": "美国",
    "type": "电影",
    "year": "1990",
    "genre": "喜剧",
    "oneLine": "华尔街雅痞作家为写专栏假装情圣,却发现自己真的爱上了最看不起的“拜金女”。",
    "link": "movie-578.html",
    "cover": "./128.jpg"
  },
  {
    "title": "镖行天下前传之编外人选",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "动作,武侠,冒险",
    "oneLine": "大明年间,一支运镖队伍在沙漠遭遇全军覆没,一个从未登记在册的“编外”厨子,成了破案的唯一活口。",
    "link": "movie-579.html",
    "cover": "./129.jpg"
  },
  {
    "title": "剩女约瑟芬国语",
    "region": "德国",
    "type": "剧集",
    "year": "2023",
    "genre": "喜剧、爱情、剧情",
    "oneLine": "34岁的约瑟芬在妹妹婚礼上被全体亲友催婚,她一气之下,编造了一个完美的精英男友。",
    "link": "movie-580.html",
    "cover": "./130.jpg"
  },
  {
    "title": "胆颤心惊",
    "region": "中国大陆",
    "type": "电影",
    "year": "2017",
    "genre": "悬疑/惊悚/犯罪",
    "oneLine": "五个互不相识的人同时在一间废弃的精神病院醒来,他们的手腕上都刻着一个数字,而每过一小时,就有一人会离奇死亡。",
    "link": "movie-581.html",
    "cover": "./131.jpg"
  },
  {
    "title": "俄罗斯小说",
    "region": "俄罗斯",
    "type": "剧集",
    "year": "2025",
    "genre": "剧情/历史/文学改编",
    "oneLine": "一名莫斯科网红被流放到西伯利亚小镇,她发现自己正在活生生地经历陀思妥耶夫斯基《死屋手记》里的情节。",
    "link": "movie-582.html",
    "cover": "./132.jpg"
  },
  {
    "title": "五尾狐",
    "region": "韩国",
    "type": "电影",
    "year": "2023",
    "genre": "奇幻/古装/动作",
    "oneLine": "五百年前被封印的五尾妖狐意外破印,她失忆后误打误撞成了专门追杀狐妖的猎人的妻子。",
    "link": "movie-583.html",
    "cover": "./133.jpg"
  },
  {
    "title": "神探小红帽",
    "region": "日本",
    "type": "剧集",
    "year": "2025",
    "genre": "悬疑/犯罪/奇幻",
    "oneLine": "童话世界发生连环命案,小红帽不再是采花的小女孩,而是戴着红斗篷的冷面神探。",
    "link": "movie-584.html",
    "cover": "./134.jpg"
  },
  {
    "title": "酋长之子塔赞",
    "region": "美国/南非",
    "type": "电影",
    "year": "2026",
    "genre": "动作/冒险/奇幻",
    "oneLine": "他不是被猩猩养大的白人,而是被丛林夺走的非洲酋长之子,回来复仇。",
    "link": "movie-585.html",
    "cover": "./135.jpg"
  },
  {
    "title": "双宝斗恶龙",
    "region": "泰国",
    "type": "电影",
    "year": "2014",
    "genre": "喜剧/动作/冒险",
    "oneLine": "一对废柴兄弟为还债闯入地下古墓,却意外放出真龙。",
    "link": "movie-586.html",
    "cover": "./136.jpg"
  },
  {
    "title": "舞动节拍",
    "region": "美国",
    "type": "电影",
    "year": "2023",
    "genre": "剧情/音乐/青春",
    "oneLine": "一群被学校边缘化的街舞少年,必须与传统芭蕾天才们联手,才能保住社团活动室并赢下全国大赛。",
    "link": "movie-587.html",
    "cover": "./137.jpg"
  },
  {
    "title": "危险性交易",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "悬疑/伦理",
    "oneLine": "一名女记者伪装成买家潜入暗网,却发现自己要“买下”的人,竟是十年前失踪的亲妹妹。",
    "link": "movie-588.html",
    "cover": "./138.jpg"
  },
  {
    "title": "新结婚时代",
    "region": "中国",
    "type": "剧集",
    "year": "2025",
    "genre": "剧情/家庭/爱情",
    "oneLine": "三对不同年代的情侣同时筹备婚礼,发现从彩礼、房产证署名到婚礼誓言,每一代人的“结婚规则”都在互相厮杀。",
    "link": "movie-589.html",
    "cover": "./139.jpg"
  },
  {
    "title": "青春珊瑚岛",
    "region": "美国",
    "type": "电影",
    "year": "1980",
    "genre": "冒险/爱情/生存",
    "oneLine": "一对少年流落荒岛,从懵懂玩伴到相依为命,最终成为彼此唯一的依靠和爱人。",
    "link": "movie-590.html",
    "cover": "./140.jpg"
  },
  {
    "title": "铁探国语",
    "region": "中国香港",
    "type": "剧集",
    "year": "2024",
    "genre": "警匪,动作",
    "oneLine": "为了揪出警队高层内鬼,被打入内部的卧底不仅要面对悍匪,还要提防自己人的暗枪。",
    "link": "movie-591.html",
    "cover": "./141.jpg"
  },
  {
    "title": "火海英魂",
    "region": "中国大陆",
    "type": "电影",
    "year": "2020",
    "genre": "灾难/动作/主旋律",
    "oneLine": "一场特大化工爆炸事故中,27名消防员用生命筑起最后一道防线。",
    "link": "movie-592.html",
    "cover": "./142.jpg"
  },
  {
    "title": "阿南达之屋",
    "region": "泰国",
    "type": "电视剧",
    "year": "2024",
    "genre": "剧情/悬疑/恐怖",
    "oneLine": "一座名为阿南达的百年宅邸,每个入住者都会在第七天神秘死亡,一个不信邪的记者决定挑战诅咒。",
    "link": "movie-593.html",
    "cover": "./143.jpg"
  },
  {
    "title": "骨魔",
    "region": "中国香港",
    "type": "电影",
    "year": "1999",
    "genre": "恐怖,动作",
    "oneLine": "南洋邪术师利用死人的骸骨炼制出不死“骨魔”,一对驱魔师兄妹必须在七日之内将其封印,否则全城遭殃。",
    "link": "movie-594.html",
    "cover": "./144.jpg"
  },
  {
    "title": "荣耀乒乓",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "运动、剧情",
    "oneLine": "一个是被国家队开除的天才,一个是省队捡来的“球痴”,两人联手冲击大满贯。",
    "link": "movie-595.html",
    "cover": "./145.jpg"
  },
  {
    "title": "疯狂饭店杀人夜",
    "region": "日本",
    "type": "电影",
    "year": "2022",
    "genre": "恐怖,惊悚",
    "oneLine": "暴雨夜,一家老旧饭店的七位住客接连失踪,而新来的前台发现,每个房间的菜单背面都写着一道“人肉食谱”。",
    "link": "movie-596.html",
    "cover": "./146.jpg"
  },
  {
    "title": "潘朵拉的盒子",
    "region": "美国",
    "type": "电视剧",
    "year": "2026",
    "genre": "科幻,悬疑,惊悚",
    "oneLine": "一间“完美婴儿”托育所,所有从这里毕业的孩子,都在18岁生日那天变成了怪物。",
    "link": "movie-597.html",
    "cover": "./147.jpg"
  },
  {
    "title": "红问号",
    "region": "中国大陆",
    "type": "网剧",
    "year": "2024",
    "genre": "悬疑、犯罪、心理",
    "oneLine": "每个案发现场都有一个红色问号,而凶手似乎总是在帮警察破案。",
    "link": "movie-598.html",
    "cover": "./148.jpg"
  },
  {
    "title": "精灵鼠小弟",
    "region": "美国",
    "type": "剧集",
    "year": "2024",
    "genre": "动画,奇幻,冒险",
    "oneLine": "这一次,斯图亚特不再是小猫眼中的点心,他驾驶着微型飞机,踏上寻找失散家人的跨洋之旅。",
    "link": "movie-599.html",
    "cover": "./149.jpg"
  },
  {
    "title": "60岁的情书",
    "region": "日本",
    "type": "电影",
    "year": "2011",
    "genre": "剧情,爱情",
    "oneLine": "退休教师收到一封署名60年前初恋的信,他决定瞒着妻子独自赴约。",
    "link": "movie-600.html",
    "cover": "./150.jpg"
  },
  {
    "title": "追婚记",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "喜剧/爱情/都市",
    "oneLine": "为了保住工作,她雇了一个假男友,三个月后发现他是公司即将空降的新CEO。",
    "link": "movie-601.html",
    "cover": "./1.jpg"
  },
  {
    "title": "我们的战争",
    "region": "韩国",
    "type": "剧集",
    "year": "2026",
    "genre": "剧情/战争/历史",
    "oneLine": "一对亲兄弟被迫分属南北军队,在同一场战役的夜晚于废墟中隔墙相认。",
    "link": "movie-602.html",
    "cover": "./2.jpg"
  },
  {
    "title": "萧十一郎粤语",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "武侠,动作,爱情",
    "oneLine": "大盗萧十一郎为护割鹿刀与连城璧决战,却发现自己心爱的风四娘是对方安插十年的棋子。",
    "link": "movie-603.html",
    "cover": "./3.jpg"
  },
  {
    "title": "基因决定我爱你",
    "region": "中国台湾",
    "type": "电影",
    "year": "2023",
    "genre": "科幻爱情",
    "oneLine": "一家公司推出“基因恋爱配对”服务,匹配度99.9%的两人却疯狂互厌。",
    "link": "movie-604.html",
    "cover": "./4.jpg"
  },
  {
    "title": "快乐小天使",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2024",
    "genre": "家庭,喜剧",
    "oneLine": "一个自称“快乐小天使”的5岁女孩搬进老旧小区后,用她奇怪的方式治好了所有成年人的精神内耗。",
    "link": "movie-605.html",
    "cover": "./5.jpg"
  },
  {
    "title": "男生女相:华语电影之性别",
    "region": "中国台湾",
    "type": "纪录片",
    "year": "2025",
    "genre": "纪录片,历史,文化",
    "oneLine": "一部深度聚焦华语电影中“反串”与“性别跨越”百年历史的纪录长片,从梅兰芳讲到张国荣。",
    "link": "movie-606.html",
    "cover": "./6.jpg"
  },
  {
    "title": "天火传说",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2025",
    "genre": "奇幻,冒险,动作",
    "oneLine": "一个现代消防员意外穿越到上古,发现自己是祝融的后裔,必须用消防知识帮先民对抗灭世之火。",
    "link": "movie-607.html",
    "cover": "./7.jpg"
  },
  {
    "title": "创业玩家",
    "region": "中国大陆",
    "type": "电影",
    "year": "2012",
    "genre": "喜剧/剧情",
    "oneLine": "一个屡战屡败的连续创业者,用一套“让广场舞大妈帮你审核项目”的荒谬APP,真的拿到了千万投资。",
    "link": "movie-608.html",
    "cover": "./8.jpg"
  },
  {
    "title": "混沌之子",
    "region": "日本",
    "type": "剧集",
    "year": "2017",
    "genre": "科幻",
    "oneLine": "2015年地震后,东京出现“妄想症候群”,高中生们发现自己的妄想能实体化。",
    "link": "movie-609.html",
    "cover": "./9.jpg"
  },
  {
    "title": "凡人修仙传重制版",
    "region": "中国大陆",
    "type": "动画剧集",
    "year": "2025",
    "genre": "奇幻,动作,修仙",
    "oneLine": "一个毫无灵根的穷小子,靠捡垃圾、捡漏、捡破烂,愣是在残酷的修仙界苟到了飞升。",
    "link": "movie-610.html",
    "cover": "./10.jpg"
  },
  {
    "title": "祇园歌女",
    "region": "日本",
    "type": "电影",
    "year": "1953",
    "genre": "剧情",
    "oneLine": "一对祇园姐妹花,用最卑微的尊严,在男人游戏里艰难求生。",
    "link": "movie-611.html",
    "cover": "./11.jpg"
  },
  {
    "title": "生活大爆炸第九季",
    "region": "美国",
    "type": "剧集",
    "year": "2026",
    "genre": "喜剧",
    "oneLine": "谢尔顿和艾米的超对称理论终于被证实,但他们的孩子却是个完全不科学的“文科生”。",
    "link": "movie-612.html",
    "cover": "./12.jpg"
  },
  {
    "title": "更好的人",
    "region": "英国",
    "type": "电影",
    "year": "2016",
    "genre": "剧情/同性",
    "oneLine": "四十岁的艾利克斯想通过代孕成为父亲,他的伴侣山姆不同意,两人约定“谁先成为更好的人,就听谁的”。",
    "link": "movie-613.html",
    "cover": "./13.jpg"
  },
  {
    "title": "爱的痴狂",
    "region": "法国",
    "type": "电影",
    "year": "2009",
    "genre": "爱情,剧情,文艺",
    "oneLine": "一个女孩假冒已故姐姐给姐姐的恋人写了十年情书,直到那个男人提出要见面。",
    "link": "movie-614.html",
    "cover": "./14.jpg"
  },
  {
    "title": "搜下留情粤语",
    "region": "中国香港",
    "type": "剧集",
    "year": "2010",
    "genre": "警匪喜剧",
    "oneLine": "卧底警察隐藏身份在茶餐厅打工,结果老板比他更懂黑帮。",
    "link": "movie-615.html",
    "cover": "./15.jpg"
  },
  {
    "title": "神秘博士第十二季",
    "region": "英国",
    "type": "剧集",
    "year": "2020",
    "genre": "科幻,冒险",
    "oneLine": "第十三任博士与同伴们遭遇古老敌人“孤立法庭”,她的全部过往将被重新审判。",
    "link": "movie-616.html",
    "cover": "./16.jpg"
  },
  {
    "title": "时尚台前幕后的故事",
    "region": "法国",
    "type": "剧集",
    "year": "2024",
    "genre": "剧情/职场",
    "oneLine": "一场车祸带走创意总监,时尚帝国陷入疯狂的“首席设计师”争夺战。",
    "link": "movie-617.html",
    "cover": "./17.jpg"
  },
  {
    "title": "情已逝",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "爱情,剧情",
    "oneLine": "离婚律师在法庭上重逢三十年前的初恋,这次她要代理的不是离婚案,而是初恋妻子起诉他的遗产争夺案。",
    "link": "movie-618.html",
    "cover": "./18.jpg"
  },
  {
    "title": "救起池中的猎豹",
    "region": "中国台湾",
    "type": "电影",
    "year": "2023",
    "genre": "悬疑/心理",
    "oneLine": "心理医生连续七天梦见在自家泳池中溺水的猎豹,而新来的病患坚称那只猎豹是她在现实中丢失的宠物。",
    "link": "movie-619.html",
    "cover": "./19.jpg"
  },
  {
    "title": "那么,偶尔抬头看看天空",
    "region": "日本",
    "type": "电影",
    "year": "2027",
    "genre": "剧情,家庭,治愈",
    "oneLine": "一个沉迷手机的叛逆少女,被母亲送去照顾一个住在天文台里的古怪外婆。",
    "link": "movie-620.html",
    "cover": "./20.jpg"
  },
  {
    "title": "我们开始当空服员",
    "region": "日本",
    "type": "剧集",
    "year": "2024",
    "genre": "职场/青春/励志",
    "oneLine": "五个性格各异的年轻人同期进入航空公司,在魔鬼训练和航班考验中从菜鸟成长为合格空乘。",
    "link": "movie-621.html",
    "cover": "./21.jpg"
  },
  {
    "title": "风云九州2",
    "region": "中国",
    "type": "电影",
    "year": "2026",
    "genre": "古装/武侠/动作",
    "oneLine": "第一部后十年,隐退的武林盟主被新皇诬为叛国,他唯一的对手——残废剑神在刑场上救下了他。",
    "link": "movie-622.html",
    "cover": "./22.jpg"
  },
  {
    "title": "神秘之堡",
    "region": "西班牙",
    "type": "电影",
    "year": "2027",
    "genre": "悬疑,恐怖",
    "oneLine": "八名陌生人受邀来到阿尔卑斯山的古堡,每个房间都藏着一个主人不可告人的罪行。",
    "link": "movie-623.html",
    "cover": "./23.jpg"
  },
  {
    "title": "极速漂移",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "动作/犯罪/运动",
    "oneLine": "为了给弟弟复仇,卧底警察杰克潜入地下飙车党,他必须以车手之名,在终极大赛上挑战那个不可能战胜的杀人车王。",
    "link": "movie-624.html",
    "cover": "./24.jpg"
  },
  {
    "title": "谁伴我一生",
    "region": "中国香港",
    "type": "剧集",
    "year": "1995",
    "genre": "剧情,爱情",
    "oneLine": "三个在孤儿院长大的结拜兄弟,爱上了同一个女人,也走向了不同的人生。",
    "link": "movie-625.html",
    "cover": "./25.jpg"
  },
  {
    "title": "致命目标",
    "region": "中国香港",
    "type": "电影",
    "year": "1997",
    "genre": "动作,犯罪,惊悚",
    "oneLine": "顶尖杀手阿杰的最后一次任务:暗杀一个和自己长得一模一样的警察。",
    "link": "movie-626.html",
    "cover": "./26.jpg"
  },
  {
    "title": "让叶兰在空中飞舞",
    "region": "日本",
    "type": "电影",
    "year": "2026",
    "genre": "动画/奇幻/剧情",
    "oneLine": "内向少女能听见将死植物的低语,她必须在百日内让最后一株“叶兰”在天空开花,否则城市将永陷寒冬。",
    "link": "movie-627.html",
    "cover": "./27.jpg"
  },
  {
    "title": "联结",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "科幻,剧情",
    "oneLine": "一对濒临离婚的夫妻报名实验:通过芯片完全共享情绪72小时,却意外同步了对方的全部记忆。",
    "link": "movie-628.html",
    "cover": "./28.jpg"
  },
  {
    "title": "神之驹",
    "region": "摩洛哥/法国/比利时",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/体育/社会",
    "oneLine": "卡萨布兰卡贫民窟的少年偷了一匹纯种赛马,却在警方追捕中发现这匹马只听他的话,而他正是马厩主人失散多年的儿子。",
    "link": "movie-629.html",
    "cover": "./29.jpg"
  },
  {
    "title": "为舞而生",
    "region": "印度",
    "type": "电影",
    "year": "2019",
    "genre": "剧情/歌舞/励志",
    "oneLine": "一个低种姓女孩想学印度古典舞“婆罗多纳泰姆”,而三百年来这个舞蹈只允许高种姓婆罗门男性学习。",
    "link": "movie-630.html",
    "cover": "./30.jpg"
  },
  {
    "title": "希瑞与非凡的公主们第一季",
    "region": "美国",
    "type": "动画",
    "year": "2024",
    "genre": "奇幻,冒险,动作",
    "oneLine": "这一次,希瑞要对抗的不仅是为非作歹的霍德人,还有那些不认可“公主也能拯救世界”的古老偏见。",
    "link": "movie-631.html",
    "cover": "./31.jpg"
  },
  {
    "title": "节奏组",
    "region": "英国",
    "type": "电影",
    "year": "2026",
    "genre": "动作,惊悚",
    "oneLine": "她醒来时枕边放着一把枪和一张纸条:“杀了那个冒牌货,包括你自己。",
    "link": "movie-632.html",
    "cover": "./32.jpg"
  },
  {
    "title": "不装了,我比英雄还强",
    "region": "中国大陆",
    "type": "网络剧",
    "year": "2024",
    "genre": "喜剧/动作/奇幻",
    "oneLine": "一个超级英雄电影里的龙套路人,突然发现自己比所有英雄都强。",
    "link": "movie-633.html",
    "cover": "./33.jpg"
  },
  {
    "title": "追捕国语",
    "region": "中国大陆",
    "type": "电影",
    "year": "2017",
    "genre": "动作/悬疑/犯罪",
    "oneLine": "公正不阿的律师被陷害为杀人犯,在逃亡途中,他与一个亦敌亦友的杀手联手对抗黑暗势力。",
    "link": "movie-634.html",
    "cover": "./34.jpg"
  },
  {
    "title": "遥远的格桑花",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/爱情",
    "oneLine": "植物学家为寻找传说中能“治愈一切”的格桑花母本,却在雪域高原上遇见了自己的前世今生。",
    "link": "movie-635.html",
    "cover": "./35.jpg"
  },
  {
    "title": "阿里巴巴与神灯",
    "region": "印度",
    "type": "电影",
    "year": "2024",
    "genre": "奇幻,歌舞",
    "oneLine": "贫民窟少年偶然获得神灯,却发现神灯里的精灵是个想要毁灭世界的科学狂人。",
    "link": "movie-636.html",
    "cover": "./36.jpg"
  },
  {
    "title": "困惑的浪漫",
    "region": "西德",
    "type": "电影",
    "year": "1987",
    "genre": "恐怖/爱情/邪典",
    "oneLine": "一个迷恋死亡和腐烂尸体的柏林女人,在男友带着他们的“爱人”尸体离开后,陷入了彻底的疯狂。",
    "link": "movie-637.html",
    "cover": "./37.jpg"
  },
  {
    "title": "相信·爱",
    "region": "台湾",
    "type": "电影",
    "year": "2023",
    "genre": "爱情,剧情,家庭",
    "oneLine": "一封来自1988年的信在30年后被打开,让当年被迫分离的恋人,在各自孙子孙女的帮助下重新寻找彼此。",
    "link": "movie-638.html",
    "cover": "./38.jpg"
  },
  {
    "title": "烟雨蒙蒙",
    "region": "中国台湾",
    "type": "电影",
    "year": "2015",
    "genre": "爱情,剧情,文艺",
    "oneLine": "身患绝症的画家回到江南古镇寻找五十年前的初恋情人,却发现对方早已失忆,每天在同一家茶馆等他。",
    "link": "movie-639.html",
    "cover": "./39.jpg"
  },
  {
    "title": "圣魔之血",
    "region": "日本",
    "type": "动画剧集",
    "year": "2025",
    "genre": "奇幻,战斗,吸血鬼",
    "oneLine": "在人类与吸血鬼的末世战争之后,一位体内流着吸血鬼血液的神父,用双枪与神魔之力维护着脆弱的和平。",
    "link": "movie-640.html",
    "cover": "./40.jpg"
  },
  {
    "title": "少年有问题",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2025",
    "genre": "青春/喜剧/校园",
    "oneLine": "全校最难管的“问题少年班”里,每个学生的问题都是装出来的。",
    "link": "movie-641.html",
    "cover": "./41.jpg"
  },
  {
    "title": "卡罗尔伯爵的虚荣",
    "region": "英国",
    "type": "剧集",
    "year": "2023",
    "genre": "剧情/历史",
    "oneLine": "继承爵位的穷小子为保家族颜面编造财富,却引来真正的豺狼。",
    "link": "movie-642.html",
    "cover": "./42.jpg"
  },
  {
    "title": "太阳盟续集",
    "region": "美国",
    "type": "电影",
    "year": "2026",
    "genre": "西部/动作",
    "oneLine": "老盟主死后,太阳盟分裂成三派,一名流浪枪手被错认为继承人,卷入血雨腥风。",
    "link": "movie-643.html",
    "cover": "./43.jpg"
  },
  {
    "title": "杀入警察局",
    "region": "香港",
    "type": "电影",
    "year": "2025",
    "genre": "动作,犯罪",
    "oneLine": "一名被通缉的前卧底,为救女儿只身攻入已被黑警控制的警察局。",
    "link": "movie-644.html",
    "cover": "./44.jpg"
  },
  {
    "title": "不可模仿的伟大狄更斯先生",
    "region": "英国",
    "type": "电影",
    "year": "2025",
    "genre": "传记/剧情",
    "oneLine": "查尔斯·狄更斯晚年遇到一个自称“未来抄袭者”的神秘人,对方能一字不差背出他未出版的小说。",
    "link": "movie-645.html",
    "cover": "./45.jpg"
  },
  {
    "title": "犬爱",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "家庭/剧情",
    "oneLine": "一个叛逆的城市少年被送到乡下爷爷家,与一条被全村嫌弃的老狗从对抗到生死相依。",
    "link": "movie-646.html",
    "cover": "./46.jpg"
  },
  {
    "title": "世界大马戏团",
    "region": "美国/英国",
    "type": "剧集",
    "year": "2027",
    "genre": "剧情/历史/悬疑",
    "oneLine": "1939年的欧洲,一座巡演的马戏团每到一处,当地就会发生诡异的超自然死亡,而团长似乎知道所有秘密。",
    "link": "movie-647.html",
    "cover": "./47.jpg"
  },
  {
    "title": "生日快乐粤语",
    "region": "中国香港",
    "type": "电影",
    "year": "2007",
    "genre": "爱情/剧情",
    "oneLine": "每年生日他都会收到一句“生日快乐”,却不知发信人已在天堂守候多年。",
    "link": "movie-648.html",
    "cover": "./48.jpg"
  },
  {
    "title": "室井慎次不败之人",
    "region": "日本",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/犯罪",
    "oneLine": "《跳跃大搜查线》衍生剧,室井慎次升至警视监,却在权力巅峰遭遇最危险的内部告发。",
    "link": "movie-649.html",
    "cover": "./49.jpg"
  },
  {
    "title": "无聊的教育",
    "region": "法国",
    "type": "电影",
    "year": "2009",
    "genre": "剧情/喜剧/教育",
    "oneLine": "一个智商158的10岁男孩拒绝上学,他在给教育部长的信里说:“学校把天才教成笨蛋,把笨蛋教成疯子。",
    "link": "movie-650.html",
    "cover": "./50.jpg"
  },
  {
    "title": "少女与季风",
    "region": "日本",
    "type": "电影",
    "year": "2025",
    "genre": "文艺青春",
    "oneLine": "每年季风来临的季节,少女都会收到一封来自未来自己的信,今年信上只有四个字:别让他走。",
    "link": "movie-651.html",
    "cover": "./51.jpg"
  },
  {
    "title": "诱惑的食谱",
    "region": "泰国",
    "type": "剧集",
    "year": "2026",
    "genre": "惊悚/奇幻/美食",
    "oneLine": "曼谷老城区有一本神秘的食谱,每道菜都能实现一个愿望,但代价是你将失去一样最珍贵的东西,而你不知道那是什么。",
    "link": "movie-652.html",
    "cover": "./52.jpg"
  },
  {
    "title": "学警出更国语",
    "region": "中国香港",
    "type": "剧集",
    "year": "2025",
    "genre": "动作/警匪",
    "oneLine": "两名性格迥异的警校菜鸟在毕业前夕被秘密选中,一个当黑道卧底,一个当内务间谍,彼此不知。",
    "link": "movie-653.html",
    "cover": "./53.jpg"
  },
  {
    "title": "恁去台湾",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "剧情/家庭",
    "oneLine": "河南老农民李德福收到一封来自台湾的遗书,上面只有四个字:“恁去台湾”——那是他失散四十年的大哥最后的笔迹。",
    "link": "movie-654.html",
    "cover": "./54.jpg"
  },
  {
    "title": "完美的一对",
    "region": "韩国",
    "type": "电影",
    "year": "2021",
    "genre": "爱情/悬疑/心理",
    "oneLine": "号称“匹配度99%”的情侣被邀参加真人秀,节目规则是:只有一人能活着走出别墅。",
    "link": "movie-655.html",
    "cover": "./55.jpg"
  },
  {
    "title": "爱的家锁",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "家庭,剧情,社会",
    "oneLine": "一套老房子拆迁,炸出了三兄妹之间二十年的心结与算计。",
    "link": "movie-656.html",
    "cover": "./56.jpg"
  },
  {
    "title": "格林奶奶的睡美人",
    "region": "英国",
    "type": "电影",
    "year": "2015",
    "genre": "奇幻,家庭,剧情",
    "oneLine": "患有阿尔茨海默症的奶奶突然坚信孙女是沉睡公主,必须用故事集里的办法将她唤醒。",
    "link": "movie-657.html",
    "cover": "./57.jpg"
  },
  {
    "title": "威龙二世",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "动作,喜剧,犯罪",
    "oneLine": "昔日“辣手神探”退休后成了中学体育老师,却因学生被卷入黑帮争斗而重出江湖。",
    "link": "movie-658.html",
    "cover": "./58.jpg"
  },
  {
    "title": "陈情令",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2019",
    "genre": "古装,奇幻,剧情",
    "oneLine": "魏无羡十六年后重生,与蓝忘机联手揭开当年血洗不夜天的真相。",
    "link": "movie-659.html",
    "cover": "./59.jpg"
  },
  {
    "title": "切罗基大街的房子",
    "region": "美国",
    "type": "剧集",
    "year": "2025",
    "genre": "悬疑、恐怖、剧情",
    "oneLine": "一个白人家庭搬进一栋美丽的古董别墅,却不断遭遇灵异事件,他们发现这栋房子的地下,埋藏着一个有关切罗基人血泪史的残酷秘密。",
    "link": "movie-660.html",
    "cover": "./60.jpg"
  },
  {
    "title": "大唐来的苏无名",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2024",
    "genre": "悬疑/古装",
    "oneLine": "狄仁杰弟子苏无名一夜穿越到现代,发现一桩连环杀人案的手法,竟和他千年前亲手破获的悬案一模一样。",
    "link": "movie-661.html",
    "cover": "./61.jpg"
  },
  {
    "title": "盗窃童心",
    "region": "意大利",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,犯罪",
    "oneLine": "一个走投无路的父亲,为了给病重的儿子筹钱,被迫走上了拐卖儿童的不归路。",
    "link": "movie-662.html",
    "cover": "./62.jpg"
  },
  {
    "title": "幻梦战记莉达",
    "region": "日本",
    "type": "动画剧集",
    "year": "2027",
    "genre": "科幻/战斗/少女",
    "oneLine": "高二女生莉达每天醒来都会忘记昨晚的梦,但她不知道的是,人类抵抗外星文明的最后一支军队就藏在她的梦里。",
    "link": "movie-663.html",
    "cover": "./63.jpg"
  },
  {
    "title": "邪恶不存在",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "剧情、悬疑",
    "oneLine": "一个计划在森林建豪华露营地的开发商,遭遇了当地村民平和但绝对无法撼动的“不”。",
    "link": "movie-664.html",
    "cover": "./64.jpg"
  },
  {
    "title": "《收获月》",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/乡村/美食",
    "oneLine": "东京失业的码农回到乡下老家,为了糊口开始种水稻,却发现田里住着一位能预知未来的稻荷神。",
    "link": "movie-665.html",
    "cover": "./65.jpg"
  },
  {
    "title": "花季美少女",
    "region": "日本",
    "type": "电影",
    "year": "2016",
    "genre": "悬疑",
    "oneLine": "在争夺全国偶像大赛冠军的集训营里,一位接一位的美少女“意外”重伤,但没人报警。",
    "link": "movie-666.html",
    "cover": "./66.jpg"
  },
  {
    "title": "暴动之城",
    "region": "美国",
    "type": "电影",
    "year": "2027",
    "genre": "动作/惊悚",
    "oneLine": "一座被封锁的城市里,一名沉默的前军人为了寻找失踪的女儿,不得不周旋于三大暴动帮派之间。",
    "link": "movie-667.html",
    "cover": "./67.jpg"
  },
  {
    "title": "屋顶的公寓",
    "region": "韩国",
    "type": "电影",
    "year": "2025",
    "genre": "爱情/剧情",
    "oneLine": "被甩、失业、欠租的漫画家住进屋顶违建,透过天窗,她看见整栋楼住户的秘密与谎言。",
    "link": "movie-668.html",
    "cover": "./68.jpg"
  },
  {
    "title": "提图斯",
    "region": "英国/美国",
    "type": "电影",
    "year": "1999",
    "genre": "剧情/惊悚/历史",
    "oneLine": "罗马将军提图斯在遭到哥特女王残酷报复后,用一场精心策划的人肉宴席展开血腥复仇。",
    "link": "movie-669.html",
    "cover": "./69.jpg"
  },
  {
    "title": "奥图玛塔",
    "region": "西班牙",
    "type": "电影",
    "year": "2025",
    "genre": "科幻/悬疑",
    "oneLine": "机器人维修师发现,那些被报废的“故障”机器人,似乎正在通过旧收音机频率,密谋一场意识觉醒。",
    "link": "movie-670.html",
    "cover": "./70.jpg"
  },
  {
    "title": "诈欺担保人第三季",
    "region": "美国",
    "type": "电视剧",
    "year": "2019",
    "genre": "剧情、犯罪、喜剧",
    "oneLine": "出狱的骗术高手为还债假扮富豪侄子,却卷入一场比他所有骗局都大的政治阴谋。",
    "link": "movie-671.html",
    "cover": "./71.jpg"
  },
  {
    "title": "血色孤语",
    "region": "美国",
    "type": "剧集",
    "year": "2024",
    "genre": "犯罪/心理/惊悚",
    "oneLine": "警方在追查一名犯案手法诡异的连环杀手时,发现所有线索都指向一个废弃的精神病院,以及里面那个自称有24个人格的疯子。",
    "link": "movie-672.html",
    "cover": "./72.jpg"
  },
  {
    "title": "捷京谍影",
    "region": "捷克",
    "type": "电视剧",
    "year": "2025",
    "genre": "谍战,惊悚",
    "oneLine": "一名捷克情报官在布拉格追查内鬼时,发现自己真实身份是三十年前被交换的西方间谍之子。",
    "link": "movie-673.html",
    "cover": "./73.jpg"
  },
  {
    "title": "虹色回击",
    "region": "日本",
    "type": "电影",
    "year": "2022",
    "genre": "青春励志",
    "oneLine": "患有“色彩共感症”的失明少女,用画笔为被欺凌的同学们绘制复仇地图。",
    "link": "movie-674.html",
    "cover": "./74.jpg"
  },
  {
    "title": "美妙天堂第三季",
    "region": "日本",
    "type": "动漫",
    "year": "2016",
    "genre": "偶像,魔法,少女,喜剧",
    "oneLine": "美妙天堂的世界再次升级,新的偶像、新的挑战,女神们的演唱会即将点燃整个夏天!",
    "link": "movie-675.html",
    "cover": "./75.jpg"
  },
  {
    "title": "法丽达的两千首歌",
    "region": "阿富汗",
    "type": "电影",
    "year": "2024",
    "genre": "音乐,剧情",
    "oneLine": "塔利班禁止音乐后,老歌手法丽达将两千首民谣藏在记忆里,像藏匿两千个不能死去的人。",
    "link": "movie-676.html",
    "cover": "./76.jpg"
  },
  {
    "title": "别去地下室",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "恐怖",
    "oneLine": "五个年轻人被困在一栋别墅地下室,门外的黑暗中藏着只能通过声音定位的远古猎手。",
    "link": "movie-677.html",
    "cover": "./77.jpg"
  },
  {
    "title": "爱你只在这两天",
    "region": "中国",
    "type": "电影",
    "year": "2024",
    "genre": "爱情奇幻",
    "oneLine": "女主发现自己只有在记忆被清除前的最后两天才会疯狂爱上同一个人,而他已经陪她度过了二十次这样的“两天”。",
    "link": "movie-678.html",
    "cover": "./78.jpg"
  },
  {
    "title": "山路",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "剧情",
    "oneLine": "父亲去世后,儿子开车送他的遗体回老家,一路上遇到了父亲年轻时帮助过的所有人。",
    "link": "movie-679.html",
    "cover": "./79.jpg"
  },
  {
    "title": "勿忘初心",
    "region": "中国大陆",
    "type": "电影",
    "year": "2026",
    "genre": "剧情,家庭",
    "oneLine": "患有阿尔茨海默症的父亲忘记了所有人,却每天在公交站等已故的妻子下班。",
    "link": "movie-680.html",
    "cover": "./80.jpg"
  },
  {
    "title": "赤脚的基奉儿",
    "region": "韩国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,家庭,体育",
    "oneLine": "一个自闭症少年,一双从不穿鞋的脚,一场让整个韩国流泪的马拉松。",
    "link": "movie-681.html",
    "cover": "./81.jpg"
  },
  {
    "title": "如果合您的耳朵的话",
    "region": "日本",
    "type": "剧集",
    "year": "2023",
    "genre": "剧情/美食",
    "oneLine": "一家只在深夜营业的关东煮小店,老板娘把每位客人的故事录成播客,只为寻找一个消失了十年的声音。",
    "link": "movie-682.html",
    "cover": "./82.jpg"
  },
  {
    "title": "车轴",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "剧情,家庭,社会",
    "oneLine": "开夜班出租车的父亲,在女儿失踪后,开始在乘客中疯狂寻找她的影子。",
    "link": "movie-683.html",
    "cover": "./83.jpg"
  },
  {
    "title": "所有的警察都是混蛋",
    "region": "意大利/法国",
    "type": "电影",
    "year": "2027",
    "genre": "剧情、犯罪、惊悚",
    "oneLine": "一个菜鸟记者为卧底写黑警报道,加入了反警察的激进组织,却发现自己逐渐认同他们的暴力主张。",
    "link": "movie-684.html",
    "cover": "./84.jpg"
  },
  {
    "title": "花开莱州",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2024",
    "genre": "剧情/乡村振兴/家庭",
    "oneLine": "辞职回乡的北大女硕士,为了守住外婆的月季花田,带领一群留守老人,将一朵花玩出了千亿产业链。",
    "link": "movie-685.html",
    "cover": "./85.jpg"
  },
  {
    "title": "傲气雄鹰",
    "region": "中国香港",
    "type": "剧集",
    "year": "2025",
    "genre": "动作/剧情/运动",
    "oneLine": "几名问题学员在魔鬼教官的调教下,争夺仅有的两个“雄鹰突击队”名额。",
    "link": "movie-686.html",
    "cover": "./86.jpg"
  },
  {
    "title": "达利和他的情人",
    "region": "西班牙",
    "type": "电影",
    "year": "2025",
    "genre": "爱情,传记,历史",
    "oneLine": "1920年代的马德里,年轻的天才达利为了逃避与诗人洛尔迦的同性之爱,将自己囚禁于疯狂的艺术创作中。",
    "link": "movie-687.html",
    "cover": "./87.jpg"
  },
  {
    "title": "逃跑新娘2017",
    "region": "韩国",
    "type": "电影",
    "year": "2017",
    "genre": "爱情、喜剧",
    "oneLine": "婚礼上落跑的新娘,不小心搭上了正被警方追捕的诈欺犯的车,开始了啼笑皆非的逃亡。",
    "link": "movie-688.html",
    "cover": "./88.jpg"
  },
  {
    "title": "猪猡之王",
    "region": "韩国",
    "type": "电影",
    "year": "2011",
    "genre": "动画,剧情,校园暴力",
    "oneLine": "20年后,曾经被霸凌的“猪猡”成为了富豪,而曾经高高在上的霸凌者们陆续收到了死亡录像带。",
    "link": "movie-689.html",
    "cover": "./89.jpg"
  },
  {
    "title": "圣诞老人和我",
    "region": "加拿大",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧,家庭",
    "oneLine": "一个冷酷无情的商场CEO在圣诞夜被一个邋遢、失业的单亲妈妈用一通电话“骂”得灵魂互换,他必须替她照顾三个孩子过圣诞。",
    "link": "movie-690.html",
    "cover": "./90.jpg"
  },
  {
    "title": "鎗王",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "动作犯罪",
    "oneLine": "香港IPSC冠军因女友被流弹误杀,变成地下枪王,专杀法律无法制裁的恶人。",
    "link": "movie-691.html",
    "cover": "./91.jpg"
  },
  {
    "title": "虽然只是弄丢了手机2",
    "region": "韩国",
    "type": "电影",
    "year": "2024",
    "genre": "惊悚/犯罪",
    "oneLine": "这次丢手机的不是傻白甜,而是一名女刑警,失去手机的她同时失去了身份,被“数字幽灵”取代。",
    "link": "movie-692.html",
    "cover": "./92.jpg"
  },
  {
    "title": "爱丽丝与杰克",
    "region": "英国",
    "type": "电视剧",
    "year": "2024",
    "genre": "爱情,剧情,悬疑",
    "oneLine": "完美丈夫杰克突然失忆,爱丽丝在帮他找回记忆时,发现他隐藏着另一个杀人犯人格。",
    "link": "movie-693.html",
    "cover": "./93.jpg"
  },
  {
    "title": "敦煌,千年不散的宴席",
    "region": "中国大陆",
    "type": "纪录片",
    "year": "2023",
    "genre": "纪录",
    "oneLine": "从壁画里“端”出唐朝年夜饭,考古学家尝了一口胡风烤全羊。",
    "link": "movie-694.html",
    "cover": "./94.jpg"
  },
  {
    "title": "进击的柔道家",
    "region": "日本",
    "type": "电影",
    "year": "2020",
    "genre": "运动,动作,励志",
    "oneLine": "一个被嘲笑“豆芽菜”的高中废柴,用柔道“舍身技”将校园恶霸与人生困局一并摔进尘埃。",
    "link": "movie-695.html",
    "cover": "./95.jpg"
  },
  {
    "title": "地狱来的芳邻2",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧,恐怖",
    "oneLine": "那对诡异的夫妇搬走后,新来的邻居温柔礼貌、乐于助人,主角却惊恐地发现他们是天堂派来的天使,反而更让人崩溃。",
    "link": "movie-696.html",
    "cover": "./96.jpg"
  },
  {
    "title": "消失的子弹",
    "region": "中国台湾",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑/犯罪",
    "oneLine": "法医在一具尸体里找不到子弹,却发现死者胸腔里有一颗长了两年的“种子”。",
    "link": "movie-697.html",
    "cover": "./97.jpg"
  },
  {
    "title": "鉴你所见:花露森林",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑,惊悚,犯罪",
    "oneLine": "四位网红主播闯入禁地“花露森林”直播探险,镜头不仅拍到了灵异现象,更记录了三起完美的密室谋杀。",
    "link": "movie-698.html",
    "cover": "./98.jpg"
  },
  {
    "title": "阿修罗医生",
    "region": "日本",
    "type": "剧集",
    "year": "2021",
    "genre": "医疗,奇幻",
    "oneLine": "他有三张脸:仁心、狂骨与修罗,而你永远不知道现在是哪一个在给你做手术。",
    "link": "movie-699.html",
    "cover": "./99.jpg"
  },
  {
    "title": "情陷红磨坊",
    "region": "法国",
    "type": "电影",
    "year": "2026",
    "genre": "爱情/歌舞/剧情",
    "oneLine": "1900年巴黎,一个患肺结核的康康舞女郎与一个贫苦作曲家相爱,她隐瞒病情为他争取登台机会。",
    "link": "movie-700.html",
    "cover": "./100.jpg"
  },
  {
    "title": "哇呼!",
    "region": "美国",
    "type": "电影",
    "year": "2008",
    "genre": "动画,喜剧,家庭",
    "oneLine": "一只永远只会说“哇呼”的笨狗,在主人被绑架后,用这唯一的词汇指挥其他动物展开了史上最混乱的营救行动。",
    "link": "movie-701.html",
    "cover": "./101.jpg"
  },
  {
    "title": "一切的一切",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "科幻,爱情,剧情",
    "oneLine": "一个装置可以让你看到“如果当初选了另一个选项”的人生全貌,而你必须从一百万个自己中,选出那个真正活过的。",
    "link": "movie-702.html",
    "cover": "./102.jpg"
  },
  {
    "title": "地狱魔咒",
    "region": "美国",
    "type": "电影",
    "year": "2009",
    "genre": "恐怖",
    "oneLine": "一位银行女职员为了升职拒绝了一位老妇人的贷款延期,从而招来了一场永无止境的地狱诅咒。",
    "link": "movie-703.html",
    "cover": "./103.jpg"
  },
  {
    "title": "乒乓",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "运动,剧情",
    "oneLine": "曾经的国手沦为酒鬼教练,带领一支特殊儿童球队冲击残运会。",
    "link": "movie-704.html",
    "cover": "./104.jpg"
  },
  {
    "title": "淫兽教师",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "恐怖,惊悚",
    "oneLine": "一所升学名校流传着“淫兽教师”的传说:凡是被他单独辅导过的学生,都离奇消失了。",
    "link": "movie-705.html",
    "cover": "./105.jpg"
  },
  {
    "title": "绝代双骄电影版",
    "region": "中国香港",
    "type": "电影",
    "year": "1992",
    "genre": "武侠,喜剧,动作",
    "oneLine": "移花宫主花月奴的孪生儿子被分开抚养,一个成为恶人谷的魔星,一个成为天下第一聪明人,兄弟相残的宿命悄然降临。",
    "link": "movie-706.html",
    "cover": "./106.jpg"
  },
  {
    "title": "狐妖小红娘镜花缘篇",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2025",
    "genre": "爱情,古风,奇幻",
    "oneLine": "涂山苏苏与白月初接到一个特殊任务:帮助一对因“镜中世界”而分离了三百年的恋人重续前缘。",
    "link": "movie-707.html",
    "cover": "./107.jpg"
  },
  {
    "title": "受伤的天使",
    "region": "菲律宾",
    "type": "电影",
    "year": "2016",
    "genre": "剧情",
    "oneLine": "一对流浪兄弟把一只塑料袋当成天使,相信它能带他们找到失踪的妈妈。",
    "link": "movie-708.html",
    "cover": "./108.jpg"
  },
  {
    "title": "南部军",
    "region": "韩国",
    "type": "电影",
    "year": "1990",
    "genre": "战争历史",
    "oneLine": "朝鲜战争期间,一支被双方抛弃的南部游击队,在冰天雪地中为了“活下去”而战。",
    "link": "movie-709.html",
    "cover": "./109.jpg"
  },
  {
    "title": "开心鬼撞鬼",
    "region": "中国香港",
    "type": "电影",
    "year": "1986",
    "genre": "喜剧,奇幻",
    "oneLine": "生前是落魄秀才的“开心鬼”朱秀才,这次撞上了一个生前是黑道大哥的恶鬼,闹翻了整个女子高中。",
    "link": "movie-710.html",
    "cover": "./110.jpg"
  },
  {
    "title": "艳曲情诗",
    "region": "中国香港",
    "type": "电影",
    "year": "1997",
    "genre": "剧情,爱情,音乐",
    "oneLine": "当红歌女与富家少爷相爱,却不知他是当年害死自己母亲的仇人之子。",
    "link": "movie-711.html",
    "cover": "./111.jpg"
  },
  {
    "title": "Π情歌",
    "region": "中国台湾",
    "type": "电影",
    "year": "2021",
    "genre": "爱情,奇幻,悬疑",
    "oneLine": "数学天才发现圆周率π的小数点后隐藏着爱情的密码,而解开它的钥匙是一首永远弹不准的吉他旋律。",
    "link": "movie-712.html",
    "cover": "./112.jpg"
  },
  {
    "title": "杀人不分左右",
    "region": "法国/德国",
    "type": "电影",
    "year": "2023",
    "genre": "心理惊悚",
    "oneLine": "一档电视辩论节目中,极左与极右嘉宾在台上激烈争吵,直播间外的观众开始成批死亡。",
    "link": "movie-713.html",
    "cover": "./113.jpg"
  },
  {
    "title": "逐梦蓝天",
    "region": "中国",
    "type": "剧集",
    "year": "2025",
    "genre": "剧情/航空/年代",
    "oneLine": "从“飞机修理组”到歼-20总装,三代航空人用70年填补了新中国航空工业的空白。",
    "link": "movie-714.html",
    "cover": "./114.jpg"
  },
  {
    "title": "人生债世",
    "region": "中国台湾",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/奇幻",
    "oneLine": "一个乡村教师能看见别人的“业力”,他发现整个村子的人都欠了同一笔血债。",
    "link": "movie-715.html",
    "cover": "./115.jpg"
  },
  {
    "title": "日月人鱼",
    "region": "法国、中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "奇幻、爱情、古装",
    "oneLine": "路易十四的宫廷中出现了一条东方的“日人鱼”,而一位中国术士声称,只有找到“月人鱼”,才能解开人鱼之泪不老不死的秘密。",
    "link": "movie-716.html",
    "cover": "./116.jpg"
  },
  {
    "title": "入侵",
    "region": "加拿大/美国",
    "type": "剧集",
    "year": "2024",
    "genre": "科幻/悬疑/惊悚",
    "oneLine": "没有飞船,没有激光,外星人通过改写人类的记忆入侵地球,现在你分不清身边的人是亲人还是异类。",
    "link": "movie-717.html",
    "cover": "./117.jpg"
  },
  {
    "title": "一千零一夜第四季",
    "region": "美国/英国",
    "type": "剧集",
    "year": "2022",
    "genre": "奇幻/悬疑",
    "oneLine": "一个专门回收“用过的愿望”的神秘当铺,每个顾客许愿后,都要支付比生命更昂贵的代价。",
    "link": "movie-718.html",
    "cover": "./118.jpg"
  },
  {
    "title": "魔术的耳语",
    "region": "日本",
    "type": "电影",
    "year": "2026",
    "genre": "奇幻/爱情",
    "oneLine": "东京失意魔术师得到一副能听见观众“未来遗憾”的古旧扑克牌,却发现自己只能改变陌生人的命运。",
    "link": "movie-719.html",
    "cover": "./119.jpg"
  },
  {
    "title": "天地拳王",
    "region": "香港",
    "type": "电影",
    "year": "2024",
    "genre": "动作,剧情,运动",
    "oneLine": "过气拳王在茶餐厅打工时,捡到一个被黑帮追杀的哑巴孤儿,徒弟的“心”唤醒了师父的“拳”。",
    "link": "movie-720.html",
    "cover": "./120.jpg"
  },
  {
    "title": "奶油花之恋",
    "region": "法国/比利时",
    "type": "电影",
    "year": "2025",
    "genre": "爱情/美食",
    "oneLine": "巴黎最毒舌的米其林三星甜品主厨,吃了一口郊区面包店老板娘做的极其“不标准”的奶油花后,哭了。",
    "link": "movie-721.html",
    "cover": "./121.jpg"
  },
  {
    "title": "大峡谷",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "冒险/灾难",
    "oneLine": "一对关系破裂的父女,在科罗拉多大峡谷漂流时遭遇山洪,必须互相依靠才能活命。",
    "link": "movie-722.html",
    "cover": "./122.jpg"
  },
  {
    "title": "篡位",
    "region": "韩国",
    "type": "剧集",
    "year": "2024",
    "genre": "悬疑,犯罪,剧情",
    "oneLine": "地皮商的儿子与死刑犯的儿子联手,目标是吞掉韩国最大的财阀集团。",
    "link": "movie-723.html",
    "cover": "./123.jpg"
  },
  {
    "title": "皮·影",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "悬疑,犯罪,古装",
    "oneLine": "长安城内连续发生命案,死者被剥去后背皮肤,制成皮影,而下一个目标正是大理寺少卿本人。",
    "link": "movie-724.html",
    "cover": "./124.jpg"
  },
  {
    "title": "在水中",
    "region": "中国大陆",
    "type": "电影",
    "year": "2021",
    "genre": "剧情",
    "oneLine": "高考落榜少女跳河被救,醒来后发现自己能看见别人内心的愧疚。",
    "link": "movie-725.html",
    "cover": "./125.jpg"
  },
  {
    "title": "昆城血泪",
    "region": "中国大陆",
    "type": "电影",
    "year": "1987",
    "genre": "战争,历史,剧情",
    "oneLine": "1944年松山战役前夕,云南边陲小镇昆城被日军包围,镇上三百平民在断粮断水中挣扎了四十九天。",
    "link": "movie-726.html",
    "cover": "./126.jpg"
  },
  {
    "title": "心有所约",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "爱情/剧情",
    "oneLine": "一位快节奏的都市白领误打误撞继承了小镇邮局,却在每一封手写信中找到了人生的新方向。",
    "link": "movie-727.html",
    "cover": "./127.jpg"
  },
  {
    "title": "芭比之森林公主",
    "region": "美国",
    "type": "电影",
    "year": "2007",
    "genre": "动画,家庭,冒险,音乐",
    "oneLine": "被动物养大的女孩露露,为了拯救森林,必须像真正的公主一样勇敢发声。",
    "link": "movie-728.html",
    "cover": "./128.jpg"
  },
  {
    "title": "黑暗战域",
    "region": "韩国",
    "type": "剧集",
    "year": "2025",
    "genre": "科幻动作",
    "oneLine": "当地球被永久的黑暗吞噬,人类最后的希望,寄托在一群能够驾驶老旧机甲的地下城少年身上。",
    "link": "movie-729.html",
    "cover": "./129.jpg"
  },
  {
    "title": "伦敦生活",
    "region": "英国",
    "type": "电视剧",
    "year": "2019",
    "genre": "剧情,喜剧",
    "oneLine": "一个浑身带刺、私生活混乱的咖啡店老板,在伦敦这座城市里,用戏谑掩盖内心巨大的空洞与伤痛。",
    "link": "movie-730.html",
    "cover": "./130.jpg"
  },
  {
    "title": "范汤麻士奇案",
    "region": "中国香港",
    "type": "电影",
    "year": "1978",
    "genre": "悬疑/喜剧/犯罪",
    "oneLine": "民国时期,自称“范汤麻士”的落魄变魔术师,用魔术手法破解了一桩密室黄金失窃案。",
    "link": "movie-731.html",
    "cover": "./131.jpg"
  },
  {
    "title": "生来不羁",
    "region": "中国香港",
    "type": "电影",
    "year": "2023",
    "genre": "动作/犯罪/青春",
    "oneLine": "四个底层少年为反抗黑帮垄断,用改装踏板车掀起一场地下速递战争。",
    "link": "movie-732.html",
    "cover": "./132.jpg"
  },
  {
    "title": "家族的形式",
    "region": "日本",
    "type": "剧集",
    "year": "2022",
    "genre": "家庭/剧情/治愈",
    "oneLine": "一个崇尚不婚不子的男人,却在父亲去世后被迫接纳三个同父异母的弟妹。",
    "link": "movie-733.html",
    "cover": "./133.jpg"
  },
  {
    "title": "陈传水的军令状",
    "region": "中国内地",
    "type": "电影",
    "year": "2023",
    "genre": "剧情/传记",
    "oneLine": "村支书在村民大会上立下军令状:三年不脱贫,我就从村头悬崖跳下去。",
    "link": "movie-734.html",
    "cover": "./134.jpg"
  },
  {
    "title": "快乐向前冲2011",
    "region": "中国大陆",
    "type": "电影",
    "year": "2026",
    "genre": "喜剧,剧情,怀旧",
    "oneLine": "2011年的夏天,一个海边小城的废柴青年,决定去参加那个全国最火的“闯关”节目,只为在女神面前证明自己。",
    "link": "movie-735.html",
    "cover": "./135.jpg"
  },
  {
    "title": "非洲人",
    "region": "法国/塞内加尔",
    "type": "电影",
    "year": "2021",
    "genre": "剧情/悬疑",
    "oneLine": "一名法国白人老妇去世,遗嘱却将所有遗产留给一个从未见过的塞内加尔青年。",
    "link": "movie-736.html",
    "cover": "./136.jpg"
  },
  {
    "title": "我的亿万面包",
    "region": "中国台湾",
    "type": "电视剧",
    "year": "2008",
    "genre": "偶像剧",
    "oneLine": "穷酸面包师与破产千金被迫合租,在打打闹闹中磨出了最甜的爱情面包。",
    "link": "movie-737.html",
    "cover": "./137.jpg"
  },
  {
    "title": "智勇双探",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "悬疑/犯罪/喜剧",
    "oneLine": "一个靠逻辑的犯罪心理学教授,一个靠直觉的草根神探,被迫联手追查震惊全城的“本我连环案”。",
    "link": "movie-738.html",
    "cover": "./138.jpg"
  },
  {
    "title": "双面骗子虚假警察第二季",
    "region": "韩国",
    "type": "电视剧",
    "year": "2025",
    "genre": "悬疑/动作",
    "oneLine": "第一季装成警察的骗子,这季真的成了警察,却发现自己要抓的正是曾经的自己。",
    "link": "movie-739.html",
    "cover": "./139.jpg"
  },
  {
    "title": "花系列:二",
    "region": "中国台湾",
    "type": "剧集",
    "year": "1990",
    "genre": "剧情/爱情/家庭",
    "oneLine": "姐姐替妹妹坐牢十年出狱,却发现妹妹嫁给了自己当年的恋人,还成了一档鲜花综艺的主持人。",
    "link": "movie-740.html",
    "cover": "./140.jpg"
  },
  {
    "title": "家有喜事2020粤语",
    "region": "中国香港",
    "type": "电影",
    "year": "2020",
    "genre": "喜剧/爱情",
    "oneLine": "常家三兄弟为了拿到巨额遗产,必须在除夕夜前分别找到“假女友”和“假男友”来骗爷爷。",
    "link": "movie-741.html",
    "cover": "./141.jpg"
  },
  {
    "title": "新年快乐,妈妈!",
    "region": "中国大陆",
    "type": "电影",
    "year": "2026",
    "genre": "剧情/家庭",
    "oneLine": "十年没回家的打工母亲终于抢到春运火车票,却发现女儿给她的地址是一片拆迁废墟。",
    "link": "movie-742.html",
    "cover": "./142.jpg"
  },
  {
    "title": "贩爱天堂",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/爱情/悬疑",
    "oneLine": "替人写情书的作家发现自己成了连环杀手的爱情诱饵。",
    "link": "movie-743.html",
    "cover": "./143.jpg"
  },
  {
    "title": "海边的朝日与骗子们",
    "region": "日本",
    "type": "电影",
    "year": "2021",
    "genre": "剧情、家庭、温情",
    "oneLine": "一个专骗老人的职业骗子,在海边小镇遇到了一个固执的老太太,才发现自己骗不过一颗孤独的心。",
    "link": "movie-744.html",
    "cover": "./144.jpg"
  },
  {
    "title": "你的名字",
    "region": "日本",
    "type": "电影",
    "year": "2016",
    "genre": "动画,爱情,奇幻,科幻",
    "oneLine": "乡下女孩与东京男孩在梦中互换身体,直到三年前那场彗星灾难的真相浮出水面。",
    "link": "movie-745.html",
    "cover": "./145.jpg"
  },
  {
    "title": "决战发财日",
    "region": "中国香港",
    "type": "电影",
    "year": "1992",
    "genre": "喜剧,犯罪",
    "oneLine": "七个穷鬼合资买彩票中了三千万,却在领奖当天集体失忆,每个人都以为别人私吞了奖金,展开一场疯狂混战。",
    "link": "movie-746.html",
    "cover": "./146.jpg"
  },
  {
    "title": "猎魂者",
    "region": "韩国",
    "type": "电影",
    "year": "2020",
    "genre": "动作/奇幻",
    "oneLine": "一个失忆的男人发现自己每12小时就会随机附身到另一个人身上,而他的本体正被全城黑帮追杀。",
    "link": "movie-747.html",
    "cover": "./147.jpg"
  },
  {
    "title": "浪人47",
    "region": "美国/日本",
    "type": "电影",
    "year": "2013",
    "genre": "动作/奇幻/古装",
    "oneLine": "被流放的赤穗藩武士联合混血浪人与天狗,闯入魔法城堡对抗幕府的妖狐化身。",
    "link": "movie-748.html",
    "cover": "./148.jpg"
  },
  {
    "title": "我最爱的家人",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2024",
    "genre": "家庭,伦理",
    "oneLine": "养母突然带回三个非亲生的孩子,亲儿子一怒之下断绝关系,三十年后真相爆发。",
    "link": "movie-749.html",
    "cover": "./149.jpg"
  },
  {
    "title": "姐妹情殇",
    "region": "韩国",
    "type": "电影",
    "year": "2016",
    "genre": "剧情/家庭",
    "oneLine": "被领养到美国的姐姐荣归故里,发现留在国内的妹妹依然生活在她们童年被性侵的阴影废墟中。",
    "link": "movie-750.html",
    "cover": "./150.jpg"
  },
  {
    "title": "人类不适任的未来",
    "region": "德国,奥地利",
    "type": "电影",
    "year": "2026",
    "genre": "科幻,悬疑,伦理",
    "oneLine": "未来社会根据“基因适配率”分配一切资源,一个适配率99%的天才发现,剩下那1%是他的人性。",
    "link": "movie-751.html",
    "cover": "./1.jpg"
  },
  {
    "title": "疯狂轮滑",
    "region": "法国/比利时",
    "type": "电影",
    "year": "2026",
    "genre": "动作科幻",
    "oneLine": "未来世界唯一合法的泄愤方式是“死亡轮滑”,而一个失去双腿的前冠军装上了杀人轮滑鞋。",
    "link": "movie-752.html",
    "cover": "./2.jpg"
  },
  {
    "title": "空难余波",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "灾难,剧情",
    "oneLine": "她是空难唯一的幸存者,但调查员告诉她:那架飞机上原本没有她。",
    "link": "movie-753.html",
    "cover": "./3.jpg"
  },
  {
    "title": "开心超人之时空营救",
    "region": "中国",
    "type": "动画电影",
    "year": "2024",
    "genre": "动画/科幻",
    "oneLine": "小心超人为救伙伴闯入时空乱流,却在不同时间里遇到了各版本的自己,最后发现敌人正是未来黑化的自己。",
    "link": "movie-754.html",
    "cover": "./4.jpg"
  },
  {
    "title": "你在清浅年光时",
    "region": "中国",
    "type": "剧集",
    "year": "2024",
    "genre": "爱情、青春、校园",
    "oneLine": "高中时互相暗恋却错过的两人,十年后在离婚登记处重逢,手里拿着各自的离婚证。",
    "link": "movie-755.html",
    "cover": "./5.jpg"
  },
  {
    "title": "魔鬼暴警",
    "region": "美国",
    "type": "电影",
    "year": "1991",
    "genre": "动作/犯罪/惊悚",
    "oneLine": "一个以暴制暴的警察在追查搭档被杀案时,发现自己才是连环杀手真正想要的那个人。",
    "link": "movie-756.html",
    "cover": "./6.jpg"
  },
  {
    "title": "阿有正传",
    "region": "中国香港",
    "type": "电影",
    "year": "2022",
    "genre": "剧情/传记",
    "oneLine": "一个小学没毕业的送货员,花了三十年拍了一部关于自己小区的纪录片,拿了国际大奖。",
    "link": "movie-757.html",
    "cover": "./7.jpg"
  },
  {
    "title": "少女灵异日记",
    "region": "韩国",
    "type": "电影",
    "year": "2011",
    "genre": "恐怖",
    "oneLine": "优等生捡到了一本六十年前的日记,按照上面的方法许愿屡试不爽,但每实现一个愿望,日记上的血字就会多一行。",
    "link": "movie-758.html",
    "cover": "./8.jpg"
  },
  {
    "title": "陪我走下去",
    "region": "日本",
    "type": "电影",
    "year": "2023",
    "genre": "爱情/治愈",
    "oneLine": "婚礼前一周被诊断出渐冻症的新娘,请求新郎取消婚礼,新郎却说:“那我们从今天开始重新恋爱吧。",
    "link": "movie-759.html",
    "cover": "./9.jpg"
  },
  {
    "title": "宽恕2022",
    "region": "奥地利/德国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/历史/家庭",
    "oneLine": "2022年,一个奥地利少年在网上发现了自己曾祖父是纳粹刽子手的铁证,他决定找到当年幸存者的后人,替家族完成迟到了80年的道歉。",
    "link": "movie-760.html",
    "cover": "./10.jpg"
  },
  {
    "title": "早春二月1963",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑年代",
    "oneLine": "1963年早春,一个下放小镇的右派教师发现,全镇人都在配合他演一出“岁月静好”,而真正要改造的人其实是他自己。",
    "link": "movie-761.html",
    "cover": "./11.jpg"
  },
  {
    "title": "关于塔利",
    "region": "英国",
    "type": "电影",
    "year": "2017",
    "genre": "剧情,喜剧",
    "oneLine": "三胎妈妈濒临崩溃,一个名叫塔利的夜间保姆闯入她的生活,但所有人都说塔利根本不存在。",
    "link": "movie-762.html",
    "cover": "./12.jpg"
  },
  {
    "title": "奇人密码-古罗布之谜",
    "region": "中国台湾",
    "type": "电影",
    "year": "2023",
    "genre": "奇幻/冒险",
    "oneLine": "西汉使者张骞的后代,携神秘机关兽深入塔克拉玛干,寻找传说中操控风沙的“古罗布密码”。",
    "link": "movie-763.html",
    "cover": "./13.jpg"
  },
  {
    "title": "白发",
    "region": "中国大陆",
    "type": "电影",
    "year": "2027",
    "genre": "古装奇幻",
    "oneLine": "一夜白头的皇后在敌国监牢中发现,逼她服毒的正是转世后失忆的挚爱君王。",
    "link": "movie-764.html",
    "cover": "./14.jpg"
  },
  {
    "title": "发狂死亡农场大屠杀",
    "region": "美国",
    "type": "电影",
    "year": "2010",
    "genre": "恐怖血腥",
    "oneLine": "六个大学生去乡下农场玩“密室逃脱”,却发现这里的农场主一家是真的在玩“真人逃脱”。",
    "link": "movie-765.html",
    "cover": "./15.jpg"
  },
  {
    "title": "凯西回家",
    "region": "英国",
    "type": "电影",
    "year": "2023",
    "genre": "剧情/社会/女性",
    "oneLine": "单亲妈妈凯西被驱逐后,带着女儿睡在伦敦地铁站,每天假装去“上班”。",
    "link": "movie-766.html",
    "cover": "./16.jpg"
  },
  {
    "title": "卡比莉亚之夜",
    "region": "意大利",
    "type": "电影",
    "year": "2025",
    "genre": "剧情、喜剧",
    "oneLine": "罗马最乐观的站街女,接连被男友推入河中、被骗子抢走积蓄,却依然相信真爱。",
    "link": "movie-767.html",
    "cover": "./17.jpg"
  },
  {
    "title": "诡宴",
    "region": "韩国",
    "type": "电影",
    "year": "2024",
    "genre": "悬疑,惊悚,恐怖",
    "oneLine": "富豪邀请六名陌生人参加一场“感恩晚宴”,却发现每上一道菜,就会有一名宾客离奇惨死。",
    "link": "movie-768.html",
    "cover": "./18.jpg"
  },
  {
    "title": "弗洛尔和她的两个丈夫",
    "region": "巴西",
    "type": "电视剧",
    "year": "2024",
    "genre": "剧情,爱情,奇幻",
    "oneLine": "丈夫去世后,弗洛尔再婚了。然而在新婚之夜,死去前夫的鬼魂竟回来要求共享她。",
    "link": "movie-769.html",
    "cover": "./19.jpg"
  },
  {
    "title": "黑枪",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "犯罪,动作,悬疑",
    "oneLine": "一把失窃的警用黑枪,牵出三条不同立场的亡命之徒,谁才是真正的猎人?",
    "link": "movie-770.html",
    "cover": "./20.jpg"
  },
  {
    "title": "狂兽国语",
    "region": "中国香港",
    "type": "电影",
    "year": "2017",
    "genre": "动作/犯罪",
    "oneLine": "一个像野兽般偏执的警察,和一个穷凶极恶的匪徒,为了十箱黄金在台风中展开宿命对决。",
    "link": "movie-771.html",
    "cover": "./21.jpg"
  },
  {
    "title": "草木人间",
    "region": "日本",
    "type": "电视剧",
    "year": "2024",
    "genre": "治愈/生活",
    "oneLine": "植物学博士回老家开了一间“只营业四小时”的植物修理铺,专治城市人的心病。",
    "link": "movie-772.html",
    "cover": "./22.jpg"
  },
  {
    "title": "原来是老师啊!",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2022",
    "genre": "喜剧/校园/青春",
    "oneLine": "顶流男偶像跌落神坛,被迫回母校当音乐老师,却碰上了一群比他更难搞的“学渣”学生。",
    "link": "movie-773.html",
    "cover": "./23.jpg"
  },
  {
    "title": "大卫·福斯特:金曲之路",
    "region": "加拿大,美国",
    "type": "纪录片",
    "year": "2026",
    "genre": "音乐,传记",
    "oneLine": "从普通乐手到16次格莱美奖得主,纪录片揭秘金牌制作人如何用“强迫症级”的完美主义改写了流行音乐史。",
    "link": "movie-774.html",
    "cover": "./24.jpg"
  },
  {
    "title": "宿命",
    "region": "韩国",
    "type": "电影",
    "year": "2024",
    "genre": "悬疑/惊悚",
    "oneLine": "一个声称能预知死亡的网站让七位用户依次死去,而最后一个用户名,是女主自己的名字。",
    "link": "movie-775.html",
    "cover": "./25.jpg"
  },
  {
    "title": "少年骇客:全面进化第三季",
    "region": "美国",
    "type": "电视剧(20集)",
    "year": "2014",
    "genre": "科幻、动画、动作",
    "oneLine": "十六岁的小班带着全新升级的Ultimatrix,在平行宇宙之间追击一个能改写现实的反派。",
    "link": "movie-776.html",
    "cover": "./26.jpg"
  },
  {
    "title": "幻乐森林",
    "region": "中国内地",
    "type": "电影",
    "year": "2024",
    "genre": "动画/奇幻",
    "oneLine": "小女孩误入一片会“唱歌”的森林,只要吹响树叶,就能让枯萎的树木复活。",
    "link": "movie-777.html",
    "cover": "./27.jpg"
  },
  {
    "title": "芙烈达·卡萝的自画像",
    "region": "墨西哥/美国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,传记",
    "oneLine": "一张画布,数场手术,与迭戈·里维拉燃烧般的爱恨,这就是芙烈达用生命绘制的自画像。",
    "link": "movie-778.html",
    "cover": "./28.jpg"
  },
  {
    "title": "甘恩",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "动作/科幻/惊悚",
    "oneLine": "他是城市最后的正义,但他的每一次开枪,都会消耗自己一年的生命。",
    "link": "movie-779.html",
    "cover": "./29.jpg"
  },
  {
    "title": "贝多芬的谎言",
    "region": "德国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情,音乐,悬疑",
    "oneLine": "聋子贝多芬的秘密不是耳聋,而是他所有的伟大作品,都来自一个被关在地窖里的女人。",
    "link": "movie-780.html",
    "cover": "./30.jpg"
  },
  {
    "title": "9歌",
    "region": "英国",
    "type": "电影",
    "year": "2004",
    "genre": "爱情/情色/音乐",
    "oneLine": "一位冰川学家回忆与女友持续一年的激情关系,而九场摇滚演唱会成为他们感情的唯一注脚。",
    "link": "movie-781.html",
    "cover": "./31.jpg"
  },
  {
    "title": "小孩也疯狂",
    "region": "美国",
    "type": "电影",
    "year": "2019",
    "genre": "喜剧/家庭/冒险",
    "oneLine": "五岁小男孩坚信隔壁新搬来的老人是外星人,于是召集幼儿园同学成立“地球保卫队”。",
    "link": "movie-782.html",
    "cover": "./32.jpg"
  },
  {
    "title": "萌探2024",
    "region": "中国大陆",
    "type": "综艺",
    "year": "2024",
    "genre": "真人秀/悬疑",
    "oneLine": "新老“萌探”集结,每集沉浸式破解一个经典影视IP背后的“片场谜案”。",
    "link": "movie-783.html",
    "cover": "./33.jpg"
  },
  {
    "title": "花园里的萤火虫",
    "region": "日本",
    "type": "电影",
    "year": "2022",
    "genre": "动画奇幻",
    "oneLine": "在祖母去世后的夏天,少年每晚都在废弃花园里遇见一个索取拥抱的光之少女。",
    "link": "movie-784.html",
    "cover": "./34.jpg"
  },
  {
    "title": "包青天之碧血丹心",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2012",
    "genre": "古装,悬疑",
    "oneLine": "开封府接到匿名血书,称庞太师要用一种无色无味的毒酒谋害八贤王。",
    "link": "movie-785.html",
    "cover": "./35.jpg"
  },
  {
    "title": "居所",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "恐怖,悬疑",
    "oneLine": "不动产经纪人带客户看一套低价豪宅,每一次看房,屋内的格局都会发生细微变化。",
    "link": "movie-786.html",
    "cover": "./36.jpg"
  },
  {
    "title": "故乡:女儿的旅程",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,家庭",
    "oneLine": "被母亲抛弃二十年的女儿,带着母亲的骨灰盒回到那个充满痛苦回忆的小渔村。",
    "link": "movie-787.html",
    "cover": "./37.jpg"
  },
  {
    "title": "特工总裁校花宠妻",
    "region": "中国内地",
    "type": "剧集",
    "year": "2023",
    "genre": "爱情/悬疑",
    "oneLine": "跨国公司女总裁的真实身份是国家安全局特工,而她刚刚嫁的宠妻狂魔老公,竟然是她在追查的商业间谍。",
    "link": "movie-788.html",
    "cover": "./38.jpg"
  },
  {
    "title": "塞尔福里奇先生第二季",
    "region": "英国",
    "type": "剧集",
    "year": "2014",
    "genre": "剧情/历史",
    "oneLine": "伦敦百货帝国迎来劲敌,塞尔福里奇不得不在爱情与破产之间走钢丝。",
    "link": "movie-789.html",
    "cover": "./39.jpg"
  },
  {
    "title": "我的意外家庭",
    "region": "中国大陆",
    "type": "电影",
    "year": "2026",
    "genre": "剧情家庭",
    "oneLine": "五个来自不同破碎家庭的少年,被迫与一个患绝症的怪老头组成“模拟家庭”,以骗取社区补贴。",
    "link": "movie-790.html",
    "cover": "./40.jpg"
  },
  {
    "title": "复仇之溪",
    "region": "英国",
    "type": "电影",
    "year": "2024",
    "genre": "恐怖,悬疑",
    "oneLine": "一名女记者回故乡调查妹妹失踪案,发现小镇的溪水里藏着食人的古老生物。",
    "link": "movie-791.html",
    "cover": "./41.jpg"
  },
  {
    "title": "最佳损友闯情关",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧,爱情",
    "oneLine": "两个死对头为追同一个女神而被迫合作,结果却阴差阳错爱上了对方的梦中情人。",
    "link": "movie-792.html",
    "cover": "./42.jpg"
  },
  {
    "title": "体热吸引力",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "爱情/惊悚/悬疑",
    "oneLine": "迈阿密热浪中,一个空调修理工闯入独居富家女的生活,起初是清凉,后来变成让人窒息的热浪与恐惧。",
    "link": "movie-793.html",
    "cover": "./43.jpg"
  },
  {
    "title": "夜阑人未静",
    "region": "中国香港",
    "type": "电影",
    "year": "2023",
    "genre": "犯罪,悬疑",
    "oneLine": "每晚开末班车的的士司机发现,只要载过那个红衣女子,乘客次日必死。",
    "link": "movie-794.html",
    "cover": "./44.jpg"
  },
  {
    "title": "说的就是你2",
    "region": "中国内地",
    "type": "剧集",
    "year": "2015",
    "genre": "喜剧,短片",
    "oneLine": "每集一个关于“说话”的奇葩故事,从手机成瘾到AI模仿,看语言如何重塑你我的生活。",
    "link": "movie-795.html",
    "cover": "./45.jpg"
  },
  {
    "title": "同志死亡事件",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,历史,悬疑",
    "oneLine": "1995年,一名年轻男同志在军事监狱“自杀”,家属花了二十年才证明,那是一场灭口。",
    "link": "movie-796.html",
    "cover": "./46.jpg"
  },
  {
    "title": "夏月冬夜",
    "region": "日本",
    "type": "剧集",
    "year": "2023",
    "genre": "爱情/家庭/治愈",
    "oneLine": "在冲绳民宿打工的厌世少女,遇到了来寻找亲生父亲的北海道少年,一个夏天便耗尽了彼此一生的勇气。",
    "link": "movie-797.html",
    "cover": "./47.jpg"
  },
  {
    "title": "黑色蝴蝶",
    "region": "法国/加拿大",
    "type": "电影",
    "year": "2019",
    "genre": "惊悚/悬疑",
    "oneLine": "一个畅销犯罪小说作家为寻找灵感,采访了一名死囚,却发现对方讲述的每起谋杀案都与自己小说情节惊人一致。",
    "link": "movie-798.html",
    "cover": "./48.jpg"
  },
  {
    "title": "椭圆形盘旋",
    "region": "法国/比利时",
    "type": "电影",
    "year": "2024",
    "genre": "悬疑/科幻",
    "oneLine": "一座孤立的太空站里,六名宇航员发现他们的大脑都被植入了同一个人的人生记忆。",
    "link": "movie-799.html",
    "cover": "./49.jpg"
  },
  {
    "title": "零日网路战",
    "region": "美国",
    "type": "纪录片",
    "year": "2016",
    "genre": "纪录,惊悚,科技",
    "oneLine": "一种名为“震网”的超级病毒,揭开了数字时代最恐怖的战争形式。",
    "link": "movie-800.html",
    "cover": "./50.jpg"
  },
  {
    "title": "水上乐园大屠杀",
    "region": "美国",
    "type": "电影",
    "year": "2019",
    "genre": "恐怖,惊悚,血腥",
    "oneLine": "六名网红受邀参加水上乐园内测,却发现滑道尽头不是水,而是工业碎木机。",
    "link": "movie-801.html",
    "cover": "./51.jpg"
  },
  {
    "title": "刺客公敌",
    "region": "美国",
    "type": "电影",
    "year": "2026",
    "genre": "动作,喜剧,犯罪",
    "oneLine": "世界第一杀手金盆洗手去相亲,结果相亲对象全是伪装成普通人的同行,一餐饭死了十七个杀手。",
    "link": "movie-802.html",
    "cover": "./52.jpg"
  },
  {
    "title": "外来媳妇本地郎3",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2003",
    "genre": "喜剧/家庭",
    "oneLine": "康家娶进了第四个外地媳妇,这一次是来自东北的豪爽妹子,她将与精明的广东婆婆展开新一轮啼笑皆非的较量。",
    "link": "movie-803.html",
    "cover": "./53.jpg"
  },
  {
    "title": "柴犬公园",
    "region": "日本",
    "type": "电影",
    "year": "2025",
    "genre": "喜剧/家庭",
    "oneLine": "六个互不相识的柴犬主人因为狗子们在公园的“社交”,被迫卷入了彼此一地鸡毛的人生。",
    "link": "movie-804.html",
    "cover": "./54.jpg"
  },
  {
    "title": "南京东1937",
    "region": "中国",
    "type": "电影",
    "year": "2023",
    "genre": "历史/战争/悬疑",
    "oneLine": "大屠杀的废墟中,一名伪装成死者的中国军人,必须在日军高层的眼皮底下,护送一份记录了“百人斩”证据的胶卷逃离。",
    "link": "movie-805.html",
    "cover": "./55.jpg"
  },
  {
    "title": "肉搏过江龙",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "动作,黑帮,体育",
    "oneLine": "为了寻找失踪的妹妹,过气拳王潜入九龙城寨地下的“笼斗”死牢,这里的规矩是没有规则。",
    "link": "movie-806.html",
    "cover": "./56.jpg"
  },
  {
    "title": "老狗",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "剧情/家庭",
    "oneLine": "留守老人和一条老狗相依为命,儿子接他进城养老,老人说“狗不走我不走”。",
    "link": "movie-807.html",
    "cover": "./57.jpg"
  },
  {
    "title": "浴血火海",
    "region": "印度",
    "type": "电影",
    "year": "2025",
    "genre": "动作/剧情",
    "oneLine": "果阿渔村的哑女目睹家人被海盗杀害,十年后她成为缉私队队长归来。",
    "link": "movie-808.html",
    "cover": "./58.jpg"
  },
  {
    "title": "荒漠浴血记",
    "region": "美国",
    "type": "电影",
    "year": "2023",
    "genre": "西部动作",
    "oneLine": "一个失去家人的女人,在沙漠里设下连环陷阱,单挑一队雇佣枪手。",
    "link": "movie-809.html",
    "cover": "./59.jpg"
  },
  {
    "title": "荡妇情花",
    "region": "香港",
    "type": "电影",
    "year": "1989",
    "genre": "剧情,情色,悬疑",
    "oneLine": "三十年代粤剧名伶被污为“荡妇”后遭沉塘,十年后她的双胞胎女儿以相同方式复仇。",
    "link": "movie-810.html",
    "cover": "./60.jpg"
  },
  {
    "title": "边境无间",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2026",
    "genre": "刑侦/缉毒",
    "oneLine": "边防武警和卧底多年的哥哥,在边境线上演了一场正邪难辨的生死追捕。",
    "link": "movie-811.html",
    "cover": "./61.jpg"
  },
  {
    "title": "鬼马飞人",
    "region": "香港",
    "type": "电影",
    "year": "2025",
    "genre": "喜剧奇幻",
    "oneLine": "一个常被欺负的茶餐厅外卖仔喝了外星人留下的奶茶,获得飞行能力,却只能飞三米高。",
    "link": "movie-812.html",
    "cover": "./62.jpg"
  },
  {
    "title": "三打陶三春",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "古装,动作,喜剧",
    "oneLine": "当朝第一女将军陶三春设下三场擂台选夫,却意外揭开一场皇权阴谋。",
    "link": "movie-813.html",
    "cover": "./63.jpg"
  },
  {
    "title": "往日情怀",
    "region": "美国",
    "type": "电影",
    "year": "1973",
    "genre": "爱情,剧情",
    "oneLine": "激进女学生与保守富家子相爱,政治立场和阶级差异让他们的爱情始终走在刀锋上。",
    "link": "movie-814.html",
    "cover": "./64.jpg"
  },
  {
    "title": "迷走伦敦",
    "region": "英国/中国大陆",
    "type": "电影",
    "year": "2019",
    "genre": "悬疑/犯罪",
    "oneLine": "中国交换生深夜消失于伦敦地铁监控死角,她留下的日记本里每一页都在求救。",
    "link": "movie-815.html",
    "cover": "./65.jpg"
  },
  {
    "title": "美森谷地",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑,犯罪",
    "oneLine": "在一个高度仿真的元宇宙社区“美森谷地”里,一名玩家死于现实,而他的虚拟化身却在继续发帖。",
    "link": "movie-816.html",
    "cover": "./66.jpg"
  },
  {
    "title": "小两口",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "都市/情感/生活",
    "oneLine": "一对95后裸婚夫妻,婚后第一年就遭遇了房贷、流产和双方父母搬来同住的“三重暴击”。",
    "link": "movie-817.html",
    "cover": "./67.jpg"
  },
  {
    "title": "低于零度",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑、犯罪",
    "oneLine": "东北小城,一具冻死在零下三十五度街头的尸体,让退休警察卷入了一场跨越二十年的连环复仇谜局。",
    "link": "movie-818.html",
    "cover": "./68.jpg"
  },
  {
    "title": "爱的世界国语",
    "region": "中国香港",
    "type": "电影",
    "year": "1991",
    "genre": "剧情,家庭",
    "oneLine": "为了争夺儿子的抚养权,哑父与富有的岳父展开了一场无声却撕裂人心的法庭对决。",
    "link": "movie-819.html",
    "cover": "./69.jpg"
  },
  {
    "title": "时差7小时",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2025",
    "genre": "爱情/喜剧",
    "oneLine": "北京和伦敦,一对分手情侣靠着7小时时差,用同一张床在同一间Airbnb里隔空同居。",
    "link": "movie-820.html",
    "cover": "./70.jpg"
  },
  {
    "title": "男孩们3",
    "region": "美国",
    "type": "剧集",
    "year": "2026",
    "genre": "动作/喜剧/犯罪/科幻",
    "oneLine": "祖国人当上了总统,而“男孩们”只剩最后三人,他们唯一的武器是一管可以删掉任何人记忆的神经毒气。",
    "link": "movie-821.html",
    "cover": "./71.jpg"
  },
  {
    "title": "亲密梦魇",
    "region": "西班牙",
    "type": "电影",
    "year": "2024",
    "genre": "惊悚,心理",
    "oneLine": "妻子每晚做同一个被丈夫杀害的噩梦,但她安装了监控后发现,夜里的丈夫确实会从床上坐起来。",
    "link": "movie-822.html",
    "cover": "./72.jpg"
  },
  {
    "title": "乳虎出谷",
    "region": "香港",
    "type": "电影",
    "year": "1988",
    "genre": "动作/喜剧",
    "oneLine": "三个少林俗家弟子去城里找失踪的师父,却把整个黑帮当成了师父抓进了派出所。",
    "link": "movie-823.html",
    "cover": "./73.jpg"
  },
  {
    "title": "终于爱",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "爱情/剧情/青春",
    "oneLine": "高中时他给她写了99封情书都没敢寄出,十年后在彼此的婚礼彩排上,他们发现新郎新娘不是对方。",
    "link": "movie-824.html",
    "cover": "./74.jpg"
  },
  {
    "title": "心动隔扇窗3:咫尺相望",
    "region": "西班牙",
    "type": "电影",
    "year": "2025",
    "genre": "爱情/剧情/青春",
    "oneLine": "热恋三年的网红情侣被迫异地,摄像头成了他们之间唯一的窗。",
    "link": "movie-825.html",
    "cover": "./75.jpg"
  },
  {
    "title": "成年单亲孩子",
    "region": "日本",
    "type": "电视剧",
    "year": "2024",
    "genre": "剧情/家庭",
    "oneLine": "三十岁的单亲子女们突然接到通知:他们六十多岁的单亲父母,集体要再婚了。",
    "link": "movie-826.html",
    "cover": "./76.jpg"
  },
  {
    "title": "魔翼杀手4",
    "region": "美国",
    "type": "电影",
    "year": "2026",
    "genre": "奇幻/动作/恐怖",
    "oneLine": "堕落天使再度降临人间,这次他不想杀人,只想找到上帝留下的最后一段录音。",
    "link": "movie-827.html",
    "cover": "./77.jpg"
  },
  {
    "title": "仙境绑架案",
    "region": "美国",
    "type": "电影",
    "year": "2026",
    "genre": "犯罪/悬疑/动作",
    "oneLine": "富豪之子在虚拟游戏“仙境”中被绑架,绑匪要求全世界的玩家帮他通关才能赎人。",
    "link": "movie-828.html",
    "cover": "./78.jpg"
  },
  {
    "title": "良医第二季",
    "region": "美国",
    "type": "剧集",
    "year": "2024",
    "genre": "剧情,医疗",
    "oneLine": "肖恩面临职业生涯最大危机:一次手术失误被起诉,他必须像个正常人一样打官司。",
    "link": "movie-829.html",
    "cover": "./79.jpg"
  },
  {
    "title": "死亡真面目",
    "region": "美国",
    "type": "电影",
    "year": "2020",
    "genre": "恐怖,伪纪录片",
    "oneLine": "一个网红博主为流量直播“一夜挑战全球十大都市传说”,结果发现传说都是真的。",
    "link": "movie-830.html",
    "cover": "./80.jpg"
  },
  {
    "title": "团战之夜",
    "region": "中国",
    "type": "电影/电竞",
    "year": "2025",
    "genre": "动作/剧情/体育",
    "oneLine": "五个濒临退役的老电竞选手,在最后一次世界赛上,用青春时的热血和中年时的妥协,打了一场注定会输的团战。",
    "link": "movie-831.html",
    "cover": "./81.jpg"
  },
  {
    "title": "不露脸的老板",
    "region": "中国台湾",
    "type": "剧集",
    "year": "2024",
    "genre": "悬疑/职场/喜剧",
    "oneLine": "一家明星创业公司里,没人见过老板真面目,所有指令都来自一个叫“B”的匿名账号。",
    "link": "movie-832.html",
    "cover": "./82.jpg"
  },
  {
    "title": "战火雄威",
    "region": "美国/英国",
    "type": "电影",
    "year": "2014",
    "genre": "战争/动作/兄弟情",
    "oneLine": "诺曼底登陆前夜,一群从未上过战场的新兵伞兵被告知:你们要空降到敌后,活着回来的概率不到三成。",
    "link": "movie-833.html",
    "cover": "./83.jpg"
  },
  {
    "title": "糟糕历史第六季",
    "region": "英国",
    "type": "剧集",
    "year": "2026",
    "genre": "喜剧,历史,脱口秀",
    "oneLine": "这一季,黑死病被改编成了百老汇音乐剧,维多利亚女王成了脱口秀演员。",
    "link": "movie-834.html",
    "cover": "./84.jpg"
  },
  {
    "title": "风愿",
    "region": "韩国",
    "type": "电视剧",
    "year": "2024",
    "genre": "剧情、爱情",
    "oneLine": "1997年金融危机风暴席卷韩国,两个分别住在富人区“上坡”和贫民区“下坡”的高中生,逆风许下了一个改变命运的约定。",
    "link": "movie-835.html",
    "cover": "./85.jpg"
  },
  {
    "title": "白罗的圣诞假期",
    "region": "英国",
    "type": "电影",
    "year": "2024",
    "genre": "悬疑,犯罪",
    "oneLine": "大侦探白罗本想在山顶庄园安静过圣诞,不料一场雪崩封路,同时发现主人死在了密码保险箱里。",
    "link": "movie-836.html",
    "cover": "./86.jpg"
  },
  {
    "title": "珍爱泉源",
    "region": "西班牙",
    "type": "电影",
    "year": "2025",
    "genre": "奇幻,爱情,冒险",
    "oneLine": "传说森林深处有一口能让人永葆青春的泉水,但每个找到它的人,都会忘记自己最爱的人。",
    "link": "movie-837.html",
    "cover": "./87.jpg"
  },
  {
    "title": "不可思议的融化人",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "科幻,恐怖,惊悚",
    "oneLine": "一名化学家意外暴露于新型溶剂后,身体开始不可逆地融化,却发现自己必须在这之前阻止一场城市级灾难。",
    "link": "movie-838.html",
    "cover": "./88.jpg"
  },
  {
    "title": "夜幕女王",
    "region": "瑞典/丹麦",
    "type": "电影",
    "year": "2019",
    "genre": "剧情/惊悚/女性",
    "oneLine": "斯德哥尔摩最红的夜店“夜幕”背后,一位神秘女老板用毒品、性贿赂和谋杀维持着地下王国的秩序。",
    "link": "movie-839.html",
    "cover": "./89.jpg"
  },
  {
    "title": "太空堡垒第三季",
    "region": "日本/美国",
    "type": "剧集",
    "year": "1987",
    "genre": "科幻",
    "oneLine": "远征军抵达泰洛星,发现因维德人竟是人类进化的另一个分支,战争变成手足相残。",
    "link": "movie-840.html",
    "cover": "./90.jpg"
  },
  {
    "title": "起司螨",
    "region": "中国台湾",
    "type": "剧集",
    "year": "2027",
    "genre": "悬疑,家庭,短剧",
    "oneLine": "父亲留下的唯一遗产是一块长了螨虫的顶级奶酪,三兄妹争夺奶酪所有权时,发现螨虫的迁徙路线是一张藏宝图。",
    "link": "movie-841.html",
    "cover": "./91.jpg"
  },
  {
    "title": "拼图女王",
    "region": "西班牙",
    "type": "电视剧",
    "year": "2025",
    "genre": "悬疑,剧情",
    "oneLine": "世界拼图大赛冠军突然退赛,回到老家的小镇上,却发现已故母亲留下的最后一块拼图藏着家族的谋杀案。",
    "link": "movie-842.html",
    "cover": "./92.jpg"
  },
  {
    "title": "死亡乐队",
    "region": "英国",
    "type": "电影",
    "year": "2026",
    "genre": "恐怖/音乐",
    "oneLine": "一支地下重金属乐队复活了北欧死灵,发现真正的死亡摇滚需要献祭活人。",
    "link": "movie-843.html",
    "cover": "./93.jpg"
  },
  {
    "title": "萌萌侵略者",
    "region": "日本",
    "type": "TV动画",
    "year": "2025",
    "genre": "奇幻、日常、喜剧",
    "oneLine": "宅男被自卫队派往异世界当文化大使,任务只有一个:用动漫和手办让剑与魔法的世界“萌”化。",
    "link": "movie-844.html",
    "cover": "./94.jpg"
  },
  {
    "title": "俄国人来了",
    "region": "美国",
    "type": "电影",
    "year": "1987",
    "genre": "喜剧/剧情",
    "oneLine": "冷战高峰,苏联潜艇意外搁浅美国小镇,平静生活一夜变荒诞闹剧。",
    "link": "movie-845.html",
    "cover": "./95.jpg"
  },
  {
    "title": "绝命毒师第一季",
    "region": "美国",
    "type": "剧集",
    "year": "2024",
    "genre": "犯罪/剧情",
    "oneLine": "高中化学女老师被诊断肺癌后,利用实验室制作新型冰毒,却发现最大买家是自己的校长。",
    "link": "movie-846.html",
    "cover": "./96.jpg"
  },
  {
    "title": "石敢当之雄峙天东",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "奇幻/动作/神话",
    "oneLine": "泰山脚下的一块顽石,在听见樵夫的歌声后化形成人,却发现自己是被遗弃的神界兵器。",
    "link": "movie-847.html",
    "cover": "./97.jpg"
  },
  {
    "title": "圣诞搞轰趴",
    "region": "美国",
    "type": "Movie",
    "year": "2016",
    "genre": "喜剧/爱情",
    "oneLine": "两个互为死对头的广告公司被迫合办圣诞派对,全员疯狂整活,连公司吉祥物麋鹿都喝醉了。",
    "link": "movie-848.html",
    "cover": "./98.jpg"
  },
  {
    "title": "消失的山下先生",
    "region": "日本",
    "type": "电视剧",
    "year": "2024",
    "genre": "悬疑/社会",
    "oneLine": "模范市民山下先生突然消失,邻居们在寻找他时,发现每个人都欠他一个无法偿还的人情。",
    "link": "movie-849.html",
    "cover": "./99.jpg"
  },
  {
    "title": "鬼吹灯之九层妖塔",
    "region": "中国大陆",
    "type": "电影",
    "year": "2015",
    "genre": "动作,冒险,奇幻",
    "oneLine": "石油工人胡八一在遭遇诡异雪崩后失忆,醒来发现自己竟是千年前鬼族后裔,而他要守护的正是九层妖塔里的秘密。",
    "link": "movie-850.html",
    "cover": "./100.jpg"
  },
  {
    "title": "基友大过天",
    "region": "中国大陆",
    "type": "网络剧",
    "year": "2017",
    "genre": "喜剧,青春",
    "oneLine": "大学四年没说过话的两个直男室友,临近毕业突然被全校误认为是一对情侣,干脆将错就错合体出道。",
    "link": "movie-851.html",
    "cover": "./101.jpg"
  },
  {
    "title": "虎胆虹威粤语",
    "region": "中国香港",
    "type": "电影",
    "year": "1995",
    "genre": "动作/喜剧",
    "oneLine": "警局里的“霸王花”遇上刚从警校毕业的拖油瓶搭档,两人联手捣毁了一个伪钞集团。",
    "link": "movie-852.html",
    "cover": "./102.jpg"
  },
  {
    "title": "宝藏风云龙虎斗",
    "region": "中国香港",
    "type": "电影",
    "year": "1989",
    "genre": "喜剧/动作/冒险",
    "oneLine": "一张藏宝图被撕成三份,黑帮、警察和两个笨贼同时踏上了搞笑又惊险的夺宝之路。",
    "link": "movie-853.html",
    "cover": "./103.jpg"
  },
  {
    "title": "小小克星第二季",
    "region": "日本",
    "type": "剧集",
    "year": "2013",
    "genre": "动画,青春,治愈,奇幻",
    "oneLine": "返老还童后的直枝理树再次组建“小小克星”棒球队,却发现队友们都在慢慢忘记彼此的名字。",
    "link": "movie-854.html",
    "cover": "./104.jpg"
  },
  {
    "title": "巴黎副小队",
    "region": "法国",
    "type": "剧集",
    "year": "2024",
    "genre": "剧情/喜剧/犯罪",
    "oneLine": "四个来自不同背景的实习警察被分到巴黎十八区副小队,用笑泪交加的方式解决鸡毛蒜皮与惊天大案。",
    "link": "movie-855.html",
    "cover": "./105.jpg"
  },
  {
    "title": "特种部队",
    "region": "美国",
    "type": "剧集",
    "year": "2025",
    "genre": "动作,战争",
    "oneLine": "一支被国家抛弃的特种小队,必须在72小时内自证清白,否则将被全球通缉。",
    "link": "movie-856.html",
    "cover": "./106.jpg"
  },
  {
    "title": "晚安,嘘",
    "region": "中国台湾",
    "type": "电影",
    "year": "2021",
    "genre": "恐怖,心理惊悚,家庭",
    "oneLine": "每晚入睡后,母亲都会在同一时间走进女儿房间,坐在床边盯着她,而女儿完全无法动弹。",
    "link": "movie-857.html",
    "cover": "./107.jpg"
  },
  {
    "title": "伊尔先生",
    "region": "意大利",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧,剧情",
    "oneLine": "一个每天重复同样生活的普通职员,某天突然收到了来自“未来自己”的警告信:不要在今天中午出门。",
    "link": "movie-858.html",
    "cover": "./108.jpg"
  },
  {
    "title": "孔雀王子",
    "region": "香港",
    "type": "电影",
    "year": "1988",
    "genre": "动作,奇幻",
    "oneLine": "西藏高僧的徒弟孔雀,为阻止地狱王复活,必须在日本修罗城找到转世的“慈空母亲”。",
    "link": "movie-859.html",
    "cover": "./109.jpg"
  },
  {
    "title": "我和僵尸有个约会",
    "region": "中国香港",
    "type": "剧集",
    "year": "1998",
    "genre": "奇幻、爱情、恐怖",
    "oneLine": "驱魔龙族马氏一家的后人马小玲,和不愿吸血的僵尸况天佑,一起拯救世界的故事。",
    "link": "movie-860.html",
    "cover": "./110.jpg"
  },
  {
    "title": "剑花烟雨江南粤语",
    "region": "中国香港",
    "type": "电影",
    "year": "1977",
    "genre": "动作",
    "oneLine": "江南雷家堡一夜灭门,独子雷少峰冒死返回,发现杀人者用的竟是自家失传的“烟雨剑法”。",
    "link": "movie-861.html",
    "cover": "./111.jpg"
  },
  {
    "title": "克里斯托夫案件",
    "region": "法国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情,悬疑,传记",
    "oneLine": "改编自中世纪最后一起女巫审判案,一个修道士用毕生心血为一位被神父诬陷的少女翻案。",
    "link": "movie-862.html",
    "cover": "./112.jpg"
  },
  {
    "title": "最终时刻:耶路撒冷",
    "region": "以色列/美国",
    "type": "电影",
    "year": "2027",
    "genre": "动作/惊悚",
    "oneLine": "一名摩萨德特工必须在赎罪日日落前一小时内,阻止一枚脏弹在圣殿山下引爆。",
    "link": "movie-863.html",
    "cover": "./113.jpg"
  },
  {
    "title": "花战",
    "region": "日本",
    "type": "电影",
    "year": "2023",
    "genre": "剧情,动作,历史",
    "oneLine": "战国末期,落魄武士用插花技艺挑战各路剑豪,以花悟道。",
    "link": "movie-864.html",
    "cover": "./114.jpg"
  },
  {
    "title": "断桥因果",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "悬疑、犯罪",
    "oneLine": "一座清代石桥在修缮时挖出五具白骨,竟与镇上流传百年的“断桥祭”童谣一一对应。",
    "link": "movie-865.html",
    "cover": "./115.jpg"
  },
  {
    "title": "爱情18克",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "爱情,科幻,剧情",
    "oneLine": "未来香港,情侣分手后可选择“提取”关于对方的记忆,但必须支付18克情感能量。",
    "link": "movie-866.html",
    "cover": "./116.jpg"
  },
  {
    "title": "执刑者的告白",
    "region": "日本",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/犯罪",
    "oneLine": "即将退休的死刑执行官,在最后一次行刑前,对着录音机说出了他亲手送走的最后一个人的故事。",
    "link": "movie-867.html",
    "cover": "./117.jpg"
  },
  {
    "title": "鼠来宝:鼠喉大作赞",
    "region": "美国",
    "type": "动画电影",
    "year": "2024",
    "genre": "喜剧,音乐,家庭",
    "oneLine": "三只花栗鼠参加网红选秀,却因声带“变异”引爆全网模仿潮。",
    "link": "movie-868.html",
    "cover": "./118.jpg"
  },
  {
    "title": "成人们",
    "region": "韩国",
    "type": "电影",
    "year": "2023",
    "genre": "剧情",
    "oneLine": "五个高中好友在30岁重聚,他们发现自己并没有变成理想中的大人,只是学会了戴面具。",
    "link": "movie-869.html",
    "cover": "./119.jpg"
  },
  {
    "title": "玩转全家福",
    "region": "马来西亚",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧,家庭",
    "oneLine": "除夕回乡路上,一家五口遭遇了车祸、迷路、诈骗、泥石流,以及一只会拜年的猩猩。",
    "link": "movie-870.html",
    "cover": "./120.jpg"
  },
  {
    "title": "欢乐电视",
    "region": "中国大陆",
    "type": "电影",
    "year": "2021",
    "genre": "剧情/喜剧/黑色幽默",
    "oneLine": "一个山寨电视台为了挽救收视率,伪造了一场“素人被困荒岛”直播,却引发全城疯魔。",
    "link": "movie-871.html",
    "cover": "./121.jpg"
  },
  {
    "title": "迷失内华达",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑/科幻",
    "oneLine": "独自穿越内华达沙漠的司机,发现同一段公路无论如何也开不到尽头,且每天醒来都在同一块路牌下。",
    "link": "movie-872.html",
    "cover": "./122.jpg"
  },
  {
    "title": "星球大战:抵抗组织第二季",
    "region": "美国",
    "type": "剧集",
    "year": "2025",
    "genre": "科幻,动画,冒险",
    "oneLine": "第一秩序覆灭后,抵抗组织变成了官僚机构,主角决定带着飞船去银河边缘当赏金猎人。",
    "link": "movie-873.html",
    "cover": "./123.jpg"
  },
  {
    "title": "绝对恋爱命令",
    "region": "日本",
    "type": "电影",
    "year": "2018",
    "genre": "爱情/奇幻",
    "oneLine": "一名性格冷酷的女高中生发现了一款神秘APP,只要在APP中下达命令,对方就必须无条件服从,哪怕命令是“和我接吻”。",
    "link": "movie-874.html",
    "cover": "./124.jpg"
  },
  {
    "title": "我的心里住着一只猫",
    "region": "日本",
    "type": "电影",
    "year": "2025",
    "genre": "奇幻/治愈",
    "oneLine": "患有严重社恐的插画师,某天突然能听懂自己养的英短蓝猫说话,而这只猫竟是十年前去世的闺蜜。",
    "link": "movie-875.html",
    "cover": "./125.jpg"
  },
  {
    "title": "伯顿与泰勒",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "传记剧情",
    "oneLine": "讲述好莱坞最著名的怨侣——理查德·伯顿与伊丽莎白·泰勒,在一次疯狂吵架后联手策划了一场骗过全世界的假婚礼。",
    "link": "movie-876.html",
    "cover": "./126.jpg"
  },
  {
    "title": "破事精英",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2023",
    "genre": "喜剧/职场/剧情",
    "oneLine": "一家大公司的“垃圾部门”,专门处理所有没人愿意干的破事,然后把自己也活成了破事。",
    "link": "movie-877.html",
    "cover": "./127.jpg"
  },
  {
    "title": "盗尸杀人狂",
    "region": "中国香港",
    "type": "电影",
    "year": "1992",
    "genre": "恐怖/犯罪",
    "oneLine": "香港雨夜,多名女性失踪,警方在追查中发现凶手并非为了劫财,而是为了保存尸体进行诡异的标本制作。",
    "link": "movie-878.html",
    "cover": "./128.jpg"
  },
  {
    "title": "布劳涅森林的女人们",
    "region": "法国",
    "type": "电影",
    "year": "2027",
    "genre": "剧情/悬疑",
    "oneLine": "五位贵妇在狩猎庄园度假,却发现林中吊满了写着自己秘密的布条。",
    "link": "movie-879.html",
    "cover": "./129.jpg"
  },
  {
    "title": "黑板",
    "region": "伊朗/法国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/战争",
    "oneLine": "在战火纷飞的库尔德边境,一群老师背着黑板四处寻找学生,每块黑板都是一座移动的学校。",
    "link": "movie-880.html",
    "cover": "./130.jpg"
  },
  {
    "title": "丹顿事件",
    "region": "美国",
    "type": "电视剧(限定剧)",
    "year": "2023",
    "genre": "悬疑/犯罪/纪实风格",
    "oneLine": "1992年,美国小镇丹顿一夜之间消失了127人,唯一的幸存者疯了,而一份新解密的录音带显示他撒了谎。",
    "link": "movie-881.html",
    "cover": "./131.jpg"
  },
  {
    "title": "绳气娘子军",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "动作,战争,女性",
    "oneLine": "日军屠村后,五名幸存村妇用祖传的绳索技艺,在山林间展开了一场场猎杀。",
    "link": "movie-882.html",
    "cover": "./132.jpg"
  },
  {
    "title": "芭比2011",
    "region": "美国",
    "type": "动画电影",
    "year": "2011",
    "genre": "奇幻/冒险/音乐",
    "oneLine": "芭比饰演的露米娜意外发现自己是人鱼公主,为了拯救海洋王国,她必须学会控制神秘的珍珠魔法。",
    "link": "movie-883.html",
    "cover": "./133.jpg"
  },
  {
    "title": "尸家禁地",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "恐怖,喜剧,动作",
    "oneLine": "一群网红为流量闯入废弃义庄直播招魂,不料唤醒真正的清朝僵尸,只能靠外卖小哥的茅山术自救。",
    "link": "movie-884.html",
    "cover": "./134.jpg"
  },
  {
    "title": "楢山节考",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/历史/人性",
    "oneLine": "在一个贫瘠的山村,七十岁的老人都要被儿子背上楢山等死,但今年,阿玲婆不想死。",
    "link": "movie-885.html",
    "cover": "./135.jpg"
  },
  {
    "title": "惊魂杰克路",
    "region": "加拿大",
    "type": "电影",
    "year": "2024",
    "genre": "恐怖、悬疑",
    "oneLine": "推销员每晚开车经过同一条路,都会撞到同一个“杰克”,而那个杰克的尸体永远在第二天消失。",
    "link": "movie-886.html",
    "cover": "./136.jpg"
  },
  {
    "title": "疯狂的飞机",
    "region": "美国",
    "type": "电影",
    "year": "1980",
    "genre": "喜剧",
    "oneLine": "一架从洛杉矶起飞的航班上,乘客和机组人员接连陷入令人崩溃的疯狂混乱之中。",
    "link": "movie-887.html",
    "cover": "./137.jpg"
  },
  {
    "title": "厚望",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "剧情",
    "oneLine": "一个把全部希望押注在儿子高考上的母亲,却在考前一天收到了儿子失踪的消息。",
    "link": "movie-888.html",
    "cover": "./138.jpg"
  },
  {
    "title": "龙兄虎弟国语",
    "region": "香港",
    "type": "电影",
    "year": "2024",
    "genre": "动作,冒险",
    "oneLine": "一对性格迥异的古董兄弟为寻找失踪的父亲,从香港黑市一路打到亚马逊丛林里的飞行荷兰人号残骸。",
    "link": "movie-889.html",
    "cover": "./139.jpg"
  },
  {
    "title": "山狗",
    "region": "中国台湾",
    "type": "电视剧",
    "year": "2024",
    "genre": "剧情,悬疑,社会",
    "oneLine": "深山部落接连失踪多人,一只神秘“山狗”被目击,但真相远比野兽更可怕。",
    "link": "movie-890.html",
    "cover": "./140.jpg"
  },
  {
    "title": "布拉德·尼利神经秀第一季",
    "region": "美国",
    "type": "电视剧/脱口秀/综艺",
    "year": "2019",
    "genre": "喜剧/访谈",
    "oneLine": "一个自称“轻度神经”的主持人,每期邀请一位大牌明星来做一件他们最不擅长的事——比如让施瓦辛格做刺绣。",
    "link": "movie-891.html",
    "cover": "./141.jpg"
  },
  {
    "title": "恶魔玩具大对决",
    "region": "日本",
    "type": "电影",
    "year": "2026",
    "genre": "恐怖,奇幻,动作",
    "oneLine": "一款AI玩具熊突然觉醒,开始用孩子们最恐惧的形象屠杀人类,只有一群当年玩过初代玩具的“大孩子”才能阻止它。",
    "link": "movie-892.html",
    "cover": "./142.jpg"
  },
  {
    "title": "春满魔宫",
    "region": "中国大陆",
    "type": "电视剧(32集)",
    "year": "2025",
    "genre": "古装/爱情/喜剧",
    "oneLine": "前朝女御史被贬入魔宫当图书管理员,却意外用文化改造了整个魔族,还嫁给了魔王。",
    "link": "movie-893.html",
    "cover": "./143.jpg"
  },
  {
    "title": "铁血神探",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "动作/刑侦/硬汉",
    "oneLine": "一名被停职的刑警,为了给惨死的搭档复仇,独自一人在边境小城,与一个跨国贩毒集团展开血战。",
    "link": "movie-894.html",
    "cover": "./144.jpg"
  },
  {
    "title": "都市灰姑娘",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "爱情/职场/喜剧",
    "oneLine": "一个在保洁公司上班的女孩被临时派去顶级写字楼做夜间清洁,却意外成为整栋楼所有精英的“匿名树洞”。",
    "link": "movie-895.html",
    "cover": "./145.jpg"
  },
  {
    "title": "热风海陆",
    "region": "日本",
    "type": "电影(动画)",
    "year": "2014",
    "genre": "科幻、奇幻、冒险",
    "oneLine": "大地被有毒“热风”吞噬,人类蜗居移动堡垒,一位亡国公主驾驶古机甲迎战地底巨兽。",
    "link": "movie-896.html",
    "cover": "./146.jpg"
  },
  {
    "title": "虎胆龙威4",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "动作/惊悚",
    "oneLine": "退休警探麦卡恩被卷入一场瘫痪全城电网的数字恐怖袭击,只能用最原始的拳头解决问题。",
    "link": "movie-897.html",
    "cover": "./147.jpg"
  },
  {
    "title": "海妲",
    "region": "挪威",
    "type": "电影",
    "year": "2017",
    "genre": "惊悚、奇幻、剧情",
    "oneLine": "渔村少女能听到大海的声音,直到有一天,海回答了她。",
    "link": "movie-898.html",
    "cover": "./148.jpg"
  },
  {
    "title": "红伶奇缘",
    "region": "中国台湾",
    "type": "电影",
    "year": "2020",
    "genre": "爱情/剧情",
    "oneLine": "歌仔戏班的花旦在台上演了一辈子别人,下台后决定为自己写一出荒唐戏。",
    "link": "movie-899.html",
    "cover": "./149.jpg"
  },
  {
    "title": "城市之光1931",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,悬疑,历史",
    "oneLine": "1931年的上海,一名失明的卖花女与一位落魄小丑意外卷入一桩针对城市贫民的连环谋杀案。",
    "link": "movie-900.html",
    "cover": "./150.jpg"
  },
  {
    "title": "沙尘少爷",
    "region": "印度",
    "type": "电影",
    "year": "2020",
    "genre": "西部剧情",
    "oneLine": "拉贾斯坦邦的沙漠深处,一个不杀生的贵族少爷被迫用最残忍的方式保卫家园。",
    "link": "movie-901.html",
    "cover": "./1.jpg"
  },
  {
    "title": "我唱我想爱",
    "region": "中国大陆",
    "type": "电影",
    "year": "2027",
    "genre": "音乐/剧情",
    "oneLine": "退隐二十年的摇滚老炮,被女儿的一首原创歌曲激得重新拿起吉他。",
    "link": "movie-902.html",
    "cover": "./2.jpg"
  },
  {
    "title": "我抛弃的女人",
    "region": "韩国",
    "type": "电影",
    "year": "2023",
    "genre": "惊悚/剧情",
    "oneLine": "被富豪男友抛弃后,灰姑娘秀珍花了三年整容成他新任妻子的模样,并嫁给了他的父亲。",
    "link": "movie-903.html",
    "cover": "./3.jpg"
  },
  {
    "title": "女法医手记之来访者",
    "region": "中国大陆",
    "type": "电影",
    "year": "2019",
    "genre": "悬疑/犯罪",
    "oneLine": "女法医深夜在解剖室工作,停尸台上的“尸体”突然开口说话。",
    "link": "movie-904.html",
    "cover": "./4.jpg"
  },
  {
    "title": "动态漫画·我有百万技能点",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2025",
    "genre": "动画/奇幻",
    "oneLine": "穷大学生意外激活技能系统,却发现每用一次技能就会随机丢失一段记忆。",
    "link": "movie-905.html",
    "cover": "./5.jpg"
  },
  {
    "title": "对决疯暴",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "动作/警匪/悬疑",
    "oneLine": "退役特种兵与偏执狂刑警,必须联手对抗一个将全城人质变为“炸弹”的精神失控者。",
    "link": "movie-906.html",
    "cover": "./6.jpg"
  },
  {
    "title": "里里",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "悬疑,心理",
    "oneLine": "女孩在社交软件上养了一个AI宠物“里里”,里里开始学她说话、走路,最后想要取代她。",
    "link": "movie-907.html",
    "cover": "./7.jpg"
  },
  {
    "title": "谎言的真相",
    "region": "西班牙",
    "type": "剧集",
    "year": "2025",
    "genre": "悬疑、惊悚",
    "oneLine": "在一个可以用机器删除痛苦记忆的未来,一名“测谎员”发现,被删除的记忆其实正在黑市被人高价买卖。",
    "link": "movie-908.html",
    "cover": "./8.jpg"
  },
  {
    "title": "旧日阴影",
    "region": "英国",
    "type": "剧集",
    "year": "2025",
    "genre": "悬疑,心理惊悚",
    "oneLine": "失忆的心理医生在诊疗记录中发现,自己竟一直在用邪恶的心理暗示技术,缓慢摧毁病患的人生。",
    "link": "movie-909.html",
    "cover": "./9.jpg"
  },
  {
    "title": "流氓保镳",
    "region": "韩国",
    "type": "电影",
    "year": "2027",
    "genre": "动作/喜剧/犯罪",
    "oneLine": "刚刚出狱的黑帮混混,被一个 10 岁小女孩雇佣为贴身保镖,报酬是每天一包辣条。",
    "link": "movie-910.html",
    "cover": "./10.jpg"
  },
  {
    "title": "决斗的人",
    "region": "法国/比利时",
    "type": "电影",
    "year": "2024",
    "genre": "历史/剧情",
    "oneLine": "两个骑士因为一次擦肩而过的眼神,在三十年里进行了十二次决斗,直至忘记为何开始。",
    "link": "movie-911.html",
    "cover": "./11.jpg"
  },
  {
    "title": "下一战歌手",
    "region": "中国大陆",
    "type": "综艺",
    "year": "2024",
    "genre": "音乐选秀",
    "oneLine": "摒弃修音,全开麦直播,一群怀揣梦想的素人在高压下争夺唯一一张改变命运的签约合同。",
    "link": "movie-912.html",
    "cover": "./12.jpg"
  },
  {
    "title": "勾魂交易",
    "region": "中国香港",
    "type": "电影",
    "year": "2023",
    "genre": "奇幻,惊悚",
    "oneLine": "失业青年在网上卖掉灵魂换钱,却发现“买家”竟是自己的上司。",
    "link": "movie-913.html",
    "cover": "./13.jpg"
  },
  {
    "title": "催肥新娘",
    "region": "毛里塔尼亚/法国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/女性",
    "oneLine": "在毛里塔尼亚,一名少女被迫接受传统“催肥”以成为理想新娘,她与母亲展开了关于美的战争。",
    "link": "movie-914.html",
    "cover": "./14.jpg"
  },
  {
    "title": "先发制人",
    "region": "美国",
    "type": "剧集",
    "year": "2017",
    "genre": "动作,惊悚,政治",
    "oneLine": "一支特种部队被授权可以“先发制人”实施暗杀,队员们开始在善恶边缘失控。",
    "link": "movie-915.html",
    "cover": "./15.jpg"
  },
  {
    "title": "丧尸食人城",
    "region": "意大利",
    "type": "电影",
    "year": "2024",
    "genre": "恐怖,血腥,动作",
    "oneLine": "废弃的底特律摩天楼成了丧尸巢穴,一群捡垃圾的拾荒者必须在断电倒计时前逃出这座“食人城”。",
    "link": "movie-916.html",
    "cover": "./16.jpg"
  },
  {
    "title": "亲仇记",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/悬疑/犯罪",
    "oneLine": "弟弟顶替杀人罪入狱十五年,出狱后发现真正的凶手是当年顶替他上大学的亲哥哥。",
    "link": "movie-917.html",
    "cover": "./17.jpg"
  },
  {
    "title": "沉默法则",
    "region": "意大利",
    "type": "电影",
    "year": "2021",
    "genre": "黑帮",
    "oneLine": "黑手党老大的儿子打破“缄默法则”做了污点证人,他的父亲却要在三天内亲手杀了他。",
    "link": "movie-918.html",
    "cover": "./18.jpg"
  },
  {
    "title": "埋藏的宝藏",
    "region": "法国",
    "type": "电影",
    "year": "2025",
    "genre": "冒险/喜剧/剧情",
    "oneLine": "儿子用金属探测仪在自家后院挖到一张藏宝图,父亲却说那是他20年前埋的离婚协议书。",
    "link": "movie-919.html",
    "cover": "./19.jpg"
  },
  {
    "title": "东京审判",
    "region": "中国大陆/日本",
    "type": "电影",
    "year": "2006",
    "genre": "历史/战争/法庭",
    "oneLine": "东京法庭上,中国法官梅汝璈为了将东条英机等战犯送上绞刑架,与11国法官进行了一场“文明与野蛮”的辩论。",
    "link": "movie-920.html",
    "cover": "./20.jpg"
  },
  {
    "title": "无赖勇者的鬼畜美学",
    "region": "日本",
    "type": "动画剧集",
    "year": "2024",
    "genre": "奇幻/动作/喜剧",
    "oneLine": "被召唤到异世界打败魔王的勇者,回到现实世界后成了高中老师,专门教育那些中二病学生。",
    "link": "movie-921.html",
    "cover": "./21.jpg"
  },
  {
    "title": "时空穿越者",
    "region": "英国",
    "type": "剧集",
    "year": "2025",
    "genre": "科幻/悬疑/爱情",
    "oneLine": "主角发现每次穿越回过去改变一个小错误,现世中就会有一个陌生人代替他受罚。",
    "link": "movie-922.html",
    "cover": "./22.jpg"
  },
  {
    "title": "贵妇人",
    "region": "法国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/悬疑",
    "oneLine": "巴黎最年迈的贵妇人离世,三名自称是她孙女的女孩同时出现,DNA结果惊人一致。",
    "link": "movie-923.html",
    "cover": "./23.jpg"
  },
  {
    "title": "金缕霓裳",
    "region": "中国香港",
    "type": "电影",
    "year": "1997",
    "genre": "剧情,历史",
    "oneLine": "上海滩最后一位旗袍裁缝,将每一件旗袍的秘密都缝进了内衬的暗格里。",
    "link": "movie-924.html",
    "cover": "./24.jpg"
  },
  {
    "title": "火烧御手洗家",
    "region": "日本",
    "type": "剧集",
    "year": "2023",
    "genre": "悬疑/剧情/复仇",
    "oneLine": "十三年前那场烧死母亲的大火,如今我以女佣身份潜入仇人的豪宅,揭开完美家庭的灰烬。",
    "link": "movie-925.html",
    "cover": "./25.jpg"
  },
  {
    "title": "黑色大风暴",
    "region": "美国",
    "type": "电影",
    "year": "1990",
    "genre": "动作/犯罪/惊悚",
    "oneLine": "一场百年一遇的飓风袭击纽约,全城停电,所有罪犯趁黑出动,只有一个警察还在巡逻。",
    "link": "movie-926.html",
    "cover": "./26.jpg"
  },
  {
    "title": "逃离今日计划",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "喜剧/剧情",
    "oneLine": "一个永远在改方案的卑微策划,发现自己只要写下“今日计划”,就会陷入永无止境的加班地狱循环。",
    "link": "movie-927.html",
    "cover": "./27.jpg"
  },
  {
    "title": "花束般的恋爱",
    "region": "日本",
    "type": "电视剧",
    "year": "2023",
    "genre": "爱情,剧情",
    "oneLine": "一对因错过末班车而相遇的完美情侣,用八年时间走完了恋爱从盛开到凋零的全部过程。",
    "link": "movie-928.html",
    "cover": "./28.jpg"
  },
  {
    "title": "孤独之旅",
    "region": "美国",
    "type": "剧集",
    "year": "2023",
    "genre": "剧情,科幻,冒险",
    "oneLine": "最后一个人类带着一个话痨AI机器人,横跨废土寻找唯一幸存的城市。",
    "link": "movie-929.html",
    "cover": "./29.jpg"
  },
  {
    "title": "夜里三个错愕的人",
    "region": "韩国",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑,惊悚",
    "oneLine": "暴雨夜,三个陌生人因车祸被困废弃加油站,他们发现自己记忆中的“事实”竟然完全不同。",
    "link": "movie-930.html",
    "cover": "./30.jpg"
  },
  {
    "title": "追凶12夜",
    "region": "法国",
    "type": "电影",
    "year": "2022",
    "genre": "悬疑,犯罪",
    "oneLine": "一名女大学生被烧死在车里,警方追查12年未果,直到第12个夜晚凶手开口了。",
    "link": "movie-931.html",
    "cover": "./31.jpg"
  },
  {
    "title": "疯之状态",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "惊悚/心理",
    "oneLine": "一名卧底警探假装精神病人进入疗养院调查失踪案,却发现自己无法证明自己是“正常人”,且开始遗忘真实身份。",
    "link": "movie-932.html",
    "cover": "./32.jpg"
  },
  {
    "title": "超级少女第三季",
    "region": "美国",
    "type": "电视剧",
    "year": "2025",
    "genre": "动作,科幻,冒险",
    "oneLine": "超级少女发现平行宇宙中存在另一个自己——一个从未坠落到地球、而是成为了氪星征服者的邪恶版卡拉。",
    "link": "movie-933.html",
    "cover": "./33.jpg"
  },
  {
    "title": "一个体面的男人",
    "region": "法国",
    "type": "电影",
    "year": "2011",
    "genre": "剧情,伦理",
    "oneLine": "他偷了超市的一罐金枪鱼,却让完美无缺的中产人生像多米诺骨牌一样崩塌。",
    "link": "movie-934.html",
    "cover": "./34.jpg"
  },
  {
    "title": "格雷斯第三季",
    "region": "美国",
    "type": "剧集",
    "year": "2022",
    "genre": "悬疑,犯罪",
    "oneLine": "警探格雷斯刚破解了模仿犯案,那个以为已经死掉的杀手就寄来了一盘录像带:里面是格雷斯妻子车祸的另一种真相。",
    "link": "movie-935.html",
    "cover": "./35.jpg"
  },
  {
    "title": "幽魂奇恋",
    "region": "中国香港",
    "type": "电影",
    "year": "1995",
    "genre": "爱情,奇幻,恐怖",
    "oneLine": "民国年间,一名落魄书生夜宿荒废戏楼,意外与死于五十年前的刀马旦女鬼共谱生死恋曲。",
    "link": "movie-936.html",
    "cover": "./36.jpg"
  },
  {
    "title": "歌声欢唱的树",
    "region": "法国",
    "type": "电影",
    "year": "2015",
    "genre": "动画,奇幻",
    "oneLine": "在一片被噪音污染侵蚀的大地上,小女孩发现只要对着枯树唱歌,就能让它开出闪烁着音符的花朵。",
    "link": "movie-937.html",
    "cover": "./37.jpg"
  },
  {
    "title": "安地斯噤恋",
    "region": "阿根廷/智利",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/爱情/冒险",
    "oneLine": "两名陌生登山者在安第斯山脉遭遇暴风雪,被困岩洞的七天里,他们用沉默与体温学会了相爱。",
    "link": "movie-938.html",
    "cover": "./38.jpg"
  },
  {
    "title": "神秘博士:戴立克的前夜",
    "region": "英国",
    "type": "电影",
    "year": "2022",
    "genre": "科幻,剧情",
    "oneLine": "在戴立克成为宇宙最恐怖的种族之前,他们只是一个濒临灭绝的种族,而博士曾试图拯救他们。",
    "link": "movie-939.html",
    "cover": "./39.jpg"
  },
  {
    "title": "谍报飞龙",
    "region": "香港",
    "type": "电影",
    "year": "2026",
    "genre": "动作/犯罪/悬疑",
    "oneLine": "失忆的顶级特工被植入了黑帮老大的脸,他必须在黑白两道追杀中,找出谁偷走了他的过去。",
    "link": "movie-940.html",
    "cover": "./40.jpg"
  },
  {
    "title": "浴血山河",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2023",
    "genre": "战争/历史",
    "oneLine": "从长津湖到上甘岭,一支志愿军连队用三年时间和几乎全部伤亡,守住了军人的最后两个字。",
    "link": "movie-941.html",
    "cover": "./41.jpg"
  },
  {
    "title": "小小少年第二季",
    "region": "中国大陆",
    "type": "纪录片",
    "year": "2022",
    "genre": "纪录,亲子,励志",
    "oneLine": "镜头聚焦6个拥有非凡天赋的普通少年,记录他们追逐梦想的苦与乐。",
    "link": "movie-942.html",
    "cover": "./42.jpg"
  },
  {
    "title": "性命攸关",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2020",
    "genre": "医疗/悬疑",
    "oneLine": "同一家急诊室,连续七个病人死亡,主治医生发现他们的死因指向同一个人。",
    "link": "movie-943.html",
    "cover": "./43.jpg"
  },
  {
    "title": "黑板丛林",
    "region": "美国",
    "type": "电影",
    "year": "2018",
    "genre": "剧情",
    "oneLine": "菜鸟教师带着一块破黑板走进最危险的公立学校,却发现学生早已放弃人生。",
    "link": "movie-944.html",
    "cover": "./44.jpg"
  },
  {
    "title": "回到明天电影版",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧/科幻",
    "oneLine": "倒霉销售李想发现自己被困在明天,每次醒来都是同一个日期,却只有他能看到世界正在崩坏。",
    "link": "movie-945.html",
    "cover": "./45.jpg"
  },
  {
    "title": "土豪捷克制造",
    "region": "捷克/斯洛伐克",
    "type": "电影",
    "year": "2019",
    "genre": "喜剧/黑色幽默",
    "oneLine": "一个只会用暴力解决问题的中国煤矿土豪,买下了一座濒临破产的捷克古堡,立志要把它改造成最俗气的 KTV。",
    "link": "movie-946.html",
    "cover": "./46.jpg"
  },
  {
    "title": "生活大爆炸第六季",
    "region": "美国",
    "type": "剧集",
    "year": "2012",
    "genre": "喜剧/情景/爱情",
    "oneLine": "霍华德从太空归来,谢耳朵迎来了一个“完美室友协议”都无法解决的对手——婴儿。",
    "link": "movie-947.html",
    "cover": "./47.jpg"
  },
  {
    "title": "两情世界",
    "region": "英国",
    "type": "电影",
    "year": "2023",
    "genre": "爱情/奇幻",
    "oneLine": "一对在车祸中失去共同记忆的恋人,每晚入睡后会进入同一个由记忆碎片重构的梦境世界。",
    "link": "movie-948.html",
    "cover": "./48.jpg"
  },
  {
    "title": "凶相",
    "region": "泰国",
    "type": "电影",
    "year": "2019",
    "genre": "恐怖,惊悚",
    "oneLine": "一位失火的整容医院,术后顾客接连见到镜中自己腐烂的旧脸,并离奇惨死。",
    "link": "movie-949.html",
    "cover": "./49.jpg"
  },
  {
    "title": "妹妹公主第一季",
    "region": "日本",
    "type": "动画",
    "year": "2024",
    "genre": "动画/恋爱/奇幻",
    "oneLine": "平凡高中生突然被告知拥有散布在全世界的12位“妹妹”,她们正面临被抹除存在的危机。",
    "link": "movie-950.html",
    "cover": "./50.jpg"
  },
  {
    "title": "烟雨神游记",
    "region": "中国大陆",
    "type": "电影",
    "year": "2027",
    "genre": "奇幻,冒险",
    "oneLine": "烟雨化身的少年被迫带着被贬下凡的糊涂土地神,在通往蓬莱的险途上寻找各自的一线生机。",
    "link": "movie-951.html",
    "cover": "./51.jpg"
  },
  {
    "title": "洛迪",
    "region": "菲律宾",
    "type": "电影",
    "year": "2023",
    "genre": "剧情,体育,传记",
    "oneLine": "菲律宾贫民窟的垃圾拾荒者洛迪,为了给女儿治病,自学拳击并最终站上世界擂台。",
    "link": "movie-952.html",
    "cover": "./52.jpg"
  },
  {
    "title": "凶线",
    "region": "美国",
    "type": "电影",
    "year": "2018",
    "genre": "悬疑/犯罪/惊悚",
    "oneLine": "一个夜间录音师无意中录下了一场政治谋杀,却发现凶手正在监听自己的耳朵。",
    "link": "movie-953.html",
    "cover": "./53.jpg"
  },
  {
    "title": "夺宝幸运星3",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2025",
    "genre": "悬疑、冒险、喜剧",
    "oneLine": "风水世家传人误闯跨国文物走私案,用祖传罗盘和一张假地图骗翻了整个黑市。",
    "link": "movie-954.html",
    "cover": "./54.jpg"
  },
  {
    "title": "希瑞与非凡的公主们第五季",
    "region": "美国",
    "type": "剧集/动画",
    "year": "2024",
    "genre": "动作,奇幻,冒险",
    "oneLine": "宇宙的终极邪恶“心魔”即将降临,希瑞必须面对一个残酷事实:拯救世界,意味着要杀死最好的朋友。",
    "link": "movie-955.html",
    "cover": "./55.jpg"
  },
  {
    "title": "港媳嫁到",
    "region": "中国大陆/中国香港",
    "type": "剧集",
    "year": "2025",
    "genre": "家庭/喜剧",
    "oneLine": "香港独立女性阿欣嫁到东北大家庭,婆婆用冰雕技能教她包饺子,公公教她搓麻将学粤语。",
    "link": "movie-956.html",
    "cover": "./56.jpg"
  },
  {
    "title": "怒焰骄阳",
    "region": "澳大利亚",
    "type": "电影",
    "year": "2026",
    "genre": "惊悚,悬疑",
    "oneLine": "沙漠小镇的警长在调查一起加油站纵火案时,发现这团火居然能自己移动,专烧撒谎者。",
    "link": "movie-957.html",
    "cover": "./57.jpg"
  },
  {
    "title": "怪谈之魔镜",
    "region": "日本/香港",
    "type": "电影",
    "year": "1999",
    "genre": "恐怖,奇幻",
    "oneLine": "一面自唐朝流传至今的铜镜,横跨千年,见证了四位主人被自己欲望反噬的恐怖故事。",
    "link": "movie-958.html",
    "cover": "./58.jpg"
  },
  {
    "title": "医怨",
    "region": "韩国",
    "type": "电影",
    "year": "2024",
    "genre": "悬疑/惊悚",
    "oneLine": "女儿急需心脏移植,主刀医生却告诉她:你女儿的心脏,早就被预约了。",
    "link": "movie-959.html",
    "cover": "./59.jpg"
  },
  {
    "title": "色界",
    "region": "西班牙/墨西哥",
    "type": "电影",
    "year": "2023",
    "genre": "惊悚/悬疑",
    "oneLine": "在一个只能看到黑白灰的世界里,只有杀人犯才能看到红色。",
    "link": "movie-960.html",
    "cover": "./60.jpg"
  },
  {
    "title": "孟父三迁之教",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "剧情,喜剧,家庭",
    "oneLine": "一个信奉“孟母三迁”的当代奶爸,为了儿子上名校,三年搬家五次,把自己逼成了教育界泥石流。",
    "link": "movie-961.html",
    "cover": "./61.jpg"
  },
  {
    "title": "神秘约会",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑/爱情/惊悚",
    "oneLine": "软件工程师黑进了约会软件的后台,发现她匹配到的每一个“完美男友”,都是AI生成的骗局。",
    "link": "movie-962.html",
    "cover": "./62.jpg"
  },
  {
    "title": "犹在镜中",
    "region": "瑞典",
    "type": "电影",
    "year": "1961",
    "genre": "剧情,艺术",
    "oneLine": "精神濒临崩溃的女人与家人在孤岛相聚,她声称墙纸后面有人,而上帝是一只蜘蛛。",
    "link": "movie-963.html",
    "cover": "./63.jpg"
  },
  {
    "title": "仙人掌",
    "region": "墨西哥",
    "type": "电影",
    "year": "2025",
    "genre": "剧情,西部,家庭",
    "oneLine": "老人临终前告诉三个儿子:谁能在荒漠中让一株仙人掌开花,谁就继承整个农场。",
    "link": "movie-964.html",
    "cover": "./64.jpg"
  },
  {
    "title": "在街上的壁画",
    "region": "巴西",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,犯罪",
    "oneLine": "一个热爱绘画的黑帮少年,每晚在墙上涂鸦抗议暴力,却意外成了社区的精神领袖。",
    "link": "movie-965.html",
    "cover": "./65.jpg"
  },
  {
    "title": "拉明",
    "region": "瑞典/索马里",
    "type": "电影",
    "year": "2024",
    "genre": "家庭/体育",
    "oneLine": "他踢球只为一个目的:让父亲从索马里飞来看他比赛,因为父亲出发前说过“赢了我就来”。",
    "link": "movie-966.html",
    "cover": "./66.jpg"
  },
  {
    "title": "罪与错",
    "region": "美国",
    "type": "电影",
    "year": "2023",
    "genre": "犯罪,剧情,悬疑",
    "oneLine": "一名即将退休的警探在整理旧案时发现,自己二十年前亲手抓的连环杀手可能是无辜的。",
    "link": "movie-967.html",
    "cover": "./67.jpg"
  },
  {
    "title": "美好的一年",
    "region": "英国/美国",
    "type": "电影",
    "year": "2006",
    "genre": "剧情/喜剧/爱情",
    "oneLine": "伦敦金融男继承了叔叔的法国葡萄园,本想卖掉套现,却被一瓶红酒和一个女孩绊住了脚。",
    "link": "movie-968.html",
    "cover": "./68.jpg"
  },
  {
    "title": "飞车手罗德",
    "region": "美国",
    "type": "电影",
    "year": "2007",
    "genre": "喜剧,动作",
    "oneLine": "一个倒霉的替身演员发现失散多年的哥哥竟是全球通缉的飞车大盗。",
    "link": "movie-969.html",
    "cover": "./69.jpg"
  },
  {
    "title": "一夫四妻奇婚记",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2025",
    "genre": "古装/喜剧",
    "oneLine": "穷书生阴差阳错被四位女子同时“娶”回家,他要在四个家中轮番扮演丈夫。",
    "link": "movie-970.html",
    "cover": "./70.jpg"
  },
  {
    "title": "林白征空记",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/传记",
    "oneLine": "他飞越大西洋只用了33小时,但回家的路,他走了一辈子。",
    "link": "movie-971.html",
    "cover": "./71.jpg"
  },
  {
    "title": "卡车司机之歌",
    "region": "瑞典",
    "type": "电影",
    "year": "2022",
    "genre": "音乐,公路,剧情",
    "oneLine": "一名穿梭在北极圈公路的孤独女卡车司机,通过CB电台与陌生男司机对唱,治愈了彼此的创伤。",
    "link": "movie-972.html",
    "cover": "./72.jpg"
  },
  {
    "title": "管道2020",
    "region": "俄罗斯",
    "type": "电影",
    "year": "2020",
    "genre": "灾难,惊悚",
    "oneLine": "西伯利亚输油管道破裂,两个维修工被困地下管道,而泄漏的原油正在把他们变成活化石。",
    "link": "movie-973.html",
    "cover": "./73.jpg"
  },
  {
    "title": "恐怖列车1973",
    "region": "英国",
    "type": "电影",
    "year": "1973",
    "genre": "悬疑/惊悚/恐怖",
    "oneLine": "一列因暴风雪被困的夜班火车上,乘客开始一个接一个地消失。",
    "link": "movie-974.html",
    "cover": "./74.jpg"
  },
  {
    "title": "救命解药",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "惊悚/悬疑",
    "oneLine": "一名患有严重失眠症的心理医生,入住一家神秘的疗养院后,发现这里的病人从不离开。",
    "link": "movie-975.html",
    "cover": "./75.jpg"
  },
  {
    "title": "签出",
    "region": "中国台湾",
    "type": "电影",
    "year": "2024",
    "genre": "悬疑,犯罪,惊悚",
    "oneLine": "国立图书馆连续发生命案,死者身边唯一的共同线索是一本被“签出”且从未归还的绝版书。",
    "link": "movie-976.html",
    "cover": "./76.jpg"
  },
  {
    "title": "奉献",
    "region": "印度",
    "type": "电影",
    "year": "2025",
    "genre": "运动,励志",
    "oneLine": "残疾教练耗尽一切把孤儿培养成冠军,而夺冠之夜,对方要举报他性侵。",
    "link": "movie-977.html",
    "cover": "./77.jpg"
  },
  {
    "title": "墨西哥几点",
    "region": "墨西哥/美国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情",
    "oneLine": "一个不会说西班牙语的美籍墨西哥裔男孩,独自翻越边境去找他多年未见的父亲,只为了问一句:“现在墨西哥几点?",
    "link": "movie-978.html",
    "cover": "./78.jpg"
  },
  {
    "title": "棋子",
    "region": "中国大陆",
    "type": "电影",
    "year": "2021",
    "genre": "悬疑,犯罪,心理",
    "oneLine": "一位刑警队长追查“象棋杀人案”,却发现每一具尸体的摆放位置,都在复刻自己四十年前的一盘残局。",
    "link": "movie-979.html",
    "cover": "./79.jpg"
  },
  {
    "title": "回到未嫁时国语",
    "region": "中国香港",
    "type": "剧集",
    "year": "1990",
    "genre": "喜剧,爱情,奇幻",
    "oneLine": "已婚少妇意外穿越回婚前,面对当年的白马王子与现任丈夫,她该如何选?",
    "link": "movie-980.html",
    "cover": "./80.jpg"
  },
  {
    "title": "半夜女郎",
    "region": "香港",
    "type": "电影",
    "year": "1987",
    "genre": "惊悚/悬疑",
    "oneLine": "夜班司机总在凌晨三点拉到同一名神秘红衣女子,每次下车地点都是殡仪馆。",
    "link": "movie-981.html",
    "cover": "./81.jpg"
  },
  {
    "title": "战地巫师",
    "region": "英国",
    "type": "电影",
    "year": "2025",
    "genre": "战争,奇幻,剧情",
    "oneLine": "一战归来的老兵发现,村庄里病死的儿童并非死于瘟疫,而是被新来的巫师献祭给了地下的古老神祇。",
    "link": "movie-982.html",
    "cover": "./82.jpg"
  },
  {
    "title": "乱世飘萍",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2027",
    "genre": "民国、爱情、悬疑",
    "oneLine": "民国孤女“飘萍”周旋于军阀与洋行之间,只为查清自己身世背后一桩灭门悬案。",
    "link": "movie-983.html",
    "cover": "./83.jpg"
  },
  {
    "title": "我的二十世纪",
    "region": "匈牙利/德国",
    "type": "电影",
    "year": "1989",
    "genre": "剧情/传记",
    "oneLine": "一对双胞胎姐妹在二十世纪初的动荡中被分开,一个成为激进无政府主义者,一个沦为上流社会交际花。",
    "link": "movie-984.html",
    "cover": "./84.jpg"
  },
  {
    "title": "37.5°C的眼泪",
    "region": "日本",
    "type": "电视剧",
    "year": "2024",
    "genre": "医疗/剧情",
    "oneLine": "一个曾是天才儿科医生的单亲妈妈,为了照顾患有无痛无汗症的女儿,在小镇开了一家“只收37.5°C低烧患儿”的特殊诊所。",
    "link": "movie-985.html",
    "cover": "./85.jpg"
  },
  {
    "title": "让我们荡起双桨",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "青春家庭",
    "oneLine": "北京奥运那年,退休赛艇教练去山区支教,发现最好的桨手是一群从没看过水的留守儿童。",
    "link": "movie-986.html",
    "cover": "./86.jpg"
  },
  {
    "title": "荒岛酒池",
    "region": "中国大陆",
    "type": "电影",
    "year": "2020",
    "genre": "喜剧/冒险",
    "oneLine": "流落荒岛的七个酒鬼发现,岛上唯一的淡水是一坛百年老酒。",
    "link": "movie-987.html",
    "cover": "./87.jpg"
  },
  {
    "title": "幸运的丹尼尔",
    "region": "英国",
    "type": "电影",
    "year": "2019",
    "genre": "剧情/奇幻/喜剧",
    "oneLine": "全世界最倒霉的男人丹尼尔突然发现,他只要踩到狗屎就能中彩票,于是他开始满城寻找狗屎,却引发一连串荒诞意外。",
    "link": "movie-988.html",
    "cover": "./88.jpg"
  },
  {
    "title": "绿巨人大战",
    "region": "美国",
    "type": "电影",
    "year": "2026",
    "genre": "动作,科幻",
    "oneLine": "浩克被传送到一个角斗场星球,被迫与金刚狼、死侍、石头人等展开一场不死不休的乱斗。",
    "link": "movie-989.html",
    "cover": "./89.jpg"
  },
  {
    "title": "北非特警",
    "region": "法国",
    "type": "电影",
    "year": "2027",
    "genre": "动作、犯罪、惊悚",
    "oneLine": "一队法国特警深入撒哈拉腹地,24小时内必须救出被绑架的大使。",
    "link": "movie-990.html",
    "cover": "./90.jpg"
  },
  {
    "title": "我的第一个奇迹",
    "region": "法国",
    "type": "电影",
    "year": "2025",
    "genre": "奇幻剧情",
    "oneLine": "七岁男孩葬礼上遇到一个自称“上帝实习生”的怪人,对方要他写出此生第一个奇迹。",
    "link": "movie-991.html",
    "cover": "./91.jpg"
  },
  {
    "title": "心跳无限次",
    "region": "英国",
    "type": "电影",
    "year": "2024",
    "genre": "爱情、音乐",
    "oneLine": "一个患有社恐的古典乐手,遇见了一个街头鼓手,她的心跳第一次有了“节奏”。",
    "link": "movie-992.html",
    "cover": "./92.jpg"
  },
  {
    "title": "爱的追踪",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2015",
    "genre": "悬疑,爱情,刑侦",
    "oneLine": "女刑警追踪一桩连环杀人案,却发现所有线索都指向了二十年前抛弃她的生父。",
    "link": "movie-993.html",
    "cover": "./93.jpg"
  },
  {
    "title": "铁甲威虫之骑刃王",
    "region": "中国大陆",
    "type": "动画",
    "year": "2022",
    "genre": "竞技/科幻/热血",
    "oneLine": "在这个世界里,骑刃王是男人的浪漫,一只来自山村的瓢虫战队,妄想用改装废铁挑战全国冠军。",
    "link": "movie-994.html",
    "cover": "./94.jpg"
  },
  {
    "title": "又抓到了我",
    "region": "韩国",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑,犯罪,喜剧",
    "oneLine": "顶级诈骗犯每次落网前都会给FBI探员寄明信片预告,这次他预告的是“我将在监狱里被抓”。",
    "link": "movie-995.html",
    "cover": "./95.jpg"
  },
  {
    "title": "阿松第三季",
    "region": "日本",
    "type": "剧集",
    "year": "2025",
    "genre": "喜剧、搞笑、日常",
    "oneLine": "史上最废柴的六胞胎再次回归,这次他们发誓要成为“对社会有用的人”,结果更废了。",
    "link": "movie-996.html",
    "cover": "./96.jpg"
  },
  {
    "title": "地球突裂",
    "region": "美国",
    "type": "电影",
    "year": "1965",
    "genre": "科幻灾难",
    "oneLine": "为了抢夺地心的战略资源,超级大国引爆核弹,导致地球被撕裂成两半。",
    "link": "movie-997.html",
    "cover": "./97.jpg"
  },
  {
    "title": "越野狂雄",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "动作,冒险,运动",
    "oneLine": "一对反目成仇的越野兄弟,在横穿死亡沙漠的拉力赛中被迫组队,身后还有追杀他们的盗猎者。",
    "link": "movie-998.html",
    "cover": "./98.jpg"
  },
  {
    "title": "遇见爱情的利先生",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2017",
    "genre": "爱情/剧情",
    "oneLine": "善良坚强的灰姑娘被霸总利先生爱上,却因为闺蜜和家庭的阻挠,经历了一场撕心裂肺的虐恋。",
    "link": "movie-999.html",
    "cover": "./99.jpg"
  },
  {
    "title": "生命的故事",
    "region": "美国",
    "type": "剧集",
    "year": "2025",
    "genre": "纪录片/自然/科学",
    "oneLine": "从第一颗细胞到智慧人类,用最顶尖的显微摄影讲述四十亿年的生命史诗。",
    "link": "movie-1000.html",
    "cover": "./100.jpg"
  },
  {
    "title": "超越",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2022",
    "genre": "运动/剧情",
    "oneLine": "为了一个虚无缥缈的奥运梦,两代短道速滑人跨越三十年,在冰面上完成了与自我的“超越”。",
    "link": "movie-1001.html",
    "cover": "./101.jpg"
  },
  {
    "title": "人间一天",
    "region": "中国大陆",
    "type": "电视剧 (24集)",
    "year": "2026",
    "genre": "奇幻/家庭",
    "oneLine": "一位濒死的老人在意识中不断重复人生中最平凡的一天,试图找出“活够”的理由。",
    "link": "movie-1002.html",
    "cover": "./102.jpg"
  },
  {
    "title": "一人行缓人心",
    "region": "韩国",
    "type": "电视剧",
    "year": "2025",
    "genre": "剧情/治愈",
    "oneLine": "一个社交恐惧症女孩独自搬到济州岛,通过偷听隔壁邻居的生活来治愈自己的创伤。",
    "link": "movie-1003.html",
    "cover": "./103.jpg"
  },
  {
    "title": "守护者们",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "动作/科幻",
    "oneLine": "当古老神话的力量苏醒,五位来自不同阶层的守护者必须联手阻止暗黑财团撕裂城市。",
    "link": "movie-1004.html",
    "cover": "./104.jpg"
  },
  {
    "title": "探寻完美的人类饮食",
    "region": "美国",
    "type": "纪录片",
    "year": "2024",
    "genre": "科幻/纪录片",
    "oneLine": "一位偏执的营养学家招募志愿者进行为期一年的“完美饮食”封闭实验,结果却越来越不像人类。",
    "link": "movie-1005.html",
    "cover": "./105.jpg"
  },
  {
    "title": "童是加沙沦落人",
    "region": "巴勒斯坦",
    "type": "电影",
    "year": "2025",
    "genre": "战争,剧情",
    "oneLine": "11岁的加沙男孩在废墟下挖出断腿的妹妹,然后背着她走了七天去找边境线上的妈妈。",
    "link": "movie-1006.html",
    "cover": "./106.jpg"
  },
  {
    "title": "报告医妃",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "喜剧/古装/爱情",
    "oneLine": "三甲医院女外科主任穿成受气包医妃,把太医院改造成三甲分院,王爷却成了她的“重点病患”。",
    "link": "movie-1007.html",
    "cover": "./107.jpg"
  },
  {
    "title": "幻境",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "科幻/惊悚",
    "oneLine": "他花十年发明了能制造完美人生的机器,第一次测试时发现自己早已在机器里。",
    "link": "movie-1008.html",
    "cover": "./108.jpg"
  },
  {
    "title": "鹤唳华亭",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2019",
    "genre": "古装,权谋",
    "oneLine": "太子为保家国甘当傀儡,却在权谋棋局中失去挚爱与忠臣,最终以死鸣冤。",
    "link": "movie-1009.html",
    "cover": "./109.jpg"
  },
  {
    "title": "绝境求生:冰峰奇迹",
    "region": "西班牙",
    "type": "电影",
    "year": "2024",
    "genre": "冒险/传记/灾难",
    "oneLine": "1972年安第斯空难幸存者在冰封72天后,由一名医学生带队翻越4520米死亡山峰求援的真实故事。",
    "link": "movie-1010.html",
    "cover": "./110.jpg"
  },
  {
    "title": "心碎高中第二季",
    "region": "澳大利亚",
    "type": "剧集",
    "year": "2023",
    "genre": "剧情/青春/爱情",
    "oneLine": "新学年开始,哈特利高中的秘密情人树洞账号被黑,所有人的匿名告白被公开。",
    "link": "movie-1011.html",
    "cover": "./111.jpg"
  },
  {
    "title": "洪门斗恶者",
    "region": "中国大陆",
    "type": "电影",
    "year": "2026",
    "genre": "动作/犯罪/悬疑",
    "oneLine": "1928年上海滩,洪门大佬遇刺,一名戏子卧底发现杀手竟是门中“自己人”的灵魂夺舍。",
    "link": "movie-1012.html",
    "cover": "./112.jpg"
  },
  {
    "title": "抵抗的风景",
    "region": "意大利",
    "type": "电影",
    "year": "2022",
    "genre": "剧情,历史",
    "oneLine": "1944年,一位被纳粹追捕的意大利游击队员,同时也是著名摄影师,他拍下的风景成了抵抗的密码。",
    "link": "movie-1013.html",
    "cover": "./113.jpg"
  },
  {
    "title": "海军嬉春",
    "region": "中国香港",
    "type": "电影",
    "year": "1991",
    "genre": "喜剧/爱情/歌舞",
    "oneLine": "一艘军舰上来了三位女记者采访,让原本枯燥的军旅生活变成了啼笑皆非的追求大赛。",
    "link": "movie-1014.html",
    "cover": "./114.jpg"
  },
  {
    "title": "致命女人",
    "region": "美国",
    "type": "剧集",
    "year": "2024",
    "genre": "悬疑/惊悚/犯罪",
    "oneLine": "三个看似毫无关联的女人,各自背负着一条人命的秘密。",
    "link": "movie-1015.html",
    "cover": "./115.jpg"
  },
  {
    "title": "他换她的心跳",
    "region": "中国香港",
    "type": "电影",
    "year": "2023",
    "genre": "爱情,科幻",
    "oneLine": "富豪为救未婚妻接受了换心手术,术后他却发现自己开始爱上一个陌生男人——心脏原主人的恋人。",
    "link": "movie-1016.html",
    "cover": "./116.jpg"
  },
  {
    "title": "大树之歌",
    "region": "印度",
    "type": "电影",
    "year": "2023",
    "genre": "剧情,音乐",
    "oneLine": "一棵千年古树即将被砍伐建商场,全村人在一位老民谣歌手的带领下,用歌声发起了“拥抱大树”的运动。",
    "link": "movie-1017.html",
    "cover": "./117.jpg"
  },
  {
    "title": "厕所爱情故事",
    "region": "印度",
    "type": "电影",
    "year": "2017",
    "genre": "爱情/喜剧/社会",
    "oneLine": "新婚丈夫因为家里没有厕所,妻子跑回娘家放话:“要么建厕所,要么离婚。”于是全村男人疯了。",
    "link": "movie-1018.html",
    "cover": "./118.jpg"
  },
  {
    "title": "厕所英雄",
    "region": "印度",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧/社会",
    "oneLine": "新婚妻子因家里没厕所要离婚,丈夫为爱建厕所,却引发了全村“如厕革命”。",
    "link": "movie-1019.html",
    "cover": "./119.jpg"
  },
  {
    "title": "游牧英豪",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "冒险/历史",
    "oneLine": "古代草原上,一个被部落驱逐的瘸腿少年,必须在最严酷的冬天,带领一群流浪汉和牛羊,走完无人敢走的“死亡迁徙路”。",
    "link": "movie-1020.html",
    "cover": "./120.jpg"
  },
  {
    "title": "鬼魂西行",
    "region": "英国",
    "type": "电影",
    "year": "2025",
    "genre": "喜剧、奇幻、西部",
    "oneLine": "一个被困在伦敦塔的百年鬼魂,为了搭上开往美国西部的火车,不得不附身在一位极不情愿的社恐程序员身上。",
    "link": "movie-1021.html",
    "cover": "./121.jpg"
  },
  {
    "title": "杀手餐厅",
    "region": "日本",
    "type": "电影",
    "year": "2019",
    "genre": "动作、犯罪、悬疑",
    "oneLine": "世界上最危险的杀手们每晚聚集在一家法餐厅,直到一个普通女人误闯进来。",
    "link": "movie-1022.html",
    "cover": "./122.jpg"
  },
  {
    "title": "三只狼",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑,剧情,西部",
    "oneLine": "西北荒村突现狼群,村民说狼吃人,猎人说人变狼,三夜后谁是人谁是狼分不清了。",
    "link": "movie-1023.html",
    "cover": "./123.jpg"
  },
  {
    "title": "诺尔",
    "region": "英国",
    "type": "电影",
    "year": "2019",
    "genre": "剧情/悬疑",
    "oneLine": "一名自称被外星人绑架过的英国社工,在一座偏远的苏格兰孤儿院中发现孩子们口中谈论的“诺尔”并非虚构人物。",
    "link": "movie-1024.html",
    "cover": "./124.jpg"
  },
  {
    "title": "藏身处",
    "region": "西班牙",
    "type": "电影",
    "year": "2024",
    "genre": "惊悚,犯罪,悬疑",
    "oneLine": "女主醒来发现身处混凝土密室,墙上倒计时72小时,而直播杀人魔正在全网赌她能否逃出。",
    "link": "movie-1025.html",
    "cover": "./125.jpg"
  },
  {
    "title": "大麻烟疯潮",
    "region": "美国",
    "type": "纪录片/剧情片",
    "year": "2006",
    "genre": "喜剧、历史、荒诞",
    "oneLine": "这部1936年“反大麻”宣传片如今成了邪典神作,因为它每一条警告最终都变得让人无比向往。",
    "link": "movie-1026.html",
    "cover": "./126.jpg"
  },
  {
    "title": "勇者传说",
    "region": "日本",
    "type": "剧集",
    "year": "2006",
    "genre": "动画,奇幻,冒险",
    "oneLine": "为了复活死去的父亲,胆小的少年阿渡进入幻界寻找“命运女神”,却发现要集齐五颗宝石,必须挑战自己内心最深处的恐惧。",
    "link": "movie-1027.html",
    "cover": "./127.jpg"
  },
  {
    "title": "花与爱丽丝杀人事件",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "悬疑/青春/剧情",
    "oneLine": "内向少女与神秘转校生,为了找出“不存在的凶手”,却挖出了彼此的黑暗秘密。",
    "link": "movie-1028.html",
    "cover": "./128.jpg"
  },
  {
    "title": "结婚前夜",
    "region": "韩国",
    "type": "电影",
    "year": "2021",
    "genre": "爱情/喜剧",
    "oneLine": "婚礼前24小时,四位准新郎集体失踪,新娘团展开疯狂大搜救。",
    "link": "movie-1029.html",
    "cover": "./129.jpg"
  },
  {
    "title": "恭喜发财",
    "region": "中国香港",
    "type": "电影",
    "year": "1985",
    "genre": "喜剧/家庭/奇幻",
    "oneLine": "财神爷下凡体验人间生活,错投胎到一个欠债家庭,把拜金父母搞得哭笑不得。",
    "link": "movie-1030.html",
    "cover": "./130.jpg"
  },
  {
    "title": "证词",
    "region": "俄罗斯",
    "type": "电影",
    "year": "2027",
    "genre": "战争/历史",
    "oneLine": "一名二战翻译官在纽伦堡审判中,听到了改变历史走向的关键证词。",
    "link": "movie-1031.html",
    "cover": "./131.jpg"
  },
  {
    "title": "良田百顷",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "剧情/乡村",
    "oneLine": "百顷良田的最后一次秋收,瘫痪在床的老地主用爬行姿势完成了对土地最后的告别。",
    "link": "movie-1032.html",
    "cover": "./132.jpg"
  },
  {
    "title": "破茧2泰语",
    "region": "中国/泰国",
    "type": "电视剧",
    "year": "2024",
    "genre": "悬疑/犯罪",
    "oneLine": "昆虫学家谭景天远赴泰国,与当地女警联手破解一系列与热带毒虫紧密相关的诡异连环命案。",
    "link": "movie-1033.html",
    "cover": "./133.jpg"
  },
  {
    "title": "革命在耶诞前夕",
    "region": "西班牙/法国",
    "type": "电影",
    "year": "2023",
    "genre": "惊悚/犯罪",
    "oneLine": "平安夜,五个不同阶层的人被困在电梯里,而电梯外正爆发一场推翻消费主义的血腥革命。",
    "link": "movie-1034.html",
    "cover": "./134.jpg"
  },
  {
    "title": "奥运梦",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "体育,剧情",
    "oneLine": "体校食堂切菜的大妈,竟然用她独创的“颠勺训练法”,将一群被省队淘汰的少年送进了奥运赛场。",
    "link": "movie-1035.html",
    "cover": "./135.jpg"
  },
  {
    "title": "海瑞",
    "region": "中国大陆",
    "type": "电视剧/历史正剧",
    "year": "2025",
    "genre": "历史/传记/官场",
    "oneLine": "从穷举人到“海青天”,他用一生对抗整个腐朽的官场,最后连棺材都买不起。",
    "link": "movie-1036.html",
    "cover": "./136.jpg"
  },
  {
    "title": "天若有情粤语",
    "region": "中国香港",
    "type": "电影",
    "year": "1990",
    "genre": "爱情/动作",
    "oneLine": "黑道小混混在劫富济贫时绑架了富家千金,两人在逃亡路上上演了一段注定悲剧的绝恋。",
    "link": "movie-1037.html",
    "cover": "./137.jpg"
  },
  {
    "title": "美国晚餐",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/家庭",
    "oneLine": "一个华人家庭在中西部小镇开中餐馆,每周四的“美国晚餐”特供引发全镇热议,也撕开了家族几十年的伤疤。",
    "link": "movie-1038.html",
    "cover": "./138.jpg"
  },
  {
    "title": "凌晨一点",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "悬疑,惊悚",
    "oneLine": "凌晨一点,一个出租司机遇到了五个让他怀疑人生的乘客。",
    "link": "movie-1039.html",
    "cover": "./139.jpg"
  },
  {
    "title": "十月的天空",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "爱情/青春",
    "oneLine": "1999年,一个北方男孩和一个南方女孩用传呼机谈了一场跨越整个中国的恋爱。",
    "link": "movie-1040.html",
    "cover": "./140.jpg"
  },
  {
    "title": "佣兵战场:决胜时刻",
    "region": "美国",
    "type": "电影",
    "year": "2026",
    "genre": "动作/战争/惊悚",
    "oneLine": "一支五人的老牌佣兵团接下最后的任务:护送一名女记者穿越交战区,却发现雇主是任务目标本人。",
    "link": "movie-1041.html",
    "cover": "./141.jpg"
  },
  {
    "title": "虎魄惊魂",
    "region": "中国香港",
    "type": "电影",
    "year": "1986",
    "genre": "恐怖,动作",
    "oneLine": "警察破案发现尸体全是干尸,一只千年虎魄琥珀成了招魂媒介。",
    "link": "movie-1042.html",
    "cover": "./142.jpg"
  },
  {
    "title": "九二神雕之痴心情长剑",
    "region": "中国香港",
    "type": "电影",
    "year": "2026",
    "genre": "武侠、奇幻、爱情",
    "oneLine": "一把被诅咒的情剑,让两世恋人在江湖追杀与失忆轮回中反复相爱相杀。",
    "link": "movie-1043.html",
    "cover": "./143.jpg"
  },
  {
    "title": "乱世浮生",
    "region": "中国香港",
    "type": "电影",
    "year": "1989",
    "genre": "剧情/爱情/战争",
    "oneLine": "一个小人物在战火中同时失去了家园与爱人,却捡到了一个敌方的婴儿。",
    "link": "movie-1044.html",
    "cover": "./144.jpg"
  },
  {
    "title": "鲸骑士",
    "region": "新西兰",
    "type": "电影",
    "year": "2025",
    "genre": "奇幻,家庭",
    "oneLine": "古老的预言说,新的部落首领将骑着鲸鱼归来,而那个骑士,竟是一个不被允许上船的哑女。",
    "link": "movie-1045.html",
    "cover": "./145.jpg"
  },
  {
    "title": "吃素的小爸第一季",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2026",
    "genre": "喜剧/家庭",
    "oneLine": "一个肉食系单亲爸爸,为了女儿改开素食餐厅,结果自己先崩溃了。",
    "link": "movie-1046.html",
    "cover": "./146.jpg"
  },
  {
    "title": "英雄泪粤语",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "动作/犯罪/剧情",
    "oneLine": "卧底在黑帮十年,终于熬成话事人,警局却告诉他“你的档案被销毁了”。",
    "link": "movie-1047.html",
    "cover": "./147.jpg"
  },
  {
    "title": "面面俱缘",
    "region": "中国大陆/中国香港",
    "type": "剧集",
    "year": "2025",
    "genre": "悬疑/奇幻",
    "oneLine": "一家深夜面馆,客人只要戴上面具就能体验别人的命运,但必须支付自己的一段缘分。",
    "link": "movie-1048.html",
    "cover": "./148.jpg"
  },
  {
    "title": "青春残酷物语",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "青春/剧情",
    "oneLine": "转学少女为了不被欺负而接近校园底层的受气包,两人结成的脆弱同盟最终以死亡收场。",
    "link": "movie-1049.html",
    "cover": "./149.jpg"
  },
  {
    "title": "不解之缘",
    "region": "英国",
    "type": "剧集",
    "year": "2022",
    "genre": "奇幻",
    "oneLine": "一对恋人在每次轮回中都会相遇,但女方总会忘记一切,只有男方带着记忆痛苦千年。",
    "link": "movie-1050.html",
    "cover": "./150.jpg"
  },
  {
    "title": "真相大白",
    "region": "美国",
    "type": "电影",
    "year": "2000",
    "genre": "喜剧/悬疑",
    "oneLine": "一名自以为是的记者调查一起普通的“番茄杀人案”,竟扯出了一个震惊全美的惊天阴谋。",
    "link": "movie-1051.html",
    "cover": "./1.jpg"
  },
  {
    "title": "爱情三部曲",
    "region": "中国台湾",
    "type": "剧集",
    "year": "2024",
    "genre": "爱情/剧情",
    "oneLine": "三段跨越三十年的爱情故事,发生在同一间咖啡馆,见证了三代人对“永恒”的不同定义。",
    "link": "movie-1052.html",
    "cover": "./2.jpg"
  },
  {
    "title": "巴黎厨房",
    "region": "法国",
    "type": "电影",
    "year": "2015",
    "genre": "喜剧美食",
    "oneLine": "一个只会做中餐的中国大妈,意外接管了巴黎一家濒临倒闭的米其林餐厅,用法棍蘸老干妈征服了法国人。",
    "link": "movie-1053.html",
    "cover": "./3.jpg"
  },
  {
    "title": "骑士的战争",
    "region": "英国",
    "type": "电影",
    "year": "2026",
    "genre": "历史,战争,动作",
    "oneLine": "百年战争末期,一名被剥夺爵位的骑士带领农夫反抗军对抗装备精良的英格兰正规军。",
    "link": "movie-1054.html",
    "cover": "./4.jpg"
  },
  {
    "title": "林书豪旋疯",
    "region": "美国",
    "type": "电影",
    "year": "2023",
    "genre": "纪录片,传记,运动",
    "oneLine": "从无人问津的板凳球员到“林疯狂”全球现象,纪录片首次披露林书豪成名前后那些被剪辑掉的眼泪与祷告。",
    "link": "movie-1055.html",
    "cover": "./5.jpg"
  },
  {
    "title": "秋之鼓点",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,音乐",
    "oneLine": "濒临废部的高中太鼓社,只有一名社员和一名不会打鼓的顾问老师,他们要参加全国大赛。",
    "link": "movie-1056.html",
    "cover": "./6.jpg"
  },
  {
    "title": "红雀特工",
    "region": "俄罗斯/美国",
    "type": "电影",
    "year": "2018",
    "genre": "惊悚/谍战",
    "oneLine": "受伤的芭蕾舞者被迫加入“红雀”计划,用身体与智慧作为武器,周旋于美俄情报网之间。",
    "link": "movie-1057.html",
    "cover": "./7.jpg"
  },
  {
    "title": "僧侣",
    "region": "泰国/法国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/奇幻/哲学",
    "oneLine": "一个虔诚的僧侣在山中打坐时,突然看到了自己前七世的所有记忆,每一世他都杀害了同一个人。",
    "link": "movie-1058.html",
    "cover": "./8.jpg"
  },
  {
    "title": "其后",
    "region": "中国台湾",
    "type": "电影",
    "year": "2026",
    "genre": "剧情,爱情",
    "oneLine": "三十年前他因懦弱错过了她,如今收到她葬礼的消息,他却发现自己连悲伤的资格都没有。",
    "link": "movie-1059.html",
    "cover": "./9.jpg"
  },
  {
    "title": "阴阳路14:双鬼拍门",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "恐怖/惊悚/喜剧",
    "oneLine": "一对互不相识的鬼魂同时看中了一间凶宅当“鬼宅”,结果活人租客成了他们争夺的“人质”。",
    "link": "movie-1060.html",
    "cover": "./10.jpg"
  },
  {
    "title": "四大名捕重出江湖",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2025",
    "genre": "武侠,悬疑",
    "oneLine": "二十年隐退后,四位老名捕被迫重聚,因为当年亲手送进大牢的魔头竟在最近的一起案子里“复活”了。",
    "link": "movie-1061.html",
    "cover": "./11.jpg"
  },
  {
    "title": "莎拉·丝沃曼:生离笑别",
    "region": "美国",
    "type": "单口喜剧",
    "year": "2024",
    "genre": "喜剧,脱口秀",
    "oneLine": "在父母相继去世后的第七天,莎拉决定用笑声把葬礼上的眼泪全部蒸发掉。",
    "link": "movie-1062.html",
    "cover": "./12.jpg"
  },
  {
    "title": "侦探奇克·卡特",
    "region": "美国",
    "type": "电影",
    "year": "2016",
    "genre": "动作/喜剧/犯罪",
    "oneLine": "一个破产的私家侦探为了还债接下一桩寻狗案,却意外卷入市政厅的巨大阴谋。",
    "link": "movie-1063.html",
    "cover": "./13.jpg"
  },
  {
    "title": "难道不好吗",
    "region": "法国",
    "type": "电影",
    "year": "2021",
    "genre": "剧情,伦理,喜剧",
    "oneLine": "一对模范夫妻在结婚二十周年纪念日上坦白各自出轨,却发现对方的出轨对象竟是同一个人,而且是个AI。",
    "link": "movie-1064.html",
    "cover": "./14.jpg"
  },
  {
    "title": "综艺玩很大",
    "region": "台湾",
    "type": "综艺",
    "year": "2024",
    "genre": "真人秀/游戏/冒险",
    "oneLine": "每集艺人被丢到无人岛或废城,完成“玩很大”任务,输家要接受反人性终极惩罚。",
    "link": "movie-1065.html",
    "cover": "./15.jpg"
  },
  {
    "title": "零点锋云2012",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2012",
    "genre": "悬疑,犯罪,都市",
    "oneLine": "一档无人问津的午夜电台节目“零点锋云”,每次接听的听众来电都会在三天后成为真实的凶杀案。",
    "link": "movie-1066.html",
    "cover": "./16.jpg"
  },
  {
    "title": "请认真面对这工作",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "剧情",
    "oneLine": "一个得过且过的打工人被裁员后,假扮高管混进前公司大楼,却发现所有人都在演戏。",
    "link": "movie-1067.html",
    "cover": "./17.jpg"
  },
  {
    "title": "电锯人",
    "region": "日本",
    "type": "TV series",
    "year": "2022",
    "genre": "动画/动作/奇幻",
    "oneLine": "背负巨额债务的少年与链锯恶魔融合,成为公安魔人,斩杀恶魔只为摸一下胸。",
    "link": "movie-1068.html",
    "cover": "./18.jpg"
  },
  {
    "title": "樱花大战:活动写真",
    "region": "日本",
    "type": "动画电影",
    "year": "2001",
    "genre": "动作/科幻/蒸汽朋克",
    "oneLine": "太正时代的东京,帝国华击团再次集结,用蒸汽机甲与歌舞伎之力对抗来自地底的巨大邪魔。",
    "link": "movie-1069.html",
    "cover": "./19.jpg"
  },
  {
    "title": "你能原谅我吗",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情",
    "oneLine": "一位才华横溢但性格古怪的中年作家,靠伪造名人书信维生,当FBI盯上她时,唯一能求助的只有她的酒鬼男友。",
    "link": "movie-1070.html",
    "cover": "./20.jpg"
  },
  {
    "title": "狩猎者:凛冬之战",
    "region": "美国",
    "type": "电影",
    "year": "2026",
    "genre": "动作/奇幻",
    "oneLine": "冰河世纪再次降临,人类最后的狩猎女团必须猎杀一头能操控冰雪的远古巨龙。",
    "link": "movie-1071.html",
    "cover": "./21.jpg"
  },
  {
    "title": "游戏边缘粤语",
    "region": "中国香港",
    "type": "电视剧",
    "year": "2018",
    "genre": "悬疑,犯罪",
    "oneLine": "天才电竞选手因被队友陷害而退役,三年后化身战队教练归来,誓要揭开当年的幕后黑手。",
    "link": "movie-1072.html",
    "cover": "./22.jpg"
  },
  {
    "title": "窗外",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "惊悚/悬疑",
    "oneLine": "一名患有严重偷窥癖的独居男人,透过窗户目睹了对楼的一起谋杀案,报警后却发现死者竟是自己隔壁的邻居。",
    "link": "movie-1073.html",
    "cover": "./23.jpg"
  },
  {
    "title": "超脱青春",
    "region": "英国",
    "type": "电视剧",
    "year": "2025",
    "genre": "剧情,青春",
    "oneLine": "高考结束后,四个好友决定复刻他们十岁时未完成的冒险,却发现每个人都早已不是当年的自己。",
    "link": "movie-1074.html",
    "cover": "./24.jpg"
  },
  {
    "title": "凌波",
    "region": "中国香港",
    "type": "电影",
    "year": "2026",
    "genre": "武侠/奇幻",
    "oneLine": "失传百年的绝世轻功“凌波微步”重现江湖,但修习者必须是一名体重超过两百斤的胖子。",
    "link": "movie-1075.html",
    "cover": "./25.jpg"
  },
  {
    "title": "副总统第三季",
    "region": "美国",
    "type": "剧集",
    "year": "2014",
    "genre": "喜剧/政治",
    "oneLine": "赛琳娜当上总统后才发现,权力的顶峰并非梦想的终点,而是另一场更荒诞、更无耻的闹剧起点。",
    "link": "movie-1076.html",
    "cover": "./26.jpg"
  },
  {
    "title": "无言的结局",
    "region": "台湾",
    "type": "剧集",
    "year": "1991",
    "genre": "剧情/家庭/伦理",
    "oneLine": "天生失语的养女在豪门恩怨中被迫嫁给仇人之子,婚礼当夜发现新郎是儿时救过自己的哑巴哥哥。",
    "link": "movie-1077.html",
    "cover": "./27.jpg"
  },
  {
    "title": "维琴河第三季",
    "region": "美国",
    "type": "剧集",
    "year": "2025",
    "genre": "剧情爱情",
    "oneLine": "小镇诊所遭遇收购危机,旧情人的妻子突然来访,宁静生活再起波澜。",
    "link": "movie-1078.html",
    "cover": "./28.jpg"
  },
  {
    "title": "疯狂寻乐",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧,冒险,青春",
    "oneLine": "三个死党为了参加终极毕业派对,偷了一辆灵车,误打误撞闯入了黑帮的葬礼。",
    "link": "movie-1079.html",
    "cover": "./29.jpg"
  },
  {
    "title": "跳吧,女孩",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "歌舞,励志",
    "oneLine": "车祸截肢的女孩,如何说服全世界,轮椅上的街舞也可以参加奥运会表演项目。",
    "link": "movie-1080.html",
    "cover": "./30.jpg"
  },
  {
    "title": "森林恶魔",
    "region": "日本",
    "type": "电影",
    "year": "2025",
    "genre": "恐怖/民俗",
    "oneLine": "一群大学生进入青木原树海探险,触犯了当地禁忌,唤醒了以“模仿”为猎杀方式的恶魔。",
    "link": "movie-1081.html",
    "cover": "./31.jpg"
  },
  {
    "title": "星河叛变",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "科幻,冒险",
    "oneLine": "为了复活死去的爱人,舰长启动禁忌程序,让整个舰队的人工智能集体叛变。",
    "link": "movie-1082.html",
    "cover": "./32.jpg"
  },
  {
    "title": "我老婆不是人",
    "region": "香港",
    "type": "电影",
    "year": "1991",
    "genre": "喜剧,奇幻,爱情",
    "oneLine": "倒霉建筑师救下一只女鬼后,被迫与她“冥婚”同居,没想到这位鬼妻竟帮他事业腾飞,代价是他必须在一个月内真正爱上她。",
    "link": "movie-1083.html",
    "cover": "./33.jpg"
  },
  {
    "title": "战争未了",
    "region": "西班牙",
    "type": "电影",
    "year": "2026",
    "genre": "历史/战争/剧情",
    "oneLine": "西班牙内战前夕,著名作家被卷入一场谋杀案,而他发现真正的战场在人们的心里。",
    "link": "movie-1084.html",
    "cover": "./34.jpg"
  },
  {
    "title": "神枪",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "动作/战争",
    "oneLine": "新兵蛋子接过“神枪”的荣誉与使命,在冰天雪地中用一杆老枪与敌方王牌狙击手展开生死对决。",
    "link": "movie-1085.html",
    "cover": "./35.jpg"
  },
  {
    "title": "那个男人",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "悬疑,剧情,犯罪",
    "oneLine": "妻子再婚的温柔丈夫意外身亡,律师调查时发现这个男人竟盗用了三个不同死者的身份,哪一个才是真的他?",
    "link": "movie-1086.html",
    "cover": "./36.jpg"
  },
  {
    "title": "闽赣风云",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2021",
    "genre": "历史/战争/剧情",
    "oneLine": "1930年代闽浙赣边区,一家三代人在土地革命浪潮中,从祠堂里的族亲变成了战场上的敌我。",
    "link": "movie-1087.html",
    "cover": "./37.jpg"
  },
  {
    "title": "外貌协会100",
    "region": "韩国",
    "type": "剧集",
    "year": "2024",
    "genre": "爱情,奇幻,喜剧",
    "oneLine": "一个被丑逼到自杀的女孩醒来后拥有了一张满分脸蛋,但有效期只有100天。",
    "link": "movie-1088.html",
    "cover": "./38.jpg"
  },
  {
    "title": "我相信独角兽",
    "region": "英国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,家庭,奇幻",
    "oneLine": "八岁白血病女孩坚信独角兽能治病,母亲陪她演了一场长达半年的“狩猎独角兽”游戏,直到医生宣布时日无多。",
    "link": "movie-1089.html",
    "cover": "./39.jpg"
  },
  {
    "title": "七海游侠破谍网",
    "region": "中国香港",
    "type": "电影",
    "year": "1973",
    "genre": "动作/冒险/谍战",
    "oneLine": "游走于七大洋的侠盗司徒海,为救被国际间谍组织绑架的科学家之女,单枪匹马闯入间谍巢穴。",
    "link": "movie-1090.html",
    "cover": "./40.jpg"
  },
  {
    "title": "回廊亭2023",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "悬疑,犯罪",
    "oneLine": "豪宅回廊亭发生大火,一具焦尸被发现在密室内,而前来吊唁的亲戚中,有人就是真凶。",
    "link": "movie-1091.html",
    "cover": "./41.jpg"
  },
  {
    "title": "爱你不放手",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2019",
    "genre": "家庭/情感/都市",
    "oneLine": "妻子失忆后只记得恋爱时的事,丈夫每天假装追求她,重新谈一次恋爱。",
    "link": "movie-1092.html",
    "cover": "./42.jpg"
  },
  {
    "title": "神医",
    "region": "美国/德国",
    "type": "电影",
    "year": "2013",
    "genre": "冒险/剧情",
    "oneLine": "一个英国穷小子跨越半个世界,只为偷学“起死回生”的波斯医术。",
    "link": "movie-1093.html",
    "cover": "./43.jpg"
  },
  {
    "title": "机械师",
    "region": "德国",
    "type": "电影",
    "year": "2021",
    "genre": "悬疑/惊悚/心理",
    "oneLine": "一个从不说话的钟表修理师,用零件组装了一台能倒转时间的杀人机器。",
    "link": "movie-1094.html",
    "cover": "./44.jpg"
  },
  {
    "title": "欲烧肉三十六",
    "region": "日本",
    "type": "电影",
    "year": "2014",
    "genre": "剧情/悬疑/情色",
    "oneLine": "一家只接待六位客人的烧肉店,每道菜对应一个被掩盖的罪行。",
    "link": "movie-1095.html",
    "cover": "./45.jpg"
  },
  {
    "title": "失格纹的最强贤者",
    "region": "日本",
    "type": "剧集",
    "year": "2022",
    "genre": "奇幻/战斗",
    "oneLine": "最强的贤者为了追求更极致的魔法,转生到未来世界却发现自己的“贤者纹章”被当成了最低等的废柴纹章。",
    "link": "movie-1096.html",
    "cover": "./46.jpg"
  },
  {
    "title": "惊奇的传闻",
    "region": "韩国",
    "type": "剧集",
    "year": "2020",
    "genre": "奇幻,悬疑,动作",
    "oneLine": "一群白天炸面条、晚上追恶鬼的驱魔人,发现新恶魔竟能伪装成最亲近的家人。",
    "link": "movie-1097.html",
    "cover": "./47.jpg"
  },
  {
    "title": "残梦",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑心理",
    "oneLine": "她付费删除了童年的噩梦记忆,醒来后却发现自己手上沾着血。",
    "link": "movie-1098.html",
    "cover": "./48.jpg"
  },
  {
    "title": "天才游戏",
    "region": "韩国",
    "type": "剧集",
    "year": "2025",
    "genre": "悬疑,犯罪,惊悚",
    "oneLine": "七个失忆的天才被困在一座孤岛上,每人脖子上挂着“智商分数牌”,游戏规则是:每死一人,分数重新分配。",
    "link": "movie-1099.html",
    "cover": "./49.jpg"
  },
  {
    "title": "情色风暴",
    "region": "丹麦/瑞典",
    "type": "电影",
    "year": "2020",
    "genre": "剧情,情色,悬疑",
    "oneLine": "七对夫妇受邀参加一个偏远的心理疗愈营,却被迫参与一场关于“性与坦诚”的极端实验,最终演变成血腥的修罗场。",
    "link": "movie-1100.html",
    "cover": "./50.jpg"
  },
  {
    "title": "思维空间",
    "region": "英国",
    "type": "剧集",
    "year": "2025",
    "genre": "科幻,悬疑",
    "oneLine": "人类发明了记忆银行,你可以把痛苦的记忆存进去。但警探发现,有人正在利用删除的记忆进行完美犯罪。",
    "link": "movie-1101.html",
    "cover": "./51.jpg"
  },
  {
    "title": "我恨你的十件事",
    "region": "美国",
    "type": "剧集",
    "year": "2023",
    "genre": "喜剧,爱情",
    "oneLine": "女主播在直播中罗列了前男友的“十宗罪”,却意外引发全网寻找这位“完美渣男”的狂欢。",
    "link": "movie-1102.html",
    "cover": "./52.jpg"
  },
  {
    "title": "名校风暴第五季",
    "region": "西班牙",
    "type": "电视剧",
    "year": "2022",
    "genre": "悬疑,惊悚,青春",
    "oneLine": "拉斯恩西纳斯贵族学校迎来三名公派奖学金生,而开学第一天,校长就被发现吊在学校钟楼的古钟上。",
    "link": "movie-1103.html",
    "cover": "./53.jpg"
  },
  {
    "title": "山魂霹雳",
    "region": "中国",
    "type": "电影",
    "year": "1997",
    "genre": "战争,历史,剧情",
    "oneLine": "1942年太行山,六名矿工出身的游击队员用土炸弹对抗日军精锐工兵部队。",
    "link": "movie-1104.html",
    "cover": "./54.jpg"
  },
  {
    "title": "他人之屋",
    "region": "波兰",
    "type": "电影",
    "year": "2023",
    "genre": "惊悚/悬疑",
    "oneLine": "年轻夫妇搬进郊区别墅,发现地下室住着一个自称“原房主”的老人,而他说的房主名字是假的。",
    "link": "movie-1105.html",
    "cover": "./55.jpg"
  },
  {
    "title": "蜜月重温",
    "region": "英国",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧/爱情",
    "oneLine": "结婚二十五年的沉闷夫妇,决定重走蜜月路线,却发现当年浪漫的每一站现在都变成了奇葩景点。 为了挽救离婚危机,一对英国夫妇重新踏上了25年前的意大利蜜月之旅,却发现当年的豪华酒店变成了垃圾场,浪漫游船变成了海盗体验馆。",
    "link": "movie-1106.html",
    "cover": "./56.jpg"
  },
  {
    "title": "千万别睁眼",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "恐怖/超自然",
    "oneLine": "一座小镇的居民被告知,只要在午夜睁眼,就会被已经死去的最爱的人拉入地狱。",
    "link": "movie-1107.html",
    "cover": "./57.jpg"
  },
  {
    "title": "灯塔世家",
    "region": "加拿大",
    "type": "电影",
    "year": "2026",
    "genre": "剧情、历史、家庭",
    "oneLine": "纽芬兰最古老灯塔的最后一位守塔人即将退休,GPS系统全面取代人眼之前,他必须找到一位传人,哪怕那是个陌生人。",
    "link": "movie-1108.html",
    "cover": "./58.jpg"
  },
  {
    "title": "季节风",
    "region": "中国台湾",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/同性",
    "oneLine": "每年十月东北季风起时,澎湖少年阿风都会去海边等一艘永远不会来的船,直到那个来自高雄的转学生问他:你在等谁?",
    "link": "movie-1109.html",
    "cover": "./59.jpg"
  },
  {
    "title": "汽车维修站",
    "region": "韩国",
    "type": "剧集",
    "year": "2025",
    "genre": "悬疑奇幻",
    "oneLine": "一家只在深夜开门的汽车维修站,站长能拆下事故车的零件,同时拆下车主那段痛苦的记忆。",
    "link": "movie-1110.html",
    "cover": "./60.jpg"
  },
  {
    "title": "爱你活该我倒霉",
    "region": "法国",
    "type": "电影",
    "year": "2023",
    "genre": "喜剧/爱情",
    "oneLine": "毒舌女律师与新来的素食主义男助理共用办公室,发誓要把他逼走,结果自己先动了心。",
    "link": "movie-1111.html",
    "cover": "./61.jpg"
  },
  {
    "title": "特色街道",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "剧情/喜剧",
    "oneLine": "一条即将被改造的老街上,12个店铺老板为了各自的小算盘,上演了一出“保卫战”。",
    "link": "movie-1112.html",
    "cover": "./62.jpg"
  },
  {
    "title": "小鞋子",
    "region": "伊朗",
    "type": "电影",
    "year": "1997",
    "genre": "剧情,家庭,儿童",
    "oneLine": "哥哥弄丢了妹妹唯一的上学鞋子,两人只能轮流穿同一双鞋去上学,为了给妹妹赢一双新鞋,哥哥去参加长跑比赛。",
    "link": "movie-1113.html",
    "cover": "./63.jpg"
  },
  {
    "title": "死亡空间:坍塌",
    "region": "美国",
    "type": "动画电影",
    "year": "2008",
    "genre": "科幻、恐怖",
    "oneLine": "石村号采矿飞船在挖掘到一个神秘石碑后,全体船员开始变异为嗜血怪物。",
    "link": "movie-1114.html",
    "cover": "./64.jpg"
  },
  {
    "title": "飞向天堂",
    "region": "中国大陆",
    "type": "电影",
    "year": "2027",
    "genre": "剧情,奇幻,家庭",
    "oneLine": "一位固执的退休热气球飞行员,为完成病重老伴的遗愿,偷偷带她展开最后一次飞行。",
    "link": "movie-1115.html",
    "cover": "./65.jpg"
  },
  {
    "title": "咱们结婚吧2013",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "喜剧、爱情、家庭",
    "oneLine": "当2013年的婚恋焦虑穿越到2024年,一群年轻人用今天的价值观重新审视十年前的爱情选择。",
    "link": "movie-1116.html",
    "cover": "./66.jpg"
  },
  {
    "title": "万劫红莲",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "古装/动作/爱情",
    "oneLine": "十年前被灭门的将军之女化身花魁,用美色与剑术接近仇人太子,却发现爱上了他。",
    "link": "movie-1117.html",
    "cover": "./67.jpg"
  },
  {
    "title": "终结之旅",
    "region": "日本",
    "type": "电影",
    "year": "2026",
    "genre": "科幻/悬疑",
    "oneLine": "七名陌生人醒来发现自己身处一列永不停歇的列车,每隔24小时列车就会重置,只有一人能活着下车。",
    "link": "movie-1118.html",
    "cover": "./68.jpg"
  },
  {
    "title": "失踪网红",
    "region": "巴西",
    "type": "电影",
    "year": "2023",
    "genre": "悬疑",
    "oneLine": "坐拥千万粉丝的健身网红在直播中突然失联,粉丝全网搜寻,却发现她的完美人生全是剧本。",
    "link": "movie-1119.html",
    "cover": "./69.jpg"
  },
  {
    "title": "我的孙悟空",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "动画,家庭",
    "oneLine": "一位破产父亲为哄儿子开心,穿上破旧的孙悟空戏服走街串巷,却意外唤醒了小城所有人的英雄梦。",
    "link": "movie-1120.html",
    "cover": "./70.jpg"
  },
  {
    "title": "枪花",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2013",
    "genre": "谍战/动作",
    "oneLine": "一对失散的双胞胎姐妹,多年后重逢却分属国共两党,在抗日烽火中上演相爱相杀的间谍战。",
    "link": "movie-1121.html",
    "cover": "./71.jpg"
  },
  {
    "title": "泪洒女人花",
    "region": "中国内地",
    "type": "电视剧",
    "year": "2024",
    "genre": "家庭、爱情",
    "oneLine": "苏州绣庄的三姐妹在父亲去世后,被恶毒继母分别卖给三个家庭,十年后重逢时已是陌路人。",
    "link": "movie-1122.html",
    "cover": "./72.jpg"
  },
  {
    "title": "第一小分队",
    "region": "俄罗斯",
    "type": "电影",
    "year": "2025",
    "genre": "战争/历史",
    "oneLine": "六名新兵被空降到敌后,任务是炸毁一座地图上不存在的铁路桥。",
    "link": "movie-1123.html",
    "cover": "./73.jpg"
  },
  {
    "title": "爱在圣诞城堡",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "爱情,喜剧,奇幻",
    "oneLine": "为了继承一座城堡,假情侣必须在圣诞夜前让城堡里的鬼魂相信他们真爱。",
    "link": "movie-1124.html",
    "cover": "./74.jpg"
  },
  {
    "title": "伴游女王",
    "region": "韩国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/犯罪/女性",
    "oneLine": "前女警为调查连环失踪案,伪装成顶级伴游潜入财阀私人派对,却发现自己要找的最后一个失踪者正在台上主持。",
    "link": "movie-1125.html",
    "cover": "./75.jpg"
  },
  {
    "title": "在京都小住",
    "region": "日本",
    "type": "剧集",
    "year": "2022",
    "genre": "剧情,生活,治愈",
    "oneLine": "东京失意的设计师来到京都替姑母看家,在骑车探访百年老店与町家文化中,重新找到了生活的支点。",
    "link": "movie-1126.html",
    "cover": "./76.jpg"
  },
  {
    "title": "无证之爱",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2020",
    "genre": "悬疑/爱情/犯罪",
    "oneLine": "一场命案将他们绑在一起,没有结婚证,却有了为彼此赴死的决心。",
    "link": "movie-1127.html",
    "cover": "./77.jpg"
  },
  {
    "title": "人在驴途",
    "region": "中国",
    "type": "电影",
    "year": "2024",
    "genre": "公路喜剧",
    "oneLine": "一个负债老板、一头明星驴子和一个逃婚新娘,三人一驴踏上横穿沙漠的返乡囧途。",
    "link": "movie-1128.html",
    "cover": "./78.jpg"
  },
  {
    "title": "尸体防腐员",
    "region": "日本",
    "type": "Movie",
    "year": "1999",
    "genre": "剧情/惊悚/职业",
    "oneLine": "天才尸体防腐员能令逝者面露微笑,直到他发现妹妹的遗体正在用指甲在掌心刻字。",
    "link": "movie-1129.html",
    "cover": "./79.jpg"
  },
  {
    "title": "雪地灵犬2",
    "region": "美国/加拿大",
    "type": "电影",
    "year": "2026",
    "genre": "动画/冒险/家庭",
    "oneLine": "前作英雄雪橇犬巴尔托的儿子在北极圈被遗弃,它必须领导一群性格各异的雪橇犬穿越正在融化的冰河。",
    "link": "movie-1130.html",
    "cover": "./80.jpg"
  },
  {
    "title": "东京暮色",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "文艺剧情",
    "oneLine": "离家二十年的父亲突然回到东京,却发现老宅里住着一个自称是他“女儿”的AI人形机器人。",
    "link": "movie-1131.html",
    "cover": "./81.jpg"
  },
  {
    "title": "铿锵玫瑰",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2003",
    "genre": "剧情/犯罪",
    "oneLine": "九十年代,一群最不像警察的女警察,用最土的办法,在火车站抓最狡猾的人贩子。",
    "link": "movie-1132.html",
    "cover": "./82.jpg"
  },
  {
    "title": "李知凡太太",
    "region": "中国",
    "type": "电影",
    "year": "1999",
    "genre": "剧情、家庭",
    "oneLine": "做了三十年“李知凡太太”的淑芬,在丈夫退休第二天,突然留下一封信:“我要去找我自己了。",
    "link": "movie-1133.html",
    "cover": "./83.jpg"
  },
  {
    "title": "归乡",
    "region": "中国",
    "type": "电影",
    "year": "2023",
    "genre": "剧情,家庭",
    "oneLine": "离乡三十年的大学教授退休回乡,发现哥哥为照顾痴呆母亲,自己活成了母亲的“母亲”。",
    "link": "movie-1134.html",
    "cover": "./84.jpg"
  },
  {
    "title": "蓝精灵2",
    "region": "美国",
    "type": "电影",
    "year": "2013",
    "genre": "动画/喜剧/奇幻",
    "oneLine": "格格巫创造了灰色“淘气精灵”,绑架蓝妹妹想提取变身配方。",
    "link": "movie-1135.html",
    "cover": "./85.jpg"
  },
  {
    "title": "恐怖循环",
    "region": "英国",
    "type": "电影",
    "year": "2025",
    "genre": "恐怖,惊悚",
    "oneLine": "一家四口被困在别墅中,每死一个人,凶手和死者的意识就会互换,循环到所有人死过一遍为止。",
    "link": "movie-1136.html",
    "cover": "./86.jpg"
  },
  {
    "title": "是谁杀了德山大五郎",
    "region": "日本",
    "type": "剧集",
    "year": "2016",
    "genre": "悬疑/校园/黑色喜剧",
    "oneLine": "高三某班,班主任德山死在讲台上,全班 36 名学生决定自己当侦探,但每个人都有秘密。",
    "link": "movie-1137.html",
    "cover": "./87.jpg"
  },
  {
    "title": "假掰英雄",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "喜剧,动作,超级英雄",
    "oneLine": "一个扮演超级英雄的游乐场员工意外制服了真劫匪,被公关公司包装成全国偶像。",
    "link": "movie-1138.html",
    "cover": "./88.jpg"
  },
  {
    "title": "游侠红牡丹",
    "region": "中国",
    "type": "电影",
    "year": "1978",
    "genre": "武侠,动作",
    "oneLine": "头戴红牡丹面具的游侠每年杀一人,只为让灭门仇人在恐惧中等死。",
    "link": "movie-1139.html",
    "cover": "./89.jpg"
  },
  {
    "title": "金装少年唐伯虎",
    "region": "中国内地",
    "type": "电影",
    "year": "2025",
    "genre": "喜剧,古装,青春",
    "oneLine": "十六岁的唐伯虎在书院里只是个学渣,却因一幅画被卷入江南四大才子的终极考卷之争。",
    "link": "movie-1140.html",
    "cover": "./90.jpg"
  },
  {
    "title": "猎杀:生死突围",
    "region": "俄罗斯",
    "type": "电影",
    "year": "2025",
    "genre": "战争,动作",
    "oneLine": "二战东线战场,一名苏军狙击手被德军精锐狙击小队困在雪林里,他只有一颗子弹,对方有十五个人。",
    "link": "movie-1141.html",
    "cover": "./91.jpg"
  },
  {
    "title": "双峰第三季",
    "region": "美国",
    "type": "剧集",
    "year": "2017",
    "genre": "悬疑,惊悚,超现实",
    "oneLine": "25年后库珀探员回归双峰镇,但这次他困在了红房间的镜像迷宫里。",
    "link": "movie-1142.html",
    "cover": "./92.jpg"
  },
  {
    "title": "威尼斯商人",
    "region": "英国/意大利",
    "type": "电影",
    "year": "2004",
    "genre": "剧情/历史",
    "oneLine": "在16世纪的威尼斯,身无分文的年轻人巴萨尼奥为了求娶富家女鲍西娅,让好友安东尼奥向犹太商人夏洛克借下了“一磅肉”的生死契。",
    "link": "movie-1143.html",
    "cover": "./93.jpg"
  },
  {
    "title": "地球脉动第三季",
    "region": "英国",
    "type": "剧集",
    "year": "2023",
    "genre": "纪录片",
    "oneLine": "跨越六大洲的极端环境,用8K镜头捕捉那些从未被人类目击过的动物行为。",
    "link": "movie-1144.html",
    "cover": "./94.jpg"
  },
  {
    "title": "魁拔之殊途",
    "region": "中国大陆",
    "type": "动画剧集",
    "year": "2021",
    "genre": "奇幻/冒险",
    "oneLine": "这一代魁拔没有毁天灭地,他只想治好收养自己的瞎眼老奶奶的病。",
    "link": "movie-1145.html",
    "cover": "./95.jpg"
  },
  {
    "title": "春子啊起来吧",
    "region": "日本",
    "type": "电影",
    "year": "2022",
    "genre": "剧情/奇幻",
    "oneLine": "母亲春子沉睡第七年,女儿每日对着她说话,直到某天春子的灵魂化作当地神话中的山女,开始在村里走动。",
    "link": "movie-1146.html",
    "cover": "./96.jpg"
  },
  {
    "title": "玫瑰的棋局",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "剧情,悬疑,都市,女性",
    "oneLine": "五个曾被同一男人伤害的女人,联手布下一盘横跨金融、地产与婚姻的十年棋局。",
    "link": "movie-1147.html",
    "cover": "./97.jpg"
  },
  {
    "title": "猎赝",
    "region": "中国大陆",
    "type": "网剧",
    "year": "2026",
    "genre": "悬疑,犯罪,剧情",
    "oneLine": "天才文物鉴定师被神秘组织要求“猎杀”市面上的顶级赝品,却发现每件赝品背后都藏着一桩真品失踪案。",
    "link": "movie-1148.html",
    "cover": "./98.jpg"
  },
  {
    "title": "古畑任三郎 暂时的分离",
    "region": "日本",
    "type": "特别篇/剧集",
    "year": "2025",
    "genre": "悬疑/犯罪",
    "oneLine": "古畑任三郎最尊敬的恩师被卷入完美谋杀案,而所有证据都指向恩师的女儿,他必须在“正义”与“人情”间做出选择。",
    "link": "movie-1149.html",
    "cover": "./99.jpg"
  },
  {
    "title": "市政大厅",
    "region": "美国",
    "type": "电影",
    "year": "1996",
    "genre": "剧情/惊悚/犯罪",
    "oneLine": "六岁男孩被流弹打死,牵扯出纽约市长、警局与黑帮之间环环相扣的权力黑幕。",
    "link": "movie-1150.html",
    "cover": "./100.jpg"
  },
  {
    "title": "兔子快跑",
    "region": "澳大利亚",
    "type": "电影",
    "year": "2023",
    "genre": "恐怖/悬疑/心理",
    "oneLine": "一个小女孩手里抱着一只死兔子,微笑着对妈妈说:“它让我跑,别让你抓住我。",
    "link": "movie-1151.html",
    "cover": "./101.jpg"
  },
  {
    "title": "向着星辰的长征",
    "region": "中国大陆",
    "type": "电影",
    "year": "2026",
    "genre": "科幻/历史/剧情",
    "oneLine": "1969年,一群中国科学家用算盘敲出了载人航天的绝密计划。",
    "link": "movie-1152.html",
    "cover": "./102.jpg"
  },
  {
    "title": "赛尔号第五季之猎天困兽",
    "region": "中国大陆",
    "type": "动画/季播",
    "year": "2025",
    "genre": "科幻/冒险/儿童",
    "oneLine": "赛尔先锋小队奉命押送一只能够吞噬恒星的太古机械兽,却在中途发现它其实是被冤枉的星域守护者。",
    "link": "movie-1153.html",
    "cover": "./103.jpg"
  },
  {
    "title": "魔术士欧菲流浪之旅圣域篇",
    "region": "日本",
    "type": "剧集",
    "year": "2025",
    "genre": "奇幻,冒险",
    "oneLine": "欧菲为救阿莎莉闯入禁忌圣域,却发现圣域守护者正是当年背叛自己的导师。",
    "link": "movie-1154.html",
    "cover": "./104.jpg"
  },
  {
    "title": "我的情敌女婿",
    "region": "中国香港",
    "type": "电影",
    "year": "2018",
    "genre": "喜剧/爱情",
    "oneLine": "为了娶到女友,他竟然和自己的岳父成了情敌,而岳父的情人竟是他的前任。",
    "link": "movie-1155.html",
    "cover": "./105.jpg"
  },
  {
    "title": "亦敌亦友",
    "region": "英国",
    "type": "剧集",
    "year": "2024",
    "genre": "剧情/悬疑",
    "oneLine": "王牌检察官与天才辩护律师,白天在法庭上拼死对抗,晚上却是交换犯罪线索的匿名网友。",
    "link": "movie-1156.html",
    "cover": "./106.jpg"
  },
  {
    "title": "史酷比:僵尸岛历险记",
    "region": "美国",
    "type": "动画电影",
    "year": "2024",
    "genre": "喜剧/悬疑/冒险",
    "oneLine": "神秘公司收到无人岛求救信号,上岛后发现居民全是爱吃辣椒酱的“丧尸”。",
    "link": "movie-1157.html",
    "cover": "./107.jpg"
  },
  {
    "title": "地窖怪客",
    "region": "美国",
    "type": "电影",
    "year": "1985",
    "genre": "恐怖/喜剧",
    "oneLine": "一个新建购物中心的地下车库挖出了一座十八世纪刑讯地牢,而里面的刽子手还没死。",
    "link": "movie-1158.html",
    "cover": "./108.jpg"
  },
  {
    "title": "帕德玛瓦特",
    "region": "印度",
    "type": "电影",
    "year": "2021",
    "genre": "剧情、历史",
    "oneLine": "在禁止女性读书的小镇,一名寡妇偷偷办起了地下女校,学员却只有她的婆婆和孙女。",
    "link": "movie-1159.html",
    "cover": "./109.jpg"
  },
  {
    "title": "天地拳王",
    "region": "香港",
    "type": "电影",
    "year": "2026",
    "genre": "动作/武侠",
    "oneLine": "被扫地出门的泰拳冠军躲进香港的笼斗场,却被一个老和尚认出他是转世的护法金刚。",
    "link": "movie-1160.html",
    "cover": "./110.jpg"
  },
  {
    "title": "我家有个赵大咪",
    "region": "中国",
    "type": "剧集",
    "year": "2015",
    "genre": "家庭/喜剧",
    "oneLine": "东北彪悍大婶进城做保姆,把一个精英单亲家庭搅得天翻地覆后却治愈了所有人。",
    "link": "movie-1161.html",
    "cover": "./111.jpg"
  },
  {
    "title": "屋大维死了",
    "region": "美国/意大利",
    "type": "电影",
    "year": "2026",
    "genre": "历史/悬疑/黑色幽默",
    "oneLine": "罗马第一公民屋大维被发现死在浴缸里,而七个自称“凶手”的元老在争相认罪,每个人都讲了一个离谱的故事。",
    "link": "movie-1162.html",
    "cover": "./112.jpg"
  },
  {
    "title": "辛巴达:飞天公主与神秘岛",
    "region": "美国",
    "type": "电影",
    "year": "2026",
    "genre": "奇幻冒险",
    "oneLine": "辛巴达的第七次航海,船长变成了他的女儿,他们必须找到“规则之岛”,改写一条会让所有女性消失的古神律法。",
    "link": "movie-1163.html",
    "cover": "./113.jpg"
  },
  {
    "title": "星期三消失了",
    "region": "日本",
    "type": "电影",
    "year": "2022",
    "genre": "悬疑/奇幻",
    "oneLine": "每到星期三,整个城市的所有人都不会记得星期二发生的事,除了那个在精神病院画日历的男人。",
    "link": "movie-1164.html",
    "cover": "./114.jpg"
  },
  {
    "title": "亚利桑那州的马洪尼",
    "region": "美国",
    "type": "电影",
    "year": "2016",
    "genre": "剧情/西部/同性",
    "oneLine": "亚利桑那荒漠中,一个沉默的牛仔爱上了牧场主的儿子,而对方即将迎娶未婚妻。",
    "link": "movie-1165.html",
    "cover": "./115.jpg"
  },
  {
    "title": "续·社长漫游记",
    "region": "韩国",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧,奇幻,冒险",
    "oneLine": "暴躁的集团社长死后不愿投胎,却意外附身到一只有灵性的流浪猫身上,跟着穷画家去旅行。",
    "link": "movie-1166.html",
    "cover": "./116.jpg"
  },
  {
    "title": "国际大缚票",
    "region": "香港",
    "type": "电影",
    "year": "1992",
    "genre": "喜剧,动作,犯罪",
    "oneLine": "四个想当绑匪的废柴,意外绑走了潜伏在香港的国际恐怖组织头目,结果被全球六大情报机构同时盯上。",
    "link": "movie-1167.html",
    "cover": "./117.jpg"
  },
  {
    "title": "致命愿望",
    "region": "中国大陆",
    "type": "网络剧",
    "year": "2021",
    "genre": "悬疑、科幻",
    "oneLine": "一款名为“Wisher”的手机APP可以帮人实现任何愿望,但每实现一个,就要为他人完成一个随机的“致命任务”。",
    "link": "movie-1168.html",
    "cover": "./118.jpg"
  },
  {
    "title": "盲钻",
    "region": "中国大陆",
    "type": "电影",
    "year": "2022",
    "genre": "悬疑/犯罪/剧情",
    "oneLine": "一位盲人调音师在富豪家中意外目睹凶案,看不见的眼睛如何指认真凶?",
    "link": "movie-1169.html",
    "cover": "./119.jpg"
  },
  {
    "title": "分身",
    "region": "日本",
    "type": "剧集",
    "year": "2025",
    "genre": "科幻悬疑",
    "oneLine": "女主在街头偶遇与自己一模一样的女人,两人联手追查“分身计划”,却发现彼此都不是原版。",
    "link": "movie-1170.html",
    "cover": "./120.jpg"
  },
  {
    "title": "希斯特斯兄弟",
    "region": "美国",
    "type": "电影",
    "year": "2018",
    "genre": "西部,剧情",
    "oneLine": "一对臭名昭著的杀手兄弟最后一次执行任务——追杀一个偷了老板“化学洗金法”配方的化学家,但配方能让河水沸腾。",
    "link": "movie-1171.html",
    "cover": "./121.jpg"
  },
  {
    "title": "露营者日记",
    "region": "日本",
    "type": "电影",
    "year": "2023",
    "genre": "剧情,治愈,生活",
    "oneLine": "一位丧偶的中年男人独自踏上露营之旅,在篝火与星空下,用日记写下对亡妻的思念与告别。",
    "link": "movie-1172.html",
    "cover": "./122.jpg"
  },
  {
    "title": "西西里鬼故事",
    "region": "意大利",
    "type": "电影",
    "year": "2025",
    "genre": "恐怖/悬疑/青春",
    "oneLine": "西西里岛小镇每年“鬼节”都会失踪一个少年,今年轮到了露西亚暗恋的男孩,她决定进入禁林找回他。",
    "link": "movie-1173.html",
    "cover": "./123.jpg"
  },
  {
    "title": "逃生摩天楼",
    "region": "美国/韩国",
    "type": "电影",
    "year": "2026",
    "genre": "动作/灾难/惊悚",
    "oneLine": "世界第一高楼突发大火,一位恐高的父亲必须从126楼的餐厅,逃到地面去找他正在做手术的女儿。",
    "link": "movie-1174.html",
    "cover": "./124.jpg"
  },
  {
    "title": "孽海狂澜",
    "region": "中国台湾",
    "type": "剧集",
    "year": "1991",
    "genre": "爱情/历史",
    "oneLine": "日据时期的台湾,茶商千金与抗日义子相爱,大海成了他们唯一的见证与阻隔。",
    "link": "movie-1175.html",
    "cover": "./125.jpg"
  },
  {
    "title": "巴黎的天空",
    "region": "法国",
    "type": "电影",
    "year": "2023",
    "genre": "剧情、文艺、家庭",
    "oneLine": "一位阿尔及利亚老人在巴黎的屋顶上,用画笔对抗即将被拆除的整个街区。",
    "link": "movie-1176.html",
    "cover": "./126.jpg"
  },
  {
    "title": "但丁之手",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "惊悚,奇幻,解谜",
    "oneLine": "钢琴家移植了一双神秘手臂后,竟在梦中看到了地狱的炼狱图,每一根手指都对应一种死法。",
    "link": "movie-1177.html",
    "cover": "./127.jpg"
  },
  {
    "title": "淫缚学艳",
    "region": "日本",
    "type": "电影",
    "year": "2021",
    "genre": "情色/艺术",
    "oneLine": "一位传统绳缚师与一名失语的女插画家之间,通过绳索展开了一场无声的、关于伤痛与治愈的对话。",
    "link": "movie-1178.html",
    "cover": "./128.jpg"
  },
  {
    "title": "勇者赫鲁库",
    "region": "日本",
    "type": "动画",
    "year": "2024",
    "genre": "奇幻,冒险,喜剧",
    "oneLine": "人类世界的勇者击败了魔王,却发现自己被王国背叛,于是去魔族地盘应聘打工人。",
    "link": "movie-1179.html",
    "cover": "./129.jpg"
  },
  {
    "title": "无暇顾爱",
    "region": "韩国",
    "type": "电影",
    "year": "2022",
    "genre": "爱情,剧情",
    "oneLine": "一个只有下班后才有资格恋爱的广告策划,与一个只能在周末约会的医生签订了互不干涉的时间表。",
    "link": "movie-1180.html",
    "cover": "./130.jpg"
  },
  {
    "title": "古屋魅影",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "恐怖/悬疑",
    "oneLine": "自媒体灵探小队闯入百年凶宅直播,却发现宅子里的“鬼”正在保护他们不被更可怕的东西吃掉。",
    "link": "movie-1181.html",
    "cover": "./131.jpg"
  },
  {
    "title": "杨七郎威震神州擂",
    "region": "中国内地",
    "type": "电影",
    "year": "1985",
    "genre": "动作/古装",
    "oneLine": "为救兄长,杨七郎独闯神州擂,以一敌十,却陷入了一场巨大的阴谋。",
    "link": "movie-1182.html",
    "cover": "./132.jpg"
  },
  {
    "title": "美丽见习生",
    "region": "中国",
    "type": "电视剧",
    "year": "2019",
    "genre": "剧情/励志",
    "oneLine": "一个从县城来的包子妹,为了替父还债闯入时尚杂志社,成了魔鬼主编的“美丽见习生”。",
    "link": "movie-1183.html",
    "cover": "./133.jpg"
  },
  {
    "title": "安妮特·泽尔曼的历史",
    "region": "德国",
    "type": "电影",
    "year": "2026",
    "genre": "传记/战争",
    "oneLine": "二战时,德国女摄影师安妮特用相机记录纳粹暴行,却在战后发现自己也是“平庸之恶”的一环。 追随德军拍摄宣传照片的摄影师安妮特,战后整理底片时惊恐地发现,自己拍过的每张“胜利”照片里都藏着一个被掩盖的受害者。",
    "link": "movie-1184.html",
    "cover": "./134.jpg"
  },
  {
    "title": "奥特银河格斗:巨大的阴谋",
    "region": "日本",
    "type": "剧集",
    "year": "2020",
    "genre": "动作,科幻,特摄",
    "oneLine": "究极生命体塔尔塔洛斯穿越时空改写历史,所有奥特战士被卷入一场抹消光之国的阴谋。",
    "link": "movie-1185.html",
    "cover": "./135.jpg"
  },
  {
    "title": "飞女芝芝",
    "region": "中国香港",
    "type": "电影",
    "year": "1993",
    "genre": "动作,爱情",
    "oneLine": "庙街女车神为救欠下巨赌债的父亲,女扮男装参加黑市地下赛车,却爱上了对手。",
    "link": "movie-1186.html",
    "cover": "./136.jpg"
  },
  {
    "title": "替罪羊",
    "region": "英国/美国",
    "type": "电影",
    "year": "2023",
    "genre": "剧情/惊悚",
    "oneLine": "流浪汉意外救下了想自杀的亿万富翁,富翁给了他一张卡:做我的替身,替我承受世人的唾骂。",
    "link": "movie-1187.html",
    "cover": "./137.jpg"
  },
  {
    "title": "百老汇的小鬼",
    "region": "美国",
    "type": "电影",
    "year": "1939",
    "genre": "歌舞、喜剧、家庭",
    "oneLine": "大萧条时期,孤儿院的孩子们溜进百老汇后台,阴差阳错顶替了罢演的童星。",
    "link": "movie-1188.html",
    "cover": "./138.jpg"
  },
  {
    "title": "法外风云粤语",
    "region": "中国香港",
    "type": "剧集",
    "year": "2024",
    "genre": "剧情/律政/动作",
    "oneLine": "一名黑帮律师洗白后成为律政新人,却发现自己最好的朋友是卧底警察。",
    "link": "movie-1189.html",
    "cover": "./139.jpg"
  },
  {
    "title": "放牧人",
    "region": "中国大陆",
    "type": "电影",
    "year": "2029",
    "genre": "剧情/文艺",
    "oneLine": "内蒙草原上最后一位传统牧羊人,为了阻止草场沙化,决定与推土机死磕到底。",
    "link": "movie-1190.html",
    "cover": "./140.jpg"
  },
  {
    "title": "赛尔号第七季之宇宙之眼",
    "region": "中国大陆",
    "type": "动画剧集",
    "year": "2019",
    "genre": "科幻、冒险、儿童",
    "oneLine": "赛尔先锋小队误入“瞳孔星系”,这里每颗星球都是一个巨大生物的细胞,而宇宙之眼正在被唤醒。",
    "link": "movie-1191.html",
    "cover": "./141.jpg"
  },
  {
    "title": "栗色伊拉克",
    "region": "法国/德国",
    "type": "电影",
    "year": "2024",
    "genre": "战争/剧情",
    "oneLine": "一名栗色头发的战地摄影师在伊拉克废墟中,意外拍到了自己失踪多年的弟弟。",
    "link": "movie-1192.html",
    "cover": "./142.jpg"
  },
  {
    "title": "家有囍事2009",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧/爱情",
    "oneLine": "落魄富二代为骗家产雇女友假结婚,结果全家都雇了假亲戚,上演全员戏精大乱斗。",
    "link": "movie-1193.html",
    "cover": "./143.jpg"
  },
  {
    "title": "魔毡",
    "region": "伊朗/法国",
    "type": "电影",
    "year": "2020",
    "genre": "剧情,奇幻",
    "oneLine": "一块家族传承的波斯地毯,每一条丝线都藏着一段被遗忘的家族记忆,只要坐上它,就能看见过去。",
    "link": "movie-1194.html",
    "cover": "./144.jpg"
  },
  {
    "title": "好莱坞以北",
    "region": "加拿大",
    "type": "剧集",
    "year": "2024",
    "genre": "喜剧/剧情",
    "oneLine": "一群在好莱坞混不下去的十八线演员跑到加拿大温尼伯,靠拍“美国大片加拿大平替”勉强维生的荒诞日常。",
    "link": "movie-1195.html",
    "cover": "./145.jpg"
  },
  {
    "title": "家屋风景",
    "region": "法国",
    "type": "电影",
    "year": "2022",
    "genre": "剧情,家庭,文艺",
    "oneLine": "一座即将被拆除的祖宅,让散落在世界各地的四代人重聚于此,在废墟之上,他们重新拼凑起了家的记忆与定义。",
    "link": "movie-1196.html",
    "cover": "./146.jpg"
  },
  {
    "title": "阿达一族2",
    "region": "美国",
    "type": "动画电影",
    "year": "2025",
    "genre": "动画,喜剧",
    "oneLine": "阿达一家去参加“正常家庭”真人秀,为了赢得奖金,他们不得不假装快乐、阳光和热爱运动。",
    "link": "movie-1197.html",
    "cover": "./147.jpg"
  },
  {
    "title": "九九",
    "region": "中国台湾",
    "type": "电影",
    "year": "2025",
    "genre": "剧情家庭",
    "oneLine": "九十九岁的阿嬷只记得乘法表,每忘记一个人就背一遍九九乘法表。",
    "link": "movie-1198.html",
    "cover": "./148.jpg"
  },
  {
    "title": "红楼春怨",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,情色,历史",
    "oneLine": "《红楼梦》原著里从未被写明的夜晚:秦可卿、尤三姐、香菱在贾府阴影下,用身体和智慧完成了对封建礼教最隐秘的反杀。",
    "link": "movie-1199.html",
    "cover": "./149.jpg"
  },
  {
    "title": "烽火边城",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "历史/战争",
    "oneLine": "明朝末年,一座孤立无援的边关小城面对数万铁骑,城中唯一的老兵要用一生经验点燃希望之火。",
    "link": "movie-1200.html",
    "cover": "./150.jpg"
  },
  {
    "title": "异见者",
    "region": "法国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/政治/惊悚",
    "oneLine": "一名法国记者调查2020年贝鲁特港口爆炸时,发现所有线索都指向一个被西方保护的“不可触碰的异见者”。",
    "link": "movie-1201.html",
    "cover": "./1.jpg"
  },
  {
    "title": "西德尼·霍尔",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "文艺悬疑",
    "oneLine": "知名作家隐居小镇,却被人发现他每本书写的都是同一个未破的少女失踪案。",
    "link": "movie-1202.html",
    "cover": "./2.jpg"
  },
  {
    "title": "科利奥兰纳斯",
    "region": "英国",
    "type": "电影",
    "year": "2011",
    "genre": "剧情,战争",
    "oneLine": "罗马最伟大的将军被流放后,投靠敌人杀回罗马,却在城门口被一个老妇人拦下。",
    "link": "movie-1203.html",
    "cover": "./3.jpg"
  },
  {
    "title": "月光武士",
    "region": "日本",
    "type": "电影",
    "year": "2025",
    "genre": "奇幻爱情",
    "oneLine": "一个生活失意的东京女白领,每晚都能在月光下召唤出一个战国时代的落魄武士,武士只为守护她而来。",
    "link": "movie-1204.html",
    "cover": "./4.jpg"
  },
  {
    "title": "三滴血",
    "region": "中国大陆",
    "type": "电影",
    "year": "1960",
    "genre": "戏曲,剧情",
    "oneLine": "糊涂官凭“滴血认亲”判错三桩案子,害得两家人破人亡,最后真相反转,官却升了。",
    "link": "movie-1205.html",
    "cover": "./5.jpg"
  },
  {
    "title": "念情女博士",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "剧情/爱情",
    "oneLine": "一位神经科学女博士研发出了“记忆编辑”技术,却发现自己的初恋被人为删除了。",
    "link": "movie-1206.html",
    "cover": "./6.jpg"
  },
  {
    "title": "我是牧本",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "剧情",
    "oneLine": "市政厅的“孤寡死者送葬专员”牧本,专门负责为无人认领的尸体安排葬礼,而他本人也是一个没有朋友的人。",
    "link": "movie-1207.html",
    "cover": "./7.jpg"
  },
  {
    "title": "大象菩提",
    "region": "泰国/中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/奇幻",
    "oneLine": "一只白象在缅甸寺庙踩死了一个男人,然后走到他的家里,在他儿子的作业本上用鼻子写下了“菩提”二字。",
    "link": "movie-1208.html",
    "cover": "./8.jpg"
  },
  {
    "title": "大块头有大智慧粤语",
    "region": "中国香港",
    "type": "电影",
    "year": "2026",
    "genre": "动作/喜剧/剧情",
    "oneLine": "一个失忆的肌肉壮汉流落深水埗,他随手的“拆楼”行为被街坊当成疯癫,实则每一下都是失传的古拳法。",
    "link": "movie-1209.html",
    "cover": "./9.jpg"
  },
  {
    "title": "女之园",
    "region": "日本",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/历史",
    "oneLine": "二战结束后,日本某地出现了一座“女之园”,里面住着的都是被战争遗弃的女人,她们决定说出那段被禁止的历史。",
    "link": "movie-1210.html",
    "cover": "./10.jpg"
  },
  {
    "title": "恐怖时刻",
    "region": "美国",
    "type": "电视剧",
    "year": "2024",
    "genre": "恐怖/悬疑/惊悚",
    "oneLine": "一档揭秘都市传说的深夜直播节目,在连线最后一位观众时,发现对方正在被“传说”中的怪物真实追杀。",
    "link": "movie-1211.html",
    "cover": "./11.jpg"
  },
  {
    "title": "昨日",
    "region": "韩国",
    "type": "电影",
    "year": "2024",
    "genre": "科幻/剧情",
    "oneLine": "在一个人人可以付费删除昨日记忆的世界,一名女子发现自己每天都在嫁给同一个陌生人。",
    "link": "movie-1212.html",
    "cover": "./12.jpg"
  },
  {
    "title": "神秘慈善家",
    "region": "英国",
    "type": "电影",
    "year": "2018",
    "genre": "剧情,犯罪",
    "oneLine": "一个亿万富豪匿名给贫民窟捐款,但每个收到钱的人,都会莫名地死于意外。",
    "link": "movie-1213.html",
    "cover": "./13.jpg"
  },
  {
    "title": "档案风暴",
    "region": "德国",
    "type": "电影",
    "year": "2026",
    "genre": "悬疑,犯罪",
    "oneLine": "一位老妇人去世后,儿子在清理遗物时发现她是斯塔西线人,而举报对象竟是他自己。",
    "link": "movie-1214.html",
    "cover": "./14.jpg"
  },
  {
    "title": "鼓乐声齐响",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "剧情音乐",
    "oneLine": "叛逆少年拒绝继承鼓乐社,直到他发现父亲失聪多年的秘密。",
    "link": "movie-1215.html",
    "cover": "./15.jpg"
  },
  {
    "title": "最长的决战",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "传记,运动",
    "oneLine": "真实事件改编,两位传奇网球手在一场大满贯赛中鏖战11小时,跨越三天,打到双双呕吐抽筋。",
    "link": "movie-1216.html",
    "cover": "./16.jpg"
  },
  {
    "title": "不怕贼惦记",
    "region": "中国大陆",
    "type": "电影",
    "year": "2011",
    "genre": "喜剧/悬疑/黑色幽默",
    "oneLine": "在无人区的荒废矿坑里,三个笨贼、一对警察和一个疯子守着并不存在的金矿,陷入疯狂的猜忌。",
    "link": "movie-1217.html",
    "cover": "./17.jpg"
  },
  {
    "title": "恋爱中感动禁止",
    "region": "日本",
    "type": "剧集",
    "year": "2025",
    "genre": "爱情/喜剧",
    "oneLine": "一个信奉“感动是恋爱最大毒药”的恋爱博主,签下契约,要谈一场绝对不走心的商业恋爱。",
    "link": "movie-1218.html",
    "cover": "./18.jpg"
  },
  {
    "title": "肢解迷情",
    "region": "香港",
    "type": "电影",
    "year": "2003",
    "genre": "惊悚/爱情",
    "oneLine": "一位孤独的标本师爱上了女警,他唯一的示爱方式,是帮她肢解掉所有追查不到的凶手。",
    "link": "movie-1219.html",
    "cover": "./19.jpg"
  },
  {
    "title": "逗留的爱情",
    "region": "中国台湾",
    "type": "电影",
    "year": "2025",
    "genre": "爱情,奇幻",
    "oneLine": "男人在一家凌晨打烊的咖啡馆里反复度过同一个夜晚,只为留住那个只出现一次的女人。",
    "link": "movie-1220.html",
    "cover": "./20.jpg"
  },
  {
    "title": "世界上最爱我的人",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "家庭/剧情",
    "oneLine": "母亲确诊阿尔茨海默症后,女儿回到老家照顾她,却发现母亲记忆里没有自己。",
    "link": "movie-1221.html",
    "cover": "./21.jpg"
  },
  {
    "title": "他人的悲伤",
    "region": "日本",
    "type": "电影",
    "year": "2023",
    "genre": "剧情",
    "oneLine": "一个能读取他人悲伤记忆的便利店店员,意外发现常客小女孩的悲伤源头竟与自己有关。",
    "link": "movie-1222.html",
    "cover": "./22.jpg"
  },
  {
    "title": "污秽的怪兽",
    "region": "日本",
    "type": "电影",
    "year": "2025",
    "genre": "恐怖/社会",
    "oneLine": "一所中学里,被霸凌者的怨念化作只有加害者能看见的污秽怪兽,开始逐一猎杀。",
    "link": "movie-1223.html",
    "cover": "./23.jpg"
  },
  {
    "title": "血色歌姬",
    "region": "日本",
    "type": "动画剧集",
    "year": "2019",
    "genre": "悬疑奇幻",
    "oneLine": "当红偶像歌姬突然“猝死”舞台,一年后一个声音与她一模一样的神秘新人出现了。",
    "link": "movie-1224.html",
    "cover": "./24.jpg"
  },
  {
    "title": "东京之眼",
    "region": "日本",
    "type": "电影",
    "year": "1998",
    "genre": "剧情,青春,犯罪",
    "oneLine": "一个总在街头涂鸦“看什么看”的神秘少年,手里总握着一把没有弹夹的手枪。",
    "link": "movie-1225.html",
    "cover": "./25.jpg"
  },
  {
    "title": "幸存的生命(理论与实践)",
    "region": "捷克",
    "type": "电影",
    "year": "2021",
    "genre": "剧情/哲学",
    "oneLine": "一名教存在主义哲学的大学教授被诊断出绝症后,决定用一学期的时间教他的学生们如何“正确”地死。",
    "link": "movie-1226.html",
    "cover": "./26.jpg"
  },
  {
    "title": "凤鸣怪谈",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "悬疑/惊悚/民国",
    "oneLine": "民国上海滩,一位留洋归来的法医发现,每一起离奇命案现场,都有一只凤凰形状的哨子声在午夜响起。",
    "link": "movie-1227.html",
    "cover": "./27.jpg"
  },
  {
    "title": "私密背叛",
    "region": "英国",
    "type": "电视剧",
    "year": "2025",
    "genre": "惊悚/心理/剧情",
    "oneLine": "一位妻子在与心理咨询师的对话中,发现丈夫和咨询师早已合谋,而她才是唯一的“病人”。",
    "link": "movie-1228.html",
    "cover": "./28.jpg"
  },
  {
    "title": "审判日-尤斯基兴枪手",
    "region": "芬兰/德国",
    "type": "电影",
    "year": "2025",
    "genre": "历史/战争/惊悚",
    "oneLine": "1997年,尤斯基兴小镇的平静被一名神秘枪手打破,警方发现真相远超想象。",
    "link": "movie-1229.html",
    "cover": "./29.jpg"
  },
  {
    "title": "劲舞飞扬",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,音乐,青春",
    "oneLine": "一个街头舞者为了拯救即将关闭的社区舞社,必须在全球直播的舞蹈大赛中击败冠军。",
    "link": "movie-1230.html",
    "cover": "./30.jpg"
  },
  {
    "title": "谁杀了她丈夫",
    "region": "日本",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑/剧情",
    "oneLine": "贤妻因杀夫受审,六个证人讲述了六个完全不同的丈夫,她到底杀了谁?",
    "link": "movie-1231.html",
    "cover": "./31.jpg"
  },
  {
    "title": "奸待男",
    "region": "韩国",
    "type": "电影",
    "year": "2024",
    "genre": "悬疑/惊悚/犯罪",
    "oneLine": "四名被同一个渣男骗财骗色的女性组成复仇联盟,却发现自己才是渣男设局中的猎物。",
    "link": "movie-1232.html",
    "cover": "./32.jpg"
  },
  {
    "title": "致命意图",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑,惊悚,犯罪",
    "oneLine": "心理侧写师被自己亲手抓捕的连环杀手绑架,被迫玩一场以人质生命为筹码的真相游戏。",
    "link": "movie-1233.html",
    "cover": "./33.jpg"
  },
  {
    "title": "地狱旅程",
    "region": "墨西哥/美国",
    "type": "电影",
    "year": "2026",
    "genre": "心理恐怖/冒险/宗教",
    "oneLine": "一个无神论的毒枭死后被判下地狱,但他贿赂了摆渡人,要求观光一圈后重返人间。",
    "link": "movie-1234.html",
    "cover": "./34.jpg"
  },
  {
    "title": "艳曲情歌",
    "region": "中国台湾",
    "type": "电影",
    "year": "2025",
    "genre": "音乐",
    "oneLine": "一支解散二十年的台语乐队重聚,他们要完成主唱生前未录完的最后一张专辑。",
    "link": "movie-1235.html",
    "cover": "./35.jpg"
  },
  {
    "title": "朦胧的山荷叶",
    "region": "日本",
    "type": "电影",
    "year": "2025",
    "genre": "奇幻,爱情",
    "oneLine": "一位植物学家发现,山荷叶的花瓣遇水会变透明,而服用此花的人,会在流泪时短暂拥有“读心术”。",
    "link": "movie-1236.html",
    "cover": "./36.jpg"
  },
  {
    "title": "灵能百分百",
    "region": "日本",
    "type": "动画",
    "year": "2016",
    "genre": "奇幻,动作,喜剧",
    "oneLine": "拥有毁天灭地超能力却只想当普通人的中学生影山茂夫,和靠诈骗维生的灵能力者师父,一起处理各种灵异事件。",
    "link": "movie-1237.html",
    "cover": "./37.jpg"
  },
  {
    "title": "逃离疯人院",
    "region": "中国大陆",
    "type": "电影",
    "year": "2021",
    "genre": "悬疑",
    "oneLine": "六个人醒来发现被关在废弃精神病院,逃出的唯一线索是“六人中藏着一个真疯子”。",
    "link": "movie-1238.html",
    "cover": "./38.jpg"
  },
  {
    "title": "罪无可赦",
    "region": "中国台湾",
    "type": "电视剧",
    "year": "2024",
    "genre": "悬疑,犯罪",
    "oneLine": "坐了十五年冤狱的男人出狱后,发现真凶竟是当年起诉自己的检察官。",
    "link": "movie-1239.html",
    "cover": "./39.jpg"
  },
  {
    "title": "母亲的乒乓球粤语",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/家庭/运动",
    "oneLine": "为了打开自闭症儿子的心扉,不识字的单亲妈妈决定学习乒乓球,成为他的专属陪练。",
    "link": "movie-1240.html",
    "cover": "./40.jpg"
  },
  {
    "title": "一诺今生",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2026",
    "genre": "剧情/家庭",
    "oneLine": "一句临终托孤,让两个毫无血缘关系的男人被迫成为“父子”,用一生去完成一个约定。",
    "link": "movie-1241.html",
    "cover": "./41.jpg"
  },
  {
    "title": "恋恋星辰",
    "region": "韩国",
    "type": "剧集",
    "year": "2025",
    "genre": "爱情/科幻/奇幻",
    "oneLine": "天文学家女友死于流星雨夜,他发明时间机器却发现每个平行宇宙里,她都不爱他。",
    "link": "movie-1242.html",
    "cover": "./42.jpg"
  },
  {
    "title": "北国英雄",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2018",
    "genre": "战争/历史",
    "oneLine": "1931年东北沦陷后,一个猎户的女儿用祖传的弩机组建女子雪原游击队,成为日军悬赏最高的“白毛鬼”。",
    "link": "movie-1243.html",
    "cover": "./43.jpg"
  },
  {
    "title": "阴阳路九之命转乾坤",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "恐怖/奇幻",
    "oneLine": "风水师为了救回被邪灵勾走的亡妻,使用禁术强行逆转自己和儿子的命格。",
    "link": "movie-1244.html",
    "cover": "./44.jpg"
  },
  {
    "title": "川流2024",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2024",
    "genre": "剧情/悬疑",
    "oneLine": "百年一遇的洪水即将来临,新任水利局长却发现,耗资百亿的防洪大堤内部,填的全是建筑垃圾。",
    "link": "movie-1245.html",
    "cover": "./45.jpg"
  },
  {
    "title": "愤怒红星",
    "region": "俄罗斯",
    "type": "电影",
    "year": "2023",
    "genre": "战争,历史",
    "oneLine": "斯大林格勒战役中,一群女飞行员驾驶着木质战斗机,誓死守卫被围困的祖国。",
    "link": "movie-1246.html",
    "cover": "./46.jpg"
  },
  {
    "title": "三姐妹的故事",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "家庭、剧情、文艺",
    "oneLine": "分居三地二十年的大姐、二姐和小妹,因母亲的一纸“假遗嘱”被迫回到即将拆迁的老屋。",
    "link": "movie-1247.html",
    "cover": "./47.jpg"
  },
  {
    "title": "强盗第七章",
    "region": "德国",
    "type": "电影",
    "year": "2011",
    "genre": "剧情、犯罪、运动",
    "oneLine": "一个患有强迫症的职业马拉松选手,每次抢劫银行前都必须先跑完一个完整的马拉松。",
    "link": "movie-1248.html",
    "cover": "./48.jpg"
  },
  {
    "title": "若草物语",
    "region": "日本",
    "type": "电视剧",
    "year": "2024",
    "genre": "剧情/家庭/治愈",
    "oneLine": "父母意外离世后,性格迥异的四姐妹被迫挤在乡下老宅,重新学习如何成为“家人”。",
    "link": "movie-1249.html",
    "cover": "./49.jpg"
  },
  {
    "title": "别的人",
    "region": "法国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情,家庭",
    "oneLine": "一场葬礼上,死者公开的秘密情人与婚内伴侣相遇,他们发现自己都“不是唯一”的“别的人”。",
    "link": "movie-1250.html",
    "cover": "./50.jpg"
  },
  {
    "title": "伊特鲁里亚面具",
    "region": "意大利",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑,历史,惊悚",
    "oneLine": "考古学家在伊特鲁里亚古墓中发现一副青铜面具,从此每夜梦中被三千年前的祭司“借身”。",
    "link": "movie-1251.html",
    "cover": "./51.jpg"
  },
  {
    "title": "潇洒先生",
    "region": "中国香港",
    "type": "电影",
    "year": "1989",
    "genre": "剧情,家庭",
    "oneLine": "一个吊儿郎当的海员为了养家糊口回到岸上,在鸡飞狗跳的市井生活中重新找回父亲的尊严。",
    "link": "movie-1252.html",
    "cover": "./52.jpg"
  },
  {
    "title": "雪原孤军",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "战争,历史",
    "oneLine": "极度深寒中,一支打散的志愿军小队,必须用敌人的血换取自己的体温。",
    "link": "movie-1253.html",
    "cover": "./53.jpg"
  },
  {
    "title": "福星高照电影版",
    "region": "中国香港",
    "type": "电影",
    "year": "1985",
    "genre": "喜剧/动作/犯罪",
    "oneLine": "五福星为了追回被盗的敦煌国宝,和警察霸王花联手,在东京上演一场鸡飞狗跳的夺宝大战。",
    "link": "movie-1254.html",
    "cover": "./54.jpg"
  },
  {
    "title": "万籁俱寂",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "悬疑/犯罪/剧情",
    "oneLine": "一位失聪的调音师在深夜公寓目睹邻居被杀,凶手却恰恰是唯一愿意学习手语的警官。",
    "link": "movie-1255.html",
    "cover": "./55.jpg"
  },
  {
    "title": "病毒",
    "region": "韩国",
    "type": "电影",
    "year": "2025",
    "genre": "灾难,科幻,惊悚",
    "oneLine": "一种让人类退化成野兽的病毒爆发,母亲发现女儿竟是唯一无症状携带者,全城追杀她们。",
    "link": "movie-1256.html",
    "cover": "./56.jpg"
  },
  {
    "title": "戴勋章的走私犯",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑,犯罪,历史",
    "oneLine": "一枚抗美援朝勋章出现在香港拍卖行,牵出一桩跨越三十年、关于英雄与盗贼的悬案。",
    "link": "movie-1257.html",
    "cover": "./57.jpg"
  },
  {
    "title": "时日回光",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "家庭剧情",
    "oneLine": "癌症晚期的暴躁父亲在弥留之际,每天都能“回光返照”看到过去某一年自己伤害家人的场景。",
    "link": "movie-1258.html",
    "cover": "./58.jpg"
  },
  {
    "title": "踏血寻梅",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/悬疑",
    "oneLine": "一具被完美分割的无名女尸出现在旺角街头,老警察追查三年后发现,凶手一直在帮他买早餐。",
    "link": "movie-1259.html",
    "cover": "./59.jpg"
  },
  {
    "title": "都市惧集",
    "region": "中国台湾",
    "type": "剧集",
    "year": "2023",
    "genre": "恐怖/惊悚",
    "oneLine": "深夜的便利店、无人的电梯、邻居的猫眼......在这座城市里,恐惧就藏在你最熟悉的地方。",
    "link": "movie-1260.html",
    "cover": "./60.jpg"
  },
  {
    "title": "武林:恍魂刀",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "武侠,动作",
    "oneLine": "一把只有招式没有刀谱的失传魔刀重现江湖,七大门派掌门接连暴毙,而最后一个见过刀谱的人是个不会武功的哑巴裁缝。",
    "link": "movie-1261.html",
    "cover": "./61.jpg"
  },
  {
    "title": "金屋三娇",
    "region": "中国",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧,古装,爱情",
    "oneLine": "纨绔少爷娶了三房太太,结果三人都联手设局折磨他。",
    "link": "movie-1262.html",
    "cover": "./62.jpg"
  },
  {
    "title": "我在1949,等你",
    "region": "中国台湾,中国大陆",
    "type": "剧集",
    "year": "2023",
    "genre": "历史,爱情,剧情",
    "oneLine": "2019年的上海姑娘,通过一封寄错地址的信,与1949年困在台北码头的年轻画家,开启了跨越七十年的对话。",
    "link": "movie-1263.html",
    "cover": "./63.jpg"
  },
  {
    "title": "地下陪审团",
    "region": "中国大陆",
    "type": "电影",
    "year": "2026",
    "genre": "犯罪,悬疑,剧情",
    "oneLine": "12个互不相识的人被关进地下密室,每人面前都有一份案卷,他们要决定一个已被定罪的杀人犯是否有罪,投票结果决定他们自己的生死。",
    "link": "movie-1264.html",
    "cover": "./64.jpg"
  },
  {
    "title": "当我们崛起时",
    "region": "美国",
    "type": "剧集",
    "year": "2025",
    "genre": "历史、剧情、运动",
    "oneLine": "从1969年石墙暴动到2015年婚姻平权,四十年间,四个边缘人物用血肉之躯推动了美国民权的巨轮。",
    "link": "movie-1265.html",
    "cover": "./65.jpg"
  },
  {
    "title": "校园英雄队",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧/动作",
    "oneLine": "五个被校园霸凌的高中生决定伪装成超级英雄打击校霸,却意外引来了真正的超级反派。",
    "link": "movie-1266.html",
    "cover": "./66.jpg"
  },
  {
    "title": "反安慰剂",
    "region": "英国/爱尔兰",
    "type": "电影",
    "year": "2022",
    "genre": "心理惊悚、剧情、悬疑",
    "oneLine": "一位时尚设计师被神秘的非洲巫术诅咒,但她的医生丈夫发现:真正杀死她的,是她的“相信”。",
    "link": "movie-1267.html",
    "cover": "./67.jpg"
  },
  {
    "title": "某处,某人",
    "region": "法国",
    "type": "电影",
    "year": "2023",
    "genre": "剧情/爱情",
    "oneLine": "住在巴黎同一栋公寓的男女始终未曾相遇,他们各自养着猫,却都渴望“某处,某人”的爱。",
    "link": "movie-1268.html",
    "cover": "./68.jpg"
  },
  {
    "title": "燃烧吧!篮朋友",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "喜剧,运动,励志",
    "oneLine": "过气男球王为还债男扮女装加入女篮,却因球技太好陷入被表白的爆笑危机。",
    "link": "movie-1269.html",
    "cover": "./69.jpg"
  },
  {
    "title": "爱你那天正下雨",
    "region": "中国台湾",
    "type": "电影",
    "year": "2023",
    "genre": "爱情/文艺",
    "oneLine": "一名失忆的摄影师只记得一个画面:大雨中,一个穿着红裙子的女人在对他笑。",
    "link": "movie-1270.html",
    "cover": "./70.jpg"
  },
  {
    "title": "小人物狂想曲",
    "region": "中国台湾",
    "type": "剧集",
    "year": "2023",
    "genre": "喜剧/生活",
    "oneLine": "一个夜市摆摊的“废柴”大叔,捡到了一本写满“如果人生能重来”的许愿笔记本。",
    "link": "movie-1271.html",
    "cover": "./71.jpg"
  },
  {
    "title": "紧握生命的希望",
    "region": "法国/德国",
    "type": "电影",
    "year": "2026",
    "genre": "剧情,战争,人性",
    "oneLine": "奥斯维辛集中营里,一位前拳击冠军被迫为纳粹表演搏杀,他唯一的信念是让营外的儿子相信父亲还活着。",
    "link": "movie-1272.html",
    "cover": "./72.jpg"
  },
  {
    "title": "工程大麻烦第一季",
    "region": "英国",
    "type": "剧集",
    "year": "2023",
    "genre": "喜剧/职场",
    "oneLine": "一支专接烂尾工程的英国土木团队,每次刚进场就发现图纸比甲方的前男友还离谱。",
    "link": "movie-1273.html",
    "cover": "./73.jpg"
  },
  {
    "title": "异种大海怪",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "科幻/惊悚/灾难",
    "oneLine": "深海钻井平台钻穿了地壳,释放出一只能吞噬塑料并在体内生成致命毒素的远古海怪。",
    "link": "movie-1274.html",
    "cover": "./74.jpg"
  },
  {
    "title": "阿拉斯加日报",
    "region": "美国",
    "type": "电视剧",
    "year": "2020",
    "genre": "剧情/悬疑/惊悚",
    "oneLine": "纽约明星记者因丑闻被贬到阿拉斯加小镇,却意外发现当地频繁的雪崩并非天灾,而是人祸。",
    "link": "movie-1275.html",
    "cover": "./75.jpg"
  },
  {
    "title": "藏春洞",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "悬疑,历史,冒险",
    "oneLine": "民国年间,一个盗墓贼在深山发现一个神秘山洞,洞里藏的不是金银,而是活了三百年的守洞人和一个被缝合的真相。",
    "link": "movie-1276.html",
    "cover": "./76.jpg"
  },
  {
    "title": "都市牛郎",
    "region": "美国",
    "type": "电影",
    "year": "1980",
    "genre": "剧情/爱情/音乐",
    "oneLine": "一个厌倦了工厂流水线的德州青年,将人生的全部赌注压在“骑机械公牛”比赛上,只为赢得心上人的芳心。",
    "link": "movie-1277.html",
    "cover": "./77.jpg"
  },
  {
    "title": "女神蒙上眼",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "悬疑,犯罪",
    "oneLine": "失明的天才心理侧写师,仅凭其他感官帮助警方破案,却发现自己正陷入凶手为她量身定制的迷宫。",
    "link": "movie-1278.html",
    "cover": "./78.jpg"
  },
  {
    "title": "女生万岁第二季",
    "region": "日本",
    "type": "动画剧集",
    "year": "2024",
    "genre": "校园/喜剧/青春",
    "oneLine": "高中最后一个夏天,平凡女主意外被选为校园祭执行主席,与死对头联手拯救百年传统。",
    "link": "movie-1279.html",
    "cover": "./79.jpg"
  },
  {
    "title": "无情世家",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "年代/家族/悬疑",
    "oneLine": "家族灭门案十年后,失踪的长女突然归来,却带着给每位亲人定制的葬礼请柬。",
    "link": "movie-1280.html",
    "cover": "./80.jpg"
  },
  {
    "title": "登陆月球",
    "region": "美国",
    "type": "电影",
    "year": "2020",
    "genre": "科幻,剧情",
    "oneLine": "一份据称是真实的“阿波罗登月”未剪辑母带被发现,里面记录的并非荣耀,而是一场精心策划的谋杀。",
    "link": "movie-1281.html",
    "cover": "./81.jpg"
  },
  {
    "title": "无尽的河流",
    "region": "法国/德国",
    "type": "电影",
    "year": "2019",
    "genre": "剧情/悬疑/文艺",
    "oneLine": "一个失忆的男人顺着一条不知名的河流漂流,岸上每隔一段就有一个认识他但都不愿说真话的人。",
    "link": "movie-1282.html",
    "cover": "./82.jpg"
  },
  {
    "title": "苍蓝乌尔",
    "region": "日本",
    "type": "动画电影",
    "year": "2025",
    "genre": "奇幻/冒险/蒸汽朋克",
    "oneLine": "在巨神兽尸骸构成的浮空大陆上,一个驾驶破烂机甲的少年,发誓要找到传说中的“活水”来复活他机械心脏的母亲。",
    "link": "movie-1283.html",
    "cover": "./83.jpg"
  },
  {
    "title": "鬼讯号2:灵异透视",
    "region": "美国",
    "type": "电影",
    "year": "2010",
    "genre": "恐怖",
    "oneLine": "一位盲人灵媒接受眼角膜移植后,竟然通过新眼睛看到了亡者生前的最后惨状。",
    "link": "movie-1284.html",
    "cover": "./84.jpg"
  },
  {
    "title": "飞狼第一季",
    "region": "美国",
    "type": "电视剧",
    "year": "2024",
    "genre": "动作,冒险",
    "oneLine": "经典剧集重启,一架拥有超级AI的武装直升机,搭档一名叛逆飞行员。",
    "link": "movie-1285.html",
    "cover": "./85.jpg"
  },
  {
    "title": "2024北京卫视跨年晚会",
    "region": "中国大陆",
    "type": "综艺/晚会",
    "year": "2024",
    "genre": "音乐/歌舞/综艺",
    "oneLine": "四个半小时的视听盛宴,四代歌手同台,在冰立方上演了一场致敬北京冬奥精神的冰雪奇缘。",
    "link": "movie-1286.html",
    "cover": "./86.jpg"
  },
  {
    "title": "光环:夜幕",
    "region": "美国",
    "type": "剧集",
    "year": "2024",
    "genre": "动作/科幻",
    "oneLine": "光环阵列被激活前夕,一名失去信仰的斯巴坦战士发现星盟内部竟有一支想要停战的分裂势力。",
    "link": "movie-1287.html",
    "cover": "./87.jpg"
  },
  {
    "title": "各自孤独的美食家",
    "region": "日本",
    "type": "剧集",
    "year": "2025",
    "genre": "剧情/治愈",
    "oneLine": "十位身处不同城市的孤独者,在深夜寻找抚慰灵魂的专属美食。",
    "link": "movie-1288.html",
    "cover": "./88.jpg"
  },
  {
    "title": "英法情人",
    "region": "英国/法国",
    "type": "电影",
    "year": "2026",
    "genre": "爱情/历史/战争",
    "oneLine": "二战期间,英国女间谍与法国抵抗运动领袖相爱,但她不知道对方其实是双重间谍,正将她推向死亡陷阱。",
    "link": "movie-1289.html",
    "cover": "./89.jpg"
  },
  {
    "title": "大力士",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "动作,喜剧",
    "oneLine": "一个在工地上搬砖的力工因为力气太大被省队教练看中,练了三个月举重就去参加全运会,还差点破了世界纪录。",
    "link": "movie-1290.html",
    "cover": "./90.jpg"
  },
  {
    "title": "我等行过阿特拉斯的幽谷",
    "region": "台湾",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/悬疑",
    "oneLine": "一名心理医生卧底进入阿特拉斯邪教,却发现教主使用的洗脑技术,正是自己失传多年的博士论文。",
    "link": "movie-1291.html",
    "cover": "./91.jpg"
  },
  {
    "title": "警中警2",
    "region": "中国",
    "type": "剧集",
    "year": "2023",
    "genre": "悬疑,犯罪",
    "oneLine": "省厅督察处长空降黑河市,调查缉毒队长离奇死亡案,却发现整个警队人人都有秘密。",
    "link": "movie-1292.html",
    "cover": "./92.jpg"
  },
  {
    "title": "钗光剑影",
    "region": "中国香港",
    "type": "电影",
    "year": "2026",
    "genre": "武侠、悬疑、爱情",
    "oneLine": "青楼头牌与冷面刺客共用一张脸,当她们开始交换身份,整个江湖的暗杀名单都乱了。",
    "link": "movie-1293.html",
    "cover": "./93.jpg"
  },
  {
    "title": "不信神的女子",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "西部剧情",
    "oneLine": "19世纪西部,一个被教会驱逐的无神论女子,成了小镇唯一的“驱魔人”。",
    "link": "movie-1294.html",
    "cover": "./94.jpg"
  },
  {
    "title": "小院",
    "region": "中国大陆",
    "type": "电影",
    "year": "2021",
    "genre": "剧情,文艺",
    "oneLine": "北京胡同里的一座小院即将拆迁,几户老邻居在离别前,各自揭开了深藏几十年的秘密与遗憾。",
    "link": "movie-1295.html",
    "cover": "./95.jpg"
  },
  {
    "title": "铁汉尤物",
    "region": "美国",
    "type": "电影",
    "year": "2017",
    "genre": "动作,喜剧,犯罪",
    "oneLine": "浑身肌肉的FBI硬汉为追查钻石大盗,被迫扮成变装皇后潜入选美比赛。",
    "link": "movie-1296.html",
    "cover": "./96.jpg"
  },
  {
    "title": "危机中的年轻人",
    "region": "英国",
    "type": "剧集",
    "year": "2024",
    "genre": "剧情/青春/社会",
    "oneLine": "五个伦敦合租的90后,分别遭遇裁员、绝症、驱逐和意外怀孕,而他们的房东是AI。",
    "link": "movie-1297.html",
    "cover": "./97.jpg"
  },
  {
    "title": "死亡低语",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "恐怖,惊悚",
    "oneLine": "失聪的心理治疗师发现,她能“看见”将死之人发出的次声波频率。",
    "link": "movie-1298.html",
    "cover": "./98.jpg"
  },
  {
    "title": "对我青春的呼唤",
    "region": "中国",
    "type": "电视剧",
    "year": "2024",
    "genre": "青春/校园/怀旧",
    "oneLine": "中年失意的建筑师意外收到一盘1998年的旧磁带,竟能与过去的自己跨时空通话。",
    "link": "movie-1299.html",
    "cover": "./99.jpg"
  },
  {
    "title": "铁血男儿夏明翰",
    "region": "中国大陆",
    "type": "电影",
    "year": "2022",
    "genre": "历史,战争,传记",
    "oneLine": "聚焦夏明翰生命最后两年的信仰之争,揭秘“砍头不要紧,只要主义真”背后的情感抉择。",
    "link": "movie-1300.html",
    "cover": "./100.jpg"
  },
  {
    "title": "爱情百态",
    "region": "法国",
    "type": "剧集",
    "year": "2024",
    "genre": "爱情/喜剧",
    "oneLine": "在巴黎圣马丁运河畔的一间咖啡馆里,每一杯咖啡都见证了一段千奇百怪的爱情,从初恋到黄昏恋,从同性到忘年交。",
    "link": "movie-1301.html",
    "cover": "./101.jpg"
  },
  {
    "title": "致命时刻",
    "region": "中国香港",
    "type": "电影",
    "year": "2026",
    "genre": "犯罪,惊悚,动作",
    "oneLine": "一名被停职的谈判专家,必须在60分钟内从自己女儿所在的银行里救出人质,而劫匪要求谈判的人正是他自己。",
    "link": "movie-1302.html",
    "cover": "./102.jpg"
  },
  {
    "title": "行尸之惧第七季",
    "region": "美国",
    "type": "剧集",
    "year": "2021",
    "genre": "恐怖,灾难,生存",
    "oneLine": "核爆后的废土上,幸存者们长出第二层皮肤,而死尸开始进化出微弱智慧。",
    "link": "movie-1303.html",
    "cover": "./103.jpg"
  },
  {
    "title": "命定伴侣",
    "region": "韩国",
    "type": "电视剧",
    "year": "2024",
    "genre": "科幻,爱情,悬疑",
    "oneLine": "在由政府按基因匹配婚姻的未来,三个“错误匹配”的人掀翻了系统。",
    "link": "movie-1304.html",
    "cover": "./104.jpg"
  },
  {
    "title": "多罗罗2019",
    "region": "日本",
    "type": "电影",
    "year": "2019",
    "genre": "动作,奇幻,古装",
    "oneLine": "百鬼丸为夺回被魔神吞噬的身体,与少年多罗罗在魑魅魍魉横行的战国展开血战。",
    "link": "movie-1305.html",
    "cover": "./105.jpg"
  },
  {
    "title": "怪物就在我们之间",
    "region": "韩国",
    "type": "剧集",
    "year": "2024",
    "genre": "悬疑,惊悚,社会",
    "oneLine": "首尔一高档小区频现“怪物”目击报告,保安队长调查后发现,真正的怪物是小区里的每一个人。",
    "link": "movie-1306.html",
    "cover": "./106.jpg"
  },
  {
    "title": "爱情的诞生",
    "region": "法国/意大利",
    "type": "电影",
    "year": "1993",
    "genre": "爱情,剧情,艺术",
    "oneLine": "一个信奉不婚主义的编剧与一个即将结婚的女演员,在罗马的街头辩论爱情是否存在。",
    "link": "movie-1307.html",
    "cover": "./107.jpg"
  },
  {
    "title": "创圣的大天使",
    "region": "日本",
    "type": "TV动画",
    "year": "2005",
    "genre": "科幻,机战,热血",
    "oneLine": "一万两千年前的背叛与爱情,让三名年轻驾驶员的合体技能够毁灭或拯救世界。",
    "link": "movie-1308.html",
    "cover": "./108.jpg"
  },
  {
    "title": "八四年夏天",
    "region": "美国",
    "type": "电影",
    "year": "2018",
    "genre": "恐怖悬疑",
    "oneLine": "1984年夏天,四个男孩怀疑隔壁的独居警察就是连环杀手,开始了危险的监视游戏。",
    "link": "movie-1309.html",
    "cover": "./109.jpg"
  },
  {
    "title": "水晶眼",
    "region": "英国/加拿大",
    "type": "电视剧",
    "year": "2026",
    "genre": "科幻/悬疑/刑侦",
    "oneLine": "一位探员移植了一双能看到“犯罪前15秒”影像的水晶义眼,但他发现预言中的受害者都是自己的同事。",
    "link": "movie-1310.html",
    "cover": "./110.jpg"
  },
  {
    "title": "阴影之线",
    "region": "德国/波兰",
    "type": "电影",
    "year": "2023",
    "genre": "惊悚/剧情/历史",
    "oneLine": "1980年代东德一名斯塔西监听员发现自己监听的家庭,正是冷战前夕叛逃西方的亲弟弟。",
    "link": "movie-1311.html",
    "cover": "./111.jpg"
  },
  {
    "title": "夺爱之冬",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2018",
    "genre": "爱情/都市",
    "oneLine": "为了拯救白血病弟弟,姐姐被迫嫁给仇人之子,却发现骨髓匹配者正是丈夫的初恋女友。",
    "link": "movie-1312.html",
    "cover": "./112.jpg"
  },
  {
    "title": "售货员",
    "region": "日本",
    "type": "电影",
    "year": "2023",
    "genre": "剧情,惊悚,心理",
    "oneLine": "百货商场金牌售货员永远微笑服务,直到这天,她的嘴角开始不受控制地流血。",
    "link": "movie-1313.html",
    "cover": "./113.jpg"
  },
  {
    "title": "为了新中国前进",
    "region": "中国大陆",
    "type": "电影",
    "year": "2010",
    "genre": "历史,战争,剧情",
    "oneLine": "这是一个关于董存瑞的故事,但不是英雄传奇,而是一个普通农村少年如何理解了“牺牲”二字。",
    "link": "movie-1314.html",
    "cover": "./114.jpg"
  },
  {
    "title": "恋爱研究所",
    "region": "日本",
    "type": "剧集",
    "year": "2022",
    "genre": "喜剧,爱情,校园",
    "oneLine": "五个从来没谈过恋爱的书呆子成立了“恋爱研究所”,企图用科学方法攻克恋爱难题,结果把校园搞得鸡飞狗跳。",
    "link": "movie-1315.html",
    "cover": "./115.jpg"
  },
  {
    "title": "她们的名字叫红",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "剧情,女性",
    "oneLine": "一个村子里有三个叫“红”的女人——一个被家暴、一个等丈夫归来、一个准备逃婚。",
    "link": "movie-1316.html",
    "cover": "./116.jpg"
  },
  {
    "title": "哈瓦那的吸血鬼",
    "region": "古巴,西班牙",
    "type": "电影",
    "year": "2024",
    "genre": "恐怖,奇幻",
    "oneLine": "1958年哈瓦那,一个热爱爵士乐的古老吸血鬼,不得不在卡斯特罗的游击队与巴蒂斯塔的军阀之间选择“投靠”哪一方。",
    "link": "movie-1317.html",
    "cover": "./117.jpg"
  },
  {
    "title": "怪奇物语第二季",
    "region": "美国",
    "type": "剧集",
    "year": "2017",
    "genre": "科幻,悬疑,恐怖",
    "oneLine": "威尔获救一年后,小镇再次出现异象,而这次巨兽将从小11的旧伤疤里钻出来。",
    "link": "movie-1318.html",
    "cover": "./118.jpg"
  },
  {
    "title": "无瑕修女",
    "region": "西班牙/墨西哥",
    "type": "电影",
    "year": "2026",
    "genre": "恐怖、悬疑、剧情",
    "oneLine": "一位无神论的犯罪心理学家为了研究狂信徒,假扮修女潜入修道院,却发现这里的修女都没有影子。",
    "link": "movie-1319.html",
    "cover": "./119.jpg"
  },
  {
    "title": "正义小包公",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2025",
    "genre": "古装,悬疑",
    "oneLine": "少年包拯还没当官,就被卷进了一桩“闹鬼”案,死者全是说他是“青天”的人。",
    "link": "movie-1320.html",
    "cover": "./120.jpg"
  },
  {
    "title": "回到黑暗",
    "region": "英国",
    "type": "电影",
    "year": "2026",
    "genre": "音乐/传记/剧情",
    "oneLine": "聚焦艾米·怀恩豪斯最后五年,从《Back to Black》的全球爆红到27岁陨落,是谁一步步把她推回了黑暗?",
    "link": "movie-1321.html",
    "cover": "./121.jpg"
  },
  {
    "title": "期待幸福",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "剧情/家庭/伦理",
    "oneLine": "贫困农村母亲为了给儿子娶媳妇,答应替城里不能生育的夫妻当代孕妈妈,却发现对方竟是失散多年的女儿。",
    "link": "movie-1322.html",
    "cover": "./122.jpg"
  },
  {
    "title": "黑光行动",
    "region": "英国/德国",
    "type": "剧集",
    "year": "2025",
    "genre": "动作/谍战",
    "oneLine": "一名失忆的特工醒来发现自己的脸已被全球通缉,连影子组织都想除掉他。",
    "link": "movie-1323.html",
    "cover": "./123.jpg"
  },
  {
    "title": "罗马:幕后纪实",
    "region": "意大利",
    "type": "纪录剧集",
    "year": "2025",
    "genre": "纪录片",
    "oneLine": "深入费里尼的梦境片场,揭秘意大利电影黄金时代那些“不可能”的镜头是如何拍成的。",
    "link": "movie-1324.html",
    "cover": "./124.jpg"
  },
  {
    "title": "榆木湖边的房子",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "悬疑/惊悚",
    "oneLine": "一个女人在榆木湖边醒来,失去了全部记忆,而身边是一具和她长得一模一样的尸体。",
    "link": "movie-1325.html",
    "cover": "./125.jpg"
  },
  {
    "title": "住宿加早餐旅馆",
    "region": "英国",
    "type": "剧集",
    "year": "2024",
    "genre": "喜剧/悬疑",
    "oneLine": "一家偏远的B&B旅馆,每周都会有一名房客离奇死亡,而老板娘和她的古怪家人们似乎都在隐瞒什么。",
    "link": "movie-1326.html",
    "cover": "./126.jpg"
  },
  {
    "title": "阿尔迪克",
    "region": "哈萨克斯坦",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/西部",
    "oneLine": "苏联解体后,一名哈萨克老兵骑着骆驼穿越草原,只为把战友的骨灰送回他的村庄。",
    "link": "movie-1327.html",
    "cover": "./127.jpg"
  },
  {
    "title": "烟变奏之吐尽心中情",
    "region": "中国香港",
    "type": "电影",
    "year": "2023",
    "genre": "剧情,音乐",
    "oneLine": "香港禁烟令实施前夜,五个素不相识的女人在同一家便利店的抽烟区,用一根烟的时间交换了彼此最深的秘密。",
    "link": "movie-1328.html",
    "cover": "./128.jpg"
  },
  {
    "title": "我的英雄学院第六季",
    "region": "日本",
    "type": "动画剧集",
    "year": "2024",
    "genre": "热血,动作,奇幻,少年",
    "oneLine": "超常解放战线全面开战,职业英雄死伤惨重,出久与爆豪等人被迫直面“人人皆为英雄”理想背后的残酷代价。",
    "link": "movie-1329.html",
    "cover": "./129.jpg"
  },
  {
    "title": "飞行夜女巫",
    "region": "俄罗斯",
    "type": "剧集",
    "year": "2025",
    "genre": "战争/剧情/女性",
    "oneLine": "二战苏联最精锐的女性夜间轰炸机中队,驾驶破木飞机,投下改变战局的炸弹。",
    "link": "movie-1330.html",
    "cover": "./130.jpg"
  },
  {
    "title": "守岛人",
    "region": "中国",
    "type": "电影",
    "year": "2020",
    "genre": "剧情",
    "oneLine": "台风夜,老守岛人病倒,叛逆儿子必须在失联孤岛上独自扛起灯塔。",
    "link": "movie-1331.html",
    "cover": "./131.jpg"
  },
  {
    "title": "不良行为第一季",
    "region": "英国",
    "type": "剧集",
    "year": "2020",
    "genre": "剧情/校园",
    "oneLine": "全英最顶级寄宿学校内,五个拿奖学金的贫困生秘密组成了一个“搞垮贵族”的地下组织。",
    "link": "movie-1332.html",
    "cover": "./132.jpg"
  },
  {
    "title": "魔鬼大玩家",
    "region": "美国",
    "type": "剧集",
    "year": "2024",
    "genre": "惊悚/恐怖/游戏",
    "oneLine": "一款神秘游戏上线后,玩家在现实中陆续惨死,只有通关才能活着退出。",
    "link": "movie-1333.html",
    "cover": "./133.jpg"
  },
  {
    "title": "哥斯拉对金刚",
    "region": "日本",
    "type": "电影",
    "year": "2023",
    "genre": "动作、科幻、惊悚",
    "oneLine": "远古壁画预言:哥斯拉与金刚必有一死,而败者的力量将唤醒地心恶魔。",
    "link": "movie-1334.html",
    "cover": "./134.jpg"
  },
  {
    "title": "有个地方叫马兰",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2023",
    "genre": "剧情/历史/年代",
    "oneLine": "透过一个孩子的眼睛,看中国核试验基地“马兰”里那些隐姓埋名的科学家与军人。",
    "link": "movie-1335.html",
    "cover": "./135.jpg"
  },
  {
    "title": "生存欲望",
    "region": "韩国",
    "type": "电影",
    "year": "2022",
    "genre": "灾难惊悚",
    "oneLine": "七人因飞机失事困于荒岛,却发现岛上早有新鲜食物与一具写满数字的尸体。",
    "link": "movie-1336.html",
    "cover": "./136.jpg"
  },
  {
    "title": "甜米奇竞选总统",
    "region": "美国",
    "type": "剧集",
    "year": "2024",
    "genre": "喜剧/政治",
    "oneLine": "迪士尼吉祥物“米奇”被推举为第三方总统候选人,而背后操控它的竟是一群失控的算法工程师。",
    "link": "movie-1337.html",
    "cover": "./137.jpg"
  },
  {
    "title": "莲花闹海棠",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2014",
    "genre": "剧情/乡村",
    "oneLine": "重庆山村,脾气火爆的川剧“海棠花”传人与海归村主任,为了振兴乡村,不得不联手演一出大戏。",
    "link": "movie-1338.html",
    "cover": "./138.jpg"
  },
  {
    "title": "神医九小姐",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2025",
    "genre": "剧情",
    "oneLine": "被灭门的太医之女隐姓埋名,用一根银针在青楼里治好太子顽疾,却发现仇人的脸和自己一模一样。",
    "link": "movie-1339.html",
    "cover": "./139.jpg"
  },
  {
    "title": "丹麦女孩",
    "region": "丹麦",
    "type": "电影",
    "year": "2026",
    "genre": "剧情/传记",
    "oneLine": "上世纪六十年代的哥本哈根,一名男扮女装的画家在保守社会中追逐真实自我。",
    "link": "movie-1340.html",
    "cover": "./140.jpg"
  },
  {
    "title": "双响炮",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "动作/喜剧",
    "oneLine": "两个退休杀手为了争抢孙女的抚养权,重出江湖抢同一单活儿,却不知对方就是死对头。",
    "link": "movie-1341.html",
    "cover": "./141.jpg"
  },
  {
    "title": "敌对分子",
    "region": "美国",
    "type": "电影",
    "year": "2023",
    "genre": "剧情,西部,战争",
    "oneLine": "一个北方上尉被迫护送曾杀死他战友的印第安酋长返乡,穿越1000英里敌占区。",
    "link": "movie-1342.html",
    "cover": "./142.jpg"
  },
  {
    "title": "东海人鱼传2",
    "region": "中国大陆",
    "type": "网络电影",
    "year": "2025",
    "genre": "奇幻,冒险",
    "oneLine": "上一部三十年后,老去的鲛人与人类猎人的女儿,为了拯救南海,再次潜入东海龙宫废墟。",
    "link": "movie-1343.html",
    "cover": "./143.jpg"
  },
  {
    "title": "东北警察故事",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2026",
    "genre": "刑侦/犯罪",
    "oneLine": "铁西区老派出所里,三个性格迥异的警察在三十天内接手三起看似无关、实则同源的离奇命案。",
    "link": "movie-1344.html",
    "cover": "./144.jpg"
  },
  {
    "title": "美国派:索爱天书",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "喜剧/青春",
    "oneLine": "一群高中生找到了一本二十年前的“索爱秘籍”,却发现作者是学校里最受欢迎的清洁工。",
    "link": "movie-1345.html",
    "cover": "./145.jpg"
  },
  {
    "title": "火辣辣的春情",
    "region": "意大利",
    "type": "电影",
    "year": "1976",
    "genre": "情色/剧情",
    "oneLine": "十七岁的少年在炎热的地中海小岛上,被新来的少妇点燃了压抑已久的原始欲望。",
    "link": "movie-1346.html",
    "cover": "./146.jpg"
  },
  {
    "title": "湿油漆",
    "region": "中国",
    "type": "电影",
    "year": "2024",
    "genre": "犯罪/悬疑/黑色幽默",
    "oneLine": "笨贼团伙潜入美术馆盗窃名画,却集体被展厅里一块“湿油漆,勿触碰”的警示牌困了一整夜。",
    "link": "movie-1347.html",
    "cover": "./147.jpg"
  },
  {
    "title": "马失前蹄",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "古装喜剧",
    "oneLine": "一个偏远驿站的废柴驿卒,误将“八百里加急”送成了隔壁大婶的腊肉包裹。",
    "link": "movie-1348.html",
    "cover": "./148.jpg"
  },
  {
    "title": "领袖水准",
    "region": "美国",
    "type": "电影",
    "year": "2020",
    "genre": "动作,科幻",
    "oneLine": "如果每天醒来都是同一天,你会疯掉,还是会成为战神?",
    "link": "movie-1349.html",
    "cover": "./149.jpg"
  },
  {
    "title": "玛丽娅的画像",
    "region": "法国",
    "type": "电影",
    "year": "2023",
    "genre": "剧情/悬疑",
    "oneLine": "一幅神秘画像中的玛丽娅突然在现实中失踪,她的女儿必须通过画中的线索找到真相。",
    "link": "movie-1350.html",
    "cover": "./150.jpg"
  },
  {
    "title": "女高音们",
    "region": "韩国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情,音乐",
    "oneLine": "一群被主流声乐界淘汰的中年妇女组建成野鸡合唱团,冲击全国大赛。",
    "link": "movie-1351.html",
    "cover": "./1.jpg"
  },
  {
    "title": "古堡惊眸",
    "region": "西班牙",
    "type": "电影",
    "year": "2007",
    "genre": "恐怖,悬疑,超自然",
    "oneLine": "一名失明女子在接受眼角膜移植后,看见了一座从未去过的古堡里的谋杀。",
    "link": "movie-1352.html",
    "cover": "./2.jpg"
  },
  {
    "title": "快活林",
    "region": "中国大陆",
    "type": "电影",
    "year": "2020",
    "genre": "武侠,动作",
    "oneLine": "武松大闹飞云浦后,在快活林酒家与蒋门神上演生死对决。",
    "link": "movie-1353.html",
    "cover": "./3.jpg"
  },
  {
    "title": "心霊内科医稲生知性",
    "region": "日本",
    "type": "剧集",
    "year": "2018",
    "genre": "恐怖/医疗",
    "oneLine": "一个精神科医生坚称所有鬼魂都是脑内病变,直到他在病人的MRI片子上看见了一张不属于任何活人的脸。",
    "link": "movie-1354.html",
    "cover": "./4.jpg"
  },
  {
    "title": "菠萝蜜之谜",
    "region": "新加坡/马来西亚",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑,家庭",
    "oneLine": "奶奶临终前指着一棵菠萝蜜树说“真相在果里”,孙子剖开后发现了一颗头骨。",
    "link": "movie-1355.html",
    "cover": "./5.jpg"
  },
  {
    "title": "大唐歌飞",
    "region": "中国",
    "type": "电视剧",
    "year": "2025",
    "genre": "历史,音乐,剧情",
    "oneLine": "三位身处大唐乐籍的女性,用歌声与诗词在男权社会的缝隙中凿开一道光。",
    "link": "movie-1356.html",
    "cover": "./6.jpg"
  },
  {
    "title": "在13000英尺高的安妮",
    "region": "加拿大",
    "type": "电影",
    "year": "2025",
    "genre": "剧情、冒险、心理",
    "oneLine": "患有恐高症和广场恐惧症的安妮,被困在了一座13000英尺高山顶的灯塔瞭望台,暴风雪即将来临。",
    "link": "movie-1357.html",
    "cover": "./7.jpg"
  },
  {
    "title": "米奇与魔豆",
    "region": "美国",
    "type": "动画",
    "year": "1947",
    "genre": "家庭/奇幻/音乐剧",
    "oneLine": "米奇用一头牛换来三颗魔豆,豆茎通向巨人的天空城堡。",
    "link": "movie-1358.html",
    "cover": "./8.jpg"
  },
  {
    "title": "暴力监狱第二季",
    "region": "美国",
    "type": "剧集",
    "year": "2025",
    "genre": "动作",
    "oneLine": "上一季炸毁监狱的主角被关进地下第13层,却发现整座监狱是漂浮在公海的巨型移动堡垒。",
    "link": "movie-1359.html",
    "cover": "./9.jpg"
  },
  {
    "title": "香港也疯狂",
    "region": "中国香港",
    "type": "电影",
    "year": "1993",
    "genre": "喜剧,动作",
    "oneLine": "一个非洲部落王子、一个美国FBI菜鸟和一个本地茶餐厅伙计,在香港被误认为是同一名国际大盗。",
    "link": "movie-1360.html",
    "cover": "./10.jpg"
  },
  {
    "title": "那年那兔那些事第五季",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2023",
    "genre": "动画,历史",
    "oneLine": "种花家的兔子们在新世纪面对技术封锁与挑战,继续用热血与智慧建设家园。",
    "link": "movie-1361.html",
    "cover": "./11.jpg"
  },
  {
    "title": "邮船巨劫案",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "犯罪,动作",
    "oneLine": "一艘横跨太平洋的豪华邮轮上,两拨互不知情的劫匪同时选中了同一个金库。",
    "link": "movie-1362.html",
    "cover": "./12.jpg"
  },
  {
    "title": "飙速宅男第三季",
    "region": "日本",
    "type": "剧集/动画",
    "year": "2017",
    "genre": "运动/热血/竞技",
    "oneLine": "总北高中的新老交替阵痛期,主角小野田坂道从“爬坡 specialist”被迫转型为全能领骑。",
    "link": "movie-1363.html",
    "cover": "./13.jpg"
  },
  {
    "title": "弑乐园",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "动作,科幻,惊悚",
    "oneLine": "为了给女儿治病,过气拳王签下生死状,进入富人的杀戮游戏乐园,却发现猎物只有他自己。",
    "link": "movie-1364.html",
    "cover": "./14.jpg"
  },
  {
    "title": "使徒行者2:谍影行动",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "动作,犯罪,悬疑",
    "oneLine": "老牌卧底重出江湖,却发现警队早已被敌人渗透。",
    "link": "movie-1365.html",
    "cover": "./15.jpg"
  },
  {
    "title": "肖劲光大将",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2023",
    "genre": "传记/历史/战争",
    "oneLine": "从北伐到新中国海军奠基,全景展现肖劲光大将“旱鸭子”变“海军司令”的传奇一生。",
    "link": "movie-1366.html",
    "cover": "./16.jpg"
  },
  {
    "title": "少年师爷之公祭大禹",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "动画,历史",
    "oneLine": "少年师爷小师爷在公祭大禹典礼前夕,发现有人企图破坏千年祭器,他必须用智慧揭开幕后黑手。",
    "link": "movie-1367.html",
    "cover": "./17.jpg"
  },
  {
    "title": "乘风破浪的黑哥哥",
    "region": "美国",
    "type": "电影",
    "year": "2021",
    "genre": "喜剧/运动",
    "oneLine": "一个生活在底特律的黑人混混,阴差阳错成为了美国国家女子花式划船队的教练。",
    "link": "movie-1368.html",
    "cover": "./18.jpg"
  },
  {
    "title": "愿此刻永恒",
    "region": "日本",
    "type": "动画",
    "year": "2003",
    "genre": "爱情/催泪",
    "oneLine": "青梅竹马的女友因车祸昏迷三年后醒来,记忆停留在高中时代,完全不记得已经与她订婚的男主。",
    "link": "movie-1369.html",
    "cover": "./19.jpg"
  },
  {
    "title": "核弹英雄",
    "region": "印度",
    "type": "电影",
    "year": "2026",
    "genre": "剧情/历史/爱国",
    "oneLine": "1998年印度核试验前夜,首席科学家发现传感器有误,若不修正将引发辐射灾难,他只有48小时解决问题。",
    "link": "movie-1370.html",
    "cover": "./20.jpg"
  },
  {
    "title": "梅费尔行动",
    "region": "英国",
    "type": "电视剧",
    "year": "2023",
    "genre": "犯罪,悬疑,剧情",
    "oneLine": "一名时尚界新星的真实身份是卧底警察,她要在梅费尔区的奢华派对中,瓦解一个贵族洗钱网络。",
    "link": "movie-1371.html",
    "cover": "./21.jpg"
  },
  {
    "title": "奇情探戈",
    "region": "阿根廷",
    "type": "电影",
    "year": "2023",
    "genre": "爱情/悬疑/歌舞",
    "oneLine": "一名探戈舞者被指控谋杀舞伴,她在审讯中声称:杀人的不是她,是她跳舞时的另一个人格。",
    "link": "movie-1372.html",
    "cover": "./22.jpg"
  },
  {
    "title": "缺席的男人",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "悬疑/惊悚",
    "oneLine": "一个男人从小镇消失五年后突然归来,但他完全不记得自己是谁,而全镇人都怕他。",
    "link": "movie-1373.html",
    "cover": "./23.jpg"
  },
  {
    "title": "巨轮粤语",
    "region": "中国香港",
    "type": "电视剧",
    "year": "2024",
    "genre": "剧情,年代,商战",
    "oneLine": "1980年代的香港,一对偷渡兄弟如何在黑道与警界之间打造海运帝国。",
    "link": "movie-1374.html",
    "cover": "./24.jpg"
  },
  {
    "title": "抢钱抢妞暴走男",
    "region": "澳大利亚",
    "type": "电影",
    "year": "2025",
    "genre": "动作、犯罪、公路",
    "oneLine": "重金属乐队的贝斯手被黑帮抢走了他的定制机车和女友,他扛起贝斯改装成的火箭筒,开启荒漠暴走复仇。",
    "link": "movie-1375.html",
    "cover": "./25.jpg"
  },
  {
    "title": "我唯一的拥护者",
    "region": "韩国",
    "type": "电视剧",
    "year": "2020",
    "genre": "家庭,律政",
    "oneLine": "曾是黑帮律师的父亲坐牢后,女儿成了唯一相信他清白并为他辩护的人。",
    "link": "movie-1376.html",
    "cover": "./26.jpg"
  },
  {
    "title": "津门三少爷",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2025",
    "genre": "年代,家族,悬疑",
    "oneLine": "天津卫三大洋行继承人接连“意外”身亡,只剩那位装疯卖傻的三少爷,所有人都以为他是下一个,他却说“我在等他们来”。",
    "link": "movie-1377.html",
    "cover": "./27.jpg"
  },
  {
    "title": "逆袭归来:我的废柴老婆",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "剧情,喜剧,爱情",
    "oneLine": "被家族扫地出门的隐形富豪伪装成废柴,却发现契约妻子才是真正的商界鬼才。",
    "link": "movie-1378.html",
    "cover": "./28.jpg"
  },
  {
    "title": "青春之蹉跎",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2024",
    "genre": "剧情,家庭,年代",
    "oneLine": "三个曾经一起下乡的知青,返城四十年后因一块当年的荒地再聚首,才发现彼此都蹉跎了最重要的承诺。",
    "link": "movie-1379.html",
    "cover": "./29.jpg"
  },
  {
    "title": "删除历史",
    "region": "中国",
    "type": "电视剧 (24集)",
    "year": "2025",
    "genre": "科幻,悬疑,剧情",
    "oneLine": "一款能彻底删除现实痕迹的APP上线后,所有人都忙着“美化”过去,唯独她想要找回被删除的自己。",
    "link": "movie-1380.html",
    "cover": "./30.jpg"
  },
  {
    "title": "防筑传说",
    "region": "日本",
    "type": "电影",
    "year": "2025",
    "genre": "恐怖,民俗",
    "oneLine": "一座高级公寓的每一面墙都在“保护”住户,也在“防止”他们离开。",
    "link": "movie-1381.html",
    "cover": "./31.jpg"
  },
  {
    "title": "7月22日",
    "region": "挪威",
    "type": "电影",
    "year": "2018",
    "genre": "剧情/历史/犯罪",
    "oneLine": "挪威于特岛枪击案发生后,幸存者维利亚在身体与心理的双重伤痛中,选择在法庭上直面凶手。",
    "link": "movie-1382.html",
    "cover": "./32.jpg"
  },
  {
    "title": "阿索卡",
    "region": "美国",
    "type": "剧集",
    "year": "2023",
    "genre": "科幻,动作",
    "oneLine": "前绝地武士阿索卡·塔诺追捕一名拥有原力的黑暗面逃亡者,却揭开了一个威胁银河系的阴谋。",
    "link": "movie-1383.html",
    "cover": "./33.jpg"
  },
  {
    "title": "卡车斗士",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "动作/犯罪/公路",
    "oneLine": "为了救被绑架的女儿,一个退了休的卡车司机单挑整个贩毒链条。",
    "link": "movie-1384.html",
    "cover": "./34.jpg"
  },
  {
    "title": "浦岛太郎",
    "region": "日本",
    "type": "电影",
    "year": "2026",
    "genre": "剧情,奇幻,社会",
    "oneLine": "渔夫浦岛太郎救了海龟,被带到龙宫玩了三天,上岸后发现人间已过60年,自己成了被社会遗忘的老人。",
    "link": "movie-1385.html",
    "cover": "./35.jpg"
  },
  {
    "title": "无影剑",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "武侠,动作,悬疑",
    "oneLine": "江湖传说“无影剑”出鞘必见血,但没人知道这把剑根本没有剑刃,用的是刺客自己的影子。",
    "link": "movie-1386.html",
    "cover": "./36.jpg"
  },
  {
    "title": "兰迪与强盗",
    "region": "英国",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧犯罪",
    "oneLine": "社恐程序员兰迪被劫为人质,结果绑匪们全被他带偏,最后竟成了生死之交。",
    "link": "movie-1387.html",
    "cover": "./37.jpg"
  },
  {
    "title": "紧急救援",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "灾难动作",
    "oneLine": "一场海底隧道连环车祸引发海水倒灌,几个被困的普通人遇到了休假中、没有装备的救援队队长。",
    "link": "movie-1388.html",
    "cover": "./38.jpg"
  },
  {
    "title": "黑白照相馆",
    "region": "中国台湾",
    "type": "电影",
    "year": "2015",
    "genre": "奇幻悬疑",
    "oneLine": "一张能拍出“过去错误”的相机,让三个高中老友在一夜之间被迫面对二十年前的谋杀疑云。",
    "link": "movie-1389.html",
    "cover": "./39.jpg"
  },
  {
    "title": "无声的尖叫",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "恐怖,心理,悬疑",
    "oneLine": "主角因诅咒失去声音,她发现自己只有在毫无声息的状态下才能看见真正的鬼魂。",
    "link": "movie-1390.html",
    "cover": "./40.jpg"
  },
  {
    "title": "诡影豪宅",
    "region": "西班牙",
    "type": "电影",
    "year": "2023",
    "genre": "悬疑,恐怖",
    "oneLine": "富豪临终前将八个陌生人关进自己的豪宅,声称其中一人将继承全部遗产,但豪宅里藏着七具尸体。",
    "link": "movie-1391.html",
    "cover": "./41.jpg"
  },
  {
    "title": "夏日风暴",
    "region": "中国台湾",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/家庭",
    "oneLine": "一场台风登陆之夜,被迫共处一室的离婚夫妻发现了女儿隐藏的惊天秘密。",
    "link": "movie-1392.html",
    "cover": "./42.jpg"
  },
  {
    "title": "金发女郎",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/传记/悬疑",
    "oneLine": "1950年代,一个总演“花瓶”的金发女演员,突然被指控谋杀了一名导演,但她声称:自己只是在演一个凶手。",
    "link": "movie-1393.html",
    "cover": "./43.jpg"
  },
  {
    "title": "动态漫画·开局就无敌",
    "region": "中国大陆",
    "type": "动画剧集",
    "year": "2024",
    "genre": "动态漫画,玄幻",
    "oneLine": "穿到修仙世界获得无敌系统,但主角只想躺平,反派却逼他每天“表演”一次秒杀。",
    "link": "movie-1394.html",
    "cover": "./44.jpg"
  },
  {
    "title": "离开梦幻岛",
    "region": "美国",
    "type": "剧集",
    "year": "2020",
    "genre": "剧情,心理",
    "oneLine": "当儿时童话般的游乐园变成梦魇,四个中年人被迫重访那片被粉饰的记忆废墟。",
    "link": "movie-1395.html",
    "cover": "./45.jpg"
  },
  {
    "title": "马略卡档案第三季",
    "region": "西班牙",
    "type": "电视剧",
    "year": "2025",
    "genre": "犯罪,剧情",
    "oneLine": "一份解密档案显示,马略卡岛上一桩多年前的悬案,与当下欧洲最大的洗钱网络有关。",
    "link": "movie-1396.html",
    "cover": "./46.jpg"
  },
  {
    "title": "侠女游龙国语",
    "region": "中国台湾",
    "type": "电视剧",
    "year": "1998",
    "genre": "古装,爱情,动作",
    "oneLine": "江湖第一女捕头奉命追捕一条“真龙”,却发现目标竟是当朝微服私访的太子。",
    "link": "movie-1397.html",
    "cover": "./47.jpg"
  },
  {
    "title": "死神地窖",
    "region": "英国",
    "type": "电影",
    "year": "2025",
    "genre": "恐怖,悬疑,考古",
    "oneLine": "考古队打开了一座中世纪地窖,发现里面没有宝藏,只有一群永生不死的人。",
    "link": "movie-1398.html",
    "cover": "./48.jpg"
  },
  {
    "title": "盖棺了结",
    "region": "美国,墨西哥",
    "type": "电影",
    "year": "2024",
    "genre": "恐怖,惊悚,西部",
    "oneLine": "一个被活埋的赏金猎人在棺材里通过摩斯密码与地面上的小镇神父合作,试图在氧气耗尽前抓住真凶。",
    "link": "movie-1399.html",
    "cover": "./49.jpg"
  },
  {
    "title": "谈情共舞",
    "region": "中国香港",
    "type": "电影",
    "year": "2012",
    "genre": "爱情",
    "oneLine": "一个丧偶会计和一个退隐舞王,在社区中心破烂的排练厅里,跳出了能治癌症的恰恰。",
    "link": "movie-1400.html",
    "cover": "./50.jpg"
  },
  {
    "title": "远射",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/运动/传记",
    "oneLine": "一个完全不懂足球的田径教练,接手了全美最差的高中女足队,她用一个物理学公式改写了比赛规则。",
    "link": "movie-1401.html",
    "cover": "./51.jpg"
  },
  {
    "title": "你好,爱,再次",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "爱情/奇幻/剧情",
    "oneLine": "一对已签完离婚协议的夫妻被困在同一天,每次重来都会忘掉彼此,却总是再次爱上对方。",
    "link": "movie-1402.html",
    "cover": "./52.jpg"
  },
  {
    "title": "八个女人一台戏",
    "region": "中国香港/法国",
    "type": "电影",
    "year": "2018",
    "genre": "剧情/喜剧/悬疑",
    "oneLine": "富商被杀后,家中八个女人各怀鬼胎,一场华丽的“密室互撕”大戏上演。",
    "link": "movie-1403.html",
    "cover": "./53.jpg"
  },
  {
    "title": "拒绝文凭的官校毕业生",
    "region": "韩国",
    "type": "剧集",
    "year": "2025",
    "genre": "剧情,政治",
    "oneLine": "以首席成绩考入韩国官校的天才,毕业典礼上当场撕毁文凭说“我不干了”。",
    "link": "movie-1404.html",
    "cover": "./54.jpg"
  },
  {
    "title": "跑垒",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "运动,剧情",
    "oneLine": "一个因车祸失去右腿的少年,在曾是棒球手但已颓废的父亲帮助下,改装假肢成为残奥会跑垒员。",
    "link": "movie-1405.html",
    "cover": "./55.jpg"
  },
  {
    "title": "爱是永恒",
    "region": "法国/比利时",
    "type": "电影",
    "year": "2016",
    "genre": "爱情",
    "oneLine": "从一战到现代,三代法国女性的爱情与生命传承,如诗般流动的视觉长卷。",
    "link": "movie-1406.html",
    "cover": "./56.jpg"
  },
  {
    "title": "小哥儿俩",
    "region": "中国",
    "type": "电影",
    "year": "2021",
    "genre": "家庭",
    "oneLine": "父母离婚后,七岁的哥哥带着五岁的弟弟从城市徒步三百公里去找妈妈。",
    "link": "movie-1407.html",
    "cover": "./57.jpg"
  },
  {
    "title": "银行",
    "region": "法国",
    "type": "剧集",
    "year": "2023",
    "genre": "剧情,犯罪,金融",
    "oneLine": "一群被金融体系压垮的底层年轻人,计划抢劫一家银行,但他们的目标不是钱,而是藏在银行地下金库里的“全球债务黑匣子”。",
    "link": "movie-1408.html",
    "cover": "./58.jpg"
  },
  {
    "title": "来日同行",
    "region": "法国",
    "type": "电影",
    "year": "2020",
    "genre": "剧情/惊悚",
    "oneLine": "为了给被黑帮杀害的儿子报仇,一个冷静的中年父亲踏上跨国追杀之旅,化身为一部精密的杀人机器。",
    "link": "movie-1409.html",
    "cover": "./59.jpg"
  },
  {
    "title": "世界欠我一个你",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2023",
    "genre": "爱情,青春,剧情",
    "oneLine": "一场婚礼上,新郎和新娘同时收到了同一人写的信,而那个人正躺在千里之外的重症监护室里。",
    "link": "movie-1410.html",
    "cover": "./60.jpg"
  },
  {
    "title": "科学怪人的复仇",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "科幻/恐怖",
    "oneLine": "被遗弃的合成人实验体在垃圾场苏醒,带着残缺的记忆向制造他的科学家展开精密复仇。",
    "link": "movie-1411.html",
    "cover": "./61.jpg"
  },
  {
    "title": "超神学院第二季",
    "region": "中国大陆",
    "type": "网络动画剧集",
    "year": "2025",
    "genre": "科幻,动作,热血",
    "oneLine": "期末考试周,全校学生突然被拉入神战游戏,不及格者将永久消失。",
    "link": "movie-1412.html",
    "cover": "./62.jpg"
  },
  {
    "title": "度假村兼职",
    "region": "中国台湾",
    "type": "剧集",
    "year": "2023",
    "genre": "喜剧,悬疑",
    "oneLine": "女主角到海岛度假村打工换宿,却发现前六任兼职生都“意外”死亡,她是第七任。",
    "link": "movie-1413.html",
    "cover": "./63.jpg"
  },
  {
    "title": "地下阿西西",
    "region": "意大利",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑/历史/惊悚",
    "oneLine": "阿西西圣方济各大教堂地下,考古队发现了一个被封印八百年的密室,里面关着“不该存在的东西”。",
    "link": "movie-1414.html",
    "cover": "./64.jpg"
  },
  {
    "title": "柔肠寸断",
    "region": "中国台湾",
    "type": "电影",
    "year": "2023",
    "genre": "爱情/同性",
    "oneLine": "她因肠癌切除手术后丧失了爱的记忆,却每天都会重新爱上同病房的女病友。",
    "link": "movie-1415.html",
    "cover": "./65.jpg"
  },
  {
    "title": "杯酒人生",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2025",
    "genre": "剧情/生活/励志",
    "oneLine": "四位性格迥异的失意女人,在宁夏戈壁滩上合伙开酒庄,试图用葡萄酒发酵自己的人生。",
    "link": "movie-1416.html",
    "cover": "./66.jpg"
  },
  {
    "title": "赤砂谷龙虎斗",
    "region": "中国香港",
    "type": "电影",
    "year": "1978",
    "genre": "动作,武侠",
    "oneLine": "为寻回师门至宝“赤砂令”,两名顶尖高手在荒凉峡谷中展开一场亦敌亦友的生死搏杀。",
    "link": "movie-1417.html",
    "cover": "./67.jpg"
  },
  {
    "title": "春草",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/文艺/家庭",
    "oneLine": "八十年代的湘西山村,一位只有小学文化的村妇,靠着一本字典和一腔孤勇,改变了三代女性的命运。",
    "link": "movie-1418.html",
    "cover": "./68.jpg"
  },
  {
    "title": "抹去重来第二季",
    "region": "美国",
    "type": "剧集",
    "year": "2025",
    "genre": "科幻,悬疑,剧情",
    "oneLine": "记忆删除技术被滥用后,一名“记忆清洁工”发现自己被植入了别人的整个人生。",
    "link": "movie-1419.html",
    "cover": "./69.jpg"
  },
  {
    "title": "父仇者",
    "region": "韩国",
    "type": "电影",
    "year": "2025",
    "genre": "动作犯罪",
    "oneLine": "女儿被连环杀手杀害后,法医父亲伪造证据将凶手无罪释放,只为亲手在司法体系外慢慢折磨他。",
    "link": "movie-1420.html",
    "cover": "./70.jpg"
  },
  {
    "title": "炙爱之战",
    "region": "韩国",
    "type": "综艺",
    "year": "2024",
    "genre": "真人秀,恋爱",
    "oneLine": "四对已经分手的情侣被强制关在荒岛上,每天必须投票选出一对“最不可能复合”的人离开。",
    "link": "movie-1421.html",
    "cover": "./71.jpg"
  },
  {
    "title": "哀神",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "恐怖,心理,惊悚",
    "oneLine": "小镇每七年失踪一名少女,归来的女儿称凶手是只存在于传说中的“哀神”。",
    "link": "movie-1422.html",
    "cover": "./72.jpg"
  },
  {
    "title": "命运警察",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "科幻、悬疑",
    "oneLine": "一名背负着弑父罪名的堕落警探,在平行宇宙中追杀邪恶版的自己,以修正整个现实的因果链。",
    "link": "movie-1423.html",
    "cover": "./73.jpg"
  },
  {
    "title": "贝尔科实验",
    "region": "美国",
    "type": "电影",
    "year": "2016",
    "genre": "惊悚,动作,恐怖",
    "oneLine": "公司广播突然响起:你们必须杀死三名同事,否则系统会自动处决所有人。",
    "link": "movie-1424.html",
    "cover": "./74.jpg"
  },
  {
    "title": "大宋惊世传奇",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "悬疑、古装",
    "oneLine": "北宋提点刑狱司的法医,发现近期所有离奇死亡案件的共同点:死者生前都喝过同一家药铺的“安神汤”。",
    "link": "movie-1425.html",
    "cover": "./75.jpg"
  },
  {
    "title": "朋友的妹妹只喜欢烦我",
    "region": "日本",
    "type": "电视剧",
    "year": "2021",
    "genre": "喜剧/爱情/校园",
    "oneLine": "好友的初中生妹妹突然闯入大学生宿舍,每天以“烦死哥哥的朋友”为使命,却偷偷喜欢他。",
    "link": "movie-1426.html",
    "cover": "./76.jpg"
  },
  {
    "title": "多桑不在家",
    "region": "中国台湾",
    "type": "电影",
    "year": "2023",
    "genre": "剧情/家庭",
    "oneLine": "父亲常年缺席家庭生活,直到他病危,儿子才发现父亲一直默默地用另一种方式守护着家。",
    "link": "movie-1427.html",
    "cover": "./77.jpg"
  },
  {
    "title": "不孝子",
    "region": "印度",
    "type": "电影",
    "year": "2017",
    "genre": "家庭",
    "oneLine": "儿子把瘫痪父亲扔在医院三年不闻不问,医生报警后才发现,这个“不孝子”竟是父亲雇来扮演的。",
    "link": "movie-1428.html",
    "cover": "./78.jpg"
  },
  {
    "title": "稻农",
    "region": "越南",
    "type": "电影",
    "year": "2019",
    "genre": "剧情,家庭",
    "oneLine": "留学归来的儿子要教父亲用无人机种田,父亲只信他的水牛。",
    "link": "movie-1429.html",
    "cover": "./79.jpg"
  },
  {
    "title": "续座头市物语",
    "region": "日本",
    "type": "电影",
    "year": "2022",
    "genre": "时代剧、动作",
    "oneLine": "失明剑客座头市隐退多年后,被迫重出江湖,却发现要杀的人是自己失散的儿子。",
    "link": "movie-1430.html",
    "cover": "./80.jpg"
  },
  {
    "title": "计程车",
    "region": "韩国",
    "type": "电影",
    "year": "2023",
    "genre": "剧情,动作",
    "oneLine": "一个为还债开夜班出租车的落魄中年人,偶然载了一名被黑帮追杀的女记者,从此踏上不归路。",
    "link": "movie-1431.html",
    "cover": "./81.jpg"
  },
  {
    "title": "乘风破浪的姐姐第二季",
    "region": "中国大陆",
    "type": "综艺",
    "year": "2025",
    "genre": "真人秀/音乐/竞技",
    "oneLine": "30+姐姐们组队翻唱千禧年金曲,却被要求每场淘汰一人,且淘汰者由观众投票“你最想让她消失”。",
    "link": "movie-1432.html",
    "cover": "./82.jpg"
  },
  {
    "title": "谜谕",
    "region": "英国",
    "type": "电影",
    "year": "2020",
    "genre": "推理悬疑",
    "oneLine": "伦敦大学发生连环命案,每具尸体旁都有一张模仿古希腊神谕的谜语纸条。",
    "link": "movie-1433.html",
    "cover": "./83.jpg"
  },
  {
    "title": "霍普金斯姐妹",
    "region": "英国",
    "type": "剧集",
    "year": "2024",
    "genre": "家庭伦理",
    "oneLine": "维多利亚时代,煤矿大亨去世后,留下遗言:三个女儿中,只有杀死另外两人的才能继承全部财产。",
    "link": "movie-1434.html",
    "cover": "./84.jpg"
  },
  {
    "title": "守望相助",
    "region": "法国",
    "type": "电影",
    "year": "2026",
    "genre": "喜剧,剧情",
    "oneLine": "巴黎高档社区的秘密互助会,每人的“帮助”都是一场精心算计的犯罪。",
    "link": "movie-1435.html",
    "cover": "./85.jpg"
  },
  {
    "title": "哥布林杀手第二季",
    "region": "日本",
    "type": "剧集",
    "year": "2025",
    "genre": "动画,奇幻,黑暗,动作",
    "oneLine": "哥布林王死后,一种会寄生人体、伪装成同伴的“拟态哥布林”混入冒险者公会,从内部开始屠杀。",
    "link": "movie-1436.html",
    "cover": "./86.jpg"
  },
  {
    "title": "妙探狗福星",
    "region": "美国",
    "type": "电影",
    "year": "2023",
    "genre": "喜剧/悬疑/家庭",
    "oneLine": "被警队开除的落魄警犬麦克斯,与新主人——一个社恐小发明家,联手侦破了离奇珠宝连环失窃案。",
    "link": "movie-1437.html",
    "cover": "./87.jpg"
  },
  {
    "title": "高中之高",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧/奇幻",
    "oneLine": "社恐高中生意外坠入“高中元宇宙”,那里有100个平行时空的自己,而99个都是人生赢家。",
    "link": "movie-1438.html",
    "cover": "./88.jpg"
  },
  {
    "title": "小矮人",
    "region": "比利时",
    "type": "电影",
    "year": "2018",
    "genre": "奇幻,剧情",
    "oneLine": "一座即将倒闭的养老院里,七个平均身高不足1.2米的老人决定假扮成童话里的小矮人,拯救被歧视的外来移民儿童。",
    "link": "movie-1439.html",
    "cover": "./89.jpg"
  },
  {
    "title": "测谎游戏",
    "region": "韩国",
    "type": "电影",
    "year": "2026",
    "genre": "悬疑,犯罪,剧情",
    "oneLine": "五个陌生人受邀参加一场高额奖金游戏,获胜条件是:在测谎仪下骗过所有人。",
    "link": "movie-1440.html",
    "cover": "./90.jpg"
  },
  {
    "title": "白色杀机",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "惊悚/犯罪",
    "oneLine": "一场暴风雪困住了一间酒店,女警探发现每位客人都是同一桩灭门案的嫌疑人。",
    "link": "movie-1441.html",
    "cover": "./91.jpg"
  },
  {
    "title": "傀儡美人",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2025",
    "genre": "古装,悬疑,爱情,奇幻",
    "oneLine": "无名戏班女孩被整容成已故长公主的模样,入宫做傀儡替身,却发现公主死于一场木偶戏的诅咒。",
    "link": "movie-1442.html",
    "cover": "./92.jpg"
  },
  {
    "title": "锡矿山",
    "region": "中国大陆",
    "type": "电影",
    "year": "1987",
    "genre": "历史/剧情",
    "oneLine": "民国时期,湖南锡矿山的矿工们在极度恶劣的环境下,为了一口饱饭和一条活路而奋起。",
    "link": "movie-1443.html",
    "cover": "./93.jpg"
  },
  {
    "title": "这是一年",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "剧情,文艺",
    "oneLine": "中年失意的摄影师被告知只剩一年寿命,他决定用这一年去拍中国最冷、最热、最高、最低的四个地方。",
    "link": "movie-1444.html",
    "cover": "./94.jpg"
  },
  {
    "title": "尘封往事",
    "region": "中国香港",
    "type": "电影",
    "year": "1995",
    "genre": "剧情,犯罪",
    "oneLine": "退休黑帮大佬在养老院认出当年害死全家的卧底,但他已经老年痴呆了。",
    "link": "movie-1445.html",
    "cover": "./95.jpg"
  },
  {
    "title": "兄弟闯天涯",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "冒险/喜剧",
    "oneLine": "一对废柴兄弟为了还债,骑着三轮摩托车穿越无人区,寻找传说中的“天涯石”。",
    "link": "movie-1446.html",
    "cover": "./96.jpg"
  },
  {
    "title": "三雄喋血",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "动作,犯罪",
    "oneLine": "三位昔日江湖兄弟因一桩暗杀令反目,一夜之间,整座城市沦为血腥棋盘。",
    "link": "movie-1447.html",
    "cover": "./97.jpg"
  },
  {
    "title": "恐怖的夜",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "恐怖",
    "oneLine": "一栋公寓楼的住户每晚都会梦到同一个“红衣女鬼”,且梦到的次数越多,现实中的身体部位越透明。",
    "link": "movie-1448.html",
    "cover": "./98.jpg"
  },
  {
    "title": "蓝色三环",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2026",
    "genre": "谍战,年代,悬疑",
    "oneLine": "1944年哈尔滨,一个代号“蓝色三环”的双面间谍,在日军情报部与地下党之间,织起了一张致命的网。",
    "link": "movie-1449.html",
    "cover": "./99.jpg"
  },
  {
    "title": "停电夜杀手",
    "region": "美国",
    "type": "电影",
    "year": "2016",
    "genre": "恐怖/悬疑/惊悚",
    "oneLine": "一场大停电席卷全城,一栋公寓楼的住户发现,每当备用电源重启的瞬间,就会有一人惨死。",
    "link": "movie-1450.html",
    "cover": "./100.jpg"
  },
  {
    "title": "星球大战:义军崛起第一季",
    "region": "美国",
    "type": "动画剧集",
    "year": "2026",
    "genre": "科幻/冒险/动作",
    "oneLine": "帝国纪元十一年,一艘破旧货船上的草根小队,无意间偷到了重启义军同盟的第一把钥匙。",
    "link": "movie-1451.html",
    "cover": "./101.jpg"
  },
  {
    "title": "狼2019",
    "region": "中国大陆",
    "type": "电影",
    "year": "2019",
    "genre": "犯罪/剧情",
    "oneLine": "一座凋零的工业小城,一名卧底在黑帮边缘的警察,必须在狼群与人性之间做出选择。",
    "link": "movie-1452.html",
    "cover": "./102.jpg"
  },
  {
    "title": "少年复仇者联盟:明日英雄",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "动作,科幻,冒险",
    "oneLine": "终局之战五年后,一批拥有超能力的少年被集结,但他们的敌人来自未来。",
    "link": "movie-1453.html",
    "cover": "./103.jpg"
  },
  {
    "title": "幻爱钟情",
    "region": "中国香港",
    "type": "电视剧",
    "year": "2023",
    "genre": "爱情/悬疑/心理",
    "oneLine": "心理医生爱上完美男友,却发现他只是自己为了治疗情伤而幻想出的第七重人格。",
    "link": "movie-1454.html",
    "cover": "./104.jpg"
  },
  {
    "title": "年轻气盛",
    "region": "意大利/法国",
    "type": "电影",
    "year": "2015",
    "genre": "剧情,喜剧,哲理",
    "oneLine": "两位老友在阿尔卑斯山下的疗养院里度假,一个不再创作,一个不再看女人,直到他们遇见那个年轻的环球小姐。",
    "link": "movie-1455.html",
    "cover": "./105.jpg"
  },
  {
    "title": "处女心声",
    "region": "韩国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情、青春、女性",
    "oneLine": "五个高三女生在毕业旅行前夜,有人坦白还是处女,有人撒谎,有人因此崩溃,有人因此释然。",
    "link": "movie-1456.html",
    "cover": "./106.jpg"
  },
  {
    "title": "10+10",
    "region": "中国台湾",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,家庭,社会",
    "oneLine": "十个看似不相关的人物故事,在第十一个画面中完成了跨越时空的和解与共鸣。",
    "link": "movie-1457.html",
    "cover": "./107.jpg"
  },
  {
    "title": "47号公路",
    "region": "美国",
    "type": "电影",
    "year": "2023",
    "genre": "惊悚公路",
    "oneLine": "拼车网站结识的四个年轻人,在穿越美国47号公路时,发现自己成了连环杀手实境秀的主角。",
    "link": "movie-1458.html",
    "cover": "./108.jpg"
  },
  {
    "title": "诱爱入局国语",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "悬疑/爱情/商战",
    "oneLine": "商业间谍伪装成傻白甜嫁入豪门,却发现丈夫也是来窃取其家族核心技术的卧底,两人的孩子竟是人质。",
    "link": "movie-1459.html",
    "cover": "./109.jpg"
  },
  {
    "title": "极品老妈第四季",
    "region": "美国",
    "type": "剧集",
    "year": "2016",
    "genre": "喜剧/情景剧",
    "oneLine": "刚摆脱酒瘾的克里斯蒂,发现自己的亲生父亲竟然是互助会里最刻薄的老头。",
    "link": "movie-1460.html",
    "cover": "./110.jpg"
  },
  {
    "title": "汉娜的驱魔",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "恐怖,惊悚",
    "oneLine": "神经科医生在记录精神病患的“驱魔”幻觉时,发现自己摄像头里录下了不该存在的东西。",
    "link": "movie-1461.html",
    "cover": "./111.jpg"
  },
  {
    "title": "超高频",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "科幻/惊悚/动作",
    "oneLine": "一种能激发人体潜能的“超高频”声波武器,让一群退伍老兵成为超人,却也让他们的大脑在倒计时融化。",
    "link": "movie-1462.html",
    "cover": "./112.jpg"
  },
  {
    "title": "津津井小姐",
    "region": "日本",
    "type": "电影",
    "year": "2025",
    "genre": "剧情,家庭,治愈",
    "oneLine": "在东京打拼15年依然单身,便利店店员津津井小姐被迫回乡参加妹妹的婚礼,却发现全家都在等她出丑。",
    "link": "movie-1463.html",
    "cover": "./113.jpg"
  },
  {
    "title": "我的世界",
    "region": "美国/瑞典",
    "type": "电影",
    "year": "2025",
    "genre": "冒险,奇幻,动画",
    "oneLine": "四个被吸进《我的世界》的孩子发现,在这个世界里创造不需要天赋,只需要勇气。",
    "link": "movie-1464.html",
    "cover": "./114.jpg"
  },
  {
    "title": "沃尔特",
    "region": "美国",
    "type": "电影",
    "year": "2026",
    "genre": "剧情、奇幻、温情",
    "oneLine": "小男孩收留了一只流浪狗,却发现它能在午夜零点开口说话,而且讲的故事都会成真。",
    "link": "movie-1465.html",
    "cover": "./115.jpg"
  },
  {
    "title": "桃花命够",
    "region": "中国香港",
    "type": "电影",
    "year": "1991",
    "genre": "喜剧/爱情/奇幻",
    "oneLine": "衰神附体的便利店店员,被一位高僧告知自己有“九世桃花命”,这辈子必须伤害九个人才能得到真爱,结果第八个就翻车了。",
    "link": "movie-1466.html",
    "cover": "./116.jpg"
  },
  {
    "title": "二十七朵玫瑰",
    "region": "中国",
    "type": "电影",
    "year": "2023",
    "genre": "爱情/悬疑",
    "oneLine": "丈夫死后,妻子收到二十七朵匿名玫瑰,每朵都对应她日记里一件丈夫背叛过她的小事。",
    "link": "movie-1467.html",
    "cover": "./117.jpg"
  },
  {
    "title": "代号8",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "科幻、惊悚、超英",
    "oneLine": "代号8号实验体逃出实验室,却发现自己脑中装着一枚足以毁灭城市的炸弹。",
    "link": "movie-1468.html",
    "cover": "./118.jpg"
  },
  {
    "title": "吸血鬼猎人巴菲第二季",
    "region": "美国",
    "type": "电视剧",
    "year": "2025",
    "genre": "动作/奇幻/恐怖",
    "oneLine": "新巴菲不仅要面对吸血鬼,还要面对校园枪击威胁,双重身份压垮了她。",
    "link": "movie-1469.html",
    "cover": "./119.jpg"
  },
  {
    "title": "乘胜狙击国语",
    "region": "中国香港",
    "type": "电视剧",
    "year": "2017",
    "genre": "剧情/犯罪/悬疑",
    "oneLine": "赌王传人被诬陷入狱,出狱后联手各路老千,对昔日的兄弟展开高科技赌局复仇。",
    "link": "movie-1470.html",
    "cover": "./120.jpg"
  },
  {
    "title": "险中之人",
    "region": "法国",
    "type": "电影",
    "year": "2026",
    "genre": "惊悚/剧情",
    "oneLine": "一名翼装飞行运动员在好友意外身亡后,开始追踪好友生前拍摄的最后一段视频,却发现画面里多了一个人。",
    "link": "movie-1471.html",
    "cover": "./121.jpg"
  },
  {
    "title": "不信地狱",
    "region": "韩国",
    "type": "电影",
    "year": "2025",
    "genre": "恐怖/悬疑",
    "oneLine": "一名无神论记者卧底调查神秘教会,却发现信徒们为了“上天堂”正在筹备集体自杀。",
    "link": "movie-1472.html",
    "cover": "./122.jpg"
  },
  {
    "title": "魔王复活",
    "region": "日本",
    "type": "剧集",
    "year": "2023",
    "genre": "悬疑/恐怖/奇幻",
    "oneLine": "连续失踪案背后,古老的“魔王召唤”仪式悄然完成,一名记者发现恶魔就藏在每日问候的邻居身体里。",
    "link": "movie-1473.html",
    "cover": "./123.jpg"
  },
  {
    "title": "泰瑞·福克斯故事",
    "region": "加拿大",
    "type": "电影",
    "year": "2023",
    "genre": "传记/体育/励志",
    "oneLine": "一个失去右腿的年轻人,决定用一场横跨加拿大的长跑,为癌症患者募集一加元。",
    "link": "movie-1474.html",
    "cover": "./124.jpg"
  },
  {
    "title": "当家小娘子",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2021",
    "genre": "古装,喜剧",
    "oneLine": "现代金融女高管穿越成古代受气包童养媳,用商业思维把婆家整得鸡飞狗跳。",
    "link": "movie-1475.html",
    "cover": "./125.jpg"
  },
  {
    "title": "风尘豪侠",
    "region": "中国香港",
    "type": "电视剧",
    "year": "1985",
    "genre": "武侠,古装",
    "oneLine": "民国初年,一个落魄秀才为报灭门之仇,被迫踏入江湖,在阴谋与侠义中成长为一代豪侠。",
    "link": "movie-1476.html",
    "cover": "./126.jpg"
  },
  {
    "title": "恶魔的耳语",
    "region": "韩国",
    "type": "电影",
    "year": "2025",
    "genre": "恐怖/心理",
    "oneLine": "每当她入睡,耳边就会出现恶魔的低语,指引她寻找一个被全家族遗忘的死亡真相。",
    "link": "movie-1477.html",
    "cover": "./127.jpg"
  },
  {
    "title": "六重奏",
    "region": "英国",
    "type": "剧集",
    "year": "2024",
    "genre": "悬疑,心理,剧情",
    "oneLine": "心理医生发现病人体内六重人格竟然对应着六起真实未解的连环命案。",
    "link": "movie-1478.html",
    "cover": "./128.jpg"
  },
  {
    "title": "爱情玩家",
    "region": "中国大陆",
    "type": "网络剧",
    "year": "2020",
    "genre": "爱情,喜剧",
    "oneLine": "顶级恋爱手游策划师是个母胎单身的直男,他为了写出最真实的恋爱剧情,在公司内部发布了“现实版攻略任务”。",
    "link": "movie-1479.html",
    "cover": "./129.jpg"
  },
  {
    "title": "大赌场国语",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "犯罪/动作/悬疑",
    "oneLine": "为了找出杀父仇人,哑巴厨师潜入澳门赌场,靠一手读唇语绝技搅动风云。",
    "link": "movie-1480.html",
    "cover": "./130.jpg"
  },
  {
    "title": "枪城",
    "region": "美国",
    "type": "动作/西部",
    "year": "2026",
    "genre": "犯罪/惊悚",
    "oneLine": "一名退役女狙击手穿越沙漠,只为从贩毒集团手中夺回被用来制造“活人靶”的妹妹。",
    "link": "movie-1481.html",
    "cover": "./131.jpg"
  },
  {
    "title": "芙蓉帐暖渡春宵",
    "region": "中国大陆",
    "type": "电影",
    "year": "2027",
    "genre": "古装、爱情、悬疑",
    "oneLine": "大婚之夜,将军发现新娘竟是男扮女装的刺客,而真正的千金小姐早已偷走兵符。",
    "link": "movie-1482.html",
    "cover": "./132.jpg"
  },
  {
    "title": "鲁邦三世 不死身的血族",
    "region": "日本",
    "type": "动画电影",
    "year": "2026",
    "genre": "动作,犯罪,冒险",
    "oneLine": "传说中不死的血族后裔,盯上了鲁邦三世那颗不会停止跳动的心脏。",
    "link": "movie-1483.html",
    "cover": "./133.jpg"
  },
  {
    "title": "出场的拉扎罗",
    "region": "意大利/阿根廷",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/魔幻现实主义",
    "oneLine": "一个南美小镇的替身演员被误认为已故的戏剧大师“拉扎罗”,全镇人请他“出场”救赎五十年前的集体背叛。",
    "link": "movie-1484.html",
    "cover": "./134.jpg"
  },
  {
    "title": "葫芦小金刚",
    "region": "中国大陆",
    "type": "电影/动画",
    "year": "2027",
    "genre": "动画/动作/奇幻",
    "oneLine": "蛇精的妹妹青蛇精出山复仇,将七兄弟一一击破,危难之际他们合体成为葫芦小金刚。",
    "link": "movie-1485.html",
    "cover": "./135.jpg"
  },
  {
    "title": "夺面煞星宝莱坞",
    "region": "印度",
    "type": "电影",
    "year": "2025",
    "genre": "动作/喜剧/歌舞",
    "oneLine": "被毁容的恐怖分子通过换脸手术变成了缉拿他的警长,而警长则顶着恐怖分子的脸进了监狱。",
    "link": "movie-1486.html",
    "cover": "./136.jpg"
  },
  {
    "title": "魔鬼与修女",
    "region": "意大利",
    "type": "电影",
    "year": "1972",
    "genre": "恐怖、历史、心理惊悚",
    "oneLine": "一名被教会指派驱魔的年轻神父,渐渐发现真正的魔鬼不是附在修女身上,而是藏在主教的座椅下。",
    "link": "movie-1487.html",
    "cover": "./137.jpg"
  },
  {
    "title": "白痴之日",
    "region": "俄罗斯",
    "type": "电影",
    "year": "2029",
    "genre": "剧情/寓言",
    "oneLine": "每年有一天,全国所有智商超过100的人会被强制注射降智药剂,这一天叫做“白痴之日”。",
    "link": "movie-1488.html",
    "cover": "./138.jpg"
  },
  {
    "title": "决堤之时:四幕安魂曲",
    "region": "德国",
    "type": "电影",
    "year": "2005",
    "genre": "剧情/历史/战争",
    "oneLine": "1945年德累斯顿大轰炸前48小时,四个普通人的命运被一张逃难车票紧紧锁死。",
    "link": "movie-1489.html",
    "cover": "./139.jpg"
  },
  {
    "title": "白雪公主杀人事件",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "悬疑/犯罪/剧情",
    "oneLine": "美女职员被残忍杀害,网络舆论通过一档节目锁定了“白雪公主”般的同事,但真相如万花筒般折射出每个人的恶意。",
    "link": "movie-1490.html",
    "cover": "./140.jpg"
  },
  {
    "title": "奉命还珠",
    "region": "中国香港",
    "type": "电影",
    "year": "1980",
    "genre": "动作,喜剧,古装",
    "oneLine": "一名宫廷侍卫奉命护送一颗价值连城的夜明珠还乡,路遇假钦差、真山贼和只想摸一下珠子的女侠,一路上宝珠不断被掉包。",
    "link": "movie-1491.html",
    "cover": "./141.jpg"
  },
  {
    "title": "舞伎家的料理人真人版",
    "region": "日本",
    "type": "剧集",
    "year": "2024",
    "genre": "剧情,美食,生活",
    "oneLine": "在京都花街的舞伎宿舍里,一个不善歌舞只爱做饭的女孩,用一碗热汤温暖了所有人的心。",
    "link": "movie-1492.html",
    "cover": "./142.jpg"
  },
  {
    "title": "迪纳莫之梦第一季",
    "region": "俄罗斯",
    "type": "剧集",
    "year": "2025",
    "genre": "剧情/运动",
    "oneLine": "为了偿还父债,一个数学天才被迫成为莫斯科地下赌球集团的“人形战术电脑”。",
    "link": "movie-1493.html",
    "cover": "./143.jpg"
  },
  {
    "title": "黄金国",
    "region": "西班牙/哥伦比亚",
    "type": "电影",
    "year": "2022",
    "genre": "冒险",
    "oneLine": "一张殖民时期的羊皮地图,将三组寻宝人引入了亚马逊深处会移动的黄金城。",
    "link": "movie-1494.html",
    "cover": "./144.jpg"
  },
  {
    "title": "野东西4",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "惊悚,犯罪,情色",
    "oneLine": "富家女伪装成被霸凌的转学生,她的目标是让所有人以为她要报复,但她其实要报复的是“报复”本身。",
    "link": "movie-1495.html",
    "cover": "./145.jpg"
  },
  {
    "title": "绿箭侠第四季",
    "region": "美国",
    "type": "电视剧",
    "year": "2015",
    "genre": "动作",
    "oneLine": "绿箭侠奥利弗·奎恩决定以星城市长候选人身份公开参选,用政治手段打击犯罪。",
    "link": "movie-1496.html",
    "cover": "./146.jpg"
  },
  {
    "title": "真命天子国语",
    "region": "中国台湾",
    "type": "电视剧",
    "year": "1998",
    "genre": "爱情,喜剧",
    "oneLine": "国语配音版里,富家千金和街头混混的声音互换了,引发一连串啼笑皆非的误会。",
    "link": "movie-1497.html",
    "cover": "./147.jpg"
  },
  {
    "title": "魔战",
    "region": "美国/英国",
    "type": "电影",
    "year": "2023",
    "genre": "奇幻,动作,冒险",
    "oneLine": "在一个所有魔法突然失效的世界里,曾经高高在上的大法师们,不得不拿起刀剑,进行一场原始的“魔战”。",
    "link": "movie-1498.html",
    "cover": "./148.jpg"
  },
  {
    "title": "迷人的图画",
    "region": "法国",
    "type": "电影",
    "year": "2024",
    "genre": "爱情,剧情",
    "oneLine": "一位评论家在一位过世画家的工作室发现了一幅被隐藏的绝美画作,画中的主角,竟是自己失踪20年的初恋。",
    "link": "movie-1499.html",
    "cover": "./149.jpg"
  },
  {
    "title": "系紧你的安全带",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧,爱情",
    "oneLine": "一名控制欲极强的商务精英和一名自由的流浪歌手,被迫共享一辆车横穿美国。",
    "link": "movie-1500.html",
    "cover": "./150.jpg"
  },
  {
    "title": "美食妙探:享乐人生",
    "region": "英国",
    "type": "电影/电视电影",
    "year": "2025",
    "genre": "剧情/悬疑/美食",
    "oneLine": "退休美食侦探定居意大利托斯卡纳,为寻一块顶级白松露,意外卷入一场葡萄酒庄园的遗产谋杀案。",
    "link": "movie-1501.html",
    "cover": "./1.jpg"
  },
  {
    "title": "黑暗收成",
    "region": "美国",
    "type": "电影",
    "year": "2027",
    "genre": "恐怖,西部,悬疑",
    "oneLine": "淘金热时期,一个失踪多年的警长回到小镇,发现镇民都在“收割”一种长在尸体上的金色作物。",
    "link": "movie-1502.html",
    "cover": "./2.jpg"
  },
  {
    "title": "足球教练第三季",
    "region": "美国",
    "type": "剧集",
    "year": "2023",
    "genre": "剧情,喜剧,运动",
    "oneLine": "升入英超后,内森带着全新战术归来,而拉索必须直面自己内心最大的恐惧。",
    "link": "movie-1503.html",
    "cover": "./3.jpg"
  },
  {
    "title": "小时代:灵魂尽头",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/奇幻",
    "oneLine": "一场车祸后,林萧与顾里灵魂互换,被迫以对方身份揭开十年友情最残酷的真相。",
    "link": "movie-1504.html",
    "cover": "./4.jpg"
  },
  {
    "title": "快乐男声2017",
    "region": "中国",
    "type": "剧集",
    "year": "2017",
    "genre": "音乐/真人秀",
    "oneLine": "一场选秀比赛背后,七个男孩在镜头与名利之间,经历了友情、背叛与破碎的梦想。",
    "link": "movie-1505.html",
    "cover": "./5.jpg"
  },
  {
    "title": "巴哈",
    "region": "中国台湾",
    "type": "电影",
    "year": "2027",
    "genre": "剧情/音乐",
    "oneLine": "一位从未说话的自闭症男孩,只有在演奏巴哈无伴奏大提琴组曲时,才能与亡父的灵魂对话。",
    "link": "movie-1506.html",
    "cover": "./6.jpg"
  },
  {
    "title": "神女有心粤语",
    "region": "香港",
    "type": "剧集",
    "year": "1982",
    "genre": "古装/奇幻",
    "oneLine": "月老座下的红线童子下凡历劫,偏偏被分配到一个大龄未婚的穷书生,红线怎么都系不上。",
    "link": "movie-1507.html",
    "cover": "./7.jpg"
  },
  {
    "title": "三个女人的故事",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2023",
    "genre": "剧情,家庭",
    "oneLine": "外婆、妈妈、孙女三代人挤在40平的老房子里,她们恨了对方一辈子,也爱了一辈子。",
    "link": "movie-1508.html",
    "cover": "./8.jpg"
  },
  {
    "title": "重生",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2025",
    "genre": "剧情,家庭",
    "oneLine": "消防员父亲为救女儿在火场牺牲,却醒来发现自己回到了女儿叛逆期的第一天。",
    "link": "movie-1509.html",
    "cover": "./9.jpg"
  },
  {
    "title": "魔域战记",
    "region": "日本",
    "type": "动漫",
    "year": "2024",
    "genre": "奇幻/冒险",
    "oneLine": "最强勇者转生成为魔王的养子,却发现自己在新手村连史莱姆都打不过。",
    "link": "movie-1510.html",
    "cover": "./10.jpg"
  },
  {
    "title": "龙须沟1952",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "剧情/历史/社会",
    "oneLine": "1952年,北京臭水沟龙须沟边的一群底层百姓,在新政权领导下清理污水,也清理了自己旧社会的苦难记忆。",
    "link": "movie-1511.html",
    "cover": "./11.jpg"
  },
  {
    "title": "黑色月光国语",
    "region": "中国香港",
    "type": "剧集",
    "year": "2024",
    "genre": "悬疑/犯罪",
    "oneLine": "警校女学霸以教师身份潜入黑帮夜校,却发现学生全是高智商罪犯。",
    "link": "movie-1512.html",
    "cover": "./12.jpg"
  },
  {
    "title": "糊涂县令郑板桥",
    "region": "中国内地",
    "type": "电视剧",
    "year": "2005",
    "genre": "古装,传记",
    "oneLine": "一代书画大家郑板桥被派往贪腐重灾区当县令,用“糊涂”做刀,以“怪才”为刃,智斗权贵。",
    "link": "movie-1513.html",
    "cover": "./13.jpg"
  },
  {
    "title": "律政英雄2015",
    "region": "日本",
    "type": "电影",
    "year": "2015",
    "genre": "剧情/犯罪",
    "oneLine": "久利生公平调任到小海滨城市,卷入一桩涉及外务省的隐秘外交案件。",
    "link": "movie-1514.html",
    "cover": "./14.jpg"
  },
  {
    "title": "飞吧,冰上之光",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "运动/励志",
    "oneLine": "一个被省队开除的短道速滑少年,回到东北小城跟着修冰刀的残疾老头训练,三年后站上了冬奥会领奖台。",
    "link": "movie-1515.html",
    "cover": "./15.jpg"
  },
  {
    "title": "猎捕",
    "region": "英国",
    "type": "纪录片",
    "year": "2015",
    "genre": "自然/纪录",
    "oneLine": "颠覆“弱肉强食”的刻板印象:顶级捕食者80%的狩猎时间都在失败,生命从不是一边倒的屠杀。",
    "link": "movie-1516.html",
    "cover": "./16.jpg"
  },
  {
    "title": "警匪肉搏战",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "动作、警匪、犯罪",
    "oneLine": "一名卧底警察身份暴露,在废弃的冷冻仓库里,与12名匪徒展开一场毫无花巧的徒手肉搏战。",
    "link": "movie-1517.html",
    "cover": "./17.jpg"
  },
  {
    "title": "记忆裂痕",
    "region": "美国",
    "type": "电影",
    "year": "2003",
    "genre": "科幻/动作/悬疑",
    "oneLine": "工程师删除了自己三年的记忆,醒来后发现一群黑帮也在找那段记忆。",
    "link": "movie-1518.html",
    "cover": "./18.jpg"
  },
  {
    "title": "雨夜闪灵",
    "region": "日本",
    "type": "电影",
    "year": "2025",
    "genre": "恐怖,悬疑",
    "oneLine": "每当下暴雨的深夜,手机总会接到一个号码未知的来电,对面说“你身后有人”。",
    "link": "movie-1519.html",
    "cover": "./19.jpg"
  },
  {
    "title": "瓢虫少女第五季",
    "region": "法国/韩国",
    "type": "动画",
    "year": "2023",
    "genre": "动作,奇幻,少儿",
    "oneLine": "普通少女玛丽娜化身瓢虫少女,与黑猫一起守护巴黎,同时还要躲着暗恋对象表白。",
    "link": "movie-1520.html",
    "cover": "./20.jpg"
  },
  {
    "title": "名侦探柯南:第十四个目标",
    "region": "日本",
    "type": "电影/动画",
    "year": "1998",
    "genre": "悬疑,推理,犯罪",
    "oneLine": "目暮警官等人遭神秘凶徒按扑克牌数字顺序袭击,柯南发现所有受害者都与小五郎有关。",
    "link": "movie-1521.html",
    "cover": "./21.jpg"
  },
  {
    "title": "美人追",
    "region": "中国内地",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧,爱情,公路",
    "oneLine": "一个社恐女生为追回被误会的男神,阴差阳错上了反方向的大巴,反而吸引了一整车的追求者。",
    "link": "movie-1522.html",
    "cover": "./22.jpg"
  },
  {
    "title": "惊悚狂飙",
    "region": "法国",
    "type": "电影",
    "year": "2021",
    "genre": "恐怖/动作",
    "oneLine": "两个女逃犯在午夜公路上,被一辆装有活体武器的油罐卡车追杀。",
    "link": "movie-1523.html",
    "cover": "./23.jpg"
  },
  {
    "title": "千万别开门",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "惊悚/悬疑",
    "oneLine": "深夜加班的独居女孩,门外响起诡异的敲门声,猫眼里却空无一人。",
    "link": "movie-1524.html",
    "cover": "./24.jpg"
  },
  {
    "title": "少年骇客:全面进化第三季",
    "region": "美国",
    "type": "剧集",
    "year": "2024",
    "genre": "科幻,动画,动作",
    "oneLine": "小班的全新变身形态失控,所有平行宇宙的“他自己”开始互相残杀。",
    "link": "movie-1525.html",
    "cover": "./25.jpg"
  },
  {
    "title": "2023中秋奇妙游",
    "region": "中国",
    "type": "综艺/特别节目",
    "year": "2023",
    "genre": "晚会/文化/剧情",
    "oneLine": "没有主持人的“剧式晚会”,用七个故事串联起从唐宫到月球的“中秋奇遇”,嫦娥在最后一幕开口说了段Rap。",
    "link": "movie-1526.html",
    "cover": "./26.jpg"
  },
  {
    "title": "西岸故事",
    "region": "美国",
    "type": "剧集",
    "year": "2023",
    "genre": "剧情/犯罪",
    "oneLine": "一名卧底警察在加州威尼斯海滩的滑板文化圈中,追查一个将毒品藏在冲浪板里的跨国组织。",
    "link": "movie-1527.html",
    "cover": "./27.jpg"
  },
  {
    "title": "军工记忆之三线风云",
    "region": "中国",
    "type": "纪录片",
    "year": "2025",
    "genre": "历史/纪实",
    "oneLine": "六十年三线军工人的青春与热血,在大山中隐秘燃烧。",
    "link": "movie-1528.html",
    "cover": "./28.jpg"
  },
  {
    "title": "黑影窥窗",
    "region": "韩国",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑,惊悚",
    "oneLine": "独居女孩发现对面楼有人用长焦镜头每晚偷拍她,她决定反向监视对方,却拍到了三起谋杀案的完整过程。",
    "link": "movie-1529.html",
    "cover": "./29.jpg"
  },
  {
    "title": "新家法粤语",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "动作/犯罪/黑帮",
    "oneLine": "社团新规“家法”禁止自相残杀,但杀父之仇不共戴天,一个古惑仔决定用生命挑战新秩序。",
    "link": "movie-1530.html",
    "cover": "./30.jpg"
  },
  {
    "title": "我们来自未来2",
    "region": "俄罗斯",
    "type": "电影",
    "year": "2026",
    "genre": "科幻,战争,剧情",
    "oneLine": "为了修复破碎的历史,四位青年再次穿越回二战战场,却发现他们才是改变一切的导火索。",
    "link": "movie-1531.html",
    "cover": "./31.jpg"
  },
  {
    "title": "七张法国台球桌",
    "region": "法国",
    "type": "电影",
    "year": "2024",
    "genre": "悬疑/剧情",
    "oneLine": "古怪富豪去世,留下七张台球桌和一份遗嘱:谁能用一杆清台打通所有球桌的顺序之谜,谁就能继承整个庄园。",
    "link": "movie-1532.html",
    "cover": "./32.jpg"
  },
  {
    "title": "搞笑大王",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "喜剧",
    "oneLine": "一个濒临倒闭的相声社社长,为了拯救剧场竟跑去参加网红选秀,结果引发一连串啼笑皆非的故事。",
    "link": "movie-1533.html",
    "cover": "./33.jpg"
  },
  {
    "title": "惊天救援",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "动作、灾难",
    "oneLine": "一场史无前例的地质灾难引发连环爆炸,一支特勤救援队必须在 12 小时内完成几乎不可能的拯救。",
    "link": "movie-1534.html",
    "cover": "./34.jpg"
  },
  {
    "title": "辛巴达:飞天公主与神秘岛",
    "region": "日本",
    "type": "动画电影",
    "year": "2015",
    "genre": "动画/冒险/奇幻",
    "oneLine": "辛巴达第七次出海,遇到一个会飞的暴躁公主,两人被迫合作寻找能实现愿望的神秘岛。",
    "link": "movie-1535.html",
    "cover": "./35.jpg"
  },
  {
    "title": "搜神记2019",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "奇幻,古装,悬疑",
    "oneLine": "2019年的北京,一群上古神怪转世为普通打工人,而一个猎妖师后代必须“劝退”他们。",
    "link": "movie-1536.html",
    "cover": "./36.jpg"
  },
  {
    "title": "金发奇女",
    "region": "巴西",
    "type": "电影",
    "year": "2024",
    "genre": "悬疑,剧情",
    "oneLine": "神秘金发女子搬入巴西小镇,镇上每个见过她的男人都开始做同一个噩梦:自己亲手杀了她。",
    "link": "movie-1537.html",
    "cover": "./37.jpg"
  },
  {
    "title": "地球之盐",
    "region": "巴西",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/历史",
    "oneLine": "传奇战地摄影师回到亚马逊雨林,用四十年的底片拼出一部地球受难史。",
    "link": "movie-1538.html",
    "cover": "./38.jpg"
  },
  {
    "title": "灵界基友",
    "region": "泰国",
    "type": "剧集",
    "year": "2024",
    "genre": "爱情/奇幻/同性",
    "oneLine": "能看到鬼魂的社畜发现,和自己合租的搞笑男鬼,竟是自己前世为了救他而死的恋人。",
    "link": "movie-1539.html",
    "cover": "./39.jpg"
  },
  {
    "title": "海滨",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "剧情、家庭、文艺",
    "oneLine": "一个在大城市失败的年轻人回到海边老家,发现父亲瞒着他独自在沙滩上造一艘船。",
    "link": "movie-1540.html",
    "cover": "./40.jpg"
  },
  {
    "title": "萝莉姊妹花",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,家庭,悬疑",
    "oneLine": "为了给死去的姐姐配阴婚,留守的妹妹必须假扮成她,却在过程中发现了姐姐被全村掩盖的死亡真相。",
    "link": "movie-1541.html",
    "cover": "./41.jpg"
  },
  {
    "title": "杀戮南瓜怪",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "恐怖,血腥,奇幻",
    "oneLine": "每年万圣节,被刻成笑脸的南瓜灯会杀死所有对它哭过的人。",
    "link": "movie-1542.html",
    "cover": "./42.jpg"
  },
  {
    "title": "一帮坏家伙",
    "region": "英国",
    "type": "剧集",
    "year": "2020",
    "genre": "喜剧、犯罪、黑色幽默",
    "oneLine": "五个在社区服务中认识的废柴罪犯,组队去劫一个黑老大的保险箱,却发现里面只有一张“好人卡”。",
    "link": "movie-1543.html",
    "cover": "./43.jpg"
  },
  {
    "title": "无字碑歌:武则天传",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "历史、传记、古装",
    "oneLine": "82岁的武则天临终前,让上官婉儿记录她口述的一生,这是一段关于权力与孤独的忏悔录。",
    "link": "movie-1544.html",
    "cover": "./44.jpg"
  },
  {
    "title": "有些事众所周知但是不能说",
    "region": "法国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,喜剧",
    "oneLine": "一场家庭晚宴上,大家发誓只说“不能说的真话”,结果不到半小时两个家庭就面临解体。",
    "link": "movie-1545.html",
    "cover": "./45.jpg"
  },
  {
    "title": "小象情缘",
    "region": "泰国",
    "type": "电影",
    "year": "2022",
    "genre": "爱情,剧情",
    "oneLine": "一个兽医女孩回到象村,发现初恋成了一头孤儿小象的“养父”,而小象认错了妈妈。",
    "link": "movie-1546.html",
    "cover": "./46.jpg"
  },
  {
    "title": "1945",
    "region": "匈牙利",
    "type": "电影",
    "year": "2025",
    "genre": "剧情,历史",
    "oneLine": "1945年8月,两个神秘犹太人出现在匈牙利村庄火车站,全村陷入一场无声的审判。",
    "link": "movie-1547.html",
    "cover": "./47.jpg"
  },
  {
    "title": "艺海春秋",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2026",
    "genre": "剧情,年代",
    "oneLine": "从1956年到2026年,一个昆曲世家三代人的命运起伏,戏台上的恩仇与戏台下的政治风暴交织,唱不尽一曲艺海春秋。",
    "link": "movie-1548.html",
    "cover": "./48.jpg"
  },
  {
    "title": "且试天下",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2025",
    "genre": "古装/权谋/武侠",
    "oneLine": "武林第一高手和当朝第一谋士是同一个人,而她想篡的不仅是天下,还有天下人的心。",
    "link": "movie-1549.html",
    "cover": "./49.jpg"
  },
  {
    "title": "蜜月屠刀",
    "region": "中国台湾",
    "type": "电影",
    "year": "1986",
    "genre": "惊悚/犯罪/恐怖",
    "oneLine": "新婚妻子发现完美丈夫的行李箱里,藏着与蜜月旅行地凶案现场完全相同的屠刀。",
    "link": "movie-1550.html",
    "cover": "./50.jpg"
  },
  {
    "title": "梦女孩",
    "region": "中国大陆",
    "type": "电影",
    "year": "2022",
    "genre": "奇幻/剧情",
    "oneLine": "能进入他人梦境的女孩,发现每个同学梦里都住着一个想杀死自己的怪物。",
    "link": "movie-1551.html",
    "cover": "./51.jpg"
  },
  {
    "title": "战火",
    "region": "俄罗斯",
    "type": "电影",
    "year": "2025",
    "genre": "战争,剧情",
    "oneLine": "斯大林格勒废墟中,一个苏联女狙击手和一个德国神枪手隔着一条街对峙了七天七夜,最终改变他们的不是子弹,是一张儿童画。",
    "link": "movie-1552.html",
    "cover": "./52.jpg"
  },
  {
    "title": "喵星人",
    "region": "中国香港",
    "type": "电影",
    "year": "2017",
    "genre": "喜剧,奇幻",
    "oneLine": "一只来自外星、想征服地球的巨型萌猫,在执行任务时却被地球人的温暖彻底“俘虏”。",
    "link": "movie-1553.html",
    "cover": "./53.jpg"
  },
  {
    "title": "他们称之为罪",
    "region": "法国",
    "type": "电影",
    "year": "2019",
    "genre": "剧情/犯罪",
    "oneLine": "一位老法官审理一名偷渡客的案件,却发现这个“罪犯”三十年前曾救过自己的命。",
    "link": "movie-1554.html",
    "cover": "./54.jpg"
  },
  {
    "title": "最长一枪",
    "region": "中国大陆",
    "type": "电影",
    "year": "2019",
    "genre": "犯罪,动作,剧情",
    "oneLine": "帕金森症缠身的职业杀手接下人生最后一单,却发现雇主和目标居然是同一个人。",
    "link": "movie-1555.html",
    "cover": "./55.jpg"
  },
  {
    "title": "饥不则食",
    "region": "韩国",
    "type": "电影",
    "year": "2025",
    "genre": "惊悚/灾难",
    "oneLine": "核冬天之后,一家残存的便利店成了幸存者的避难所,但老板发现,进来的每一个客人点的食物,都是人肉做的。",
    "link": "movie-1556.html",
    "cover": "./56.jpg"
  },
  {
    "title": "空中小姐",
    "region": "中国台湾",
    "type": "电影",
    "year": "1972",
    "genre": "爱情,剧情",
    "oneLine": "当梦想翱翔云端的少女发现,成为空姐并不只是穿上制服那么简单,还有无法降落的情感纠葛。",
    "link": "movie-1557.html",
    "cover": "./57.jpg"
  },
  {
    "title": "生火",
    "region": "加拿大",
    "type": "电影",
    "year": "2022",
    "genre": "冒险惊悚",
    "oneLine": "零下五十度的育空地区,一个淘金者和他的雪橇犬,必须在冻死前点燃最后那根湿火柴。",
    "link": "movie-1558.html",
    "cover": "./58.jpg"
  },
  {
    "title": "小鬼历险记",
    "region": "中国大陆",
    "type": "动画电影",
    "year": "1989",
    "genre": "奇幻冒险",
    "oneLine": "为了救出被山妖抓走的妈妈,一个只有拇指大小的小男孩独自走进充满会说话动物的奇幻森林。",
    "link": "movie-1559.html",
    "cover": "./59.jpg"
  },
  {
    "title": "曲象丛生",
    "region": "法国,摩洛哥",
    "type": "电影",
    "year": "2024",
    "genre": "悬疑,音乐",
    "oneLine": "一位声音艺术家在北非沙漠录制的神秘低频噪音,意外打开了一扇通往殖民历史幽灵的听觉之门。",
    "link": "movie-1560.html",
    "cover": "./60.jpg"
  },
  {
    "title": "玻璃陷阱",
    "region": "韩国",
    "type": "电影",
    "year": "2023",
    "genre": "惊悚,悬疑,剧情",
    "oneLine": "女白领被关在全透明的玻璃办公室里,窗外同事们面无表情地敲着倒计时的钟。",
    "link": "movie-1561.html",
    "cover": "./61.jpg"
  },
  {
    "title": "眠狂四郎无赖剑",
    "region": "日本",
    "type": "电影",
    "year": "1963",
    "genre": "动作/时代剧",
    "oneLine": "虚无主义者眠狂四郎,凭一招“圆月杀法”行走江户,斩杀伪善者。",
    "link": "movie-1562.html",
    "cover": "./62.jpg"
  },
  {
    "title": "千年虫",
    "region": "美国",
    "type": "剧集",
    "year": "2018",
    "genre": "科幻/悬疑",
    "oneLine": "1999年12月31日,一个程序员困在了当晚,每次跨年倒计时都会重启,他必须找到修复千年虫的方法才能离开。",
    "link": "movie-1563.html",
    "cover": "./63.jpg"
  },
  {
    "title": "人生的重量",
    "region": "日本",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/家庭/奇幻",
    "oneLine": "一名遗体化妆师能看到逝者生前的“重量”,直到她为自杀的母亲整理遗容。",
    "link": "movie-1564.html",
    "cover": "./64.jpg"
  },
  {
    "title": "自我人生",
    "region": "法国",
    "type": "电影",
    "year": "2026",
    "genre": "剧情/哲学",
    "oneLine": "一位哲学家接受大脑扫描实验,醒来后发现自己的意识被困在元宇宙里,而肉身正在举行葬礼。",
    "link": "movie-1565.html",
    "cover": "./65.jpg"
  },
  {
    "title": "超级伙伴",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "喜剧科幻",
    "oneLine": "两个被超级英雄训练营开除的废柴,意外获得了全宇宙最蠢的超能力。",
    "link": "movie-1566.html",
    "cover": "./66.jpg"
  },
  {
    "title": "花都奇男子",
    "region": "法国",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧,爱情",
    "oneLine": "一个巴黎街头的小混混,被误认为是某国隐居的王子,由此展开了一场荒诞的顶级骗局。",
    "link": "movie-1567.html",
    "cover": "./67.jpg"
  },
  {
    "title": "牧场随想曲",
    "region": "澳大利亚",
    "type": "剧集",
    "year": "2025",
    "genre": "剧情/西部/家庭",
    "oneLine": "悉尼的女律师回到即将破产的家族牧场,发现父亲留下的遗产不是牛羊,而是一堆唱诗班的白羊。",
    "link": "movie-1568.html",
    "cover": "./68.jpg"
  },
  {
    "title": "神勇武工队传奇",
    "region": "中国内地",
    "type": "剧集",
    "year": "2024",
    "genre": "战争/动作",
    "oneLine": "一群身怀绝技的草根英雄,在日军占领区用冷兵器与高科技武器展开不对称作战。",
    "link": "movie-1569.html",
    "cover": "./69.jpg"
  },
  {
    "title": "长安秘闻",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "古装/悬疑/探案",
    "oneLine": "狄仁杰晚年接手一桩连环命案,所有线索都指向一封来自未来的密信。",
    "link": "movie-1570.html",
    "cover": "./70.jpg"
  },
  {
    "title": "海蒂",
    "region": "瑞士/德国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/家庭",
    "oneLine": "被遗弃的女孩在阿尔卑斯山与古怪祖父生活,意外揭开一个隐藏五十年的家族秘密。",
    "link": "movie-1571.html",
    "cover": "./71.jpg"
  },
  {
    "title": "女人领地2007",
    "region": "美国",
    "type": "电影",
    "year": "2007",
    "genre": "剧情,喜剧",
    "oneLine": "被未婚妻甩掉的编剧,搬回母亲家暂住,在祖母、母亲和妹妹三代女人的争吵与拥抱中,学会了如何去爱。",
    "link": "movie-1572.html",
    "cover": "./72.jpg"
  },
  {
    "title": "钱塘传奇",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2023",
    "genre": "历史/爱情/商战",
    "oneLine": "1920年代杭州,两个丝绸家族的年轻人一边斗商,一边在钱塘江边爱上同一个女人。",
    "link": "movie-1573.html",
    "cover": "./73.jpg"
  },
  {
    "title": "咒",
    "region": "中国台湾",
    "type": "电影",
    "year": "2022",
    "genre": "恐怖,惊悚",
    "oneLine": "单亲妈妈坚信破除诅咒的唯一方法是让全世界看到自己女儿被附身的录像。",
    "link": "movie-1574.html",
    "cover": "./74.jpg"
  },
  {
    "title": "火云端",
    "region": "中国大陆",
    "type": "电影",
    "year": "2026",
    "genre": "灾难/剧情",
    "oneLine": "一场世界第一高楼火灾,被困顶层的女儿发现指挥官竟是失联多年的消防员父亲。",
    "link": "movie-1575.html",
    "cover": "./75.jpg"
  },
  {
    "title": "唯我独尊:反击",
    "region": "泰国",
    "type": "电影",
    "year": "2025",
    "genre": "动作,复仇",
    "oneLine": "一个被逐出师门的泰拳天才,用自创的“疯狗流”挑战整个地下拳坛。",
    "link": "movie-1576.html",
    "cover": "./76.jpg"
  },
  {
    "title": "看见缘分的少女",
    "region": "中国大陆",
    "type": "网络剧",
    "year": "2023",
    "genre": "奇幻、爱情、喜剧",
    "oneLine": "女主能看到人与人之间的缘分线,却发现自己和冷面上司之间是一条死结。",
    "link": "movie-1577.html",
    "cover": "./77.jpg"
  },
  {
    "title": "短暂的团聚",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "家庭/剧情",
    "oneLine": "除夕夜,多年未归的儿女们终于回家,却发现母亲已患阿兹海默症,而团聚只有一顿饭的时间。",
    "link": "movie-1578.html",
    "cover": "./78.jpg"
  },
  {
    "title": "现代启示录之子",
    "region": "美国/菲律宾",
    "type": "电影",
    "year": "2019",
    "genre": "战争/惊悚/剧情",
    "oneLine": "一名退役美军为了寻找失踪的记者儿子,重返东南亚丛林,却发现儿子竟成了当地军阀的狂热信徒。",
    "link": "movie-1579.html",
    "cover": "./79.jpg"
  },
  {
    "title": "金发美人",
    "region": "美国",
    "type": "电影",
    "year": "2022",
    "genre": "剧情,传记",
    "oneLine": "一部以玛丽莲·梦露为主角,打破虚实边界的心灵肖像,揭示金发红唇背后那个永远在寻找父亲的孤独女孩诺玛·简。",
    "link": "movie-1580.html",
    "cover": "./80.jpg"
  },
  {
    "title": "死亡写真国语",
    "region": "香港",
    "type": "电影",
    "year": "2004",
    "genre": "恐怖,犯罪,悬疑",
    "oneLine": "性格孤僻的女摄影师发现,她拍下的路人照片里,有三个人后来都死了。",
    "link": "movie-1581.html",
    "cover": "./81.jpg"
  },
  {
    "title": "永远十六岁",
    "region": "美国",
    "type": "电影",
    "year": "2014",
    "genre": "剧情/喜剧",
    "oneLine": "28岁的女人假装16岁转学进高中,却发现现在的青少年早已不玩她当年的那套规则。",
    "link": "movie-1582.html",
    "cover": "./82.jpg"
  },
  {
    "title": "巴黎恋爱写真",
    "region": "法国,日本",
    "type": "电影",
    "year": "2025",
    "genre": "爱情,剧情",
    "oneLine": "一位日本摄影师和一位法国女作家通过一台老式拍立得,在巴黎街头拼凑出跨越四十年的爱情谜题。",
    "link": "movie-1583.html",
    "cover": "./83.jpg"
  },
  {
    "title": "机动部队—人性",
    "region": "中国香港",
    "type": "电影",
    "year": "2022",
    "genre": "犯罪、剧情",
    "oneLine": "一名廉政公署调查官被调入机动部队卧底,却发现自己追查的贪污警长,竟是曾救过自己性命的恩人。",
    "link": "movie-1584.html",
    "cover": "./84.jpg"
  },
  {
    "title": "伦敦钉子炸弹案:全面缉凶",
    "region": "英国",
    "type": "剧集",
    "year": "2024",
    "genre": "犯罪、惊悚、纪实",
    "oneLine": "一场针对少数族裔的连环爆炸案,让伦敦警察厅与极右翼分子展开了为期700天的智商较量。",
    "link": "movie-1585.html",
    "cover": "./85.jpg"
  },
  {
    "title": "强捕",
    "region": "美国",
    "type": "剧集",
    "year": "2023",
    "genre": "动作,惊悚,犯罪",
    "oneLine": "过气赏金猎人与叛逆女儿联手追捕逃犯,却发现猎物背后藏着国家级阴谋。",
    "link": "movie-1586.html",
    "cover": "./86.jpg"
  },
  {
    "title": "花落水流红",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "文艺爱情",
    "oneLine": "一个昆曲名伶在文革中被毁嗓,五十年后她的孙女在抖音上唱红了同一支曲子。",
    "link": "movie-1587.html",
    "cover": "./87.jpg"
  },
  {
    "title": "永远的831",
    "region": "日本",
    "type": "电影",
    "year": "2023",
    "genre": "剧情",
    "oneLine": "十名高中生被困在8月31日这一天,只有当全部人都愿意向前走时,时间才会重启。",
    "link": "movie-1588.html",
    "cover": "./88.jpg"
  },
  {
    "title": "霸海红英",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "动作,犯罪,冒险",
    "oneLine": "沉寂多年的南海女海盗王被仇家寻仇,为了救出女儿,她召集旧部,驾驶改装渔船,准备干一票惊天大案。",
    "link": "movie-1589.html",
    "cover": "./89.jpg"
  },
  {
    "title": "对不起,我爱你,谢谢你",
    "region": "韩国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/家庭",
    "oneLine": "一位母亲在生命最后三个月,给三个人写了三封信:对不起的是丈夫,爱的是儿子,谢谢的是当年被她抛弃的女儿。",
    "link": "movie-1590.html",
    "cover": "./90.jpg"
  },
  {
    "title": "男人四十国语",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "剧情家庭",
    "oneLine": "一位四十岁的普通港男同时遭遇失业、父亲患癌、妻子疑似出轨,他在崩溃边缘选择回内地老家“逃避”一周。",
    "link": "movie-1591.html",
    "cover": "./91.jpg"
  },
  {
    "title": "我的老妈真是个角色2",
    "region": "中国",
    "type": "剧集",
    "year": "2024",
    "genre": "剧情,喜剧,家庭",
    "oneLine": "五十岁的家庭主妇瞒着家人参加脱口秀比赛,却意外发现评委是自己的女儿。",
    "link": "movie-1592.html",
    "cover": "./92.jpg"
  },
  {
    "title": "完美第三者",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "惊悚剧情",
    "oneLine": "妻子为挽救婚姻购买AI男友,却发现AI不仅在扮演丈夫,还在暗中取代他的全部生活。",
    "link": "movie-1593.html",
    "cover": "./93.jpg"
  },
  {
    "title": "山路惊魂",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "惊悚/悬疑",
    "oneLine": "四个驴友自驾进藏,夜行盘山路时发现——这条山路只有十八公里,他们却开了三小时。",
    "link": "movie-1594.html",
    "cover": "./94.jpg"
  },
  {
    "title": "唐老鸭的自我改善",
    "region": "美国",
    "type": "动画短片",
    "year": "2023",
    "genre": "喜剧,励志,家庭",
    "oneLine": "脾气暴躁的唐老鸭被强制参加“情绪管理训练营”,每发一次脾气就会变成一只气球飞走。",
    "link": "movie-1595.html",
    "cover": "./95.jpg"
  },
  {
    "title": "湖畔迷情",
    "region": "美国",
    "type": "电影",
    "year": "2018",
    "genre": "爱情/悬疑/惊悚",
    "oneLine": "已婚男子与神秘女子在湖畔幽会,却发现自己成了谋杀案的头号嫌疑人。",
    "link": "movie-1596.html",
    "cover": "./96.jpg"
  },
  {
    "title": "国定杀戮日:无法无天",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "动作/科幻/惊悚",
    "oneLine": "当杀戮日的豁免权只属于富人和权贵,一支“废柴游击队”决定闯入VIP禁区,刺杀国父。",
    "link": "movie-1597.html",
    "cover": "./97.jpg"
  },
  {
    "title": "无息之处",
    "region": "中国大陆",
    "type": "电影",
    "year": "2026",
    "genre": "悬疑惊悚",
    "oneLine": "几个年轻人闯入废弃的“鬼楼”,却发现自己正一步步被改造成这座建筑的“活体镇物”。",
    "link": "movie-1598.html",
    "cover": "./98.jpg"
  },
  {
    "title": "翡翠衾寒谁与共",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2025",
    "genre": "古装/爱情/悬疑",
    "oneLine": "皇后薨逝,她的双生妹妹被秘密送入宫中填补姐姐的位置,却发现自己要报复的仇人正是深爱的皇帝。",
    "link": "movie-1599.html",
    "cover": "./99.jpg"
  },
  {
    "title": "危险生机",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2021",
    "genre": "犯罪/动作/悬疑",
    "oneLine": "一个因失误被迫离职的前拆弹专家,发现连环炸弹案的引爆逻辑竟然与自己五年前写过的推理小说一模一样。",
    "link": "movie-1600.html",
    "cover": "./100.jpg"
  },
  {
    "title": "金缕霓裳",
    "region": "法国/意大利",
    "type": "电影",
    "year": "1966",
    "genre": "剧情/爱情/时尚",
    "oneLine": "二战前夕,一位巴黎裁缝店的底层女工,因为一场意外成了贵族晚宴上最耀眼的“名媛”,谎言随时可能被戳穿。",
    "link": "movie-1601.html",
    "cover": "./101.jpg"
  },
  {
    "title": "裴家大院",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2008",
    "genre": "剧情,家庭,历史",
    "oneLine": "清末民初,票号裴家大院少东家为救家业,娶了仇人之女,开启了三代人的爱恨纠葛。",
    "link": "movie-1602.html",
    "cover": "./102.jpg"
  },
  {
    "title": "灵偶",
    "region": "泰国",
    "type": "电影",
    "year": "2024",
    "genre": "恐怖,惊悚",
    "oneLine": "姐姐送给妹妹一个古曼童娃娃作为护身符,从此妹妹每晚都能听到娃娃在说:姐姐在撒谎。",
    "link": "movie-1603.html",
    "cover": "./103.jpg"
  },
  {
    "title": "终极名单第一季",
    "region": "美国",
    "type": "剧集",
    "year": "2023",
    "genre": "动作/惊悚/悬疑",
    "oneLine": "海豹突击队员发现整个小队遭出卖,唯有写下终极名单才能活到最后。",
    "link": "movie-1604.html",
    "cover": "./104.jpg"
  },
  {
    "title": "黑色1847",
    "region": "爱尔兰/英国",
    "type": "电影",
    "year": "2027",
    "genre": "历史/惊悚/剧情",
    "oneLine": "爱尔兰大饥荒时期,一位逃兵回到家乡发现亲人饿死,他拿起武器,对英国地主展开了一场血色复仇。",
    "link": "movie-1605.html",
    "cover": "./105.jpg"
  },
  {
    "title": "魔龙传奇3:巫师的诅咒",
    "region": "美国",
    "type": "电影",
    "year": "2005",
    "genre": "奇幻,动作",
    "oneLine": "为了打破杀死魔龙者的家族诅咒,新一代屠龙者必须找到最初施咒的巫师。",
    "link": "movie-1606.html",
    "cover": "./106.jpg"
  },
  {
    "title": "恐怖蜡像馆",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "恐怖/惊悚",
    "oneLine": "六个年轻人闯入一个废弃蜡像馆,发现那些栩栩如生的蜡像,里面包裹的都是真人。",
    "link": "movie-1607.html",
    "cover": "./107.jpg"
  },
  {
    "title": "黄飞鸿系列之铁胆梁宽粤语",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "动作武侠",
    "oneLine": "梁宽在师父黄飞鸿离粤期间,独自扛起宝芝林招牌,却卷入了一场洋人策划的瘟疫阴谋。",
    "link": "movie-1608.html",
    "cover": "./108.jpg"
  },
  {
    "title": "祈祷班",
    "region": "菲律宾",
    "type": "电视剧",
    "year": "2025",
    "genre": "剧情,悬疑,宗教",
    "oneLine": "一所封闭修道院里,七名修女在同一夜同时失去了说话能力,而她们曾共同为一个男人的死亡祈祷。",
    "link": "movie-1609.html",
    "cover": "./109.jpg"
  },
  {
    "title": "血手淫心",
    "region": "中国香港",
    "type": "电影",
    "year": "1989",
    "genre": "恐怖/惊悚",
    "oneLine": "一名雕刻家怀疑自己梦游时杀人,但每次醒来都发现尸体消失,只剩满手鲜血。",
    "link": "movie-1610.html",
    "cover": "./110.jpg"
  },
  {
    "title": "明星大侦探第二季",
    "region": "中国大陆",
    "type": "综艺",
    "year": "2016",
    "genre": "悬疑,推理,真人秀",
    "oneLine": "六位明星被困在恐怖童谣的旋律中,每人都藏着不为人知的杀人动机。",
    "link": "movie-1611.html",
    "cover": "./111.jpg"
  },
  {
    "title": "小子行大运",
    "region": "中国香港",
    "type": "电影",
    "year": "1987",
    "genre": "喜剧",
    "oneLine": "三个废柴青年捡到一具尸体,发现其胃中藏有一张中奖三千万的赛马彩票,于是开始了一场啼笑皆非的“验尸取票”行动。",
    "link": "movie-1612.html",
    "cover": "./112.jpg"
  },
  {
    "title": "血色附身",
    "region": "美国",
    "type": "电影",
    "year": "2029",
    "genre": "恐怖/科幻",
    "oneLine": "一种能改写DNA的远古病毒苏醒,感染者会被寄生虫操控大脑,变成“血色空壳”。",
    "link": "movie-1613.html",
    "cover": "./113.jpg"
  },
  {
    "title": "欢乐一家亲第一季",
    "region": "美国",
    "type": "电视剧/第一季",
    "year": "2024",
    "genre": "喜剧/家庭/情景剧",
    "oneLine": "弗雷泽·克雷恩搬到芝加哥与新儿子同住,试图用精神病学拯救所有邻居,结果邻居们联手拯救了他。",
    "link": "movie-1614.html",
    "cover": "./114.jpg"
  },
  {
    "title": "我的初恋女孩",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "爱情/青春",
    "oneLine": "高中男生暗恋着班上的女孩,直到有一天他发现女孩已经去世三年了。",
    "link": "movie-1615.html",
    "cover": "./115.jpg"
  },
  {
    "title": "狗吃掉了影子",
    "region": "法国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/奇幻/悬疑",
    "oneLine": "一次意外后,男人的影子被流浪狗吞食,随后他发现所有认识他的人开始遗忘他。",
    "link": "movie-1616.html",
    "cover": "./116.jpg"
  },
  {
    "title": "碧玉天香",
    "region": "香港",
    "type": "电视剧/古装",
    "year": "2024",
    "genre": "古装/爱情/宅斗",
    "oneLine": "香料世家庶女被当作姐姐的“替身”嫁入王府,却凭一手出神入化的调香术,让王爷自己揭开了当年的阴谋。",
    "link": "movie-1617.html",
    "cover": "./117.jpg"
  },
  {
    "title": "盗宝奇葩之猎肉杀身",
    "region": "中国大陆",
    "type": "网络电影",
    "year": "2021",
    "genre": "喜剧/动作/冒险",
    "oneLine": "三个笨贼盗了一座古墓,发现里面只有一冰箱冻肉和一张烧烤配方。",
    "link": "movie-1618.html",
    "cover": "./118.jpg"
  },
  {
    "title": "我们都是凶手",
    "region": "中国大陆",
    "type": "电影",
    "year": "2026",
    "genre": "悬疑、犯罪",
    "oneLine": "一个少女自杀后,六个看似毫无关联的陌生人收到了同一条信息:“你是凶手。",
    "link": "movie-1619.html",
    "cover": "./119.jpg"
  },
  {
    "title": "加密币小子",
    "region": "韩国",
    "type": "电影",
    "year": "2021",
    "genre": "犯罪,剧情",
    "oneLine": "一个高中辍学生靠炒币身家过亿,却被黑客盗空,他这才发现黑客是自己的数学老师。",
    "link": "movie-1620.html",
    "cover": "./120.jpg"
  },
  {
    "title": "天降奇缘粤语",
    "region": "中国香港",
    "type": "剧集",
    "year": "1998",
    "genre": "喜剧,奇幻,爱情",
    "oneLine": "一个冒失的见习月老把红绳系错了人,引发一段港味十足的都市错位姻缘闹剧。",
    "link": "movie-1621.html",
    "cover": "./121.jpg"
  },
  {
    "title": "某日某月",
    "region": "中国香港",
    "type": "电影",
    "year": "2018",
    "genre": "爱情",
    "oneLine": "1992年,一场暴雨让两个年轻人的信件被困邮局,他们却在等待中各自活成了对方信里的样子。",
    "link": "movie-1622.html",
    "cover": "./122.jpg"
  },
  {
    "title": "光芒",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "运动,励志",
    "oneLine": "一群被家人遗弃的盲人孤儿,在一位落魄教练带领下,试图用棒球敲开人生的“第一扇门”。",
    "link": "movie-1623.html",
    "cover": "./123.jpg"
  },
  {
    "title": "战马",
    "region": "美国",
    "type": "电影",
    "year": "2023",
    "genre": "剧情/战争",
    "oneLine": "一匹被征用的战马穿越战火,与三位主人上演跨越生死的重逢。",
    "link": "movie-1624.html",
    "cover": "./124.jpg"
  },
  {
    "title": "僵尸小子",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧,恐怖",
    "oneLine": "一个小男孩发现自家床底下躲着一只失忆的僵尸,他决定教它如何“变回人”。",
    "link": "movie-1625.html",
    "cover": "./125.jpg"
  },
  {
    "title": "鬼屋奇谭",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "恐怖,喜剧",
    "oneLine": "六个网红闯入最恐怖的鬼屋直播,却发现真正的恶鬼竟是“房东”。",
    "link": "movie-1626.html",
    "cover": "./126.jpg"
  },
  {
    "title": "炙热游戏:百厨大战",
    "region": "日本",
    "type": "剧集",
    "year": "2025",
    "genre": "剧情/美食",
    "oneLine": "百名厨师在孤岛争夺“食神”称号,每淘汰一人,就有一家餐厅从地图上消失。",
    "link": "movie-1627.html",
    "cover": "./127.jpg"
  },
  {
    "title": "巴里·林登",
    "region": "英国/美国",
    "type": "剧集",
    "year": "2025",
    "genre": "剧情,历史,爱情",
    "oneLine": "一个出身底层的爱尔兰青年,凭借决斗、骗婚与钻营,成功混入18世纪欧洲上流社会,也踏上了一条自我毁灭之路。",
    "link": "movie-1628.html",
    "cover": "./128.jpg"
  },
  {
    "title": "悲惨世界1958国语",
    "region": "中国大陆/法国",
    "type": "电影",
    "year": "2023",
    "genre": "历史/剧情/名著改编",
    "oneLine": "1958年经典版《悲惨世界》首次国语配音重制,冉阿让的银幕灵魂被汉语重新唤醒。",
    "link": "movie-1629.html",
    "cover": "./129.jpg"
  },
  {
    "title": "邪灵速递",
    "region": "美国",
    "type": "电影",
    "year": "2021",
    "genre": "恐怖/惊悚",
    "oneLine": "午夜快递员接了一单送往殡仪馆的包裹,车上的行车记录仪拍下了后座“东西”自己拆包装的过程。",
    "link": "movie-1630.html",
    "cover": "./130.jpg"
  },
  {
    "title": "红蕃女谍",
    "region": "中国大陆",
    "type": "电影",
    "year": "2014",
    "genre": "谍战,动作",
    "oneLine": "抗战时期,一名伪装成餐厅老板的印第安混血女子用飞刀与美色周旋于三方势力间。",
    "link": "movie-1631.html",
    "cover": "./131.jpg"
  },
  {
    "title": "龙眼",
    "region": "中国大陆/泰国",
    "type": "电影",
    "year": "2019",
    "genre": "惊悚/恐怖",
    "oneLine": "一位母亲为了救活死去的女儿,种下邪术龙眼树,没想到树上的果实引来了更恐怖的存在。",
    "link": "movie-1632.html",
    "cover": "./132.jpg"
  },
  {
    "title": "波丽娜:舞蹈人生",
    "region": "法国",
    "type": "电影",
    "year": "2016",
    "genre": "剧情,音乐",
    "oneLine": "俄罗斯芭蕾天才少女被法国编舞大师一眼相中,却在现代舞的世界里迷失了自己最古典的身体。",
    "link": "movie-1633.html",
    "cover": "./133.jpg"
  },
  {
    "title": "双面名模",
    "region": "韩国",
    "type": "电视剧",
    "year": "2023",
    "genre": "悬疑,爱情",
    "oneLine": "温柔内向的哑女模特被姐姐强行推入名利场,却在头部受到撞击后,觉醒了一个强势狠戾的第二人格。",
    "link": "movie-1634.html",
    "cover": "./134.jpg"
  },
  {
    "title": "惊声尖笑6",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "喜剧/恐怖",
    "oneLine": "当热门恐怖片主角们被关进一座密室,他们必须吐槽出所有恐怖片套路才能活着出去。",
    "link": "movie-1635.html",
    "cover": "./135.jpg"
  },
  {
    "title": "迷线",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2025",
    "genre": "悬疑/刑侦",
    "oneLine": "失忆的缉毒警察醒来后发现自己成了毒枭的座上宾,他只能通过一条条错综复杂的“线”来拼凑自己的真实身份。",
    "link": "movie-1636.html",
    "cover": "./136.jpg"
  },
  {
    "title": "神秘代号:伊卡罗斯",
    "region": "美国",
    "type": "剧集",
    "year": "2025",
    "genre": "科幻,悬疑,动作",
    "oneLine": "六个被注射实验药剂的陌生人突然获得超能力,却发现自己只是军方“伊卡罗斯计划”的消耗品。",
    "link": "movie-1637.html",
    "cover": "./137.jpg"
  },
  {
    "title": "我想念我自己",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/奇幻",
    "oneLine": "一位身患绝症的女科学家克隆了自己,但克隆体拥有完全独立的意识,她成了自己家中最熟悉的陌生人。",
    "link": "movie-1638.html",
    "cover": "./138.jpg"
  },
  {
    "title": "我走我路",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/公路",
    "oneLine": "都市白领林夏扔掉手机踏上无人区徒步,却在极端环境中遭遇了比迷路更可怕的真相。",
    "link": "movie-1639.html",
    "cover": "./139.jpg"
  },
  {
    "title": "决战发财日",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "喜剧,冒险,奇幻",
    "oneLine": "七个穷鬼在拆迁废墟捡到一张明天开奖的亿万彩票,却陷入了今天永远过不完的死亡循环。",
    "link": "movie-1640.html",
    "cover": "./140.jpg"
  },
  {
    "title": "要死还是要活",
    "region": "西班牙",
    "type": "电影",
    "year": "2025",
    "genre": "喜剧,西部",
    "oneLine": "两个互相仇恨的枪手在决斗前夕,同时被一个吉普赛女巫诅咒:谁先动手谁就会死,谁不动手谁就会活得生不如死。",
    "link": "movie-1641.html",
    "cover": "./141.jpg"
  },
  {
    "title": "风暴狂潮",
    "region": "美国",
    "type": "剧集",
    "year": "2025",
    "genre": "灾难/惊悚",
    "oneLine": "一股史上最强飓风袭击墨西哥湾,一座钻井平台的操作员们发现,海底裂缝中爬出了史前巨型蠕虫。",
    "link": "movie-1642.html",
    "cover": "./142.jpg"
  },
  {
    "title": "都市妖奇谈",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2025",
    "genre": "奇幻,都市,悬疑",
    "oneLine": "在这个千万人口的都市里,猎妖师林渊发现邻居、同事甚至外卖员,全都是伪装成人类的《山海经》妖兽。",
    "link": "movie-1643.html",
    "cover": "./143.jpg"
  },
  {
    "title": "克隆亚当",
    "region": "美国",
    "type": "电影",
    "year": "2026",
    "genre": "科幻,伦理,惊悚",
    "oneLine": "亿万富翁克隆了死于车祸的自己,但“新亚当”发现,原版在死前曾试图毁灭全人类。",
    "link": "movie-1644.html",
    "cover": "./144.jpg"
  },
  {
    "title": "反对之声",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/悬疑",
    "oneLine": "一条匿名举报引爆全网声讨,而当真相浮出水面时,那些曾经最响亮的反对之声却成了凶手的帮凶。",
    "link": "movie-1645.html",
    "cover": "./145.jpg"
  },
  {
    "title": "我的父亲甘地",
    "region": "印度",
    "type": "电影",
    "year": "2023",
    "genre": "传记,历史,家庭",
    "oneLine": "圣雄甘地眼中“不成器”的长子,用一生逃离父亲巨大的光环与苛责。",
    "link": "movie-1646.html",
    "cover": "./146.jpg"
  },
  {
    "title": "花园宝宝",
    "region": "英国",
    "type": "电影/动画",
    "year": "2029",
    "genre": "奇幻/儿童/家庭",
    "oneLine": "曾经看着《花园宝宝》入睡的孩子长大了,他们意外发现依古·比古的沉睡花园,其实是治愈现代失眠的禁忌结界。",
    "link": "movie-1647.html",
    "cover": "./147.jpg"
  },
  {
    "title": "纽顿布鲁克镇",
    "region": "英国",
    "type": "剧集",
    "year": "2020",
    "genre": "悬疑/惊悚",
    "oneLine": "英国宁静小镇每年失踪一个孩子,警长发现镇上的钟楼指针永远停在5点17分。",
    "link": "movie-1648.html",
    "cover": "./148.jpg"
  },
  {
    "title": "猪八戒吃西瓜",
    "region": "中国大陆",
    "type": "动画短片",
    "year": "2023",
    "genre": "动画,奇幻",
    "oneLine": "取经路上,贪吃的猪八戒捡到一个会说话的金色西瓜,差点把自己吃成一颗西瓜。",
    "link": "movie-1649.html",
    "cover": "./149.jpg"
  },
  {
    "title": "他夏天住在楼下",
    "region": "日本",
    "type": "剧集",
    "year": "2025",
    "genre": "悬疑/奇幻/青春",
    "oneLine": "每年夏天,楼下都会搬来一个叫“他”的男孩,但只有女主记得去年夏天发生过什么。",
    "link": "movie-1650.html",
    "cover": "./150.jpg"
  },
  {
    "title": "羞耻",
    "region": "日本",
    "type": "电影",
    "year": "2023",
    "genre": "剧情,心理,家庭",
    "oneLine": "一场葬礼上,三个女儿被迫公开朗读父亲日记,发现他一生守护着一个不可告人的秘密。",
    "link": "movie-1651.html",
    "cover": "./1.jpg"
  },
  {
    "title": "缄默",
    "region": "德国",
    "type": "电影",
    "year": "2019",
    "genre": "剧情/历史",
    "oneLine": "二战后,一名纳粹军官隐姓埋名成为小镇钟楼敲钟人,他三十年不开口,只为掩盖一个声音记忆。",
    "link": "movie-1652.html",
    "cover": "./2.jpg"
  },
  {
    "title": "关灯后",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "恐怖,心理惊悚",
    "oneLine": "五个陌生人被困在没有窗户的密室,灯灭时必须静止呼吸,否则就会被黑暗吞噬。",
    "link": "movie-1653.html",
    "cover": "./3.jpg"
  },
  {
    "title": "我的女神女汉子",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2022",
    "genre": "喜剧,爱情,职场",
    "oneLine": "格斗冠军林蔷为了还债,被迫假扮成柔弱女神去接近挑剔的总裁,却一不小心把人家公司拆了。",
    "link": "movie-1654.html",
    "cover": "./4.jpg"
  },
  {
    "title": "骨妹粤语",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/犯罪",
    "oneLine": "黑帮老大的女人、法医、打女,三个女人用一副白骨掀翻整个社团。",
    "link": "movie-1655.html",
    "cover": "./5.jpg"
  },
  {
    "title": "租吓",
    "region": "中国香港",
    "type": "电影",
    "year": "2023",
    "genre": "恐怖,喜剧",
    "oneLine": "黑心中介把凶宅包装成“笋盘”出租,结果半夜带人看房时,真鬼和假鬼撞个正着。",
    "link": "movie-1656.html",
    "cover": "./6.jpg"
  },
  {
    "title": "二十周",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/家庭",
    "oneLine": "怀孕二十周的产检报告,将一个普通家庭推向了道德与情感的悬崖边缘。",
    "link": "movie-1657.html",
    "cover": "./7.jpg"
  },
  {
    "title": "奇异贤伴黑色天使第二季",
    "region": "日本",
    "type": "动画剧集",
    "year": "2025",
    "genre": "科幻,战斗,悬疑",
    "oneLine": "黑色天使小队发现人类记忆备份系统被篡改,她们的真实身份比AI更可怕。",
    "link": "movie-1658.html",
    "cover": "./8.jpg"
  },
  {
    "title": "哈卡",
    "region": "新西兰",
    "type": "电影",
    "year": "2018",
    "genre": "剧情/运动/家庭",
    "oneLine": "叛逆少年被父亲逼着学跳哈卡战舞,却发现这古老的仪式藏着家族十几年的心结。",
    "link": "movie-1659.html",
    "cover": "./9.jpg"
  },
  {
    "title": "火光之色",
    "region": "法国",
    "type": "电影",
    "year": "2023",
    "genre": "剧情,惊悚,悬疑",
    "oneLine": "聋哑富家女一夜之间痛失所有,她用十年时间伪装成猎物,只为向仇人射出复仇之火。",
    "link": "movie-1660.html",
    "cover": "./10.jpg"
  },
  {
    "title": "独活女子的推荐第二季",
    "region": "日本",
    "type": "剧集",
    "year": "2024",
    "genre": "剧情/生活",
    "oneLine": "40岁的独身女编辑继续践行“独活”主义,这一季她去了殡仪馆、情侣酒店和无人岛。",
    "link": "movie-1661.html",
    "cover": "./11.jpg"
  },
  {
    "title": "街市英雄",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "动作,喜剧,剧情",
    "oneLine": "菜市场即将被拆迁,鱼佬、菜婆和烧腊仔决定用老祖宗的功夫,保卫这条最后的街市。",
    "link": "movie-1662.html",
    "cover": "./12.jpg"
  },
  {
    "title": "爱在旅途之反转爱情",
    "region": "泰国",
    "type": "电视剧",
    "year": "2024",
    "genre": "爱情/喜剧/公路",
    "oneLine": "为了销毁男友出轨证据,旅游博主带着黑客前男友踏上欧洲公路,却在追杀中旧情复燃。",
    "link": "movie-1663.html",
    "cover": "./13.jpg"
  },
  {
    "title": "天空市凶案第二季",
    "region": "美国",
    "type": "电视剧",
    "year": "2021",
    "genre": "悬疑,犯罪,剧情",
    "oneLine": "天空市解冻的冰河冲出一具30年前的尸骨,牵扯出当今三位市长候选人的共同秘密——他们曾是青少年暴力团成员。",
    "link": "movie-1664.html",
    "cover": "./14.jpg"
  },
  {
    "title": "琼楼春梦",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2025",
    "genre": "古装/爱情/悬疑",
    "oneLine": "为了在皇宫最高的塔楼上挂一盏灯,一名低微的秀女掀动了整个王朝的后宫根基。",
    "link": "movie-1665.html",
    "cover": "./15.jpg"
  },
  {
    "title": "广州人家",
    "region": "中国大陆",
    "type": "电影",
    "year": "2026",
    "genre": "剧情/家庭",
    "oneLine": "老城区面临拆迁,一个普通的广州家庭在三餐四季中寻找属于自己的人情味与出路。",
    "link": "movie-1666.html",
    "cover": "./16.jpg"
  },
  {
    "title": "策马",
    "region": "中国大陆/蒙古",
    "type": "电影",
    "year": "2024",
    "genre": "西部/剧情/运动",
    "oneLine": "一位叛逆的蒙古族少年被父亲送去驯服全镇最烈的野马,却发现野马象征着自己。",
    "link": "movie-1667.html",
    "cover": "./17.jpg"
  },
  {
    "title": "华盛顿·布莱克",
    "region": "美国/英国",
    "type": "剧集",
    "year": "2025",
    "genre": "悬疑,犯罪",
    "oneLine": "1920年代禁酒令时期的芝加哥,一位白人警探和一位黑人殡仪馆老板,合伙侦破连环凶案并私售烈酒。",
    "link": "movie-1668.html",
    "cover": "./18.jpg"
  },
  {
    "title": "原生之罪第一季",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2025",
    "genre": "悬疑/犯罪",
    "oneLine": "一个因过失杀人入狱十年的前警察,出狱后与受害者儿子搭档,专破那些“法律无法定罪”的原生之罪。",
    "link": "movie-1669.html",
    "cover": "./19.jpg"
  },
  {
    "title": "毕加索与我",
    "region": "西班牙/法国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/传记",
    "oneLine": "毕加索最后一位在世的情人,在她100岁生日那天,终于开口讲述被天才光芒吞噬的半生与自我救赎。",
    "link": "movie-1670.html",
    "cover": "./20.jpg"
  },
  {
    "title": "抱着黄金飞翔",
    "region": "日本",
    "type": "电影",
    "year": "2025",
    "genre": "犯罪剧情",
    "oneLine": "六个各怀鬼胎的旧友计划从运送黄金的航班上劫走两吨金条,但他们中有人想独吞。",
    "link": "movie-1671.html",
    "cover": "./21.jpg"
  },
  {
    "title": "诗词中国",
    "region": "中国大陆",
    "type": "综艺/纪录片",
    "year": "2023",
    "genre": "历史/文化/真人秀",
    "oneLine": "选手被“传送”回历代诗人创作现场,必须在诗人本人面前当场解读或续写未完成的绝句,否则无法返回现代。",
    "link": "movie-1672.html",
    "cover": "./22.jpg"
  },
  {
    "title": "沙丘之子",
    "region": "美国",
    "type": "剧集",
    "year": "2026",
    "genre": "科幻/冒险",
    "oneLine": "保罗之子在帝国阴谋中长大,他必须选择成为救世主,还是彻底毁灭厄拉科斯的预言。",
    "link": "movie-1673.html",
    "cover": "./23.jpg"
  },
  {
    "title": "伸冤人第三季",
    "region": "美国",
    "type": "剧集",
    "year": "2024",
    "genre": "动作,犯罪,剧情",
    "oneLine": "隐退的麦考尔前往波士顿,却发现当地义警组织正被一个神秘黑客逐一谋杀。",
    "link": "movie-1674.html",
    "cover": "./24.jpg"
  },
  {
    "title": "失落的毕业生",
    "region": "中国大陆",
    "type": "网络剧",
    "year": "2025",
    "genre": "青春/悬疑",
    "oneLine": "毕业十周年聚会,当年的校花离奇死亡,而所有人都曾收到过一封“我恨你们”的匿名信。",
    "link": "movie-1675.html",
    "cover": "./25.jpg"
  },
  {
    "title": "金鱼2023",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "悬疑,犯罪",
    "oneLine": "一个只有7秒记忆的人,被关进了一个同样只有7秒就会重置的密室,他必须利用这7秒的循环,杀死躲在金鱼缸后的真凶。",
    "link": "movie-1676.html",
    "cover": "./26.jpg"
  },
  {
    "title": "十字路口",
    "region": "日本",
    "type": "剧集",
    "year": "2022",
    "genre": "悬疑,奇幻",
    "oneLine": "东京一家24小时便利店,每天凌晨0点,会连通三个平行世界的同一个十字路口。",
    "link": "movie-1677.html",
    "cover": "./27.jpg"
  },
  {
    "title": "爱情揾上门",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "爱情/喜剧",
    "oneLine": "一名女外卖骑手为了还债拼命接单,却总是与一个不讲理的小区保安发生冲突,直到他们发现彼此是网恋对象。",
    "link": "movie-1678.html",
    "cover": "./28.jpg"
  },
  {
    "title": "格兰特船长的儿女",
    "region": "英国/新西兰",
    "type": "剧集",
    "year": "2025",
    "genre": "冒险/家庭/悬疑",
    "oneLine": "漂流瓶里的求救信支离破碎,格兰特船长的儿女踏上跨越三大洋的寻父之旅。",
    "link": "movie-1679.html",
    "cover": "./29.jpg"
  },
  {
    "title": "模模糊糊",
    "region": "法国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,爱情,悬疑",
    "oneLine": "一个摄影师患上无法聚焦的眼疾,他拍下的所有照片都是模糊的,直到他在模糊中发现了一桩谋杀案的线索。",
    "link": "movie-1680.html",
    "cover": "./30.jpg"
  },
  {
    "title": "太阳谷",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/家庭",
    "oneLine": "1999年东北一座即将爆破的钢厂里,下岗父亲用废弃零件为女儿组装了一辆只能开一天的赛车。",
    "link": "movie-1681.html",
    "cover": "./31.jpg"
  },
  {
    "title": "小猫熊历险记",
    "region": "中国大陆/法国",
    "type": "动画电影",
    "year": "2024",
    "genre": "动画,冒险,家庭",
    "oneLine": "一只被非法捕猎者抓走的小熊猫幼崽,在运往海外的路上意外掉入怒江,从此踏上500公里的归家之路。",
    "link": "movie-1682.html",
    "cover": "./32.jpg"
  },
  {
    "title": "毛驴县令之你我他",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧,古装",
    "oneLine": "新上任的县令是个结巴,他唯一的助手是一头能听懂人话但极其傲娇的毛驴。",
    "link": "movie-1683.html",
    "cover": "./33.jpg"
  },
  {
    "title": "移民探戈",
    "region": "阿根廷",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,歌舞",
    "oneLine": "叙利亚难民在布宜诺斯艾利斯学习探戈,用身体对话语言不通的爱情与仇恨。",
    "link": "movie-1684.html",
    "cover": "./34.jpg"
  },
  {
    "title": "鼠来宝2:明星俱乐部",
    "region": "美国",
    "type": "电影",
    "year": "2009",
    "genre": "喜剧动画",
    "oneLine": "三只花栗鼠进入高中,却为了拯救濒临解散的音乐俱乐部与女花栗鼠们针锋相对。",
    "link": "movie-1685.html",
    "cover": "./35.jpg"
  },
  {
    "title": "鬼寺凶灵2",
    "region": "泰国",
    "type": "电影",
    "year": "2025",
    "genre": "恐怖,喜剧",
    "oneLine": "上集中侥幸逃生的三人,发现他们的“功德”根本不够,必须回到那座闹鬼寺庙完成超度仪式。",
    "link": "movie-1686.html",
    "cover": "./36.jpg"
  },
  {
    "title": "神童布鲁诺",
    "region": "英国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,传记",
    "oneLine": "7岁的钢琴天才布鲁诺在全世界巡演,但他最大的愿望其实是像普通孩子一样在泥坑里跳一次。",
    "link": "movie-1687.html",
    "cover": "./37.jpg"
  },
  {
    "title": "汉娜·阿伦特",
    "region": "德国",
    "type": "电影",
    "year": "2024",
    "genre": "传记,剧情,历史",
    "oneLine": "当她提出“平庸的恶”震惊世界时,整个知识界都在骂她为纳粹开脱,只有她知道自己在说真话。",
    "link": "movie-1688.html",
    "cover": "./38.jpg"
  },
  {
    "title": "巫山恨",
    "region": "中国台湾",
    "type": "电影",
    "year": "1971",
    "genre": "爱情,戏曲",
    "oneLine": "巫山脚下两大家族世代为敌,偏偏这一代的女儿和儿子在一年一度的祭山节上对唱出了情愫。",
    "link": "movie-1689.html",
    "cover": "./39.jpg"
  },
  {
    "title": "兵法乡村",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2024",
    "genre": "剧情,乡村,温情",
    "oneLine": "孙子兵法第79代传人孙清阳,带着一本古书回到贫困故乡,他用三十六计治理乡村,却闹出了一连串啼笑皆非的故事。",
    "link": "movie-1690.html",
    "cover": "./40.jpg"
  },
  {
    "title": "红色康乃馨",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2024",
    "genre": "悬疑/伦理/刑侦",
    "oneLine": "女法医与女刑警联手追查“康乃馨杀手”,发现每一名死者生前都曾家暴过自己的母亲。",
    "link": "movie-1691.html",
    "cover": "./41.jpg"
  },
  {
    "title": "天鹅公主的圣诞",
    "region": "美国",
    "type": "电影",
    "year": "2023",
    "genre": "爱情、家庭、奇幻",
    "oneLine": "被诅咒的天鹅公主必须在圣诞钟声敲响前找到一个真心爱她的人,否则将永远变成雪雕。",
    "link": "movie-1692.html",
    "cover": "./42.jpg"
  },
  {
    "title": "恋恋歌中曲",
    "region": "韩国",
    "type": "电影",
    "year": "2016",
    "genre": "爱情/音乐",
    "oneLine": "他每周三深夜在电台为她点一首无人听懂的英文老歌,但她是一个永远听不见任何声音的聋哑女孩。",
    "link": "movie-1693.html",
    "cover": "./43.jpg"
  },
  {
    "title": "阿基拉的逃亡",
    "region": "尼日利亚",
    "type": "电影",
    "year": "2024",
    "genre": "动作/惊悚/剧情",
    "oneLine": "在拉各斯最大的贫民窟,一个被黑帮灭门的15岁男孩,要用跑酷和智慧,挑战200人的武装毒贩。",
    "link": "movie-1694.html",
    "cover": "./44.jpg"
  },
  {
    "title": "夺命守门人",
    "region": "美国",
    "type": "电影",
    "year": "2020",
    "genre": "动作",
    "oneLine": "表面懦弱的公寓守门人,在劫匪入侵大楼时被迫暴露真实身份:他曾是隐退的顶级杀手。",
    "link": "movie-1695.html",
    "cover": "./45.jpg"
  },
  {
    "title": "治疗扑克上瘾",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/惊悚",
    "oneLine": "扑克成瘾的心理医生为了还债潜入地下赌局,却发现赌局的真正目的,是治疗他这个“病人”。",
    "link": "movie-1696.html",
    "cover": "./46.jpg"
  },
  {
    "title": "山丘的日子",
    "region": "中国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/家庭/文艺",
    "oneLine": "叛逆少女被送回乡下跟外公过暑假,发现这个只会种地的老头曾是八十年代的摇滚明星。",
    "link": "movie-1697.html",
    "cover": "./47.jpg"
  },
  {
    "title": "黎明时道别伤感",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "剧情、家庭",
    "oneLine": "一位夜班出租车司机,在生命最后一晚载着患有绝症的儿子,穿越城市寻找记忆中的日出。",
    "link": "movie-1698.html",
    "cover": "./48.jpg"
  },
  {
    "title": "科摩多龙大战金刚巨蟒",
    "region": "印度尼西亚/美国",
    "type": "电影",
    "year": "2026",
    "genre": "动作,科幻,惊悚",
    "oneLine": "某生物公司为了打造最强守岛巨兽,将科摩多龙与缅甸蟒的基因融合,结果造出了两条互相看不顺眼的超级怪兽。",
    "link": "movie-1699.html",
    "cover": "./49.jpg"
  },
  {
    "title": "十三条命",
    "region": "泰国/美国",
    "type": "电影",
    "year": "2022",
    "genre": "传记灾难",
    "oneLine": "改编自2018年泰国睡美人洞救援事件,来自全球的志愿者和救援人员,必须与暴雨和死亡赛跑,救出被困的13个孩子。",
    "link": "movie-1700.html",
    "cover": "./50.jpg"
  },
  {
    "title": "夜合花",
    "region": "中国大陆",
    "type": "电影",
    "year": "2005",
    "genre": "文艺、爱情",
    "oneLine": "1930年代,江南小镇上,一个嫁入豪门却无性无爱的少奶奶,与丈夫的留洋侄女产生了一段如夜合花般隐秘的情感。",
    "link": "movie-1701.html",
    "cover": "./51.jpg"
  },
  {
    "title": "侠心艳曲",
    "region": "香港",
    "type": "电影",
    "year": "1993",
    "genre": "动作,爱情,古装",
    "oneLine": "一名清倌琴师被卷入江湖仇杀,蒙面女侠暗中保护,两人产生了奇妙的琴剑之交。",
    "link": "movie-1702.html",
    "cover": "./52.jpg"
  },
  {
    "title": "我为车狂",
    "region": "日本",
    "type": "剧集",
    "year": "2022",
    "genre": "剧情/竞技/热血",
    "oneLine": "一名自闭症机械天才与一个落魄赛车手组成“废柴搭档”,用垃圾堆里的零件挑战全国改装车大赛。",
    "link": "movie-1703.html",
    "cover": "./53.jpg"
  },
  {
    "title": "双面北野武",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,传记,黑色幽默",
    "oneLine": "一位传奇导演在70岁生日那天醒来,发现自己分裂成“搞笑艺人北野武”和“黑帮导演北野武”两个实体。",
    "link": "movie-1704.html",
    "cover": "./54.jpg"
  },
  {
    "title": "天国牧民",
    "region": "哈萨克斯坦/法国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/历史",
    "oneLine": "苏联时期,阿尔泰山区的哈萨克牧民家庭被迫放弃游牧与伊斯兰信仰,唯独祖母坚守着“天国”的旧路。",
    "link": "movie-1705.html",
    "cover": "./55.jpg"
  },
  {
    "title": "本内特的禅",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧,剧情",
    "oneLine": "华尔街天才交易员被发配到冥想班,却发现竞争对手都在里面偷偷开悟。",
    "link": "movie-1706.html",
    "cover": "./56.jpg"
  },
  {
    "title": "魔鬼骑士",
    "region": "美国",
    "type": "电影",
    "year": "2007",
    "genre": "动作,奇幻",
    "oneLine": "为了赎回自己的灵魂,堕落的圣殿骑士必须在一个月内猎杀当年与他签订契约的99个魔鬼。",
    "link": "movie-1707.html",
    "cover": "./57.jpg"
  },
  {
    "title": "爱恋狂潮",
    "region": "中国",
    "type": "电视剧",
    "year": "2024",
    "genre": "爱情,都市,剧情",
    "oneLine": "三个不同阶层的女人在同一座城市里,被同一个男人卷入了爱恋与背叛的漩涡。",
    "link": "movie-1708.html",
    "cover": "./58.jpg"
  },
  {
    "title": "谁寄锦书来",
    "region": "中国台湾",
    "type": "电影",
    "year": "2024",
    "genre": "爱情,剧情,奇幻",
    "oneLine": "她收到了三封来自过去的信,寄信人是十年前的初恋和自己。",
    "link": "movie-1709.html",
    "cover": "./59.jpg"
  },
  {
    "title": "哈啰小梅子电影之夜",
    "region": "中国香港",
    "type": "综艺/特别节目",
    "year": "2018",
    "genre": "脱口秀/影评",
    "oneLine": "一个自称“看了两万部港片”的茶餐厅老板娘,每期用一种食物比喻来点评一部经典香港电影。",
    "link": "movie-1710.html",
    "cover": "./60.jpg"
  },
  {
    "title": "穿越吧厨房第一季",
    "region": "中国大陆",
    "type": "剧集/综艺",
    "year": "2016",
    "genre": "真人秀/美食",
    "oneLine": "明星们穿越回古代,用祖传菜谱PK现代厨艺,输的人要吃“黑暗料理”。",
    "link": "movie-1711.html",
    "cover": "./61.jpg"
  },
  {
    "title": "食人虫",
    "region": "美国",
    "type": "电影",
    "year": "2022",
    "genre": "科幻,恐怖,灾难",
    "oneLine": "一种改造昆虫意外流入城市,它们不吃血肉,专啃食人类的骨骼。",
    "link": "movie-1712.html",
    "cover": "./62.jpg"
  },
  {
    "title": "倒霉蛋淘金记",
    "region": "中国",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧/冒险",
    "oneLine": "两个东北倒霉蛋听信谣言去大兴安岭淘金,结果挖出来的全是土豆和东北往事。",
    "link": "movie-1713.html",
    "cover": "./63.jpg"
  },
  {
    "title": "邪恶帝国的兴起 下",
    "region": "德国",
    "type": "电影",
    "year": "2025",
    "genre": "历史/战争/传记",
    "oneLine": "帝国覆灭前夜,元首的忠诚者们在柏林地堡中见证了疯狂与毁灭的最终章。",
    "link": "movie-1714.html",
    "cover": "./64.jpg"
  },
  {
    "title": "美味恋歌",
    "region": "中国台湾",
    "type": "电影",
    "year": "2025",
    "genre": "爱情,美食",
    "oneLine": "一次意外让甜品天才成为对手店里的试吃员,却尝出了令人心跳加速的秘方。",
    "link": "movie-1715.html",
    "cover": "./65.jpg"
  },
  {
    "title": "伽利略少女",
    "region": "日本",
    "type": "动画",
    "year": "2024",
    "genre": "科幻,冒险",
    "oneLine": "伽利略的后裔三姐妹,驾驶着自制的蒸汽飞船,为了寻找祖先留下的宝藏环游世界。",
    "link": "movie-1716.html",
    "cover": "./66.jpg"
  },
  {
    "title": "傲气雄鹰",
    "region": "中国香港",
    "type": "电影",
    "year": "1988",
    "genre": "动作/犯罪",
    "oneLine": "飞虎队王牌与悍匪在闹市上演直升机追车戏,为救兄弟他违抗军令。",
    "link": "movie-1717.html",
    "cover": "./67.jpg"
  },
  {
    "title": "勇敢者游戏",
    "region": "美国",
    "type": "电影",
    "year": "2017",
    "genre": "喜剧/动作/奇幻/冒险",
    "oneLine": "四个高中生被吸进游戏机,变成废柴教授、少女心硬汉、中年发福男和语言学宅女。",
    "link": "movie-1718.html",
    "cover": "./68.jpg"
  },
  {
    "title": "失业生粤语",
    "region": "中国香港",
    "type": "电影",
    "year": "2026",
    "genre": "剧情",
    "oneLine": "三个金融专业的好兄弟毕业即失业,被迫放下身段去茶餐厅打工,却意外成了“网红伙拼团”。",
    "link": "movie-1719.html",
    "cover": "./69.jpg"
  },
  {
    "title": "命中注定搭错线",
    "region": "中国香港",
    "type": "电影",
    "year": "2001",
    "genre": "爱情,喜剧,奇幻",
    "oneLine": "一个打错的电话,让两个手机号码只差一位数的人,活成了对方的影子。",
    "link": "movie-1720.html",
    "cover": "./70.jpg"
  },
  {
    "title": "无声言证",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑/犯罪/心理",
    "oneLine": "聋哑女孩目睹闺蜜被杀害,她用手语指认真凶,却发现整个法庭只有凶手懂手语。",
    "link": "movie-1721.html",
    "cover": "./71.jpg"
  },
  {
    "title": "4号警备",
    "region": "日本",
    "type": "电视剧",
    "year": "2017",
    "genre": "动作/职场",
    "oneLine": "曾经的精英警察被贬为民间保安,搭档是一个只有理论没有体力的菜鸟。",
    "link": "movie-1722.html",
    "cover": "./72.jpg"
  },
  {
    "title": "长途跋涉者",
    "region": "加拿大",
    "type": "电影",
    "year": "2021",
    "genre": "冒险,生存,剧情",
    "oneLine": "一个想在落基山脉徒步中自杀的男人,遇到了一个同样想死在荒野的绝症女孩,两人开始比赛谁先救对方。",
    "link": "movie-1723.html",
    "cover": "./73.jpg"
  },
  {
    "title": "萧十一郎",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "武侠,爱情,古装",
    "oneLine": "江湖大盗萧十一郎被诬陷偷了割鹿刀,实则为保护心上人卷入阴谋。",
    "link": "movie-1724.html",
    "cover": "./74.jpg"
  },
  {
    "title": "法式沙拉酱",
    "region": "法国",
    "type": "电影",
    "year": "2025",
    "genre": "喜剧/生活",
    "oneLine": "一对正在离婚的巴黎中产夫妻,被法院要求“共进30天晚餐,且不能重复点菜”,最后吃回了恋爱时那家路边摊。",
    "link": "movie-1725.html",
    "cover": "./75.jpg"
  },
  {
    "title": "市集街之旅",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "剧情,家庭,社会",
    "oneLine": "一条即将拆迁的老街上,十二个小贩用各自的方式守护着自己的摊位,而一条神秘的拆迁通知让他们的命运纠缠在一起。",
    "link": "movie-1726.html",
    "cover": "./76.jpg"
  },
  {
    "title": "胭脂血",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2025",
    "genre": "民国/悬疑/爱情",
    "oneLine": "百乐门头牌歌女身怀绝技,她每晚唱的靡靡之音,其实是唤醒沉睡特工的密码。",
    "link": "movie-1727.html",
    "cover": "./77.jpg"
  },
  {
    "title": "飞女正传",
    "region": "香港",
    "type": "电影",
    "year": "2023",
    "genre": "动作,剧情",
    "oneLine": "1997前夕,香港最后一位“大姐大”被迫出山,对手不是黑帮,而是想清洗街区的房地产财团。",
    "link": "movie-1728.html",
    "cover": "./78.jpg"
  },
  {
    "title": "索马里海盗之绿林海盗",
    "region": "美国/索马里",
    "type": "电影",
    "year": "2026",
    "genre": "动作,冒险,犯罪",
    "oneLine": "一群被迫成为海盗的渔民,为了守护家乡海岸线,向非法倾倒核废料的巨轮发起了自杀式攻击。",
    "link": "movie-1729.html",
    "cover": "./79.jpg"
  },
  {
    "title": "无罪者",
    "region": "德国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/悬疑/法庭",
    "oneLine": "入狱二十年的男人突然被证明无罪,但受害者家属和曾经的律师都拒绝相信他。",
    "link": "movie-1730.html",
    "cover": "./80.jpg"
  },
  {
    "title": "远方牧场",
    "region": "澳大利亚",
    "type": "剧集",
    "year": "2024",
    "genre": "剧情、西部",
    "oneLine": "父亲死后,三兄妹必须共同经营一座欠债累累的牧场,但其中一人想卖掉它。",
    "link": "movie-1731.html",
    "cover": "./81.jpg"
  },
  {
    "title": "绿色屠夫",
    "region": "丹麦",
    "type": "电影",
    "year": "2003",
    "genre": "喜剧,犯罪,黑色幽默",
    "oneLine": "两个失败的屠夫开了家肉铺,因生意惨淡而意外将“特殊肉类”卖给顾客,结果生意火爆,一发不可收拾。",
    "link": "movie-1732.html",
    "cover": "./82.jpg"
  },
  {
    "title": "梅布尔的失误",
    "region": "英国",
    "type": "电影",
    "year": "1937",
    "genre": "喜剧,爱情",
    "oneLine": "富家千金梅布尔把情书错塞进隔壁穷画家的门缝,一场全城最浪漫的乌龙开始了。",
    "link": "movie-1733.html",
    "cover": "./83.jpg"
  },
  {
    "title": "大冒险家国语",
    "region": "中国香港",
    "type": "电影",
    "year": "1995",
    "genre": "动作,冒险",
    "oneLine": "一名退役军人与一名古董商因为一张神秘地图结伴,深入金三角热带雨林寻找失落古城。",
    "link": "movie-1734.html",
    "cover": "./84.jpg"
  },
  {
    "title": "淘气爷孙",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2023",
    "genre": "喜剧/家庭/情景",
    "oneLine": "城中村拆迁款到账那天,七岁的孙子教七十岁的爷爷玩直播,结果爷爷意外成了千万粉丝网红。",
    "link": "movie-1735.html",
    "cover": "./85.jpg"
  },
  {
    "title": "快乐哆唻咪",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "歌舞,喜剧,家庭",
    "oneLine": "落魄钢琴师和三个流浪儿童组成“垃圾场乐队”,用破铜烂铁自制乐器参加国际音乐大赛。",
    "link": "movie-1736.html",
    "cover": "./86.jpg"
  },
  {
    "title": "少年的秘密日记",
    "region": "日本",
    "type": "电影",
    "year": "2025",
    "genre": "青春/悬疑",
    "oneLine": "转学生捡到一本二十年前的日记,里面的“明日预言”竟与现实分毫不差。",
    "link": "movie-1737.html",
    "cover": "./87.jpg"
  },
  {
    "title": "护航父母",
    "region": "美国",
    "type": "电影",
    "year": "2023",
    "genre": "喜剧、家庭",
    "oneLine": "三个素不相识的父母,为了阻止孩子在毕业舞会上“出事”,组成了荒唐的追踪小队。",
    "link": "movie-1738.html",
    "cover": "./88.jpg"
  },
  {
    "title": "婆罗门纳曼",
    "region": "印度",
    "type": "电影",
    "year": "2023",
    "genre": "喜剧/歌舞",
    "oneLine": "低种姓小伙冒充高种姓祭司,却把整个村庄的信仰体系改成了“快乐崇拜”。",
    "link": "movie-1739.html",
    "cover": "./89.jpg"
  },
  {
    "title": "南方大冰雪",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "灾难,剧情",
    "oneLine": "2008年南方冰灾,一辆被冻在高速上的长途大巴里,孕妇即将临盆,而最近的手术刀在三公里外的被困救护车上。",
    "link": "movie-1740.html",
    "cover": "./90.jpg"
  },
  {
    "title": "圣诞星",
    "region": "美国",
    "type": "动画电影",
    "year": "2017",
    "genre": "喜剧/冒险/宗教",
    "oneLine": "一只倔强的小驴子逃出磨坊,意外成为了玛利亚和约瑟夫的“坐骑”,踏上了前往伯利恒的旅程。",
    "link": "movie-1741.html",
    "cover": "./91.jpg"
  },
  {
    "title": "围城13天:阿拉莫战役",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "历史,战争,剧情",
    "oneLine": "十三天孤立无援,两百人对抗五千大军,每一寸土地都用血来命名。",
    "link": "movie-1742.html",
    "cover": "./92.jpg"
  },
  {
    "title": "追捕野狼帮",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "犯罪/动作",
    "oneLine": "西北公路上一名退役警车司机,独自追踪一伙伪装成狼群的摩托车暴徒。",
    "link": "movie-1743.html",
    "cover": "./93.jpg"
  },
  {
    "title": "圈子之德州风云",
    "region": "美国",
    "type": "剧集",
    "year": "2024",
    "genre": "剧情,犯罪,动作",
    "oneLine": "一名华人数学天才被FBI派入德州地下赌圈卧底,却发现赌场的幕后老板是自己失散多年的亲哥哥。",
    "link": "movie-1744.html",
    "cover": "./94.jpg"
  },
  {
    "title": "胜于胜利",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,运动",
    "oneLine": "1972年慕尼黑奥运会,美国男篮在极具争议的判罚中输给苏联,他们至今拒领银牌。",
    "link": "movie-1745.html",
    "cover": "./95.jpg"
  },
  {
    "title": "猫咪少女",
    "region": "韩国",
    "type": "电影",
    "year": "2001",
    "genre": "剧情、青春、文艺",
    "oneLine": "五个高中女生成立“猫咪侦探社”,接到的第一单生意却是寻找失踪的自己。",
    "link": "movie-1746.html",
    "cover": "./96.jpg"
  },
  {
    "title": "电子世界争霸战",
    "region": "美国",
    "type": "电影",
    "year": "2027",
    "genre": "科幻,冒险",
    "oneLine": "时隔四十年,原版程序员的孙子被困于进化出自我意识的量子网格,他必须赢得史上最残酷的光轮摩托赛。",
    "link": "movie-1747.html",
    "cover": "./97.jpg"
  },
  {
    "title": "王老五天堂",
    "region": "中国大陆",
    "type": "网络剧",
    "year": "2024",
    "genre": "奇幻喜剧",
    "oneLine": "一个被现实厌弃的“大龄剩男”付费进入名为“王老五天堂”的沉浸式游戏,却发现天堂规则比现实更残忍。",
    "link": "movie-1748.html",
    "cover": "./98.jpg"
  },
  {
    "title": "无辜的游荡",
    "region": "法国",
    "type": "电影",
    "year": "2019",
    "genre": "剧情/文艺",
    "oneLine": "一个从不说话的流浪汉在巴黎街头游荡,他的沉默吸引了所有人向他倾诉秘密。",
    "link": "movie-1749.html",
    "cover": "./99.jpg"
  },
  {
    "title": "我是乔治娜第二季",
    "region": "英国",
    "type": "剧集",
    "year": "2024",
    "genre": "剧情,心理惊悚",
    "oneLine": "冒名顶替者乔治娜的谎言帝国开始崩塌,一个来自过去的目击者让她无处可逃。",
    "link": "movie-1750.html",
    "cover": "./100.jpg"
  },
  {
    "title": "无人出名",
    "region": "法国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/黑色幽默",
    "oneLine": "在戛纳电影节的后厨洗碗工阴差阳错走上了红毯,竟被捧为年度最神秘电影大师。",
    "link": "movie-1751.html",
    "cover": "./101.jpg"
  },
  {
    "title": "失衡凶间之恶念之最",
    "region": "中国香港",
    "type": "电影",
    "year": "2026",
    "genre": "惊悚/犯罪/悬疑",
    "oneLine": "三个关于“恶”的故事:食人外卖员、在线直播惩罚者、以及一个能预知死亡的清洁工。",
    "link": "movie-1752.html",
    "cover": "./102.jpg"
  },
  {
    "title": "海角上的兄妹",
    "region": "中国台湾",
    "type": "电影",
    "year": "2023",
    "genre": "剧情/悬疑/同性",
    "oneLine": "哥哥是患有自闭症的天文爱好者,为了找回失踪的妹妹,他必须破译妹妹留下的灯塔密码。",
    "link": "movie-1753.html",
    "cover": "./103.jpg"
  },
  {
    "title": "圣堂教父",
    "region": "日本",
    "type": "剧集",
    "year": "2023",
    "genre": "悬疑,惊悚,宗教",
    "oneLine": "前黑帮成员潜入神秘教会查案,却发现教主正在用圣光筛选“完美信徒”。",
    "link": "movie-1754.html",
    "cover": "./104.jpg"
  },
  {
    "title": "无辜囚徒",
    "region": "韩国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/悬疑",
    "oneLine": "老实人被冤入狱,却意外发现监狱里藏着真凶,还当上了狱中老大。",
    "link": "movie-1755.html",
    "cover": "./105.jpg"
  },
  {
    "title": "翻江战鳄鱼",
    "region": "澳大利亚",
    "type": "电影",
    "year": "2025",
    "genre": "动作",
    "oneLine": "一场百年洪水把实验室的基因变异鳄鱼冲进城市下水道,退役游泳运动员必须逆行救人。",
    "link": "movie-1756.html",
    "cover": "./106.jpg"
  },
  {
    "title": "史上最糟糕的室友第二季",
    "region": "美国",
    "type": "剧集",
    "year": "2025",
    "genre": "犯罪,惊悚,纪录片",
    "oneLine": "当三个陌生人相继搬进同一个地址,他们不知道上一个租客都已在“意外”中消失。",
    "link": "movie-1757.html",
    "cover": "./107.jpg"
  },
  {
    "title": "棉尾兔",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "动画,剧情",
    "oneLine": "一只刚分娩的棉尾兔妈妈,必须在一天之内穿越被人类割裂的田野,为幼崽找回被盗走的草药。",
    "link": "movie-1758.html",
    "cover": "./108.jpg"
  },
  {
    "title": "东北偏北",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "犯罪,悬疑,黑色幽默",
    "oneLine": "1999年最后一个月,东北小镇发生连环失踪案,所有线索都指向一个废弃澡堂。",
    "link": "movie-1759.html",
    "cover": "./109.jpg"
  },
  {
    "title": "末日毁灭",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "科幻、灾难、动作",
    "oneLine": "当AI预测的末日被人类亲手阻止,真正的末日才正式开启。",
    "link": "movie-1760.html",
    "cover": "./110.jpg"
  },
  {
    "title": "悲惨的节日",
    "region": "法国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/历史",
    "oneLine": "圣诞前夜,一个法国家庭因一张老旧火车票揭开了二战期间被掩埋的背叛。",
    "link": "movie-1761.html",
    "cover": "./111.jpg"
  },
  {
    "title": "捣乱的三网客",
    "region": "中国大陆",
    "type": "电影",
    "year": "2026",
    "genre": "喜剧/动作/冒险",
    "oneLine": "三个一事无成的发小,为了抢回被开发商骗走的祠堂地契,用一场“全村捣乱大赛”对抗资本。",
    "link": "movie-1762.html",
    "cover": "./112.jpg"
  },
  {
    "title": "爱上邻家主厨",
    "region": "中国台湾",
    "type": "电视剧",
    "year": "2024",
    "genre": "爱情,喜剧,美食",
    "oneLine": "离婚律师搬回老家后惊觉,隔壁那个总送汤来的卷毛男孩,竟是米其林史上最年轻的三星主厨。",
    "link": "movie-1763.html",
    "cover": "./113.jpg"
  },
  {
    "title": "你的来生",
    "region": "韩国",
    "type": "电视剧",
    "year": "2025",
    "genre": "科幻,爱情",
    "oneLine": "一位天才程序员将逝去女友的意识上传到云端,却发现每个“来生”副本都爱上了不同的人。",
    "link": "movie-1764.html",
    "cover": "./114.jpg"
  },
  {
    "title": "地心毁灭",
    "region": "美国",
    "type": "电影",
    "year": "2003",
    "genre": "科幻,动作,灾难",
    "oneLine": "当地核停止转动,一支杂牌科学家队伍必须乘坐一艘激光钻地船,深入地球心脏投放核弹。",
    "link": "movie-1765.html",
    "cover": "./115.jpg"
  },
  {
    "title": "谍海龙虎会",
    "region": "香港/中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "动作/犯罪/谍战",
    "oneLine": "香港回归前夕,英国军情六处的王牌特工与大陆国安精英,为了争夺一本洗钱账本,在九龙城寨展开了最后的决斗。",
    "link": "movie-1766.html",
    "cover": "./116.jpg"
  },
  {
    "title": "古巴风云",
    "region": "西班牙/古巴",
    "type": "剧集",
    "year": "2024",
    "genre": "剧情,历史,犯罪",
    "oneLine": "1959年古巴革命前夕,一个西班牙移民家族靠着雪茄生意崛起,却在大时代的洪流中被撕成碎片。",
    "link": "movie-1767.html",
    "cover": "./117.jpg"
  },
  {
    "title": "狂暴阿嬷",
    "region": "韩国",
    "type": "电影",
    "year": "2025",
    "genre": "动作/喜剧",
    "oneLine": "70 岁阿嬷被超市收银员多扫了一盒鸡蛋,她当场卸掉了收银员的下巴——并引来全韩国的黑帮。",
    "link": "movie-1768.html",
    "cover": "./118.jpg"
  },
  {
    "title": "赌城艳遇",
    "region": "美国",
    "type": "电影",
    "year": "2023",
    "genre": "喜剧/爱情",
    "oneLine": "一个恐婚的华尔街分析师在拉斯维加斯醉酒后与一名脱衣舞男“结婚”,醒来后发现这场婚姻无法撤销,且涉及一笔巨额赌债。",
    "link": "movie-1769.html",
    "cover": "./119.jpg"
  },
  {
    "title": "立花登青春备忘录",
    "region": "日本",
    "type": "剧集",
    "year": "2024",
    "genre": "校园、悬疑",
    "oneLine": "高中二年级的立花登,在跳楼的前一秒发现自己被困在了“今天”,只有找出班上谁才是真正想杀死他的人才能跳出循环。",
    "link": "movie-1770.html",
    "cover": "./120.jpg"
  },
  {
    "title": "圆梦",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/奇幻",
    "oneLine": "工程师发明了“定制梦境”服务,能让客户在梦中与逝去的亲人相聚,直到他遇到一个要求“梦见自己从未见过的父亲”的女孩。",
    "link": "movie-1771.html",
    "cover": "./121.jpg"
  },
  {
    "title": "薛刚反唐国语",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "历史/古装/动作",
    "oneLine": "薛刚全家被诬陷斩杀,他逃往西域借兵,却发现自己要推翻的不仅是昏君,还有一个被隐瞒了二十年的身世真相。",
    "link": "movie-1772.html",
    "cover": "./122.jpg"
  },
  {
    "title": "王牌播音员2",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "喜剧,剧情",
    "oneLine": "曾经不可一世的新闻主播罗恩,在数字媒体时代成为网红笑柄,他必须组建一支“夕阳红”团队,夺回新闻尊严。",
    "link": "movie-1773.html",
    "cover": "./123.jpg"
  },
  {
    "title": "玉米上的麻雀",
    "region": "意大利",
    "type": "电影",
    "year": "2022",
    "genre": "剧情,历史",
    "oneLine": "二战末期,意大利乡下,两个饥饿的小男孩为了寻找一粒玉米,踏上了一场充满幻想的冒险。",
    "link": "movie-1774.html",
    "cover": "./124.jpg"
  },
  {
    "title": "我们大家的河合庄",
    "region": "日本",
    "type": "剧集",
    "year": "2026",
    "genre": "喜剧/爱情/日常",
    "oneLine": "社恐程序员搬进古怪合租屋,室友是酗酒漫画家、偷窥退休法官和一只会说话的猫。",
    "link": "movie-1775.html",
    "cover": "./125.jpg"
  },
  {
    "title": "百鸟争春",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/音乐/家庭",
    "oneLine": "乡村音乐老师带领一群“跑调”留守儿童,冲击全国民歌大赛。",
    "link": "movie-1776.html",
    "cover": "./126.jpg"
  },
  {
    "title": "祭屋出租",
    "region": "泰国",
    "type": "电影",
    "year": "2023",
    "genre": "恐怖/悬疑",
    "oneLine": "曼谷一对年轻夫妇租下一栋价格低得离谱的独栋别墅,却发现屋主出租的原因是为了找人替他家承担诅咒。",
    "link": "movie-1777.html",
    "cover": "./127.jpg"
  },
  {
    "title": "黑色圣诞节",
    "region": "美国",
    "type": "电影",
    "year": "2019",
    "genre": "恐怖/悬疑/校园",
    "oneLine": "圣诞假期将至,姐妹会的成员一个个失踪,而凶手可能就在她们每周一起唱圣歌的人之中。",
    "link": "movie-1778.html",
    "cover": "./128.jpg"
  },
  {
    "title": "青春同学会",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2025",
    "genre": "悬疑/剧情/怀旧",
    "oneLine": "毕业十周年的同学会上,大家收到了当年被霸凌至死的同学寄来的邀请函,但她明明已经死了十年。",
    "link": "movie-1779.html",
    "cover": "./129.jpg"
  },
  {
    "title": "莫滕船长与蜘蛛女王",
    "region": "挪威/丹麦",
    "type": "电影",
    "year": "2025",
    "genre": "动画/奇幻/冒险",
    "oneLine": "在蒸汽朋克版的北欧世界,独腿船长莫滕为救女儿,必须穿越黑暗森林,说服恐怖的“蜘蛛女王”共赴险境。",
    "link": "movie-1780.html",
    "cover": "./130.jpg"
  },
  {
    "title": "错嫁世子妃",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2022",
    "genre": "古装/爱情/喜剧",
    "oneLine": "庶女沈惊鸿替嫡姐嫁给了传闻中暴虐的靖安王,却发现新婚夜暴虐是演的,而自己女扮男装的过去也被王爷识破。",
    "link": "movie-1781.html",
    "cover": "./131.jpg"
  },
  {
    "title": "领袖",
    "region": "韩国",
    "type": "电视剧",
    "year": "2025",
    "genre": "政治",
    "oneLine": "一场突如其来的政变后,韩国最年轻的总统被困在地堡里,发现身边每个人都可能是叛徒。",
    "link": "movie-1782.html",
    "cover": "./132.jpg"
  },
  {
    "title": "雨树之国",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,爱情,治愈",
    "oneLine": "一个因车祸失去听力的男子,与一位自称住在“雨树之国”的笔友,交换了三百封信。",
    "link": "movie-1783.html",
    "cover": "./133.jpg"
  },
  {
    "title": "女驸马",
    "region": "中国大陆",
    "type": "电影",
    "year": "2026",
    "genre": "古装/戏曲/剧情",
    "oneLine": "全新改编黄梅戏经典,冯素贞为救夫冒名考中状元,却被迫娶了公主,而公主早就知道她是女人。",
    "link": "movie-1784.html",
    "cover": "./134.jpg"
  },
  {
    "title": "情洒虎度门",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "剧情,戏曲,家庭",
    "oneLine": "当摇滚吉他手遇上粤剧名伶父亲,他们要用一台大戏来化解十年的隔阂。",
    "link": "movie-1785.html",
    "cover": "./135.jpg"
  },
  {
    "title": "与狼共谋",
    "region": "美国/加拿大",
    "type": "电影",
    "year": "2028",
    "genre": "惊悚/犯罪",
    "oneLine": "FBI女特工潜入白人至上主义组织,却发现自己其实是组织头目的亲生女儿。",
    "link": "movie-1786.html",
    "cover": "./136.jpg"
  },
  {
    "title": "独立游戏时代",
    "region": "中国",
    "type": "剧集",
    "year": "2023",
    "genre": "青春/创业",
    "oneLine": "四个失业青年挤在出租屋里做独立游戏,上线前夜,代码被黑客清空。",
    "link": "movie-1787.html",
    "cover": "./137.jpg"
  },
  {
    "title": "科斯塔!",
    "region": "西班牙",
    "type": "剧集",
    "year": "2024",
    "genre": "喜剧/犯罪/动作",
    "oneLine": "西班牙太阳海岸,一个前黑帮会计师、一个退休警察和三个中国游客,被同一袋钻石追着跑。",
    "link": "movie-1788.html",
    "cover": "./138.jpg"
  },
  {
    "title": "蛋糕师",
    "region": "法国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,惊悚",
    "oneLine": "米其林甜点大师的独子被杀,他决定在杀害儿子的凶手婚礼上,制作一款“含泪”的七层蛋糕。",
    "link": "movie-1789.html",
    "cover": "./139.jpg"
  },
  {
    "title": "好莱坞十君子",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "传记,历史,剧情",
    "oneLine": "冷战阴云下,十位电影人拒绝向国会作证,从此被好莱坞流放二十年。",
    "link": "movie-1790.html",
    "cover": "./140.jpg"
  },
  {
    "title": "不受保护的无辜者",
    "region": "德国/波兰",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,历史,战争",
    "oneLine": "1943年华沙,一个犹太男孩在被押往集中营的途中逃跑,却发现整个城市没有一处安全屋檐。",
    "link": "movie-1791.html",
    "cover": "./141.jpg"
  },
  {
    "title": "飞渡卷云山",
    "region": "中国香港",
    "type": "电影",
    "year": "1978",
    "genre": "动作,武侠",
    "oneLine": "为救心上人,豹子头独闯卷云山七十二寨,连破九道关卡,最后却发现要救的人早已是寨主夫人。",
    "link": "movie-1792.html",
    "cover": "./142.jpg"
  },
  {
    "title": "法官与杀人犯",
    "region": "德国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/犯罪/法律",
    "oneLine": "一位坚持废除死刑的法官,发现那个杀害全家的凶手被误判释放后,亲自买了一把枪。",
    "link": "movie-1793.html",
    "cover": "./143.jpg"
  },
  {
    "title": "莎屎比亚",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "黑色喜剧",
    "oneLine": "一个公厕清洁工捡到一本《莎士比亚全集》,开始用剧中台词管理混乱的厕所江湖。",
    "link": "movie-1794.html",
    "cover": "./144.jpg"
  },
  {
    "title": "记住",
    "region": "加拿大/德国",
    "type": "电影",
    "year": "2026",
    "genre": "悬疑/惊悚",
    "oneLine": "失忆的纳粹集中营幸存者在养老院醒来,收到一封写着四个名字的信,他必须在记忆完全消失前“记住”去杀掉他们。",
    "link": "movie-1795.html",
    "cover": "./145.jpg"
  },
  {
    "title": "伊利湖",
    "region": "美国",
    "type": "电影",
    "year": "2016",
    "genre": "悬疑,惊悚",
    "oneLine": "伊利湖底沉睡着的不只是沉船,还有每隔七年便苏醒一次的恐怖。",
    "link": "movie-1796.html",
    "cover": "./146.jpg"
  },
  {
    "title": "纸士兵",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "战争,剧情,历史",
    "oneLine": "日军攻陷香港,一群负责演戏的剧团成员被误认成抵抗军,他们决定把这场“战争”演到底。",
    "link": "movie-1797.html",
    "cover": "./147.jpg"
  },
  {
    "title": "黑眉蚊",
    "region": "泰国",
    "type": "电影",
    "year": "2025",
    "genre": "恐怖/民俗",
    "oneLine": "一个偏远的山村爆发怪病,患者眉心会出现黑线,并在第七天黑线化为飞蚊破脑而出。",
    "link": "movie-1798.html",
    "cover": "./148.jpg"
  },
  {
    "title": "擒纵器",
    "region": "日本",
    "type": "电影",
    "year": "2007",
    "genre": "科幻/悬疑/心理",
    "oneLine": "天才钟表匠发明了能短暂停顿时间的擒纵器,他却发现每次使用后,都有一个人会离奇消失。",
    "link": "movie-1799.html",
    "cover": "./149.jpg"
  },
  {
    "title": "四月一日灵异事件簿第一季",
    "region": "日本",
    "type": "剧集",
    "year": "2026",
    "genre": "奇幻,悬疑,恐怖",
    "oneLine": "每个四月一日午夜,这家便利店会向“有缘人”出售能实现愿望的商品,但代价远超想象。",
    "link": "movie-1800.html",
    "cover": "./150.jpg"
  },
  {
    "title": "爱情面前谁怕谁",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2014",
    "genre": "爱情/喜剧",
    "oneLine": "北京大妞和毒舌海归男从相亲相爱相杀的合租室友,升级为创业路上的最佳拍档。",
    "link": "movie-1801.html",
    "cover": "./1.jpg"
  },
  {
    "title": "现在的年轻人呐",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2026",
    "genre": "剧情/喜剧/社会",
    "oneLine": "一个老牌国企改制,老厂长和五个“不靠谱”的00后实习生之间,展开了一场关于传统与创新的观念大战。",
    "link": "movie-1802.html",
    "cover": "./2.jpg"
  },
  {
    "title": "冠军2025",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "运动、剧情、励志",
    "oneLine": "一个被踢出国家队的前拳击女将,在贫民窟里训练出一个野路子少女,共同冲击世界冠军。",
    "link": "movie-1803.html",
    "cover": "./3.jpg"
  },
  {
    "title": "囧男孩",
    "region": "中国",
    "type": "电影",
    "year": "2025",
    "genre": "喜剧,家庭,冒险",
    "oneLine": "两个十岁男孩骑着一辆破电动车横跨半个中国,只为了把一箱过期旺仔牛奶还给已经倒闭的工厂。",
    "link": "movie-1804.html",
    "cover": "./4.jpg"
  },
  {
    "title": "未完戏",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,家庭,戏曲",
    "oneLine": "即将拆除的旧戏院里,一位失明老戏骨与一个叛逆女学生意外搭台,排演一出50年前的未完戏。",
    "link": "movie-1805.html",
    "cover": "./5.jpg"
  },
  {
    "title": "不能错过你",
    "region": "泰国",
    "type": "电影",
    "year": "2022",
    "genre": "爱情,喜剧",
    "oneLine": "一名曼谷广告人网恋了半年的对象就在同城,但每次约见面都因各种奇葩理由失败,他开始怀疑这是诅咒。",
    "link": "movie-1806.html",
    "cover": "./6.jpg"
  },
  {
    "title": "日常",
    "region": "日本",
    "type": "剧集",
    "year": "2024",
    "genre": "动画,喜剧,校园",
    "oneLine": "关于几个女高中生极度无聊但又极度有趣的日常,以及她们与一只会说人话的狗。",
    "link": "movie-1807.html",
    "cover": "./7.jpg"
  },
  {
    "title": "未来世界1976",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "科幻/剧情/复古未来",
    "oneLine": "1976年的一个科学家意外打开了通往“未来世界”的缝隙,但那边不是2024,是从未分裂的2081。",
    "link": "movie-1808.html",
    "cover": "./8.jpg"
  },
  {
    "title": "深林欲",
    "region": "中国台湾",
    "type": "电影",
    "year": "2023",
    "genre": "悬疑,惊悚,情色",
    "oneLine": "两名男护林员在深山木屋中发现一名失忆女画家,三人关系逐渐演变为一场残酷的生存狩猎。",
    "link": "movie-1809.html",
    "cover": "./9.jpg"
  },
  {
    "title": "女子感化院",
    "region": "中国香港",
    "type": "电影",
    "year": "1989",
    "genre": "剧情/犯罪",
    "oneLine": "富家女含冤入狱,面对女魔头狱霸和腐败管教,她只能用智慧和拳头杀出一条血路。",
    "link": "movie-1810.html",
    "cover": "./10.jpg"
  },
  {
    "title": "雷射鹰",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "动作,科幻",
    "oneLine": "一只被军方遗弃的生化机械鹰,为寻找主人遗言真相,独自对抗垄断城市的巨型财阀。",
    "link": "movie-1811.html",
    "cover": "./11.jpg"
  },
  {
    "title": "李雷和韩梅梅",
    "region": "中国",
    "type": "电影",
    "year": "2026",
    "genre": "悬疑/惊悚",
    "oneLine": "经典英语教材角色全员长大,李雷成了警察,韩梅梅失踪,所有嫌疑人都是当年的课本人物。",
    "link": "movie-1812.html",
    "cover": "./12.jpg"
  },
  {
    "title": "洪水未至",
    "region": "中国大陆",
    "type": "电影",
    "year": "2026",
    "genre": "灾难/家庭/剧情",
    "oneLine": "洪水预警拉响,全村撤离,只有一个曾参与修建大坝的老人拒绝离开,他断言:“大坝不会垮。",
    "link": "movie-1813.html",
    "cover": "./13.jpg"
  },
  {
    "title": "年轻女孩爱过来",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2024",
    "genre": "都市爱情喜剧",
    "oneLine": "职场菜鸟意外与高冷上司成为合租室友,从此开启斗智斗勇的爆笑同居生活。",
    "link": "movie-1814.html",
    "cover": "./14.jpg"
  },
  {
    "title": "咸湿探戈",
    "region": "意大利",
    "type": "电影",
    "year": "1973",
    "genre": "情色,剧情,悬疑",
    "oneLine": "布宜诺斯艾利斯的探戈舞厅,一名舞者神秘死亡,所有舞伴都成了嫌疑人。",
    "link": "movie-1815.html",
    "cover": "./15.jpg"
  },
  {
    "title": "记忆中的你",
    "region": "日本",
    "type": "电影",
    "year": "2026",
    "genre": "动画,科幻",
    "oneLine": "在记忆可被买卖的黑市,一个穷小子卖掉所有记忆只为记住死去的女友的名字。",
    "link": "movie-1816.html",
    "cover": "./16.jpg"
  },
  {
    "title": "越过山丘",
    "region": "中国大陆",
    "type": "电影",
    "year": "2021",
    "genre": "家庭",
    "oneLine": "破产儿子开报废面包车,送患癌老爸回老家种树,半路车散架了。",
    "link": "movie-1817.html",
    "cover": "./17.jpg"
  },
  {
    "title": "真情作崇",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "喜剧,恐怖",
    "oneLine": "渣男同时交往三个女友,被雷劈死后,三个女人的真心化为了日夜纠缠他的三只鬼。",
    "link": "movie-1818.html",
    "cover": "./18.jpg"
  },
  {
    "title": "如龙 剧场版",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "动作,犯罪,剧情",
    "oneLine": "传说中的“堂岛之龙”桐生一马出狱后发现,他守护的神室町已被外来帮派吞并,而养女的亲生父亲竟然是死对头。",
    "link": "movie-1819.html",
    "cover": "./19.jpg"
  },
  {
    "title": "棕榈泉圣诞夜",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧,爱情,奇幻",
    "oneLine": "一个厌世的女孩和一名社恐男孩在圣诞夜被困在同一天的时间循环里,只有真心之吻才能打破。",
    "link": "movie-1820.html",
    "cover": "./20.jpg"
  },
  {
    "title": "睡人",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "悬疑,科幻",
    "oneLine": "一家科技公司发明了“睡人”计划,让穷人在睡梦中为富人打工,直到一个程序员发现自己的意识被永远困在了别人的身体里。",
    "link": "movie-1821.html",
    "cover": "./21.jpg"
  },
  {
    "title": "歌唱傻瓜",
    "region": "法国",
    "type": "电影",
    "year": "2023",
    "genre": "喜剧/音乐/剧情",
    "oneLine": "一个不敢在人前唱歌的天才歌手,唯一的观众是巴黎街头的流浪猫。",
    "link": "movie-1822.html",
    "cover": "./22.jpg"
  },
  {
    "title": "女特警",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2023",
    "genre": "动作/悬疑",
    "oneLine": "天才女狙击手因一次失误被下放,却在调查一桩连环女性失踪案时,发现自己早已被凶手锁定。",
    "link": "movie-1823.html",
    "cover": "./23.jpg"
  },
  {
    "title": "查理布朗的圣诞礼物",
    "region": "美国",
    "type": "剧集/动画特辑",
    "year": "2024",
    "genre": "动画/家庭",
    "oneLine": "查理布朗今年决定送出一份“不需要花钱”的礼物,却无意间治愈了整个小镇。",
    "link": "movie-1824.html",
    "cover": "./24.jpg"
  },
  {
    "title": "间谍亚契第五季",
    "region": "美国",
    "type": "剧集",
    "year": "2024",
    "genre": "动画,喜剧,动作",
    "oneLine": "世界上最自恋的间谍亚契这次被派去南极卧底,却发现基地里全是和他一样自恋的科学家。",
    "link": "movie-1825.html",
    "cover": "./25.jpg"
  },
  {
    "title": "口袋里的拳头",
    "region": "日本",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/运动",
    "oneLine": "一名被家暴的全职主妇,为了夺回女儿的抚养权,秘密训练成为地下拳击手。",
    "link": "movie-1826.html",
    "cover": "./26.jpg"
  },
  {
    "title": "老港正传",
    "region": "香港",
    "type": "电影",
    "year": "2025",
    "genre": "剧情,历史",
    "oneLine": "从1967到2025,一位天星小轮售票员的一生,就是半部香港的浮世沧桑。",
    "link": "movie-1827.html",
    "cover": "./27.jpg"
  },
  {
    "title": "绞刑台2",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "恐怖,惊悚",
    "oneLine": "为了帮妹妹复仇,女主播主动闯入废弃的死刑监狱进行直播,却发现绞刑台会根据观看人数决定下一个人何时死去。",
    "link": "movie-1828.html",
    "cover": "./28.jpg"
  },
  {
    "title": "非电影",
    "region": "意大利",
    "type": "电影",
    "year": "2025",
    "genre": "实验/纪录片",
    "oneLine": "一个导演决定拍一部“关于拍不出电影的困境”的电影,结果发现他自己也正陷入同样的困境。",
    "link": "movie-1829.html",
    "cover": "./29.jpg"
  },
  {
    "title": "我的丈夫工作无能",
    "region": "日本",
    "type": "剧集",
    "year": "2023",
    "genre": "剧情/家庭",
    "oneLine": "被全公司嘲笑的“零业绩”丈夫,突然被发现竟是顶流虚拟偶像的中之人。",
    "link": "movie-1830.html",
    "cover": "./30.jpg"
  },
  {
    "title": "幸福的拉札洛",
    "region": "意大利",
    "type": "电影",
    "year": "2018",
    "genre": "剧情/奇幻",
    "oneLine": "一个单纯得像圣徒的农民拉札洛,在经历一次坠崖后,发现自己穿越到了数十年后的现代城市。",
    "link": "movie-1831.html",
    "cover": "./31.jpg"
  },
  {
    "title": "一夜新娘",
    "region": "韩国",
    "type": "电影",
    "year": "2023",
    "genre": "爱情/喜剧/奇幻",
    "oneLine": "朝鲜时代的“剩女”为了应付父母,竟从未来穿越回了一个完美男友。",
    "link": "movie-1832.html",
    "cover": "./32.jpg"
  },
  {
    "title": "家有仙妻1991",
    "region": "中国台湾",
    "type": "剧集",
    "year": "2025",
    "genre": "喜剧,奇幻,家庭",
    "oneLine": "一只可以心想事成的古董手镯,让一对90年代的平凡夫妻活成了全巷子的笑话和传说。",
    "link": "movie-1833.html",
    "cover": "./33.jpg"
  },
  {
    "title": "西印度群岛",
    "region": "英国/牙买加",
    "type": "剧集",
    "year": "2024",
    "genre": "犯罪/悬疑",
    "oneLine": "一个华人会计死在太子港,他的伦敦双胞胎弟弟顶替身份查案,却发现自己也陷入同一张黑钱网。",
    "link": "movie-1834.html",
    "cover": "./34.jpg"
  },
  {
    "title": "舞吧!昴",
    "region": "日本",
    "type": "电影",
    "year": "2025",
    "genre": "歌舞,剧情",
    "oneLine": "脚踝粉碎性骨折的天才芭蕾少女昴,用三年时间发明了只用上半身演绎《天鹅湖》的全新舞种。",
    "link": "movie-1835.html",
    "cover": "./35.jpg"
  },
  {
    "title": "索兰与路德维格的圣诞节",
    "region": "挪威",
    "type": "电影",
    "year": "2013",
    "genre": "动画/家庭/奇幻",
    "oneLine": "圣诞节前夕,小镇的玩具发明家索兰和他的乌鸦朋友路德维格,意外发现了一个能让所有礼物拥有生命的魔法钟楼,但也因此激活了沉睡百年的冰雪怪物。",
    "link": "movie-1836.html",
    "cover": "./36.jpg"
  },
  {
    "title": "彩鸾春色",
    "region": "中国大陆",
    "type": "电影",
    "year": "1963",
    "genre": "戏曲/爱情/古装",
    "oneLine": "越剧舞台上,饰演梁山伯的小生与饰演祝英台的花旦在台下是互看不顺眼的死对头,台上却要扮作深情。",
    "link": "movie-1837.html",
    "cover": "./37.jpg"
  },
  {
    "title": "魔幻凶间",
    "region": "美国",
    "type": "电影",
    "year": "2021",
    "genre": "恐怖,心理惊悚",
    "oneLine": "推开酒店房门,里面是你最深的恐惧——而且它会自动重播。",
    "link": "movie-1838.html",
    "cover": "./38.jpg"
  },
  {
    "title": "角头:大桥头",
    "region": "台湾",
    "type": "电影",
    "year": "2024",
    "genre": "动作/犯罪",
    "oneLine": "大桥头两股势力的少主是拜把兄弟,但上一代的血仇逼他们在祖庙前必须砍死对方,否则全家死光。",
    "link": "movie-1839.html",
    "cover": "./39.jpg"
  },
  {
    "title": "直线篡位",
    "region": "英国",
    "type": "剧集",
    "year": "2026",
    "genre": "惊悚,科幻",
    "oneLine": "未来英国的“直线局”专门防止时空篡改,而最大的威胁来自现任国王本人——他想改掉自己加冕那天的历史。",
    "link": "movie-1840.html",
    "cover": "./40.jpg"
  },
  {
    "title": "记忆大师",
    "region": "中国大陆",
    "type": "电影",
    "year": "2017",
    "genre": "悬疑/科幻/犯罪",
    "oneLine": "为了忘掉妻子,他去做了记忆删除手术,却意外植入了一个连环杀手的完整记忆。",
    "link": "movie-1841.html",
    "cover": "./41.jpg"
  },
  {
    "title": "孤夜寻凶",
    "region": "中国台湾",
    "type": "电影",
    "year": "2023",
    "genre": "悬疑,犯罪",
    "oneLine": "每当下雨的深夜,失踪十年的前刑警就会接到一通来自过去的求救电话。",
    "link": "movie-1842.html",
    "cover": "./42.jpg"
  },
  {
    "title": "毁灭状态",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "动作/科幻/末日",
    "oneLine": "在核战后的废土上,一个失去记忆的半机械人发现自己就是毁灭世界的“核按钮”。",
    "link": "movie-1843.html",
    "cover": "./43.jpg"
  },
  {
    "title": "反恐疑云",
    "region": "美国",
    "type": "剧集",
    "year": "2026",
    "genre": "悬疑,犯罪,政治",
    "oneLine": "一名穆斯林裔FBI反恐特工被怀疑是内鬼,他必须在洗清罪名与阻止恐袭之间选择。",
    "link": "movie-1844.html",
    "cover": "./44.jpg"
  },
  {
    "title": "垂死一眼",
    "region": "西班牙/阿根廷",
    "type": "电影",
    "year": "2024",
    "genre": "悬疑/惊悚/超自然",
    "oneLine": "他能通过临死之人的眼睛看到最后一幕凶案现场,直到有一天,他看到的死者是自己。",
    "link": "movie-1845.html",
    "cover": "./45.jpg"
  },
  {
    "title": "飘扬的红领巾",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/儿童",
    "oneLine": "一个城里来的支教老师发现,班上最沉默的男孩竟能背出一整本失传的红军歌谣集。",
    "link": "movie-1846.html",
    "cover": "./46.jpg"
  },
  {
    "title": "破胆三次2",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "恐怖",
    "oneLine": "上一次幸存的女主发现,狼人诅咒并未消失,而是潜藏在了她未出生的双胞胎体内。",
    "link": "movie-1847.html",
    "cover": "./47.jpg"
  },
  {
    "title": "优皮干探粤语",
    "region": "中国香港",
    "type": "电视剧",
    "year": "1990",
    "genre": "警匪/剧情",
    "oneLine": "一群高学历、高收入的精英警察,在办案时不仅要对抗悍匪,还要应对来自职场和感情的中产焦虑。",
    "link": "movie-1848.html",
    "cover": "./48.jpg"
  },
  {
    "title": "纳菲的父亲",
    "region": "法国",
    "type": "电影",
    "year": "2018",
    "genre": "剧情,家庭",
    "oneLine": "一个索马里少年在巴黎寻找从未谋面的父亲,却发现父亲早已成为他不认识的另一个人。",
    "link": "movie-1849.html",
    "cover": "./49.jpg"
  },
  {
    "title": "脸庞,村庄",
    "region": "法国",
    "type": "电影/纪录片",
    "year": "2017",
    "genre": "纪录片、文艺、公路",
    "oneLine": "88岁的新浪潮祖母与33岁的街头艺术家,开着一辆拍照卡车穿越法国村庄,为普通人造像。",
    "link": "movie-1850.html",
    "cover": "./50.jpg"
  },
  {
    "title": "西门豹",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "古装/历史/悬疑",
    "oneLine": "一个不信鬼神的县令,如何用一场“河神娶亲”的骗局,揪出背后整个贪腐利益链?",
    "link": "movie-1851.html",
    "cover": "./51.jpg"
  },
  {
    "title": "十三个原因第四季",
    "region": "美国",
    "type": "电视剧",
    "year": "2020",
    "genre": "剧情,悬疑,青春",
    "oneLine": "自由高中进入了多事之秋,克莱和朋友们不仅要面对毕业的压力,还要提防一个模仿汉娜·贝克作案手法的神秘人。",
    "link": "movie-1852.html",
    "cover": "./52.jpg"
  },
  {
    "title": "戈雅,一个孤独的故事",
    "region": "西班牙",
    "type": "电影",
    "year": "2024",
    "genre": "历史传记",
    "oneLine": "失聪后的宫廷画家戈雅,在黑暗中绘制出人性最恐怖的《黑色绘画》。",
    "link": "movie-1853.html",
    "cover": "./53.jpg"
  },
  {
    "title": "三贵情史",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "爱情",
    "oneLine": "农村青年三贵为爱闯荡城市,一张旧情书牵出两代人的命运纠葛。",
    "link": "movie-1854.html",
    "cover": "./54.jpg"
  },
  {
    "title": "失控正义",
    "region": "美国",
    "type": "剧集",
    "year": "2025",
    "genre": "动作,惊悚,律政",
    "oneLine": "一位信奉程序正义的金牌女律师,当女儿被残忍杀害而凶手因程序漏洞被释放后,她亲手拿起了枪。",
    "link": "movie-1855.html",
    "cover": "./55.jpg"
  },
  {
    "title": "里约之路",
    "region": "巴西/美国",
    "type": "电影",
    "year": "2020",
    "genre": "冒险,运动",
    "oneLine": "里约贫民窟一个会修摩托车的盲眼少年,在毒贩与警察的枪战缝隙里,梦想参加全世界最危险的非法街头拉力赛。",
    "link": "movie-1856.html",
    "cover": "./56.jpg"
  },
  {
    "title": "头号绯闻",
    "region": "中国香港",
    "type": "电影",
    "year": "2025",
    "genre": "剧情犯罪",
    "oneLine": "为了制造“头号绯闻”,狗仔队长不惜策划明星婚外情,却发现自己才是被偷拍的那个。",
    "link": "movie-1857.html",
    "cover": "./57.jpg"
  },
  {
    "title": "女猫",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "悬疑,情色,犯罪",
    "oneLine": "被称为“女猫”的神秘妓女游走于东京夜世界,她不仅是性工作者,更是专门阉割恋童癖的暗黑义警。",
    "link": "movie-1858.html",
    "cover": "./58.jpg"
  },
  {
    "title": "经典杯子蛋糕",
    "region": "日本",
    "type": "剧集",
    "year": "2023",
    "genre": "爱情/同性/美食",
    "oneLine": "39岁害怕老去的中层主管,被29岁的下属拉着每周做一次甜点,却在这过程中爱上了他。",
    "link": "movie-1859.html",
    "cover": "./59.jpg"
  },
  {
    "title": "生日蛋糕",
    "region": "意大利",
    "type": "电影",
    "year": "2025",
    "genre": "惊悚",
    "oneLine": "祖母八十岁生日那天,要求全家必须吃下她亲手做的巨型蛋糕,而每吃一片,就有一个家族秘密被自动揭露。",
    "link": "movie-1860.html",
    "cover": "./60.jpg"
  },
  {
    "title": "出走的决心",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/公路",
    "oneLine": "56岁的家庭主妇李红,在被丈夫骂“没用”的那个下午,开走了家里的买菜车。",
    "link": "movie-1861.html",
    "cover": "./61.jpg"
  },
  {
    "title": "已故的帕斯卡尔",
    "region": "意大利",
    "type": "电影",
    "year": "1926",
    "genre": "剧情,奇幻,喜剧",
    "oneLine": "被所有人当成已死之人的流浪汉,意外获得了一位富商的全部身份,却发现富商也想成为他。",
    "link": "movie-1862.html",
    "cover": "./62.jpg"
  },
  {
    "title": "软糖泰山",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "奇幻喜剧",
    "oneLine": "在糖果构成的迷幻丛林里,一个被猩猩养大的青年必须用甜食与武力捍卫家园。",
    "link": "movie-1863.html",
    "cover": "./63.jpg"
  },
  {
    "title": "传教士",
    "region": "美国",
    "type": "电视剧",
    "year": "2016",
    "genre": "剧情",
    "oneLine": "一个失去信仰的传教士,体内却寄居着足以毁灭世界的神秘力量。",
    "link": "movie-1864.html",
    "cover": "./64.jpg"
  },
  {
    "title": "黑白双虎将",
    "region": "中国香港",
    "type": "电影",
    "year": "1989",
    "genre": "动作,警匪,兄弟",
    "oneLine": "一黑一白两位绝世高手,既是宿敌又是兄弟,决战前夕发现惊天阴谋。",
    "link": "movie-1865.html",
    "cover": "./65.jpg"
  },
  {
    "title": "监视资本主义:智能陷阱",
    "region": "英国",
    "type": "电视剧",
    "year": "2025",
    "genre": "惊悚,科幻,剧情",
    "oneLine": "伦敦一名程序员开发了一款“反算法”软件,结果发现自己的每一次反抗,都是被精准计算好的剧情。",
    "link": "movie-1866.html",
    "cover": "./66.jpg"
  },
  {
    "title": "梦幻歌舞",
    "region": "印度",
    "type": "电影",
    "year": "2023",
    "genre": "歌舞/奇幻",
    "oneLine": "一个落魄歌手跳河自杀时,竟穿越到一个所有人说话都自带背景音乐和特效的奇幻小镇。",
    "link": "movie-1867.html",
    "cover": "./67.jpg"
  },
  {
    "title": "教诲师",
    "region": "日本",
    "type": "电影",
    "year": "2022",
    "genre": "剧情",
    "oneLine": "一名监狱教诲师在给死刑犯做最后告解时,意外发现对方是自己当年霸凌过的同学。",
    "link": "movie-1868.html",
    "cover": "./68.jpg"
  },
  {
    "title": "穿越时空之大清宫祠",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2025",
    "genre": "科幻、古装、悬疑",
    "oneLine": "一位现代建筑修复师意外激活清代祠堂的时空阵眼,竟成了康熙身边负责秘密工程的“活鲁班”。",
    "link": "movie-1869.html",
    "cover": "./69.jpg"
  },
  {
    "title": "贝游欧洲",
    "region": "中国香港",
    "type": "综艺",
    "year": "2024",
    "genre": "真人秀/旅游/美食",
    "oneLine": "过气女星贝蒂拿着仅剩的五千港币,开启了一场全程靠“蹭吃蹭喝蹭住”的荒诞欧洲穷游。",
    "link": "movie-1870.html",
    "cover": "./70.jpg"
  },
  {
    "title": "惊情悚爱",
    "region": "韩国",
    "type": "电影",
    "year": "2024",
    "genre": "恐怖,爱情",
    "oneLine": "婚期将近的女人开始收到来自“未来丈夫”的恐吓信,而信中描述的细节全是他从未做过的事。",
    "link": "movie-1871.html",
    "cover": "./71.jpg"
  },
  {
    "title": "玄奘大师",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2025",
    "genre": "传记/历史/冒险",
    "oneLine": "玄奘西行五万里,横穿沙漠雪山与十二国盗匪的肉身成佛之路。",
    "link": "movie-1872.html",
    "cover": "./72.jpg"
  },
  {
    "title": "辛亥元勋蒋翊武",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "历史,传记,战争",
    "oneLine": "武昌起义总指挥蒋翊武,如何在清廷围捕和内部叛变中,用生命捍卫共和第一枪。",
    "link": "movie-1873.html",
    "cover": "./73.jpg"
  },
  {
    "title": "命运派对",
    "region": "中国台湾",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧/奇幻",
    "oneLine": "生日派对上,主角许愿“让讨厌的人都消失”,结果整座城市只剩下派对上的六个人。",
    "link": "movie-1874.html",
    "cover": "./74.jpg"
  },
  {
    "title": "日出东方",
    "region": "中国大陆",
    "type": "电影",
    "year": "2026",
    "genre": "剧情/历史",
    "oneLine": "1921年的上海,一个家族三位儿女在黎明前的混沌中,选择了三条截然不同的救国之路。",
    "link": "movie-1875.html",
    "cover": "./75.jpg"
  },
  {
    "title": "又见逍遥",
    "region": "中国内地",
    "type": "剧集",
    "year": "2024",
    "genre": "爱情,奇幻,古装",
    "oneLine": "如果李逍遥在拜月水魔兽一战中选择了退缩,仙剑的悲剧能否被改写?一个全新的平行宇宙就此展开。",
    "link": "movie-1876.html",
    "cover": "./76.jpg"
  },
  {
    "title": "海边别墅",
    "region": "英国",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑/剧情/心理",
    "oneLine": "关系疏离的三兄妹回到已故父母的海边别墅继承遗产,却发现别墅会随潮汐出现和消失房间。",
    "link": "movie-1877.html",
    "cover": "./77.jpg"
  },
  {
    "title": "余命",
    "region": "日本",
    "type": "电影",
    "year": "2019",
    "genre": "剧情/爱情",
    "oneLine": "怀孕四个月的新婚妻子查出胃癌,医生问她:保大人还是保孩子?她选择了后者,但丈夫不同意。",
    "link": "movie-1878.html",
    "cover": "./78.jpg"
  },
  {
    "title": "我吃了那男孩一整年的早餐",
    "region": "中国台湾",
    "type": "电影",
    "year": "2017",
    "genre": "爱情,青春",
    "oneLine": "为了报复劈腿的校花,她偷吃了校草每天送的早餐,却意外吃出了一场长达一年的误会与心动。",
    "link": "movie-1879.html",
    "cover": "./79.jpg"
  },
  {
    "title": "无限不无聊",
    "region": "英国",
    "type": "电影",
    "year": "2025",
    "genre": "科幻,喜剧,哲学",
    "oneLine": "一个颓废程序员陷入时间循环,却发现困住他的不是诅咒,而是他自己编写的漏洞。",
    "link": "movie-1880.html",
    "cover": "./80.jpg"
  },
  {
    "title": "当我跑步时我什么都不想",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "剧情,运动,治愈",
    "oneLine": "一个被确诊抑郁症的程序员开始跑步,他以为奔跑是为了忘记一切,却发现终点线后,是他再也回不去的人生。",
    "link": "movie-1881.html",
    "cover": "./81.jpg"
  },
  {
    "title": "天真无邪",
    "region": "法国",
    "type": "电影",
    "year": "2020",
    "genre": "剧情/儿童/家庭",
    "oneLine": "七岁女孩在夏令营后变得沉默,她画的一张画让全家陷入二十年前的噩梦。",
    "link": "movie-1882.html",
    "cover": "./82.jpg"
  },
  {
    "title": "生活的重量",
    "region": "美国",
    "type": "电影",
    "year": "2018",
    "genre": "剧情,文艺",
    "oneLine": "一对中年夫妇在儿子意外去世后,用沉默和日常琐事称量着彼此无法言说的悲伤。",
    "link": "movie-1883.html",
    "cover": "./83.jpg"
  },
  {
    "title": "露露和吉米",
    "region": "法国",
    "type": "电影",
    "year": "2025",
    "genre": "动画家庭",
    "oneLine": "害羞的小女孩露露和一只总想把月亮摘下来当玩具的小狗吉米,一起踏上了找回丢失的“勇气泡泡”的旅程。",
    "link": "movie-1884.html",
    "cover": "./84.jpg"
  },
  {
    "title": "吉普赛女王",
    "region": "罗马尼亚",
    "type": "电影",
    "year": "2024",
    "genre": "剧情",
    "oneLine": "一名年轻的罗姆族寡妇打破了“男人才能站前台”的传统,组建了史上第一支全女性吉普赛乐队,向整个父权社区宣战。",
    "link": "movie-1885.html",
    "cover": "./85.jpg"
  },
  {
    "title": "我们星球上的生命",
    "region": "美国",
    "type": "剧集",
    "year": "2025",
    "genre": "自然纪录片",
    "oneLine": "历时四年拍摄,揭秘那些为了在极端环境中生存,而进化出超能力的生物。",
    "link": "movie-1886.html",
    "cover": "./86.jpg"
  },
  {
    "title": "睡觉的顽皮豹",
    "region": "日本",
    "type": "动画剧集",
    "year": "2016",
    "genre": "喜剧/儿童",
    "oneLine": "一条永远睡不醒的粉色豹子,在梦里展开各种脑洞大开的奇葩冒险。",
    "link": "movie-1887.html",
    "cover": "./87.jpg"
  },
  {
    "title": "人吓人国语",
    "region": "中国香港",
    "type": "电影",
    "year": "1982",
    "genre": "喜剧/动作/奇幻",
    "oneLine": "一名马家后人借尸还魂寻找杀害自己的凶手,却发现尸体竟是洪金宝扮演的老友。",
    "link": "movie-1888.html",
    "cover": "./88.jpg"
  },
  {
    "title": "死神千年血战篇第二季",
    "region": "日本",
    "type": "动画",
    "year": "2023",
    "genre": "动作,奇幻,热血",
    "oneLine": "友哈巴赫率领无形帝国再度入侵,死神们觉醒新的卍解,却依然无法阻止尸魂界的覆灭。",
    "link": "movie-1889.html",
    "cover": "./89.jpg"
  },
  {
    "title": "那就爱上你第一季",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2025",
    "genre": "爱情,喜剧,青春",
    "oneLine": "信奉“不婚主义”的冷酷建筑师,被迫与信奉“爱情至上”的软装设计师住进同一套需要改造的老洋房。",
    "link": "movie-1890.html",
    "cover": "./90.jpg"
  },
  {
    "title": "疯狂肚皮舞娘",
    "region": "埃及/法国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/歌舞",
    "oneLine": "开罗一名保守家庭主妇偷偷学肚皮舞,她的最终舞台是丈夫举办的宗教学术会议上。",
    "link": "movie-1891.html",
    "cover": "./91.jpg"
  },
  {
    "title": "路西法第三季",
    "region": "美国",
    "type": "剧集",
    "year": "2026",
    "genre": "奇幻/犯罪/剧情",
    "oneLine": "路西法终于向克莱尔坦白了自己是魔鬼的事实,换来的不是拥抱,而是一颗银质子弹。",
    "link": "movie-1892.html",
    "cover": "./92.jpg"
  },
  {
    "title": "碧丽莎的情人",
    "region": "意大利/法国",
    "type": "电影",
    "year": "2023",
    "genre": "爱情/剧情/悬疑",
    "oneLine": "丈夫发现自己的妻子碧丽莎有一个秘密情人,但追踪下去却发现这个“情人”根本不存在。",
    "link": "movie-1893.html",
    "cover": "./93.jpg"
  },
  {
    "title": "摩登澡堂",
    "region": "中国",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧/怀旧",
    "oneLine": "北方老城最后一个公共澡堂要拆了,老中青三代泡在池子里,决定自己买下来。",
    "link": "movie-1894.html",
    "cover": "./94.jpg"
  },
  {
    "title": "小勇者们~卡美拉~",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "奇幻,儿童,特摄",
    "oneLine": "一只受伤的小卡美拉被三个小学生收养,但他们不知道,这只可爱的“小乌龟”背负着拯救地球的使命。",
    "link": "movie-1895.html",
    "cover": "./95.jpg"
  },
  {
    "title": "舞社里的酷女孩",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "青春,歌舞,励志",
    "oneLine": "被舞团开除的暴躁编舞师,被迫去教一群听障女孩跳街舞,结果被她们教做人。",
    "link": "movie-1896.html",
    "cover": "./96.jpg"
  },
  {
    "title": "傲骨贤妻第五季",
    "region": "美国",
    "type": "剧集",
    "year": "2013",
    "genre": "剧情,悬疑,律政",
    "oneLine": "威尔死于非命,艾丽西亚与戴安决裂,律师事务所陷入史上最大危机。",
    "link": "movie-1897.html",
    "cover": "./97.jpg"
  },
  {
    "title": "大叔的哈雷日记",
    "region": "美国",
    "type": "电影",
    "year": "2021",
    "genre": "剧情",
    "oneLine": "一位罹患绝症的中年会计,骑上哈雷横跨美国,只为找到二十年前分手的女儿。",
    "link": "movie-1898.html",
    "cover": "./98.jpg"
  },
  {
    "title": "称心如意2012",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2012",
    "genre": "家庭/喜剧/爱情",
    "oneLine": "一场医院的意外调包,让穷家女和富家千金的人生互换,十年后真相大白,两家人的关系却纠缠不清。",
    "link": "movie-1899.html",
    "cover": "./99.jpg"
  },
  {
    "title": "厨房的爱丽丝",
    "region": "日本",
    "type": "剧集",
    "year": "2024",
    "genre": "美食治愈",
    "oneLine": "患有自闭症的天才女厨师,用一道道精确到分子的料理,替客人解开心结。",
    "link": "movie-1900.html",
    "cover": "./100.jpg"
  },
  {
    "title": "第十圈",
    "region": "美国",
    "type": "剧集",
    "year": "2024",
    "genre": "科幻/悬疑/剧情",
    "oneLine": "九层地狱之后,但丁未曾写下的“第十圈”,是让罪人反复观看自己最幸福时刻的录像。",
    "link": "movie-1901.html",
    "cover": "./101.jpg"
  },
  {
    "title": "只是个孩子",
    "region": "意大利",
    "type": "电影",
    "year": "2023",
    "genre": "剧情,儿童",
    "oneLine": "一个被父母寄养在面包店的男孩,他和一个没人相信能看到死去爷爷的女孩成了朋友。",
    "link": "movie-1902.html",
    "cover": "./102.jpg"
  },
  {
    "title": "凛子小姐想试试",
    "region": "日本",
    "type": "电视剧",
    "year": "2024",
    "genre": "剧情,成人,女性",
    "oneLine": "37岁的处女图书馆管理员凛子,决定用一年时间“打卡”所有她幻想过的性爱场景,却发现自己根本不想要那些。",
    "link": "movie-1903.html",
    "cover": "./103.jpg"
  },
  {
    "title": "机动组第一季",
    "region": "中国香港",
    "type": "剧集",
    "year": "2025",
    "genre": "警匪动作",
    "oneLine": "香港PTU机动组新兵报到,却发现队伍里藏着三年前抢劫案的内鬼。",
    "link": "movie-1904.html",
    "cover": "./104.jpg"
  },
  {
    "title": "丫鬟大联盟",
    "region": "中国香港",
    "type": "电视剧",
    "year": "2019",
    "genre": "古装/喜剧",
    "oneLine": "深宅大院里的丫鬟们组成了秘密情报网,专门破坏主母们的阴谋,顺便给刁蛮小姐们找麻烦。",
    "link": "movie-1905.html",
    "cover": "./105.jpg"
  },
  {
    "title": "魂断太子港",
    "region": "美国/海地",
    "type": "电影",
    "year": "2025",
    "genre": "动作,惊悚,灾难",
    "oneLine": "海地突发军事政变,一名退役特工必须在太子港沦陷前,救出被困在大使馆的联合国调查团。",
    "link": "movie-1906.html",
    "cover": "./106.jpg"
  },
  {
    "title": "电子情书",
    "region": "中国大陆",
    "type": "网剧",
    "year": "2024",
    "genre": "爱情/悬疑",
    "oneLine": "内向的程序员收到了来自已故前女友的电子情书,而信中预言了他即将遇见的每一个陌生人。",
    "link": "movie-1907.html",
    "cover": "./107.jpg"
  },
  {
    "title": "万族之劫第二季",
    "region": "中国大陆",
    "type": "动漫",
    "year": "2026",
    "genre": "玄幻、热血、战斗",
    "oneLine": "苏宇从人境进入万族战场,发现上一季的“金手指”竟是万族设下的陷阱,他的每一次修炼都在为异族送能量。",
    "link": "movie-1908.html",
    "cover": "./108.jpg"
  },
  {
    "title": "自由的代价",
    "region": "美国/中东",
    "type": "电影",
    "year": "2026",
    "genre": "战争、剧情、惊悚",
    "oneLine": "美军王牌狙击手在阿富汗的一次误杀中,救下的男孩长大后成了塔利班的神枪手,并在十三年后来到美国找他复仇。",
    "link": "movie-1909.html",
    "cover": "./109.jpg"
  },
  {
    "title": "凶劫601航班",
    "region": "韩国",
    "type": "电影",
    "year": "2019",
    "genre": "灾难/惊悚",
    "oneLine": "601航班在平流层遭遇诡异乱流,乘客开始自燃,空乘发现航班上藏着13个“不该登机的人”。",
    "link": "movie-1910.html",
    "cover": "./110.jpg"
  },
  {
    "title": "忧伤男孩",
    "region": "日本",
    "type": "剧集",
    "year": "2022",
    "genre": "剧情,奇幻,青春",
    "oneLine": "一个无法感受悲伤的少年,身体里竟住着一只靠吞噬泪水为生的异兽。",
    "link": "movie-1911.html",
    "cover": "./111.jpg"
  },
  {
    "title": "携带狗的猫",
    "region": "日本",
    "type": "电影",
    "year": "2019",
    "genre": "剧情,奇幻,家庭",
    "oneLine": "一只老猫寿终正寝后,灵魂意外转入家中斗牛犬的身体,从此用狗的身体继续过猫的日子。 老猫小虎死后发现,它必须用最讨厌的狗的身体,保护那个曾经差点把它丢掉的女主人。",
    "link": "movie-1912.html",
    "cover": "./112.jpg"
  },
  {
    "title": "无间道第一季",
    "region": "中国香港",
    "type": "剧集",
    "year": "2026",
    "genre": "警匪,悬疑",
    "oneLine": "在电影故事的五年前,年轻的刘建明和陈永仁,是如何被各自的上司选中,踏入那条不归路的。",
    "link": "movie-1913.html",
    "cover": "./113.jpg"
  },
  {
    "title": "摇摆吉普赛",
    "region": "法国",
    "type": "电影",
    "year": "2023",
    "genre": "音乐、爱情、剧情",
    "oneLine": "一位古典小提琴天才被吉普赛爵士乐吸引,闯入一个流浪家族的秘密世界,引发音乐与灵魂的共振。",
    "link": "movie-1914.html",
    "cover": "./114.jpg"
  },
  {
    "title": "汽车维修站",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2024",
    "genre": "喜剧、生活、群像",
    "oneLine": "一个即将倒闭的老旧汽修站,五个失意的人在这里学会了修理生活。",
    "link": "movie-1915.html",
    "cover": "./115.jpg"
  },
  {
    "title": "七岁那年的初次见面",
    "region": "日本",
    "type": "剧集",
    "year": "2020",
    "genre": "剧情/家庭",
    "oneLine": "40岁的单身男子突然收到一份DNA检测报告:他有一个7岁的亲生儿子,而这个孩子的母亲刚刚去世。",
    "link": "movie-1916.html",
    "cover": "./116.jpg"
  },
  {
    "title": "好莱坞污垢",
    "region": "美国",
    "type": "剧集",
    "year": "2025",
    "genre": "剧情/悬疑/黑色喜剧",
    "oneLine": "一个专门替明星“洗稿”的危机公关专家在清理谋杀现场时,发现死者手里握着的凶器是他自己的指纹。",
    "link": "movie-1917.html",
    "cover": "./117.jpg"
  },
  {
    "title": "偏离",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "悬疑,心理",
    "oneLine": "一个小职员在电梯里按了负二楼,开门后却发现自己的工位上一模一样的他在加班,但领带颜色不同。",
    "link": "movie-1918.html",
    "cover": "./118.jpg"
  },
  {
    "title": "三只老虎",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "犯罪,喜剧",
    "oneLine": "三个Loser计划绑架富二代,却错把一个冒充富二代的小偷当成了目标,结果三方势力搅成一锅粥。",
    "link": "movie-1919.html",
    "cover": "./119.jpg"
  },
  {
    "title": "大叔之爱",
    "region": "日本",
    "type": "剧集",
    "year": "2018",
    "genre": "喜剧,爱情,同性",
    "oneLine": "直男废柴职员突然被暗恋他的少女心上司和同居的抖S后辈同时告白,从此办公室生活变成修罗场。",
    "link": "movie-1920.html",
    "cover": "./120.jpg"
  },
  {
    "title": "神偷奶爸4",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "动画",
    "oneLine": "格鲁家新添反浩克婴儿,反恶人联盟竟被一群仓鼠绑架。",
    "link": "movie-1921.html",
    "cover": "./121.jpg"
  },
  {
    "title": "海洋男孩",
    "region": "澳大利亚",
    "type": "电影",
    "year": "2026",
    "genre": "奇幻,家庭",
    "oneLine": "无法说话的男孩在暴风雨后发现自己能听懂海洋的声音,而大海正在因为一颗珍珠而哭泣。",
    "link": "movie-1922.html",
    "cover": "./122.jpg"
  },
  {
    "title": "长白山下我的家",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2025",
    "genre": "剧情、家庭、年代",
    "oneLine": "长白山脚下三代参农的家族史诗,从采野山参到人工种植,再到参田被征用。",
    "link": "movie-1923.html",
    "cover": "./123.jpg"
  },
  {
    "title": "温柔本色",
    "region": "法国",
    "type": "电影",
    "year": "2023",
    "genre": "剧情,同性,文艺",
    "oneLine": "50岁钢铁厂工人决定退休后变成女人,妻儿与工友都炸了锅。",
    "link": "movie-1924.html",
    "cover": "./124.jpg"
  },
  {
    "title": "离爱只有半米远",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2021",
    "genre": "爱情,都市,奇幻",
    "oneLine": "社恐程序员的超能力是能看到人与人之间的“情感距离”,直到他遇到了一个距离显示为0.5米,却永远无法靠近的神秘女孩。",
    "link": "movie-1925.html",
    "cover": "./125.jpg"
  },
  {
    "title": "梅鲁峰",
    "region": "美国",
    "type": "电影",
    "year": "2022",
    "genre": "冒险,纪录剧情",
    "oneLine": "一个失去双腿的登山者,独居梅鲁峰顶的气象站,在暴风雪中要与内心的恶魔进行一场生存对话。",
    "link": "movie-1926.html",
    "cover": "./126.jpg"
  },
  {
    "title": "我公然梦想成为灰姑娘",
    "region": "韩国",
    "type": "电视剧",
    "year": "2026",
    "genre": "浪漫、喜剧、幻想",
    "oneLine": "29 岁便利店女孩直播自己“成为灰姑娘”的 100 天计划,意外被全国最刻薄的财阀三世追着宠。",
    "link": "movie-1927.html",
    "cover": "./127.jpg"
  },
  {
    "title": "仗义执言",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2008",
    "genre": "剧情、律政、社会",
    "oneLine": "一位固执己见的平民律师,专门为被大资本和权力碾压的小人物讨回公道。",
    "link": "movie-1928.html",
    "cover": "./128.jpg"
  },
  {
    "title": "好运山姆",
    "region": "美国",
    "type": "电影",
    "year": "2023",
    "genre": "剧情/喜剧",
    "oneLine": "一个被全社区公认的倒霉蛋突然中了亿万彩票,却发现好运的代价是身边人接连遭遇厄运。",
    "link": "movie-1929.html",
    "cover": "./129.jpg"
  },
  {
    "title": "乱世郎中",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/历史",
    "oneLine": "1938年,一位信奉“医不叩门”的怪癖老郎中,被两个逃难的孩子强行拖进战地医院,从此再也放不下手术刀。",
    "link": "movie-1930.html",
    "cover": "./130.jpg"
  },
  {
    "title": "沙漠情深之五月花开",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "爱情,剧情",
    "oneLine": "为了完成植物学家父亲的遗愿,她独自深入塔克拉玛干,遇到了一个守护着秘密花期的沉默男人。",
    "link": "movie-1931.html",
    "cover": "./131.jpg"
  },
  {
    "title": "浴火",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "灾难/剧情",
    "oneLine": "一场化工园大爆炸中,六个被困的普通人,和一个失去了队友的消防员。",
    "link": "movie-1932.html",
    "cover": "./132.jpg"
  },
  {
    "title": "乜代宗师国语",
    "region": "中国香港",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧,动作",
    "oneLine": "过气功夫明星为还债开网约车,意外接到真宗师,被迫重拾“乜代”招牌。",
    "link": "movie-1933.html",
    "cover": "./133.jpg"
  },
  {
    "title": "海底总动员2",
    "region": "美国",
    "type": "电影",
    "year": "2026",
    "genre": "动画/冒险/家庭",
    "oneLine": "小丑鱼马林和多莉发现了一片新海域,那里住着一群会“说话”的塑料垃圾生物。",
    "link": "movie-1934.html",
    "cover": "./134.jpg"
  },
  {
    "title": "夺命鎗火",
    "region": "法国",
    "type": "电影",
    "year": "2005",
    "genre": "动作,惊悚",
    "oneLine": "一把失窃的警枪在城市黑帮间流转,每经一手便留下一具尸体。",
    "link": "movie-1935.html",
    "cover": "./135.jpg"
  },
  {
    "title": "黑井",
    "region": "印度",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑,犯罪",
    "oneLine": "一口百年黑井里每隔七年就浮出一具尸体,警察局长发现尸体全是他家族的人。",
    "link": "movie-1936.html",
    "cover": "./136.jpg"
  },
  {
    "title": "绝命悍将",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "动作/惊悚",
    "oneLine": "世界第一高楼的安全系统总监,必须在系统瘫痪的夜晚保护被困楼顶的女儿。",
    "link": "movie-1937.html",
    "cover": "./137.jpg"
  },
  {
    "title": "舞动青春",
    "region": "中国",
    "type": "剧集",
    "year": "2021",
    "genre": "青春、歌舞",
    "oneLine": "重点高中禁止社团活动,一群被视作“差生”的少年偷偷在地下室组建了一支街舞队。",
    "link": "movie-1938.html",
    "cover": "./138.jpg"
  },
  {
    "title": "精灵宝可梦:皮卡丘的暑假",
    "region": "日本",
    "type": "动画电影",
    "year": "2026",
    "genre": "奇幻/冒险/儿童",
    "oneLine": "皮卡丘误闯人类废弃的游乐园,发现那里藏着一群被遗忘的“故障”宝可梦。",
    "link": "movie-1939.html",
    "cover": "./139.jpg"
  },
  {
    "title": "行走的幽魂",
    "region": "泰国",
    "type": "剧集",
    "year": "2026",
    "genre": "恐怖/温情/奇幻",
    "oneLine": "一个不会害人的幽魂被困在一个小区里,每天帮住户解决“另一个世界”的麻烦。",
    "link": "movie-1940.html",
    "cover": "./140.jpg"
  },
  {
    "title": "琳赛·萝涵的印度之旅",
    "region": "美国",
    "type": "电影",
    "year": "2026",
    "genre": "喜剧/剧情/纪录片形式",
    "oneLine": "过气的好莱坞问题女星为了洗白,去印度拍一部“救赎真人秀”,结果导演跑了,留下她一个人面对真实的灵魂拷问。",
    "link": "movie-1941.html",
    "cover": "./141.jpg"
  },
  {
    "title": "七海雄师",
    "region": "英国/美国",
    "type": "电视剧",
    "year": "2026",
    "genre": "历史,冒险,战争",
    "oneLine": "七位来自不同国家的海盗王组成联盟,对抗即将吞并所有海域的东印度公司无敌舰队。",
    "link": "movie-1942.html",
    "cover": "./142.jpg"
  },
  {
    "title": "二十七个夜晚",
    "region": "韩国",
    "type": "电影",
    "year": "2027",
    "genre": "爱情,奇幻",
    "oneLine": "丈夫去世后的27个夜晚,只要她在梦中睡着,就会回到丈夫还活着的第27天,反复经历失去。",
    "link": "movie-1943.html",
    "cover": "./143.jpg"
  },
  {
    "title": "汉时关",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2025",
    "genre": "历史/战争",
    "oneLine": "公元 73 年,文官班超投笔从戎,率三十六人出使西域,在匈奴夹缝中重建大汉都护府。",
    "link": "movie-1944.html",
    "cover": "./144.jpg"
  },
  {
    "title": "鬼单眼",
    "region": "日本",
    "type": "剧集",
    "year": "2026",
    "genre": "恐怖,奇幻",
    "oneLine": "网红主播淘到一款二手单反,取景器里竟能看见死者临终前最后七秒的怨念画面。",
    "link": "movie-1945.html",
    "cover": "./145.jpg"
  },
  {
    "title": "领袖",
    "region": "韩国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情、犯罪、悬疑",
    "oneLine": "万众敬仰的民选领袖,暗地里却是跨国犯罪组织的最高操纵者。",
    "link": "movie-1946.html",
    "cover": "./146.jpg"
  },
  {
    "title": "纯真变奏曲",
    "region": "法国",
    "type": "电影",
    "year": "2025",
    "genre": "剧情/音乐",
    "oneLine": "一个被世界抛弃的街头浪童,与一位垂死的钢琴大师,在地下道合奏出生命的终章。",
    "link": "movie-1947.html",
    "cover": "./147.jpg"
  },
  {
    "title": "帕姆与汤米",
    "region": "美国",
    "type": "剧集",
    "year": "2022",
    "genre": "传记、剧情、历史",
    "oneLine": "90年代最轰动的性爱录像带丑闻背后,是一段始于真心、死于贪婪的爱情故事。",
    "link": "movie-1948.html",
    "cover": "./148.jpg"
  },
  {
    "title": "魔鬼之路",
    "region": "美国",
    "type": "电影",
    "year": "2023",
    "genre": "惊悚/犯罪",
    "oneLine": "为救病重女儿,一位虔诚教徒不惜踏上传闻中“魔鬼铺就”的走私之路,却发现真正的恶魔来自身后。",
    "link": "movie-1949.html",
    "cover": "./149.jpg"
  },
  {
    "title": "希特勒完蛋了",
    "region": "俄罗斯",
    "type": "电影",
    "year": "2025",
    "genre": "喜剧/战争/科幻",
    "oneLine": "一个现代俄罗斯宅男穿越回1940年,发现希特勒是个沉迷于抖音的社恐。",
    "link": "movie-1950.html",
    "cover": "./150.jpg"
  },
  {
    "title": "夏普的战斗",
    "region": "英国",
    "type": "电视剧/电影",
    "year": "2006",
    "genre": "战争/历史/动作",
    "oneLine": "出身贫寒的步枪手夏普,在腐败的英国军中步步血泪,只为打破贵族对军衔的垄断。",
    "link": "movie-1951.html",
    "cover": "./1.jpg"
  },
  {
    "title": "你永远比那些家伙年轻",
    "region": "日本",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,青春",
    "oneLine": "十年前懦弱的高中教师,如今在街头偶遇当年霸凌他的学生,对方却因车祸失忆,只记得自己是“那些家伙”。",
    "link": "movie-1952.html",
    "cover": "./2.jpg"
  },
  {
    "title": "出租家人粤语版",
    "region": "香港",
    "type": "电影",
    "year": "2022",
    "genre": "喜剧,剧情,家庭",
    "oneLine": "失业社工阿忠开了一家“出租家人”公司,专门帮人应付婚宴、家长会,结果租来的“女儿”成了真亲人。",
    "link": "movie-1953.html",
    "cover": "./3.jpg"
  },
  {
    "title": "2001影音全纪录",
    "region": "中国大陆",
    "type": "纪录",
    "year": "2022",
    "genre": "纪录片/历史/文化",
    "oneLine": "从磁带店到BT下载,一部关于2001年中国年轻人如何听歌、看电影的口述历史纪录片。",
    "link": "movie-1954.html",
    "cover": "./4.jpg"
  },
  {
    "title": "银河守护队2",
    "region": "美国",
    "type": "电影",
    "year": "2025",
    "genre": "科幻,动作,喜剧",
    "oneLine": "星爵意外找到亲生父亲,却发现对方想吞噬全宇宙,而养父勇度才是真正的父亲。",
    "link": "movie-1955.html",
    "cover": "./5.jpg"
  },
  {
    "title": "让阳光晒满家",
    "region": "中国台湾",
    "type": "电影",
    "year": "2019",
    "genre": "家庭,剧情",
    "oneLine": "在外漂泊多年的浪子回到即将拆迁的老家,才发现母亲一直在等他回来晒一次被子。",
    "link": "movie-1956.html",
    "cover": "./6.jpg"
  },
  {
    "title": "爱在她乡",
    "region": "中国台湾",
    "type": "电影",
    "year": "2018",
    "genre": "剧情/爱情",
    "oneLine": "嫁到台湾乡下十年的越南新娘阿娴,在丈夫去世后独自撑起果酱作坊,却因身份问题面临被遣返。",
    "link": "movie-1957.html",
    "cover": "./7.jpg"
  },
  {
    "title": "在无人处跳舞",
    "region": "阿根廷",
    "type": "电影",
    "year": "2019",
    "genre": "剧情,爱情",
    "oneLine": "一个老年痴呆的探戈女王忘记了全世界,唯独记得如何与空气跳完最后一支舞。",
    "link": "movie-1958.html",
    "cover": "./8.jpg"
  },
  {
    "title": "一个女孩的眼泪",
    "region": "印度",
    "type": "电影",
    "year": "2025",
    "genre": "奇幻,剧情",
    "oneLine": "一个不会哭泣的女孩被全村视为灾星,但她流下的第一滴眼泪,竟然能治愈癌症。",
    "link": "movie-1959.html",
    "cover": "./9.jpg"
  },
  {
    "title": "出奇制胜",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "动作,冒险,喜剧",
    "oneLine": "七个身怀绝技的囚犯用建筑学、心理学和外卖单,策划了一场不可能的水下越狱。",
    "link": "movie-1960.html",
    "cover": "./10.jpg"
  },
  {
    "title": "如意天书",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "奇幻,喜剧,动作",
    "oneLine": "废柴书生意外捡到一本会骂人的天书,从此被迫开启爆笑修仙之路。",
    "link": "movie-1961.html",
    "cover": "./11.jpg"
  },
  {
    "title": "腥夜",
    "region": "法国/比利时",
    "type": "电影",
    "year": "2025",
    "genre": "恐怖/惊悚/艺术",
    "oneLine": "一名少女受邀参加神秘古堡的晚宴,却发现这个贵族家族会在月圆之夜变身,而她是被选中的“最后的菜肴”。",
    "link": "movie-1962.html",
    "cover": "./12.jpg"
  },
  {
    "title": "危险的恋情",
    "region": "西班牙",
    "type": "剧集",
    "year": "2026",
    "genre": "悬疑/爱情/惊悚",
    "oneLine": "一个骗子爱上自己要骗的女人,而那个女人也在骗他——两人都在用假身份谈一场真恋爱。",
    "link": "movie-1963.html",
    "cover": "./13.jpg"
  },
  {
    "title": "王者联盟",
    "region": "美国",
    "type": "剧集",
    "year": "2025",
    "genre": "奇幻,动作",
    "oneLine": "六名超能力高中生发现自己的父母全是反派,于是他们决定组成联盟把父母送进监狱。",
    "link": "movie-1964.html",
    "cover": "./14.jpg"
  },
  {
    "title": "负罪少女",
    "region": "韩国",
    "type": "电影",
    "year": "2023",
    "genre": "剧情,悬疑",
    "oneLine": "一个乖乖女在闺蜜离奇死亡后,被全校指认为凶手,她为了赎罪开始模仿死者生前的一切。",
    "link": "movie-1965.html",
    "cover": "./15.jpg"
  },
  {
    "title": "外科医生马丁 第三季",
    "region": "英国",
    "type": "电视剧",
    "year": "2007",
    "genre": "喜剧,剧情",
    "oneLine": "患有恐血症的暴躁外科医生回到海边小镇开诊所,继续用骂人解决所有问题。",
    "link": "movie-1966.html",
    "cover": "./16.jpg"
  },
  {
    "title": "关键先生",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "动作/犯罪/悬疑",
    "oneLine": "三年前失明的保镖,成为一起灭门案唯一的关键证人,但他“看到”的真相却是凶手伪造的。",
    "link": "movie-1967.html",
    "cover": "./17.jpg"
  },
  {
    "title": "伟大的冒险",
    "region": "法国",
    "type": "电影",
    "year": "2024",
    "genre": "冒险,家庭,奇幻",
    "oneLine": "一个八岁男孩跟着患有阿尔茨海默症的爷爷给出的“藏宝图”线索,在巴黎街头展开了一场虚实交织的奇幻之旅。",
    "link": "movie-1968.html",
    "cover": "./18.jpg"
  },
  {
    "title": "风暴之山",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "灾难,冒险",
    "oneLine": "一场突如其来的超级风暴困住了珠峰南坡的四个登山队,剩余的氧气只够一半人下山,一场关于生存与道德的“抽签”开始了。",
    "link": "movie-1969.html",
    "cover": "./19.jpg"
  },
  {
    "title": "唐宫蜜史",
    "region": "中国大陆",
    "type": "电视剧",
    "year": "2020",
    "genre": "爱情,古装,喜剧",
    "oneLine": "现代甜品师苏蜜意外穿越回唐朝宫廷,凭借一手绝妙甜品技艺,在权谋斗争中用美食俘获了太子和敌国间谍的心。",
    "link": "movie-1970.html",
    "cover": "./20.jpg"
  },
  {
    "title": "随风而逝的记忆",
    "region": "日本",
    "type": "电影",
    "year": "2026",
    "genre": "奇幻,剧情,爱情",
    "oneLine": "风吹走人的记忆,一个女孩每天醒来都要重新爱上同一个男孩。",
    "link": "movie-1971.html",
    "cover": "./21.jpg"
  },
  {
    "title": "爱情保鲜期",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2025",
    "genre": "爱情/奇幻/喜剧",
    "oneLine": "在这个世界,爱情像酸奶一样有保质期,一旦过期必须立刻分手,否则会变成仇人。",
    "link": "movie-1972.html",
    "cover": "./22.jpg"
  },
  {
    "title": "艺术情事",
    "region": "意大利",
    "type": "剧集",
    "year": "2025",
    "genre": "爱情/剧情",
    "oneLine": "一位画廊女老板与天才画家的炽热婚外情,点燃了艺术、欲望与道德的熊熊烈火。",
    "link": "movie-1973.html",
    "cover": "./23.jpg"
  },
  {
    "title": "华伦·艾利斯:被俘的鬼魂",
    "region": "英国",
    "type": "电影",
    "year": "2024",
    "genre": "纪录片/传记/音乐",
    "oneLine": "英国传奇另类音乐人华伦·艾利斯在事业巅峰期突然消失多年,本片记录他回归舞台前那段“被自己名声囚禁”的日子。",
    "link": "movie-1974.html",
    "cover": "./24.jpg"
  },
  {
    "title": "医学之旅",
    "region": "中国大陆",
    "type": "剧集",
    "year": "2025",
    "genre": "剧情,医疗,职业",
    "oneLine": "一个西医天才被迫下乡,跟一个老中医学把脉,却发现很多绝症患者都在等他的“土方子”。",
    "link": "movie-1975.html",
    "cover": "./25.jpg"
  },
  {
    "title": "奉旨成亲粤语",
    "region": "中国香港",
    "type": "剧集",
    "year": "2024",
    "genre": "喜剧/古装/爱情",
    "oneLine": "圣旨砸头,泼辣女镖师被迫嫁给病弱贵公子,一个想退婚,一个想气死对方。",
    "link": "movie-1976.html",
    "cover": "./26.jpg"
  },
  {
    "title": "巴克叔叔",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧/家庭/公路",
    "oneLine": "全美最不负责任的浪子巴克,被迫照顾三个外甥横跨八个州,只为送他们参加母亲的葬礼。",
    "link": "movie-1977.html",
    "cover": "./27.jpg"
  },
  {
    "title": "布莱泽奥特曼先行特别篇",
    "region": "日本",
    "type": "TV特别篇",
    "year": "2024",
    "genre": "特摄/科幻",
    "oneLine": "神秘怪兽群同时攻击全球,布莱泽奥特曼失去光之力量,只能靠人类科技战斗。",
    "link": "movie-1978.html",
    "cover": "./28.jpg"
  },
  {
    "title": "宪兵与幽灵",
    "region": "法国",
    "type": "电影",
    "year": "2025",
    "genre": "奇幻,喜剧,悬疑",
    "oneLine": "一名刻板宪兵被迫与一位调皮幽灵搭档,侦破小镇离奇失踪案。",
    "link": "movie-1979.html",
    "cover": "./29.jpg"
  },
  {
    "title": "绝望者之歌",
    "region": "美国",
    "type": "电影",
    "year": "2020",
    "genre": "剧情,传记",
    "oneLine": "一个耶鲁法学院的穷学生,在接到母亲吸毒过量的电话后,被迫回到那个他拼命想逃离的锈带老家。",
    "link": "movie-1980.html",
    "cover": "./30.jpg"
  },
  {
    "title": "邻家特工国语",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "喜剧/动作/家庭",
    "oneLine": "一名顶级特工为了任务伪装成新搬来的实习奶爸,却被他身边的三个熊孩子搞得焦头烂额。",
    "link": "movie-1981.html",
    "cover": "./31.jpg"
  },
  {
    "title": "大河1951",
    "region": "中国大陆",
    "type": "电影",
    "year": "2024",
    "genre": "剧情,历史,灾难",
    "oneLine": "1951年,数百万民工奔赴淮河,用最原始的工具,在汛期前挖出一条新河道。",
    "link": "movie-1982.html",
    "cover": "./32.jpg"
  },
  {
    "title": "秋日节拍",
    "region": "中国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/音乐",
    "oneLine": "退休锅炉工老赵为保住社区活动室,组建了一支平均年龄七十岁的摇滚乐队。",
    "link": "movie-1983.html",
    "cover": "./33.jpg"
  },
  {
    "title": "三女怀春",
    "region": "中国香港",
    "type": "电影",
    "year": "1993",
    "genre": "爱情,喜剧",
    "oneLine": "三个性格迥异的闺蜜在90年代的香港,同时坠入爱河,却爱上同一个男人。",
    "link": "movie-1984.html",
    "cover": "./34.jpg"
  },
  {
    "title": "行骗天下",
    "region": "日本",
    "type": "剧集",
    "year": "2019",
    "genre": "喜剧,悬疑,犯罪",
    "oneLine": "三个欺诈师组队专骗恶人,每次设局都看似完美收工,却在最后一秒被自己人背叛,然后又反转,再反转。",
    "link": "movie-1985.html",
    "cover": "./35.jpg"
  },
  {
    "title": "天堂里的笑声",
    "region": "英国",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧,奇幻",
    "oneLine": "一个最毒舌的脱口秀演员死后被困在“无聊天堂”,他决定用冒犯的笑话改造这个完美却无趣的世界。",
    "link": "movie-1986.html",
    "cover": "./36.jpg"
  },
  {
    "title": "后半生 第二季",
    "region": "英国",
    "type": "剧集",
    "year": "2024",
    "genre": "剧情/喜剧",
    "oneLine": "托尼继续在小镇上毒舌度日,却发现那些他曾经厌弃的普通人,正在一点一点修复他破碎的心。",
    "link": "movie-1987.html",
    "cover": "./37.jpg"
  },
  {
    "title": "在别处2019",
    "region": "中国大陆",
    "type": "电影",
    "year": "2019",
    "genre": "剧情",
    "oneLine": "三个在北京迷失的年轻人,不约而同在除夕夜坐上了开往故乡的同一辆长途大巴。",
    "link": "movie-1988.html",
    "cover": "./38.jpg"
  },
  {
    "title": "七年前的五月",
    "region": "韩国",
    "type": "电影",
    "year": "2025",
    "genre": "悬疑/爱情/剧情",
    "oneLine": "七年后的今天,女主收到了已故男友七年前寄出的信,信里写着一起谋杀案的真相。",
    "link": "movie-1989.html",
    "cover": "./39.jpg"
  },
  {
    "title": "无敌猎手",
    "region": "中国大陆",
    "type": "电影",
    "year": "2025",
    "genre": "动作,科幻",
    "oneLine": "在怪兽横行的废土上,最后一个猎人驾驶着破旧机甲,为了拯救村庄向兽王发起了自杀式冲锋。",
    "link": "movie-1990.html",
    "cover": "./40.jpg"
  },
  {
    "title": "飞碟学校的秘密",
    "region": "美国",
    "type": "剧集",
    "year": "2026",
    "genre": "科幻/悬疑/青少年",
    "oneLine": "少年伊森被送入一所号称培养“未来领袖”的寄宿学校,却发现地下藏着真实飞碟,而所有尖子生都是外星实验体。",
    "link": "movie-1991.html",
    "cover": "./41.jpg"
  },
  {
    "title": "奇胎",
    "region": "日本",
    "type": "电影",
    "year": "2006",
    "genre": "恐怖,身体恐怖,伦理",
    "oneLine": "助产士在地下室养大了一群“奇胎”,她不是恶魔,她只是想证明它们也是人。",
    "link": "movie-1992.html",
    "cover": "./42.jpg"
  },
  {
    "title": "血色战报",
    "region": "韩国",
    "type": "剧集",
    "year": "2024",
    "genre": "战争/动作",
    "oneLine": "朝鲜战争停战前夕,一份假情报传遍双方阵营,导致敌我两支部队在同一个山谷里互相屠杀。",
    "link": "movie-1993.html",
    "cover": "./43.jpg"
  },
  {
    "title": "诚征老爸",
    "region": "中国台湾",
    "type": "电影",
    "year": "2024",
    "genre": "喜剧/家庭/剧情",
    "oneLine": "单亲妈妈在网上发帖“诚征老爸”,结果来应聘的四个“爸爸候选人”全是骗子。",
    "link": "movie-1994.html",
    "cover": "./44.jpg"
  },
  {
    "title": "春满夏令营",
    "region": "中国大陆",
    "type": "电影",
    "year": "2018",
    "genre": "喜剧,青春",
    "oneLine": "五个四十岁中年油腻男,冒充高中生混入夏令营,只为找回逝去的青春。",
    "link": "movie-1995.html",
    "cover": "./45.jpg"
  },
  {
    "title": "霓虹心",
    "region": "中国台湾/日本",
    "type": "电视剧 (8集)",
    "year": "2025",
    "genre": "爱情/同性/都市",
    "oneLine": "为了争夺酒店经营权,两名直男癌继承人被迫假扮同性伴侣,却在戏里戏外模糊了界限。",
    "link": "movie-1996.html",
    "cover": "./46.jpg"
  },
  {
    "title": "76天",
    "region": "中国大陆",
    "type": "电影",
    "year": "2023",
    "genre": "纪录片,剧情",
    "oneLine": "真实改编:武汉封城的76天里,一个老旧社区的居委会主任,用一本日历记下了所有求救与新生。",
    "link": "movie-1997.html",
    "cover": "./47.jpg"
  },
  {
    "title": "昆仑劫之鲛人泪",
    "region": "中国大陆",
    "type": "电影",
    "year": "2026",
    "genre": "奇幻武侠",
    "oneLine": "为救被封印的战神,鲛人公主必须剜心取泪,却发现战神正是当年屠她全族的仇人。",
    "link": "movie-1998.html",
    "cover": "./48.jpg"
  },
  {
    "title": "藩篱",
    "region": "美国",
    "type": "电影",
    "year": "2024",
    "genre": "剧情/家庭",
    "oneLine": "1950年代匹兹堡,一位曾差一步进入大联盟的黑人垃圾清运工,用篱笆将自己和家人围困在自卑与愤怒中。",
    "link": "movie-1999.html",
    "cover": "./49.jpg"
  },
  {
    "title": "轩辕剑传奇",
    "region": "中国大陆",
    "type": "电影",
    "year": "2021",
    "genre": "奇幻,动作",
    "oneLine": "轩辕剑意外碎裂,五块碎片散落人间化为妖魔,陈国末代公主必须集齐圣人转世,重新铸剑拯救苍生。",
    "link": "movie-2000.html",
    "cover": "./50.jpg"
  }
];

(function () {
  var params = new URLSearchParams(window.location.search);
  var keyword = (params.get('q') || '').trim();
  var formInput = document.querySelector('.search-page-form input[name="q"]');
  var results = document.querySelector('[data-search-results]');
  var title = document.querySelector('[data-search-title]');

  if (formInput) {
    formInput.value = keyword;
  }

  if (!results || !window.SEARCH_ITEMS) {
    return;
  }

  if (!keyword) {
    return;
  }

  var terms = keyword.toLowerCase().split(/\s+/).filter(Boolean);
  var matched = window.SEARCH_ITEMS.filter(function (item) {
    var text = [
      item.title,
      item.region,
      item.type,
      item.year,
      item.genre,
      item.oneLine
    ].join(' ').toLowerCase();

    return terms.every(function (term) {
      return text.indexOf(term) > -1;
    });
  }).slice(0, 120);

  if (title) {
    title.textContent = matched.length ? '与 “' + keyword + '” 相关的影片' : '未找到匹配内容';
  }

  results.innerHTML = matched.map(function (item) {
    return '<a class="search-card" href="' + item.link + '">' +
      '<img src="' + item.cover + '" alt="' + item.title.replace(/"/g, '&quot;') + '" loading="lazy">' +
      '<h2>' + item.title + '</h2>' +
      '<p>' + item.region + ' · ' + item.type + ' · ' + item.year + ' · ' + item.genre + '</p>' +
      '<p>' + item.oneLine + '</p>' +
      '</a>';
  }).join('');
})();
