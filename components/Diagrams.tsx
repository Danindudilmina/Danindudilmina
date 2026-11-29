import type { DiagramId } from "@/content/types";
import type { ReactNode } from "react";

/*
  Diagrams are HTML/CSS (not raster or SVG text) so they reflow on small
  screens and stay readable. Each one depicts only facts stated on the CV;
  captions say so. They are explanatory drawings, never product screens.
*/

function Node({
  children,
  kicker,
  muted = false,
  strong = false,
  className = "",
}: {
  children: ReactNode;
  kicker?: string;
  muted?: boolean;
  strong?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative border px-4 py-3 ${
        strong ? "border-ink bg-ink text-paper" : muted ? "border-dashed border-ink-3/50 text-ink-3" : "border-ink/70 bg-paper"
      } ${className}`}
    >
      {kicker && <p className={`t-mono mb-1 ${strong ? "text-signal" : "text-ink-3"}`}>{kicker}</p>}
      <div className="text-[15px] font-medium leading-snug tracking-[-0.01em]">{children}</div>
    </div>
  );
}

function Arrow({ vertical = false, className = "" }: { vertical?: boolean; className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center justify-center text-ink-3 ${className}`}>
      <svg viewBox="0 0 24 24" className={`size-5 ${vertical ? "rotate-90" : ""}`} fill="none">
        <path d="M3 12h17M14 6l6 6-6 6" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    </div>
  );
}

function MessageHubDomain() {
  const objects = ["Carriers", "Accounts", "Agreements", "Products", "SMPP / HTTP channels"];
  return (
    <div className="relative">
      <p className="t-mono mb-4 text-ink-3">Object types</p>
      <div className="relative grid gap-3 pl-8 md:grid-cols-5 md:pl-0">
        {/* task line: vertical on mobile, horizontal on desktop */}
        <span aria-hidden="true" className="absolute bottom-3 left-3 top-3 w-px bg-accent md:hidden" />
        {objects.map((o, i) => (
          <div key={o} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[25px] top-1/2 size-2.5 -translate-y-1/2 rotate-45 bg-accent md:left-1/2 md:top-auto md:-bottom-[27px] md:-translate-x-1/2 md:translate-y-0"
            />
            <Node kicker={`0${i + 1}`}>{o}</Node>
          </div>
        ))}
      </div>
      <div className="relative mt-6 hidden md:block">
        <span aria-hidden="true" className="block h-px w-full bg-accent" />
      </div>
      <p className="t-mono mt-4 flex items-center gap-2 text-accent">
        <span aria-hidden="true">→</span> One operator task, end to end
      </p>
    </div>
  );
}

function AiaJourneys() {
  return (
    <div className="grid items-stretch gap-3 md:grid-cols-[1fr_auto_1.2fr_auto_1fr]">
      <div className="flex flex-col gap-3">
        <p className="t-mono text-ink-3">Customer goals</p>
        <Node>Claims</Node>
        <Node>Service requests</Node>
        <Node muted>Other core goals</Node>
      </div>
      <Arrow vertical className="md:hidden" />
      <Arrow className="hidden md:flex" />
      <div className="flex flex-col gap-3">
        <p className="t-mono text-ink-3">Responsive customer app</p>
        <Node strong kicker="500+ screens" className="flex-1">
          <span className="block">Mobile</span>
          <span className="block">Web</span>
          <span className="mt-3 block text-[13px] font-normal text-on-ink-2">Journeys mapped from how customers arrive</span>
        </Node>
      </div>
      <Arrow vertical className="md:hidden" />
      <Arrow className="hidden md:flex" />
      <div className="flex flex-col gap-3">
        <p className="t-mono text-ink-3">Operations</p>
        <Node kicker="100+ screens" className="flex-1">
          Admin portal
        </Node>
      </div>
      <p className="t-mono text-ink-3 md:col-span-5">All within AIA’s design system</p>
    </div>
  );
}

