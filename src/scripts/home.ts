const grid = document.querySelector<HTMLElement>('#all-games-grid')!;
const search = document.querySelector<HTMLInputElement>('#global-search')!;
const sort = document.querySelector<HTMLSelectElement>('#library-sort')!;
const cards = [...grid.querySelectorAll<HTMLElement>('[data-game-card]')];
const filters = [...document.querySelectorAll<HTMLButtonElement>('[data-filter]')];
let filter = 'all';
search.value = new URLSearchParams(location.search).get('q') || '';

function applyFilters() {
  const query = search.value.trim().toLocaleLowerCase();
  let visible = 0;
  const sorted = sort.value === 'title'
    ? [...cards].sort((a, b) => {
      const key = document.documentElement.dataset.lang === 'en' ? 'titleEn' : 'titleZh';
      return (a.dataset[key] || '').localeCompare(b.dataset[key] || '', document.documentElement.lang);
    })
    : cards;
  sorted.forEach((card) => {
    const genreMatch = filter === 'all' || (filter === 'featured' ? card.dataset.featured === 'true' : filter.split(',').includes(card.dataset.category || ''));
    card.hidden = !(genreMatch && (!query || card.dataset.search?.includes(query)));
    if (!card.hidden) visible++;
    grid.append(card);
  });
  document.querySelector('#search-count')!.textContent = `${visible} / ${cards.length}`;
  document.querySelector<HTMLElement>('#search-empty')!.hidden = visible > 0;
  for (const id of ['featured-section', 'spotlight-section']) {
    document.getElementById(id)!.hidden = Boolean(query);
  }
  const url = new URL(location.href);
  if (query) url.searchParams.set('q', search.value.trim());
  else url.searchParams.delete('q');
  try { history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`); } catch {}
}

filters.forEach((button) => button.addEventListener('click', () => {
  filter = button.dataset.filter || 'all';
  filters.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
  applyFilters();
}));
sort.addEventListener('change', applyFilters);
document.addEventListener('glint-search', applyFilters);
document.querySelector('#reset-search')?.addEventListener('click', () => {
  search.value = '';
  filter = 'all';
  sort.value = 'default';
  filters.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === 'all')));
  applyFilters();
});
function updateLanguage() {
  const lang = document.documentElement.dataset.lang === 'en' ? 'en' : 'zh';
  [...sort.options].forEach((option) => { option.textContent = option.dataset[lang] || ''; });
  applyFilters();
}
document.addEventListener('glint-language', updateLanguage);
updateLanguage();

const slides = [...document.querySelectorAll<HTMLElement>('[data-slide]')];
const dots = [...document.querySelectorAll<HTMLButtonElement>('[data-spotlight]')];
let slide = 0;
function showSlide(index: number) {
  slide = (index + slides.length) % slides.length;
  slides.forEach((item, i) => { item.hidden = i !== slide; });
  dots.forEach((dot, i) => dot.setAttribute('aria-pressed', String(i === slide)));
}
dots.forEach((dot, i) => dot.addEventListener('click', () => showSlide(i)));
document.querySelector('#spotlight-prev')?.addEventListener('click', () => showSlide(slide - 1));
document.querySelector('#spotlight-next')?.addEventListener('click', () => showSlide(slide + 1));

const row = document.querySelector<HTMLElement>('#featured-row')!;
const previous = document.querySelector<HTMLButtonElement>('#shelf-prev')!;
const next = document.querySelector<HTMLButtonElement>('#shelf-next')!;
function updateShelf() {
  previous.disabled = row.scrollLeft <= 2;
  next.disabled = row.scrollLeft + row.clientWidth >= row.scrollWidth - 2;
}
function scrollShelf(direction: number) {
  row.scrollBy({ left: direction * Math.max(241, row.clientWidth * .8), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
}
previous.addEventListener('click', () => scrollShelf(-1));
next.addEventListener('click', () => scrollShelf(1));
row.addEventListener('scroll', updateShelf, { passive: true });
new ResizeObserver(updateShelf).observe(row);
updateShelf();

function updateActivity() {
  const entries = [...document.querySelectorAll<HTMLElement>('[data-activity-slug]')];
  const known = entries.map((entry) => entry.dataset.activitySlug!);
  let recent: string[] = [];
  try {
    const stored: unknown = JSON.parse(localStorage.getItem('glint_arcade_v1_recent') || '[]');
    if (Array.isArray(stored)) recent = [...new Set(stored.filter((s): s is string => typeof s === 'string' && known.includes(s)))].slice(0, 3);
  } catch {}
  const active = recent.length ? recent : ['hex-fox-trap', 'sky-stack'];
  document.querySelectorAll<HTMLElement>('[data-quick-title]').forEach((el) => { el.hidden = recent.length > 0; });
  document.querySelectorAll<HTMLElement>('[data-recent-title]').forEach((el) => { el.hidden = recent.length === 0; });
  entries.forEach((entry) => {
    const slug = entry.dataset.activitySlug!;
    entry.hidden = !active.includes(slug);
    if (entry.hidden) return;
    entry.style.order = String(active.indexOf(slug));
    let score = 0;
    try { score = Number(localStorage.getItem(`glint_arcade_v1_best_${slug}`) || 0); } catch {}
    entry.querySelector('[data-best-score]')!.textContent = String(Number.isFinite(score) ? Math.max(0, Math.floor(score)) : 0);
    entry.querySelector<HTMLElement>('[data-best-caption]')!.hidden = !recent.length;
    entry.querySelector<HTMLElement>('[data-starter-caption]')!.hidden = Boolean(recent.length);
  });
}
window.addEventListener('pageshow', updateActivity);
window.addEventListener('storage', updateActivity);
updateActivity();
