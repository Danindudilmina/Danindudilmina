# QA Report

## Smart Sandi mapping correction: 29 November 2026

| Check | Result |
|---|---|
| `tsc --noEmit`, `next build` | Pass (17 static pages) |
| Automated suite: 14 URLs × 8 widths (incl. `/work/hutch-sales-analytics/`, `/work/karadana-dashboard/`), 61 internal URLs, axe WCAG 2.2 AA, mobile menu, skip link | **0 failures** |
| Search for "to be confirmed", "Supporting work", `/work/dashboards`, the old Smart Sandi entry | None found in site code or content |


## Product-reference update: 29 November 2026

| Check | Result |
|---|---|
| `npx tsc --noEmit`, `next build` | Pass (16 static pages) |
| Automated suite: 13 URLs × 8 widths, 60 internal URLs (incl. renamed covers and app icons), axe WCAG 2.2 AA, mobile menu, skip link | **0 failures** |
| Copy checks: em dashes, banned marketing words, old names (`hemas-care`, `hutch-payments`, `hutch-selfcare`, "Hemas Care" outside the CV note) | None found |
| New external links | 5 Google Play listings: 200. reloadpay.hutch.lk: intermittent (200 earlier; 502 or no response later) |


## Cover image review: 29 November 2026

| Check | Result |
|---|---|
| Collection reviewed together (contact sheet of all 12 covers) | Distinct industries read at a glance: telecom navy/orange, insurance red, healthcare teal, design-system multi-colour, tea green, materials sand, community network |
| Authenticity | No product UI, screenshots, device mockups, real data or AI imagery. Heroes captioned "Not a product screen" |
| Brand accuracy | Logos embedded from verified files; colours sampled from those logos; client colours only inside their own covers |
| Status shown in-image where it matters | Multi-brand "Initiative on hold", Reconnect "In progress", Buildora "Early stage" |
| Dimensions | Card 1600×1000 (8:5), hero 1920×1080 (16:9), OG 1200×630; 50% variants via `srcset` |
| Weight | Cards 10–55 KB, heroes 12–66 KB (WebP) |
| Defects fixed during review | Reconnect labels overlapping dots (moved to legend); Karadana label crossing the highlight line; dashboards composite missing the green half background; light covers blending into the page (hairline frame added) |
| Automated suite after integration | 0 failures (13 URLs × 8 widths, 58 internal URLs incl. all cover files, axe, menu, skip link) |


## Latest run: 29 November 2026 (after content corrections and the new multi-brand case study)

| Check | Result |
|---|---|
| Automated suite (`scripts/qa.mjs`): 13 URLs × 8 widths (375–1920), HTTP status, overflow, console errors, images, one `h1`, reveals; 30 internal links and assets; axe WCAG 2.2 AA at 390 and 1440; mobile menu keyboard flow; skip link | **0 failures** |
| Stale-wording search across `app/`, `components/`, `content/` for "modelled", "twelve/12 interviews", "of 12", "P# ·" | None found (only "12 solution ideas" and "8 to 12 interviews with real people" in the validation plan, both correct) |

Lighthouse 12.8.2 behind a gzip static server:

| Page | Mobile perf | Mobile LCP | Desktop perf | Desktop LCP | A11y / BP / SEO | CLS |
|---|---|---|---|---|---|---|
| `/` | 94 | 2.9 s | 100 | 0.6 s | 100 / 100 / 100 | 0 |
| `/work/multi-brand-design-system/` | 97 | 2.5 s | 100 | 0.5 s | 100 / 100 / 100 | 0 |
| `/work/message-hub/` | 96 | 2.7 s | 100 | 0.6 s | 100 / 100 / 100 | 0 |
| `/work/know-the-room/` | 94 | 2.9 s | 100 | 0.6 s | 100 / 100 / 100 | 0 |

The sections below record the first QA cycle (28 November 2026).

---

Date: 28 November 2026. Build: Next.js 16.4.6 static export (`out/`).
Every result below was produced by a command that actually ran. Nothing is reported as passed without being executed.

## 1. How to reproduce

```bash
npm ci
npm run build
npx serve@14.2.4 out -l 4173        # or any static server
BASE=http://localhost:4173 npm run test:e2e
```

`scripts/qa.mjs` writes `qa-output/report.json` and full-page screenshots (375 px and 1440 px) for every page.

## 2. Functional and responsive testing (automated, Playwright + Chromium)

Pages: `/`, `/work/`, `/about/`, 8 case studies, and a missing URL (expects the 404 page).
Widths: 375, 390, 430, 768, 1024, 1194, 1440, 1920.

| Check | Scope | Result |
|---|---|---|
| HTTP status (200, or 404 for the missing page) | 12 URLs × 8 widths | Pass |
| No horizontal overflow | 12 × 8 | Pass (after fixing a 12 px overflow on Know the Room at 1024 px) |
| No console errors or page errors | 12 × 8 | Pass |
| All images load (no broken `<img>`) | 12 × 8 | Pass |
| Exactly one `<h1>` per page | 12 × 8 | Pass |
| Scroll-reveal content becomes visible | 12 × 8 | Pass |
| Internal links and assets return 200 (pages, PDF, logos, images, OG images, favicon) | 32 URLs | Pass |
| Mobile menu: opens from keyboard, `aria-expanded`, focus moves in, focus trapped, Esc closes, focus returns to toggle, link navigates | 390 px | Pass (after fixing two defects, see §6) |
| Skip link is the first tab stop and moves focus to `#main` | 1440 px | Pass |
| Resume PDF downloads | `/resume/Danindu-Dilmina-Leewanage-CV.pdf` | Pass (200, 149 KB) |

