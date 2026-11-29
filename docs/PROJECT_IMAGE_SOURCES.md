# Project Image Sources

> **Correction, 29 November 2026 (later).** HUTCH SMART SANDI is the public product reference for the **Hutch Sales Analytics Dashboard**, not a separate project. The separate Smart Sandi entry and its cover were removed; its official icon now appears on the Hutch Sales Analytics cover. The combined Dashboards page and its split cover were replaced by two case studies with their own covers (`hutch-sales-analytics`, `karadana-dashboard`).
>
> **Update, 29 November 2026 (product references).** Covers were renamed to the real products (`hutch-hopp`, `hemas-health`, `hutch-app`) and a `hutch-smart-sandi` cover was added. Official **app icons** from the Google Play listings now appear on the AIA+, Hemas Health, Hutch App (with My Airtel) and Smart Sandi covers. **Google Play screenshots were reviewed for research but not published**: they are copyrighted by AIA, Hutch, Hemas Hospitals and Airtel/Dialog, reuse permission is not verified, and they show today's live products, which include work by many people. No screenshots were downloaded into the repository.

| Asset | Source URL | Organisation | Type | Official / own / editorial | Permission notes |
|---|---|---|---|---|---|
| `public/logos/apps/aia-plus-sri-lanka.png` | https://play.google.com/store/apps/details?id=lk.com.aialife.aiaplus&hl=en | AIA Insurance Lanka | App icon (512 px) | Official product mark | Nominative identification only; permission not verified |
| `public/logos/apps/hutch-app.png` | https://play.google.com/store/apps/details?id=com.omobio.etisalatone&hl=en | Hutch Sri Lanka | App icon | Official product mark | As above |
| `public/logos/apps/hutch-smart-sandi.png` | https://play.google.com/store/apps/details?id=com.hutch.retailer&hl=en | Hutch Sri Lanka | App icon | Official product mark, used as the **public product reference for the Hutch Sales Analytics Dashboard** | Nominative identification only; public app screens are not presented as Danindu's dashboard designs |
| `public/logos/apps/hemas-health.png` | https://play.google.com/store/apps/details?id=com.hemashospitals.healthcare&hl=en | Hemas Hospitals | App icon | Official product mark | As above |
| `public/logos/apps/my-airtel.png` | https://play.google.com/store/apps/details?id=com.tsdc.selfcare&hl=en | Airtel Lanka | App icon | Official product mark | As above |
| `public/images/projects/hutch-hopp-*` | Composition; HOPP referenced at https://reloadpay.hutch.lk/en | — | Cover | Editorial (abstract) + Hutch logo | No HOPP imagery used |
| Message Hub artifact | https://claude.ai/artifact/8m6ZYgqno5DgktxF2PS5mq | Unknown | — | Not accessible | Not used |

Cover system created 29 November 2026. Generator: `scripts/covers.mjs` (run `node scripts/covers.mjs`, or pass names to render only some).

## Policy applied

| Rule | How it was applied |
|---|---|
| Authenticity first | No cover shows a product interface, screenshot, dashboard, device mockup or AI-generated image. Client covers are abstract compositions built only from facts on the CV or stated by Danindu (object names, goals, phases, portal names, scope). Every case-study hero carries the caption "Cover: an abstract composition built from the project’s stated scope. Not a product screen." |
| Real logos only from verified files | Logos are embedded from the files in `public/logos/` (sources below). They are never redrawn or approximated. |
| Public screenshots | **None used.** App Store screenshots of AIA+, Hutch, Airtel and WhatsApp, and press imagery, are publicly visible but not licensed for reuse here, and client screenshots could read as Danindu's deliverables. |
| Third-party photography | **None used.** Openly licensed candidates were found on Wikimedia Commons (for example "Tea rolling machine – Damro, Nuwara Eliya – Sri Lanka" by Yercaud-elango, CC BY-SA 4.0, and "Stacked bricks.jpg", CC BY-SA 4.0), but `upload.wikimedia.org` rate-limited this environment (HTTP 429) throughout. They are recorded here as options. |
| AI image generation | **Not used.** The only generator available (Figma AI) is connected to Omobio's team workspace; spending an employer's AI credits on a personal portfolio needs Danindu's explicit approval. |
| Client colours | Used only inside each client's own cover. |

## Cover files

Each project has: `public/images/projects/<name>-cover.webp` (1600×1000, 8:5) and `-cover-800.webp`; `<name>-hero.webp` (1920×1080, 16:9) and `-hero-960.webp`; `public/og/<name>.png` (1200×630).

