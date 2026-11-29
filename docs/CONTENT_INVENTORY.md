# Content Inventory

The single source of truth for every claim the website may make.

**Evidence keys**
- `CV` = stated on CV (primary source)
- `BH` = stated in a public Behance project
- `ASK` = needed from Danindu before it can be published
- `X` = must not be claimed

**Status keys for project work:** Shipped · Delivered (handed to dev, release unknown) · Proposed · Concept · In progress

---

## Global claims

| Claim | Source | Usable now |
|---|---|---|
| 2.5+ years in UX (Feb 2024 to present) | CV | Yes |
| Enterprise telecom, insurance, healthcare | CV | Yes |
| Clients: AIA, Airtel, Hutch, Hemas (via Omobio) | CV | Yes, as "client work at Omobio". Logo use: `ASK` |
| BSc (Hons) Computer Science, Second Class Upper, NSBM, 2021 to 2025 | CV | Yes |
| Uses Claude with Figma MCP, Figma AI, ChatGPT for synthesis, AI-driven DS audits | CV | Yes; concrete example `ASK` |
| Token migration, multi-brand theming | CV (skills only) | Mention as skill; **no case study claim** until project named `ASK` |
| Accessibility WCAG 2.1 AA | CV | Yes as skill |
| Available for opportunities | none | `ASK` (indicator hidden until confirmed) |
| Any metric, % improvement, NPS, conversion | none | `X` |
| Testimonials, awards | none | `X` |

---

## Commercial projects

### 01 · Message Hub (Omobio, in-house)

| Field | Value | Source |
|---|---|---|
| Product | SMS hubbing platform | CV |
| Industry | Enterprise telecommunications (A2P/P2P messaging interconnect) | CV (industry); domain wording to confirm `ASK` |
| Role | Owned the UX | CV |
| Design-system evolution | Initial component structure based on the one known from AIA; adapted to the Message Hub Admin Portal; colour and typography bindings migrated to Omobio design tokens; more consistent Omobio-specific foundation | Danindu, 29 Nov 2026 (not on CV) |
| Not claimed | New component architecture from scratch; token names; component counts; migration metrics | `X` |
| Period | Aug 2024 to ? | Role dates only; project dates `ASK` |
| Scale | 500+ screens | CV |
| Collaborators | Business Analysts, Product Owners | CV |
| Domain objects | Carriers, accounts, agreements, products, SMPP/HTTP channels | CV |
| Method | Mapped operator workflows into a flow-first information architecture | CV |
| Validation | Usability testing | CV; sessions/participants/changes `ASK` |
| Outcome claim | "so operators complete tasks end-to-end" (intent, not a metric) | CV |
| Users | Operators (internal ops? carrier staff? both?) | `ASK` |
| Team size, developers | | `ASK` |
| Shipped? | | `ASK` |
| Confidentiality | Omobio product. Publication permission | `ASK` |

### 02 · AIA+ CX Application (AIA, via Omobio)

| Field | Value | Source |
|---|---|---|
| Scope | Customer app (responsive mobile + web) and admin portal | CV |
| Scale | 500+ customer screens, 100+ admin screens | CV |
| Method | Mapped how customers arrive at and move through the app; journeys around core goals (claims, service requests) | CV |
| Constraint | Worked within AIA's design system | CV |
| Market (which AIA entity / country) | | `ASK` |
| Share of the 600+ screens personally designed vs team | | `ASK` (critical for honest scope) |
| Shipped? | | `ASK` |
| Logo/screens permission | AIA brand guidelines are strict | `ASK` |

### 03 · Hutch Online Payment (Hutch, via Omobio)

| Field | Value | Source |
|---|---|---|
| Problem | Cognitive overload in the existing online payment flow | CV |
| Solution | Redesigned as a goal-focused journey for bill and reload payments | CV |
| Scale | 150+ screens | CV |
| Intended effect | "less mental effort" (design intent, not measured) | CV |
| How overload was diagnosed | | `ASK` |
| Before screens exist? | Needed for any before/after | `ASK` |
| Shipped? | | `ASK` |

### 04 · Hemas Care Phase 2 (Hemas, via Omobio)

| Field | Value | Source |
|---|---|---|
| Situation | Took over the app and admin portal after first release | CV |
| Scope | 100+ Phase 2 screens extending the live product | CV |
| Principle | Keep patient and admin journeys consistent | CV |
| Features added in Phase 2 | | `ASK` |
| Clinical outcomes | | `X` |

### 05 · Hutch Selfcare and Super App proposal (Hutch, via Omobio) + My Airtel CR

| Field | Value | Source |
|---|---|---|
| Observation | Change requests with conflicting requirements were fragmenting the interface | CV |
| Proposal | Super App approach to give new features a scalable structure | CV |
| Delivery | Delivered the CRs within Agile sprints | CV |
| Proposal adopted? | | `ASK`. Until answered: status **Proposed** |
| My Airtel | One separate CR, delivered in Agile sprints | CV. Keep factually separate from Hutch. |

