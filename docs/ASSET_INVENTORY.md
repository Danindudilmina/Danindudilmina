# Asset Inventory

Status as of 28 November 2026 (after build).

Approval key:
- `Approved (owner)`: your own work or file, published at your direction
- `Public, attributed`: an official logo used to identify a client, with a non-endorsement notice in the footer
- `Missing`: not available in this session

## Assets in the site

| File | Project | Type | Source | Genuine | Approval | Redaction | Used on |
|---|---|---|---|---|---|---|---|
| `public/resume/Danindu-Dilmina-Leewanage-CV.pdf` | Global | Resume PDF (149 KB) | Uploaded by you | Yes | Approved (owner): brief asks for the actual CV | Contains your phone numbers, as in the original | Header, footer, home, about |
| `assets-src/portrait/portrait.png` → `public/images/portrait/*` | Global | Portrait 600×600 | Extracted from the CV PDF | Yes | Approved (owner) | No | About page |
| `assets-src/know-the-room/*` → `public/images/know-the-room/*` (10 images: `ktr-cover` (cropped), `ktr-04`, `ktr-mental-model` (cropped), `ktr-11`, `ktr-13`–`ktr-16`, `ktr-18`, `ktr-20`) | Know the Room | Case-study modules: teardown, mental-model figure, triage, hi-fi iOS concept screens, before/after, metrics. **29 Nov 2026:** removed ktr-06, ktr-08, ktr-09 and ktr-21, and cropped two others, because they carried outdated "12 modelled interviews" wording (see `CONTENT_CORRECTIONS.md`) | Your published Behance project (CDN originals, 2768 px or 1400 px) | Yes, your work. Concept mockups are labelled as independent, rebuilt from measured iOS screens | Approved (owner) | Non-affiliation notice on the card, the page header and the OG image | Home card, case study |
| `public/logos/aia.svg` | AIA+ | Logo (wordmark) | Wikimedia Commons, "AIA wordmark logo.svg", marked public domain (text logo) | Official mark | Public, attributed | Shown monochrome | Home row, case header |
| `public/logos/hutch.png` | Hutch payments, Selfcare | Logo (2019) | Wikimedia Commons, "HUTCH logo 2019.png", marked public domain | Official mark | Public, attributed | Monochrome | Home row, case header |
| `public/logos/omobio.png` | Message Hub, Multi-brand design system | Logo | omobio.net footer logo | Official mark | Public, attributed. You are an Omobio employee; confirm internal policy | Monochrome; low-res (167×39) | Home row, case header |
| `public/og/default.png`, `public/og/know-the-room.png` | Global | Social share images | Generated from site fonts and tokens (`scripts/og-images.mjs`) | Typographic, no product imagery | Approved (owner) | No | Meta tags |
| `public/favicon.svg` | Global | Favicon | Designed for the site | Yes | n/a | No | All pages |

## Diagrams (not image assets)

Nine HTML/CSS diagrams in `components/Diagrams.tsx`, each built **only from facts on the CV** and captioned as such. They are explanatory drawings, never product screens:

| Diagram | Based on |
|---|---|
| Message Hub object types | CV: carriers, accounts, agreements, products, SMPP/HTTP channels; "flow-first" |
| AIA+ goals and surfaces | CV: claims, service requests; 500+ responsive screens; 100+ admin screens; AIA design system |
| Hutch goal-focused journey | CV: bill and reload payments; "goal-focused journey" |
| Hemas Phase 2 | CV: app + admin portal; after first release; 100+ Phase 2 screens; consistency |
| Selfcare structure | CV: conflicting CRs fragmenting the interface; Super App proposal (labelled as proposed) |
| Dashboard hierarchy | CV: "information hierarchy", "most important data first" |
| Reconnect process | CV: 13 interviews (urban, regional, rural), personas, journey maps, insights, 8-module MVP, phased rollout |
| Message Hub token migration | DD: AIA component structure → adapted → colour and typography bindings to Omobio tokens → Omobio foundation |
| Multi-brand architecture | DD: six portals (all marked paused) → brand tokens → shared foundation; captioned as direction, not implementation |

## Missing assets

| Needed | Project | Priority | Why missing |
|---|---|---|---|
| Redacted screens, IA/sitemap diagram, usability-test summary | Message Hub | High | Not supplied; confidential by default |
| Journey maps and selected screens | AIA+ | High | Not supplied; needs AIA permission |
| Real before/after screens | Hutch payments | High | Not supplied. No before/after is shown without real "before" screens |
| Phase 2 screens | Hemas Care | Medium | Not supplied |
| Super App proposal artefact | Hutch Selfcare | Medium | Not supplied |
| Dashboard screens (redacted data) | Dashboards | Medium | Not supplied |
| Research artefacts | Reconnect | Medium | Not supplied |
| Any material | Buildora | Low | Early stage (no page) |
| Airtel logo | Selfcare | Low | Wikimedia rate limit (HTTP 429) during the build |
| Hemas logo | Hemas Care | Low | hemas.com returned 502 / unreachable during the build |
| SVG Omobio logo | Message Hub | Low | Only a small raster is public |
| Know the Room original exports at 2×, updated to the corrected research wording | Know the Room | Medium | Behance served most modules at 1400 px only; findings/personas modules need re-exporting without "12 modelled" wording before they can return |

## How to add a real asset later

1. Put the file in `assets-src/<project>/` (e.g. `assets-src/message-hub/ia-overview.png`).
2. Run `npm run images`.
3. Add a `figure` block to the project in `content/projects.ts` with `image: "message-hub/ia-overview"`, alt text and a caption that states what is redacted.
4. Update this table.

| Any portal screens or design-system artefacts (component inventory, token structure) | Multi-brand design system | Medium | Initiative on hold; nothing supplied. Shown only if genuine and approved |

---

## Project covers (added 29 November 2026)

48 cover files (12 covers × card, card-800, hero, hero-960) plus 12 OG images, generated by `scripts/covers.mjs`. Full table, sources and licensing: `docs/PROJECT_IMAGE_SOURCES.md`.

| Asset | Path | Genuine | Approval | Used on |
|---|---|---|---|---|
| Card covers 1600×1000 (+800 px) | `public/images/projects/<name>-cover*.webp` | Abstract compositions (no product UI); KTR uses own artwork | Approved (owner) | Home cards, work archive thumbnails, Dashboards sections |
| Hero covers 1920×1080 (+960 px) | `public/images/projects/<name>-hero*.webp` | As above | Approved (owner) | Case-study headers (captioned "Not a product screen") |
| OG images 1200×630 | `public/og/<name>.png` | As above, with title band | Approved (owner) | Case-study social previews |
| `public/logos/hemas.png` | Hemas logo | Official (hemas.com) | Public, attributed | Hemas case, multi-brand cover |
| `public/logos/airtel.png` | Airtel logo (92×24, low-res) | Official (airtel.lk) | Public, attributed | Selfcare and multi-brand covers |

Resolved from the missing list: Hemas logo, Airtel logo. Still missing: SOR logo, photography for Karadana and Buildora (see sources doc).
