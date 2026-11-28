# Design System

## 1. Visual direction exploration

Three directions were evaluated against three tests: (1) the craft bar set by gokulkrishnan.com, (2) your identity as an enterprise UX engineer, and (3) recruiter usability (scan speed, readability of long case studies, mobile).

### A. Minimal editorial
Warm paper background, black type, generous margins, hairline rules, a small mono metadata layer. Reads like a well-set design publication.
- Gokul bar: matches its restraint; differs from its dark, colour-block cards.
- Identity: suits long-form reasoning; can feel quiet for an "engineer".
- Recruiter usability: best of the three for reading 5 to 8 minute case studies.

### B. Bold typography-led
Dark ground, oversized grotesk headlines across the full width, project names as huge type, colour reserved for imagery.
- Gokul bar: closest to the reference, which is the problem: it would look derivative.
- Identity: confident, but oversized type competes with dense enterprise content and diagrams.
- Recruiter usability: weaker for long reading; dark long-form text tires faster.

### C. Contemporary product designer
Light UI-like surface, rounded cards, soft shadows, chips, bento grids.
- Gokul bar: falls below it; this is the most template-like pattern in portfolios today.
- Identity: signals "app UI designer" rather than "systems and structure".
- Recruiter usability: familiar, but forgettable.

### Selected: A, with B's confidence. Working name "Blueprint editorial"

An editorial paper layout (A) with B's confidence in scale for the hero and section openers only, and one structural idea that belongs to you: **the information-architecture index.** Every section and project carries a hierarchical index (`01`, `01.2`), hairline rules show the grid like a set page, and diagrams are drawn in a single line weight like a blueprint. The motif is literally your specialism: structure made visible.

Why it beats the alternatives: it is original against the reference, it reads well at length, it keeps confidential case studies attractive without screenshots (type and diagrams carry the page), and the accent colour comes from your existing personal imagery rather than any client.

## 2. Colour

Neutral foundation, one accent. The accent comes from the cyan in your CV and Behance portrait, so the site continues an identity you already use.

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `paper` | `#F4F3EF` | Page background | n/a |
| `paper-2` | `#ECEBE6` | Inset panels, figure backgrounds | n/a |
| `ink` | `#111214` | Primary text, dark sections | 16.9:1 on paper |
| `ink-2` | `#3D3F44` | Secondary text | 9.5:1 on paper |
| `ink-3` | `#5A5D63` | Metadata, captions | 6.0:1 on paper |
| `rule` | `#D6D5CF` | Hairlines (non-text) | n/a |
| `accent` | `#0B6A93` | Links, index numbers, focus ring on paper | 5.4:1 on paper |
| `signal` | `#2BB3E8` | Accent on ink sections; decorative strokes on paper (never text on paper) | 7.8:1 on ink |
| `on-ink-2` | `#9A9DA3` | Secondary text on ink | 6.9:1 on ink |

Client colours never appear in the personal UI. Client logos are shown monochrome (ink), in their own project contexts only.

Theme: light only, as a deliberate choice. The case-study artwork (including Know the Room) is designed on light grounds, and print-like reading suits long case studies. The closing contact section and the footer use the ink ground for rhythm.

## 3. Typography

| Role | Family | Why |
|---|---|---|
| Display + body | **Geist** (variable, self-hosted) | Precise, engineered grotesk; excellent at text sizes; signals "engineer" without coldness |
| Accent | **Instrument Serif** italic | Used for one or two words per heading at most, as an editorial voice. Never for body. |
| Metadata | **Geist Mono** | Indexes, labels, dates, statuses: the "structure" layer |

Scale (fluid, `clamp`, 375 px → 1440 px):