| Name | Project / where used | Composition | Third-party elements | Official? | Attribution required | Permission verified | Contextual or evidence |
|---|---|---|---|---|---|---|---|
| `message-hub` | Message Hub · home, archive, hero, OG | Five nodes (carriers, accounts, agreements, products, SMPP/HTTP) on one flow line; Omobio navy | Omobio logo | Logo official | No | Employer logo; confirm internal policy | Contextual (abstract) |
| `enterprise-design-system` | Multi-brand design system · home, archive, hero, OG | Six brand-colour columns on one shared foundation; "Initiative on hold" tag | Hutch, AIA, Hemas, Airtel, Omobio logos; "SOR" as plain text (no logo held) | Logos official | No | Client logos shown nominatively; client permission not verified | Contextual (abstract) |
| `know-the-room` | Know the Room · home, archive, hero, OG | Danindu's own published cover artwork (cropped to remove outdated methods row) | None | Own work | No | Owner | Genuine own work |
| `hutch-hopp` (was `hutch-payment`) | Hutch payments · home, archive, hero, OG | Two goal paths (pay a bill, reload) joining at one point; Hutch orange | Hutch logo | Logo official | No | Not verified | Contextual (abstract) |
| `aia-plus` | AIA+ · home, archive, hero, OG | Arrival lines converging on claims and service requests, leading to an admin bar; AIA red | AIA logo | Logo official | No | Not verified | Contextual (abstract) |
| `hemas-health` (was `hemas-care`) | Hemas Care · home, archive, hero, OG | Patient and admin lanes, Phase 1 dotted, Phase 2 linked; Hemas teal and orange | Hemas logo | Logo official | No | Not verified | Contextual (abstract) |
| `hutch-app` (was `hutch-selfcare`) | Selfcare · archive, hero, OG | Scattered change-request tiles to an ordered proposed structure | Hutch and Airtel logos | Logos official | No | Not verified | Contextual (abstract) |
| `hutch-sales-analytics` | Hutch Sales Analytics Dashboard · home, archive, hero, OG | Glance / explore / detail block hierarchy; no data | HUTCH SMART SANDI app icon (public product reference), Hutch logo | Official marks | No | Not verified | Contextual (abstract) |
| `karadana-dashboard` | Karadana Tea Factory Dashboard · archive, hero, OG | Tea-terrain contour lines, one highlighted; no data | None | n/a | No | n/a | Contextual (abstract) |
| `reconnect` | Reconnect · archive, hero, OG | Network from one centre to urban, regional and rural points; "In progress" tag | None | n/a | No | n/a | Contextual (abstract) |
| `buildora` | Buildora · archive only (no page); OG generated for future use | Material still life: brick, timber, cement, steel; "Early stage" tag | None | n/a | No | n/a | Contextual (abstract) |

## Logo sources

| File | Source URL | Organisation | Licence / basis |
|---|---|---|---|
| `public/logos/aia.svg` | https://commons.wikimedia.org/wiki/File:AIA_wordmark_logo.svg | AIA Group | Marked public domain (text logo) on Commons; trademark of AIA |
| `public/logos/hutch.png` | https://commons.wikimedia.org/wiki/File:HUTCH_logo_2019.png | Hutchison Telecommunications Lanka | Marked public domain on Commons; trademark of Hutch |
| `public/logos/omobio.png` | https://www.omobio.net/ (site footer logo) | Omobio (Pvt) Ltd | Official site asset; trademark of Omobio |
| `public/logos/hemas.png` | https://hemas.com/assets/images/logo/hemas-logo-color.png | Hemas Holdings PLC | Official site asset; trademark of Hemas |
| `public/logos/airtel.png` | https://www.airtel.lk/wp-content/uploads/2021/05/logo-1.png | Airtel Lanka (now part of Dialog Axiata) | Official site asset (92×24 px, small); trademark of Bharti Airtel |

All logos identify companies Danindu worked for through Omobio. The site footer states that they do not imply endorsement. Trademark rights remain with their owners.

## Upgrade paths (need Danindu)

1. **Genuine project imagery** (redacted screens, IA diagrams, Figma frames): add to `assets-src/`, then use as case-study figures. Covers can then switch to real imagery.
2. **Photography for Karadana and Buildora**: either allow Wikimedia access again (or download the two Commons files above yourself and add them to `assets-src/`, keeping CC BY-SA attribution), or approve Figma AI generation on a plan you choose. Generated images would be labelled as AI-generated editorial photography.
3. **SOR logo**: provide it if it can be shown.
4. **Higher-resolution Airtel and Omobio logos (SVG)**.
