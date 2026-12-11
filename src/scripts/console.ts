const root = document.documentElement;
const search = document.querySelector<HTMLInputElement>('#global-search');
const form = document.querySelector<HTMLFormElement>('#global-search-form');
const searchToggle = document.querySelector<HTMLButtonElement>('#search-toggle');
const header = document.querySelector<HTMLElement>('.site-header');

function openSearch(open = true) {
  header?.classList.toggle('search-open', open);
  searchToggle?.setAttribute('aria-expanded', String(open));
  if (open) search?.focus();
}

document.querySelector('#lang-toggle')?.addEventListener('click', () => {
  const lang = root.dataset.lang === 'en' ? 'zh' : 'en';
  root.dataset.lang = lang;
  root.lang = lang === 'en' ? 'en' : 'zh-CN';
  try { localStorage.setItem('glint_lang', lang); } catch {}
  document.querySelectorAll<HTMLIFrameElement>('iframe[data-glint-game]').forEach((frame) => {
    try { frame.contentWindow?.postMessage({ type: 'glint-set-lang', lang }, location.origin); } catch {}
  });
  document.dispatchEvent(new CustomEvent('glint-language'));
});

document.querySelector('#theme-toggle')?.addEventListener('click', () => {
  const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = theme;
  try { localStorage.setItem('glint_theme', theme); } catch {}
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#e7e3d8' : '#101216');
});

searchToggle?.addEventListener('click', () => openSearch(!header?.classList.contains('search-open')));
search?.addEventListener('input', () => document.dispatchEvent(new CustomEvent('glint-search')));
form?.addEventListener('submit', (event) => {
  if (!document.querySelector('#all-games-grid')) return;
  event.preventDefault();
  document.dispatchEvent(new CustomEvent('glint-search'));
  document.querySelector('#all-games')?.scrollIntoView({ behavior: motionBehavior(), block: 'start' });
});

const random = document.querySelector<HTMLAnchorElement>('#random-game');
random?.addEventListener('click', (event) => {
  event.preventDefault();
  const slugs: string[] = JSON.parse(random.dataset.slugs || '[]');
  if (slugs.length) location.href = `/play/${slugs[Math.floor(Math.random() * slugs.length)]}/`;
});

function motionBehavior(): ScrollBehavior {
  return matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
}

document.addEventListener('keydown', (event) => {
  const target = event.target as HTMLElement;
  if (target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])') || event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
  if (event.key === '/') {
    event.preventDefault();
    openSearch();
    return;
  }
  if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
  const current = target.closest<HTMLElement>('.game-grid .game-card, .console-row .game-card');
  if (!current) return;
  const rect = current.getBoundingClientRect();
  const horizontal = event.key === 'ArrowLeft' || event.key === 'ArrowRight';
  const sign = event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 1;
  const candidates = [...document.querySelectorAll<HTMLElement>('.game-grid .game-card, .console-row .game-card')]
    .filter((tile) => tile !== current && tile.getClientRects().length)
    .map((tile) => {
      const r = tile.getBoundingClientRect();
      const dx = r.x + r.width / 2 - rect.x - rect.width / 2;
      const dy = r.y + r.height / 2 - rect.y - rect.height / 2;
      const forward = (horizontal ? dx : dy) * sign;
      const cross = Math.abs(horizontal ? dy : dx);
      return { tile, forward, cross, distance: forward + cross * 3 };
    })
    .filter((item) => item.forward > 10 && (!horizontal || item.cross < rect.height / 2))
    .sort((a, b) => a.distance - b.distance);
  if (candidates[0]) {
    event.preventDefault();
    candidates[0].tile.focus({ preventScroll: true });
    candidates[0].tile.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: motionBehavior() });
  }
});

if (search) {
  search.value = new URLSearchParams(location.search).get('q') || '';
  if (search.value && matchMedia('(max-width: 767px)').matches) {
    header?.classList.add('search-open');
    searchToggle?.setAttribute('aria-expanded', 'true');
  }
}
