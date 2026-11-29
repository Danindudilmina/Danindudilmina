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
    coverImage: "message-hub",
    coverAlt: "Abstract cover on Omobio navy: five connected nodes labelled carriers, accounts, agreements, products and SMPP/HTTP, joined by one flowing line. Not a product screen.",
    index: "01",
    title: "Message Hub",
    client: "Omobio",
    logo: { src: "/logos/omobio.png", alt: "Omobio", height: 18 },
    kind: "client",
    industry: "Enterprise telecommunications",
    type: "Enterprise SaaS · SMS hubbing platform · Admin portal",
    period: ROLE_PERIOD,
    year: "2024–",
    status: "Usability-tested",
    role: "UX owner",
    scope: "500+ screens",
    scopeFigure: "500+",
    scopeLabel: "screens",
    summary:
      "Owning the UX of Omobio’s in-house SMS hubbing platform: mapping operator workflows across carriers, accounts, agreements, products and SMPP/HTTP channels into one flow-first information architecture, and moving the admin portal onto Omobio’s own design tokens.",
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
        "Owned the UX. Worked with Business Analysts and Product Owners to map operator workflows and built a flow-first information architecture across 500+ screens. Started the admin portal from the component structure known from AIA, adapted it, then migrated colour and typography bindings to Omobio’s own design tokens.",
      result: "Validated through usability testing so operators can complete tasks end to end.",
    },
    ledger: {
      designed:
        "UX ownership of the platform: workflow mapping, information architecture and interaction design across 500+ screens; adapting the starting component structure; migrating colour and typography bindings to Omobio’s design tokens.",
      client: "Message Hub is Omobio’s own product; there is no external client. The starting component structure came from the team’s earlier AIA work.",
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
        id: "design-system",
        title: "From a familiar structure to Omobio’s own foundation",
        accent: "own foundation",
        blocks: [
          {
            type: "p",
            text: "The work went beyond screens and information architecture. The admin portal’s components did not start from a blank library: the initial component structure was based on the one we already knew from AIA. Once that structure was in place, I moved the product onto Omobio’s own visual foundation.",
          },
          {
            type: "steps",
            items: [
              { title: "Start from a known structure", body: "Use the component structure established in the AIA work as the initial reference." },
              { title: "Adapt it", body: "Fit that structure to the Message Hub Admin Portal’s own requirements." },
              { title: "Migrate colour", body: "Rebind every colour to Omobio’s own design tokens." },
              { title: "Migrate typography", body: "Rebind typography to Omobio’s own design tokens." },
              { title: "Consistent foundation", body: "Arrive at a more consistent, Omobio-specific visual foundation." },
            ],
          },
          {
            type: "diagram",
            id: "message-hub-tokens",
            alt: "Diagram: a component structure taken from the AIA work is adapted for the Message Hub Admin Portal. Its colour and typography bindings are then migrated to Omobio design tokens, producing an Omobio-specific visual foundation.",
            caption:
              "Diagram: the sequence of the design-system work as I carried it out. No token names or counts are shown; this was a migration, not a new component architecture built from scratch.",
          },
          {
            type: "cards",
            columns: 3,
            items: [
              {
                kicker: "Reuse",
                title: "Why start from AIA’s structure",
                body: "A familiar, working component structure meant effort could go into the hard part of Message Hub, the operator flows and information architecture, instead of re-deciding how basic components are built.",
              },
              {
                kicker: "Migrate",
                title: "Why rebind to Omobio tokens",
                body: "Keeping the structure but pointing colour and typography at Omobio’s own tokens makes Message Hub look and feel like an Omobio product, not a product dressed in another brand’s foundation.",
              },
              {
                kicker: "Consistency",
                title: "Why bindings matter",
                body: "When components reference tokens instead of fixed values, visual consistency is maintained by the system, and a change to the foundation reaches every screen that uses it.",
              },
            ],
          },
          {
            type: "p",
            text: "The same principle, shared component structure with brand identity carried by tokens, underlies the [multi-brand admin portal initiative](/work/multi-brand-design-system/), which is currently on hold.",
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
              "Design-system thinking in practice: reusing a familiar structure, then migrating it to the product’s own tokens.",
            ],
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "multi-brand-design-system",
    coverImage: "enterprise-design-system",
    coverAlt: "Cover showing six brand-coloured columns for Hutch, AIA, Hemas, Airtel, SOR and Message Hub standing on one shared foundation bar, marked “Initiative on hold”. Not a product screen.",
    index: "02",
    title: "One design system, six admin portals",
    client: "Omobio",
    logo: { src: "/logos/omobio.png", alt: "Omobio", height: 18 },
    kind: "client",
    industry: "Enterprise admin portals · Multi-brand",
    type: "Shared design system · Multi-brand theming",
    period: "Ongoing · currently on hold",
    year: "Ongoing",
    status: "On hold",
    role: "Design-system direction",
    scope: "6 brands · 6 admin portals",
    scopeFigure: "6",
    scopeLabel: "admin portals · one foundation",
    summary:
      "An Omobio initiative, currently on hold, to give six admin portals (Hutch, AIA, Hemas, Airtel, SOR and Message Hub) one reusable design-system foundation, with each brand’s identity applied through design tokens rather than separate component sets.",
    problem:
      "Six admin portals serve different brands but are built from the same kinds of parts. Designing each one separately means solving the same problems six times, six slightly different ways.",
    coverTerms: ["Shared components", "Brand themes", "Design tokens"],
    featured: 2,
    hasPage: true,
    readingTime: "4 min read",
    tldr: {
      problem:
        "Several client admin portals, each with its own brand, and no shared foundation between them.",
      did:
        "Working on the design-system direction: how shared components, brand-specific visual identities and consistent interaction patterns relate across six portals.",
      result:
        "On hold. The initiative is paused and is not presented as implemented. The closest completed work is the Message Hub token migration.",
    },
    ledger: {
      designed:
        "Design-system direction: the relationship between shared components, brand-specific visual identities and consistent interaction patterns across the six portals.",
      team: "Part of a wider Omobio initiative. Roles beyond my own contribution are not described here.",
      implemented:
        "Not claimed. The initiative is on hold, and no portal is presented as migrated to the shared system.",
      confidential: "Portal screens, client brand specifications and internal planning.",
    },
    sections: [
      {
        id: "context",
        title: "Six portals, one kind of work",
        accent: "one kind",
        blocks: [
          {
            type: "p",
            text: "At Omobio I design for several clients whose products include an admin portal: the operational side of a product, used by staff rather than end customers. The initiative covers six of them:",
          },
          {
            type: "cards",
            columns: 3,
            items: [
              { kicker: "Telecom", title: "Hutch Admin Portal", body: "Telecommunications operator." },
              { kicker: "Insurance", title: "AIA Admin Portal", body: "Admin side of the AIA+ experience (100+ screens on my CV)." },
              { kicker: "Healthcare", title: "Hemas Admin Portal", body: "Admin side of Hemas Health, which I extended in Phase 2." },
              { kicker: "Telecom", title: "Airtel Admin Portal", body: "Telecommunications operator." },
              { kicker: "Portal", title: "SOR Admin Portal", body: "Included in the initiative. Product details are not described here." },
              { kicker: "Omobio product", title: "Message Hub Admin Portal", body: "Omobio’s SMS hubbing platform, where I own the UX." },
            ],
          },
          {
            type: "p",
            text: "The brands differ, but admin portals tend to be built from the same kinds of parts: tables of records, forms, filters, detail views and the states each can be in. That overlap is what makes a shared foundation worth pursuing.",
          },
        ],
      },
      {
        id: "strategy",
        title: "Shared foundation, brand-specific surface",
        accent: "brand-specific",
        blocks: [
          {
            type: "p",
            text: "The direction separates what should be identical across portals from what should belong to each brand.",
          },
          {
            type: "diagram",
            id: "multibrand-architecture",
            alt: "Three-layer diagram. Bottom: a shared foundation of components and interaction patterns. Middle: brand themes expressed as design tokens for colour and typography. Top: six admin portals, Hutch, AIA, Hemas, Airtel, SOR and Message Hub, each marked as paused.",
            caption:
              "Diagram: the intended structure of the system. It shows direction, not an implemented architecture; the initiative is on hold.",
          },
          {
            type: "cards",
            columns: 2,
            items: [
              {
                kicker: "Shared",
                title: "Components and interaction patterns",
                body: "Structure, behaviour, states and accessibility. A table, a form or an empty state should work the same way in every portal.",
              },
              {
                kicker: "Per brand",
                title: "Visual identity through tokens",
                body: "Colour and typography come from each brand’s tokens, so the same component looks like Hutch in one portal and AIA in another.",
              },
            ],
          },
        ],
      },
      {
        id: "tokens",
        title: "Why tokens are the hinge",
        accent: "hinge",
        blocks: [
          {
            type: "p",
            text: "A multi-brand system only works if components never hard-code a brand. Each component binds to tokens, and each brand supplies the values. Changing brand then changes token values, not components.",
          },
          {
            type: "p",
            text: "This is the same move I made on Message Hub, where the component structure stayed and its colour and typography bindings were migrated to Omobio’s own design tokens. That migration is real, completed work and the clearest evidence for this approach. It was done for Message Hub itself, not as part of a finished multi-brand rollout.",
          },
          {
            type: "note",
            title: "What is not claimed",
            body: "No token names, component counts or migration figures are published, and none of the six portals is presented as migrated to the shared system.",
          },
        ],
      },
      {
        id: "consistency",
        title: "Consistency people can feel",
        accent: "feel",
        blocks: [
          {
            type: "p",
            text: "The goal of the direction is consistency where it matters to the people using and building these portals:",
          },
          {
            type: "list",
            items: [
              "Admin users get the same interaction patterns for the same tasks, whichever brand’s portal they work in.",
              "Designers solve a pattern once and apply it across brands, instead of re-solving it per portal.",
              "Developers build against one set of components, with brand differences isolated in tokens.",
            ],
          },
        ],
      },
      {
        id: "status",
        title: "Current status: on hold",
        accent: "on hold",
        blocks: [
          {
            type: "note",
            title: "Status",
            body: "The initiative is ongoing but currently paused. It is not completed, fully implemented or deployed. This page describes the strategy and my role in it, not results.",
          },
          {
            type: "p",
            text: "When it resumes, sensible next steps would be to agree the shared component set, define the token structure every brand must supply, and pilot it on one portal before extending it to the others.",
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "know-the-room",
    coverImage: "know-the-room",
    coverAlt: "Know the Room title artwork from Danindu’s published case study: a dot grid of 312 contacts coloured by audience.",
    index: "03",
    title: "Know the Room",
    client: "Independent concept",
    kind: "independent",
    industry: "Consumer messaging · Privacy",
    type: "UX research & product design · iOS concept",
    period: "2026",
    year: "2026",
    status: "Concept · not yet user-tested",
    role: "UX research, product thinking, interaction & UI design",
    scope: "End-to-end concept case study",
    scopeFigure: "12 → 6",
    scopeLabel: "solution ideas triaged",
    summary:
      "A concept redesign of WhatsApp Status privacy, so the people who see your post are the people you meant, today and after your contact list keeps growing.",
    problem:
      "WhatsApp lets you choose who sees your Status, but the audience is built by ticking names from hundreds of contacts and goes out of date every time you save someone new.",
    cover: "know-the-room/ktr-cover",
    coverTerms: ["Lists", "Privacy-First", "10-minute window"],
    featured: 3,
    hasPage: true,
    readingTime: "7 min read",
    disclaimer:
      "Independent concept work. Not affiliated with, or endorsed by, WhatsApp or Meta. Mockups are rebuilt from measured iOS screens for illustration.",
    external: [
      {
        label: "Original presentation on Behance",
        href: "https://www.behance.net/gallery/258171689/Know-the-Room-WhatsApp-Status-Privacy-UX-Case-Study",
      },
      {
        label: "Long read on Medium",
        href: "https://medium.com/@danieee.me/know-the-room-redesigning-whatsapp-status-privacy-ac6950071ffc",
      },
    ],
    tldr: {
      problem:
        "The control exists, but using it costs more than the post is worth. The likely response is to post less.",
      did:
        "Heuristic teardown, cited secondary research and two simulated interviews; synthesis into hypotheses, proto-personas and design principles; 12 solution ideas triaged to 6; high-fidelity iOS concept.",
      result:
        "A concept built on WhatsApp’s new Status lists: lists from chat groups, a Privacy-First mode for new contacts, a 10-minute audience fix and viewers grouped by list. Not tested with users; a 5-step validation plan starts with real interviews.",
    },
    ledger: {
      designed:
        "Everything: research design, synthesis, concept, interaction and UI design, and a reference design system rebuilt from measured iOS values.",
      validated:
        "Not validated with users. No field interviews or usability tests have been run; real interviews are step one of the validation plan.",
      proposed: "All features are proposals. None are part of WhatsApp.",
    },
    sections: [
      {
        id: "method",
        title: "Research method, stated plainly",
        accent: "plainly",
        blocks: [
          {
            type: "cards",
            columns: 3,
            items: [
              {
                kicker: "Real · cited",
                title: "Secondary research",
                body: "Peer-reviewed work on WhatsApp privacy (Rashidi, Camp & Vaniea, NDSS 2017), consumer guides, independent design case studies and reporting on WhatsApp’s Status lists.",
              },
              {
                kicker: "Real · my analysis",
                title: "Heuristic teardown",
                body: "A screen-by-screen review of today’s Status privacy settings and composer against established usability heuristics.",
              },
              {
                kicker: "Simulated",
                title: "Two simulated interviews",
                body: "Two interviews written to simulate realistic users, grounded in the published research. Used to reason about motives and stress-test ideas.",
              },
            ],
          },
          {
            type: "note",
            title: "What the simulated interviews are not",
            body: "They are not field interviews and involve no real participants. They produced no quotes, counts or statistics that this case study relies on. Every finding below is a hypothesis built from the secondary research and the teardown, sharpened by the simulations, and still to be tested with real people.",
          },
        ],
      },
      {
        id: "moment",
        title: "The moment it breaks",
        accent: "breaks",
        blocks: [
          {
            type: "p",
            text: "Imagine a bank officer who posts a cartoon to his Status. A manager mentions seeing it. Nothing bad happens, but he stops posting anyway. The control he needed already exists, “My contacts except”, but opening it shows more than a hundred colleagues mixed in with everyone else and no way to select them together.",
          },
          {
            type: "p",
            text: "**This scenario is illustrative. The project is about the gap it describes: the control exists, but using it costs more than the post is worth.**",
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
            text: "People describe an audience as a group: family, office, customers, tuition parents. The interface only understands individual numbers. Published research supports this: the NDSS 2017 study notes there is no custom group setting, and many respondents wanted to hide details from specific contacts. WhatsApp’s own move to lists points the same way.",
          },
          {
            type: "figure",
            image: "know-the-room/ktr-mental-model",
            alt: "Figure comparing how people describe their audience, as one named choice such as ‘Bank colleagues’, with what the setting needs: more than 100 separate ticks across 312 contacts.",
            caption: "The mental-model gap: the same intent as one choice, or as 100+ ticks. Illustrative.",
          },
        ],
      },
      {
        id: "hypotheses",
        title: "Five hypotheses, ranked by expected severity",
        accent: "hypotheses",
        blocks: [
          {
            type: "p",
            text: "These are hypotheses, not measured findings. They come from the teardown and secondary research and were stress-tested with the two simulated interviews. Real interviews may confirm or overturn them.",
          },
          {
            type: "steps",
            items: [
              { title: "Lists rot silently", body: "Both modes fail when you save someone new: “Except” lets them in, “Only” leaves them out, and neither tells you." },
              { title: "Costly control leads to silence", body: "When adjusting the setting costs more than the post, people self-censor. No error, no complaint, invisible in metrics." },
              { title: "One audience, two jobs", body: "For small sellers, Status is shop window and family album at once. Today that resolves against personal posting." },
              { title: "Discovery after damage", body: "The setting waits to be found, three to four taps deep, often only after an unwanted viewer." },
              { title: "Silent exclusion must survive", body: "Nobody is told they were left out. That is a feature to protect, not a bug to fix." },
            ],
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
            text: "The personas are proto-personas: behavioural hypotheses drawn from secondary research and the simulated interviews, not composites of real participants. They describe what people do with the setting, and each fails at the same stage, deciding who sees the post, in a different way.",
          },
          {
            type: "cards",
            columns: 2,
            items: [
              { kicker: "A · Curator", title: "Kavindi manages it", body: "Uses “Except” and checks viewers, and still gets caught out when new contacts slip in." },
              { kicker: "B · Broadcaster", title: "Nuwan ignores it for reach", body: "Status is his shop board. Separating hundreds of customers from family is not practical." },
              { kicker: "C · Withdrawer", title: "Roshan gave up on it", body: "Watches daily, posts almost never. The setup cost is too high, and nobody notices he stopped." },
              { kicker: "D · Unaware", title: "Anusha never found it", body: "Posts fully open and learns the setting exists only after something goes wrong." },
            ],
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
            text: "Twelve solution ideas came out of the hypotheses. Each was mapped to a persona and a hypothesis, then built, merged, deferred, or dropped because WhatsApp already has it. Auto-suggested starter lists were deferred: guessing “Family” from chat activity could feel like surveillance, and a wrong guess is a leak.",
          },
          {
            type: "figure",
            image: "know-the-room/ktr-11",
            alt: "Triage board sorting twelve solution ideas into four columns: built (six plus a guardrail), merged (three), deferred (one) and already exists (two).",
            caption: "From twelve solution ideas to six.",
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
            caption: "A hypothesis to test, not a result. Current scores are my ratings from journey mapping.",
          },
          {
            type: "steps",
            items: [
              { title: "Real interviews", body: "8 to 12 discovery interviews with real people across the four behaviours, to confirm or overturn the hypotheses." },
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
            text: "The most important user may never show up in the data: someone who files no complaints and causes no errors, but simply stops posting. Designing for that person means treating silence as a signal. And while WhatsApp’s lists answer the obvious request, any audience goes out of date the day after you define it. The most useful design work here was about timing: the moment someone is saved, and the ten minutes after a post.",
          },
          {
            type: "p",
            text: "Being honest about the evidence is part of the work. With only secondary research and two simulated interviews, this is a well-reasoned concept, not a validated one, and the next step is talking to real people.",
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "hutch-hopp",
    external: [{ label: "HOPP: Hutch Official Payment Page", href: "https://reloadpay.hutch.lk/en" }],
    coverImage: "hutch-hopp",
    coverAlt: "Abstract cover in Hutch orange: two paths labelled pay a bill and reload, each with three steps, joining at one point, with the Hutch logo. Not a product screen.",
    index: "04",
    title: "HOPP: Hutch reload & bill payment",
    client: "Hutch",
    logo: { src: "/logos/hutch.png", alt: "Hutch", height: 16 },
    kind: "client",
    industry: "Telecommunications · Digital payments",
    type: "Web payment journey redesign",
    period: ROLE_PERIOD,
    year: "2024–",
    role: "UI/UX Engineer (at Omobio)",
    scope: "150+ screens",
    scopeFigure: "150+",
    scopeLabel: "screens",
    summary:
      "Diagnosed cognitive overload in Hutch’s online payment flow, HOPP (Hutch Official Payment Page), and redesigned it as a goal-focused journey across 150+ screens, so subscribers can reload or pay a bill with less mental effort.",
    problem:
      "The existing online payment flow asked subscribers to process too much at once for what are simple, frequent goals: pay a bill, or reload.",
    coverTerms: ["Pay bill", "Reload", "Confirm"],
    featured: 4,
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
              "Hutch (Hutchison Telecommunications Lanka) is Sri Lanka’s third-largest mobile network operator. HOPP, the “Hutch Official Payment Page” at reloadpay.hutch.lk, is its public web page for paying without the app. It is trilingual (English, Sinhala, Tamil) and today offers Reload / Pay Bill, Scratch Card and Loan options, starting from entering a mobile number.",
              "The live page reflects the product as it is now. This case study describes my redesign work, not every element of the current page.",
            ],
            sources: [
              { label: "HOPP: reloadpay.hutch.lk", href: "https://reloadpay.hutch.lk/en" },
              { label: "Wikipedia: Hutch (Sri Lanka)", href: "https://en.wikipedia.org/wiki/Hutch_(Sri_Lanka)" },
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
      {
        id: "limits",
        title: "Outcomes and limitations",
        accent: "limitations",
        blocks: [
          { type: "note", title: "What this case study can and cannot claim", body: "No usage, conversion or completion data is available to me, so no outcomes are claimed. The live HOPP page has continued to evolve; screens there should not be read as my deliverables. Before-and-after comparisons are not shown because I do not hold approved before screens." },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "aia-plus",
    external: [{ label: "AIA+ Sri Lanka on Google Play", href: "https://play.google.com/store/apps/details?id=lk.com.aialife.aiaplus&hl=en" }],
    coverImage: "aia-plus",
    coverAlt: "Abstract cover in AIA red: many arrival lines converging on two goals, claims and service requests, which lead to an admin bar. Not a product screen.",
    index: "05",
    title: "AIA+ Sri Lanka customer experience",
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
    featured: 5,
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
              "AIA+ Sri Lanka is AIA Insurance Lanka’s customer app. Its public listing describes four pillars: managing policies (details, benefits, documents), premium payments with reminders, submitting and tracking claims, and rewards earned through challenges (AIA Points). AIA has described AIA+ as part of AIA NOVA, its digital transformation programme.",
              "The live app reflects the product as it is now. Some of it, such as rewards, is outside what my CV describes, and it was built by a wider team.",
            ],
            sources: [
              { label: "AIA+ Sri Lanka on Google Play", href: "https://play.google.com/store/apps/details?id=lk.com.aialife.aiaplus&hl=en" },{ label: "LMD: AIA+ launch coverage", href: "https://lmd.lk/?p=248293" }],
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
          {
            type: "p",
            text: "Knowing that component structure well had a second benefit: it became the starting reference for the [Message Hub admin portal](/work/message-hub/), before Message Hub moved onto Omobio’s own design tokens.",
          },
        ],
      },
      {
        id: "limits",
        title: "Outcomes and limitations",
        accent: "limitations",
        blocks: [
          { type: "note", title: "What this case study can and cannot claim", body: "No outcome metrics are available to me. The share of the 600+ screens I personally designed versus the wider team is not broken down here. App Store and Google Play screenshots show today’s product and are not presented as my work." },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "hemas-health",
    external: [{ label: "Hemas Health on Google Play", href: "https://play.google.com/store/apps/details?id=com.hemashospitals.healthcare&hl=en" }],
    coverImage: "hemas-health",
    coverAlt: "Abstract cover in Hemas teal: two lanes for the patient app and admin portal, dotted for the live Phase 1 and solid with linked nodes for Phase 2. Not a product screen.",
    index: "06",
    title: "Hemas Health, Phase 2",
    client: "Hemas",
    logo: { src: "/logos/hemas.png", alt: "Hemas", height: 24 },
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
      "Took over the Hemas Health patient app and its admin portal after the first release and designed 100+ Phase 2 screens that extend the live product while keeping patient and admin journeys consistent.",
    problem:
      "Phase 2 had to grow a product that real patients and staff were already using, on two connected surfaces, without breaking the patterns they knew.",
    coverTerms: ["Patient app", "Admin portal", "Phase 2"],
    featured: 6,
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
              "Hemas Health is the patient app of Hemas Hospitals, part of the diversified Sri Lankan group Hemas Holdings. Its public listing describes secure access to personal health records for Hemas Hospitals patients, appointment tracking and access to services, with 50,000+ installs on Google Play.",
              "The live app reflects the product as it is now, including work by other designers before and after my Phase 2 contribution.",
            ],
            sources: [
              { label: "Hemas Health on Google Play", href: "https://play.google.com/store/apps/details?id=com.hemashospitals.healthcare&hl=en" },
              { label: "Hemas", href: "https://hemas.com/" },
              { label: "Wikipedia: Hemas Holdings", href: "https://en.wikipedia.org/wiki/Hemas_Holdings" },
            ],
          },
          {
            type: "p",
            text: "I took over the Hemas Health app and its admin portal after the first release (the project is listed as Hemas Care on my CV). Designing Phase 2 of a live product is a different job from designing a new one: people already rely on the existing patterns, so every addition has to fit them.",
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
      {
        id: "limits",
        title: "Outcomes and limitations",
        accent: "limitations",
        blocks: [
          { type: "note", title: "What this case study can and cannot claim", body: "Phase 2 features are confidential and no clinical, usage or patient outcomes are claimed. The live Hemas Health app includes work before and after my involvement." },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "hutch-app",
    coverImage: "hutch-app",
    coverAlt: "Abstract cover: scattered outlined tiles labelled change requests, then an ordered grid on a solid base labelled proposed structure, with the official Hutch App and My Airtel app icons. Not a product screen.",
    index: "07",
    title: "Hutch App: change requests & a Super App proposal",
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
    external: [
      { label: "Hutch App on Google Play", href: "https://play.google.com/store/apps/details?id=com.omobio.etisalatone&hl=en" },
      { label: "My Airtel on Google Play", href: "https://play.google.com/store/apps/details?id=com.tsdc.selfcare&hl=en" },
    ],
    scopeFigure: "CRs",
    scopeLabel: "in Agile sprints",
    summary:
      "Identified that change requests with conflicting requirements were fragmenting the Hutch App (self-care) interface and proposed a Super App approach to give new features a scalable structure. Delivered those CRs, and one for the My Airtel app, within Agile sprints.",
    problem:
      "Each change request made sense alone. Together, with conflicting requirements, they were fragmenting the app.",
    coverTerms: ["Change requests", "Fragmentation", "Super App"],
    hasPage: true,
    readingTime: "2 min read",
    tldr: {
      problem: "Change requests with conflicting requirements were fragmenting the Hutch App (self-care) interface.",
      did: "Identified the pattern, proposed a Super App structure for new features, and delivered the CRs in Agile sprints. Separately delivered a CR for My Airtel.",
      result: "CRs delivered. The Super App approach was a proposal.",
    },
    ledger: {
      designed: "Change requests for the Hutch App (self-care); one change request for the My Airtel app.",
      proposed: "A Super App structure to give new Hutch App features a scalable home.",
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
              "The Hutch App is Hutch Sri Lanka’s self-care app for prepaid and postpaid customers, with 1M+ installs on Google Play. Its public listing covers balance and usage tracking, data, voice and SMS packs, the My Plan pack builder, card reloads and bill payment, multiple numbers, the Cheer Points loyalty programme, instant loans, value-added services and support chat. Hutch introduced it as a trilingual self-care app in 2020.",
              "My Airtel is Airtel Lanka’s self-care app (5M+ installs). Dialog Axiata completed its acquisition of Airtel Lanka in June 2024 and its amalgamation that August.",
              "That breadth is the context for the fragmentation problem below. Not every feature listed is my work.",
            ],
            sources: [
              { label: "Hutch App on Google Play", href: "https://play.google.com/store/apps/details?id=com.omobio.etisalatone&hl=en" },
              { label: "My Airtel on Google Play", href: "https://play.google.com/store/apps/details?id=com.tsdc.selfcare&hl=en" },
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
            text: "Working through the Hutch App change requests, I identified that requests with conflicting requirements were fragmenting the interface. Delivering each one as specified would keep adding features without a structure to hold them.",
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
            text: "I also delivered one change request for the My Airtel app within Agile sprints. It is a separate piece of work from the Hutch App proposal.",
          },
        ],
      },
      {
        id: "limits",
        title: "Outcomes and limitations",
        accent: "limitations",
        blocks: [
          { type: "note", title: "What this case study can and cannot claim", body: "The Super App approach was a proposal; whether it was adopted is not claimed. The public Hutch App and My Airtel listings describe the whole products, not my change requests." },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "hutch-sales-analytics",
    coverImage: "hutch-sales-analytics",
    coverAlt: "Abstract cover in Hutch orange on near-black: one solid block labelled glance, three outlined blocks labelled explore and a grid of small cells labelled detail, with the official HUTCH SMART SANDI app icon and the Hutch logo. No real data and not a product screen.",
    external: [
      { label: "HUTCH SMART SANDI on Google Play (public product reference)", href: "https://play.google.com/store/apps/details?id=com.hutch.retailer&hl=en" },
    ],
    index: "08",
    title: "Hutch Sales Analytics Dashboard",
    client: "Hutch",
    logo: { src: "/logos/hutch.png", alt: "Hutch", height: 16 },
    kind: "client",
    industry: "Telecommunications · Sales analytics",
    type: "Analytics dashboard · Data visualisation",
    period: ROLE_PERIOD,
    year: "2024–",
    role: "UI/UX Engineer (at Omobio)",
    scope: "Information hierarchy · data visualisation",
    summary:
      "Structuring complex sales data into a clear information hierarchy and designing data visualisations that make it easier to understand and analyse. HUTCH SMART SANDI is the public product reference for this work.",
    problem:
      "Sales data arrives as many numbers at once. Without a hierarchy, people have to work out for themselves what matters, what is changing and what explains it.",
    coverTerms: ["Information hierarchy", "Data visualisation", "Sales data"],
    hasPage: true,
    readingTime: "2 min read",
    tldr: {
      problem: "Complex sales data that was hard to read and analyse as a whole.",
      did: "Structured the data into a clear information hierarchy and designed the data visualisations.",
      result: "Sales information that is easier to understand and analyse, with one place to track performance.",
    },
    ledger: {
      designed: "The information hierarchy for complex sales data, and the data visualisations.",
      confidential: "All sales data, dashboard screens and metrics.",
    },
    sections: [
      {
        id: "context",
        title: "The product behind the numbers",
        accent: "behind",
        blocks: [
          {
            type: "context",
            title: "Public product reference",
            body: [
              "HUTCH SMART SANDI is the public product reference for this work. It is Hutch Sri Lanka’s app for its retail network, listed in Google Play’s Business category with 100K+ installs. Its public listing describes retailer services such as digital customer onboarding and reloads, and a dashboard to monitor performance.",
              "The screens in the public listing show the product as it is today. They are not presented as my dashboard designs.",
            ],
            sources: [
              { label: "HUTCH SMART SANDI on Google Play", href: "https://play.google.com/store/apps/details?id=com.hutch.retailer&hl=en" },
            ],
          },
        ],
      },
      {
        id: "hierarchy",
        title: "From a wall of numbers to a hierarchy",
        accent: "hierarchy",
        blocks: [
          {
            type: "p",
            text: "My contribution was to structure complex sales data into a clear information hierarchy and to design the data visualisations, so the information is easier to understand and analyse.",
          },
          { type: "p", text: "Structuring sales data into a hierarchy comes down to three decisions:" },
          {
            type: "list",
            items: [
              "What is a headline, what is a trend, and what is a detail.",
              "Which visualisation answers each question best, chosen by the question rather than by habit.",
              "How scattered views come together in one place, so performance is read consistently.",
            ],
          },
          {
            type: "diagram",
            id: "dashboard-hierarchy",
            alt: "Three-level diagram of information hierarchy: a glance level with the most important figures, an explore level with trends and comparisons, and a detail level with records.",
            caption: "Diagram: the hierarchy principle behind the dashboard. No real data, screens or metrics are shown.",
          },
        ],
      },
      {
        id: "limits",
        title: "Outcomes and limitations",
        accent: "limitations",
        blocks: [
          {
            type: "note",
            title: "What this case study can and cannot claim",
            body: "Sales data, dashboard screens and metrics are confidential, so none are shown. No screen counts, analytics capabilities or business outcomes are claimed beyond the contribution described above.",
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "karadana-dashboard",
    coverImage: "karadana-dashboard",
    coverAlt: "Abstract cover on deep tea green: contour lines like tea terraces, with one gold line highlighted and labelled the data that matters first. No real data and not a product screen.",
    index: "09",
    title: "Karadana Tea Factory Dashboard",
    client: "Karadana Tea Factory",
    kind: "client",
    industry: "Manufacturing · Tea production",
    type: "Production dashboard · Information architecture",
    period: "Feb – Aug 2024",
    year: "2024",
    role: "Trainee UI/UX Engineer (at Omobio)",
    scope: "50+ screens (Phase 2)",
    summary:
      "Restructured the information architecture of the Karadana Tea Factory dashboard for Phase 2 across 50+ screens, exploring directions through wireframes, user flows and interactive prototypes, so factory decision-makers see the production data that matters most first.",
    problem:
      "A factory dashboard is only useful if the production data that matters most is the first thing decision-makers see.",
    coverTerms: ["Production data", "Information architecture", "Phase 2"],
    hasPage: true,
    readingTime: "2 min read",
    tldr: {
      problem: "Production data that decision-makers needed to read quickly, in a dashboard entering its second phase.",
      did: "Restructured the information architecture (Phase 2, 50+ screens) through wireframes, user flows and interactive prototypes.",
      result: "A structure that puts the most important production data first.",
    },
    ledger: {
      designed: "Phase 2 information architecture across 50+ screens; wireframes, user flows and interactive prototypes.",
      confidential: "All production data and dashboard screens.",
    },
    sections: [
      {
        id: "restructure",
        title: "Putting the right data first",
        accent: "first",
        blocks: [
          {
            type: "p",
            text: "During my trainee period at Omobio, I restructured the information architecture of the Karadana Tea Factory dashboard for Phase 2, across 50+ screens, so factory decision-makers see the production data that matters most first.",
          },
          {
            type: "cards",
            columns: 3,
            items: [
              { kicker: "01", title: "Wireframes", body: "Explore alternative structures quickly, before visual detail." },
              { kicker: "02", title: "User flows", body: "Check how decision-makers move from a headline to the detail behind it." },
              { kicker: "03", title: "Interactive prototypes", body: "Make the proposed structure tangible enough to review." },
            ],
          },
          {
            type: "diagram",
            id: "dashboard-hierarchy",
            alt: "Three-level diagram of information hierarchy: a glance level with the most important figures, an explore level with trends and comparisons, and a detail level with records.",
            caption: "Diagram: the hierarchy principle behind the restructure. No real data is shown.",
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
    coverImage: "reconnect",
    coverAlt: "Abstract network cover: a central node connected to dense urban, mid-distance regional and sparse rural points, marked in progress.",
    index: "10",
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
    coverImage: "buildora",
    coverAlt: "Abstract still life of building materials: brick courses, timber planks, a cement slab and steel rods, marked early stage.",
    index: "11",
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