### 06 · Hutch Sales Analytics Dashboard

| Field | Value | Source |
|---|---|---|
| Work | Structured complex sales data into an information hierarchy and data visualisations | CV |
| Effect | Internal sales teams get one place to track performance | CV |
| Screens, users, KPIs | | `ASK` |

### 07 · Karadana Tea Factory Dashboard, Phase 2

| Field | Value | Source |
|---|---|---|
| Period | Feb to Aug 2024 (trainee) | CV |
| Scale | 50+ screens | CV |
| Work | Restructured IA; explored directions through wireframes, user flows, interactive prototypes | CV |
| Aim | Decision-makers see the most important production data first | CV |
| Production metrics | | `X` |

---

## Independent projects

### 08 · Know the Room: WhatsApp Status Privacy

| Field | Value | Source |
|---|---|---|
| Type | Independent concept redesign | BH |
| Published | Behance 7 Nov 2026; Medium article | BH |
| Role | UX research, product thinking, interaction and UI design | BH |
| Methods | Heuristic teardown, secondary research (peer-reviewed incl. Rashidi, Camp & Vaniea, NDSS 2017; WABetaInfo; BornCity; consumer guides), **2 simulated interviews** (corrected by Danindu, 29 Nov 2026; Behance/Medium still say 12 modelled), synthesis | Danindu (overrides BH) |
| Core insight | People think in circles; the app hands them a phone book | BH |
| Findings | Presented as 5 **hypotheses** + core insight, no counts | Rewritten after correction |
| Personas | 4 behaviour-based **proto-personas** (hypotheses, not composites of real participants) | Rewritten after correction |
| Principles | 5 design rules | BH |
| Triage | 12 ideas → 6 built, 3 merged, 1 deferred, 2 already exist | BH |
| Features | Lists from chat groups, Privacy-First mode for new contacts, 10-minute audience change window, viewers grouped by list, first-post prompt; guardrail: silent exclusion preserved | BH |
| Validation | Not tested. 5-step plan: real interviews, survey, concept test, usability test, 8 to 12 week live test | BH |
| Quotes | **None used.** Participant-numbered quotes (P1–P12) are incompatible with two simulated interviews and were removed | Correction |
| "Conducted 12 discovery interviews" (CV) | | `X`: never claimed. CV should be corrected |
| Non-affiliation notice | Required on every page showing WhatsApp UI | BH |

### 09 · Reconnect

| Field | Value | Source |
|---|---|---|
| Type | School and alumni community platform, Sri Lanka | CV |
| Status | In progress | CV |
| Research | 13 user interviews across urban, regional, rural contexts | CV; real or modelled `ASK` |
| Outputs | Personas, journey maps, prioritised insights, MVP of 8 core modules, phased rollout | CV |
| Artefacts available | | `ASK` |

### 10 · Buildora

| Field | Value | Source |
|---|---|---|
| Type | Multi-supplier e-commerce marketplace, Sri Lanka | CV |
| Categories | Construction materials, hardware, tools, furniture, home improvement | CV |
| Users | Homeowners, contractors, builders | CV |
| Status | Early stage | CV |
| Live product, supplier integrations | | `X` |
| Artefacts available | | `ASK` |

---

## About page content

| Item | Source |
|---|---|
| Employment timeline (3 roles) | CV |
| Education | CV |
| Co-curricular list (6 items) | CV. Dates and one line on what each involved `ASK` (optional) |
| Design philosophy | To be written from your stated approach on CV; review required |
| Photo | CV portrait exists (circular crop with blue pattern). High-resolution original `ASK` |
| Photography hobby | BH (two photo projects); optional |

## Publication restrictions (to confirm)

- Omobio: permission to name Message Hub and Karadana and to show screens.
- AIA, Hutch, Airtel, Hemas: permission to show logos and screens; most enterprise contracts restrict this. Default plan: **name the client, no logo, no screens** until you confirm otherwise.
- Phone numbers: not published on the site unless you ask.

---

## Build-phase decisions (28 November 2026)

Following your direction that the CV is the authoritative source and that client work should be fully represented:

| Decision | Detail |
|---|---|
| All commercial projects are represented | Six featured (Message Hub, Multi-brand design system, Know the Room as independent, Hutch payments, AIA+, Hemas Care), plus Hutch Selfcare and a combined Dashboards page. None are excluded for lack of screenshots. |
| Contribution vs public context | Every client case study has a dashed "Public context" box with sources. It states that it is context, not project work. All "I did" statements come from CV wording. |
| Know the Room interviews | **Corrected 29 Nov 2026:** the research included **two simulated interviews** (Danindu). Published Behance/Medium versions say twelve modelled interviews and must be updated by Danindu. The concept is untested. The site states the method in the TL;DR and in a "Research method, stated plainly" section; no participant quotes or counts are used. Your CV says "Conducted 12 discovery interviews"; consider rewording it to match. |
| Reconnect interviews | Shown as "13 user interviews" per the CV (authoritative). Not independently verified. |
| Statuses | Only evidence-backed statuses are shown: Usability-tested (Message Hub), Extends a live product (Hemas), CRs delivered · Super App proposed (Selfcare), Concept · not yet user-tested (KTR), In progress (Reconnect), Early stage (Buildora). No "Shipped" claims anywhere. |
| Dates | Project dates for Omobio client work show the CV role period ("2024 – Present"); Karadana shows 2024 (trainee period). |
| Hero headline | "I design the structure that makes complex products usable." (recommended option from the strategy). |
| Availability | Hidden (`availability: null`) until you confirm. The contact copy avoids implying you are job-seeking. |
| GitHub | `DaninduDilmina99` (as on CV). |
| Medium | Added to contact links (your public long-form writing). |
| Phone numbers | Not shown on site pages. They remain inside the CV PDF, as you asked for the actual CV. |
| "Built by" | The site does not claim you hand-coded it. The About page says the site runs on a documented token system. |

## Public research used (context only)

| Fact used | Source |
|---|---|
| SMS hubbing definition; GSMA IR.75 | Wikipedia "SMS hubbing"; GSMA IR.75 PDF |
| Omobio: Colombo HQ, founded 2011, messaging/A2P/core network portfolio | omobio.net; Omobio exhibitor and press profiles |
| AIA+ in Sri Lanka: policy management, payments, claims, real-time updates, part of AIA NOVA | LMD coverage |
| Hutch: Sri Lanka's third-largest mobile operator; self-care app offers card reloads and postpaid bill payments | Wikipedia; App Store listing |
| Hutch trilingual self-care app introduced 2020 | Sunday Times (PressReader) |
| My Airtel app; Dialog completed acquisition of Airtel Lanka (June 2024) and amalgamation (Aug 2024) | airtel.lk; dialog.lk |
| Hemas Holdings: diversified group with healthcare as a core business | hemas.com; Wikipedia |
| Hemas Care product, Karadana factory | **No public information found; none used** |

---

## Additions (29 November 2026)

### 02 · One design system, six admin portals (new case study)

| Field | Value | Source |
|---|---|---|
| Initiative | Shared design system for Omobio project admin portals | Danindu, 29 Nov 2026 |
| Portals | Hutch, AIA, Hemas, Airtel, SOR, Message Hub admin portals | Danindu |
| Objective | Reusable foundation supporting multiple brands and their admin portal experiences | Danindu |
| My work | Design-system direction; relationship between shared components, brand-specific visual identities and consistent interaction patterns | Danindu |
| Status | **On hold / currently paused.** Not completed, implemented or deployed | Danindu |
| Shown on site | Context, strategy, shared foundation vs brand tokens, consistency goals, status | Site |
| Not claimed | Any portal migrated; implementation results; token names; component counts; what "SOR" stands for | `X` |
| Assets | None (text + direction diagram only) | |

### Featured order (homepage)

01 Message Hub · 02 Multi-brand design system · 03 Know the Room · 04 Hutch payments · 05 AIA+ · 06 Hemas Care. Work index adds 07 Hutch Selfcare, 08 Dashboards, 09 Reconnect, 10 Buildora.

## Product names and references (29 November 2026)

| Portfolio entry | Official product | Public reference | Contribution source |
|---|---|---|---|
| HOPP | HOPP, Hutch Official Payment Page | https://reloadpay.hutch.lk/en | CV (online payment flow, 150+ screens) |
| AIA+ Sri Lanka | AIA+ Sri Lanka | Google Play `lk.com.aialife.aiaplus` | CV |
| Hutch App | Hutch App | Google Play `com.omobio.etisalatone` | CV (Selfcare CRs, Super App proposal) |
| My Airtel (CR, on Hutch App page) | My Airtel | Google Play `com.tsdc.selfcare` | CV (one CR) |
| Hemas Health | Hemas Health (CV: "Hemas Care") | Google Play `com.hemashospitals.healthcare` | CV |
| Hutch Sales Analytics Dashboard | Public reference: HUTCH SMART SANDI | Google Play `com.hutch.retailer` | CV (information hierarchy, data visualisation) + Danindu's mapping (29 Nov) |
| Message Hub | Omobio internal product | Claude artifact (inaccessible) | CV + DD |

- 29 Nov (later): the combined Dashboards page was split into `/work/hutch-sales-analytics/` (08) and `/work/karadana-dashboard/` (09). The separate Smart Sandi entry was removed.
