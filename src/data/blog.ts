export interface BlogPost {
  slug: string;
  titleZh: string;
  titleEn: string;
  date: string;
  tagZh: string;
  tagEn: string;
  summaryZh: string;
  summaryEn: string;
  relatedGames: string[];
  sectionsZh: { heading: string; paragraphs: string[] }[];
  sectionsEn: { heading: string; paragraphs: string[] }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'mobile-first-h5-touch-design',
    titleZh: '手机与电脑双端通吃：我们如何重做 20 款 H5 小游戏的触控手感',
    titleEn: 'Designing Crisp Touch & Desktop Controls Across 20 HTML5 Games',
    date: '2026-12-08',
    tagZh: '开发日志',
    tagEn: 'Devlog',
    summaryZh: '很多经典开源网页游戏只针对桌面键盘或鼠标设计。本文复盘我们在 Glint Arcade 魔改过程中，针对误触滚动、挡板遮挡、虚拟摇杆与无障碍大按钮的实战方案。',
    summaryEn: 'How we adapted desktop-oriented open-source canvas games for effortless portrait and landscape mobile play without losing precision.',
    relatedGames: ['nova-raid', 'prism-breaker', 'aegis-line'],
    sectionsZh: [
      {
        heading: '一、把桌面开源游戏直接塞进手机，玩家到底会撞上哪些坑？',
        paragraphs: [
          '早期的 HTML5 Canvas 开源项目大多写于桌面浏览器为主的年代，交互逻辑默认玩家手边有物理方向键、鼠标悬停坐标和右键菜单。实测时把原版页面直接放进 390×844 的手机竖屏视口，几乎立刻暴露四个致命问题：第一，玩家在棋盘里刚向下滑动 20 像素，浏览器就把整个网页拉出下拉刷新回弹；第二，原版按钮只有 24×24 像素，单手拇指点扫雷或选炮塔十次能误触三次；第三，挡板或飞船的坐标直接绑定手指落点，指肚一盖上去，反弹球或来袭子弹瞬间从视野里消失；第四，部分代码只监听 mousedown 与 keydown，在移动端 Safari 上要么完全没反应，要么触发 300 毫秒点击延迟。',
          '因此我们在微光游乐场定下一条硬规矩：所有 20 款游戏必须按「360px 竖屏单手操作」和「1280px 键鼠操作」两套标准同步验收。从界面草图到事件绑定，每一层都要先解决手机端最容易出戏的细节，再去补全桌面快捷键。',
        ],
      },
      {
        heading: '二、三步搞定手势隔离与防遮挡映射（附具体实测案例）',
        paragraphs: [
          '第一步是彻底锁死游戏画布内的默认手势。我们在所有交互容器与画布样式中统一加上 touch-action: none 与 user-select: none，并把旧代码里零散的 mouse/touch 双套监听全部迁移到标准的 Pointer Events（pointerdown、pointermove、pointerup）。以《光盾防线》的实战画面为例：玩家需要沿着地球外圈快速划出弧形拦截盾，在改造前，斜向下划动经常被系统判定为网页滚动导致盾牌断在半路；迁移到 Pointer Events 并调用 setPointerCapture 后，即便手指短暂滑出画布边缘，光盾依然能完整拉到指定长度。',
          '第二步是建立「偏移跟手区」，把手指和游戏核心视觉错开。最典型的例子是《棱镜弹砖》的底部界面：你在游戏画面里会看到挡板位于画布下方约 88% 的高度，但我们并没有要求玩家把手指死死按在挡板上，而是将画布底部整条带状区域都设为水平滑动感应区。手指停在挡板正下方留白处左右滑动 10 像素，挡板就同步平移对应比例，整颗弹球从落角到击板反弹的全过程都在指尖上方清晰可见，彻底消灭遮挡盲区。',
          '第三步是对双指缩放与无障碍留出余地。过去不少小游戏习惯在 viewport 里写死 user-scalable=no，结果对视力不佳的用户极不友好。我们把全站 20 款游戏的 viewport 统一清理为 width=device-width, initial-scale=1.0，允许页面外围按需放大，而把防误滑严格限定在游戏核心画布元素内部，做到既不误滚又不牺牲可访问性。',
        ],
      },
      {
        heading: '三、把桌面右键与双键组合翻译成直观的触控控件',
        paragraphs: [
          '桌面端最难移植的不是移动，而是「第二动作」——比如扫雷的右键插旗、射击游戏的 WASD 走位配鼠标瞄准、接龙的精准跨列拖拽。我们没有强行要求手机玩家记复杂手势，而是逐类拆解成所见即所得的界面控件。',
          '比如在《公平排雷》的棋盘下方，画面里放了一组高对比度的双态开关：「挖开模式」高亮青色，「插旗模式」高亮琥珀红，按钮高度统一做到 44 像素以上；同时仍保留长按 350 毫秒直接插旗，满足老玩家的直觉。在《星环突袭》里，左侧半透明环形区域是随落点浮现的虚拟摇杆，右上角则提供一个显眼的「自动瞄准」开关——开启后飞船会自动锁定最近敌机倾泻火力，玩家只需用左手拇指专注走位躲弹幕，画面右上角的波次进度与护盾条也能一眼看清。',
          '在文字类与卡牌类游戏里，我们同样提供了「点选替代拖拽」的兜底路径：《词海寻踪》除了按住首字母拖到尾字母，还允许先轻点首格再轻点尾格直接连线，避免斜线 45 度划词时手抖偏一格；《翡翠接龙》只要轻点任意合法纸牌，算法会自动优先送往回收堆或可衔接的牌列，省去在小屏上长距离拖拽的疲惫。',
        ],
      },
      {
        heading: '四、真机视口与无障碍热区验收清单',
        paragraphs: [
          '每款游戏完工前，我们都会依次核对五项硬指标：第一，在 390px 窄屏下检查 document.documentElement.scrollWidth 是否严格等于视口宽度，杜绝横向溢出滚动条；第二，顶部统一 HUD 的分数、最高分、暂停、静音与中英切换按钮热区不低于 44×44 像素，相邻按钮间距留足 8 像素防止连带误触；第三，文字与背景的对比度满足 WCAG AA 标准，深靛蓝底色配高亮白字与琥珀金强调色，即使在户外强光下看手机也能分辨数字与血条；第四，开局与结算弹窗按钮放在拇指自然覆盖的中下区域，失败后点一下即可零延迟重开；第五，保留完整桌面键盘映射（方向键、WASD、空格、P 键暂停），让同一套代码在手机和电脑上都像原生应用一样顺手。',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'Why Desktop Canvas Ports Break on Phones',
        paragraphs: [
          'Classic open-source HTML5 games were built for keyboards, hover states, and right-click menus. Dropping them straight into a 390×844 mobile viewport immediately exposes four friction points: accidental pull-to-refresh gestures, tiny 24px buttons, thumbs obscuring paddles or ships, and sluggish legacy mouse listeners.',
          'Across Glint Arcade, every title is verified against both a 360px one-handed portrait checklist and a 1280px keyboard-and-mouse pass before release.',
        ],
      },
      {
        heading: 'Gesture Locking, Offset Tracking, and Explicit Touch Controls',
        paragraphs: [
          'First, we apply touch-action: none directly on interactive canvases while keeping the outer page viewport zoomable (width=device-width, initial-scale=1.0) for accessibility. Second, paddle games like Prism Breaker map touch drags across a dedicated lower control band so your thumb stays below the action line with zero visual occlusion.',
          'Third, secondary desktop inputs are translated into clear 44px+ touch controls: an explicit Dig/Flag toggle in Fair Sweeper, a floating thumbstick paired with one-tap Auto-Aim in Nova Raid, two-tap word selection in Lexi Grid, and smart single-tap card routing in Emerald Solitaire.',
        ],
      },
    ],
  },
  {
    slug: 'amber-merge-high-score-guide',
    titleZh: '《琥珀合数》高分进阶攻略：角落锚定法则与 5×5 宏大盘面思路',
    titleEn: 'Amber Merge Strategy Guide: Corner Anchoring & 5×5 Grand Board Tactics',
    date: '2026-12-06',
    tagZh: '游戏攻略',
    tagEn: 'Strategy Guide',
    summaryZh: '总在 1024 前功亏一篑？通过完整步骤、盘面阵型举例与 3 次撤回的止损节点，帮你稳步突破 2048 甚至冲击 4096 与 5×5 超大盘高分。',
    summaryEn: 'Master corner anchoring, monotonic snake chains, worked board transitions, and tactical Undo timing to climb past 2048.',
    relatedGames: ['amber-merge', 'orbit-drop'],
    sectionsZh: [
      {
        heading: '一、新手为什么总在 512 到 1024 之间突然堵死？',
        paragraphs: [
          '绝大多数玩家在合出第一个 512 后，盘面会迅速进入「看似到处都有空位，三步之后突然无路可走」的假性安全期。复盘这些失败画面，问题几乎都出在同一个动作上：为了顺手合并顶行的两个 16，临时向上滑了一步，把原本稳坐左下角的 512 抬到了第二行，结果系统正好在左下角空位刷出一枚 2。',
          '一旦小数字卡进大数背后，大数就被迫飘在盘面中央，四周不断堆出互不相邻的 8、16、32，每一步都在消耗宝贵的空格，最终连 1024 都摸不到。想彻底摆脱这种僵局，必须从开局第一步就建立清晰的阵型纪律。',
        ],
      },
      {
        heading: '二、四步搭建「单角锚定 + 蛇形递减链」（附具体盘面示例）',
        paragraphs: [
          '第一步，锁定唯一禁滑方向。假设你习惯把最大数锚定在左下角，那么整局前 90% 的操作只允许使用「左」「下」「右」三个方向，把「向上滑」视为禁区。视觉上观察棋盘底行，你的琥珀金最大方块应当始终紧贴屏幕左下边框不动。',
          '第二步，优先填满底行四格。很多玩家守住了左下角，却在底行只有两三个方块时向右滑，导致左下角大数整体右移一格、空出左下角被新方块偷袭。正确顺序是先通过「下」「左」组合把底行四个格塞满不同梯度的大数，确认底行无法横向合并后再放心使用「向右滑」整理上半盘。',
          '第三步，按 S 形折返排列次级梯度。理想的中期盘面长这样：底行从左到右依次是 [512, 256, 128, 64]，紧贴其上的第三行则反向从右到左排列 [8, 16, 32, 64]。注意看最右侧那一列——第三行最右的 64 恰好压在底行最右的 64 正上方！',
          '第四步，触发多米诺骨牌清屏。承接上面的阵型，你只需轻轻「向下滑」一步，右侧两个 64 合并成 128；紧接着「向左滑」，底行依次触发 128+128→256、256+256→512、512+512→1024。短短两步操作不仅直接造出 1024，还把底行右侧腾出三个干净空格，整张棋盘瞬间重获呼吸空间。',
        ],
      },
      {
        heading: '三、被迫向上滑时的「止损救援」与 3 次撤回用法',
        paragraphs: [
          '实战中偶尔会出现「左、下、右三个方向全部锁死，只剩向上能动」的极端局面。此时不要慌张盲滑，先观察画面：如果底行最左的 1024 上方正好也是一个 1024 或空格，且向上滑后你能立刻向下压回原位，就果断上滑并祈祷新刷出的 2 落在右下或中间；万一系统偏偏把 2 刷进了左下角，这正是动用《琥珀合数》内置 3 次「撤回」道具的最佳时机！',
          '记住一个实用原则：合成 512 之前绝不轻易用撤回，哪怕走错一步小合并，靠几步微调也能救回来；把三次撤回全部留给 1024→2048 以及 2048→4096 阶段的致命刷新或手滑误操作。一次精准撤回往往能多续出上万分。',
        ],
      },
      {
        heading: '四、从 4×4 进阶到 5×5 宏大模式：节奏与策略变化',
        paragraphs: [
          '当你能在标准 4×4 盘面稳定突破 2048 后，可以点击顶部的「5×5 模式」按钮体验另一种策略深度。5×5 棋盘从 16 格扩大到 25 格，多出的 9 个空格让前期非常宽松，但也容易让人产生「随便滑都能合」的麻痹心理。',
          '在 5×5 画面里，最容易犯的错是同时养两条主链，结果左半盘一个 1024、右半盘一个 1024，中间被五六个 64 和 128 隔开无法碰头。正确做法依然是坚持左下角单核策略，只是把蛇形链拉长到「底行 5 格 + 次底行 5 格」共十级阶梯（从 4096 一路平滑递减到 8），上两行作为自由合成车间。只要坚持把车间里造出的 64 与 128 源源不断喂给次底行右端，就能在 5×5 盘面稳稳向 8192 乃至 16384 发起冲击。',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'Build a Four-Step Corner Anchor and Domino Snake Chain',
        paragraphs: [
          'Most runs collapse between 512 and 1024 because a single upward swipe lifts the largest tile out of its corner and lets a fresh 2 spawn underneath. Lock one corner—bottom-left works naturally on both phones and desktops—and treat Up as a forbidden direction while keeping all four bottom-row slots filled so horizontal slides cannot dislodge your anchor.',
          'Aim for a clean descending bottom row such as [512, 256, 128, 64] paired with [8, 16, 32, 64] directly above it. One Down swipe merges 64+64, and a single Left swipe cascades all the way into 1024 while clearing three fresh cells.',
        ],
      },
      {
        heading: 'Undo Timing and 5×5 Grand Board Discipline',
        paragraphs: [
          'Reserve Amber Merge’s 3 Undo charges for late-game emergencies past 1024—such as a forced Up move spawning a 2 inside your anchor corner. When switching to the 5×5 Grand Board, resist building two competing high-value clusters; extend the same single snake chain across the bottom two rows and use the top two rows as a clean workshop.',
        ],
      },
    ],
  },
  {
    slug: 'fair-sweeper-deduction-patterns',
    titleZh: '《公平排雷》逻辑手册：从 1-2-1 定式到和弦快开提速秘籍',
    titleEn: 'Fair Sweeper Deduction Manual: Edge Patterns & Chord-Click Mastery',
    date: '2026-12-04',
    tagZh: '游戏攻略',
    tagEn: 'Strategy Guide',
    summaryZh: '用真实棋盘坐标案例拆解 1-2-1、1-2-2-1、减法化简与 1-1 边缘排雷法，配合和弦展开操作，帮你稳定通关 16×16 专家盘。',
    summaryEn: 'Walk through concrete board patterns—1-2-1, 1-2-2-1, mine subtraction, and 1-1 edge elimination—to conquer 16×16 Expert boards.',
    relatedGames: ['fair-sweeper', 'hex-fox-trap', 'void-grid'],
    sectionsZh: [
      {
        heading: '一、别再逐格死算：用「有效数字」把复杂局面瞬间降维',
        paragraphs: [
          '很多新手打开 16×16 专家盘，看到一长排 2、3、4 就头晕，习惯挨个格子数周围八格里标了几面旗，既慢又容易漏数。高手扫雷的第一个核心习惯叫做「减法归约」：在心里把每个数字减去它周围已经插好红旗的数量，得到这个格子的「剩余雷数（有效数字）」。',
          '举个具体画面例子：假设你沿着一条直墙看到连续三个已翻开格子显示 [2, 3, 2]，乍一看很吓人；但仔细观察发现左边的 2 脚下已经插了 1 面旗，中间的 3 脚下也共用这面旗，而右边的 2 右下角另有 1 面旗。做完减法后，[2, 3, 2] 立刻变成 [1, 2, 1]！原本毫无头绪的局面瞬间落进了最经典的必杀定式。',
        ],
      },
      {
        heading: '二、四大高频必背定式（附直观坐标推演）',
        paragraphs: [
          '定式一：直墙「1-2-1」。假设第 4 行已翻开，横向三格有效数字为 1、2、1，正上方第 3 行三格 (A, B, C) 尚未翻开，且左右再无其他未知格接触中间的 2。推理只需两秒：如果中间 B 是雷，那么 A 与 C 就都必须安全（因为两侧的 1 已被 B 满足），这会导致中间的 2 周围只有 1 颗雷，矛盾！因此结论唯一：A 与 C 必为雷，正中 B 必然安全。',
          '定式二：直墙「1-2-2-1」。沿平直边界出现有效数字 1、2、2、1，上方对应四格 (A, B, C, D) 未开。同理反证可得：两个 2 正上方的 B 与 C 必为雷，而两侧 1 上方的 A 与 D 全部安全。遇到这组数字连思考都省了，直接插双旗、开两侧。',
          '定式三：靠边「1-1 边缘消去」。当一排未开格子贴着棋盘最左或最右边界，边界内侧从边往里连续出现两个有效数字 1、1。靠边界的那个 1 只能管到外侧两格 (A, B)，说明 (A, B) 中必恰有 1 颗雷；而紧挨着它的第二个 1 管着 (A, B, C) 三格，既然 (A, B) 已经用掉了全部 1 颗雷额，那么第三格 C 百分之百安全！这个技巧在开局撕开整条边线时极度好用。',
          '定式四：高差「1-2 角落必雷」。任意相邻两格有效数字分别为 1 和 2，且 2 比 1 多管了恰好一个未知格 X。因为 2 至少需要比 1 多出 1 颗雷，所以多出来的那格 X 必是雷，而 1 独享的其余未知格全部安全。只要养成「看相邻两数差值」的习惯，八成残局都能迎刃而解。',
        ],
      },
      {
        heading: '三、和弦快开与手机端防误触节奏',
        paragraphs: [
          '推导出安全格后，很多人习惯一个一个把周围空格点开，既费手指又容易在最后几秒手抖点歪。《公平排雷》完整支持「和弦展开」：只要某个数字周围已经插满对应数量的红旗，直接单击这个数字本身，周围所有未插旗的邻格会瞬间同时翻开，并自动连片展开空白安全区。',
          '在手机竖屏上操作 16×16 盘面时，建议采用「先批插旗、再批和弦」的两段节奏：先把底部大按钮切到「插旗」状态，沿着边界把一眼看出的 1-2-1、1-2 雷位一口气插完旗；接着切回「挖开」状态，顺着已满足的数字一路点下去触发和弦连爆，画面会像拉开拉链一样成片清出安全区，失误率比来回切模式低得多。',
        ],
      },
      {
        heading: '四、面对残局剩余雷数计数器的终极妙用',
        paragraphs: [
          '当棋盘只剩最后三四个角落格时，别忘了抬头看顶部 HUD 的「剩余雷数」指示器。假设全场只剩 4 个孤立的未开格，其中相邻两格受一个有效数字 1 约束（必含 1 颗雷），而顶部剩余雷数恰好只显示 1，那么另外两格与数字不接触的孤立格就必定全部安全！把「全局余雷计数」和「局部定式」结合起来，你就能把逻辑排雷的胜率推到接近极限。',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'Reduce Clues First, Then Apply Four Core Formulas',
        paragraphs: [
          'Instead of counting around every tile individually, mentally subtract adjacent flagged mines to get each clue’s effective value. A daunting 2-3-2 wall quickly simplifies into the classic 1-2-1 formula, where the outer two cells above the 1s are guaranteed mines and the center cell above the 2 is always safe.',
          'Combine 1-2-1 with 1-2-2-1 (mines over both 2s), 1-1 against a board edge (the third cell inward is safe), and adjacent difference checks (when a 2 covers exactly one extra unknown cell beyond a neighboring 1, that extra cell must hold a mine).',
        ],
      },
      {
        heading: 'Chord Clearing and Remaining-Mine Endgame Counting',
        paragraphs: [
          'On mobile, batch your actions: switch to Flag mode to mark obvious edge mines in one sweep, then switch back to Dig and tap satisfied numbers to chord-reveal entire safe regions in a single tap. When only a handful of tiles remain, cross-check the top HUD mine counter to prove whether isolated corner tiles are safe without guessing.',
        ],
      },
    ],
  },
  {
    slug: 'remastering-open-source-games-ethically',
    titleZh: '合规魔改实战：从 20 个 MIT 开源仓库打造统一体验的微光游乐场',
    titleEn: 'Ethical Open-Source Remastering: Turning 20 MIT Repos into One Studio Portal',
    date: '2026-12-02',
    tagZh: '开发日志',
    tagEn: 'Devlog',
    summaryZh: '开源不等于无版权。本文用真实审计案例复盘我们如何筛选 MIT 仓库、清零存疑图片与音频素材、保留原 LICENSE，并把 20 款散装代码重塑成统一风格的微光游乐场。',
    summaryEn: 'Real repository audit lessons: verifying MIT licenses, stripping unclear third-party media, preserving attribution, and building one cohesive studio portal.',
    relatedGames: ['orbit-drop', 'prism-breaker', 'sky-stack'],
    sectionsZh: [
      {
        heading: '一、立项前先画红线：代码开源不代表素材就能商用',
        paragraphs: [
          '很多个人开发者做 H5 游戏站时最容易犯两个错误：一是看到 GitHub 上有完整代码就直接拉下来改，压根没确认仓库根目录有没有正式的 LICENSE 文件；二是看到仓库挂着 MIT 标签，就默认里面的 PNG 贴图、字体和背景音乐也全部可以免费商用并二次修改。',
          '在微光游乐场正式动工前，我们建立了一份严格的四步审查表，先后排查了超过三十个热门开源 HTML5 游戏仓库。审查结果非常有警示意义：有三款热门跑酷与拼词项目虽然代码清晰，但仓库里压根没有 LICENSE 文件，按版权法属于「保留所有权利」，我们直接一票否决；有一款手感极佳的射击项目采用 GPL-3.0 协议，考虑到后续独立分发合规成本也主动放弃；还有一款节奏类项目内置了知名动漫歌曲作为关卡音频，存在明显音乐版权风险，同样直接排除。',
        ],
      },
      {
        heading: '二、针对「代码 MIT、素材存疑」项目的清零重绘流程',
        paragraphs: [
          '即便通过了代码许可证核查，我们还会逐个打开原仓库的 README 与资产目录，排查图片和音效的独立署名。实际排查中就遇到四起典型案例：某经典弹砖项目代码是 MIT，但随仓附带的碰撞音效采用禁止修改的 CC BY-ND 2.0 协议；某物理水果合成项目与某叠塔项目的贴图来源于外部画师，许可条款未明确覆盖二次改编；某翻牌项目的图标来自第三方图标集。',
          '我们的处理原则非常干脆——不做任何侥幸猜测，凡是来源或再授权存在哪怕一丝模糊的图片与音频文件，在改造目录里 100% 物理删除！随后用纯 Canvas 2D 矢量渲染、内联原创 SVG 图腾以及 Web Audio API 程序合成音效完整重建视觉与听觉层。这样一来，最终打包进项目的每一个像素和每一段声音都有清晰可追溯的原创归属。',
        ],
      },
      {
        heading: '三、从「换皮」到「原创改编」：统一视觉与玩法升级标准',
        paragraphs: [
          '解决版权只是及格线，要让玩家觉得这是一个用心打磨的独立游戏工作室网站，而不是东拼西凑的搬运合集，必须在视觉语言、交互框架和玩法深度三个维度做系统升级。我们给全部 20 款游戏定下了硬门槛：',
          '第一是命名与视觉体系统一。全面避开任何知名游戏与影视商标，重新设计中文与英文双语标题，并统一采用「深空靛蓝底色 + 琥珀金主强调 + 翡翠青辅色」的高对比配色与圆角卡片层级，为每款游戏单独绘制对应的 SVG 封面缩略图，浏览首页与分类页时能一眼感受到同一套设计语言。',
          '第二是实质玩法增量。每一款都至少落下一处真实改变策略决策的机制：例如为《云巅叠塔》加入高空动态侧风与三连完美落点加宽塔身，让原本纯机械点击变成需要读风向的节奏博弈；为《星体合落》加入重力震荡解围技能；为《虚空方格》手工设计并用广度优先搜索（BFS）验证全部 18 关可解；为《序词破译》逐条清理上万词库中的不雅词汇，并新增按字母区间动态刷新的干净推荐词按钮与中文释义线索。',
        ],
      },
      {
        heading: '四、透明署名与自动化验收：把合规写进构建脚本',
        paragraphs: [
          '尊重开源社区最好的方式就是把出处写得明明白白。我们在每一款游戏的 `/games/<slug>/` 目录下都原样保留了上游仓库的 `LICENSE-ORIGINAL.txt`，并在全站「开源致谢」页面逐条列出原项目作者、仓库地址、MIT 许可类型以及具体改造清单。',
          '同时，我们还编写了自动化静态检查脚本，每次打包发布前自动核查 20 个游戏目录是否都存在许可证文件、是否存在外链 CDN 依赖、是否包含未授权素材以及每页结构化数据是否完整。把合规审查变成工程流水线的一环，网站才能既经得起玩家挑剔，也经得起搜索引擎与广告平台的长期审核。',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'Audit Licenses and Media Before Writing a Line of Code',
        paragraphs: [
          'An MIT badge on a repository does not guarantee that bundled sprites, fonts, or MP3 clips share the same commercial rights. While vetting over thirty open-source HTML5 projects for Glint Arcade, we immediately disqualified repositories lacking an explicit LICENSE file, skipped GPL-3.0 titles, and rejected projects bundling copyrighted music.',
          'Whenever an MIT repo contained third-party artwork or CC BY-ND sound clips, we stripped every questionable asset completely and rebuilt the presentation with procedural Canvas graphics, original SVG emblems, and real-time WebAudio synthesis.',
        ],
      },
      {
        heading: 'Substantive Gameplay Upgrades & Transparent Attribution',
        paragraphs: [
          'Rather than shipping shallow reskins, every one of our 20 titles received original bilingual naming, a cohesive deep-indigo and amber studio visual system, responsive mobile controls, local score persistence, and concrete gameplay additions—from crosswind physics in Sky Stack to BFS-verified levels in Void Grid and a thoroughly sanitized dictionary in Alpha Guess. Every original MIT license remains preserved inside each game directory and credited openly on our Credits page.',
        ],
      },
    ],
  },
  {
    slug: 'bastion-grid-maze-tower-defense-guide',
    titleZh: '《霓虹防塔》迷宫构筑指南：用最少金币拉长三倍敌军路线',
    titleEn: 'Bastion Grid Maze Blueprint: Stretching Enemy Paths 3× on a Budget',
    date: '2026-11-30',
    tagZh: '游戏攻略',
    tagEn: 'Strategy Guide',
    summaryZh: '自由布阵塔防的胜负一半取决于火力，另一半取决于几何学！通过分波次经济节奏、S 型迷宫坐标图解与弯道交叉火力，轻松守住后期重甲波次。',
    summaryEn: 'Win open-maze tower defense with geometry: step-by-step S-curve labyrinth building, inner-corner Frost-Mortar killboxes, and late-wave upgrades.',
    relatedGames: ['bastion-grid', 'aegis-line', 'nova-raid'],
    sectionsZh: [
      {
        heading: '一、自由布阵塔防的底层数学：拉长路线比盲目升攻击更划算',
        paragraphs: [
          '初次接触《霓虹防塔》的玩家，往往习惯沿着敌军默认直线路径的两旁放几座高价激光塔，结果到了第 10 波以后重甲敌群直接顶着火力冲进终点。其实在无固定道路的自由迷宫塔防里，炮塔有两个身份：既是火力点，更是改道墙。',
          '算一笔直观的账：假设敌军从左上入口直线走到右下出口只需穿过 14 个格子、耗时 9 秒；此时你花 120 金币把一座炮塔升到满级，单塔秒伤大约提升 60%。但如果把同样 120 金币拆成 4 座最便宜的脉冲炮，错落摆成两道折返墙，敌军路径立刻从 14 格拉长到 38 格、行进耗时变成 25 秒——相当于场上每一座炮塔都白赚了近三倍的输出时间！',
        ],
      },
      {
        heading: '二、三步搭出高效率「S 型蛇形走廊」（画面布局演示）',
        paragraphs: [
          '第一步（第 1–4 波：打骨架）：观察网格界面，左上角绿色光门是出兵点，右下角琥珀色核心是守卫终点。不要把炮塔散落在四角，而是从第 3 列开始竖直向下排一堵「脉冲炮墙」，唯独在最底行留出 1 格宽的通道口；接着在第 6 列从最底行向上反方向排第二堵墙，在最顶行留出 1 格通道口。画面上敌军的行进虚线会立刻折成一个漂亮的「之」字形。',
          '第二步（利用防堵路提示安全封边）：《霓虹防塔》内置了 BFS 最短路径实时检测，只要你尝试放下的炮塔会彻底封死出入口，落点就会自动标红拒绝建造。你可以放心大胆地把墙壁往边缘延伸，测试出最极限的折返拐点，完全不用担心误操作卡死关卡。',
          '第三步（善用提前召波滚雪球）：前五波敌军血量偏低，一旦迷宫骨架成型、清怪毫无压力，就可以在每波剩余最后两三只残血怪时点击「提前召唤下一波」领取额外利息金币，把经济滚雪球效应放大到中后期。',
        ],
      },
      {
        heading: '三、黄金杀戮盒：为什么寒冰塔一定要摆在「180 度内拐角」？',
        paragraphs: [
          '迷宫搭好后，第 6 到第 12 波会出现移速极快的轻甲突袭怪和成群结队的蜂群波次。这时决定防线稳不稳的核心，是在每个 U 型发卡弯的「内侧拐角格」放置一座寒冰塔。',
          '打开游戏里的射程圆环预览就能一眼看出奥秘：站在外侧弯道的炮塔有一半射程落在空地上，而站在内拐角的寒冰塔，它的蓝色减速光环同时覆盖了「进弯直道、拐弯顶点、出弯直道」三段路线！敌军在光环内绕完一整个 180 度大弯，减速状态全程不断，移动耗时再次翻倍。',
          '紧挨着内拐角寒冰塔再补一座「范围迫击炮」，构成塔防经典「冰火杀戮盒」：前排敌军被冻住减速后，后排敌军源源不断追上来挤成一团，迫击炮每一发高爆炮弹都能同时炸中五六只怪物，性价比远超单点狙击。',
        ],
      },
      {
        heading: '四、第 13 波以后重甲精英与残血收割收尾方案',
        paragraphs: [
          '进入中后期波次，敌军护甲与总血量大幅攀升，此时单纯堆砌 1 级小炮会导致格子占满但破甲乏力。正确的转型思路是「精简升级」：选中迷宫正中央射程能同时照顾两条并行通道的脉冲炮与迫击炮，优先把它们升到 3 级；同时在迷宫后半段紧邻长直走廊的位置部署 2 到 3 座「激光塔」，专门负责穿透点杀高血量首领，并把漏网的残血单位精准拦截在终点前两格之外。只要坚持「前期用低价塔拉路线，中期用内弯冰炮控群，后期用中心高阶塔破甲」的三段节奏，哪怕是手机单手操作也能稳稳守住高波次纪录。',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'Build an S-Curve Labyrinth Before Upgrading Firepower',
        paragraphs: [
          'In open-maze tower defense, every cheap Pulse turret doubles as a wall. Stretching enemy travel distance from 14 tiles to 38 tiles using staggered vertical walls with single-tile gaps multiplies the effective damage of your entire defense nearly threefold—and Bastion Grid’s built-in BFS path validator guarantees you can never accidentally block the exit.',
        ],
      },
      {
        heading: 'Inner-Corner Frost-Mortar Killboxes and Late-Wave Lasers',
        paragraphs: [
          'Place Frost Spires on the inside corner of every 180-degree hairpin turn so a single slow aura covers incoming, turning, and outgoing lanes simultaneously. Pair each Frost Spire with a splash Mortar to punish bunched-up swarms, then upgrade central turrets and add Rail Lasers along long straightaways to melt armored late-wave bosses.',
        ],
      },
    ],
  },
  {
    slug: 'emerald-solitaire-win-rate-handbook',
    titleZh: '《翡翠接龙》胜率提升手册：克朗代克纸牌的五大关键决策',
    titleEn: 'Emerald Solitaire Handbook: 5 Habits That Dramatically Raise Your Win Rate',
    date: '2026-11-28',
    tagZh: '游戏攻略',
    tagEn: 'Strategy Guide',
    summaryZh: '纸牌接龙绝不只是碰运气。通过五个可立即照做的实战决策步骤与残局反例分析，帮你在翻 1 张与翻 3 张模式下大幅提升通关率。',
    summaryEn: 'Five actionable Klondike habits—from hidden-card order and King color matching to foundation balance—that sharply raise win rates in Draw-1 and Draw-3.',
    relatedGames: ['emerald-solitaire', 'spire-cards', 'glyph-memory'],
    sectionsZh: [
      {
        heading: '一、开局先扫描牌阵三秒，别急着点左上角发牌堆',
        paragraphs: [
          '很多人发完牌第一反应就是狂点左上角的发牌堆，其实这是最容易把活局打死的习惯。在克朗代克纸牌里，你真正的敌人不是点数不够，而是牌阵下方扣着的那 21 张未知暗牌——只要暗牌没翻出来，它就永远无法参与组合。',
          '养成开局三秒扫描习惯：先从右往左看第 7 列到第 1 列的明牌，找出所有能在牌阵内部直接互相衔接、并立即翻开新暗牌的步数。比如第 7 列尾端是红桃 8，第 5 列尾端是黑桃 9，务必优先把红桃 8 移过去翻开第 7 列底下的暗牌，而不要急着从发牌堆里拽一张方块 8 塞到黑桃 9 下面——从发牌堆拿牌不会减少任何暗牌，反而可能堵死牌阵里真正需要腾挪的通道。',
        ],
      },
      {
        heading: '二、同点数二选一时，永远优先解放「暗牌更多」的那一列',
        paragraphs: [
          '实战中经常遇到一个经典抉择：场上同时有两张黑 7，一张压在只有 1 张暗牌的第 2 列，另一张压在还有 5 张暗牌的第 6 列，而此时出现了一张红 8 可以接走其中一张。该挪哪一张？',
          '答案几乎总是压着 5 张暗牌的第 6 列！第 6、第 7 列属于深水区，如果前期不抓紧向下深挖，后期往往会发现整局唯一缺失的那张红心 A 或黑桃 4 就埋在第 7 列最底层，届时其余六列已经叠满长顺子，根本腾不出空间拆解。优先削薄最深的牌列，是把胜率从 30% 拉到 60% 以上最立竿见影的一招。',
        ],
      },
      {
        heading: '三、没有现货 K 绝不清出空列，且要看 K 的红黑色',
        paragraphs: [
          '看到某列只剩一张明牌，很多人会忍不住顺手把它移走腾出一个漂亮的绿色空位。但克朗代克规则规定空列只接受 K 或以 K 打头的顺子：如果你当前牌阵和弃牌堆里根本没有可用的 K，空出来的列在接下来的十几步里完全是块废地，相当于白白少了一列中转槽。',
          '更进阶一步的判断是「挑 K 的颜色」：假设你手里同时有红桃 K 和黑桃 K 都可以入驻空列，但牌阵深列里有一张急需挪开的黑桃 Q。这时必须放红桃 K（红 K 才能接黑 Q），绝不能随手放黑桃 K 把通道堵死！动手清空整列前，多看一眼场上的 Q 和 J 是什么颜色，能避开一半死局。',
        ],
      },
      {
        heading: '四、A 与 2 秒送回收堆，中点数保持「红黑水位平衡」',
        paragraphs: [
          '右上角四座回收堆（Foundation）的推进节奏非常有讲究。A 和 2 没有任何牌可以挂在它们下面（除 A 外 2 只可能挂 A，而 A 早就该上去了），所以摸到 A 和 2 可以放心第一时间回收；但进入 4、5、6、7 这些中段点数时，切忌偏科狂推某一种颜色！',
          '举个真实卡死反例：如果你把红桃和方块一口气收到 8，而黑桃和梅花还停留在 3，此时牌阵里翻出一张黑桃 6 需要找红 7 落脚，却发现两张红 7 早就锁进回收堆里了，整条黑桃链瞬间瘫痪。正确做法是让四门花色的回收水位相差不超过 2 点（例如红收到 5 时，先确认黑至少到 3 再继续收红 6）。',
        ],
      },
      {
        heading: '五、翻 3 张模式的循环记牌与《翡翠接龙》辅助工具搭配',
        paragraphs: [
          '想挑战更高难度的玩家可以在顶部切换「翻 3 张」模式。在这个模式下，发牌堆每次只暴露第 3、6、9、12 张牌；只要你成功用掉其中任意一张，后面所有牌的奇偶落位就会整体前移一位，原本藏在中间的牌在下一轮就会露出来！因此第一轮过牌时别急着拿无关紧要的边角牌，先记下哪些关键 A、2 或 K 藏在第几叠，再有针对性地抽牌错位。',
          '最后，在《翡翠接龙》里所有暗牌全部翻开后，界面会自动亮起「一键自动收牌」按钮，帮你省去最后几十次机械点击；平时遇到拿不准的分支也可以用「撤回」对比不同拆列顺序，把每一局打成真正的脑力练习。',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'Prioritize Deep Hidden Columns Over Stock Draws',
        paragraphs: [
          'Before touching the stock pile, scan all seven tableau columns from right to left for moves that immediately flip a face-down card. Whenever two same-rank cards compete for one landing spot, move the one covering more hidden cards—clearing columns 6 and 7 early prevents key low cards from staying trapped underneath long stacks.',
        ],
      },
      {
        heading: 'Guard Empty Columns, Balance Suits, and Track Draw-3 Cycles',
        paragraphs: [
          'Never vacate a column unless you already have a King ready—and match that King’s color to the Queens currently blocking your tableau. Send Aces and 2s to the foundations immediately, but keep mid-rank cards (4 through 8) within two ranks across red and black so you never starve the tableau of bridge cards. In Draw-3 mode, remember that spending one card shifts every subsequent stock group by one slot on the next pass.',
        ],
      },
    ],
  },
  {
    slug: 'procedural-webaudio-sfx-in-h5-games',
    titleZh: '零音频文件也能有好手感：Web Audio API 程序化街机音效实战',
    titleEn: 'Zero-Asset Game Feel: Procedural Arcade Sound Effects with Web Audio API',
    date: '2026-11-25',
    tagZh: '技术分享',
    tagEn: 'Tech Notes',
    summaryZh: '省去数兆 MP3/WAV 加载、彻底告别音频版权雷区！用具体参数、包络曲线与实战调音步骤，拆解 GlintSDK 如何用不到 60 行代码实时合成清脆的街机音效。',
    summaryEn: 'Exact oscillator waveforms, gain envelopes, and arpeggio frequencies behind GlintSDK’s zero-dependency procedural Web Audio SFX engine.',
    relatedGames: ['prism-breaker', 'orbit-drop', 'solstice-dash'],
    sectionsZh: [
      {
        heading: '一、为什么轻量 H5 小游戏越来越适合放弃传统 MP3 音效包？',
        paragraphs: [
          '在做网页端小游戏时，给 20 款游戏各自配齐点击、跳跃、合并、爆炸、通关、失败六七种音效，传统做法至少要打包上百个 MP3 或 WAV 文件，带来三个非常现实的麻烦：第一，首屏还没开始玩，浏览器就要额外下载几兆音频资源，拉低移动端 Lighthouse 首屏性能分；第二，在 iOS Safari 上同时触发高频连消（比如《秘境三消》一秒连爆五次）时，普通 Audio 标签并发播放极易出现卡顿、吞音或延迟；第三，网上流传的免费音效包许可协议鱼龙混杂，稍不留神混进一条 CC BY-NC（禁止商用）或 CC BY-ND（禁止修改）文件，就会给整站带来版权隐患。',
          '改用浏览器原生内置的 Web Audio API 实时程序化合成音效后，上述痛点一次性清零：整套音效模块压缩后不到 2KB、零网络请求、天然支持任意路并发混音，而且每一声清脆反馈都由自己的代码实时计算生成，100% 原创可控。',
        ],
      },
      {
        heading: '二、四步写出「清脆不刺耳」的合成音效（附真实参数配方）',
        paragraphs: [
          '很多开发者第一次用 OscillatorNode 写音效，都会觉得声音像老式蜂鸣器一样干硬刺耳，甚至每次结束时带着「啪」的电流爆音。核心原因不是振荡器不行，而是缺少音高包络与音量淡出。下面直接给出我们在 GlintSDK 里实测打磨的四套常用配方：',
          '配方一（轻快点击 tap）：选用温润的正弦波（sine），起始频率 520Hz，在 45 毫秒内平滑上扬到 680Hz；音量通过 GainNode 先在 8 毫秒内线性爬升到 0.14，再用 exponentialRampToValueAtTime 在 60 毫秒内指数衰减到 0.001。指数衰减模拟了真实敲击木块或玻璃珠的自然尾音，彻底消灭数字爆音。',
          '配方二（星体/数字合并 merge）：改用泛音略微饱满的三角波（triangle），起音 360Hz 快速滑升到 720Hz（整整一个八度），时长 110 毫秒。如果像《琥珀合数》或《星体合落》触发连续合并，还可以把基础频率乘以 1.06 的连击次方，连合次数越高、音调越明亮，给大脑带来极强的节拍爽感。',
          '配方三（弹砖碰撞与受击 hit）：选用颗粒感更强的锯齿波（sawtooth）或方波（square），反向做频率下坠——从 240Hz 在 120 毫秒内急坠到 70Hz，模拟低频闷响与冲击力；音量上限压在 0.16 以内，确保长时间戴耳机玩《棱镜弹砖》也不轰头。',
          '配方四（胜利通关琶音 win）：连续调度四个错开 75 毫秒的三角波音符，频率依次取 C 大三和弦 C5（523Hz）、E5（659Hz）、G5（784Hz）、C6（1046Hz），尾音延长至 260 毫秒。哪怕屏幕画面只是弹出一个简洁的结算卡片，这串上行和弦也能瞬间把通关仪式感拉满。',
        ],
      },
      {
        heading: '三、移动端浏览器自动播放策略（Autoplay Policy）的稳妥解法',
        paragraphs: [
          '现代 Chrome 与 Safari 都严格禁止网页在用户未交互前自动出声，直接创建 AudioContext 往往处于 suspended 挂起状态。如果没处理好解锁时机，玩家点完「开始游戏」后前两秒会完全静音。',
          '我们在 GlintSDK 里做了惰性初始化加自动唤醒：页面刚打开时不急着发声，而在玩家第一次触发 pointerdown 或 keydown 时检查 ctx.state，若为 suspended 则立即调用 ctx.resume()；同时把用户的静音偏好存入 localStorage，并和顶部 HUD 的喇叭图标双向同步。静音状态下直接跳过节点创建，既省电量又不会在后台空转音频线程。',
        ],
      },
      {
        heading: '四、声画同步的小细节：怎样让音效真正服务于玩法判断？',
        paragraphs: [
          '好的街机音效不只是装饰，更是第二双眼睛。在《云巅叠塔》里，普通落块是低沉的短促敲击，一旦触发「完美对齐」，音色会立刻变成清亮的高音叮声，玩家不用盯分数条，靠耳朵就能确认连击不断；在《逐日疾跑》里，一段跳与二段跳的起始音高相差半个八度，让你在高速奔跑时凭听觉就知道空中还能不能再跳一次。把频率变化和玩法状态一一对应，哪怕零外部音频文件，H5 小游戏依然能做出让人上瘾的手感。',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'Why Procedural Web Audio Beats Bundled MP3 Packs for H5 Games',
        paragraphs: [
          'Shipping dozens of MP3 clips across 20 browser games bloats initial payloads, stutters under rapid concurrent triggers on mobile Safari, and creates licensing traps whenever mixed free audio packs sneak in CC BY-ND or non-commercial terms. Synthesizing sound directly through Web Audio OscillatorNode and GainNode keeps the entire SFX module under 2KB with zero network requests and 100% original code.',
        ],
      },
      {
        heading: 'Practical Recipes & Mobile Autoplay Unlocking',
        paragraphs: [
          'Always shape volume with exponentialRampToValueAtTime down to 0.001 so tones never click or pop. Use gentle sine sweeps (520Hz→680Hz) for crisp taps, octave-rising triangle waves (360Hz→720Hz) for merges, downward sawtooth drops (240Hz→70Hz) for hits, and staggered C5-E5-G5-C6 arpeggios for wins. Lazily resume the AudioContext on the first pointerdown or keydown gesture and honor a persisted mute toggle in localStorage.',
        ],
      },
    ],
  },
  {
    slug: 'multi-platform-h5-sdk-architecture',
    titleZh: '一次开发多端上架：独立 H5 小游戏如何设计可插拔平台 SDK 接口层',
    titleEn: 'Build Once, Ship Everywhere: Designing a Pluggable HTML5 Portal SDK Layer',
    date: '2026-11-22',
    tagZh: '开发日志',
    tagEn: 'Devlog',
    summaryZh: '既要部署在自有静态网站保持干净无广告通过审核，又计划未来一键打包上架海外各大 H5 聚合平台？本文完整拆解微光游乐场的零耦合目录架构与 GlintSDK 接口契约。',
    summaryEn: 'How self-contained relative folders, a thin window.GlintSDK adapter, and automated zip packaging keep 20 games clean on 6688.lat while portal-ready.',
    relatedGames: ['hex-fox-trap', 'relic-match', 'sky-stack'],
    sectionsZh: [
      {
        heading: '一、独立开发者做 H5 变现的两条战线为何常常打架？',
        paragraphs: [
          '做 HTML5 小游戏的独立开发者几乎都会面对同一个工程难题：一方面，你需要一座自己的品牌官网（就像现在的 6688.lat），页面必须极速加载、零外部第三方冗余脚本、既能做作品展示也能稳稳通过搜索引擎和 Google AdSense 审核；另一方面，成熟作品最终还要打包成独立 zip 上传到 CrazyGames、GamePix、Y8、Playgama、Kongregate 或 Lagged 等海外 H5 聚合平台分发。',
          '如果没有提前分层，直接把某家平台的广告脚本或云存档 API 写进游戏主循环，很快就会陷入维护噩梦：官网版本会因为加载不到平台 SDK 报错，每多上架一家渠道就要手动复制改写 20 份代码，修一个小 Bug 要改五六个分支，越到后期越改不动。',
        ],
      },
      {
        heading: '二、目录解耦：让每一款游戏都成为可独立运行的「微胶囊」',
        paragraphs: [
          '我们在 Glint Arcade 采用的架构非常克制，核心只有两条铁律。第一条是「物理目录完全自包含」：网站壳子使用 Astro 生成静态介绍页、攻略博客、分类页与站点地图，而全部 20 款游戏本体都放在独立的 `public/games/<slug>/` 目录里，内部只通过相对路径引用同目录下的 `glint-sdk.js` 和 `LICENSE-ORIGINAL.txt`，绝不引用主站全局 CSS、绝不依赖外链 CDN 字体或框架。',
          '这样做的好处立竿见影：把任意一个 `/games/<slug>/` 文件夹直接压缩成 zip，丢进任何静态服务器甚至离线双击打开，它都能独立完整运行；同时在官网上我们给这 20 个本体页加上 `noindex, follow` 与指向 `/play/<slug>/` 的 `canonical`，既保证嵌入式 iframe 丝滑运行，又不让纯画布本体页与带原创攻略的详情页争抢搜索权重。',
        ],
      },
      {
        heading: '三、统一接口契约：window.GlintSDK 的七个核心钩子',
        paragraphs: [
          '第二条铁律是「业务代码只和统一抽象层对话」。全部 20 款游戏内部不出现任何具体广告商或平台的名字，只调用 `window.GlintSDK` 暴露的七个标准方法：',
          '1. `gameplayStart()` 与 `gameplayStop()`：在开局、暂停与结算瞬间通知宿主游戏节奏切换（海外多数 H5 平台审核必查这两条生命周期信号）；',
          '2. `happyTime()`：在破纪录、通关或触发大型连击时发出正向激励事件；',
          '3. `saveScore(score)` 与 `loadState(key)` / `saveState(key, data)`：默认读写带游戏前缀的 localStorage，未来对接平台云存档时只需在适配器里替换实现；',
          '4. `requestMidgameAd()` 与 `requestRewardedAd()`：统一返回 Promise 的异步钩子，用来衔接关卡间隙插屏或复活激励视频。',
          '在当前的 6688.lat 官网版本中，`requestMidgameAd` 与 `requestRewardedAd` 默认是纯空实现（No-op），直接返回完成结果、不发起任何网络请求，确保官网页面零广告脚本、加载速度拉满；而一旦未来准备向某个第三方平台提交 zip 包，只需把对应的 30 行平台适配器替换进 `glint-sdk.js`，20 款游戏的主代码一行都不用改。',
        ],
      },
      {
        heading: '四、一键批量打包与版本同步流水线',
        paragraphs: [
          '为了避免手工同步 20 个文件夹遗漏更新，我们在项目里配了两条轻量脚本：`sync-shared-sdk.mjs` 负责把共享 SDK 的任何改进一键分发到全部 20 个游戏目录，保证全站暂停、静音、双语与音效行为完全一致；`export-zips.mjs` 负责自动遍历全部 20 个目录，校验必需文件与许可证完整性后批量导出到 `dist-zips/` 目录，每个 zip 体积都在几十到两百多 KB 之间，远低于各大平台 25MB 的单包上限。一次开发、双端共享、随时打包分发，这就是个人开发者以小博大的工程底气。',
          '在实际验收打包产物时，我们还会重点对照三条上线红线：第一，随机解压三个独立包放进无外网的本地静态目录运行，确认画面、音效、最高分存取和双语切换完全脱离主站也能正常工作；第二，打开浏览器开发者工具的「网络」面板从开局玩到结算，核查是否存在任何返回错误状态的丢失图片、音频或外链请求，确保提交到海外小游戏门户时不会因为资源路径写死根目录而被自动机审退回；第三，每次更新游戏核心逻辑后都同步重新导出压缩包并留存对应版本号，让官网在线版与渠道分发版始终保持同一套高质量体验。',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'Self-Contained Micro-Folders Keep Web Portals and Distribution Decoupled',
        paragraphs: [
          'Every game in Glint Arcade lives inside its own self-contained folder under /games/<slug>/ using purely relative paths, with zero external CDN dependencies and zero coupling to the surrounding Astro site shell. Each folder can be zipped and uploaded to third-party HTML5 game portals at any time.',
        ],
      },
      {
        heading: 'Seven Clean Hooks in window.GlintSDK',
        paragraphs: [
          'All 20 games talk exclusively to window.GlintSDK—calling gameplayStart(), gameplayStop(), happyTime(), saveScore(), loadState()/saveState(), and async stubs requestMidgameAd() and requestRewardedAd(). On 6688.lat those ad hooks resolve as clean no-ops so the site stays fast and ad-free during review; when packaging for external networks, swapping one thin adapter file updates all 20 games without touching gameplay code.',
        ],
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
