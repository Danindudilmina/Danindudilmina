export type Source = { label: string; href: string };

export type Block =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "figure"; image: string; alt: string; caption?: string; wide?: boolean }
  | { type: "diagram"; id: DiagramId; caption: string; alt: string }
  | { type: "cover"; name: string; alt: string; caption: string }
  | { type: "quote"; text: string; by: string; simulated?: boolean }
  | { type: "context"; title?: string; body: string[]; sources: Source[] }
  | { type: "note"; title: string; body: string }
  | { type: "cards"; items: { kicker?: string; title: string; body: string }[]; columns?: 2 | 3 }
  | { type: "steps"; items: { title: string; body: string }[] };

export type Section = {
  id: string;
  title: string;
  /** Optional word(s) from the title to set in the serif accent face */
  accent?: string;
  blocks: Block[];
};

export type DiagramId =
  | "message-hub-domain"
  | "aia-journeys"
  | "hutch-goal-journey"
  | "hemas-phase"
  | "selfcare-structure"
  | "dashboard-hierarchy"
  | "reconnect-funnel"
  | "message-hub-tokens"
  | "multibrand-architecture";

export type LedgerKey =
  | "designed"
  | "team"
  | "client"
  | "implemented"
  | "proposed"
  | "validated"
  | "confidential";

export const ledgerLabels: Record<LedgerKey, string> = {
  designed: "I designed",
  team: "Team contributed",
  client: "Client provided",
  implemented: "Implemented",
  proposed: "Proposed only",
  validated: "Validated",
  confidential: "Confidential",
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  client: string;
  logo?: { src: string; alt: string; height?: number };
  kind: "client" | "independent";
  industry: string;
  type: string;
  period: string;
  year: string;
  /** Only statuses supported by evidence. Omitted when unknown. */
  status?: string;
  role: string;
  scope?: string;
  scopeFigure?: string;
  scopeLabel?: string;
  summary: string;
  problem: string;
  cover?: string;
  /** Base name of the art-directed cover in public/images/projects (see scripts/covers.mjs) */
  coverImage?: string;
  /** Describes what the cover depicts, including that it is not a product screen */
  coverAlt?: string;
  coverTerms: string[];
  featured?: number;
  hasPage: boolean;
  tldr?: { problem: string; did: string; result: string };
  ledger?: Partial<Record<LedgerKey, string>>;
  sections?: Section[];
  external?: Source[];
  disclaimer?: string;
  readingTime?: string;
};
