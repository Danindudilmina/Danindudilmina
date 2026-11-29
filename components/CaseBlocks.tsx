import Link from "next/link";
import type { Block, Project } from "@/content/types";
import { ledgerLabels, type LedgerKey } from "@/content/types";
import { Diagram } from "./Diagrams";
import { ArrowUpRight, Img } from "./ui";
import type { ReactNode } from "react";

/** Minimal inline formatting: **bold** and [internal links](/path/). */
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("**") && p.endsWith("**")) return <strong key={i}>{p.slice(2, -2)}</strong>;
        const link = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link)
          return (
            <Link key={i} href={link[2]} className="link text-ink">
              {link[1]}
            </Link>
          );
        return <span key={i}>{p}</span>;
      })}
    </>
  );
}

export function RenderBlock({ block }: { block: Block }): ReactNode {
  switch (block.type) {
    case "p":
      return (
        <p className="reveal">
          <Inline text={block.text} />
        </p>
      );
    case "list":
      return (
        <ul className="reveal">
          {block.items.map((i) => (
            <li key={i}>
              <Inline text={i} />
            </li>
          ))}
        </ul>
      );
    case "figure":
      return (
        <figure className={`reveal !mt-10 ${block.wide ? "xl:-mr-[14%]" : ""}`}>
          <div className="overflow-hidden border border-rule bg-paper-2">
            <Img id={block.image} alt={block.alt} sizes="(min-width: 1024px) 900px, 100vw" />
          </div>
          {block.caption && <figcaption className="mt-3 text-[14px] leading-relaxed text-ink-3">{block.caption}</figcaption>}
        </figure>
      );
    case "cover":
      return (
        <figure className="reveal !mt-8">
          <div className="overflow-hidden bg-paper-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/images/projects/${block.name}-cover.webp`}
              srcSet={`/images/projects/${block.name}-cover-800.webp 800w, /images/projects/${block.name}-cover.webp 1600w`}
              sizes="(min-width: 1024px) 860px, 100vw"
              width={1600}
              height={1000}
              alt={block.alt}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
          </div>
          <figcaption className="mt-3 text-[14px] leading-relaxed text-ink-3">{block.caption}</figcaption>
        </figure>
      );
    case "diagram":
      return <Diagram id={block.id} caption={block.caption} alt={block.alt} />;
    case "quote":
      return (
        <figure className="reveal !my-10 border-l-2 border-accent pl-6">
          <blockquote className="text-[clamp(22px,2.4vw,30px)] font-medium leading-[1.25] tracking-[-0.02em] text-ink">
            “{block.text}”
          </blockquote>
          <figcaption className="t-mono mt-4 flex flex-wrap items-center gap-3 text-ink-3">
            {block.by}
            {block.simulated && (
              <span className="border border-ink-3/50 px-1.5 py-0.5 text-ink-2">Simulated interview, not a real participant</span>
            )}
          </figcaption>
        </figure>
      );
    case "context":
      return (
        <aside
          className="reveal !my-10 border border-dashed border-ink-3/50 p-5 sm:p-6"
          aria-label={block.title ?? "Public context"}
        >
          <p className="t-mono text-ink-3">{block.title ?? "Public context"}</p>
          <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink-2">
            {block.body.map((b) => (
              <p key={b}>{b}</p>
            ))}
          </div>
          <p className="t-mono mt-4 text-ink-3">Sources</p>
          <ul className="mt-1 text-[14px]">
            {block.sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-8 items-center gap-1 text-ink-2">
                  {s.label}
                  <ArrowUpRight className="size-3" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[13px] text-ink-3">
            Context from public sources, not from project work. My contribution is described outside this box.
          </p>
        </aside>
      );
    case "note":
      return (
        <aside className="reveal !my-8 bg-paper-2 p-5 sm:p-6" aria-label={block.title}>
          <p className="t-mono text-accent">{block.title}</p>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{block.body}</p>
        </aside>
      );
    case "cards":
      return (
        <div
          className={`reveal !mt-8 grid gap-px border border-rule bg-rule sm:grid-cols-2 ${
            block.columns === 3 ? "lg:grid-cols-3" : ""
          }`}
        >
          {block.items.map((c) => (
            <div key={c.title} className="bg-paper p-5">
              {c.kicker && <p className="t-mono text-accent">{c.kicker}</p>}
              <p className="mt-2 text-[17px] font-medium leading-snug tracking-[-0.01em] text-ink">{c.title}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{c.body}</p>
            </div>
          ))}
        </div>
      );
    case "steps":
      return (
        <ol className="reveal !mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {block.items.map((s, i) => (
            <li key={s.title} className="border-t-2 border-ink pt-3">
              <p className="t-mono text-accent">Step {i + 1}</p>
              <p className="mt-2 font-medium leading-snug text-ink">{s.title}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-ink-2">{s.body}</p>
            </li>
          ))}
        </ol>
      );
  }
}

export function Ledger({ project }: { project: Project }) {
  const entries = Object.entries(project.ledger ?? {}) as [LedgerKey, string][];
  if (!entries.length) return null;
  return (
    <section aria-labelledby="ledger-heading" className="reveal border border-ink">
      <div className="flex items-center justify-between border-b border-ink px-5 py-3">
        <h2 id="ledger-heading" className="t-mono text-ink">
          Contribution ledger
        </h2>
        <span className="t-mono text-ink-3">Who did what</span>
      </div>
      <dl>
        {entries.map(([k, v]) => (
          <div key={k} className="grid gap-1 border-b border-rule px-5 py-4 last:border-b-0 sm:grid-cols-[180px_1fr] sm:gap-6">
            <dt className="t-mono pt-0.5 text-ink-3">{ledgerLabels[k]}</dt>
            <dd className="text-[15px] leading-relaxed text-ink-2">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
