# Technical Handover

Updated 29 November 2026.

## Development

| Item | Value |
|---|---|
| Repository | https://github.com/Danindudilmina/Danindudilmina |
| Active branch | `claude/tender-wright-jm3itd` (currently the repository's only branch and its default/HEAD): https://github.com/Danindudilmina/Danindudilmina/tree/claude/tender-wright-jm3itd |
| Latest commit | See https://github.com/Danindudilmina/Danindudilmina/commits/claude/tender-wright-jm3itd |
| Local dev URL | http://localhost:3000 (after running the commands below on your machine) |

```bash
git clone https://github.com/Danindudilmina/Danindudilmina.git
cd Danindudilmina
npm ci
npm run dev
```

Production build and static preview:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com npm run build
npx serve@14.2.4 out -l 3000
```

## Deployment

| Item | Status |
|---|---|
| Vercel preview URL | **None.** No Vercel project has been created |
| Production URL | **None.** Not deployed |
| Required environment variable | `NEXT_PUBLIC_SITE_URL` = your final domain (used for canonical URLs, sitemap, robots, Open Graph, JSON-LD). Without it the build falls back to the placeholder `https://danindudilmina.vercel.app` |
| Other configuration | None. No secrets, no backend |

Steps: `docs/DEPLOYMENT.md`.

## Pages

Local URLs assume `npm run dev`. In production, replace `http://localhost:3000` with your domain.

| Page | Local URL | Status |
|---|---|---|
| Home | http://localhost:3000/ | Complete |
| Work index | http://localhost:3000/work/ | Complete |
| About | http://localhost:3000/about/ | Complete |
| 01 Message Hub | http://localhost:3000/work/message-hub/ | Complete (text-led; screens would strengthen it) |
| 02 One design system, six admin portals | http://localhost:3000/work/multi-brand-design-system/ | Complete; project status **On hold** |
| 03 Know the Room | http://localhost:3000/work/know-the-room/ | Complete (corrected research method) |
| 04 HOPP: Hutch reload & bill payment | http://localhost:3000/work/hutch-hopp/ | Complete (text-led; needs real before/after to add a comparison) |
| 05 AIA+ Sri Lanka customer experience | http://localhost:3000/work/aia-plus/ | Complete (text-led; needs AIA permission for screens) |
| 06 Hemas Health, Phase 2 | http://localhost:3000/work/hemas-health/ | Complete (text-led) |
| 07 Hutch App: CRs & Super App proposal | http://localhost:3000/work/hutch-app/ | Complete (short) |
| 08 Hutch Sales Analytics Dashboard | http://localhost:3000/work/hutch-sales-analytics/ | Complete (short; public reference HUTCH SMART SANDI) |
| 09 Karadana Tea Factory Dashboard | http://localhost:3000/work/karadana-dashboard/ | Complete (short) |
| 10 Reconnect | http://localhost:3000/work/reconnect/ | Complete (short; awaiting research artefacts) |
| 11 Buildora | No page (index row only) | Needs material before a page exists |
| Resume PDF | http://localhost:3000/resume/Danindu-Dilmina-Leewanage-CV.pdf | Complete |
| Sitemap / robots | http://localhost:3000/sitemap.xml · http://localhost:3000/robots.txt | Generated at build |

## Documentation (repository paths)

| Document | Path |
|---|---|
| Portfolio strategy | [`docs/PORTFOLIO_STRATEGY.md`](PORTFOLIO_STRATEGY.md) |
| Research audit | [`docs/RESEARCH_AUDIT.md`](RESEARCH_AUDIT.md) |
| Content inventory | [`docs/CONTENT_INVENTORY.md`](CONTENT_INVENTORY.md) |
| Content audit | [`docs/CONTENT_AUDIT.md`](CONTENT_AUDIT.md) |
| Content corrections | [`docs/CONTENT_CORRECTIONS.md`](CONTENT_CORRECTIONS.md) |
| Fact-check report | [`docs/FACT_CHECK_REPORT.md`](FACT_CHECK_REPORT.md) |
| Asset inventory | [`docs/ASSET_INVENTORY.md`](ASSET_INVENTORY.md) |
| Information architecture | [`docs/INFORMATION_ARCHITECTURE.md`](INFORMATION_ARCHITECTURE.md) |
| Design system | [`docs/DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) |
| QA report | [`docs/QA_REPORT.md`](QA_REPORT.md) |
| Deployment | [`docs/DEPLOYMENT.md`](DEPLOYMENT.md) |
| Portfolio content audit | [`docs/portfolio-content-audit.md`](portfolio-content-audit.md) |
| Project image sources | [`docs/PROJECT_IMAGE_SOURCES.md`](PROJECT_IMAGE_SOURCES.md) |
| This handover | [`docs/HANDOVER.md`](HANDOVER.md) |

## Where content lives

- Projects and case studies: `content/projects.ts`
- Profile, experience, tools: `content/site.ts`
- Diagrams: `components/Diagrams.tsx`
- Images: originals in `assets-src/`, run `npm run images`
