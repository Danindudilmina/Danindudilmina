# Research Audit

Phase 1 discovery for the personal portfolio of Danindu Dilmina Leewanage.
Research date: 28 November 2026.

Every finding below is tagged with its source. Where a source could not be read, that is stated rather than filled in.

| Source | Status | How it was read |
|---|---|---|
| CV (`Danindu_Leewanage_CV.pdf`, 2 pages) | Read in full | Direct PDF read |
| Behance profile and all 9 public projects | Read | Headless Chromium render, page text plus full-page screenshots |
| gokulkrishnan.com (home, about, 2 case studies, mobile view) | Read | Headless Chromium render. Project images are hosted on framerusercontent.com, which this environment does not allow, so image *content* was not visible. Layout, typography and copy were. |
| GitHub | Partly verified | GitHub search API (public data only) |
| LinkedIn | **Not reviewed** | Logged-out requests return HTTP 999 and redirect to `linkedin.com/authwall`. No profile content was received. |
| Medium article linked from Behance | **Not reviewed** | `medium.com` is not on this environment's allowed hosts |

---

## 1. CV analysis

### 1.1 Extracted facts

**Positioning line on CV:** UI/UX Engineer · Enterprise Apps, Dashboards & Design Systems

**Profile summary (CV wording, condensed):** 2.5+ years solving complex workflow problems in enterprise telecom, insurance and healthcare products for AIA, Airtel, Hutch and Hemas. Maps how users arrive, behave and what they need, then turns it into information architecture, interaction models and token-based design systems, validated through usability testing. Uses AI-assisted workflows. Bridges design and code with HTML, CSS, JavaScript and Flutter.

**Employment**

| Role | Company | Dates | Location |
|---|---|---|---|
| Associate UI/UX Engineer | Omobio (Pvt) Ltd | Aug 2024 to present | Colombo |
| Trainee UI/UX Engineer | Omobio (Pvt) Ltd | Feb 2024 to Aug 2024 | Colombo |
| Associate Production | Innodata Lanka (Pvt) Ltd | Feb 2020 to Jul 2021 | Colombo and Galle |

Experience check: Feb 2024 to Nov 2026 is 2 years 9 months of UX work, so "2.5+ years" is accurate.

Note: AIA, Airtel, Hutch and Hemas work was delivered **as an Omobio employee** (Omobio is the delivery partner). Message Hub and Karadana are Omobio products/engagements. The portfolio must frame client names as "client work at Omobio", not as direct engagements.

**Commercial projects (all at Omobio)**

| # | Project | Client | Scale stated | Verb used on CV (ownership signal) |
|---|---|---|---|---|
| 1 | Message Hub (SMS hubbing platform) | Omobio in-house | 500+ screens | "Owned the UX" |
| 2 | AIA+ CX app + admin portal | AIA | 500+ responsive mobile/web, 100+ admin | "Mapped... designing journeys" |
| 3 | Online payment (bill and reload) | Hutch | 150+ screens | "Diagnosed... redesigned" |
| 4 | Selfcare change requests / Super App proposal | Hutch (+ one CR for My Airtel) | not stated | "Identified... proposed... delivered" |
| 5 | Hemas Care app + admin portal, Phase 2 | Hemas | 100+ screens | "Took over... designing" |
| 6 | Sales Analytics Dashboard | Hutch | not stated | "Structured" |
| 7 | Karadana Tea Factory dashboard, Phase 2 | via Omobio | 50+ screens | "Restructured" (trainee period) |

**Personal projects**

| Project | Status on CV | Evidence stated |
|---|---|---|
| WhatsApp Status Privacy | In progress | "12 discovery interviews", secondary research, themes, personas, journey maps, concept, hi-fi iOS in progress |
| Reconnect (school and alumni platform) | In progress | 13 user interviews across urban, regional, rural; personas; journey maps; MVP of 8 modules; phased rollout |
| Buildora (building materials marketplace) | Early stage | Research, IA, design system, responsive web and mobile, for homeowners, contractors, builders |