function HutchGoalJourney() {
  const lane = (goal: string) => (
    <div className="grid items-center gap-2 sm:grid-cols-[1.1fr_auto_1.4fr_auto_1fr]">
      <Node strong kicker="Goal">
        {goal}
      </Node>
      <Arrow vertical className="sm:hidden" />
      <Arrow className="hidden sm:flex" />
      <Node>Only the details this goal needs</Node>
      <Arrow vertical className="sm:hidden" />
      <Arrow className="hidden sm:flex" />
      <Node>Pay & confirm</Node>
    </div>
  );
  return (
    <div className="flex flex-col gap-4">
      <p className="t-mono text-ink-3">Subscriber arrives with a goal</p>
      {lane("Pay a bill")}
      <div aria-hidden="true" className="h-px bg-rule" />
      {lane("Reload")}
    </div>
  );
}

function HemasPhase() {
  const lanes = ["Patient app", "Admin portal"];
  return (
    <div className="overflow-hidden">
      <div className="grid grid-cols-[88px_1fr_1fr] gap-3 sm:grid-cols-[130px_1fr_1fr]">
        <span />
        <p className="t-mono text-ink-3">Phase 1 · live</p>
        <p className="t-mono text-accent">Phase 2 · 100+ screens</p>
        {lanes.map((l, i) => (
          <div key={l} className="contents">
            <p className="flex items-center text-[14px] font-medium">{l}</p>
            <Node muted>Existing patterns</Node>
            <Node strong>Extended</Node>
            {i === 0 && (
              <>
                <span />
                <span />
                <p className="t-mono flex items-center gap-2 text-accent">
                  <span aria-hidden="true">↕</span> Journeys kept consistent
                </p>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function SelfcareStructure() {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div>
        <p className="t-mono mb-4 text-ink-3">By change request</p>
        <div className="relative h-52 border border-dashed border-ink-3/50">
          {[
            "left-[6%] top-[10%] w-[38%]",
            "left-[50%] top-[6%] w-[30%]",
            "left-[12%] top-[42%] w-[26%]",
            "left-[44%] top-[36%] w-[46%]",
            "left-[4%] top-[72%] w-[52%]",
            "left-[62%] top-[70%] w-[30%]",
          ].map((pos, i) => (
            <div key={i} className={`absolute h-9 border border-ink/60 bg-paper ${pos}`} style={{ rotate: `${(i % 3) - 1}deg` }}>
              <span className="t-mono absolute left-2 top-1/2 -translate-y-1/2 text-ink-3">CR {i + 1}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[14px] text-ink-3">Conflicting requirements, each fitted where it could go.</p>
      </div>
      <div>
        <p className="t-mono mb-4 text-accent">Proposed · Super App</p>
        <div className="flex h-52 flex-col gap-2 border border-ink/70 p-3">
          <div className="grid flex-1 grid-cols-3 gap-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex items-end border border-ink/60 p-2">
                <span className="t-mono text-ink-3">Feature</span>
              </div>
            ))}
          </div>
          <div className="flex h-10 items-center bg-ink px-3">
            <span className="t-mono text-signal">Shared core structure</span>
          </div>
        </div>
        <p className="mt-3 text-[14px] text-ink-3">New features get a predictable, scalable place.</p>
      </div>
    </div>
  );
}

function DashboardHierarchy() {
  const levels = [
    { k: "Glance", t: "The data that matters most, first", w: "md:w-[46%]" },
    { k: "Explore", t: "Trends and comparisons behind the headline", w: "md:w-[70%]" },
    { k: "Detail", t: "Records, for when a number needs explaining", w: "md:w-full" },
  ];
  return (
    <div className="flex flex-col gap-3">
      {levels.map((l, i) => (
        <div key={l.k} className={`${l.w}`}>
          <Node strong={i === 0} kicker={`Level ${i + 1} · ${l.k}`}>
            {l.t}
          </Node>
        </div>
      ))}
    </div>
  );
}

function ReconnectFunnel() {
  return (
    <div className="grid items-stretch gap-3 lg:grid-cols-[1.2fr_auto_1fr_auto_1fr_auto_1.2fr]">
      <Node kicker="13 interviews">
        <span className="mt-1 flex flex-wrap gap-1.5">
          {["Urban", "Regional", "Rural"].map((c) => (
            <span key={c} className="t-mono border border-rule px-1.5 py-0.5 text-ink-2">
              {c}
            </span>
          ))}
        </span>
      </Node>
      <Arrow vertical className="lg:hidden" />
      <Arrow className="hidden lg:flex" />
      <Node kicker="Synthesis">Personas & journey maps</Node>
      <Arrow vertical className="lg:hidden" />
      <Arrow className="hidden lg:flex" />
      <Node kicker="Priorities">Prioritised insights</Node>
      <Arrow vertical className="lg:hidden" />
      <Arrow className="hidden lg:flex" />
      <Node strong kicker="MVP scope">
        8 core modules
        <span aria-hidden="true" className="mt-2 grid grid-cols-8 gap-1">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="aspect-square bg-signal/80" />
          ))}
        </span>
        <span className="mt-2 block text-[13px] font-normal text-on-ink-2">+ phased rollout plan</span>
      </Node>
    </div>
  );
}

function MessageHubTokens() {
  return (
    <div className="grid items-stretch gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1.2fr_auto_1fr]">
      <Node muted kicker="Reference">Component structure known from AIA</Node>
      <Arrow vertical className="lg:hidden" />
      <Arrow className="hidden lg:flex" />
      <Node kicker="Adapt">Fitted to Message Hub Admin Portal requirements</Node>
      <Arrow vertical className="lg:hidden" />
      <Arrow className="hidden lg:flex" />
      <div className="flex flex-col gap-2">
        <Node kicker="Migrate">Colour bindings → Omobio tokens</Node>
        <Node kicker="Migrate">Typography bindings → Omobio tokens</Node>
      </div>
      <Arrow vertical className="lg:hidden" />
      <Arrow className="hidden lg:flex" />
      <Node strong kicker="Result">Omobio-specific visual foundation</Node>
    </div>
  );
}

function MultibrandArchitecture() {
  const portals = ["Hutch", "AIA", "Hemas", "Airtel", "SOR", "Message Hub"];
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="t-mono text-ink-3">Admin portals</p>
        <p className="t-mono flex items-center gap-2 text-ink-2">
          <span aria-hidden="true" className="inline-block h-2.5 w-2.5 border border-ink-2" />
          Initiative on hold
        </p>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {portals.map((p) => (
          <div key={p} className="border border-dashed border-ink/60 bg-paper px-3 py-3">
            <p className="text-[15px] font-medium leading-tight">{p}</p>
            <p className="t-mono mt-1 text-ink-3">Paused</p>
          </div>
        ))}
      </div>
      <Arrow vertical />
      <Node kicker="Brand themes · design tokens">
        Each brand supplies its own colour and typography values
      </Node>
      <Arrow vertical />
      <Node strong kicker="Shared foundation">
        Components · interaction patterns · states · accessibility
      </Node>
    </div>
  );
}

const registry: Record<DiagramId, () => ReactNode> = {
  "message-hub-domain": MessageHubDomain,
  "aia-journeys": AiaJourneys,
  "hutch-goal-journey": HutchGoalJourney,
  "hemas-phase": HemasPhase,
  "selfcare-structure": SelfcareStructure,
  "dashboard-hierarchy": DashboardHierarchy,
  "reconnect-funnel": ReconnectFunnel,
  "message-hub-tokens": MessageHubTokens,
  "multibrand-architecture": MultibrandArchitecture,
};

export function Diagram({ id, caption, alt }: { id: DiagramId; caption: string; alt: string }) {
  const Comp = registry[id];
  return (
    <figure className="reveal my-10">
      <div role="img" aria-label={alt} className="border border-rule bg-paper-2/60 p-5 sm:p-8">
        <div aria-hidden="true">
          <Comp />
        </div>
      </div>
      <figcaption className="mt-3 text-[14px] leading-relaxed text-ink-3">{caption}</figcaption>
    </figure>
  );
}
