# Information Architecture

## 1. Sitemap

```
/                         Home
/work                     Work index (all projects, grouped)
/work/message-hub         Case study · flagship
/work/multi-brand-design-system  Case study · on hold (added 29 Nov 2026)
/work/know-the-room       Case study · independent concept
/work/hutch-payments      Case study
/work/aia-plus            Case study
/work/hemas-care          Case study
/work/hutch-selfcare      Case study · short
/work/hutch-sales-analytics  Case study · short (public reference: HUTCH SMART SANDI)
/work/karadana-dashboard     Case study · short
/work/reconnect           Case study · short (only once artefacts exist)
/about                    About
/resume.pdf               Resume (static file)
/404                      Not found
/sitemap.xml, /robots.txt
```

Buildora has an index row with status "Early stage" and no link. A page is added when there is something real to show.

## 2. Navigation

| Item | Target | Behaviour |
|---|---|---|
| Name / wordmark | `/` | Home |
| Work | `/work` | Active state on `/work/*` |
| About | `/about` | |
| Resume | `/resume.pdf` | Opens the PDF in a new tab; labelled "Resume (PDF)" for screen readers |
| Contact | `#contact` | Scrolls to the closing contact section, present on every page |

The brief lists "Home". The wordmark serves as Home; a separate "Home" text link is added only in the mobile menu, where a wordmark-as-home is less discoverable.

**Mobile (below 768 px):** wordmark + "Menu" button opening a full-screen sheet. Focus is trapped inside, Esc closes it, focus returns to the button. Resume and email stay visible in the sheet footer.

**Availability indicator:** hidden until you confirm. When enabled, it is one line in the hero metadata, not a badge in the nav.

## 3. Page hierarchy

### Home `/`
1. **Hero**: headline, supporting line, metadata strip (role · Colombo · local time · availability if confirmed), actions: *View selected work* (primary), *About me*, *Resume*, *LinkedIn*.
2. **Selected work**: 5 projects, one per row. Each card shows index number, client / product, project title, industry, project type, one-line problem, role, period, scale, status label, and visual or editorial cover.
3. **What I do**: 3 practice areas, each tied to a project, instead of a 9-icon grid:
   - *Structure complex products*: IA, flows, data-dense interfaces (Message Hub, dashboards)
   - *Ground decisions in research*: research, journeys, usability testing (Know the Room, Hutch payment)
   - *Build systems engineers can use*: design systems, tokens, accessibility, handoff (AIA+, the site itself)

   The 9 expertise terms from the brief appear as tags inside these 3 areas.
4. **Experience**: compact timeline (3 roles + degree).
5. **About preview**: 2 to 3 sentences + portrait + link.
6. **Contact** (shared closing section): email as text with copy button, LinkedIn, Behance, GitHub, Medium (if approved), Resume.

### Work `/work`
- Group 1 "Client work at Omobio": 7 projects
- Group 2 "Independent research & product design": Know the Room, Reconnect, Buildora
- Row format: index · title · client · industry · year · status, linked when a page exists
- Footer line: "Earlier visual explorations (2023 to 2024) on Behance →"

### Case study `/work/[slug]`
See section 4.