Final run: **0 failures**.

## 3. Accessibility

Automated: axe-core 4.14 with tags `wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa`, at 390 px and 1440 px, all 12 URLs, reduced motion on.

| Result | Details |
|---|---|
| **0 violations** on final run | Defects found and fixed along the way: label-in-name mismatch on the wordmark link (2.5.3); cyan labels in diagram nodes overridden to grey by prose styles (1.4.3, real visual bug); source-link targets under 24 px (2.5.8) |
| Lighthouse accessibility | 100 on every page tested (mobile and desktop) |

Implemented, verified by design and the automated checks above: semantic landmarks, skip link, visible focus ring (2 px accent, 3 px offset), `aria-current` in nav and breadcrumbs, new-tab and PDF links announced to screen readers, copy-email result announced with `aria-live`, diagrams exposed as `role="img"` with text descriptions, alt text on every content image, `prefers-reduced-motion` removes all motion, touch targets at least 44 px for primary controls.

Colour contrast of tokens (computed): ink 16.9:1, ink-2 9.5:1, ink-3 6.0:1, accent 5.4:1 on paper; signal 7.8:1 and on-ink-2 6.9:1 on ink.

Not done: manual screen-reader testing (VoiceOver, NVDA, TalkBack). Automated tools catch roughly a third to a half of accessibility issues, so a manual pass is recommended.

## 4. Performance (Lighthouse 12.8.2, Chromium, local)

**Behind a gzip-compressing static server (`serve`), representative of real hosting:**

| Page | Mobile perf | LCP | FCP | TBT |
|---|---|---|---|---|
| `/` | 98 | 2.3 s | 0.9 s | 80 ms |
| `/work/know-the-room/` | 92 | 3.2 s | 0.9 s | 100 ms |

**Desktop preset (uncompressed server):** home 99, Message Hub 99, Know the Room 98, About 99. LCP 0.9 to 1.1 s. CLS 0 everywhere.

**Mobile preset on an uncompressed server** (`python -m http.server`) scored 79 to 81 (LCP about 5 s). Lighthouse attributed this to the missing text compression (507 KiB of potential savings). Production hosts such as Vercel, Netlify and Cloudflare Pages compress by default.

Best practices 100 and SEO 100 on every page tested.

Optimisations in place: static HTML, self-hosted variable fonts (3 files, `font-display: swap`, preloaded by `next/font`), responsive WebP images (720 and 1400 widths) with explicit width and height, lazy loading below the fold, eager loading with `fetchpriority=high` for the hero image, no animation library, no icon library.

## 5. External links

| Status from this environment | Links |
|---|---|
| 200 | Wikipedia (SMS hubbing, Hutch, Hemas Holdings), omobio.net, hemas.com, airtel.lk |
| Bot challenge (403/999) but verified in a real browser render | Behance profile and case study, Medium article, LinkedIn |
| 403 from this environment's proxy; account verified via GitHub API | github.com/DaninduDilmina99 |
| Not reachable from this environment (network policy); URLs taken from search results | apps.apple.com (Hutch app), lmd.lk (AIA+), dialog.lk, gsma.com (IR.75), pressreader.com |

**Action:** open the five unreachable citation links once in a normal browser before launch.

## 6. Defects found by testing and fixed

1. Mobile menu sheet was positioned inside the header (the header's `backdrop-filter` became the containing block for the fixed sheet), so the menu did not cover the screen. Moved the sheet outside `<header>`.
2. Focus trap excluded the Close button. Included it.
3. Diagram labels inside prose sections rendered grey on black (prose `p` selector overrode them). Scoped prose styles to direct children.
4. Wide figures overflowed at 1024 px. Limited the bleed to 1280 px and wider.
5. Wordmark `aria-label` did not contain its visible text. Removed the label.
6. Citation links under 24 px target height. Increased to 32 px.
7. Duplicate non-affiliation notices on the Know the Room page. Kept one.

## 7. Known issues and limitations

- **Airtel and Hemas logos are not shown.** Wikimedia rate-limited downloads (HTTP 429) and hemas.com failed (HTTP 502). Their names are shown as text. See `ASSET_INVENTORY.md`.
- **Omobio logo is a small raster** (167 × 39 px, from omobio.net). It is slightly soft on high-density screens. Replace it with an SVG from Omobio if one is available.
- **Know the Room images are 1400 px wide** for 19 of 23 modules (only those sizes were published on Behance). Original exports would be sharper on large retina screens.
- **No client screenshots** are used anywhere, by policy, until assets and permission are provided.
- **`NEXT_PUBLIC_SITE_URL` must be set at build time.** Without it, canonical URLs, the sitemap and OG URLs point to the placeholder `https://danindudilmina.vercel.app`.
- Manual testing on physical iOS and Android devices and in Safari and Firefox has not been done (only Chromium was available).