**Education:** BSc (Hons) Computer Science, NSBM Green University, Jun 2021 to Dec 2025, Second Class Upper Division. A/L Physical Science (Mahinda College, 2018), O/L (2015).

**Skills (CV groups):** UX Design · AI-Assisted Design (Claude + Figma MCP, Figma AI, ChatGPT for synthesis, AI design-system audits) · Figma (incl. Variables, Dev Mode, Plugin API) · Design Systems (tokens, multi-brand theming, token migration, WCAG 2.1 AA) · Enterprise UX (data tables, data viz, interface states) · Collaboration (Agile, BA/PO, handoff, component specs, design QA) · Front-end (HTML, CSS, JS, TS, React, Next.js, Tailwind, Storybook, Flutter/Dart).

**Co-curricular:** President's Scout · Design Head, AWS University Outreach Program · AIESECer, AIESEC in NSBM · Designer, CSSE Circle · Volunteer, FOSS Community · Mentor, Project Thrinethra.

**Contact data on CV:** email `danindu.1dilmina@gmail.com`, two phone numbers, LinkedIn, GitHub `DaninduDilmina99`, X, Dribbble `Dani3_d`, Behance `Danindudilmina`, Instagram `Danie3_d`.

### 1.2 Differentiators (ranked by evidence strength)

1. **Scale and complexity of enterprise work at an early career stage.** Two 500+ screen products, a 150+ screen redesign and two 100+ screen extensions in under three years. Few portfolios at this level can show this.
2. **Flow-first information architecture for a technical B2B domain.** Message Hub (carriers, accounts, agreements, products, SMPP/HTTP channels) is the clearest IA story and the only commercial project where the CV says "owned".
3. **Problem diagnosis, not just execution.** Two CV bullets start with diagnosis: cognitive overload (Hutch payment) and requirement fragmentation (Hutch Selfcare). This is the language of a product designer, not a screen producer.
4. **Design-to-code fluency.** CS degree plus React/Next.js/Flutter/Storybook plus Figma Variables, Dev Mode and Plugin API plus token migration. This is the UX Engineer differentiator.
5. **AI-assisted workflow** (Claude with Figma MCP, AI design-system audits). Current and relevant, but must be shown as a workflow with outcomes, not a tool list.
6. **Rigorous, honest research framing** (see WhatsApp finding below). The published case study separates real vs modelled evidence carefully. That integrity is itself a differentiator if it is presented consistently.

### 1.3 Best projects per capability

| Capability | Best evidence | Why |
|---|---|---|
| Enterprise UX | Message Hub | Owned, 500+ screens, BA/PO collaboration, usability tested |
| Research | Know the Room (WhatsApp) | Only project with fully documented method, synthesis, prioritisation and validation plan. Caveat: interviews are modelled. |
| Field research (if confirmed real) | Reconnect | 13 interviews across 3 contexts. Status of evidence not yet verified. |
| Design systems | AIA+ (working inside an enterprise DS at scale), Know the Room (built a reference DS from measured iOS values) | No project yet documents **building or migrating** a token system, although the CV lists token migration and multi-brand theming |
| Cognitive load / journey simplification | Hutch Online Payment | Clear problem→solution arc |
| Product strategy | Hutch Selfcare Super App proposal | Structural proposal from observed fragmentation |
| Data-intensive UI | Hutch Sales Analytics, Karadana, Message Hub | |
| Technical | None yet documented | No public code demonstrating the front-end skills. The portfolio site itself becomes the first evidence. |

### 1.4 Missing evidence

