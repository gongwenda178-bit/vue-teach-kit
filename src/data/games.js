/* ===========================================================
   作品数据
   -----------------------------------------------------------
   ★ 想加游戏：往下面数组里 push 一个同样结构的对象即可，页面会自动更新。
   ★ 想换图片：把图片丢进  public/images/<id>/  文件夹，
     文件名和这里的 cover / gallery 路径对上，就自动替换掉占位图了。
     例：CLANNAD 的封面放到  public/images/clannad/cover.jpg
   ★ 图片路径以 / 开头，代表 public 目录（Vite 的约定）。
   =========================================================== */

export const games = [
  {
    id: 'clannad',
    title: 'CLANNAD',
    titleJp: 'クラナド',
    company: 'Key',
    year: '2004',
    platform: 'PC (Windows)',
    tags: ['泣系', '日常', '学园', '恋爱'],
    oneLine: '在樱花坡道下相遇，然后一起走向"家人"的故事。',
    description:
      'Key 社"泣系"代表作之一。主人公冈崎朋也在通往学校的樱花坡道下遇见了独自站着的古河渚，' +
      '这段相遇让原本对生活提不起劲的他重新走进校园与人群。故事从学园的日常开始，' +
      '随着路线推进逐渐延伸到家庭、工作与成长，围绕"家人"这一主题展开。' +
      '本作后被改编为 TV 动画，也推出了续作《CLANNAD ～After Story～》。',
    cover: '/images/clannad/cover.jpg',
    gallery: [
      { src: '/images/clannad/cg-01.jpg', caption: '樱花坡道' },
      { src: '/images/clannad/cg-02.jpg', caption: '演剧部的午后' },
      { src: '/images/clannad/cg-03.jpg', caption: '团子大家族' },
    ],
  },

  {
    id: 'steins-gate',
    title: 'Steins;Gate',
    titleJp: 'シュタインズ・ゲート',
    company: '5pb. / Nitroplus',
    year: '2009',
    platform: 'Xbox 360 / PC',
    tags: ['SF', '悬疑', '剧情向'],
    oneLine: '一条能发往过去的短信，把"疯狂科学家"卷进了时间线的漩涡。',
    description:
      '"科学 ADV"系列第二作。自称疯狂科学家"凤凰院凶真"的冈部伦太郎与伙伴们，' +
      '在秋叶原的简陋研究所里意外做出了能把短信发送到过去的装置。' +
      '随着实验的深入，他们逐渐发现自己触碰的是某个庞大组织的领域。' +
      '本作以时间线为核心进行结构设计，玩家的选择会直接改变世界线的走向。',
    cover: '/images/steins-gate/cover.jpg',
    gallery: [
      { src: '/images/steins-gate/cg-01.jpg', caption: '未来道具研究所' },
      { src: '/images/steins-gate/cg-02.jpg', caption: '世界线的分歧' },
      { src: '/images/steins-gate/cg-03.jpg', caption: '秋叶原的黄昏' },
    ],
  },

  {
    id: 'white-album-2',
    title: '白色相簿2',
    titleJp: 'WHITE ALBUM 2',
    company: 'Leaf (Aquaplus)',
    year: '2010–2011',
    platform: 'PC',
    tags: ['恋爱', '剧情向', '现实'],
    oneLine: '三个人，一段无法同时成立的青春。',
    description:
      'Leaf 社的恋爱冒险游戏，由 2010 年的《序章》与 2011 年的《终章》两部分构成。' +
      '故事围绕北原春希、小木曾雪菜与冬马和纱三人展开，从学园祭的舞台一直写到成年后的抉择。' +
      '本作以克制的文本与高度写实的心理描写著称，玩家在多个结局之间取舍。' +
      '因剧情沉重且余味绵长，在玩家群体中口碑极高。',
    cover: '/images/white-album-2/cover.jpg',
    gallery: [
      { src: '/images/white-album-2/cg-01.jpg', caption: '学园祭的舞台' },
      { src: '/images/white-album-2/cg-02.jpg', caption: '雪夜的路口' },
      { src: '/images/white-album-2/cg-03.jpg', caption: '钢琴与吉他' },
    ],
  },

  {
    id: 'fate-stay-night',
    title: 'Fate/stay night',
    titleJp: 'フェイト／ステイナイト',
    company: 'TYPE-MOON',
    year: '2004',
    platform: 'PC',
    tags: ['奇幻', '战斗', '剧情向'],
    oneLine: '七名御主、七骑从者，为了许愿的圣杯而战。',
    description:
      'TYPE-MOON 的成名作。主人公卫宫士郎在冬木市被卷入"圣杯战争"——' +
      '由七名魔术师（御主）各自召唤一名英灵（从者）互相争夺圣杯的仪式。' +
      '士郎与从者 Saber 结下契约后，逐步逼近这场战争的真相。' +
      '作品由 Fate、Unlimited Blade Works、Heaven\'s Feel 三条路线构成，' +
      '三条线共享同一开端，却指向完全不同的答案。',
    cover: '/images/fate-stay-night/cover.jpg',
    gallery: [
      { src: '/images/fate-stay-night/cg-01.jpg', caption: '召唤之夜' },
      { src: '/images/fate-stay-night/cg-02.jpg', caption: '遥远的理想乡' },
      { src: '/images/fate-stay-night/cg-03.jpg', caption: '冬木市的夜' },
    ],
  },

  {
    id: 'saya-no-uta',
    title: '沙耶之歌',
    titleJp: '沙耶の唄',
    company: 'Nitroplus',
    year: '2003',
    platform: 'PC',
    tags: ['猎奇', '恐怖', '恋爱'],
    oneLine: '当整个世界都变成腐肉，唯一正常的她还算正常吗？',
    description:
      '剧本家虚渊玄执笔的短篇视觉小说，全篇篇幅不长，仅有少数几个结局分支。' +
      '主人公匂坂郁纪因脑部手术导致五感错乱，眼中的世界变成了由腐肉与黏液构成的景象。' +
      '在这样的世界里，他遇见了唯一看起来正常的存在——少女沙耶。' +
      '作品以极端设定切入，讨论"何谓正常"以及认知与爱的关系。',
    cover: '/images/saya-no-uta/cover.jpg',
    gallery: [
      { src: '/images/saya-no-uta/cg-01.jpg', caption: '扭曲的病房' },
      { src: '/images/saya-no-uta/cg-02.jpg', caption: '唯一正常的她' },
      { src: '/images/saya-no-uta/cg-03.jpg', caption: '日常的裂缝' },
    ],
  },

  {
    id: 'atri',
    title: 'ATRI -My Dear Moments-',
    titleJp: 'アトリ -My Dear Moments-',
    company: 'Frontwing / ANIPLEX.EXE',
    year: '2020',
    platform: 'PC',
    tags: ['SF', '泣系', '恋爱'],
    oneLine: '海平面上升后的世界，和一个沉睡在海底的机器人少女。',
    description:
      'ANIPLEX.EXE 的首部作品。近未来，海平面上升吞没了大片陆地。' +
      '因事故失去一条腿的少年斑鸠草太，为了寻找祖母留下的遗产而潜入海中，' +
      '打捞出了一具被封印的机器人少女——亚托莉。' +
      '两人的相遇让草太重新开始面对自己的人生。全篇篇幅适中，节奏明快，适合作为入门作品。',
    cover: '/images/atri/cover.jpg',
    gallery: [
      { src: '/images/atri/cg-01.jpg', caption: '海底的打捞' },
      { src: '/images/atri/cg-02.jpg', caption: '那个夏天' },
      { src: '/images/atri/cg-03.jpg', caption: '潮声与日落' },
    ],
  },

  {
    id: 'subahibi',
    title: '素晴らしき日々 ～不連続存在～',
    titleJp: 'すばらしきひび ～ふれんぞくそんざい～',
    company: 'ケロQ (KeroQ)',
    year: '2010',
    platform: 'PC',
    tags: ['电波', '哲学', '剧情向'],
    oneLine: '表面是学园日常，底下是一场关于语言与幸福的长篇辩论。',
    description:
      'ケロQ 出品，剧本由 SCA-自执笔。作品由多个篇章构成，' +
      '各篇的叙述顺序与视角并不连续，玩家需要自己把碎片拼起来。' +
      '表层看起来是几名少女的学园日常，内层则大量引用哲学与文学作品，' +
      '围绕善恶、语言、认知与幸福展开讨论。以高理解门槛和极高评价并存而闻名。',
    cover: '/images/subahibi/cover.jpg',
    gallery: [
      { src: '/images/subahibi/cg-01.jpg', caption: '天空与屋顶' },
      { src: '/images/subahibi/cg-02.jpg', caption: '不连续的日子' },
      { src: '/images/subahibi/cg-03.jpg', caption: '书页之间' },
    ],
  },

  {
    id: 'grisaia',
    title: 'グリザイアの果実',
    titleJp: 'グリザイアのかじつ',
    company: 'Frontwing',
    year: '2011',
    platform: 'PC',
    tags: ['学园', '剧情向', '战斗'],
    oneLine: '只有五名学生的学园，每个人都藏着不想说的过去。',
    description:
      '"グリザイア"系列的第一作。主人公风见雄二转入了一所几乎被废弃的学园，' +
      '在那里他遇到了五名各有隐情的少女，并作为唯一的男性住进同一栋宿舍。' +
      '前半段以轻松幽默的日常为主，进入各角色路线后气氛急转直下，' +
      '逐步揭开少女们与主人公自身的过去。',
    cover: '/images/grisaia/cover.jpg',
    gallery: [
      { src: '/images/grisaia/cg-01.jpg', caption: '无人的学园' },
      { src: '/images/grisaia/cg-02.jpg', caption: '宿舍的餐桌' },
      { src: '/images/grisaia/cg-03.jpg', caption: '被揭开的过去' },
    ],
  },

  {
    id: 'higurashi',
    title: 'ひぐらしのなく頃に',
    titleJp: 'ひぐらしのなくころに',
    company: '07th Expansion',
    year: '2002',
    platform: 'PC',
    tags: ['悬疑', '恐怖', '剧情向'],
    oneLine: '平静的村庄，每年绵祭都会死人。',
    description:
      '龙骑士07 制作的同人视觉小说，最初以《鬼隐篇》在 2002 年的同人展上发售。' +
      '故事发生在封闭的村庄雏见泽，每年绵祭前后都会发生一死一失踪的怪事。' +
      '主角前原圭一搬来这里后卷入了连续事件。作品分为"出题篇"与"解答篇"两大部分，' +
      '玩家需要在反复游玩的片段信息中自己推理出真相。',
    cover: '/images/higurashi/cover.jpg',
    gallery: [
      { src: '/images/higurashi/cg-01.jpg', caption: '绵流祭之夜' },
      { src: '/images/higurashi/cg-02.jpg', caption: '社团活动的午后' },
      { src: '/images/higurashi/cg-03.jpg', caption: '蝉鸣的夏天' },
    ],
  },

  {
    id: 'umineko',
    title: 'うみねこのなく頃に',
    titleJp: 'うみねこのなくころに',
    company: '07th Expansion',
    year: '2007',
    platform: 'PC',
    tags: ['悬疑', '奇幻', '剧情向'],
    oneLine: '孤岛上的连续杀人，以及一个不肯认输的魔女。',
    description:
      '《ひぐらし》之后，龙骑士07 推出的又一同人视觉小说系列，全篇由多个章节构成。' +
      '故事发生在与世隔绝的六轩岛上，富豪右代宫家族的亲族聚会期间发生连续杀人事件。' +
      '自称魔女的存在向玩家提出挑战："这真的是魔法所为吗？"' +
      '作品把推理与奇幻放在同一张棋盘上，邀请玩家与魔女正面对弈。',
    cover: '/images/umineko/cover.jpg',
    gallery: [
      { src: '/images/umineko/cg-01.jpg', caption: '六轩岛的洋馆' },
      { src: '/images/umineko/cg-02.jpg', caption: '黄金魔女的棋盘' },
      { src: '/images/umineko/cg-03.jpg', caption: '暴风雨之夜' },
    ],
  },

  {
    id: 'little-busters',
    title: 'Little Busters!',
    titleJp: 'リトルバスターズ！',
    company: 'Key',
    year: '2007',
    platform: 'PC',
    tags: ['学园', '日常', '泣系'],
    oneLine: '一支为了拯救朋友而组起来的棒球队。',
    description:
      'Key 社作品。主人公直枝理树幼时失去双亲，被一群自称"Little Busters"的伙伴带出了阴霾。' +
      '升上二年级后，同伴们决定组建一支棒球队，并邀请理树一起招募成员。' +
      '作品前半段是热闹的学园日常与小游戏，后半段则逐渐转向关于友情与离别的主题。',
    cover: '/images/little-busters/cover.jpg',
    gallery: [
      { src: '/images/little-busters/cg-01.jpg', caption: '走廊上的约定' },
      { src: '/images/little-busters/cg-02.jpg', caption: '棒球场' },
      { src: '/images/little-busters/cg-03.jpg', caption: '校园的午休' },
    ],
  },

  {
    id: 'va11halla',
    title: 'VA-11 HALL-A',
    titleJp: 'ヴァルハラ',
    company: 'Sukeban Games',
    year: '2016',
    platform: 'PC',
    tags: ['赛博朋克', '日常', '剧情向'],
    oneLine: '在赛博朋克的酒吧里调酒，顺便听听客人的故事。',
    description:
      '由委内瑞拉同人团队 Sukeban Games 制作的视觉小说。' +
      '玩家扮演赛博朋克都市 Glitch City 里的调酒师 Jill，在吧台后为形形色色的客人调酒。' +
      '游戏没有传统的分支路线，而是通过调酒的选择影响客人的情绪与话题走向。' +
      '以强烈的美术风格和克制而温暖的对话著称。',
    cover: '/images/va11halla/cover.jpg',
    gallery: [
      { src: '/images/va11halla/cg-01.jpg', caption: '吧台灯光' },
      { src: '/images/va11halla/cg-02.jpg', caption: '常客们' },
      { src: '/images/va11halla/cg-03.jpg', caption: '雨夜的 Glitch City' },
    ],
  },
]

/* —— 下面是从作品数据里自动算出来的派生数据，不用手动维护 —— */

/** 所有出现过的标签（去重，保持首次出现顺序） */
export const allTags = [...new Set(games.flatMap((g) => g.tags))]

/** 按 id 查一个作品，查不到返回 undefined */
export function findGame(id) {
  return games.find((g) => g.id === id)
}

/** 画廊页用：把每张图摊平成 { gameId, gameTitle, src, caption } 的列表 */
export const allGalleryItems = games.flatMap((g) =>
  g.gallery.map((item) => ({
    gameId: g.id,
    gameTitle: g.title,
    src: item.src,
    caption: item.caption,
  }))
)
