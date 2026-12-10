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
        heading: '为什么桌面代码搬到手机上常常不好玩？',
        paragraphs: [
          '早期的 HTML5 Canvas 开源项目大多诞生于桌面浏览器时代，操作逻辑高度依赖键盘方向键、右键菜单或精准鼠标悬停。如果直接把这类网页塞进手机 iframe，玩家立刻会遇到三个痛点：第一，手指一滑就把整个网页上下拉动了；第二，点击目标太小，尤其在扫雷、象棋或网格寻词里频频点歪；第三，手指按在屏幕上会直接遮住主角或挡板。',
          '因此在启动 Glint Arcade（微光游乐场）之初，我们就把「手机单手能顺畅玩」设为和玩法本身同等重要的底线。每一款游戏在改造时都必须经过 360px 窄屏与 1280px 宽屏两套交互验收。',
        ],
      },
      {
        heading: '四项核心触控改造准则',
        paragraphs: [
          '第一是彻底隔离手势滚动。在所有画布与可滑屏棋盘上显式声明 touch-action: none，并统一接入 Pointer Events，确保在《琥珀合数》滑动合并或《光盾防线》划屏布盾时，浏览器不会误触发下拉刷新或左右翻页。',
          '第二是「防遮挡」映射。像《棱镜弹砖》这类高速弹球游戏，我们把触控响应区扩大到整个下半屏，手指只需在挡板下方区域左右微移，挡板就能 1:1 丝滑跟手，完全不会挡住弹球反弹瞬间。',
          '第三是把右键和快捷键翻译成显式模式开关。例如在《公平排雷》底部放置了醒目的「挖开 / 插旗」切换大按钮，并保留长按插旗作为快捷方式；在《星环突袭》里则用左手虚拟摇杆配合一键「自动瞄准」，让原本需要双手键鼠配合的弹幕射击在手机上同样酣畅淋漓。',
          '第四是高对比与大触控区。所有顶栏暂停、静音、语言切换与游戏内交互按钮都保持不小于 44 像素的点击热区，并采用深靛蓝配琥珀金的高对比度配色，让长时间游玩或视力偏弱的玩家也能轻松分辨关键信息。',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'Bridging Desktop Heritage and Mobile Play',
        paragraphs: [
          'Many beloved open-source HTML5 games were originally crafted around keyboards, hover states, and right-click shortcuts. Simply embedding them on a mobile viewport leads to accidental page scrolling, cramped tap targets, and thumbs covering the player avatar.',
          'Across Glint Arcade, we standardized touch-action locking, offset touch tracking for paddle games like Prism Breaker, explicit Dig/Flag switches for Fair Sweeper, and optional Auto-Aim paired with a virtual thumbstick for Nova Raid—ensuring every title feels native on phones as well as desktops.',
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
    summaryZh: '总在 1024 前功亏一篑？掌握单角锚定、蛇形递减链以及 3 次时光撤回的最佳使用时机，帮你稳步突破 2048 甚至冲击 4096。',
    summaryEn: 'Master corner anchoring, monotonic snake chains, and tactical Undo usage to consistently pass 2048 and climb toward 4096.',
    relatedGames: ['amber-merge', 'orbit-drop'],
    sectionsZh: [
      {
        heading: '核心铁律：永远守住你的「王者角落」',
        paragraphs: [
          '很多新手玩数字合成类游戏时，习惯看到哪里能合并就往哪边滑，结果全场大数四处乱跑，中间夹满零散的 2 和 4，很快就把棋盘堵死。真正能稳定突破 2048 的玩家，几乎都在贯彻同一条原则——角落锚定法则。',
          '具体做法非常简单：开局就选定一个顺手的角落（推荐左下角），把你全场最大的数字永远压在这个位置。接下来 90% 的操作只使用「下」「左」「右」三个方向，绝不轻易向上滑动，因为一旦把底行整体拉起，新随机刷出的 2 钻进左下角，整局结构就会瞬间崩盘。',
        ],
      },
      {
        heading: '打造多米诺骨牌式的蛇形递减链',
        paragraphs: [
          '守住角落只是第一步，更重要的是把最底行按「从左到右严格递减」排好，例如 512 → 256 → 128 → 64，同时在最右侧一列向上接续 32 → 16 → 8。当你凑出一个新的 64 落到右下角时，只需向左一滑，就会像推倒多米诺骨牌一样连续合并成 128、256、512 乃至 1024，一次性清出大片空位！',
          '此外，保持底行始终「满 4 格」非常关键：只有底行填满且不可合并时，你向右滑动才不会把左下角的大数顺带拖走。如果底行还没填满，尽量先通过向下和向左微调把底行补齐。',
        ],
      },
      {
        heading: '善用《琥珀合数》的 3 次撤回与 5×5 模式',
        paragraphs: [
          '在《琥珀合数》里，每局拥有 3 次宝贵的「撤回」道具。不要在前期随便浪费，把它留给「被迫向上滑却不幸在角落刷出 2」或「误滑方向拆散主链」的生死瞬间。如果你想体验更爽快的超大数字连合，也可以切换到 5×5 宏大模式——多出一行一列让容错率更高，更容易一路冲向 8192 甚至 16384。',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'Anchor One Corner and Build a Snake Chain',
        paragraphs: [
          'Pick one corner—bottom-left works great—and keep your largest tile locked there by sticking almost exclusively to Down, Left, and Right swipes. Arrange the bottom row in descending order (512-256-128-64) so every new merge cascades like dominoes.',
          'Keep your 3 Undo tokens in Amber Merge for late-game emergencies where an unwanted spawn sneaks into your anchor corner.',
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
    summaryZh: '学会最常用的 4 种扫雷数字定式，配合公平排雷的无猜局保护与和弦展开操作，让你的 16×16 专家盘通关率翻倍。',
    summaryEn: 'Learn the core Minesweeper logical patterns and chord-reveal rhythm to clear 16×16 Expert boards reliably.',
    relatedGames: ['fair-sweeper', 'hex-fox-trap', 'void-grid'],
    sectionsZh: [
      {
        heading: '为什么高手排雷几乎不用逐格计算？',
        paragraphs: [
          '初学者玩扫雷往往一个格子一个格子地数周围有几颗雷，不仅慢还容易看花眼。实际上，绝大多数边界局面都可以归结为几种高频数字组合，记住它们就能瞬间条件反射式标雷。',
          '最经典的是「1-2-1 定式」：当一条平直边界上并排出现 1、2、1 且外侧只有一排未翻开格子时，两个 1 正对的外侧必然各藏 1 颗雷，中间 2 正对的外侧必然安全。原因很简单——若中间是雷，那么两侧的 1 就都已满足，导致中间的 2 凑不够两颗雷，产生矛盾。',
        ],
      },
      {
        heading: '减法思维：把复杂数字拆成熟悉定式',
        paragraphs: [
          '很多时候棋盘上出现的并不是干净的 1-2-1，而是 2-3-2 或 1-3-2。此时只要先扣除已经插好旗的雷数（比如某个 3 旁边已经标了 1 颗雷，它实际就等价于「有效数字 2」），你会惊喜地发现绝大多数看似无从下手的 2-3-2 立刻化简成了 1-2-1！',
          '另一个高频组合是「1-2-2-1」：沿边界排开时，两颗雷一定分别紧贴两个 2 的外侧，而两个 1 的外侧全部安全。另外在直角转角处出现 1 时，若两个外侧边只包住一个公共角落格，结合相邻数字的差值通常能直接确定唯一雷位。',
        ],
      },
      {
        heading: '和弦快开与无猜局公平机制',
        paragraphs: [
          '在《公平排雷》中，当你为某个数字周围插满对应数量的红旗后，直接点击该数字即可一次性翻开周围其余所有安全格，既省时间又避免手误点歪。而在面对数学上确实无法唯一推导的孤立猜局时，游戏的公平保护规则会尽量避免无意义的运气暴毙，让你把每一局的胜负真正握在逻辑手中。',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'Recognize Patterns by Subtracting Flagged Mines',
        paragraphs: [
          'Once you mentally subtract already-flagged mines from neighboring clues, scary clusters like 2-3-2 collapse cleanly into classic 1-2-1 and 1-2-2-1 edge formulas. Pair pattern recognition with chord-clicking satisfied numbers to double your clearing speed.',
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
    summaryZh: '开源不等于无版权。本文完整分享我们在筛选 MIT 仓库、排查隐藏素材风险、保留原 LICENSE、统一视觉语言与实质玩法升级上的全部工程实践。',
    summaryEn: 'Our strict license-verification checklist, third-party asset replacement workflow, and design system for transforming 20 MIT games.',
    relatedGames: ['orbit-drop', 'prism-breaker', 'sky-stack'],
    sectionsZh: [
      {
        heading: '第一步不是写代码，而是逐仓审计许可证与素材',
        paragraphs: [
          '许多开发者在二次开发开源游戏时容易踩进两个大坑：第一，只看 GitHub 仓库主页有代码，却没检查是否包含正式的 LICENSE 文件；第二，以为代码是 MIT，仓库里的图片、字体和音乐就一定也能商用。',
          '在筹备 Glint Arcade 时，我们逐一核查了数十个候选仓库的真实许可文本，并排查了 README 里的第三方素材鸣谢。例如某款经典的打砖块仓库虽然代码是 MIT，但自带音效采用了禁止修改的 CC BY-ND 2.0 协议；某款物理水果合成仓库的图片由外部画师单独绘制；还有某款节奏游戏夹带了动漫版权配乐。遇到带版权音乐的直接放弃，遇到仅个别素材许可不明的，则在改造时彻底删除原外部图片与音频，改用纯 Canvas 矢量绘制和 WebAudio 程序合成音效。',
        ],
      },
      {
        heading: '怎样让二次开发真正具备「原创价值」？',
        paragraphs: [
          '简单换个标题或改个背景色既对不起玩家，也难以满足现代搜索引擎和广告平台对高质量原创内容的期待。我们为站内全部 20 款游戏制定了统一的改造标准：全部重命名并重绘封面图标；统一深空靛蓝、琥珀金与翡翠青 Studio 视觉语言；每款至少增加一处以上实质玩法改进（例如《云巅叠塔》的高空侧风、《琥珀合数》的 5×5 与撤回、《星体合落》的引力震荡、《星环突袭》的周期 Boss 与自动瞄准）；全部接入中英双语、本地最高分存档、暂停与静音控制。',
          '同时，我们在每款游戏的独立目录内都完整保留了原仓库的 LICENSE-ORIGINAL.txt，并在全站「开源致谢」页面逐条列明原作者、原仓库链接与改动清单，让每一份开源贡献都得到应有的尊重。',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'Code Licenses Do Not Automatically Cover Art & Audio',
        paragraphs: [
          'Before writing a line of gameplay code, we audited every upstream repository for explicit MIT LICENSE files and hidden third-party media restrictions. Any unclear sprites or CC BY-ND audio clips were stripped completely and replaced with crisp procedural Canvas art and WebAudio SFX, while every original MIT license file remains intact inside each game folder and listed on our Credits page.',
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
    summaryZh: '自由布阵塔防的胜负一半取决于火力，另一半取决于几何学！掌握 S 型折返迷宫、寒冰弯道交叉火力与经济节奏，轻松守住后期重甲波次。',
    summaryEn: 'Win open-maze tower defense with geometry: build S-curve labyrinths, frost-mortar killboxes, and smart wave timing.',
    relatedGames: ['bastion-grid', 'aegis-line', 'nova-raid'],
    sectionsZh: [
      {
        heading: '塔防里的隐藏乘数：路径长度就是免费伤害',
        paragraphs: [
          '在《霓虹防塔》这类自由迷宫式塔防中，每座炮塔不仅提供秒伤，更是一块改变敌军行进路线的砖石。假设敌军直线穿过战场只需要 8 秒，你花同样金币升级一座高攻炮塔可能只提高 40% 输出；但如果你用几座最便宜的脉冲炮把路线折成 S 型走廊，让敌军走上 24 秒，相当于全场所有炮塔的输出直接凭空翻了三倍！',
          '因为系统内置了 BFS 防堵路校验，你永远不用担心把出口彻底封死——只需留出 1 格宽的蛇形通道，就能在完全合法的前提下最大化路线折返次数。',
        ],
      },
      {
        heading: '四类炮塔的黄金组合站位',
        paragraphs: [
          '第一阶段（第 1–5 波）：只建基础脉冲炮勾勒迷宫骨架，顺手利用「提前召唤下一波」赚取前期滚雪球利息金币。',
          '第二阶段（第 6–12 波）：在迷宫每个 180 度急转弯的内拐角放置一座「寒冰塔」。为什么是内拐角？因为敌军绕弯时会在该格周围停留最久，寒冰减速光环能同时覆盖进弯与出弯两段通道！紧挨着寒冰塔建一座「溅射迫击炮」，减速抱团的敌群会吃满范围爆炸伤害。',
          '第三阶段（第 13 波以后）：当高血量装甲单位登场时，把关键交叉点上的脉冲炮逐一升至满级，并在长直通道旁部署「激光塔」负责精准收割残血与精英怪。',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'Path Length Is Your Best Damage Multiplier',
        paragraphs: [
          'Use affordable Pulse turrets early to weave an S-curve maze that triples enemy travel time. Anchor Frost Spires on inner hairpin corners alongside Nova Mortars for overlapping slow-and-splash killboxes, then layer upgraded Rail Lasers for armored late waves.',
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
    summaryZh: '纸牌接龙绝不只是碰运气。从翻牌优先级、空列管理到回收堆平衡，掌握五个实战习惯，让你在翻 1 张与翻 3 张模式下都游刃有余。',
    summaryEn: 'Raise your Klondike Solitaire win rate with five practical habits covering hidden-card priority, empty columns, and foundation timing.',
    relatedGames: ['emerald-solitaire', 'spire-cards', 'glyph-memory'],
    sectionsZh: [
      {
        heading: '习惯一：先看牌阵内部，再碰左上角发牌堆',
        paragraphs: [
          '许多玩家拿到新局后喜欢第一时间狂点发牌堆，殊不知这样常常会错过牌阵本身就能直接翻开暗牌的绝佳机会。在《翡翠接龙》里，每一步的最高优先级永远是「揭开一张未知暗牌」，尤其是右侧第 6、第 7 列这种叠着五六张暗牌的深列，越早把隐藏牌面暴露出来，全局选择空间就越大。',
        ],
      },
      {
        heading: '习惯二：没有 K 绝不轻易清出空列',
        paragraphs: [
          '根据克朗代克规则，空列只能放置 K 或以 K 打头的顺子。如果你手头没有现成的 K，把某列全部挪空不仅腾不出中转空间，反而少了一个挂牌落脚点。因此在移动能清空整列的牌之前，先确认场上或弃牌堆里有没有可立即入驻的 K，并且尽量选择与你待翻暗牌花色互补的 K（红 K 或黑 K）。',
        ],
      },
      {
        heading: '习惯三：A 和 2 立刻回收，中点数牌保持红黑平衡',
        paragraphs: [
          'A 和 2 在牌阵里几乎没有充当垫脚石的价值，见到就可以放心直接送进右上角回收堆。但到了 4、5、6、7 这些中段点数时，切忌把红色花色一口气推到 8 而黑色还停留在 2——一旦黑色 6 找不到红色 7 来过渡，整列就会卡死。保持四门花色回收进度大致同步，并用好「撤回」和「提示」功能，你的胜率会肉眼可见地跃升。',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'Expose Hidden Cards Before Cycling the Stock',
        paragraphs: [
          'Prioritize moves that flip face-down cards in the deepest right-hand columns, avoid vacating a column without a ready King, and keep your four suit foundations progressing at an even pace so mid-rank cards remain available as tableau bridges.',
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
    summaryZh: '省去数兆 MP3/WAV 加载、彻底告别音频版权雷区！拆解 GlintSDK 如何用不到 50 行代码实时合成清脆的跳跃、合并、消除与胜利音效。',
    summaryEn: 'How GlintSDK synthesizes crisp taps, merges, lasers, and victory arpeggios in under 50 lines of Web Audio code with zero copyright risk.',
    relatedGames: ['prism-breaker', 'orbit-drop', 'solstice-dash'],
    sectionsZh: [
      {
        heading: '为什么轻量 H5 小游戏越来越青睐程序化合成音效？',
        paragraphs: [
          '传统网页小游戏往往要打包十几段 MP3 或 WAV 音效，带来三个隐患：第一，增加首屏网络请求与包体体积，拖慢移动网络下的加载速度；第二，iOS Safari 对多路 HTMLAudio 并发播放支持不佳，连消时经常卡顿或丢音；第三，免费音效站的授权协议五花八门（例如 CC BY-ND 禁止修改、CC BY-NC 禁止商用），稍不留意就会埋下版权隐患。',
          '使用浏览器原生的 Web Audio API 直接通过振荡器（OscillatorNode）和包络增益（GainNode）实时合成声音，上述三个问题可以一次性根治：体积近乎为零、并发零延迟、且 100% 属于代码原创产物。',
        ],
      },
      {
        heading: '好听不刺耳的三个微调技巧',
        paragraphs: [
          '第一，永远不要直接硬开关音量，用 exponentialRampToValueAtTime 加上 10 毫秒淡入和自然指数衰减，可以彻底消除数字爆音（Click/Pop）。',
          '第二，为不同反馈挑选合适的波形：点击和合并用温润的三角波（triangle）或正弦波（sine），激光和碰撞用更有冲击力的锯齿波（sawtooth）配合快速的频率下滑（例如 760Hz 在 80 毫秒内滑落到 220Hz）。',
          '第三，把胜利或高连击音效做成五声音阶或大三和弦琶音（如 C5→E5→G5→C6），玩家在《棱镜弹砖》或《秘境三消》触发多连消时，音高逐级上扬的心理正反馈甚至比画面本身更让人着迷。',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'Instant Playback, Zero Bundle Bloat, Zero Licensing Risk',
        paragraphs: [
          'Using OscillatorNode and GainNode envelopes in the browser Web Audio API eliminates megabytes of audio downloads and third-party audio licensing headaches. Exponential volume decay prevents clicks, while frequency sweeps and major-chord arpeggios deliver punchy arcade juice.',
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
    summaryZh: '既要部署在自有静态网站通过审核，又计划未来上架海外各大 H5 聚合平台？聊聊我们如何通过统一的 GlintSDK 与独立目录打包实现零耦合切换。',
    summaryEn: 'How our decoupled GlintSDK adapter and self-contained game folders let every title run ad-free on our site while staying zip-ready for major portals.',
    relatedGames: ['hex-fox-trap', 'relic-match', 'sky-stack'],
    sectionsZh: [
      {
        heading: '自有官网版与聚合平台版的架构冲突',
        paragraphs: [
          '很多独立小游戏开发者都会同时经营两条路线：一条是建设自己的官网作品集，保持界面干净整洁、加载迅速，并用来承接品牌流量与自有变现；另一条则是把每一款打磨好的 H5 游戏打成独立 zip 包，分发到 CrazyGames、GamePix、Y8、Playgama、Kongregate 或 Lagged 等全球小游戏门户。',
          '如果把某个平台的广告或存档 SDK 直接写死在游戏主循环里，那么换一个平台就得满代码找接口重改，甚至导致本地预览直接报错。',
        ],
      },
      {
        heading: '用统一接口层 + 相对路径自包含目录解耦',
        paragraphs: [
          '在 Glint Arcade 的工程结构里，全部 20 款游戏都各自存放在 `/games/<slug>/` 独立目录下，内部所有脚本与样式均只使用相对路径，不依赖主站框架的任何构建产物。',
          '所有游戏只与统一的 `window.GlintSDK` 对话：开局调用 `gameplayStart()`、结算调用 `gameplayStop()`、刷新纪录调用 `happyTime()`、本地读写走 `saveScore()` 与 `loadState()`，同时预留了 `requestMidgameAd()` 与 `requestRewardedAd()` 异步接口。在当前官网版本中，这两个广告钩子默认为空实现（不发起任何广告请求）；将来上架任意第三方 H5 平台时，只需替换该平台对应的适配器实现，再运行一键 zip 打包脚本，20 款游戏就能迅速完成多端分发。',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'Clean Separation Between Game Code and Distribution Portals',
        paragraphs: [
          'Every game in Glint Arcade lives inside its own self-contained folder using relative paths and communicates solely through window.GlintSDK. On our standalone portal, ad hooks resolve cleanly as no-ops; when exporting zips for external H5 distribution networks, only the thin adapter needs to be swapped.',
        ],
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
