import { GAMES_PART_1 } from './games-part1';
import { GAMES_PART_2 } from './games-part2';

export interface UpstreamCredit {
  repoUrl: string;
  repoName: string;
  author: string;
  license: string;
  originalTitle: string;
  changesZh: string;
  changesEn: string;
}

export interface GameEntry {
  slug: string;
  titleZh: string;
  titleEn: string;
  taglineZh: string;
  taglineEn: string;
  category: string;
  difficultyZh: string;
  difficultyEn: string;
  featured: boolean;
  upstream: UpstreamCredit;
  introZh: string;
  introEn: string;
  gameplayZh: string[];
  gameplayEn: string[];
  controlsZh: string;
  controlsEn: string;
  tipsZh: string[];
  tipsEn: string[];
  changelogZh: string[];
}

export const GAMES: GameEntry[] = [...GAMES_PART_1, ...GAMES_PART_2];

export function getGame(slug: string): GameEntry | undefined {
  return GAMES.find((g) => g.slug === slug);
}

export function getGamesByCategory(category: string): GameEntry[] {
  return GAMES.filter((g) => g.category === category);
}