| Token | Size | Line height | Tracking | Use |
|---|---|---|---|---|
| `display` | 44 → 96 px | 0.98 | -0.035em | Home hero only |
| `h1` | 38 → 72 px | 1.02 | -0.03em | Page and case-study titles |
| `h2` | 28 → 44 px | 1.08 | -0.025em | Section headings |
| `h3` | 20 → 24 px | 1.25 | -0.01em | Sub-sections, card titles |
| `lead` | 19 → 23 px | 1.45 | -0.01em | Intro paragraphs |
| `body` | 17 px | 1.6 | 0 | Body copy, max 68ch |
| `small` | 15 px | 1.5 | 0 | Captions |
| `mono` | 12 → 13 px | 1.4 | 0.02em, uppercase | Labels, indexes |

## 4. Spacing and grid

- Base unit 4 px. Steps: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160.
- Section rhythm: 96 px mobile, 160 px desktop between top-level sections.
- Grid: 12 columns, 24 px gutters, max content width 1320 px, side margins 20 px (mobile) → 40 px (desktop).
- Reading column: 68ch max for body text. Case-study text sits in columns 5 to 11 on desktop with the section index in columns 1 to 3.

## 5. Components

| Component | Notes |
|---|---|
| `SiteHeader` | Wordmark left, 4 links right. Becomes "Menu" on mobile with a full-screen sheet (focus trap, Esc, restores focus). |
| `IndexLabel` | Mono label `01 · Selected work`. The structural motif. |
| `ProjectRow` | Home: one project per row. Left: index, client logo (mono), title, problem, meta grid (role, period, scope, status). Right: cover (real image when approved, otherwise a typographic cover). Whole row is a single link with a visible focus ring. |
| `TypeCover` | Editorial cover for projects without approved imagery: scope figure, domain terms and a line diagram. Never imitates a UI. |
| `StatusTag` | Shipped · Delivered · Proposed · Concept · In progress · Early stage. Text plus shape, so colour is never the only signal. |
| `CaseHeader` | Breadcrumb, title, summary, meta grid, TL;DR. |
| `Ledger` | The contribution ledger (I designed / Team / Client provided / Implemented / Proposed / Validated / Confidential). |
| `ContextNote` | Public-source context about the client, visually distinct (inset, "Public context" label, citations) from my contribution. |
| `Figure` | Image or diagram with caption and source line. |
| `Diagram` | SVG line diagrams built from stated facts; caption states what it is based on. |
| `Timeline` | Experience entries. |
| `ContactBlock` | Ink section with email (copy button), links, resume. |

## 6. Interaction and motion

- Reveal: content fades and rises 12 px once, when 15% visible. 500 ms, `cubic-bezier(.2,.7,.2,1)`.
- Project row hover: cover scales to 1.02, arrow moves 4 px, title underline draws in. Focus-visible triggers the same states.
- Hero: headline lines stagger in on first load (60 ms apart).
- Local time in the hero metadata updates each minute (Colombo, GMT+5:30).
- Copy email: button announces "Copied" through an `aria-live` region.
- `prefers-reduced-motion: reduce` turns off every transform and transition; content is never hidden waiting for an animation.
- No parallax, no scroll-jacking, no custom cursor, no animation library (CSS + IntersectionObserver only).

## 7. Responsive rules

| Width | Behaviour |
|---|---|
| 375 to 767 | Single column. Mobile menu. Project rows stack cover above text. Meta grid 2 columns. Case-study index labels sit above headings. |
| 768 to 1023 | Two-column meta grids; project rows still stacked with a wider cover. Inline nav. |
| 1024 to 1439 | 12-column grid; project rows side by side (5/7 split, alternating). Case-study index column appears. |
| 1440+ | Content capped at 1320 px; hero display size maxes out; margins grow. |

Touch targets are at least 44 × 44 px on mobile, and 24 × 24 px minimum everywhere (WCAG 2.2).

## 8. Accessibility rules

- Focus ring: 2 px `accent` outline, 3 px offset, on every interactive element.
- Skip link to main content.
- One `h1` per page; heading levels never skip.
- Images: descriptive alt text; diagrams also have a text equivalent.
- Links that open new tabs or files say so to screen readers.
