export interface CategoryMeta {
  slug: string;
  nameZh: string;
  nameEn: string;
  icon: string;
  descZh: string;
  descEn: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: 'puzzle',
    nameZh: '休闲益智',
    nameEn: 'Puzzle',
    icon: '🧩',
    descZh: '烧脑围堵、逻辑排雷、空间消解与几何弹射，随时随地锻炼思维。',
    descEn: 'Hex traps, logic sweepers, spatial chain puzzles, and tactical orb shatters.',
  },
  {
    slug: 'merge',
    nameZh: '合成消除',
    nameEn: 'Merge & Match',
    icon: '✨',
    descZh: '数字滑块、物理星体合成与宝石三消，解压又极具连击爽感。',
    descEn: 'Number sliders, physics planet merging, and cascading relic match-3 action.',
  },
  {
    slug: 'runner',
    nameZh: '跑酷动作',
    nameEn: 'Runner & Action',
    icon: '⚡',
    descZh: '单指跃刃、云巅叠塔与昼夜疾跑，考验瞬间节奏与反应力。',
    descEn: 'One-finger platform leaps, sky-high tower stacking, and day-night endless runners.',
  },
  {
    slug: 'shooter',
    nameZh: '射击塔防',
    nameEn: 'Shooter & Defense',
    icon: '🚀',
    descZh: '全向星环弹幕、划屏光盾防线与自由布阵塔防，攻防策略拉满。',
    descEn: '360-degree space shooters, swipe-to-shield defense, and open-maze tower defense.',
  },
  {
    slug: 'physics',
    nameZh: '物理球类',
    nameEn: 'Physics & Arcade',
    icon: '🎱',
    descZh: '3D 冰川极速滚球与经典物理弹砖，感受流畅碰撞与速度反馈。',
    descEn: '3D downhill snowball dodging and multi-ball prism brick breaking.',
  },
  {
    slug: 'card',
    nameZh: '卡牌棋牌',
    nameEn: 'Cards & Board',
    icon: '🃏',
    descZh: '翡翠纸牌接龙、肉鸽卡牌爬塔与星空符文记忆翻牌，耐玩经典。',
    descEn: 'Classic Klondike solitaire, roguelike deck-building spire runs, and rune memory.',
  },
  {
    slug: 'word',
    nameZh: '文字语言',
    nameEn: 'Word & Logic',
    icon: '🔤',
    descZh: '网格划词寻踪与字典序二分猜词，寓教于乐的轻文字挑战。',
    descEn: 'Multi-theme word search grids and alphabetical binary-search word deduction.',
  },
];

export function getCategory(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