- **No visual assets for any commercial project.** No screenshots, IA diagrams, flows, or Figma links were supplied.
- **No permission status** for Omobio, AIA, Hutch, Airtel, Hemas or Karadana work.
- **Usability testing on Message Hub:** how many sessions, with whom, what changed as a result. CV only says "validated through usability testing".
- **Hutch payment:** how cognitive overload was diagnosed (heuristic review, analytics, testing?), and whether the redesign shipped.
- **Super App:** was the proposal adopted, or only proposed?
- **Design-system / token migration work:** which project? CV skill list mentions it, no bullet does.
- **Team composition** on each project (other designers, BAs, POs, developers).
- **Dates per project** (only role-level dates exist).
- **Outcome data:** none exists on the CV. That is acceptable. The portfolio must not invent any.

---

## 2. LinkedIn audit

**Status: not completed.** LinkedIn serves logged-out visitors an auth wall (HTTP 999, redirect to `/authwall`). This session has no signed-in browser. No attempt was made to bypass this.

What is known indirectly:
- Behance links to `https://www.linkedin.com/in/danindudilmina` (matches the brief).

**Needed from you:** either paste your LinkedIn Headline, About, Experience descriptions, Certifications, Recommendations and Featured items, or export your profile (LinkedIn → Settings → Data privacy → Get a copy of your data → Profile) and add the PDF to the session.

---

## 3. Behance audit

**Profile (public):** Danindu Dilmina · "UX Engineer" · Omobio (Pvt) Ltd · Colombo 04, Bambalapitiya · 362 project views · 22 appreciations · 8 followers · Member since 15 May 2017. Links: Facebook, Instagram (`dani3_d_`), LinkedIn.

### 3.1 Project-by-project classification

