export interface CategoryMeta {
  slug: string;
  nameZh: string;
  nameEn: string;
  icon: string;
  descZh: string;
  descEn: string;
  guideTitleZh: string;
  guideTitleEn: string;
  guideZh: string[];
  guideEn: string[];
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: 'puzzle',
    nameZh: '休闲益智',
    nameEn: 'Puzzle',
    icon: '🧩',
    descZh: '烧脑围堵、逻辑排雷、空间消解与几何弹射，随时随地锻炼思维。',
    descEn: 'Hex traps, logic sweepers, spatial chain puzzles, and tactical orb shatters.',
    guideTitleZh: '休闲益智分类导览与手机操作说明',
    guideTitleEn: 'Puzzle Category Guide & Mobile Controls',
    guideZh: [
      '休闲益智分区主打「低手速门槛、高思考回报」的纯逻辑体验，不依赖抽卡数值，也不靠极限手速卡关，每一局胜负都取决于观察力、逆向推演与提前两步的局面预判。无论是棋盘围堵、数字推理还是几何角度反弹，单局时长大多控制在三到八分钟，随时中断也能靠本地进度顺滑续玩。',
      '本分区尤其适合通勤碎片时间想活动大脑、偏爱独立解谜、或是想在睡前放松又不想被快节奏弹窗打扰的玩家。初次来访推荐先从《围住小狐狸》上手，三十秒就能看懂六边形封堵规则，随后再挑战《公平排雷》的无猜逻辑盘或《虚空方格》的十八道烧脑步数谜题。',
      '手机端已全面适配单手点击：在《围住小狐狸》和《虚空方格》里直接点按目标格即可落子或推块；《公平排雷》底部设有大尺寸「挖开 / 插旗」模式切换键并支持长按插旗；《棱镜灵珠》支持手指按住画布拖拽拉出瞄准虚线，松手即发射，竖屏下也能精准微调角度。',
    ],
    guideEn: [
      'Our Puzzle collection focuses on pure deduction, spatial planning, and calm turn-by-turn strategy rather than twitch reflexes. Every match rewards looking two steps ahead—whether you are sealing escape lanes on a hex board, clearing mines through logical elimination, or banking orbs along geometric angles—while keeping sessions brisk at three to eight minutes.',
      'This genre is ideal for commuters, logic enthusiasts, and players who want a thoughtful mental break without noisy timers. New visitors should start with Hex Fox Trap to grasp the encirclement loop in seconds, then move on to Fair Sweeper for no-guess deduction or Void Grid for its eighteen handcrafted step-count puzzles.',
      'All four games are tuned for one-handed mobile play: tap tiles directly in Hex Fox Trap and Void Grid, toggle the large Dig/Flag switch (or long-press) in Fair Sweeper, and drag anywhere across the canvas in Prism Orb to preview your trajectory line before releasing.',
    ],
  },
  {
    slug: 'merge',
    nameZh: '合成消除',
    nameEn: 'Merge & Match',
    icon: '✨',
    descZh: '数字滑块、物理星体合成与宝石三消，解压又极具连击爽感。',
    descEn: 'Number sliders, physics planet merging, and cascading relic match-3 action.',
    guideTitleZh: '合成消除分类导览与手机操作说明',
    guideTitleEn: 'Merge & Match Category Guide & Mobile Controls',
    guideZh: [
      '合成消除分区围绕「从小到大层层进阶、连锁消除瞬间清屏」的爽快正反馈打造。这里既有讲究秩序感与棋盘排布的经典滑块倍增，也有加入真实重力滚动与碰撞弹跳的星体合落，还有依靠四连光束与五连星辰道具制造瀑布连消的宝石矩阵，解压感十足。',
      '如果你下班或午休时只想放空大脑、享受清脆的合成音效和不断攀升的分数纪录，或者喜欢在轻松规则里钻研角落排布与连锁策略，这个分区会非常合拍。新手建议先体验《琥珀合数》，熟悉滑块节奏后再试《星体合落》感受物理滚动的意外惊喜，喜欢连击特效则直接开一局《秘境三消》。',
      '在手机屏幕上，本分区全部支持流畅触控且已锁定防误滑滚动：《琥珀合数》只需在棋盘任意区域上下左右轻滑即可推动数字块；《星体合落》按住容器上方左右滑动对准落点，松手投放星体，危急时点底部引力震荡键解围；《秘境三消》既可滑动相邻宝石，也支持先点一颗再点邻格完成交换。',
    ],
    guideEn: [
      'Merge & Match delivers steady, satisfying progression—combining small pieces into towering upgrades and triggering chain reactions that clear the board in a single cascade. The lineup spans deterministic tile doubling, gravity-driven orbital merging with live collisions, and classic gem matching powered by line beams and prism stars.',
      'It is a great match for players unwinding after work, chasing personal high scores, or enjoying tactile audio-visual feedback with optional strategic depth. Start with Amber Merge to learn corner discipline in under a minute, jump into Orbit Drop for playful physics bounces, or try Relic Match when you crave multi-step cascades.',
      'Every title locks browser scroll gestures for crisp mobile handling: swipe anywhere on the grid in Amber Merge, slide across the drop zone and release to place planets in Orbit Drop (with a dedicated Gravity Shake button below), and either swipe or tap-to-swap adjacent gems comfortably on portrait screens in Relic Match.',
    ],
  },
  {
    slug: 'runner',
    nameZh: '跑酷动作',
    nameEn: 'Runner & Action',
    icon: '⚡',
    descZh: '单指跃刃、云巅叠塔与昼夜疾跑，考验瞬间节奏与反应力。',
    descEn: 'One-finger platform leaps, sky-high tower stacking, and day-night endless runners.',
    guideTitleZh: '跑酷动作分类导览与手机操作说明',
    guideTitleEn: 'Runner & Action Category Guide & Mobile Controls',
    guideZh: [
      '跑酷动作分区强调「一秒上手、节奏渐快、毫秒级起跳与落点把控」。三款作品分别把单指时机判定做到了不同维度：在平台间连跳夺刃、在高空侧风下精准叠放塔层，以及在昼夜交替的草原赛道上二段跳配速降闪避障碍，每局节奏紧凑、失败即可零等待重开。',
      '适合喜欢轻度手速挑战、热衷刷榜突破个人纪录，或想利用两三分钟课间与等车空隙迅速提神的动作玩家。推荐从《云巅叠塔》开始热身，观察摆动节奏并在三连完美落点触发加宽奖励；想要更有速度感与二段跳操作，可以接着玩《逐日疾跑》和《跃刃失途》。',
      '手机游玩时只需单手拇指即可完成全部操作：《云巅叠塔》轻点屏幕任意位置即可释放塔块；《逐日疾跑》点左侧或上半区跳跃、空中再点触发二段跳，向下滑动或点底部速降键可快速落地并躲避空中飞鸟；《跃刃失途》同样支持单点轻跳与长按高跳，横竖屏均可流畅响应。',
    ],
    guideEn: [
      'Runner & Action centers on instant-restart momentum, escalating speed curves, and split-second timing. Each title explores rhythmic one-finger mastery in a distinct way—leaping across shifting ledges, dropping swaying tower blocks into crosswinds, or weaving through day-night hazards with double jumps and fast drops.',
      'This category suits arcade fans who enjoy quick two-minute bursts, score chasing, and the thrill of entering a clean rhythm state. Warm up with Sky Stack to practice centered drops and three-streak widening bonuses, then switch to Solstice Dash or Blade Leap for faster horizontal obstacle reading.',
      'All three games are designed around effortless thumb taps: tap anywhere to release floors in Sky Stack, tap once or twice for single and double jumps in Solstice Dash (plus a quick swipe down or dedicated drop button to snap back to the ground), and tap or hold in Blade Leap to vary jump height cleanly on mobile.',
    ],
  },
  {
    slug: 'shooter',
    nameZh: '射击塔防',
    nameEn: 'Shooter & Defense',
    icon: '🚀',
    descZh: '全向星环弹幕、划屏光盾防线与自由布阵塔防，攻防策略拉满。',
    descEn: '360-degree space shooters, swipe-to-shield defense, and open-maze tower defense.',
    guideTitleZh: '射击塔防分类导览与手机操作说明',
    guideTitleEn: 'Shooter & Defense Category Guide & Mobile Controls',
    guideZh: [
      '射击塔防分区把「即时走位火力压制」和「长期阵型路线规划」融为一炉。你可以驾驶飞船在全向宇宙中走位迎战周期首领，也能用手指划出光盾反制来袭陨石与敌舰，还能在开放网格上自由修建折返迷宫并搭配脉冲、寒冰、迫击炮与激光四类炮塔阻挡重甲波次。',
      '本分区适合偏爱爽快火力反馈、策略配装与波次生存挑战的玩家，无论你想体验肾上腺素飙升的弹幕闪避，还是沉下心来打磨高效率的防线迷宫，都能找到对味的一局。入门推荐先玩《光盾防线》体验十三星区升级循环，偏爱慢思考策略选《霓虹防塔》，喜欢硬核操作则直奔《星环突袭》。',
      '针对触屏设备我们做了专项优化：《光盾防线》直接在战场上划动手指即可瞬时拉出拦截光盾；《霓虹防塔》底部提供大图标炮塔选单，先点炮塔再点空地即可建造，点击已建炮塔弹出升级与出售菜单；《星环突袭》配备左手虚拟摇杆和一键「自动瞄准」开关，单手走位也能轻松清屏。',
    ],
    guideEn: [
      'Shooter & Defense blends high-energy arcade combat with tactical fortification. Pilot a starfighter through 360-degree enemy waves and periodic bosses, sketch energy barriers across incoming volleys, or engineer sprawling S-curve labyrinths powered by pulse, frost, mortar, and laser turrets.',
      'Players who love upgrade loops, wave survival, and clear risk-reward positioning will feel right at home here. Start with Aegis Line for an intuitive thirteen-sector defense campaign, dive into Bastion Grid if you prefer thoughtful maze geometry, or test your dodging instincts in Nova Raid.',
      'Each game adapts desktop precision directly to touchscreens: draw shield lines right across the playfield in Aegis Line, pick turrets from the bottom dock and tap open tiles to build or upgrade in Bastion Grid, and use the left-hand virtual stick paired with one-tap Auto-Aim in Nova Raid.',
    ],
  },
  {
    slug: 'physics',
    nameZh: '物理球类',
    nameEn: 'Physics & Arcade',
    icon: '🎱',
    descZh: '3D 冰川极速滚球与经典物理弹砖，感受流畅碰撞与速度反馈。',
    descEn: '3D downhill snowball dodging and multi-ball prism brick breaking.',
    guideTitleZh: '物理球类分类导览与手机操作说明',
    guideTitleEn: 'Physics & Arcade Category Guide & Mobile Controls',
    guideZh: [
      '物理球类分区着重呈现流畅的动量变化、反弹角度与高速穿梭的临场感。两款作品均采用轻量化自绘引擎保持稳定帧率，并搭配 WebAudio 实时合成碰撞音效：一边是在陡峭冰坡上左右闪避松树障碍并收集加速光环，另一边是用精准切角控制多球反弹、接住增益胶囊清空全屏砖阵。',
      '适合怀念街机厅纯正弹珠手感、偏爱直观物理规则、以及想在碎片时间来一局爽快无负担街机挑战的玩家。刚进入建议先开一局《棱镜弹砖》，通过击中挡板边缘改变弹射斜角并触发多球狂欢；若想体验纵深视角下的速度冲刺，则推荐紧接着挑战《冰川滚球》。',
      '在手机端两款作品都专门规避了「手指遮挡画面」的痛点：《棱镜弹砖》将整个下半屏设为跟手滑动区，拇指放在挡板下方左右平移即可丝滑控板，视野完全不被挡住；《冰川滚球》支持左右滑屏变道或点击屏幕左右半区微调方向，上滑或轻点跳跃键即可越过冰障。',
    ],
    guideEn: [
      'Physics & Arcade celebrates crisp momentum, predictable rebound geometry, and tactile collision feedback. Both titles run on lightweight custom Canvas renderers with real-time WebAudio sound effects—sending you weaving past alpine obstacles at increasing downhill speed or carving sharp bank shots through layered brick walls.',
      'This genre appeals to fans of classic arcade cabinets and straightforward skill-based loops where every bounce feels earned. Try Prism Breaker first to experiment with paddle-edge angles and multi-ball power-ups, then head into Glacier Roll for fast pseudo-3D lane dodging.',
      'Mobile controls are calibrated to keep your view unobstructed: slide your thumb anywhere across the lower control band in Prism Breaker so your finger never blocks the paddle, and swipe left, right, or up (or tap the side zones) in Glacier Roll to steer and jump cleanly over snowdrifts.',
    ],
  },
  {
    slug: 'card',
    nameZh: '卡牌棋牌',
    nameEn: 'Cards & Board',
    icon: '🃏',
    descZh: '翡翠纸牌接龙、肉鸽卡牌爬塔与星空符文记忆翻牌，耐玩经典。',
    descEn: 'Classic Klondike solitaire, roguelike deck-building spire runs, and rune memory.',
    guideTitleZh: '卡牌棋牌分类导览与手机操作说明',
    guideTitleEn: 'Cards & Board Category Guide & Mobile Controls',
    guideZh: [
      '卡牌棋牌分区汇集了三种节奏截然不同、却同样经久耐玩的桌面体验：经典的克朗代克单人接龙讲究暗牌展开顺序与花色平衡；肉鸽构筑爬塔需要在十层战斗与首领对决中精简牌组、权衡攻防费用；星空符文翻牌则通过十八枚高辨识度矢量图腾锻炼瞬时空间记忆。',
      '特别适合喜欢安静思考、偏好回合制决策或想在咖啡与午休时间慢节奏享受桌游乐趣的玩家。熟悉纸牌规则的朋友推荐首选《翡翠接龙》，支持翻一张与翻三张自由切换；偏爱策略构筑和牌组联动推荐《尖塔牌阵》；想陪孩子或长辈一起轻松练脑，则首选《符文记忆》。',
      '手机触控针对小屏排布做了贴心减负：《翡翠接龙》支持「智能单击移动」，点一下纸牌就会自动飞向最合理的落点或回收堆，省去费力拖拽，并配有撤回、提示与一键自动收牌；《尖塔牌阵》点击手牌即可查看说明并打出；《符文记忆》每张符文卡都有宽大点击热区，单指轻点即可翻面配对。',
    ],
    guideEn: [
      'Cards & Board gathers three distinct tabletop experiences built for lasting replayability: classic Klondike solitaire centered on hidden-card discovery, a ten-floor roguelike deckbuilder balancing attack and block energy against a final boss, and a crisp memory grid featuring eighteen custom vector runes.',
      'This shelf is tailored for players who appreciate unhurried turn-based decisions, deck synergies, and clean visual clarity. Pick Emerald Solitaire first if you love timeless Draw-1 and Draw-3 card puzzles, launch Spire Cards for tactical hand management, or unwind with Glyph Memory for pure pattern recall.',
      'Small-screen usability is built in: Emerald Solitaire features smart one-tap moves so you rarely need to drag cards across narrow columns, backed by Undo, Hint, and Auto-Complete; Spire Cards lets you tap any card to inspect and play it cleanly; and Glyph Memory spaces its rune tiles generously for error-free tapping.',
    ],
  },
  {
    slug: 'word',
    nameZh: '文字语言',
    nameEn: 'Word & Logic',
    icon: '🔤',
    descZh: '网格划词寻踪与字典序二分猜词，寓教于乐的轻文字挑战。',
    descEn: 'Multi-theme word search grids and alphabetical binary-search word deduction.',
    guideTitleZh: '文字语言分类导览与手机操作说明',
    guideTitleEn: 'Word & Logic Category Guide & Mobile Controls',
    guideZh: [
      '文字语言分区将词汇积累与经典算法思维巧妙结合，既不是枯燥的背词表，也没有冗长的剧情拖沓。在字母矩阵中横竖斜八个方向检索主题词组，或在覆盖上万个常用健康英文词的字典里运用二分查找思路不断收窄 A 到 Z 范围，既有趣又能在潜移默化中巩固拼写语感。',
      '非常适合英语学习者、文字益智爱好者、以及希望找一款安静耐玩、适合全年龄段游玩的轻推理玩家。想轻松热身推荐先玩《词海寻踪》，提供自然、科技、美食与星际四大双语词包；喜欢步步逼近谜底的成就感，则强烈推荐挑战《序词破译》的每日一词与无限连胜模式。',
      '两款文字游戏均已做好手机端防误触适配：《词海寻踪》支持手指按住首字母沿直线拖到尾字母划词，也支持先点起点再点终点的两点选词方式，斜线划词同样精准；《序词破译》除了调用手机键盘输入单词，输入框下方还提供四个随当前字母区间动态更新的推荐词快捷按钮，单手点选就能高效完成二分推理。',
    ],
    guideEn: [
      'Word & Logic pairs everyday English vocabulary with crisp pattern recognition and binary-search deduction. Sweep across eight-direction letter matrices across four themed word packs, or narrow down a clean, family-friendly dictionary from A to Z using Before/After alphabetical clues.',
      'These titles are a great fit for language learners, crossword fans, and players of all ages looking for calm, screen-friendly brain teasers. Warm up with Lexi Grid across Nature, Tech, Food, and Space packs, then test your deduction efficiency in Alpha Guess through Daily Word and Endless Streak modes.',
      'Touch ergonomics are tuned for mobile browsers: in Lexi Grid you can either drag smoothly from the first letter to the last or tap start-and-end tiles for effortless diagonal selections; in Alpha Guess, four clean alphabetical quick-pick chips adapt to your current range so you can bisect the dictionary with quick taps or keyboard input.',
    ],
  },
];

export function getCategory(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