### About `/about`
1. Introduction (who, where, what)
2. How I work: the design approach, written as 3 to 4 short principles drawn from your CV method (arrive → behave → need → structure → validate)
3. Experience (full timeline with one line per role)
4. Capabilities: research · IA & interaction · design systems · engineering, each with "used on" references
5. Tools, each with its purpose
6. Education
7. Beyond work: co-curricular list (President's Scout, AWS outreach design lead, AIESEC, CSSE Circle, FOSS, Project Thrinethra), plus photography if you want it
8. Contact

## 4. Case-study structure

Three depth tiers share one component set but differ in which sections appear. Layout varies per project through an optional hero visual style, section order and diagram types, so pages do not all look identical.

### Fixed header (all tiers)

```
[Client / Independent] · [Industry] · [Year]
Title
One-sentence summary
┌ Role ─────────┬ Scope ────────┬ Team ─────────┬ Status ───────┐
│ ...           │ 500+ screens  │ BA, PO, Dev   │ Shipped       │
└───────────────┴───────────────┴───────────────┴───────────────┘
TL;DR: Problem · What I did · Result or status (3 lines)
```

### Contribution ledger (all tiers)

| | |
|---|---|
| I designed | ... |
| Team contributed | ... |
| Client provided | ... (e.g. AIA design system) |
| Implemented | ... |
| Proposed only | ... |
| Validated | ... (method, or "Not yet validated") |
| Confidential | ... |

Rows with no content are omitted, never filled with filler.

### Section menu (brief's 20 sections, grouped)

| Group | Sections from brief | Flagship | Standard | Short |
|---|---|---|---|---|
| Context | 1 Intro, 2 Product & business context, 3 Problem, 4 Users | ● | ● | ● (merged) |
| Ownership | 5 Role, 6 Team | ledger | ledger | ledger |
| Discovery | 7 Research, 8 Existing evaluation, 9 Findings | ● | ● if evidence | ○ |
| Structure | 10 IA, 11 User flows | ● | ● | ● if central |
| Design | 12 Exploration, 13 Interaction, 14 Visual, 15 Design system | ● | selected | ○ |
| Proof | 16 Validation, 17 Iteration | ● if evidence | ● if evidence | ○ |
| Close | 18 Final solution, 19 Trade-offs, 20 Learnings | ● | ● | Learnings only |

● included · ○ omitted unless evidence appears

### Per-project plan

| Project | Tier | Sections planned with evidence available today |
|---|---|---|
| Message Hub | Flagship | Context, users (pending), ledger, IA (domain-object diagram from CV facts), flows, usability validation (details pending), learnings |
| Know the Room | Flagship | All groups; evidence status shown on research sections; links to Behance + Medium |
| Hutch Payments | Standard | Problem (cognitive overload), diagnosis method (pending), redesigned journey, interaction and feedback states (pending visuals) |
| AIA+ | Standard | Journeys around goals (claims, service requests), responsive architecture, working inside a client DS, admin portal |
| Hemas Care | Standard | Taking over a live product, Phase 2 scope, patient/admin consistency |
| Hutch Selfcare | Short | Fragmentation observed, Super App proposal (status Proposed), CR delivery; separate My Airtel note |
| Hutch Sales Analytics · Karadana | Short (each) | Information hierarchy; data visualisation (Hutch); IA restructure (Karadana) |
| Reconnect | Short | Research strategy, segmentation, MVP scope (once artefacts arrive) |

### Page footer (all case studies)
Next project → · Back to work · Contact section.

## 5. Content model (for implementation)

Content lives in typed data files, separate from components:

```ts
type Project = {
  slug: string; index: string; title: string;
  client: string; via?: "Omobio"; kind: "client" | "independent";
  industry: string; type: string; period: string;
  status: "Shipped" | "Delivered" | "Proposed" | "Concept" | "In progress" | "Early stage";
  summary: string; problem: string; role: string; scale?: string;
  featured?: number; tier: "flagship" | "standard" | "short" | "none";
  ledger: Partial<Record<LedgerKey, string>>;
  sections: Section[];     // typed blocks: text, diagram, image, quote(simulated flag), list
  assets: AssetRef[];      // each with approval + source
  external?: { label: string; href: string }[];
};
```

A build-time check fails the build if any rendered image has `approval !== "approved"`, or if a quote lacks a source label.

---

## As built (28 November 2026)

- Routes match the sitemap above. `/work/reconnect/` was built as a short case study from CV facts (labelled in progress). Buildora stays an index row with no page.
- Case-study template as built: breadcrumb → logo/industry/status → title → summary → meta grid → (cover) → "In short" (problem / what I did / result or status) beside the **contribution ledger** → numbered sections (`01.01`, `01.02`…) with public-context boxes, diagrams, figures, quotes, notes → original presentations → next project.
- Contact is a shared closing section in the footer of every page (`#contact`).
- 29 Nov 2026: added `/work/multi-brand-design-system/` (featured #2). Homepage now features six projects. Know the Room research section renamed "Research method, stated plainly".
