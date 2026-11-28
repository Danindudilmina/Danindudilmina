import type { Project } from "./types";

/*
  Source rules (docs/CONTENT_INVENTORY.md):
  - "What I did" comes only from the CV (or, for Know the Room, from Danindu's
    own published case study on Behance and Medium).
  - Public company context sits inside `context` blocks, with sources, and is
    never mixed into contribution statements.
  - No metrics, quotes, outcomes or interface details are invented.
  - Project dates for Omobio client work reflect the CV role period.
*/

const ROLE_PERIOD = "2024 – Present";

export const projects: Project[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: "message-hub",
    index: "01",
    title: "Message Hub",
    client: "Omobio",
    logo: { src: "/logos/omobio.png", alt: "Omobio", height: 18 },
    kind: "client",
    industry: "Enterprise telecommunications",
    type: "Enterprise SaaS · SMS hubbing platform",
    period: ROLE_PERIOD,
    year: "2024–",
    status: "Usability-tested",
    role: "UX owner",
    scope: "500+ screens",
    scopeFigure: "500+",
    scopeLabel: "screens",
    summary:
      "Owning the UX of Omobio’s in-house SMS hubbing platform: mapping operator workflows across carriers, accounts, agreements, products and SMPP/HTTP channels into one flow-first information architecture.",
    problem:
      "Operators work across carriers, agreements, products and technical channels that depend on each other. The structure had to let them finish a task end to end.",
    coverTerms: ["Carriers", "Accounts", "Agreements", "Products", "SMPP / HTTP"],
    featured: 1,
    hasPage: true,
    readingTime: "5 min read",
    tldr: {
      problem:
        "A messaging platform where one piece of operational work crosses several connected business and technical objects.",
      did:
        "Owned the UX. Worked with Business Analysts and Product Owners to map operator workflows, then built a flow-first information architecture across 500+ screens.",
      result: "Validated through usability testing so operators can complete tasks end to end.",
    },
    ledger: {
      designed:
        "UX ownership of the platform: workflow mapping, information architecture and interaction design across 500+ screens.",
      team: "Business Analysts and Product Owners brought requirements and operator workflow knowledge.",
      validated: "Usability testing with the flow-first structure.",
      confidential: "Screens, data, partner details and test findings are internal to Omobio.",
    },
    sections: [
      {
        id: "context",
        title: "A platform that sits between networks",
        accent: "between",
        blocks: [
          {
            type: "p",
            text: "Message Hub is Omobio’s in-house SMS hubbing platform. I own its user experience, working day to day with Business Analysts and Product Owners.",
          },
          {
            type: "context",
            title: "Public context: what SMS hubbing is",
            body: [
              "SMS hubbing is a structure for exchanging SMS traffic between operators through an intermediary hub, rather than every operator maintaining a direct connection and agreement with every other. The GSMA documents the model in its IR.75 hubbing architecture.",
              "Omobio is a Colombo-headquartered telecom solutions company founded in 2011. Its public portfolio covers messaging, A2P (application-to-person) services, core network products and digital platforms for mobile operators.",
            ],
            sources: [
              { label: "Wikipedia: SMS hubbing", href: "https://en.wikipedia.org/wiki/SMS_hubbing" },
              { label: "GSMA IR.75 (PDF)", href: "https://www.gsma.com/newsroom/wp-content/uploads/IR.75-v2.0.pdf" },
              { label: "Omobio", href: "https://www.omobio.net/" },
            ],
          },
        ],
      },
      {
        id: "problem",
        title: "Many objects, one piece of work",
        accent: "one",
        blocks: [
          {
            type: "p",
            text: "The platform has to represent carriers, customer accounts, commercial agreements, products, and the SMPP and HTTP channels that carry traffic. Each is a real thing with its own configuration, and each depends on others.",
          },
          {
            type: "p",
            text: "The easiest structure to build mirrors the data model: one section per object. It is also the structure that makes operators do the joining-up in their heads, because a single piece of operational work usually touches several objects in sequence.",
          },
          {
            type: "diagram",
            id: "message-hub-domain",
            alt: "Diagram of the five object types named in the project: carriers, accounts, agreements, products and SMPP/HTTP channels, with a single operator task line crossing all of them.",
            caption:
              "Diagram: the object types named on my CV, crossed by a single operator task. Relationships are simplified; the production model is confidential.",
          },
        ],
      },
      {
        id: "approach",
        title: "Mapping the work before the screens",
        accent: "work",
        blocks: [
          {
            type: "p",
            text: "Together with the Business Analysts and Product Owners, I mapped how operators actually move through their work across carriers, accounts, agreements, products and channels. Those workflow maps became the backbone of the information architecture.",
          },
          {
            type: "cards",
            columns: 3,
            items: [
              {
                kicker: "01",
                title: "Map operator workflows",
                body: "Trace each task across the objects it touches, with BAs and POs who know the domain and the requirements.",
              },
              {
                kicker: "02",
                title: "Structure by flow",
                body: "Organise navigation and screens around the order work happens, so related objects arrive when the task needs them.",
              },
              {
                kicker: "03",
                title: "Validate with users",
                body: "Validate the structure through usability testing, so operators can complete tasks end to end.",
              },
            ],
          },
        ],
      },
      {
        id: "flow-first",
        title: "Why flow-first",
        accent: "flow-first",
        blocks: [
          {
            type: "p",
            text: "A flow-first information architecture starts from the task, not the table. The objects still exist and are still editable on their own, but the primary paths follow operator work from start to finish.",
          },
          {
            type: "list",
            items: [
              "Operators should not need to know where each object lives to finish a job.",
              "Dependencies between objects are surfaced inside the flow instead of discovered later.",
              "New capabilities can be added as flows without reshuffling the whole navigation.",
            ],
          },
          {
            type: "note",
            title: "Scale",
            body: "At 500+ screens, the information architecture is what keeps the product coherent. Every new screen has to have an obvious place in an existing flow.",
          },
        ],
      },
      {
        id: "validation",
        title: "Validated with usability testing",
        accent: "usability",
        blocks: [
          {
            type: "p",
            text: "The structure was validated through usability testing, with the goal that operators complete tasks end to end. Session details and findings are internal to Omobio, so they are not reproduced here.",
          },
        ],
      },
      {
        id: "shows",
        title: "What this project shows",
        accent: "shows",
        blocks: [
          {
            type: "list",
            items: [
              "Ownership of UX on a large, technical B2B product.",
              "Turning domain complexity into a navigable structure with BAs and POs.",
              "Using usability testing to validate information architecture, not only visuals.",
            ],
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "know-the-room",
    index: "02",
    title: "Know the Room",
    client: "Independent concept",
    kind: "independent",
    industry: "Consumer messaging · Privacy",
    type: "UX research & product design · iOS concept",
    period: "2026",
    year: "2026",
    status: "Concept · not yet user-tested",
    role: "UX research, product thinking, interaction & UI design",
    scope: "End-to-end case study",
    scopeFigure: "12 → 6",
    scopeLabel: "ideas triaged",
    summary:
      "A concept redesign of WhatsApp Status privacy, so the people who see your post are the people you meant, today and after your contact list keeps growing.",
    problem:
      "WhatsApp lets you choose who sees your Status, but the audience is built by ticking names from hundreds of contacts and goes out of date every time you save someone new.",
    cover: "know-the-room/ktr-01",
    coverTerms: ["Lists", "Privacy-First", "10-minute window"],
    featured: 2,
    hasPage: true,
    readingTime: "8 min read",
    disclaimer:
      "Independent concept work. Not affiliated with, or endorsed by, WhatsApp or Meta. Mockups are rebuilt from measured iOS screens for illustration.",
    external: [
      {
        label: "Full case study on Behance",
        href: "https://www.behance.net/gallery/258171689/Know-the-Room-WhatsApp-Status-Privacy-UX-Case-Study",
      },
      {
        label: "Long read on Medium",
        href: "https://medium.com/@danieee.me/know-the-room-redesigning-whatsapp-status-privacy-ac6950071ffc",
      },
    ],
    tldr: {
      problem:
        "The control exists, but using it costs more than the post is worth. Many people respond by posting less.",
      did:
        "Heuristic teardown, cited secondary research and 12 modelled interview transcripts; synthesis into findings, personas and principles; 12 ideas triaged to 6; high-fidelity iOS concept.",
      result:
        "A concept built on WhatsApp’s new Status lists: lists from chat groups, a Privacy-First mode for new contacts, a 10-minute audience fix and viewers grouped by list. Not yet tested; a 5-step validation plan is defined.",
    },
    ledger: {
      designed:
        "Everything: research design, synthesis, concept, interaction and UI design, and a reference design system rebuilt from measured iOS values.",
      validated:
        "Not yet validated with users. Real interviews are step one of the validation plan.",
      proposed: "All features are proposals. None are part of WhatsApp.",
    },
    sections: [
      {
        id: "research-note",
        title: "A note on the research",
        accent: "research",
        blocks: [
          {
            type: "note",
            title: "Real vs modelled evidence",
            body: "Secondary research is real and cited, including peer-reviewed work on WhatsApp privacy (Rashidi, Camp & Vaniea, NDSS 2017). The twelve interviews are modelled: simulated transcripts written for twelve recruiting profiles in Sri Lanka, each built from behaviour documented in published research. They were used to reason about motives and stress-test the concept. They are not field data. Quotes from them are marked “modelled”, and counts such as “9 of 12” describe the modelled set, not a population.",
          },
        ],
      },
      {
        id: "moment",
        title: "The moment it breaks",
        accent: "breaks",
        blocks: [
          {
            type: "quote",
            text: "That sentence, I saw your status, from a superior… I felt watched. I stopped, more or less overnight.",
            by: "P7 · bank officer, 42, Colombo",
            modelled: true,
          },
          {
            type: "p",
            text: "Nothing bad happened. He stopped posting anyway. The control he needed already existed: “My contacts except”. He opened it, saw more than a hundred bank contacts mixed in with everyone else, no way to select them together, and closed it.",
          },
          {
            type: "p",
            text: "**This project is about that gap: the control exists, but using it costs more than the post is worth.**",
          },
        ],
      },
      {
        id: "today",
        title: "A powerful control that asks you to do set algebra",
        accent: "set algebra",
        blocks: [
          {
            type: "p",
            text: "A heuristic teardown of Settings › Privacy › Status separated what works, and must survive any redesign, from what breaks.",
          },
          {
            type: "figure",
            image: "know-the-room/ktr-04",
            alt: "Annotated teardown of WhatsApp’s current Status privacy screen. Grey markers list what works: silent exclusion, summarised state, opt-in cross-posting and honesty about past posts. Red markers list what breaks: choosing strategies instead of people, a count instead of faces, a warning without a fix, and discovery only after damage.",
            caption: "Today’s screen. Grey markers: what works. Red markers: what breaks.",
          },
          {
            type: "p",
            text: "In May 2026 WhatsApp began rolling out Status lists. That confirmed the direction the research pointed to, and sharpened the brief: what do lists still leave unsolved?",
          },
        ],
      },
      {
        id: "insight",
        title: "People think in circles. The app hands them a phone book.",
        accent: "circles",
        blocks: [
          {
            type: "p",
            text: "Nine of the twelve modelled participants described their audience as groups: family, office, customers, tuition parents. The interface only understands individual numbers. Published work agrees: the NDSS 2017 study notes there is no custom group setting.",
          },
          {
            type: "figure",
            image: "know-the-room/ktr-05",
            alt: "Figure comparing how people describe their audience, as one named choice such as ‘Bank colleagues’, with what the setting needs: more than 100 separate ticks across 312 contacts.",
            caption: "The mental-model gap: the same intent as one choice, or as 100+ ticks. Illustrative, based on P7 (modelled).",
          },
        ],
      },
      {
        id: "findings",
        title: "Five findings, ranked by how much they hurt",
        accent: "ranked",
        blocks: [
          {
            type: "p",
            text: "Findings were ranked on frequency, emotional intensity and product impact. The first two, together with the core insight, are one problem: audiences that are hard to build, quietly go out of date, and so get abandoned.",
          },
          {
            type: "figure",
            image: "know-the-room/ktr-06",
            alt: "Five ranked findings: lists rot silently because new contacts leak in; when control costs more than the post people go quiet; one audience cannot serve both shop and family; discovery happens after the damage; and silent exclusion must be protected. Each is paired with a modelled quote.",
            caption: "Findings with counts from the modelled set.",
          },
          {
            type: "figure",
            image: "know-the-room/ktr-08",
            alt: "Table of seven workarounds people use, such as deleting contacts before posting or using a second phone, each mapped to the missing capability and the proposed feature that replaces it.",
            caption: "What people build when the product doesn’t. Three of seven workarounds stand in for a named audience.",
          },
        ],
      },
      {
        id: "personas",
        title: "Four behaviours, one broken moment",
        accent: "one broken moment",
        blocks: [
          {
            type: "p",
            text: "Personas are built on what people do with the setting, not demographics: Kavindi manages it and still gets caught out, Nuwan ignores it for reach, Roshan gave up on it, Anusha never found it. Each fails at the same stage, deciding who sees the post, in a different way.",
          },
          {
            type: "figure",
            image: "know-the-room/ktr-09",
            alt: "Four persona cards (Curator, Broadcaster, Withdrawer, Unaware) and a heatmap of pain severity by journey stage, where the ‘decide who sees’ stage is rated high for all four.",
            caption: "Severity ratings from journey maps of the modelled data.",
          },
        ],
      },
      {
        id: "principles",
        title: "Five rules every screen had to pass",
        accent: "Five rules",
        blocks: [
          {
            type: "cards",
            columns: 3,
            items: [
              { kicker: "01", title: "Speak in circles, not numbers", body: "“Family · 23” beats “28 excluded”." },
              { kicker: "02", title: "Ask at the moment of risk", body: "Saving a contact and sharing a post, not three menus deep." },
              { kicker: "03", title: "New people start outside", body: "For those who want it, a new number sees nothing until you decide." },
              { kicker: "04", title: "Always leave a way back", body: "Mistakes happen right after posting. Give a short, honest window." },
              { kicker: "05", title: "Never tell on anyone", body: "No feature may reveal that someone was excluded." },
            ],
          },
        ],
      },
      {
        id: "triage",
        title: "Most of the work was deciding what not to build",
        accent: "not",
        blocks: [
          {
            type: "p",
            text: "Twelve ideas came out of the insights. Each was mapped to a persona and an insight, then built, merged, deferred, or dropped because WhatsApp already has it. Auto-suggested starter lists were deferred: guessing “Family” from chat activity could feel like surveillance, and a wrong guess is a leak.",
          },
          {
            type: "figure",
            image: "know-the-room/ktr-11",
            alt: "Triage board sorting twelve solution ideas into four columns: built (six plus a guardrail), merged (three), deferred (one) and already exists (two).",
            caption: "From twelve ideas to six.",
          },
        ],
      },
      {
        id: "concept",
        title: "One idea, three moments",
        accent: "three moments",
        blocks: [
          {
            type: "p",
            text: "Lists are the foundation. The concept puts them to work at the three moments where audiences go wrong.",
          },
          {
            type: "figure",
            image: "know-the-room/ktr-13",
            alt: "Two iPhone screens: the Status privacy settings with named lists under the familiar modes, and a New list screen that builds a ‘Customers’ list from chat groups with a keep-in-sync toggle.",
            caption: "Lists you build from the groups you already have. Extend, don’t replace: “Except” and “Only” stay.",
            wide: true,
          },
          {
            type: "figure",
            image: "know-the-room/ktr-14",
            alt: "Three iPhone screens of the status composer showing the audience named with a head count, a per-post audience sheet, and a plain first-post question.",
            caption: "The audience gets a name and a head count at the moment of sharing.",
            wide: true,
          },
          {
            type: "figure",
            image: "know-the-room/ktr-15",
            alt: "Screens and a flow diagram for Privacy-First mode: when saving a new contact the user can choose a list, and synced contacts land in an Under review queue.",
            caption: "New contacts wait at the door. Privacy-First is opt-in; saving is never blocked.",
            wide: true,
          },
          {
            type: "figure",
            image: "know-the-room/ktr-16",
            alt: "Three iPhone screens showing a status whose audience can be changed for 10 minutes, then locks, and a viewer list grouped by list with people outside your lists flagged.",
            caption: "Ten minutes to fix it, and a clear view of who saw it. Ten minutes is an assumption to test.",
            wide: true,
          },
        ],
      },
      {
        id: "before-after",
        title: "Same screen, different question",
        accent: "different question",
        blocks: [
          {
            type: "p",
            text: "Before, the screen asks “which strategy?”. After, it asks “which people?”, and keeps asking whenever someone new arrives. The guardrail holds throughout: no notifications for exclusion, removal, review or list membership, and every removing action tells the poster “They aren’t notified.”",
          },
          {
            type: "figure",
            image: "know-the-room/ktr-18",
            alt: "Side-by-side comparison of the composer before, labelled with a count of excluded contacts, and after, labelled with a named list and head count, followed by a table comparing behaviour across six moments.",
            caption: "Before: recall who the 28 are. After: the audience by name and count.",
          },
          {
            type: "cards",
            columns: 3,
            items: [
              {
                title: "Why not make Privacy-First the default?",
                body: "The cost of being wrong is asymmetric. Opt in first, measure, then consider it for new accounts.",
              },
              {
                title: "Won’t Under review become a chore?",
                body: "It could, so it batches: multi-select, one badge count, assignment from the viewer sheet.",
              },
              {
                title: "Does resharing undermine everything?",
                body: "Partly. Defaulting it off for list posts is a recommendation, not a tested answer.",
              },
            ],
          },
        ],
      },
      {
        id: "measure",
        title: "How we’d know, and how I’d validate it",
        accent: "validate",
        blocks: [
          {
            type: "figure",
            image: "know-the-room/ktr-20",
            alt: "Emotion curve comparing current journey ratings with a projected hypothesis, plus six measures such as time to a safe audience and lapsed posters returning.",
            caption: "A hypothesis to test, not a result. Current scores are ratings from journey mapping.",
          },
          {
            type: "steps",
            items: [
              { title: "Real interviews", body: "8 to 12 discovery interviews across the four behaviours, to confirm or overturn the modelled findings." },
              { title: "Size it", body: "A survey (n ≥ 500, several markets) on withdrawal and workaround prevalence." },
              { title: "Concept test", body: "Group import vs manual lists vs save-time prompt, with clickable prototypes." },
              { title: "Usability test", body: "Build a safe audience on a phone with 500+ contacts; test the 10-minute window and flags." },
              { title: "Live for 8–12 weeks", body: "Do lists stay current? Does the review queue get cleared?" },
            ],
          },
        ],
      },
      {
        id: "reflection",
        title: "Reflection",
        blocks: [
          {
            type: "p",
            text: "The most important user never shows up in the data. Roshan files no complaints and causes no errors; he just stops posting. Designing for him meant treating silence as a signal. And while WhatsApp’s lists answer the obvious request, any audience goes out of date the day after you define it. The most useful design work here was about timing: the moment someone is saved, and the ten minutes after a post.",
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "hutch-payments",
    index: "03",
    title: "Online bill & reload payments",
    client: "Hutch",
    logo: { src: "/logos/hutch.png", alt: "Hutch", height: 16 },
    kind: "client",
    industry: "Telecommunications · Digital payments",
    type: "Payment journey redesign",
    period: ROLE_PERIOD,
    year: "2024–",
    role: "UI/UX Engineer (at Omobio)",
    scope: "150+ screens",
    scopeFigure: "150+",
    scopeLabel: "screens",
    summary:
      "Diagnosed cognitive overload in Hutch’s existing online payment flow and redesigned it as a goal-focused journey, so subscribers complete bill and reload payments with less mental effort.",
    problem:
      "The existing online payment flow asked subscribers to process too much at once for what are simple, frequent goals: pay a bill, or reload.",
    coverTerms: ["Pay bill", "Reload", "Confirm"],
    featured: 3,
    hasPage: true,
    readingTime: "3 min read",
    tldr: {
      problem: "Cognitive overload in the existing online payment flow.",
      did: "Diagnosed the overload and redesigned the flow as a goal-focused journey across 150+ screens.",
      result: "A journey built around the subscriber’s goal, so bill and reload payments take less mental effort.",
    },
    ledger: {
      designed: "Diagnosis of the existing flow and the redesigned goal-focused journey, 150+ screens.",
      confidential: "Production screens and flow details belong to Hutch.",
    },
    sections: [
      {
        id: "context",
        title: "A frequent task for millions of subscribers",
        accent: "frequent",
        blocks: [
          {
            type: "context",
            title: "Public context",
            body: [
              "Hutch (Hutchison Telecommunications Lanka) is Sri Lanka’s third-largest mobile network operator. Its self-care app publicly lists online reloads and postpaid bill payments by credit or debit card among its core features.",
            ],
            sources: [
              { label: "Wikipedia: Hutch (Sri Lanka)", href: "https://en.wikipedia.org/wiki/Hutch_(Sri_Lanka)" },
              { label: "Hutch App on the App Store", href: "https://apps.apple.com/lk/app/hutch-app/id1301125652" },
            ],
          },
          {
            type: "p",
            text: "Paying a bill and reloading are among the most repeated things a subscriber does with their operator. When a flow like this is heavy, the cost repeats every month.",
          },
        ],
      },
      {
        id: "diagnosis",
        title: "Diagnosis: cognitive overload",
        accent: "cognitive overload",
        blocks: [
          {
            type: "p",
            text: "I diagnosed the existing online payment flow as cognitively overloaded. Cognitive overload happens when an interface asks people to hold, compare or decide more than the task requires, so attention goes to the interface instead of the goal.",
          },
          {
            type: "p",
            text: "For payments, that cost is sharper than usual: people are handling money, and uncertainty at any step reads as risk.",
          },
        ],
      },
      {
        id: "redesign",
        title: "Redesign: start from the goal",
        accent: "goal",
        blocks: [
          {
            type: "p",
            text: "The redesign reorganises the flow as a goal-focused journey. Subscribers come with one of two goals, paying a bill or reloading, and each step shows what that goal needs and nothing else.",
          },
          {
            type: "diagram",
            id: "hutch-goal-journey",
            alt: "Diagram of a goal-focused journey: the subscriber starts from one of two goals, pay bill or reload, and each path moves through only the steps that goal needs before a single confirmation.",
            caption:
              "Diagram: the goal-focused principle behind the redesign, simplified. It is not the production flow, whose details belong to Hutch.",
          },
          { type: "p", text: "The principles behind a goal-focused journey:" },
          {
            type: "list",
            items: [
              "Goal first: the journey branches on what the subscriber came to do.",
              "One decision at a time, in the order the task needs it.",
              "Less to remember between steps, so the confirmation is easy to trust.",
            ],
          },
        ],
      },
      {
        id: "scale",
        title: "150+ screens of one journey",
        accent: "one journey",
        blocks: [
          {
            type: "p",
            text: "The redesign spans 150+ screens. A number like that for what looks like a simple task reflects the real surface of payments: two goals, multiple payment paths, and the states each step can be in.",
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "aia-plus",
    index: "04",
    title: "AIA+ customer experience",
    client: "AIA",
    logo: { src: "/logos/aia.svg", alt: "AIA", height: 18 },
    kind: "client",
    industry: "Insurance · Financial services",
    type: "Responsive mobile & web app · Admin portal",
    period: ROLE_PERIOD,
    year: "2024–",
    role: "UI/UX Engineer (at Omobio)",
    scope: "600+ screens",
    scopeFigure: "600+",
    scopeLabel: "screens",
    summary:
      "Mapping how customers arrive at and move through the AIA+ app, and designing journeys around core goals such as claims and service requests across 500+ responsive screens and a 100+ screen admin portal, within AIA’s design system.",
    problem:
      "Insurance customers arrive with a goal, such as making a claim or raising a service request. The app had to be organised around those goals on mobile, web and the admin side that serves them.",
    coverTerms: ["Claims", "Service requests", "Admin portal"],
    featured: 4,
    hasPage: true,
    readingTime: "3 min read",
    tldr: {
      problem: "Make a large insurance app navigable by what customers come to do.",
      did: "Mapped how customers arrive and move through the app; designed goal-based journeys across 500+ responsive mobile and web screens and 100+ admin portal screens, within AIA’s design system.",
      result: "Customer and admin experiences structured around the same core goals.",
    },
    ledger: {
      designed: "Customer journey mapping, and journey and screen design across the responsive app and the admin portal.",
      client: "AIA’s design system, which the work followed.",
      confidential: "Screens and internal processes belong to AIA.",
    },
    sections: [
      {
        id: "context",
        title: "Insurance, organised around intent",
        accent: "intent",
        blocks: [
          {
            type: "context",
            title: "Public context",
            body: [
              "AIA Insurance Lanka has publicly described AIA+ as a platform that brings policy management, premium payments, claims and real-time transaction updates into one digital experience, as part of AIA NOVA, its digital transformation programme.",
            ],
            sources: [{ label: "LMD: AIA+ launch coverage", href: "https://lmd.lk/?p=248293" }],
          },
          {
            type: "p",
            text: "My work started from a question that comes before any screen: how do customers arrive at the app, and what are they trying to get done when they do?",
          },
        ],
      },
      {
        id: "journeys",
        title: "Journeys built around core goals",
        accent: "core goals",
        blocks: [
          {
            type: "p",
            text: "I mapped how customers arrive at and move through AIA+, then designed journeys around their core goals, including claims and service requests. Organising by goal rather than by internal product structure keeps the most common reasons for opening the app close at hand.",
          },
          {
            type: "diagram",
            id: "aia-journeys",
            alt: "Diagram showing core customer goals, claims and service requests, flowing through a responsive customer app on mobile and web and connecting to an admin portal that handles them.",
            caption:
              "Diagram: the scope of the work as stated on my CV. Goal names come from the CV; the full goal list and screen flows are confidential.",
          },
        ],
      },
      {
        id: "responsive",
        title: "One journey, three surfaces",
        accent: "three surfaces",
        blocks: [
          {
            type: "cards",
            columns: 3,
            items: [
              { kicker: "Mobile", title: "Responsive customer app", body: "Part of 500+ responsive screens, designed for small screens first." },
              { kicker: "Web", title: "The same journeys on desktop", body: "The same goals and structure, adapted rather than reinvented." },
              { kicker: "Admin", title: "100+ admin portal screens", body: "The operational side that receives and handles what customers submit." },
            ],
          },
          {
            type: "p",
            text: "Working on both the customer app and the admin portal means seeing both sides of the same request: what the customer submits, and what the people handling it need.",
          },
        ],
      },
      {
        id: "system",
        title: "Working inside an established design system",
        accent: "established",
        blocks: [
          {
            type: "p",
            text: "All of this was designed within AIA’s design system. At this scale, that is a discipline in its own right: using existing components and patterns faithfully, and keeping 600+ screens consistent with a brand the client already owns.",
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "hemas-care",
    index: "05",
    title: "Hemas Care, Phase 2",
    client: "Hemas",
    kind: "client",
    industry: "Healthcare",
    type: "Mobile app · Admin portal",
    period: ROLE_PERIOD,
    year: "2024–",
    status: "Extends a live product",
    role: "UI/UX Engineer (at Omobio)",
    scope: "100+ screens",
    scopeFigure: "100+",
    scopeLabel: "Phase 2 screens",
    summary:
      "Took over the Hemas Care app and admin portal after its first release and designed 100+ Phase 2 screens that extend the live product while keeping patient and admin journeys consistent.",
    problem:
      "Phase 2 had to grow a product that real patients and staff were already using, on two connected surfaces, without breaking the patterns they knew.",
    coverTerms: ["Patient app", "Admin portal", "Phase 2"],
    featured: 5,
    hasPage: true,
    readingTime: "3 min read",
    tldr: {
      problem: "Extend a live healthcare product designed by someone else, across a patient app and an admin portal.",
      did: "Took over after the first release and designed 100+ Phase 2 screens.",
      result: "New capability added to the live product with patient and admin journeys kept consistent.",
    },
    ledger: {
      designed: "100+ Phase 2 screens across the app and admin portal, after taking over from the first release.",
      client: "The live Phase 1 product and its existing patterns.",
      confidential: "Features, screens and any patient-related information.",
    },
    sections: [
      {
        id: "context",
        title: "Inheriting a live product",
        accent: "live",
        blocks: [
          {
            type: "context",
            title: "Public context",
            body: [
              "Hemas Holdings is a diversified Sri Lankan group with healthcare as one of its core businesses. Public sources do not describe the Hemas Care product itself, so nothing about the product here is taken from them.",
            ],
            sources: [
              { label: "Hemas", href: "https://hemas.com/" },
              { label: "Wikipedia: Hemas Holdings", href: "https://en.wikipedia.org/wiki/Hemas_Holdings" },
            ],
          },
          {
            type: "p",
            text: "I took over the Hemas Care app and its admin portal after the first release. Designing Phase 2 of a live product is a different job from designing a new one: people already rely on the existing patterns, so every addition has to fit them.",
          },
        ],
      },
      {
        id: "two-sides",
        title: "Two sides of one service",
        accent: "one service",
        blocks: [
          {
            type: "p",
            text: "Healthcare products have at least two audiences: the patients using the app and the staff working in the admin portal. Whatever a patient does in the app has to land somewhere sensible for an administrator, and the other way round.",
          },
          {
            type: "diagram",
            id: "hemas-phase",
            alt: "Diagram with two lanes, patient app and admin portal. The live Phase 1 product is extended by Phase 2 on both lanes, with links between lanes marking journeys kept consistent.",
            caption: "Diagram: the shape of the Phase 2 work as stated on my CV. Feature specifics are confidential.",
          },
        ],
      },
      {
        id: "phase-2",
        title: "Extending without breaking",
        accent: "without breaking",
        blocks: [
          { type: "p", text: "Extending a live product while keeping its two sides consistent comes down to three disciplines:" },
          {
            type: "list",
            items: [
              "Read the live product first: its patterns, components and the journeys people already know.",
              "Design 100+ Phase 2 screens that extend those patterns rather than replace them.",
              "Check every new patient journey against its admin counterpart, so both sides stay consistent.",
            ],
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "hutch-selfcare",
    index: "06",
    title: "Selfcare change requests & a Super App proposal",
    client: "Hutch · Airtel",
    logo: { src: "/logos/hutch.png", alt: "Hutch", height: 16 },
    kind: "client",
    industry: "Telecommunications",
    type: "Self-care app evolution",
    period: ROLE_PERIOD,
    year: "2024–",
    status: "CRs delivered · Super App proposed",
    role: "UI/UX Engineer (at Omobio)",
    scope: "Agile CR delivery",
    scopeFigure: "CRs",
    scopeLabel: "in Agile sprints",
    summary:
      "Identified that change requests with conflicting requirements were fragmenting the Hutch Selfcare interface and proposed a Super App approach to give new features a scalable structure. Delivered those CRs, and one for the My Airtel app, within Agile sprints.",
    problem:
      "Each change request made sense alone. Together, with conflicting requirements, they were fragmenting the app.",
    coverTerms: ["Change requests", "Fragmentation", "Super App"],
    hasPage: true,
    readingTime: "2 min read",
    tldr: {
      problem: "Change requests with conflicting requirements were fragmenting the Hutch Selfcare interface.",
      did: "Identified the pattern, proposed a Super App structure for new features, and delivered the CRs in Agile sprints. Separately delivered a CR for My Airtel.",
      result: "CRs delivered. The Super App approach was a proposal.",
    },
    ledger: {
      designed: "Hutch Selfcare change requests; one change request for the My Airtel app.",
      proposed: "A Super App structure to give new Hutch Selfcare features a scalable home.",
      implemented: "Change requests delivered within Agile sprints.",
    },
    sections: [
      {
        id: "context",
        title: "Self-care apps grow by change request",
        accent: "change request",
        blocks: [
          {
            type: "context",
            title: "Public context",
            body: [
              "Hutch introduced a trilingual self-care app in 2020. Airtel Lanka offered the My Airtel app for prepaid and postpaid connections; Dialog Axiata completed its acquisition of Airtel Lanka in June 2024 and its amalgamation that August.",
            ],
            sources: [
              { label: "Sunday Times: Hutch trilingual self-care app (2020)", href: "https://www.pressreader.com/sri-lanka/sunday-times-sri-lanka/20200315/282965337169238" },
              { label: "Airtel: My Airtel app", href: "https://www.airtel.lk/category/my-airtel-app" },
              { label: "Dialog: acquisition of Airtel Lanka", href: "https://www.dialog.lk/news/dialog-axiata-completes-acquisition-of-airtel-lanka-and-initiates-amalgamation" },
            ],
          },
        ],
      },
      {
        id: "fragmentation",
        title: "Spotting fragmentation",
        accent: "fragmentation",
        blocks: [
          {
            type: "p",
            text: "Working through the Hutch Selfcare change requests, I identified that requests with conflicting requirements were fragmenting the interface. Delivering each one as specified would keep adding features without a structure to hold them.",
          },
          {
            type: "diagram",
            id: "selfcare-structure",
            alt: "Two diagrams side by side. Left: features added one change request at a time, attached unevenly to the app. Right: the proposed Super App structure, a shared core with features as consistent modules.",
            caption: "Diagram: the structural idea, simplified. The right side is a proposal, not a shipped architecture.",
          },
        ],
      },
      {
        id: "proposal",
        title: "Proposing a Super App structure",
        accent: "Super App",
        blocks: [
          {
            type: "p",
            text: "I proposed a Super App approach: a structure in which new features have a predictable, scalable place instead of competing for space in an existing layout. Alongside the proposal, I delivered the change requests themselves within Agile sprints.",
          },
          {
            type: "note",
            title: "Status",
            body: "The change requests were delivered. The Super App approach was a proposal; this page does not claim it was adopted.",
          },
        ],
      },
      {
        id: "airtel",
        title: "A separate change request for My Airtel",
        accent: "My Airtel",
        blocks: [
          {
            type: "p",
            text: "I also delivered one change request for the My Airtel app within Agile sprints. It is a separate piece of work from the Hutch Selfcare proposal.",
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "dashboards",
    index: "07",
    title: "Data-dense dashboards",
    client: "Hutch · Karadana",
    kind: "client",
    industry: "Telecommunications sales · Tea manufacturing",
    type: "Enterprise analytics dashboards",
    period: "2024",
    year: "2024",
    role: "UI/UX Engineer (at Omobio)",
    scope: "Two dashboards",
    scopeFigure: "50+",
    scopeLabel: "screens (Karadana Phase 2)",
    summary:
      "Two dashboards with the same core problem: put the data that matters most first. A sales analytics dashboard for Hutch’s internal sales teams, and the Phase 2 information architecture of the Karadana Tea Factory dashboard.",
    problem:
      "Dense operational data is only useful when the most important numbers are the first thing people see.",
    coverTerms: ["Information hierarchy", "Data visualisation", "Production data"],
    hasPage: true,
    readingTime: "3 min read",
    tldr: {
      problem: "Complex sales and production data that decision-makers need to read quickly.",
      did: "Structured Hutch’s sales data into a clear hierarchy and visualisations; restructured the Karadana dashboard IA (Phase 2, 50+ screens) through wireframes, user flows and interactive prototypes.",
      result: "One place for sales teams to track performance; factory decision-makers see the most important production data first.",
    },
    ledger: {
      designed: "Hutch Sales Analytics: information hierarchy and data visualisations. Karadana Phase 2: IA restructure, wireframes, user flows and interactive prototypes across 50+ screens.",
      confidential: "All business and production data.",
    },
    sections: [
      {
        id: "hutch-sales",
        title: "Hutch Sales Analytics Dashboard",
        accent: "Sales Analytics",
        blocks: [
          {
            type: "p",
            text: "I structured complex sales data for Hutch’s internal sales teams into a clear information hierarchy and data visualisations, giving them one place to track performance.",
          },
          { type: "p", text: "Structuring sales data into a hierarchy means answering three questions:" },
          {
            type: "list",
            items: [
              "Decide what is a headline, what is a trend, and what is a detail.",
              "Choose visualisations by the question each one answers.",
              "Bring scattered views into one place, so performance is tracked consistently.",
            ],
          },
        ],
      },
      {
        id: "karadana",
        title: "Karadana Tea Factory dashboard, Phase 2",
        accent: "Phase 2",
        blocks: [
          {
            type: "p",
            text: "During my trainee period at Omobio, I restructured the information architecture of the Karadana Tea Factory dashboard for Phase 2, across 50+ screens. I explored directions through wireframes, user flows and interactive prototypes, so factory decision-makers see the production data that matters most first.",
          },
          {
            type: "diagram",
            id: "dashboard-hierarchy",
            alt: "Three-level diagram of information hierarchy: a glance level with the most important figures, an explore level with trends and comparisons, and a detail level with records.",
            caption: "Diagram: the hierarchy principle behind both dashboards. No real data is shown.",
          },
          {
            type: "note",
            title: "Public context",
            body: "No public information about this factory was found or used. Production data is confidential.",
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "reconnect",
    index: "08",
    title: "Reconnect",
    client: "Independent product",
    kind: "independent",
    industry: "Community · Education",
    type: "UX research & product design",
    period: "In progress",
    year: "2026",
    status: "In progress",
    role: "End-to-end UX research & product design (lead)",
    scope: "13 interviews · 8-module MVP",
    scopeFigure: "13",
    scopeLabel: "user interviews",
    summary:
      "A school and alumni community networking app for the Sri Lankan market. Research across urban, regional and rural contexts, turned into personas, journey maps, prioritised insights and a scoped MVP of 8 core modules with a phased rollout plan.",
    problem:
      "School communities in Sri Lanka span very different contexts. One product has to work for urban, regional and rural members.",
    coverTerms: ["Urban", "Regional", "Rural"],
    hasPage: true,
    readingTime: "2 min read",
    tldr: {
      problem: "Design a school and alumni community platform that works across very different Sri Lankan contexts.",
      did: "Leading end-to-end UX research and product design, drawing on 13 user interviews across urban, regional and rural contexts.",
      result: "Personas, journey maps, prioritised insights, an 8-module MVP scope and a phased rollout plan. Work in progress.",
    },
    ledger: {
      designed: "Research, synthesis, MVP scoping and product design.",
      validated: "Not yet launched.",
    },
    sections: [
      {
        id: "research",
        title: "Research across three contexts",
        accent: "three contexts",
        blocks: [
          {
            type: "p",
            text: "The work draws on 13 user interviews across urban, regional and rural contexts. Covering all three matters because access, connectivity and how school communities stay in touch differ between them.",
          },
          {
            type: "diagram",
            id: "reconnect-funnel",
            alt: "Diagram of the process from 13 interviews across urban, regional and rural contexts, to personas and journey maps, to prioritised insights, to an MVP of 8 core modules and a phased rollout.",
            caption: "Diagram: the research-to-scope process as stated on my CV. Module names are not yet published.",
          },
        ],
      },
      {
        id: "scope",
        title: "From insights to an 8-module MVP",
        accent: "8-module",
        blocks: [
          {
            type: "p",
            text: "Findings became personas, journey maps and a prioritised set of insights. Those insights set the scope: an MVP of 8 core modules, with a phased rollout plan for what comes after.",
          },
          {
            type: "note",
            title: "Status",
            body: "In progress. Detailed research artefacts are not yet published, and the product has not launched.",
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "buildora",
    index: "09",
    title: "Buildora",
    client: "Independent product",
    kind: "independent",
    industry: "E-commerce · Construction & home improvement",
    type: "UX research & product design",
    period: "Early stage",
    year: "2026",
    status: "Early stage",
    role: "End-to-end UI/UX (lead)",
    summary:
      "A multi-supplier e-commerce marketplace for Sri Lanka bringing construction materials, hardware, tools, furniture and home-improvement products into one platform, shaped around the distinct needs of homeowners, contractors and builders.",
    problem: "Three very different buyers, many suppliers, one marketplace.",
    coverTerms: ["Homeowners", "Contractors", "Builders"],
    hasPage: false,
  },
];

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0));

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const pagedProjects = projects.filter((p) => p.hasPage);
