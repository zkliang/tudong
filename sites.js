/* 站点库 · 6 个兔洞，281 个实测可访问站点（外链 273 + 内置 8，中文向站占比过半）。
   CATEGORIES 是后台细分类，只用于分散抽样与徽章配色，前台不展示清单；
   扩充只需按同样格式往 SITES 里加一行；url 为空且 builtin 非空表示内置小页。
   新分类必须同时加进某个 HOLES.cats，否则抽样会落错洞。
   uselessLevel 为「未知度」玩梗评分（1-5），与站点质量无关。 */
window.UB_DATA = {
  HOLES: [
    { key: 'words', label: '有人在角落写字', desc: '别人的脑袋里，长着不一样的世界', accent: '#c2410c', cats: ['blog', 'language', 'story'] },
    { key: 'tinker', label: '拆开看看', desc: '没上过应用商店，但能玩一整晚', accent: '#1d4ed8', cats: ['software', 'diy', 'ai', 'hack'] },
    { key: 'archive', label: '人类存档', desc: '把文明、纸片和公式都收了起来', accent: '#0f766e', cats: ['paper', 'museum', 'history', 'culture', 'learn'] },
    { key: 'senses', label: '眼睛和耳朵', desc: '看不懂，但挪不开眼', accent: '#be185d', cats: ['art', 'sound', 'image'] },
    { key: 'oddworld', label: '世界真古怪', desc: '原来这世上还有这种东西', accent: '#9333ea', cats: ['trivia', 'animal', 'food', 'astro', 'weather'] },
    { key: 'play', label: '点一下试试', desc: '不知道会发生什么，点一下就知道', accent: '#e2483d', cats: ['play'] }
  ],

  CATEGORIES: [
    { key: 'blog', label: '独立博客', accent: '#c2410c', desc: '一个人在角落写了十年' },
    { key: 'software', label: '小众软件', accent: '#1d4ed8', desc: '没上过应用商店的好东西' },
    { key: 'paper', label: '论文学术', accent: '#0f766e', desc: '人类知识正在往前长的地方' },
    { key: 'art', label: '艺术与设计', accent: '#be185d', desc: '看不懂但想多看两眼' },
    { key: 'museum', label: '博物馆', accent: '#7c3aed', desc: '把整段文明搬到了网上' },
    { key: 'animal', label: '动物宠物', accent: '#15803d', desc: '猫狗之外还有整个生物圈' },
    { key: 'food', label: '烹饪食物', accent: '#b45309', desc: '一顿饭背后藏着一部世界史' },
    { key: 'diy', label: '动手造物', accent: '#475569', desc: '拆开、拼上、再拆开' },
    { key: 'trivia', label: '冷知识', accent: '#9333ea', desc: '知道了没用，但忍不住讲给别人' },
    { key: 'astro', label: '天文太空', accent: '#1e3a8a', desc: '抬头之后的全部' },
    { key: 'weather', label: '气象地球', accent: '#0369a1', desc: '风往哪吹，地怎么动' },
    { key: 'history', label: '历史考古', accent: '#92400e', desc: '被时间埋起来的那些细节' },
    { key: 'culture', label: '地域文化', accent: '#0e7490', desc: '另一种活法长什么样' },
    { key: 'language', label: '语言文字', accent: '#a21caf', desc: '人类造了七千种说法' },
    { key: 'sound', label: '声音音乐', accent: '#6d28d9', desc: '耳朵总比大脑先抵达' },
    { key: 'play', label: '互动脑洞', accent: '#e2483d', desc: '点一下，看会发生什么' },
    { key: 'learn', label: '学习资源', accent: '#0f766e', desc: '有人把整门学问摊开放在网上' },
    { key: 'image', label: '图片图库', accent: '#be185d', desc: '不说一句话，光靠看' },
    { key: 'ai', label: 'AI 实验场', accent: '#1d4ed8', desc: '新东西长得比谁都快' },
    { key: 'hack', label: '安全极客', accent: '#334155', desc: '拆开看看里面到底怎么转' },
    { key: 'story', label: '故事叙事', accent: '#c2410c', desc: '别人过完的一生，摆在那儿' }
  ],

  SITES: [
    /* ---------- 01 独立博客 ---------- */
    { id: 'ruanyifeng', name: '阮一峰的网络日志', url: 'https://www.ruanyifeng.com/blog/', category: 'blog', blurb: '每周分享技术、读书和见闻，写了十几年，评论区常常比正文还热闹。', why: '一个不追热点的中文技术博客，竟然比大多数资讯站都活得久。', uselessLevel: 2, builtin: null },
    { id: 'changhai', name: '卢昌海个人主页', url: 'https://www.changhai.org/', category: 'blog', blurb: '物理博士的科普与随笔，从相对论、量子力学一路聊到古诗词。', why: '认真到不像个人博客，读一篇才发现自己以前只是「听说过」物理。', uselessLevel: 4, builtin: null },
    { id: 'yinwang', name: 'Surely I am Joking', url: 'https://www.yinwang.org/', category: 'blog', blurb: '王垠的编程随笔，骂起行业来比写代码还锋利，多年只更新少量几篇。', why: '十年前的话今天读，竟然还在精准描述你所在的公司。', uselessLevel: 4, builtin: null },
    { id: 'solidot', name: '奇客 Solidot', url: 'https://www.solidot.org/', category: 'blog', blurb: '中文开源与科技资讯老站，标题常带一股冷冷的荒诞感。', why: '看惯了通稿，再来读一句「科学家发现……但仍不确定」会觉得清新。', uselessLevel: 3, builtin: null },

    /* ---------- 02 小众软件 ---------- */
    { id: 'appinn', name: '小众软件', url: 'https://www.appinn.com/', category: 'software', blurb: '中文独立软件发现站，专挑免费、小巧、不弹窗、不烦人的工具。', why: '刷两页就能换掉电脑里三个臃肿的大厂软件。', uselessLevel: 2, builtin: null },
    { id: 'sspai', name: '少数派', url: 'https://sspai.com/', category: 'software', blurb: '把效率工具与数字生活写到极致，看完总想重装一遍系统。', why: '别人的工作流永远比自己的更优雅，看一圈就算充了电。', uselessLevel: 2, builtin: null },
    { id: 'marginalia', name: 'Marginalia Search', url: 'https://search.marginalia.nu/', category: 'software', blurb: '专门收录「小、旧、怪、没人管」网页的搜索引擎，互联网考古必备。', why: '搜同一个词，这里返回的是别处永远看不到的个人主页。', uselessLevel: 5, builtin: null },
    { id: 'tiddlywiki', name: 'TiddlyWiki', url: 'https://www.tiddlywiki.com/', category: 'software', blurb: '整个知识库就是一个 HTML 文件，双击带走，不依赖任何服务器。', why: '原来笔记可以不绑定任何一家公司的账号。', uselessLevel: 4, builtin: null },
    { id: 'zotero', name: 'Zotero', url: 'https://www.zotero.org/', category: 'software', blurb: '免费开源的文献管理工具，抓网页、存 PDF、自动排版引用一气呵成。', why: '写论文的人迟早会遇见它，然后想知道以前是怎么活下来的。', uselessLevel: 2, builtin: null },
    { id: 'calibre', name: 'calibre', url: 'https://www.calibre-ebook.com/', category: 'software', blurb: '电子书界的瑞士军刀，格式转换、书架管理、推送阅读器全包。', why: '一个免费软件把整个出版格式的江湖都摆平了。', uselessLevel: 2, builtin: null },
    { id: 'foobar2000', name: 'foobar2000', url: 'https://www.foobar2000.org/', category: 'software', blurb: '二十多年不改师傅的音频播放器，界面朴素得像一台老功放。', why: '在没有「发现音乐」按钮的年代，听歌只关乎文件本身。', uselessLevel: 4, builtin: null },
    { id: 'snipaste', name: 'Snipaste', url: 'https://www.snipaste.com/', category: 'software', blurb: '截图后能把图「钉」在屏幕上不动，中文独立开发者的代表作。', why: '用过一次就再也回不去系统自带截图了。', uselessLevel: 2, builtin: null },
    { id: 'flow-launcher', name: 'Flow Launcher', url: 'https://www.flowlauncher.com/', category: 'software', blurb: 'Windows 上的快捷启动器，敲几个字母把文件、程序和插件全翻出来。', why: '把「开始菜单」这件事重新做了一遍，还顺手装了翅膀。', uselessLevel: 3, builtin: null },
    { id: 'regex101', name: 'regex101', url: 'https://www.regex101.com/', category: 'software', blurb: '边写正则边实时高亮匹配，还逐段用人话解释那串符号在干什么。', why: '从此不用再靠玄学和祈祷猜 `[^]+` 到底想干嘛。', uselessLevel: 3, builtin: null },
    { id: 'svgviewer', name: 'SVG Viewer', url: 'https://www.svgviewer.dev/', category: 'software', blurb: '在线查看、编辑和压缩 SVG 的小刀，打开即用，不注册不上传云。', why: '前端人抽屉里最不起眼、却天天要摸的那把螺丝刀。', uselessLevel: 3, builtin: null },
    { id: 'ecosia', name: 'Ecosia', url: 'https://www.ecosia.org/', category: 'software', blurb: '用搜索广告收益去种树的搜索引擎，账目还公开发布。', why: '至少这两下搜索没白点，虽然种的具体是哪棵树你大概永远见不到。', uselessLevel: 3, builtin: null },

    /* ---------- 03 论文学术 ---------- */
    { id: 'arxiv', name: 'arXiv', url: 'https://arxiv.org/', category: 'paper', blurb: '物理、数学、计算机论文的预印本大本营，人类最新想法往往先出现在这里。', why: '点开「今日提交」，会直观感到自己离知识前沿有多远。', uselessLevel: 3, builtin: null },
    { id: 'chinaxiv', name: 'ChinaXiv', url: 'https://www.chinaxiv.org/', category: 'paper', blurb: '中国科学院的科技论文预发布平台，中文研究也能抢先公开。', why: '原来中文论文不必等几个月，也可以先跟同行见面。', uselessLevel: 4, builtin: null },
    { id: 'connected-papers', name: 'Connected Papers', url: 'https://www.connectedpapers.com/', category: 'paper', blurb: '把相关论文画成一张关系图，一眼看出一个领域的来龙去脉。', why: '看论文像看地图，终于不用在引用堆里打转。', uselessLevel: 3, builtin: null },
    { id: 'x-mol', name: 'X-MOL 学术平台', url: 'https://www.x-mol.com/', category: 'paper', blurb: '中文化学与材料学术平台，每天翻译 Top 期刊的图文摘要。', why: '看不懂全文，至少先看懂了这届科学家又合成了什么奇怪的东西。', uselessLevel: 3, builtin: null },

    /* ---------- 04 艺术与设计 ---------- */
    { id: 'wikiart', name: 'WikiArt', url: 'https://www.wikiart.org/', category: 'art', blurb: '可按流派、年代、画家翻的在线艺术百科，逛一下午不会重样。', why: '从「印象派」点到「超现实主义」，才发现自己认识的艺术流派这么少。', uselessLevel: 3, builtin: null },
    { id: 'arena', name: 'Are.na', url: 'https://www.are.na/', category: 'art', blurb: '不按点赞排序的灵感收藏站，把图片与文字连成一条自己的线索。', why: '原来「收集」可以不是为了展示，而只是为了想清楚一件事。', uselessLevel: 4, builtin: null },
    { id: 'cosmos', name: 'Cosmos', url: 'https://www.cosmos.so/', category: 'art', blurb: '视觉灵感仓库，像走进一间没有货架、也没有价签的影像室。', why: '刷一会儿，审美会被悄悄换掉一档。', uselessLevel: 4, builtin: null },
    { id: 'dafont', name: 'DaFont', url: 'https://www.dafont.com/', category: 'art', blurb: '几万种免费字体按风格分好类，挑字形能挑到忘记正事。', why: '才知道「手写体」下面还能分出几十种脾气。', uselessLevel: 3, builtin: null },
    { id: 'typewolf', name: 'Typewolf', url: 'https://www.typewolf.com/', category: 'art', blurb: '专门记录真实网站在用哪些字体，比看字体样本更能长眼光。', why: '看多了会觉得，好设计往往只是「字选对了」。', uselessLevel: 4, builtin: null },
    { id: 'brand-new', name: 'Brand New', url: 'https://www.underconsideration.com/brandnew/', category: 'art', blurb: '逐个点评全球品牌改版，毒舌但专业，设计师的公开处刑台。', why: '看一眼自家每天用的 logo，突然就能读出好多层意思。', uselessLevel: 4, builtin: null },
    { id: 'its-nice-that', name: "It's Nice That", url: 'https://www.itsnicethat.com/', category: 'art', blurb: '当代创意与设计案例集，总能刷到没见过的视觉玩法。', why: '原来插画、排版和装置还能这么混着来，而且混得理直气壮。', uselessLevel: 4, builtin: null },
    { id: 'pentagram', name: 'Pentagram', url: 'https://www.pentagram.com/', category: 'art', blurb: '世界最大独立设计事务所的作品档案，每个项目都像一堂课。', why: '从一张车票到一个机场导视，原来「顺眼」背后算了这么多东西。', uselessLevel: 3, builtin: null },
    { id: 'openprocessing', name: 'OpenProcessing', url: 'https://openprocessing.org/', category: 'art', blurb: '用代码画画的人聚在这里，打开任意作品都能直接看到源码。', why: '看不懂代码也能玩，看懂一点之后会更停不下来。', uselessLevel: 4, builtin: null },
    { id: 'this-person', name: 'This Person Does Not Exist', url: 'https://thispersondoesnotexist.com/', category: 'art', blurb: '每刷新一次就生成一张不存在的人脸，有眼神、有皱纹、有身份证般的真实感。', why: '看了十几张之后，会第一次认真怀疑「眼见为实」这四个字。', uselessLevel: 5, builtin: null },

    /* ---------- 05 博物馆 ---------- */
    { id: 'dpm', name: '故宫博物院', url: 'https://www.dpm.org.cn/', category: 'museum', blurb: '把明清宫殿和宫廷旧藏搬上网，数字文物库能放大看清一道釉色。', why: '不用买票排队，也能在一件器物前站半小时。', uselessLevel: 2, builtin: null },
    { id: 'chnmuseum', name: '中国国家博物馆', url: 'https://www.chnmuseum.cn/', category: 'museum', blurb: '从远古到近代的馆藏与展览，像一部可以随便翻页的立体中国史。', why: '课本里一句话，在这里往往是一整间展厅。', uselessLevel: 2, builtin: null },
    { id: 'uffizi', name: '乌菲齐美术馆', url: 'https://www.uffizi.it/en', category: 'museum', blurb: '佛罗伦萨的文艺复兴宝库，波提切利、达·芬奇与无数叫不出名字的画家都在。', why: '逛完馆藏目录才发现，自己认识的文艺复兴画家其实不到五个。', uselessLevel: 3, builtin: null },
    { id: 'vam', name: 'V&A 馆藏库', url: 'https://collections.vam.ac.uk/', category: 'museum', blurb: '维多利亚与阿尔伯特博物馆的开放数据库，从家具、戏服到金属器什么都有。', why: '看着看着会发现：原来「设计史」就藏在日常物件里。', uselessLevel: 4, builtin: null },
    { id: 'rijksmuseum', name: 'Rijksmuseum 馆藏', url: 'https://www.rijksmuseum.nl/en/collection', category: 'museum', blurb: '荷兰国立博物馆把伦勃朗到代尔夫特陶器全部高清公开。', why: '点开高清大图才发现，画里连窗台上的一只苍蝇都画了。', uselessLevel: 3, builtin: null },
    { id: 'getty', name: 'Getty 艺术与遗产', url: 'https://www.getty.edu/', category: 'museum', blurb: '艺术、建筑与文化遗产研究资源，连文物修复档案都能翻。', why: '比看展品更意外的是看「它们是怎么被救回来的」。', uselessLevel: 4, builtin: null },
    { id: 'hermitage', name: '冬宫博物馆', url: 'https://www.hermitagemuseum.org/', category: 'museum', blurb: '俄语页面也挡不住的巨量馆藏，光是那座建筑本身就够看半天。', why: '翻译软件一开，等于白捡了一座横跨欧亚的宝库。', uselessLevel: 4, builtin: null },
    { id: 'louvre', name: '卢浮宫', url: 'https://www.louvre.fr/en', category: 'museum', blurb: '除了蒙娜丽莎，还有几十万件藏品在线等你撞见。', why: '避开人挤人的那幅画，反而能捡到许多从没听过的名字。', uselessLevel: 3, builtin: null },
    { id: 'pdr', name: 'Public Domain Review', url: 'https://publicdomainreview.org/', category: 'museum', blurb: '从版权过期的老书、老画、老照片里打捞奇异图像，每篇都像一次考古。', why: '一百多年前的怪趣味被认真裱起来，比很多当代展还有意思。', uselessLevel: 5, builtin: null },

    /* ---------- 06 动物宠物 ---------- */
    { id: 'inaturalist', name: 'iNaturalist', url: 'https://www.inaturalist.org/', category: 'animal', blurb: '拍下路边一片叶子或一只虫，全球爱好者一起帮你认出它叫什么。', why: '原来小区花坛里就藏着几十种你叫不出名字的邻居。', uselessLevel: 3, builtin: null },
    { id: 'onezoom', name: 'OneZoom 生命之树', url: 'https://www.onezoom.org/', category: 'animal', blurb: '从细菌到蓝鲸的演化关系图，一路放大缩小像在潜入时间。', why: '点几下才发现，人和蘑菇的亲缘关系比想象中更值得琢磨。', uselessLevel: 4, builtin: null },
    { id: 'timetree', name: 'TimeTree', url: 'https://www.timetree.org/', category: 'animal', blurb: '查任意两种生物在多少万年前分家，顺手颠覆你对「亲戚」的理解。', why: '人和香蕉大概在十几亿年前是一家，这事儿没法假装没看见。', uselessLevel: 4, builtin: null },
    { id: 'iucn', name: 'IUCN 红色名录', url: 'https://www.iucnredlist.org/', category: 'animal', blurb: '全球濒危物种的权威档案，逐条写着分布、数量和消失的原因。', why: '翻着翻着会安静下来，有些名字是第一次见，也可能是最后一次。', uselessLevel: 4, builtin: null },
    { id: 'birdlife', name: 'BirdLife International', url: 'https://www.birdlife.org/', category: 'animal', blurb: '全球鸟类保护联盟，认识那些连中文名都没听过的鸟。', why: '抬头看树梢的那只，从此不再只是「一只鸟」。', uselessLevel: 4, builtin: null },
    { id: 'fishbase', name: 'FishBase', url: 'https://www.fishbase.se/', category: 'animal', blurb: '三万多鱼类的数据库，连某条鱼爱吃什么、生活在多深都查得到。', why: '菜市场那条不起眼的鱼，原来有一整页履历。', uselessLevel: 5, builtin: null },
    { id: 'natgeo-animals', name: 'National Geographic Animals', url: 'https://www.nationalgeographic.com/animals', category: 'animal', blurb: '从深海到草原的物种图鉴，照片本身就值回票价。', why: '随手点一个「最不常见的动物」，十有八九真没见过。', uselessLevel: 3, builtin: null },
    { id: 'lolcats', name: 'LOL Cats', url: 'https://www.lolcats.com/', category: 'animal', blurb: '猫配一句错别字英文的老牌快乐源头，互联网最古老的猫语。', why: '二十年了，人类围着猫造梗的执着一点没变。', uselessLevel: 5, builtin: null },
    { id: 'nyancat', name: 'NYAN.CAT', url: 'https://www.nyan.cat/', category: 'animal', blurb: '一只拖着彩虹尾巴飞行的猫，循环播放一首会让脑内单曲循环的曲子。', why: '明明毫无意义，却很难在三十秒内关掉。', uselessLevel: 5, builtin: null },

    /* ---------- 07 烹饪食物 ---------- */
    { id: 'meishichina', name: '美食天下', url: 'https://www.meishichina.com/', category: 'food', blurb: '中文原创菜谱老站，家常到「今晚到底吃什么」终于有了答案。', why: '几万道菜里挑一道，顺手看见别人家的一日三餐。', uselessLevel: 2, builtin: null },
    { id: 'douguo', name: '豆果美食', url: 'https://www.douguo.com/', category: 'food', blurb: '按食材、节气、厨具翻菜谱，看别人把厨房过成日子。', why: '冰箱里只剩两颗蛋时，这里能给你变出六个方案。', uselessLevel: 2, builtin: null },
    { id: 'themealdb', name: 'TheMealDB', url: 'https://www.themealdb.com/', category: 'food', blurb: '按国家或食材随机抽一道菜，顺手把整套菜谱做成开放 API。', why: '全球菜谱随手一摇，今晚大概率吃一道从没听说过的菜。', uselessLevel: 4, builtin: null },
    { id: 'chefsteps', name: 'ChefSteps', url: 'https://www.chefsteps.com/', category: 'food', blurb: '用低温慢煮和分步视频拆解「为什么这么做」，厨房里的实验课。', why: '看懂一次美拉德反应，煎牛排从此有了理论底气。', uselessLevel: 3, builtin: null },
    { id: 'epicurious', name: 'Epicurious', url: 'https://www.epicurious.com/', category: 'food', blurb: '三万多道菜谱的老牌厨房资料库，按任意食材都能搜出灵感。', why: '从 1995 年攒到今天的食谱，像一座可以随便翻的公共厨房。', uselessLevel: 3, builtin: null },

    /* ---------- 08 动手造物 ---------- */
    { id: 'instructables', name: 'Instructables', url: 'https://www.instructables.com/', category: 'diy', blurb: '从用易拉罐做火箭到给猫搭城堡，万事都有人写过步骤图。', why: '看完一个「用旧硬盘做时钟」，会突然觉得家里杂物都能翻身。', uselessLevel: 3, builtin: null },
    { id: 'taichi-maker', name: '太极创客', url: 'http://www.taichi-maker.com/', category: 'diy', blurb: '中文 Arduino 与物联网入门教程站，从点亮一盏灯一路讲到联网小车。', why: '全中文、一步步带图，第一次动手不用先翻墙查资料。', uselessLevel: 3, builtin: null },
    { id: 'ifixit', name: 'iFixit', url: 'https://www.ifixit.com/', category: 'diy', blurb: '拆机修机圣经，每颗螺丝的位置和最容易被拧滑的那一颗都标好了。', why: '看完拆机图，对手里那台设备的敬意会先升一点、再降一点。', uselessLevel: 3, builtin: null },
    { id: 'hackster', name: 'Hackster.io', url: 'https://www.hackster.io/', category: 'diy', blurb: '开源硬件项目库，别人做过的奇怪装置连电路图和代码都给了。', why: '从自动喂鱼机到会打鼓的垃圾桶，创意比零件便宜。', uselessLevel: 4, builtin: null },
    { id: 'adafruit', name: 'Adafruit', url: 'https://www.adafruit.com/', category: 'diy', blurb: '创客圈的老朋友，卖元件也写教程，把电子入门做成游戏。', why: '第一次知道「让一盏灯按呼吸节奏亮」也能是一堂课。', uselessLevel: 3, builtin: null },
    { id: 'arduino', name: 'Arduino', url: 'https://www.arduino.cc/', category: 'diy', blurb: '一块开源小板子，让完全没学过电子的人也能写程序点亮灯、驱动马达。', why: '很多人的第一个「我居然真的做出来了」，都发生在这块板上。', uselessLevel: 3, builtin: null },
    { id: 'myminifactory', name: 'MyMiniFactory', url: 'https://www.myminifactory.com/', category: 'diy', blurb: '3D 打印模型库，从替换零件到微缩城堡都能直接下载 STL。', why: '家里那台吃灰的打印机，忽然又有了存在的理由。', uselessLevel: 4, builtin: null },
    { id: 'openscad', name: 'OpenSCAD', url: 'https://www.openscad.org/', category: 'diy', blurb: '用写代码的方式画 3D 模型，适合觉得拖鼠标太慢的人。', why: '原来一个齿轮可以只用五行数学描述出来。', uselessLevel: 5, builtin: null },
    { id: 'origami', name: 'Origami Instructions', url: 'https://www.origami-instructions.com/', category: 'diy', blurb: '一张纸折出千纸鹤、百合和难到怀疑人生的复杂折法。', why: '从「三分钟折完」到「折了两小时还差一步」，全在一张纸上。', uselessLevel: 4, builtin: null },
    { id: 'bricklink', name: 'BrickLink', url: 'https://www.bricklink.com/', category: 'diy', blurb: '乐高零件的全球目录与交易站，连 1980 年那块冷门砖都查得到。', why: '原来积木不是玩具，是一套有编号、有年份的零件学。', uselessLevel: 4, builtin: null },
    { id: 'hackaday', name: 'Hackaday', url: 'https://hackaday.com/', category: 'diy', blurb: '每天几个全球硬核 DIY 项目，从自制卫星到机械键盘。', why: '看完别人的周末，会默默把「我打算休息一下」说得小声点。', uselessLevel: 4, builtin: null },
    { id: 'dfrobot', name: 'DFRobot', url: 'https://www.dfrobot.com.cn/', category: 'diy', blurb: '中文开源硬件与机器人平台，传感器、套件和教程一应俱全。', why: '中文资料齐全，第一次动手不用先过英语这一关。', uselessLevel: 3, builtin: null },
    { id: 'mechanical-watch', name: 'Mechanical Watch', url: 'https://ciechanow.ski/mechanical-watch/', category: 'diy', blurb: '把一只正在走的机械表翻过来，推一下滑杆、拧一下发条，看齿轮怎么把滴答声送出来。', why: '拆表最怕弹簧飞出去找不回来，这页偏让你先放胆拧。英文长文，光玩头几张图就值。', uselessLevel: 4, builtin: null },

    /* ---------- 09 冷知识 ---------- */
    { id: 'guokr', name: '果壳', url: 'https://www.guokr.com/', category: 'trivia', blurb: '中文泛科技社区，把生活里那些似是而非的说法较真到底。', why: '从「微波炉到底有没有害」到「蚊子为什么专咬你」，都有人认真查文献。', uselessLevel: 3, builtin: null },
    { id: 'atlas-obscura', name: 'Atlas Obscura', url: 'https://www.atlasobscura.com/', category: 'trivia', blurb: '全世界最奇怪、最不起眼的旅行目的地，专收旅游指南不写的角落。', why: '地下盐教堂、废弃机器人乐园、只剩一个人的小镇……原来世界这么大。', uselessLevel: 4, builtin: null },
    { id: 'bpc-pdr', name: '百科摘要', url: '', category: 'trivia', blurb: '随机抽一条一本正经的伪词条，比如「猫科动物九种坐姿」。', why: '知识的尽头是好奇心，哪怕词条是编的。', uselessLevel: 5, builtin: 'wiki-random' },

    /* ---------- 10 军事装备 ---------- */

    /* ---------- 11 天文太空 ---------- */
    { id: 'apod', name: 'NASA 每日天文图 APOD', url: 'https://apod.nasa.gov/apod/astropix.html', category: 'astro', blurb: '每天一张宇宙照片配一段解说，三十年没断过，张张能当壁纸。', why: '点「随机日期」，等于闭眼抽一张三十年前的星空明信片。', uselessLevel: 3, builtin: null },
    { id: 'jpl', name: 'NASA 喷气推进实验室', url: 'https://www.jpl.nasa.gov/', category: 'astro', blurb: '火星车与深空探测器的老家，每张图都是几亿公里外发回来的。', why: '看着一张今天刚传回的火星照片，会忽然忘了自己在地球上。', uselessLevel: 3, builtin: null },
    { id: 'webb', name: '詹姆斯·韦布望远镜', url: 'https://webbtelescope.org/', category: 'astro', blurb: '人类目前最远的眼睛，穿过星云尘埃拍下宇宙最早的一批星系。', why: '那些「深场」照片里，每一个小亮点都是一整座星系。', uselessLevel: 3, builtin: null },
    { id: 'eso', name: 'ESO 欧洲南方天文台', url: 'https://www.eso.org/public/', category: 'astro', blurb: '南半球星空的高清图像与观测故事，黑洞首照也有它的份。', why: '图像库随手一翻，每张都像有人把宇宙调了色再送来。', uselessLevel: 4, builtin: null },
    { id: 'sky-telescope', name: 'Sky & Telescope', url: 'https://skyandtelescope.org/', category: 'astro', blurb: '观星爱好者的老牌刊物，告诉你今晚天上到底有什么。', why: '原来不用出门，也能先知道今夜哪颗行星值得抬头。', uselessLevel: 3, builtin: null },
    { id: 'spaceweather', name: 'SpaceWeather.com', url: 'https://www.spaceweather.com/', category: 'astro', blurb: '太阳耀斑、极光和近地小行星日报，太阳打个喷嚏这里先知道。', why: '今天有没有极光、有颗多大的石头飞过去，打开就清楚。', uselessLevel: 4, builtin: null },
    { id: 'iau', name: 'IAU 国际天文学联合会', url: 'https://www.iau.org/', category: 'astro', blurb: '给星星、陨石坑和系外行星正式起名字的地方，也发布天文名词标准。', why: '原来一颗遥远恒星的名字，是要开会投票定下来的。', uselessLevel: 5, builtin: null },
    { id: 'astrobin', name: 'AstroBin', url: 'https://www.astrobin.com/', category: 'astro', blurb: '全球天文爱好者的深空摄影作品库，设备与曝光参数全公开。', why: '看完会明白，那些星云照片不是望远镜直接「拍出来」的。', uselessLevel: 4, builtin: null },
    { id: 'imo', name: '国际流星组织 IMO', url: 'https://www.imo.net/', category: 'astro', blurb: '流星雨日历与火球观测记录，收集全球目视数据已近五十年。', why: '下次抬头许愿前，先来查一下今晚到底值不值得熬夜。', uselessLevel: 4, builtin: null },
    { id: 'lro', name: 'LRO 月球相机', url: 'https://www.lroc.asu.edu/', category: 'astro', blurb: '绕月探测器拍的高清月面图，连阿波罗登月脚印都在画面里。', why: '把地图放大到几十米一格，月球忽然变得像自家后院一样具体。', uselessLevel: 5, builtin: null },
    { id: 'mars-nasa', name: 'Mars NASA', url: 'https://mars.nasa.gov/', category: 'astro', blurb: '火星实时任务页，看机器人今天在另一颗星球上干了什么。', why: '「毅力号今天走了多少米」这种新闻，居然真的有人天天追。', uselessLevel: 3, builtin: null },
    { id: 'exoplanet', name: 'NASA 系外行星档案', url: 'https://exoplanetarchive.ipac.caltech.edu/', category: 'astro', blurb: '五千多颗系外行星的数据表，质量、轨道、发现年份全可筛。', why: '随手一查就觉得：地球既寻常，又侥幸得离谱。', uselessLevel: 4, builtin: null },
    { id: 'planetary-society', name: '行星学会', url: 'https://www.planetary.org/', category: 'astro', blurb: '卡尔·萨根参与创办的太空探索组织，把「我们为什么去太空」讲得动人。', why: '在一份份任务进度里，能摸到一点不功利的浪漫。', uselessLevel: 4, builtin: null },

    /* ---------- 12 气象地球 ---------- */
    { id: 'windy', name: 'Windy', url: 'https://www.windy.com/', category: 'weather', blurb: '把风、浪、降雨和温度铺成一张会动的地球，滑到哪都能看。', why: '什么也没规划，却把全世界吹了一遍。', uselessLevel: 2, builtin: null },
    { id: 'zoom-earth', name: 'Zoom Earth', url: 'https://zoom.earth/', category: 'weather', blurb: '实时卫星云图加台风追踪，每十分钟换一张地球的脸。', why: '哪儿都没去，却看了一下午风暴怎么长大、怎么散开。', uselessLevel: 3, builtin: null },
    { id: 'earth-nullschool', name: 'earth :: 实时风场', url: 'https://earth.nullschool.net/', category: 'weather', blurb: '全球气流与洋流的粒子动画，实时看大气怎么绕着地球跑。', why: '盯着看十分钟啥也没干，却莫名觉得自己懂了点大气。', uselessLevel: 4, builtin: null },
    { id: 'nmc', name: '中央气象台', url: 'https://www.nmc.cn/', category: 'weather', blurb: '权威预报与预警发布，台风路径图比任何 App 都直观。', why: '除了看明天穿什么，还能顺便认全西太平洋上正在排队的台风名字。', uselessLevel: 2, builtin: null },
    { id: 'ecmwf', name: 'ECMWF 欧洲中期预报中心', url: 'https://www.ecmwf.int/', category: 'weather', blurb: '全球数值天气预报的幕后大脑，各国气象台都要看它的模式。', why: '原来「明天有雨」背后，是一台超算和几千页方程。', uselessLevel: 4, builtin: null },
    { id: 'wmo', name: '世界气象组织 WMO', url: 'https://www.wmo.int/', category: 'weather', blurb: '联合国负责天气、气候与水的专门机构，数据口径最正统。', why: '连「极端天气」怎么定义，都有人一本正经地写成了标准。', uselessLevel: 4, builtin: null },
    { id: 'usgs-quake', name: 'USGS 实时地震', url: 'https://earthquake.usgs.gov/', category: 'weather', blurb: '全球实时地震地图，按震级、深度和时间随意筛。', why: '每分钟都在提醒：这块看似安静的地面，其实一直在动。', uselessLevel: 4, builtin: null },
    { id: 'iris', name: 'SAGE 地震波形库', url: 'https://www.iris.edu/', category: 'weather', blurb: '全球地震波形开放设施，能直接看一次大地震留下的震纹。', why: '地球被敲了一下，整颗星球的回声就画成了一条线。', uselessLevel: 5, builtin: null },
    { id: 'opentopomap', name: 'OpenTopoMap', url: 'https://www.opentopomap.org/', category: 'weather', blurb: '用等高线把山脊、山谷和坡度画清楚，地形控会忍不住放大半天。', why: '看惯了平面地图，第一次发现山原来是「皱」出来的。', uselessLevel: 4, builtin: null },
    { id: 'naturalearth', name: 'Natural Earth', url: 'https://www.naturalearthdata.com/', category: 'weather', blurb: '公共领域的全球地图矢量数据，制图人的免费工具箱。', why: '原来一张干净的世界地图，背后有人维护了几十年。', uselessLevel: 5, builtin: null },
    { id: 'tropical-tidbits', name: 'Tropical Tidbits', url: 'https://www.tropicaltidbits.com/', category: 'weather', blurb: '气象迷追热带气旋的私藏站，模式图比新闻详细十倍。', why: '一堆彩色等压线里，藏着比预报员更先一步的紧张感。', uselessLevel: 5, builtin: null },

    /* ---------- 13 历史考古 ---------- */
    { id: 'british-library', name: '大英图书馆', url: 'https://www.bl.uk/', category: 'history', blurb: '一亿七千万件馆藏，从手稿、地图到老唱片，线上展览做得极好。', why: '随便逛一个专题，就像推开了一扇没人拦着的旧门。', uselessLevel: 4, builtin: null },
    { id: 'david-rumsey', name: 'David Rumsey 历史地图', url: 'https://www.davidrumsey.com/', category: 'history', blurb: '几万幅古地图高清扫描，还能把同一座城市几百年的变迁叠着看。', why: '看着一条河慢慢改道、一座城慢慢长大，时间忽然有了形状。', uselessLevel: 5, builtin: null },
    { id: 'dangnian-jintian', name: '当年今天', url: '', category: 'history', blurb: '翻出几个年份的旧事，看看同一天人类都在忙些什么。', why: '在时间的横切面上，意外认出自己。', uselessLevel: 4, builtin: 'then-now' },
    { id: 'keji-gushi', name: '科技往事', url: '', category: 'history', blurb: '十年前的头条，如今读起来像考古报告。', why: '见证所有「颠覆世界」如何悄悄变成日常。', uselessLevel: 4, builtin: 'tech-stories' },

    /* ---------- 14 地域文化 ---------- */
    { id: 'mapcrunch', name: 'MapCrunch', url: 'https://www.mapcrunch.com/', category: 'culture', blurb: '一键把街景随机传送到地球某个角落，落地全凭运气。', why: '最便宜的环游世界，而且经常降在荒郊野岭。', uselessLevel: 4, builtin: null },
    { id: 'whc', name: 'UNESCO 世界遗产', url: 'https://whc.unesco.org/', category: 'culture', blurb: '一千多处人类共同遗产的官方档案，按国家翻能翻出意外。', why: '「为什么它被列进世界遗产」这一栏，常常比照片更好看。', uselessLevel: 3, builtin: null },
    { id: 'million-checkboxes', name: 'One Million Checkboxes', url: 'https://onemillioncheckboxes.com/', category: 'culture', blurb: '一百万个全球共享的复选框，你勾一个，全世界都看得见。', why: '人类第一次为了「把格子点满」齐心协力，又毫无意义。', uselessLevel: 5, builtin: null },
    { id: 'our-world-of-text', name: 'Our World of Text', url: 'https://ourworldoftext.com/', category: 'culture', blurb: '一张无限大的公共画布，你在任意像素打字，陌生人随时会撞见。', why: '互联网最早的「到此一游」，至今还亮着。', uselessLevel: 5, builtin: null },
    { id: 'elgoog', name: 'elgooG 彩蛋博物馆', url: 'https://elgoog.hk/', category: 'culture', blurb: '把下架的旧彩蛋和迷你游戏一个个捞回来，还配了中文讲解。', why: '给那些被产品经理解散的童年小玩具办了场追悼会。', uselessLevel: 4, builtin: null },

    /* ---------- 15 语言文字 ---------- */
    { id: 'zdic', name: '汉典', url: 'https://www.zdic.net/', category: 'language', blurb: '康熙字典、说文解字、字源字形全查得到，一个字能看半小时。', why: '查一个「雨」字，顺手看见它三千年前长什么样。', uselessLevel: 3, builtin: null },
    { id: 'gushiwen', name: '古文岛', url: 'https://www.gushiwen.cn/', category: 'language', blurb: '从诗经到明清小品，按朝代、作者、意象随手翻。', why: '背过的那句突然在另一首诗里重逢，像撞见老朋友。', uselessLevel: 3, builtin: null },
    { id: 'unicode', name: 'Unicode 字符总表', url: 'https://www.unicode.org/', category: 'language', blurb: '人类文字与符号的总目录，连三千年前的线性文字 B 都收在里面。', why: '翻着翻着才发现，手机里那点 emoji 只是字符海洋的一小勺。', uselessLevel: 5, builtin: null },
    { id: 'abstract-talk', name: '抽象话生成器', url: 'https://cxh.papapoi.com/', category: 'language', blurb: '把正常句子翻成「典中典」「急了」「蚌埠住了」的抽象话。', why: '翻译完连亲妈都认不出，但群里人都懂。', uselessLevel: 5, builtin: null },
    { id: 'zuowen', name: '满分作文生成器', url: 'https://www.yeyulingfeng.com/tools/100/', category: 'language', blurb: '输入一个题目，一秒吐出堆满排比与名人名言的「满分作文」。', why: '字数够了，内容嘛，谁也没打算读。', uselessLevel: 5, builtin: null },
    { id: 'rainbow-pua', name: '彩虹屁生成器', url: 'https://chp.shadiao.app/', category: 'language', blurb: '点一下就冒出一句天花乱坠的夸，夸得连自己都快信了。', why: '当代社交最省力的礼貌，滥用也不心疼。', uselessLevel: 5, builtin: null },
    { id: 'duji-tang', name: '毒鸡汤生成器', url: 'https://du.shadiao.app/', category: 'language', blurb: '每句都像安慰，读完却更想躺平，专治鸡血后遗症。', why: '负能量也能包装得这么工整，也是一种手艺。', uselessLevel: 5, builtin: null },
    { id: 'kfc-wenxue', name: '疯狂星期四生成器', url: 'https://kfc.shadiao.pro/', category: 'language', blurb: '一键生成「v我50」的长篇铺垫，开头像遗书，结尾像促销。', why: '每周四中文互联网最稳定的集体行为艺术。', uselessLevel: 5, builtin: null },
    { id: 'we-dog', name: '舔狗日记', url: 'https://we.dog/', category: 'language', blurb: '一句卑微到离谱的暗恋独白，看一条笑一条，笑着笑着有点沉默。', why: '把没出息写得这么工整，居然还有点动人。', uselessLevel: 5, builtin: null },
    { id: 'wsyw', name: '为所欲为成语生成器', url: 'https://lab.bangbang93.com/wsyw', category: 'language', blurb: '输入任意成语接龙，兜兜转转最后一定会落到「为所欲为」。', why: '互联网最执拗的宿命论，而且真的拦不住。', uselessLevel: 5, builtin: null },
    { id: 'hushuo-news', name: '胡说日报', url: '', category: 'language', blurb: '随机拼一份一本正经的荒诞新闻，地点、人物、离谱程度和专家点评全靠抽。', why: '每条都是假的，但读起来比真新闻还像真的。', uselessLevel: 5, builtin: 'hushuo-news' },
    { id: 'wuyong-qian', name: '无用签', url: '', category: 'language', blurb: '现场拼一条毫无意义却很想照做的指令，附签等与宜忌，几乎不重样。', why: '求了个签，签文让你去给空气回一条「已读」。', uselessLevel: 5, builtin: 'wuyong-qian' },

    /* ---------- 16 声音音乐 ---------- */
    { id: 'somafm', name: 'SomaFM', url: 'https://www.somafm.com/', category: 'sound', blurb: '听众捐助的无广告网络电台，从太空氛围到咖啡馆爵士几十个频道。', why: '随便拧到一个没听过的台，就像推开一间陌生房间的门。', uselessLevel: 3, builtin: null },
    { id: 'nightride-fm', name: 'Nightride FM', url: 'https://nightride.fm/', category: 'sound', blurb: '24 小时不停播的合成波电台，霓虹、夜路、赛博朋克味儿。', why: '凌晨两点还没睡时，最对味儿的背景噪音。', uselessLevel: 3, builtin: null },
    { id: 'radiooooo', name: 'Radiooooo 音乐时光机', url: 'https://www.radiooooo.com/', category: 'sound', blurb: '在地图上点一个国家、挑一个年代，听那个年代当地真正流行过的歌。', why: '一趟不用买票的音乐穿越，顺手发现某国 1960 年代居然长这样。', uselessLevel: 3, builtin: null },
    { id: 'chrome-music-lab', name: 'Chrome Music Lab', url: 'https://musiclab.chromeexperiments.com/', category: 'sound', blurb: '用会动的线条、网格和波浪把声音画出来，Chrome 做的音乐小实验。', why: '五分钟看懂旋律长什么样，然后啥也没带走。', uselessLevel: 3, builtin: null },
    { id: 'patatap', name: 'Patatap', url: 'https://www.patatap.com/', category: 'sound', blurb: '键盘上每个字母都是一个音效加一段动画，乱敲就是一场打击乐。', why: '不用学乐器，也能把键盘敲出音乐会的阵仗。', uselessLevel: 4, builtin: null },
    { id: 'incredibox', name: 'Incredibox', url: 'https://www.incredibox.com/', category: 'sound', blurb: '给一群 beatbox 小人拖配饰，一层层叠出属于自己的节奏。', why: '没碰过编曲，也能在两分钟内做出一段想循环听的 beat。', uselessLevel: 3, builtin: null },
    { id: 'freesound', name: 'Freesound', url: 'https://www.freesound.org/', category: 'sound', blurb: '创意共享音效库，从雨声、关门声到老式打字机，什么都能找得到。', why: '光是听别人上传的「奇怪声音」合集就能逛很久。', uselessLevel: 4, builtin: null },
    { id: 'mikutap', name: 'Mikutap', url: 'https://aidn.jp/mikutap/', category: 'sound', blurb: '点哪里都冒出初音的电子音和花纹，乱按也是一首歌。', why: '五分钟画出一段谁也听不懂、但很想继续点的旋律。', uselessLevel: 4, builtin: null },
    { id: 'virtual-guitar', name: 'Virtual Guitar', url: 'https://virtualguitar.org/', category: 'sound', blurb: '浏览器里拨一把虚拟吉他，和弦音阶全摆在那儿，弹不弹随你。', why: '买不起琴也懒得练，先拨两下过过瘾。', uselessLevel: 4, builtin: null },

    /* ---------- 17 互动脑洞 ---------- */
    { id: 'floor796', name: 'Floor796 · 第796层', url: 'https://floor796.com/', category: 'play', blurb: '一座 796 层的像素空间站，至今才盖完一半，墙缝里塞满电影和游戏的彩蛋。', why: '没有任务、没有终点，点开一个路人也算没白来。', uselessLevel: 4, builtin: null },
    { id: 'little-alchemy-2', name: 'Little Alchemy 2', url: 'https://littlealchemy2.com/', category: 'play', blurb: '从水、火、土、气四个元素开始，一路合成出整个世界的奇怪物件。', why: '没有攻略也能瞎试出「时间 + 沙子」，然后拍大腿。', uselessLevel: 3, builtin: null },
    { id: 'air-horner', name: 'Air Horner · 气喇叭', url: 'https://airhorner.com/', category: 'play', blurb: '整个网站只有一个气喇叭按钮，按下去就是一声震天响的 Denied。', why: '互联网最早的 PWA 名人堂成员，用途却只有吵。', uselessLevel: 5, builtin: null },
    { id: 'eel-slap', name: 'Eel Slap · 鳗鱼扇脸', url: 'https://www.eelslap.com/', category: 'play', blurb: '一只动画手臂拿着鳗鱼，反复扇一张脸，仅此而已。', why: '互联网认真回答了一个根本没人问的问题。', uselessLevel: 5, builtin: null },
    { id: 'weavesilk', name: 'Silk · 织光', url: 'https://weavesilk.com/', category: 'play', blurb: '拖着鼠标画对称的光丝，随手一划就是能当壁纸的图。', why: '没有目标、没有分数，只有「再画一下」。', uselessLevel: 4, builtin: null },
    { id: 'endless-horse', name: 'Endless Horse', url: 'http://endless.horse/', category: 'play', blurb: '你往下滚，马就一直变长，滚到手酸它也没打算结束。', why: '把「往下滑」变成一个没有尽头的冷笑话。', uselessLevel: 5, builtin: null },
    { id: 'nicest-place', name: 'The Nicest Place', url: 'https://thenicestplace.net/', category: 'play', blurb: '互联网上最温柔的一角，只放陌生人的鼓励和几句肉麻话。', why: '明知道是鸡汤，还是会莫名坐一会儿。', uselessLevel: 4, builtin: null },
    { id: 'line-rider', name: 'Line Rider', url: 'https://www.linerider.com/', category: 'play', blurb: '自己画一条线，看小人坐雪橇顺着它滑，摔了也算一件作品。', why: '花了半小时修的坡，三秒就翻车。', uselessLevel: 4, builtin: null },
    { id: 'yikm', name: '小霸王在线', url: 'https://www.yikm.net/', category: 'play', blurb: '红白机和街机塞进浏览器，马里奥、魂斗罗点开就能开金手指。', why: '小时候作弊要背密码，现在只需要点一下。', uselessLevel: 3, builtin: null },
    { id: 'gartic', name: 'Gartic.io', url: 'https://gartic.io/', category: 'play', blurb: '和陌生人轮流你画我猜，画得越离谱，猜的人越崩溃。', why: '语言不通也没关系，灵魂画手全球通用。', uselessLevel: 3, builtin: null },
    { id: 'your-ai-slop', name: 'Your AI Slop Bores Me', url: 'https://youraislopbores.me/', category: 'play', blurb: '你来假装 AI，回答另一个真人的提问，越像机器人得分越高。', why: '人类费劲模仿自己发明的机器，还怕演得不够像。', uselessLevel: 5, builtin: null },
    { id: 'get-bad-news', name: 'Get Bad News', url: 'https://getbadnews.com/', category: 'play', blurb: '亲手制造假新闻，涨粉、收割流量，顺带被剑桥大学上了一课。', why: '当完反派再去刷信息流，会有种奇怪的清醒。', uselessLevel: 3, builtin: null },
    { id: 'wonder-art', name: 'DIY 跳舞神器', url: 'https://aidn.jp/wowa/', category: 'play', blurb: '随手涂一个小人，它就会跟着音乐扭起来，画得越丑跳得越有灵魂。', why: '不会画画也不会跳舞，但两样都参与了。', uselessLevel: 5, builtin: null },
    { id: 'gushijielong', name: '故事接龙网', url: 'https://gushijielong.net/', category: 'play', blurb: '开个头，让陌生人一句句把故事往离谱方向续，续到谁也收不回来。', why: '每次打开都是别人没写完的脑洞。', uselessLevel: 4, builtin: null },
    { id: 'square-face', name: '方脸头像生成器', url: 'https://squarefacegenerator.tools/zh', category: 'play', blurb: '复活 2013 年 Flash 时代的方脸头像生成器，点一下换一张像素脸。', why: '当年用它能捏一节课，现在还是能捏一节课。', uselessLevel: 5, builtin: null },
    { id: 'eva-title', name: 'EVA 标题生成器', url: 'https://lab.magiconch.com/eva-title/', category: 'play', blurb: '输入任意一句话套上 EVA 标题卡，立刻显得世界又要结束了。', why: '把「今天中午吃什么」做成使徒来袭。', uselessLevel: 5, builtin: null },
    { id: 'petpet', name: 'Petpet 生成器', url: 'https://benisland.neocities.org/petpet/', category: 'play', blurb: '上传一张图，让一只手反复摸它，导出成会动的 GIF。', why: '全世界的头像迟早都会被摸一遍。', uselessLevel: 5, builtin: null },
    { id: 'fakeupdate', name: 'FakeUpdate', url: 'https://fakeupdate.net/', category: 'play', blurb: '一键把屏幕变成「正在更新，请勿关闭」，专治同事凑过来。', why: '摸鱼界最古老的障眼法，二十年不过时。', uselessLevel: 4, builtin: null },
    { id: 'fluid-sim', name: 'WebGL 流体模拟', url: 'https://paveldogreat.github.io/WebGL-Fluid-Simulation/', category: 'play', blurb: '用鼠标或手指搅动一池会发光的液体，颜色随手心乱流。', why: '什么也没生产，但手就是停不下来。', uselessLevel: 4, builtin: null },
    { id: 'ugomoji', name: '抖动文字生成器', url: 'https://aidn.jp/ugomoji/', category: 'play', blurb: '打几个字让它疯狂抖动，再导出成 GIF，讽刺效果全靠抖。', why: '一句「我没事」抖起来，比长篇小作文更有说服力。', uselessLevel: 5, builtin: null },
    { id: 'cat-bounce', name: 'Cat Bounce', url: 'https://cat-bounce.com/', category: 'play', blurb: '一整页猫在屏幕上弹来弹去，别的功能没有，也不会停。', why: '盯着看够三十秒，大脑会自动清空回收站。', uselessLevel: 5, builtin: null },
    { id: 'bubble-wrap', name: '在线捏泡泡纸', url: 'https://bubblespop.netlify.app/', category: 'play', blurb: '一整屏塑料泡泡纸，捏完还能再铺一张，声音比真的还脆。', why: '不花钱、不吵人，也不用囤一箱快递。', uselessLevel: 5, builtin: null },
    { id: 'mecabricks', name: 'Mecabricks', url: 'https://www.mecabricks.com/', category: 'play', blurb: '在浏览器里安静拼 3D 乐高，不用买积木，也不用收拾地板残局。', why: '最贵的一块砖在这里是免费的。', uselessLevel: 4, builtin: null },
    { id: 'fang-kuai-wei', name: '方块位', url: '', category: 'play', blurb: '一个只能放一个方块的储物柜，放满了要等别人来取。', why: '极简主义的终极形态是无事可做。', uselessLevel: 5, builtin: 'square-noise' },
    { id: 'jian-li-dian', name: '简历店', url: '', category: 'play', blurb: '把你的无聊技能明码标价，比如「精通已读不回」。', why: '用荒诞对抗内卷。', uselessLevel: 4, builtin: 'resume-shop' },
    { id: 'zai-zai', name: '在在', url: '', category: 'play', blurb: '一个空房间，只有一行字：「你来了，那就坐会儿吧。」', why: '什么都不做，本身就是目的。', uselessLevel: 5, builtin: 'zai-zai' },

    /* ---------- 18 学习资源（国内） ---------- */
    { id: 'xuetangx', name: '学堂在线', url: 'https://www.xuetangx.com/', category: 'learn', blurb: '清华发起的中文慕课平台，把一门门大学课完整搬到网上，课件、作业、讨论区都在。', why: '不用请假、不用考试，也能旁听一整学期自己专业以外的课。', uselessLevel: 2, builtin: null },
    { id: 'icourse163', name: '中国大学MOOC', url: 'https://www.icourse163.org/', category: 'learn', blurb: '国内高校课程合集，从「剪纸艺术」到「材料力学」，什么课都有人认真录完。', why: '随便点一门冷门课，会发现真有一群人在网上按时交作业。', uselessLevel: 3, builtin: null },
    { id: 'smartedu', name: '国家智慧教育平台', url: 'https://www.smartedu.cn/', category: 'learn', blurb: '把中小学到职教的课程资源整合成一张大地图，安静、无广告，不用登录也能看。', why: '一个不推送、不排名、不催你打卡的学习网站，现在反而少见。', uselessLevel: 3, builtin: null },
    { id: 'shuge', name: '书格', url: 'https://www.shuge.org/', category: 'learn', blurb: '专门分享高清古籍扫描的中文小站，宋版书、古画册能一路放大到看清纸纹。', why: '几百年前的一本书，被一个不出名的小站免费摊开给你看。', uselessLevel: 5, builtin: null },
    { id: 'd2l-zh', name: '动手学深度学习', url: 'https://zh.d2l.ai/', category: 'learn', blurb: '中文写成的深度学习教材，每章都有能跑的代码，网页版整本免费摊开。', why: '最难的课被写成最实在的中文，还不用买书。', uselessLevel: 3, builtin: null },
    { id: 'chinesemooc', name: '华文慕课', url: 'https://www.chinesemooc.org/', category: 'learn', blurb: '北大牵头的小体量慕课平台，课不多，但不少是别处找不到的冷门题目。', why: '在大平台刷不到的那门课，可能正好藏在这儿。', uselessLevel: 4, builtin: null },
    { id: 'shidianguji', name: '识典古籍', url: 'https://www.shidianguji.com/', category: 'learn', blurb: '把古籍逐字整理成可检索、可对照的网页，还能看自动标点和白话对照。', why: '竖排繁体忽然变得能读，才发现古人的句子这么短。', uselessLevel: 4, builtin: null },
    { id: 'ncpssd', name: '国家哲学社会科学文献中心', url: 'https://www.ncpssd.org/', category: 'learn', blurb: '免费开放的社科论文库，冷门期刊、老论文也能直接读到全文。', why: '平时被数据库挡在门外的那篇文章，这里可能就摆着。', uselessLevel: 4, builtin: null },

    /* ---------- 19 图片图库（国内） ---------- */
    { id: 'zhongguose', name: '中国色', url: 'https://zhongguose.com/', category: 'image', blurb: '把中国传统颜色一一点成色卡，点开是「月白」「藕荷」「胭脂」这类名字和色值。', why: '原来「天青色」不是一个形容词，是一串可以复制的十六进制。', uselessLevel: 4, builtin: null },
    { id: 'minghuaji', name: '故宫名画记', url: 'https://minghuaji.dpm.org.cn/', category: 'image', blurb: '故宫把馆藏书画做成超高清大图，能放大到看清一笔皴法和绢的经纬。', why: '不用买票、不用排队，凑到《千里江山图》面前看一分钟。', uselessLevel: 4, builtin: null },
    { id: 'huaban', name: '花瓣网', url: 'https://huaban.com/', category: 'image', blurb: '中文图片采集社区，靠「画板」把图一张张收拢，像一间间别人布置好的房间。', why: '顺着一个人的收藏往下翻，比任何推荐流都更像在逛别人脑子。', uselessLevel: 3, builtin: null },
    { id: 'zcool', name: '站酷', url: 'https://www.zcool.com.cn/', category: 'image', blurb: '国内设计师扎堆的老社区，作品底下常附着一整段创作过程。', why: '看完一张海报，顺手把作者怎么想的那点心思也看完了。', uselessLevel: 3, builtin: null },
    { id: 'tuchong', name: '图虫', url: 'https://tuchong.com/', category: 'image', blurb: '中文摄影社区，从器材党到街头随手拍，都安静地贴着自己的片子。', why: '没有热搜的一张照片，反而能让人多看两眼。', uselessLevel: 3, builtin: null },

    /* ---------- 20 AI 实验场（国内） ---------- */
    { id: 'modelscope', name: 'ModelScope 魔搭社区', url: 'https://www.modelscope.cn/', category: 'ai', blurb: '国内的大型模型开源社区，几千个模型摆在那儿，能直接在网页里试跑。', why: '不用配环境也能点开一个没听说过的小模型，看它到底会干嘛。', uselessLevel: 3, builtin: null },
    { id: 'wisemodel', name: '始智AI wisemodel', url: 'https://www.wisemodel.cn/', category: 'ai', blurb: '本土开源模型与数据集社区，很多是大厂榜单之外的小项目。', why: 'AI 不只有那几个名字，这里全是些认真但没人报道的作品。', uselessLevel: 4, builtin: null },
    { id: 'aistudio', name: '飞桨 AI Studio', url: 'https://aistudio.baidu.com/', category: 'ai', blurb: '带免费算力的中文 AI 学习与竞赛平台，项目页里塞满别人跑通的实验。', why: '点进一个公开项目，能看见陌生人把模型调坏又调好的全过程。', uselessLevel: 3, builtin: null },
    { id: 'waytoagi', name: '通往 AGI 之路', url: 'https://www.waytoagi.com/', category: 'ai', blurb: '一群人共建的中文 AI 知识库，从提示词到模型原理，全摊开成一篇篇笔记。', why: '没有课程表、没有付费墙，纯粹是有人愿意把自己学会的写下来。', uselessLevel: 4, builtin: null },
    { id: 'hyperai', name: 'HyperAI 超神经', url: 'https://hyper.ai/', category: 'ai', blurb: '中文 AI 资讯与教程站，顺手维护着一批公开数据集和跑分。', why: '在一片「重磅发布」里，还能找到认真讲清楚原理的长文。', uselessLevel: 3, builtin: null },
    { id: 'openi', name: 'OpenI 启智', url: 'https://openi.pcl.ac.cn/', category: 'ai', blurb: '国内实验室牵头的开源 AI 平台，模型和数据集多来自高校与研究项目。', why: '看看实验室里的人在做些什么，跟热搜上的 AI 完全不是一回事。', uselessLevel: 4, builtin: null },
    { id: 'heywhale', name: '和鲸社区', url: 'https://www.heywhale.com/', category: 'ai', blurb: '中文数据科学社区，别人把一次分析连代码带结论完整贴出来。', why: '原来「数据好玩」这件事，有一群人已经默默玩了很多年。', uselessLevel: 4, builtin: null },
    { id: 'aibot', name: 'AI 工具集', url: 'https://ai-bot.cn/', category: 'ai', blurb: '手工维护的中文 AI 工具目录，专收那些没什么名气但真能用的小东西。', why: '翻两页总能撞见一个「居然还有人做这个」的小工具。', uselessLevel: 3, builtin: null },

    /* ---------- 21 安全极客（国内，仅作知识与技术交流） ---------- */
    { id: 'kanxue', name: '看雪安全社区', url: 'https://bbs.kanxue.com/', category: 'hack', blurb: '二十多年的中文安全技术论坛，逆向、二进制、原理分析的老帖堆成了山。', why: '随便翻一篇十年前的拆解长文，比很多教程讲得都细。', uselessLevel: 4, builtin: null },
    { id: '52pojie', name: '吾爱破解', url: 'https://www.52pojie.cn/', category: 'hack', blurb: '老牌中文软件技术与工具交流社区，注册还要挑日子开放。', why: '一群人把「这东西到底怎么运作」当成了终身爱好。', uselessLevel: 4, builtin: null },
    { id: 'freebuf', name: 'FreeBuf', url: 'https://www.freebuf.com/', category: 'hack', blurb: '中文网络安全资讯与知识库，把枯燥的公告写成能读完的文章。', why: '看完才知道，平时那个「更新一下」背后发生过什么。', uselessLevel: 3, builtin: null },
    { id: 'anquanke', name: '安全客', url: 'https://www.anquanke.com/', category: 'hack', blurb: '另一群人维护的中文安全知识站，安静地发着一篇篇技术长文。', why: '同一个技术细节，这里会从头讲清楚它是怎么被发现的。', uselessLevel: 4, builtin: null },
    { id: 'ctfwiki', name: 'CTF Wiki', url: 'https://ctf-wiki.org/', category: 'hack', blurb: '中文共建的解谜竞赛知识库，把密码学、隐写、二进制这些题目拆成词条。', why: '像一本写给解谜爱好者的百科，看不懂也忍不住往下翻。', uselessLevel: 4, builtin: null },
    { id: 'xz-aliyun', name: '先知社区', url: 'https://xz.aliyun.com/', category: 'hack', blurb: '安全研究者投稿的技术社区，多是一手的分析与复现记录。', why: '每一次「原来是这样」，背后都有人写了几千字。', uselessLevel: 4, builtin: null },
    { id: 'bugku', name: 'Bugku CTF', url: 'https://ctf.bugku.com/', category: 'hack', blurb: '中文解谜题库，一道题就是一间密室，解开才给下一道。', why: '不用会写代码，也能被第一题拦住半小时。', uselessLevel: 4, builtin: null },

    /* ---------- 22 故事叙事（国内） ---------- */
    { id: 'storyfm', name: '故事FM', url: 'https://storyfm.cn/', category: 'story', blurb: '用当事人自己的声音讲真实故事，没有主持人替你总结中心思想。', why: '戴耳机听一个陌生人的十几分钟，比刷十条短视频更难忘。', uselessLevel: 3, builtin: null },
    { id: 'wufazhuce', name: 'ONE·一个', url: 'https://wufazhuce.com/', category: 'story', blurb: '每天只放一张图、一句话、一篇文章，一直克制地做同一件小事。', why: '在一个什么都想多给你点的互联网里，它坚持一天只给一份。', uselessLevel: 3, builtin: null },
    { id: 'renjian', name: '网易人间', url: 'https://renjian.163.com/', category: 'story', blurb: '专发非虚构故事的中文栏目，写的多是没上过新闻的普通人。', why: '看完会想起，自己身边其实也藏着这样的故事。', uselessLevel: 3, builtin: null },
    { id: 'doubanread', name: '豆瓣阅读', url: 'https://read.douban.com/', category: 'story', blurb: '中文原创中短篇的安静角落，很多作者在这里写第一本书。', why: '没有榜单催更，翻到哪篇算哪篇。', uselessLevel: 3, builtin: null },
    { id: 'storychina', name: '故事会', url: 'https://www.storychina.cn/', category: 'story', blurb: '一本老牌通俗杂志的官网，把几十年的市井故事搬到了网上。', why: '爸妈那代人追的连载，现在点开还是那股味儿。', uselessLevel: 4, builtin: null },
    { id: 'chinawriter', name: '中国作家网', url: 'https://www.chinawriter.com.cn/', category: 'story', blurb: '界面朴素得意外，大量文学期刊目录、作品节选和访谈堆在里头。', why: '顺着一期老期刊的目录，能掉进一整个陌生的文学年份。', uselessLevel: 4, builtin: null },

    /* ---------- 23 国内小众补充（归入既有分类） ---------- */
    { id: 'allhistory', name: '全历史', url: 'https://www.allhistory.com/', category: 'history', blurb: '把历史人物、事件、著作连成一张关系图的中文网站，点谁都能再点出一片。', why: '本来只想查一个年份，半小时后还在顺着线往下走。', uselessLevel: 3, builtin: null },
    { id: 'ageeye', name: '观沧海', url: 'https://www.ageeye.cn/', category: 'history', blurb: '用地图讲中文历史的地方，古地名、疆界、行军路线都叠在底图上。', why: '同一场仗换到地图上看，突然就懂了课本那句话。', uselessLevel: 4, builtin: null },
    { id: 'zgbk', name: '中国大百科全书网络版', url: 'https://www.zgbk.com/', category: 'trivia', blurb: '把整套大百科搬成可检索的网页，条目短、准、不带情绪。', why: '随便搜一个日常词，会发现它的来历比想象中长。', uselessLevel: 3, builtin: null },
    { id: 'typhoon', name: '中央气象台台风网', url: 'https://typhoon.nmc.cn/', category: 'weather', blurb: '实时台风路径图，能看到每一场风从哪来、往哪去、拐过几次弯。', why: '把「明天有风」变成一条正在海面上走的线。', uselessLevel: 3, builtin: null },
    { id: 'tianditu', name: '天地图', url: 'https://www.tianditu.gov.cn/', category: 'weather', blurb: '官方的中文地图服务，影像、地形、地名一层层叠着看。', why: '不用登录、没有推荐，就是一张能一直放大下去的地图。', uselessLevel: 3, builtin: null },
    { id: 'sp2000', name: '物种2000中国节点', url: 'http://www.sp2000.org.cn/', category: 'animal', blurb: '中国生物物种名录，把境内已知物种一条条列成可查的目录。', why: '搜一个常见名字，发现它底下还分着几十个从没听过的种。', uselessLevel: 4, builtin: null },
    { id: 'earthquake', name: '国家地震科学数据中心', url: 'https://data.earthquake.cn/', category: 'weather', blurb: '国内地震观测数据的公开入口，台站、目录、波形图都摆出来。', why: '原来「地动了一下」，是可以被几万台仪器认真记下来的。', uselessLevel: 4, builtin: null },
    { id: 'paper-edu', name: '中国科技论文在线', url: 'https://www.paper.edu.cn/', category: 'paper', blurb: '国内学者先发为快的论文平台，很多稿件没走传统期刊就直接上线。', why: '在正式发表之前，就能看到研究最原本的样子。', uselessLevel: 4, builtin: null },

    /* ---------- 24 中文学习与教程 ---------- */
    { id: '51zxw', name: '我要自学网', url: 'https://www.51zxw.net/', category: 'learn', blurb: '从办公软件到室内设计的中文视频教程站，界面还停在上一个十年。', why: '一个丑得坦荡的网站，装下了几百门能从头学完的课。', uselessLevel: 4, builtin: null },
    { id: 'open163', name: '网易公开课', url: 'https://open.163.com/', category: 'learn', blurb: '把国内外公开课配上中文字幕摊开，最早让很多人第一次旁听名校课。', why: '不用考进去，也能听完一门跟自己专业无关的课。', uselessLevel: 3, builtin: null },
    { id: 'runoob', name: '菜鸟教程', url: 'https://www.runoob.com/', category: 'learn', blurb: '中文编程入门文档，每个知识点都能在线改一行就跑。', why: '查一个语法点，顺手把旁边那一整页也学会了。', uselessLevel: 2, builtin: null },
    { id: 'w3school', name: 'W3School 中文版', url: 'https://www.w3school.com.cn/', category: 'learn', blurb: '更老一代的中文网页教程，多少人的第一行 HTML 是在这儿敲的。', why: '互联网的地基，有一半人是靠这个页面认识的。', uselessLevel: 3, builtin: null },
    { id: 'liaoxuefeng', name: '廖雪峰的官方网站', url: 'https://www.liaoxuefeng.com/', category: 'learn', blurb: '中文写的编程教程合集，从 Python 到 Git，讲得直白不留情面。', why: '被一句「自己查」怼过的人，反而记得最牢。', uselessLevel: 3, builtin: null },
    { id: 'linuxprobe', name: 'Linux就该这么学', url: 'https://www.linuxprobe.com/', category: 'learn', blurb: '把一整本 Linux 教材免费放在网上，还配了配套实验说明。', why: '一本教材敢整本免费，靠的是把话讲明白。', uselessLevel: 4, builtin: null },
    { id: '5000yan', name: '五千言', url: 'https://www.5000yan.com/', category: 'learn', blurb: '中文国学典籍的逐句注解站，古文、译文、读音排在一起。', why: '一句读了几十年的话，点开才发现断句一直读错了。', uselessLevel: 4, builtin: null },
    { id: 'cdstm', name: '中国数字科技馆', url: 'https://www.cdstm.cn/', category: 'learn', blurb: '把科学展品、实验和互动课件搬到网上的中文科普馆。', why: '不用出门，也能把一座科技馆的角落点开看看。', uselessLevel: 3, builtin: null },
    { id: 'woshipm', name: '人人都是产品经理', url: 'https://www.woshipm.com/', category: 'blog', blurb: '中文产品与运营的投稿社区，正文常是一整段踩坑复盘。', why: '别人把一次失败的改版写成几千字，读着比教程有用。', uselessLevel: 3, builtin: null },
    { id: 'infoq', name: 'InfoQ 中文站', url: 'https://www.infoq.cn/', category: 'blog', blurb: '中文技术媒体与会议纪要，专讲架构、团队和工程实践。', why: '那些开会时说不清的词，这里有人写成了一整篇。', uselessLevel: 3, builtin: null },
    { id: 'oschina', name: '开源中国', url: 'https://www.oschina.net/', category: 'blog', blurb: '中文开源社区老站，国产项目的第一版公告常常发在这儿。', why: '很多天天在用的工具，最早只是这里的一条快讯。', uselessLevel: 3, builtin: null },
    { id: 'cnblogs', name: '博客园', url: 'https://www.cnblogs.com/', category: 'blog', blurb: '中文技术博客的老仓库，界面多年不变，文章却还在更新。', why: '搜一个报错，最后救你的往往是十年前的一篇随笔。', uselessLevel: 3, builtin: null },
    { id: 'segmentfault', name: 'SegmentFault 思否', url: 'https://segmentfault.com/', category: 'blog', blurb: '中文技术问答社区，一个问题底下常挂着好几年的后续补充。', why: '看别人追问的过程，比直接看答案有意思。', uselessLevel: 3, builtin: null },
    { id: 'gitee', name: 'Gitee', url: 'https://gitee.com/', category: 'software', blurb: '国内的代码托管平台，逛「发现」页能撞见一堆没上过新闻的小项目。', why: '有人认真做了个只解决一件小事的工具，还把源码全摊开。', uselessLevel: 3, builtin: null },
    { id: 'chinaz', name: '站长之家', url: 'https://www.chinaz.com/', category: 'blog', blurb: '中文互联网的老站长站，工具、备案、域名查询挤在一页里。', why: '像走进一间 2008 年的机房，什么旧家伙都还在。', uselessLevel: 4, builtin: null },
    { id: 'admin5', name: 'A5创业网', url: 'https://www.admin5.com/', category: 'blog', blurb: '老牌中文站长与网赚资讯站，标题一股早年论坛味。', why: '互联网还有过这样一段野生的年代，翻两页就明白了。', uselessLevel: 4, builtin: null },

    /* ---------- 25 中文图片与设计 ---------- */
    { id: 'duitang', name: '堆糖', url: 'https://www.duitang.com/', category: 'image', blurb: '中文图片收藏社区，靠一张张图堆出别人审美里的房间。', why: '顺着一个人的收藏往下翻，比推荐流更像在逛别人脑子。', uselessLevel: 3, builtin: null },
    { id: '699pic', name: '摄图网', url: 'https://699pic.com/', category: 'image', blurb: '中文图片素材库，分类细到「二十四节气」这种程度。', why: '光看目录就会撞见一堆从没想到要找的图。', uselessLevel: 3, builtin: null },
    { id: 'nipic', name: '昵图网', url: 'https://www.nipic.com/', category: 'image', blurb: '老牌中文设计素材共享站，网友互传的作品堆了十几年。', why: '像翻一间没整理过的抽屉，什么年代的风格都有。', uselessLevel: 4, builtin: null },
    { id: 'gaoding', name: '稿定设计', url: 'https://www.gaoding.com/', category: 'image', blurb: '在线做图的中文工具站，模板按「摆摊」「班会」这类真实场景分。', why: '模板分类本身就是一份当代生活清单。', uselessLevel: 3, builtin: null },
    { id: 'chuangkit', name: '创客贴', url: 'https://www.chuangkit.com/', category: 'image', blurb: '中文在线设计工具，不会排版也能拖出一张像样的图。', why: '把「不会设计」这件事，用一个网页解决了。', uselessLevel: 3, builtin: null },
    { id: 'uisdc', name: '优设网', url: 'https://www.uisdc.com/', category: 'art', blurb: '中文设计教程与灵感站，标题常在认真讲一个按钮该怎么放。', why: '一个像素的较真，能被写成三千字。', uselessLevel: 3, builtin: null },
    { id: 'processon', name: 'ProcessOn', url: 'https://www.processon.com/', category: 'image', blurb: '在浏览器里画流程图的中文工具，还能逛别人公开的模板图。', why: '看别人画的流程图，像偷看一次别人的思路。', uselessLevel: 3, builtin: null },
    { id: 'ihchina', name: '中国非物质文化遗产网', url: 'https://www.ihchina.cn/', category: 'culture', blurb: '把全国非遗项目、传承人和影像一条条收成可查的目录。', why: '搜自己老家那个县，会冒出几项从没听过的手艺。', uselessLevel: 4, builtin: null },
    { id: 'chinaculture', name: '中国文化网', url: 'https://www.chinaculture.org/', category: 'culture', blurb: '把民俗、节令、戏曲这些事摊开成一篇篇中文短文。', why: '天天过的节，背后那套讲究比想象中长。', uselessLevel: 3, builtin: null },

    /* ---------- 26 中文 AI 与开源 ---------- */
    { id: 'paddlepaddle', name: '飞桨 PaddlePaddle', url: 'https://www.paddlepaddle.org.cn/', category: 'ai', blurb: '国产深度学习框架的官网，中文文档和产业案例摆在一起。', why: '看一圈案例，才知道 AI 早就在干些很不「酷」但很实在的活。', uselessLevel: 3, builtin: null },
    { id: 'mindspore', name: '昇思 MindSpore', url: 'https://www.mindspore.cn/', category: 'ai', blurb: '另一套国产 AI 框架，教程、模型库全用中文写。', why: '同一个概念换一套中文讲法，忽然就听懂了。', uselessLevel: 4, builtin: null },
    { id: 'chatglm', name: '智谱清言', url: 'https://chatglm.cn/', category: 'ai', blurb: '中文对话助手，点开就能聊，不用先看说明书。', why: '试试让它解释一句方言，比问正经问题更有意思。', uselessLevel: 2, builtin: null },
    { id: 'kimi', name: 'Kimi', url: 'https://www.kimi.com/', category: 'ai', blurb: '主打长文本阅读的中文助手，丢一整份资料进去让它拆。', why: '终于有个地方，可以把那篇一直没读的长文扔进去。', uselessLevel: 2, builtin: null },
    { id: 'doubao', name: '豆包', url: 'https://www.doubao.com/', category: 'ai', blurb: '打开即用的中文 AI 助手，界面干净得像个聊天框。', why: '什么都没准备就能开始，这本身就是种设计。', uselessLevel: 2, builtin: null },
    { id: 'moonshot', name: '月之暗面', url: 'https://www.moonshot.cn/', category: 'ai', blurb: 'Kimi 背后团队的官网，只有几页，把想做的事讲得很短。', why: '一家公司的官网可以短到这种程度，反而想多看两眼。', uselessLevel: 4, builtin: null },
    { id: 'minimaxi', name: 'MiniMax', url: 'https://www.minimaxi.com/', category: 'ai', blurb: '国内模型公司的中文官网，产品名一个比一个不像 AI 公司起的。', why: '看看这群人怎么给自己的东西命名，比看参数有意思。', uselessLevel: 4, builtin: null },
    { id: 'aibase', name: 'AIbase 中文站', url: 'https://www.aibase.com/zh', category: 'ai', blurb: '中文 AI 资讯与工具目录，每天更新一批没听过的小产品。', why: '每天刷两眼，看看这周又冒出了什么没听过的新东西。', uselessLevel: 3, builtin: null },
    { id: 'jiqizhixin', name: '机器之心', url: 'https://www.jiqizhixin.com/', category: 'ai', blurb: '中文 AI 技术媒体，论文解读写得比标题克制得多。', why: '在一片「颠覆」里，还能找到认真讲清楚方法的人。', uselessLevel: 3, builtin: null },
    { id: 'qbitai', name: '量子位', url: 'https://www.qbitai.com/', category: 'ai', blurb: '中文 AI 资讯站，常把一篇论文讲成一个能读完的故事。', why: '本来只想看个热闹，结果记住了一个模型名字。', uselessLevel: 3, builtin: null },
    { id: '4hou', name: '嘶吼', url: 'https://www.4hou.com/', category: 'hack', blurb: '中文安全技术媒体，把枯燥的公告写成能读完的长文。', why: '一个细节从被发现到被讲清楚，中间隔着多少人的深夜。', uselessLevel: 3, builtin: null },

    /* ---------- 27 中文极客工具箱 ---------- */
    { id: 'hetianlab', name: '舶文网安实验室', url: 'https://www.hetianlab.com/', category: 'hack', blurb: '中文在线安全实验环境（原合天网安实验室），一道题就是一间可动手的密室。', why: '不用自己搭环境，也能把「到底怎么运作」亲手试一遍。', uselessLevel: 4, builtin: null },
    { id: 'tool-lu', name: 'tool.lu 在线工具', url: 'https://www.tool.lu/', category: 'hack', blurb: '一个页面塞满几十个中文小工具：编码、正则、时间戳、颜色换算。', why: '本来只查一个时间戳，半小时后还在挨个点。', uselessLevel: 3, builtin: null },
    { id: 'chinaz-tools', name: '站长工具', url: 'https://tool.chinaz.com/', category: 'hack', blurb: '查域名、查备案、查 IP 的老牌中文工具集合。', why: '一个网站的身世，在这页上能翻出半部互联网史。', uselessLevel: 4, builtin: null },
    { id: 'bejson', name: 'BEJSON', url: 'https://www.bejson.com/', category: 'hack', blurb: '中文 JSON 校验与格式化，顺带挂了一堆转换小工具。', why: '本来只想要个格式化，结果把旁边十几个小工具挨个点了一遍。', uselessLevel: 3, builtin: null },
    { id: 'json-cn', name: 'JSON 在线', url: 'https://www.json.cn/', category: 'hack', blurb: '打开就是一块空白，粘进去一堆乱码，立刻排得整整齐齐。', why: '把混乱变整齐这件事，本身就让人上瘾。', uselessLevel: 3, builtin: null },
    { id: 'runoob-tool', name: '菜鸟工具', url: 'https://c.runoob.com/', category: 'hack', blurb: '中文在线编译与转换工具合集，点开即用不注册。', why: '想试一行代码，不用先装任何东西。', uselessLevel: 3, builtin: null },
    { id: 'matools', name: '码工具', url: 'https://www.matools.com/', category: 'hack', blurb: '中文开发者工具箱，几百个小功能挤在一个目录里。', why: '光翻目录就会撞见几个「原来这也能在线做」。', uselessLevel: 4, builtin: null },
    { id: 'lddgo', name: 'LDDGO', url: 'https://www.lddgo.net/', category: 'hack', blurb: '中文在线工具站，从哈希到单位换算，安静地列着一堆小格子。', why: '没有教程、没有弹窗，只有工具本身。', uselessLevel: 4, builtin: null },
    { id: 'sojson', name: 'SOJSON', url: 'https://www.sojson.com/', category: 'hack', blurb: '老牌中文在线工具站，加密、解密、格式化排得密密麻麻。', why: '界面像十年前，功能却比很多新站都全。', uselessLevel: 4, builtin: null },

    /* ---------- 28 中文故事与声音 ---------- */
    { id: 'jianshu', name: '简书', url: 'https://www.jianshu.com/', category: 'story', blurb: '中文写作社区，长文、随笔、连载挤在一起，没人催你更新。', why: '翻到一篇没几个赞的旧文，反而读完了。', uselessLevel: 3, builtin: null },
    { id: 'jjwxc', name: '晋江文学城', url: 'https://www.jjwxc.net/', category: 'story', blurb: '中文原创小说老站，界面几乎没变过，榜单之外全是长篇。', why: '一个二十多年不改版式的网站，装着一整代人的睡前时间。', uselessLevel: 3, builtin: null },
    { id: 'ximalaya', name: '喜马拉雅', url: 'https://www.ximalaya.com/', category: 'sound', blurb: '中文音频平台，从评书到白噪音，什么都有人录。', why: '搜一个冷门声音，会发现真有人认真录了几十期。', uselessLevel: 2, builtin: null },
    { id: 'qingtingfm', name: '蜻蜓FM', url: 'https://www.qingting.fm/', category: 'sound', blurb: '中文广播与播客聚合，能听见各地电台此刻在放什么。', why: '随便切到一个外地频率，像短暂去了另一个城市。', uselessLevel: 3, builtin: null },
    { id: 'midifan', name: 'midifan', url: 'https://www.midifan.com/', category: 'sound', blurb: '中文音频与音乐制作老站，讲合成器、声卡和录音的脾气。', why: '做音乐的人关心的事，跟听歌的人完全不是一回事。', uselessLevel: 4, builtin: null },
    { id: 'acfun', name: 'AcFun', url: 'https://www.acfun.cn/', category: 'play', blurb: '中文弹幕视频老站，早年鬼畜和冷门番剧还留着。', why: '弹幕比视频吵，也比视频好看。', uselessLevel: 2, builtin: null },

    /* ---------- 29 中文地理、自然与馆藏 ---------- */
    { id: 'cma', name: '中国气象局', url: 'https://www.cma.gov.cn/', category: 'weather', blurb: '中文气象资料与科普入口，节气、气候公报、观测史都在。', why: '原来「常年同期」这四个字背后有一整套数据。', uselessLevel: 3, builtin: null },
    { id: 'cea', name: '中国地震局', url: 'https://www.cea.gov.cn/', category: 'weather', blurb: '中文地震信息与科普站，台网、目录、知识页都公开摆着。', why: '把「地动了一下」讲成一件可以认真测量的事。', uselessLevel: 3, builtin: null },
    { id: 'geodata', name: '国家地球系统科学数据中心', url: 'https://www.geodata.cn/', category: 'weather', blurb: '中文地球科学数据目录，从土壤到遥感，一层层列着。', why: '看看研究地球的人平时在翻些什么数据。', uselessLevel: 4, builtin: null },
    { id: 'resdc', name: '资源环境科学与数据中心', url: 'https://www.resdc.cn/', category: 'weather', blurb: '中文地理与资源数据站，人口、土地利用、气候插值都能查到。', why: '一张中文地图背后，原来叠着这么多年的记录。', uselessLevel: 4, builtin: null },
    { id: 'gscloud', name: '地理空间数据云', url: 'https://www.gscloud.cn/', category: 'weather', blurb: '中文遥感数据下载入口，卫星影像按日期一格格排着。', why: '同一片地方隔十年拍一次，变化比任何文字都直白。', uselessLevel: 4, builtin: null },
    { id: 'cfh', name: '中国自然标本馆', url: 'https://www.cfh.ac.cn/', category: 'animal', blurb: '中文物种与标本图库，网友拍的野外照片一张张挂着。', why: '搜一种路边常见的草，会翻出几十张别人蹲着拍的照。', uselessLevel: 4, builtin: null },
    { id: 'wwfchina', name: 'WWF 中国', url: 'https://www.wwfchina.org/', category: 'animal', blurb: '中文自然保护站点，把物种、栖息地和项目讲成能读完的故事。', why: '原来保护一件事，要先从认得出它开始。', uselessLevel: 3, builtin: null },
    { id: 'hnmuseum', name: '湖南博物院', url: 'https://www.hnmuseum.com/', category: 'museum', blurb: '把马王堆那批东西做成可看的中文数字展，一件件点开都有来处。', why: '两千年前的一只漆器，比很多新展更会讲故事。', uselessLevel: 3, builtin: null },
    { id: 'njmuseum', name: '南京博物院', url: 'https://www.njmuseum.com/', category: 'museum', blurb: '中文数字馆藏与展览页，民国馆那一整条街被搬进了网页。', why: '不用出门，也能在一条老街上逛完一个下午。', uselessLevel: 3, builtin: null },

    /* ---------- FreeNav 双收录（2027-01-01 起，收回来的新收录同步进兔洞） ---------- */
    { id: 'imgai', name: 'ImgAI', url: 'https://imgai.ai/', category: 'ai', blurb: '网页端的 AI 图像与视频创作工具：文生图、图片编辑、视频生成，还有免费的 Video to GIF 等小工具。', why: '把一段视频拖进去就能转成 GIF 的免费小工具，打开就能用。', uselessLevel: 3, builtin: null },
    { id: 'nolatranslator', name: 'Nola Translator', url: 'https://www.nolax.org/', category: 'ai', blurb: '开源的实时翻译桌面应用 + 浏览器扩展：视频双语字幕、会议口译、屏幕与漫画翻译，可用本地模型或自己的 API。', why: '开着字幕就能把一场外语视频看下来，还能自己换本地模型。', uselessLevel: 3, builtin: null },
    { id: 'justseconds', name: 'JustSeconds', url: 'https://justseconds.app/zh-cn', category: 'software', blurb: '浏览器里传大文件：传上去拿到一个链接，对方七天内点开就能下，不用同时在线、不用注册。', why: '当网盘嫌麻烦、又不想装软件时，把链接丢给对面就行了。', uselessLevel: 3, builtin: null },

    /* ---------- FreeNav 双收录：最新收录 28 款（2027-01-01 补全） ---------- */
    { id: 'tsfanyi', name: '天使翻译在线估价', url: 'https://www.tsfanyi.com/quote/', category: 'software', blurb: '输入字数就能估算翻译预算与工期；文件字数在浏览器本地统计，不用上传。', why: '报价之前先算一算，心里有底再发文件。', uselessLevel: 3, builtin: null },
    { id: 'olenri', name: 'OLENRI', url: 'https://olenri.com/zh/', category: 'software', blurb: '帮你梳理思路、比较选择的决策效率应用：一份清晰报告 + 下一步行动。', why: '脑子乱的时候，有人替你把选项摆成一排。', uselessLevel: 3, builtin: null },
    { id: 'textremover', name: 'TextRemover.video', url: 'https://textremover.video/', category: 'ai', blurb: '浏览器里的 AI 视频去文字工具：背景重建去掉硬字幕，保留原分辨率。', why: '字幕拿不掉？让它把字后面的画面重新画一遍。', uselessLevel: 3, builtin: null },
    { id: 'winharbor', name: 'WinHarbor', url: 'https://winharbor.hikariserver.com/', category: 'software', blurb: '在 Linux 桌面上用 Wine 跑 Windows 应用编辑本地文件，还能把文件和打开方式存成一组快捷方式。', why: 'Linux 桌面也能用 Windows 的那个软件，文件还在原来地方。', uselessLevel: 3, builtin: null },
    { id: 'openvfx', name: 'OpenVFX', url: 'https://openvfx.ai/', category: 'software', blurb: '开源游戏视觉特效库：数千款特效可在线预览，并生成可用的 JS / TS 代码。', why: '点开就是满屏光效，还能一键拷走代码。', uselessLevel: 3, builtin: null },
    { id: 'proxyworkbench', name: 'Proxy Workbench', url: 'https://proxyworkbench.com/', category: 'software', blurb: '开源的免费代理与 VPN 候选检查工具：在设备上测试公开连接，按国家筛选可用候选。', why: '能不能连得上，先测一遍再说什么。', uselessLevel: 3, builtin: null },
    { id: 'novip', name: 'NOVIP 大学生免费工具箱', url: 'https://novip.site/', category: 'software', blurb: '约 100 个大学生免费工具：证件照控 KB、PDF 合并、成绩反推、报名材料打包。', why: '报名季的证件照要压到 100KB？这里能弄。', uselessLevel: 3, builtin: null },
    { id: 'bingocardcraft', name: 'BingoCardCraft', url: 'https://bingocardcraft.com/', category: 'software', blurb: '免费免注册的在线宾果卡生成器，可导出 Story 图、手机壁纸与可打印 PDF。', why: '做一张 2027 目标宾果，看看能不能划掉一格。', uselessLevel: 3, builtin: null },
    { id: 'pixzoo', name: 'PixZoo', url: 'https://pixzoo.ai/', category: 'ai', blurb: 'AI 图像与视频创作工作台：多模型生图、图片编辑、视频生成，还有创意画布。', why: '把想得到的东西丢进去，过一会儿出来一张图。', uselessLevel: 3, builtin: null },
    { id: 'batteryhub', name: 'BatteryHub', url: 'https://bigtiger12688.github.io/BatteryHub/zh/', category: 'software', blurb: 'Windows 托盘看蓝牙与 2.4GHz 无线外设电量的小工具，支持分设备提醒。', why: '鼠标键盘耳机谁没电了，一瞥就知道。', uselessLevel: 3, builtin: null },
    { id: 'agentskills', name: 'Agent Skills', url: 'https://agent-skills.cc/', category: 'ai', blurb: 'AI Agent 技能精选市场：从 63,000+ GitHub 技能筛出约 1,000 条，另有 155 个 MCP Server。', why: '给 AI 装技能的集市，逛一圈会发现它还能干这个。', uselessLevel: 3, builtin: null },
    { id: 'solobox', name: 'SoloBox', url: 'https://www.soloboxapp.com/', category: 'software', blurb: '端侧加密的个人数字保险箱：重要文件、账号信息加密存储，可设失联交付与定时交付。', why: '有些话，等我不在的时候再让他收到。', uselessLevel: 3, builtin: null },
    { id: 'doview', name: 'DoView', url: 'https://github.com/DoView1/DoView-release/releases', category: 'software', blurb: '本地漫画与图片阅读器：直接打开 ZIP/CBZ/RAR/7z，条漫竖滚、日漫双页。', why: '漫画压缩包拖进去就能看，不用先解压。', uselessLevel: 3, builtin: null },
    { id: 'goldvmmanager', name: 'Gold VM Manager', url: 'https://goldvmmanager.com/', category: 'ai', blurb: '把 Claude Code、Codex 等 AI 编码 agent 放进隔离虚拟机里跑的管理器，可多开与代理出口隔离。', why: '让 AI 在沙盒里敲代码，主机不用跟着提心吊胆。', uselessLevel: 3, builtin: null },
    { id: 'localconvert', name: 'LocalConvert 批发报价工具', url: 'https://localconvert.wantnote.com/quote', category: 'software', blurb: '浏览器里的批发作价工具：按数量算起订量、运费、订金与尾款，可导出客户报价 PDF。', why: '小生意的报价单，不用在 Excel 里绕来绕去。', uselessLevel: 3, builtin: null },
    { id: 'tweakydriver', name: 'Tweaky Driver', url: 'https://pctweaker.app/tweaky-driver/', category: 'software', blurb: 'Windows 驱动检查工具：先看设备与已装版本，再核对候选驱动的来源后下载。', why: '换驱动之前先认一认，别点到奇怪的地方去。', uselessLevel: 3, builtin: null },
    { id: 'pctweaker', name: 'PC Tweaker', url: 'https://pctweaker.app/', category: 'software', blurb: 'Windows 调优工具：逐项查看启动项与电源设置的作用，改动可撤销。', why: '想让电脑轻一点，又怕一顿乱改开不了机。', uselessLevel: 3, builtin: null },
    { id: 'anymodelbot', name: 'AnyModelBot', url: 'https://anymodel.bot/', category: 'ai', blurb: '开源桌面 AI 智能体：每个机器人有自己的模型、人设与记忆，可接入微信、飞书。', why: '给每个机器人换一套脑子，再让它们各聊各的。', uselessLevel: 3, builtin: null },
    { id: 'baifenjiakao', name: '百分驾考 PC版', url: 'https://www.1jiakao.cn/pc/', category: 'software', blurb: 'Windows 桌面驾考题库：科目一、科目四专项练习与 100 题模拟考试。', why: '科一科四之前，先把题刷到条件反射。', uselessLevel: 3, builtin: null },
    { id: 'sidehustlecheck', name: '精选副业', url: 'https://jingxuan-fuye.pages.dev/tools/sidehustle-check/', category: 'software', blurb: '五道题的副业方向测评：按时间、预算与能力给出三个可验证方向。', why: '想搞副业又怕被割，先拿五道题把自己筛一遍。', uselessLevel: 3, builtin: null },
    { id: 'ipcomcc', name: 'IPCOM.CC', url: 'https://ipcom.cc/', category: 'software', blurb: 'IP 查询与检测工具：识别 VPN、代理、Tor 与机房 IP，附纯净度参考。', why: '这个 IP 到底是原生还是机房，查一下就知道了。', uselessLevel: 3, builtin: null },
    { id: 'orkas', name: 'Orkas', url: 'https://orkas.ai/', category: 'ai', blurb: '开源（MIT）本地优先的桌面 AI 智能体团队：Commander 协调 16 个专精 Agent。', why: '一句话派下去，它认得自己该找哪个下属。', uselessLevel: 3, builtin: null },
    { id: 'jpegtopdf', name: 'JPEG to PDF', url: 'https://jpegtopdf.org/', category: 'software', blurb: '浏览器本地 JPEG→PDF 转换：免注册、不上传，可多图合一，还能压缩 / 水印 / 加密。', why: '把照片拼成一个 PDF，不用装任何东西。', uselessLevel: 3, builtin: null },
    { id: 'huiying', name: '绘影 HuiYing', url: 'https://screen-annotato.sooolink.cn/', category: 'software', blurb: 'Windows / macOS 的录屏、截图与实时标注工具：边录边标、滚动长截图、本地 OCR。', why: '录屏时直接圈重点，比事后剪半天省事。', uselessLevel: 3, builtin: null },
    { id: 'akii', name: 'Akii', url: 'https://github.com/akii-technologies-ltd/akii-seo-ai-search-optimizer', category: 'software', blurb: '开源的 Claude Code 插件：12 skills / 5 agents / 3 commands，做网站 SEO 审计、内容规划与链接检查。', why: '把 SEO 的活交给一个 Claude Code 插件试试。', uselessLevel: 3, builtin: null },

    /* ---------- FreeNav 双收录：OmniGet ---------- */
    { id: 'omniget', name: 'OmniGet', url: 'https://getomniget.com/zh', category: 'software', blurb: '免费开源的桌面下载器：视频、音频、图片、种子与直链文件放在同一个界面里管理，支持 yt-dlp，还带本地 MCP 服务器。', why: '把想存的东西都丢给它——视频、种子、直链，一个窗口慢慢下。', uselessLevel: 3, builtin: null },

    /* ---------- FreeNav 双收录：回款逾期速查器 ---------- */
    { id: 'huikuan', name: '回款逾期速查器', url: 'https://yanhaoliu.pocketsflow.com/6b35af5e0cf00ed072a600e0', category: 'software', blurb: '小微经营者的离线小工具：录入最多 10 笔订单的应收、已收和到期日，算出未收、逾期金额、逾期天数与账龄。', why: '不用装软件、不用上传账单，解压一个网页就把账对上。', uselessLevel: 3, builtin: null }

  ]
};
