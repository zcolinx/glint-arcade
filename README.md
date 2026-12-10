# Glint Arcade (微光游乐场)

Independent static HTML5 game portal hosted on Cloudflare Pages (`https://6688.lat`).

- **Framework**: Astro 5 (static output)
- **Games**: 20 remastered MIT-licensed HTML5 games under `public/games/<slug>/` (each self-contained with `glint-sdk.js` and verbatim `LICENSE-ORIGINAL.txt`)
- **Build**: `npm run build` (outputs to `dist/`)
- **Export Standalone Portal Zips**: `npm run export:zips` (outputs to `dist-zips/`)
- **Self-Check**: `node scripts/verify-site.mjs`