| # | Project | Published | Type | Engagement (appr./views) | Assessment | Class |
|---|---|---|---|---|---|---|
| 1 | [Know the Room · WhatsApp Status Privacy UX Case Study](https://www.behance.net/gallery/258171689/Know-the-Room-WhatsApp-Status-Privacy-UX-Case-Study) | 7 Nov 2026 | Independent concept redesign, full case study | 0 / 4 | Strongest public work by a wide margin. Editorial layout, clear numbered narrative (20 sections), mental-model diagram, ranked findings, workaround table, personas built on behaviours, severity heatmap, 5 design principles, "12 ideas to 6" triage, annotated hi-fi iOS screens, metrics framework, 5-step validation plan, cited sources. Explicitly labels modelled vs real evidence and non-affiliation. | **A. Portfolio-ready** |
| 2 | [Educational platform landing page · Tute Master](https://www.behance.net/gallery/189740697/Educational-platform-websitelanding-page-UIdesign) | 23 Jan 2024 | Visual UI shot, landing page | 9 / 127 | Competent visual UI, no problem, users or process. Most viewed project, but signals "visual designer", not "UX engineer". | **D. Archive** (link from "Earlier work" only) |
| 3 | [IT Company Logo Design and Branding · TechDoz](https://www.behance.net/gallery/189361567/IT-Company-Logo-Design-and-Branding-TechDoz) | 19 Jan 2024 | Logo and branding | 3 / 38 | Off-positioning (graphic design). | **D. Exclude** |
| 4 | [Food Service Platform · Flavora Foods](https://www.behance.net/gallery/189328753/Food-Service-Platform-Flavora-Foods-UI-Design) | 18 Jan 2024 | B2B marketplace UI concept | 2 / 41 | Interesting B2B premise (restaurants ↔ manufacturers) but presented as UI only. Could become a case study only if real process material exists. | **B/C. Needs case-study documentation**, otherwise archive |
| 5 | [Unveiling The Wine Shop](https://www.behance.net/gallery/183427863/Unveiling-The-Wine-Shop-UI-Design) | 30 Oct 2023 | E-commerce UI concept | 2 / 24 | Visual exercise; description states it is inspired by Silver Oak Winery. | **D. Archive** |
| 6 | [Campus Chronicles: A Play of Shadows](https://www.behance.net/gallery/183222689/Campus-Chronicles-A-Play-of-Shadows) | 27 Oct 2023 | Photography | 1 / 13 | Not UX. Possible "outside work" note on About page. | **D. Exclude** |
| 7 | [Kandy streets and wandering lives!](https://www.behance.net/gallery/183221947/Kandy-streets-and-wandering-lives) | 27 Oct 2023 | Photography | 0 / 17 | As above. | **D. Exclude** |
| 8 | [Plant selling shop website · Plantation](https://www.behance.net/gallery/183050737/Plant-selling-shop-website-Plantation) | 25 Oct 2023 | E-commerce UI concept + logo | 3 / 66 | Visual exercise. | **D. Archive** |
| 9 | [Coffee Cup Mobile Application](https://www.behance.net/gallery/182933727/Coffee-Cup-Mobile-Application) | 23 Oct 2023 | Mobile UI concept | 2 / 32 | Visual exercise. | **D. Archive** |

**Recommendation:** Only *Know the Room* earns a place in Selected Work. The 2023/early-2024 UI concepts date from before the Omobio role. Featuring them next to enterprise work would weaken the positioning. Keep them reachable via a single "Earlier visual explorations on Behance" link. Photography can appear as one human line on the About page if you want it.

Behance also lacks any commercial project. That is the main gap between your CV and your public presence.

### 3.2 Critical finding: research evidence wording

> **Correction, 29 November 2026.** Danindu has confirmed that Know the Room included **two simulated interviews**, not twelve. The published Behance and Medium versions (quoted below) still say twelve modelled interviews; they are out of date. The website now follows the corrected method. See `CONTENT_CORRECTIONS.md`.

The *Know the Room* case study states in its research panel and its sources section:

> "The twelve interviews are modelled. They are simulated transcripts written for twelve recruiting profiles in Sri Lanka, each built from behaviour documented in that published research... They are not field data."

Its status line reads: "Concept, not yet tested with users. Validation plan included." Step 1 of the validation plan is "Real interviews".

The CV says: "**Conducted 12 discovery interviews** and secondary research".

These two statements conflict. A reviewer who reads both will notice, and it is the kind of inconsistency that damages trust more than any missing project. **The portfolio will use the case study's wording** (12 modelled interview transcripts grounded in peer-reviewed and published research, real field interviews planned), and I recommend updating the CV line to match. This needs your confirmation (see open questions).

The same question must be asked of Reconnect's "13 user interviews": were these real conversations with real people?

---

## 4. Inspiration analysis: gokulkrishnan.com

**Stack:** Framer (generator meta tag). Fonts: Manrope (display), Inter / Inter Display (UI and body), Fragment Mono and DM Mono (metadata). Awwwards "Honors" badge fixed to the right edge.

### 4.1 What it does well (principles to adopt)

| Principle | How it shows up | How we adapt it |
|---|---|---|
| **One-sentence hero, typography is the visual** | Huge grey grotesk sentence, final word in white and cycling (branding / user experience / interactive experiences). No image, no illustration. | Statement-led hero built from type alone. Our own sentence, with no cycling-word mechanic (it is Gokul's signature). |
| **Visible structure** | Faint 8-column grid lines drawn behind the hero; small crosshair markers. Reads as "a designer built this". | Expose structure in our own way: an information-architecture motif (nodes, levels, index numbers) that relates to your actual specialism. Not vertical grid lines. |
| **Monospace metadata strip** | "Oh, Hello there!" · live dot · London · local time · temperature. | A metadata line with real, useful facts (role, location, local time in Colombo, availability if confirmed). No weather. |
| **One project per row, very large** | Six full-width rounded cards, each with year (mono, left), category (mono, right), large title, then the image. Each card takes the project's brand colour. | Large, one-at-a-time project rows with mono metadata. Our cards carry **more** information (problem, role, scale), because recruiters scan for that. Client colour used only inside the project's own frame. |
| **Restraint** | Only four nav items. No skill grids, no testimonials, no stat counters. | Same discipline. |
| **Case-study header pattern** | Title → one-line product description → problem / solution two-column → narrative paragraph + metadata sidebar (year, timeframe, tools, category) → numbered image captions (01–07) → "see also". | Keep the metadata sidebar and numbered sections. Expand problem/solution into a fuller, evidence-labelled narrative. |
| **About page as data** | `.experience 12 years` · `.location` · `.freelance Available` · timeline · "stack" list pairing tool with purpose (Figma: product design). | The "tool + what I use it for" pairing directly satisfies your brief's rule that technologies must explain their contribution. |

### 4.2 Weaknesses to avoid (where your portfolio can be better)

- **Thin case-study reasoning.** Captions such as "Eight user personas collected" and "Project challenges include user adoption, feature prioritization, accessibility compliance..." name activities without decisions or evidence. Your Know the Room case study is already far stronger here.
- **Inconsistent facts.** Homepage says "9+ years of experience"; About says "12 years". Exactly the kind of error your evidence policy prevents.
- **Card images are the only content.** When images fail to load (as they did here), cards are empty coloured rectangles. Our cards must stay meaningful with text alone (this also matters for confidential projects with no imagery).
- **Dark-only, low-contrast grey hero text.** The grey hero type is near the WCAG limit. We will verify contrast for every token.
- **Generic phrasing** ("A passionate designer and I love what I do"), which your brief explicitly bans.

---

## 5. Portfolio best practices for target roles

Based on established hiring-practice knowledge from design-leadership writing and portfolio reviews (practitioner consensus, not a cited study). Verify against specific job descriptions you are targeting.

### 5.1 The first 30 to 60 seconds

A reviewer's first pass typically answers four questions, in order:
1. **What kind of designer is this?** One line. Role + domain + level.
2. **Have they worked on things like ours?** Recognisable product types, industries, scale.
3. **Can I see how they think?** One case study opened, skimmed by headings and images.
4. **Is anything off?** Inconsistency, inflated claims, broken links, generic copy.

Implications:
- Positioning visible without scrolling at 1440 px and 390 px.
- Project cards that work without opening them: problem in one line, role, scale, status.
- Case studies scannable by headings alone (a reader who only reads H2s should get the story).
- A short "TL;DR" block at the top of every case study: problem, role, what I did, outcome or status.

### 5.2 By target role

| Role | What reviewers look for | Where your portfolio answers it |
|---|---|---|
| Product Designer | Problem framing, trade-offs, cross-functional work, outcomes | Hutch payment, Super App proposal, Know the Room triage |
| Enterprise Product Designer | Complex domain modelling, IA, data-dense UI, power-user workflows, roles and permissions | Message Hub, AIA admin portal, dashboards |
| UX Engineer | Prototyping in code, component thinking, handoff quality, tokens, the portfolio site itself | Site built in Next.js and documented; token/DS work (evidence needed) |
| Design Systems Designer | Component API thinking, tokens, theming, documentation, adoption | **Weakest area of evidence.** CV claims token migration and multi-brand theming without a project. |
| UX Designer / Senior UI/UX | Research method, journeys, usability testing, iteration | Know the Room, Reconnect, Message Hub testing |

### 5.3 Case-study craft

- Lead with the problem and your role, not with the product's marketing pitch.
- Show decisions: "we considered X and Y, chose Y because...". The "12 ideas to 6" section in Know the Room is the model to follow.
- Label evidence (shipped / proposed / concept; field research / modelled / secondary).
- For NDA work: describe structure and reasoning, use redacted or rebuilt diagrams, say what is confidential. A clearly explained confidential case beats a padded one.
- 5 to 8 minute read for flagship studies; 2 to 3 minutes for secondary ones.

### 5.4 Recruitment usability

- Resume downloadable in one click from every page, PDF, under 1 MB, filename with your name.
- Email visible as text (copyable), not only behind a button.
- Fast on mobile (many first opens come from a LinkedIn message on a phone).
- No password walls on the main case studies. If NDA forces a password, offer an open summary.

### 5.5 Accessibility and performance baseline

WCAG 2.2 AA (contrast, focus visible, target size 24 px minimum, reduced motion, semantic headings), LCP under 2.5 s, CLS under 0.1, self-hosted fonts, responsive images with explicit dimensions.

---

## 6. Cross-source inconsistencies

| Item | CV | Behance | Brief | Recommendation |
|---|---|---|---|---|
| WhatsApp research | "Conducted 12 discovery interviews" | "12 interviews are modelled... not field data" | "12 discovery interviews" | Use Behance wording; update CV |
| Title | UI/UX Engineer (Associate) | UX Engineer | UX Engineer · Product Designer | Portfolio headline "UX Engineer & Product Designer"; job title in timeline stays "Associate UI/UX Engineer" (factual) |
| Instagram | Danie3_d | instagram.com/dani3_d_ | n/a | Not needed on portfolio; fix whichever is wrong |
| GitHub | DaninduDilmina99 | n/a | "verify" | Two accounts exist: `DaninduDilmina99` (7 repos: university projects, an older `danie_portfolio`, `TrueVoice-main` 2025) and `Danindudilmina` (this repo, empty). Decide which one represents you publicly. |
| Location | Colombo | Colombo 04, Bambalapitiya | Colombo | Show "Colombo, Sri Lanka" only |
| Accessibility | WCAG 2.1 AA | n/a | WCAG 2.2 AA | Site targets 2.2 AA; CV may say 2.2 once demonstrated |
| Medium | not on CV | Links `medium.com/@danieee.me` | not mentioned | Consider adding Medium to contact links (article is your long-form evidence) |

---

## 7. Research limitations

1. LinkedIn not reviewed (auth wall).
2. Medium article not reviewed (host not allowed). Behance version used instead.
3. Gokul's project imagery not visible (Framer CDN not allowed). Analysis covers structure, type and copy only.
4. Behance image-based content was read visually from screenshots; small text in the hi-fi feature screens (sections 10 to 17 of Know the Room) was not transcribed.
5. No project files, Figma links or screenshots for commercial work exist in this repository or session.
6. Best-practice section reflects practitioner consensus rather than a new survey.

---

## 8. Addendum: verification after Phase 2 (28 November 2026)

- **Medium article read in full** (after `medium.com` was allowed). It confirms the Behance wording: "The twelve interviews are modelled… They are not field data," and "Status: concept. Not yet tested with users." The site follows the Medium original.
- **Public company research** was carried out for Omobio, AIA Sri Lanka, Hutch, Airtel Lanka / Dialog and Hemas. Findings are recorded in `CONTENT_INVENTORY.md` and appear on the site only inside labelled "Public context" boxes with sources.
- **No public information** was found for "Hemas Care" as a product (public results describe the separate Hemas Health app, which was not assumed to be the same product) or for the Karadana Tea Factory.
- **LinkedIn** remains unreviewed (auth wall).

## 9. Addendum: corrections and new information (29 November 2026)

| Topic | New information (from Danindu) | Effect |
|---|---|---|
| Know the Room research | Two simulated interviews; no field interviews | All counts, P-numbered quotes and "composite of modelled participants" claims removed from the site. Three Behance images with that wording removed; two cropped. Behance and Medium need updating by Danindu. |
| Message Hub design system | Initial component structure based on AIA's; adapted; colour and typography bindings migrated to Omobio tokens | New "From a familiar structure to Omobio’s own foundation" section on the Message Hub case study |
| Multi-brand admin-portal design system | Six portals (Hutch, AIA, Hemas, Airtel, SOR, Message Hub); on hold | New featured case study `/work/multi-brand-design-system/` |

These facts are not on the CV. They are recorded as Danindu's direct statements in `FACT_CHECK_REPORT.md`.
