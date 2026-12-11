import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const distDir = path.resolve(process.argv[2] || 'dist');
const gamesDir = path.join(distDir, 'games');
const EXPECTED_SLUGS = [
  'hex-fox-trap', 'void-grid', 'fair-sweeper', 'prism-orb', 'amber-merge',
  'orbit-drop', 'relic-match', 'blade-leap', 'sky-stack', 'solstice-dash',
  'nova-raid', 'aegis-line', 'bastion-grid', 'glacier-roll', 'prism-breaker',
  'emerald-solitaire', 'spire-cards', 'glyph-memory', 'lexi-grid', 'alpha-guess',
];

const errors = [];
const stats = { pagesChecked: 0, linksChecked: 0, gamesChecked: 0, maxFileBytes: 0 };

function walk(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

// 1. Check ads.txt, robots.txt, sitemap.xml
const adsPath = path.join(distDir, 'ads.txt');
if (!fs.existsSync(adsPath)) errors.push('Missing dist/ads.txt');
else {
  const ads = fs.readFileSync(adsPath, 'utf8').trim();
  const expectedAds = 'google.com, pub-2393182529856770, DIRECT, f08c47fec0942fa0';
  if (ads !== expectedAds) errors.push(`ads.txt mismatch: got "${ads}"`);
}
for (const f of ['robots.txt', 'sitemap.xml', 'sitemap-index.xml']) {
  if (!fs.existsSync(path.join(distDir, f))) errors.push(`Missing dist/${f}`);
}

// 2. Check all 20 games
for (const slug of EXPECTED_SLUGS) {
  const gDir = path.join(gamesDir, slug);
  const idx = path.join(gDir, 'index.html');
  const sdk = path.join(gDir, 'glint-sdk.js');
  const lic = path.join(gDir, 'LICENSE-ORIGINAL.txt');
  if (!fs.existsSync(idx)) { errors.push(`Missing game index.html: ${slug}`); continue; }
  if (!fs.existsSync(sdk)) errors.push(`Missing game glint-sdk.js: ${slug}`);
  if (!fs.existsSync(lic)) errors.push(`Missing game LICENSE-ORIGINAL.txt: ${slug}`);

  const html = fs.readFileSync(idx, 'utf8');
  if (!html.includes('glint-sdk.js')) errors.push(`Game ${slug} does not reference glint-sdk.js`);
  if (/src=["']https?:\/\//i.test(html) || /href=["']https?:\/\/[^"']+\.(css|js)/i.test(html)) {
    errors.push(`Game ${slug} has external CDN script/css link`);
  }

  // Syntax check inline <script> blocks
  const scriptRe = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  let scriptCount = 0;
  while ((m = scriptRe.exec(html)) !== null) {
    scriptCount++;
    try {
      new vm.Script(m[1], { filename: `${slug}/index.html#script${scriptCount}` });
    } catch (e) {
      errors.push(`JS syntax error in ${slug}: ${e.message}`);
    }
  }
  // Check standalone .js files inside game dir
  for (const f of fs.readdirSync(gDir)) {
    if (f.endsWith('.js')) {
      try {
        new vm.Script(fs.readFileSync(path.join(gDir, f), 'utf8'), { filename: `${slug}/${f}` });
      } catch (e) {
        errors.push(`JS syntax error in ${slug}/${f}: ${e.message}`);
      }
    }
  }
  stats.gamesChecked++;
}

// 3. Check all generated site HTML pages (exclude games/)
const allFiles = walk(distDir);
for (const file of allFiles) {
  const sz = fs.statSync(file).size;
  if (sz > stats.maxFileBytes) stats.maxFileBytes = sz;
  if (sz > 25 * 1024 * 1024) errors.push(`File exceeds 25MB Cloudflare Pages limit: ${file}`);

  if (!file.endsWith('.html')) continue;
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  if (rel.startsWith('games/')) continue;

  const html = fs.readFileSync(file, 'utf8');
  stats.pagesChecked++;

  // AdSense meta check & ZERO ad scripts check
  if (!html.includes('<meta name="google-adsense-account" content="ca-pub-2393182529856770">')) {
    errors.push(`Missing AdSense meta in ${rel}`);
  }
  if (/adsbygoogle|pagead2\.googlesyndication\.com/i.test(html)) {
    errors.push(`Forbidden ad script detected in ${rel}`);
  }

  // Check game play page text length & VideoGame schema
  if (rel.startsWith('play/') && rel.endsWith('/index.html')) {
    if (!html.includes('"@type":"VideoGame"')) {
      errors.push(`Missing VideoGame schema in ${rel}`);
    }
    const zhChars = (html.match(/[\u4e00-\u9fff]/g) || []).length;
    if (zhChars < 350) {
      errors.push(`Play page ${rel} has too few Chinese characters (${zhChars})`);
    }
  }

  // Check internal links
  const hrefRe = /href=["'](\/[^"'#?]*)/g;
  let hm;
  while ((hm = hrefRe.exec(html)) !== null) {
    stats.linksChecked++;
    const target = hm[1];
    const clean = target.replace(/^\//, '');
    const candidates = [
      path.join(distDir, clean),
      path.join(distDir, clean, 'index.html'),
    ];
    if (!candidates.some((c) => fs.existsSync(c) && fs.statSync(c).isFile())) {
      errors.push(`Broken internal link "${target}" in ${rel}`);
    }
  }
}

console.log('Verification stats:', JSON.stringify(stats));
if (errors.length) {
  console.error(`FAILED with ${errors.length} issue(s):`);
  for (const err of errors) console.error(' -', err);
  process.exit(1);
} else {
  console.log('ALL CHECKS PASSED!');
}
