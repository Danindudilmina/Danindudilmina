import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { ArrowRight, ArrowUpRight, IndexLabel } from "@/components/ui";
import type { Project } from "@/content/types";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Enterprise client work at Omobio for AIA, Hutch, Airtel and Hemas, plus independent UX research and product design projects by Danindu Dilmina.",
  alternates: { canonical: "/work/" },
  openGraph: { url: "/work/" },
};

function Row({ p }: { p: Project }) {
  const inner = (
    <>
      <span className="t-mono pt-1 text-accent">{p.index}</span>
      <span className="min-w-0">
        <span className="block text-[clamp(22px,2.4vw,30px)] font-medium leading-tight tracking-[-0.025em] transition-colors group-hover:text-accent">
          {p.title}
        </span>
        <span className="mt-2 block max-w-[62ch] text-[15px] text-ink-2">{p.summary}</span>
        <span className="t-mono mt-3 flex flex-wrap gap-x-4 gap-y-1 text-ink-3 md:hidden">
          <span>{p.client}</span>
          <span>{p.year}</span>
          {p.status && <span>{p.status}</span>}
        </span>
      </span>
      <span className="hidden text-[15px] text-ink-2 md:block">{p.client}</span>
      <span className="hidden text-[15px] text-ink-2 md:block">{p.industry}</span>
      <span className="t-mono hidden text-ink-3 md:block">{p.status ?? p.year}</span>
      <span className="flex justify-end pt-1">
        {p.hasPage ? (
          <ArrowRight className="size-5 text-ink-3 transition-transform group-hover:translate-x-1 group-hover:text-ink" />
        ) : (
          <span className="t-mono text-ink-3">No page yet</span>
        )}
      </span>
    </>
  );
  const cls =
    "group grid grid-cols-[2.5rem_1fr_auto] gap-x-4 border-b border-rule py-7 md:grid-cols-[3rem_2.4fr_1fr_1.1fr_1fr_6rem] md:gap-x-6";
  return p.hasPage ? (
    <li className="reveal">
      <Link href={`/work/${p.slug}/`} className={cls}>
        {inner}
      </Link>
    </li>
  ) : (
    <li className={`reveal ${cls}`}>{inner}</li>
  );
}

export default function WorkPage() {
  const client = projects.filter((p) => p.kind === "client");
  const independent = projects.filter((p) => p.kind === "independent");
  return (
    <div className="container-site pb-24 pt-12 md:pb-36 md:pt-20">
      <IndexLabel index="W">Work index</IndexLabel>
      <h1 className="t-h1 mt-8 max-w-[18ch]">
        Every project, with what I <span className="t-serif">actually</span> did.
      </h1>
      <p className="t-lead mt-6 max-w-[56ch] text-ink-2">
        Client work delivered as a UI/UX Engineer at Omobio, followed by independent research and product design. Each
        case study separates my contribution from team work and public context.
      </p>

      <section aria-labelledby="client-heading" className="mt-20">
        <div className="flex items-baseline justify-between border-b border-ink pb-4">
          <h2 id="client-heading" className="t-h3">
            Client work at Omobio
          </h2>
          <span className="t-mono text-ink-3">{client.length} projects</span>
        </div>
        <div className="t-mono hidden grid-cols-[3rem_2.4fr_1fr_1.1fr_1fr_6rem] gap-x-6 border-b border-rule py-3 text-ink-3 md:grid">
          <span>No.</span>
          <span>Project</span>
          <span>Client</span>
          <span>Industry</span>
          <span>Status</span>
          <span />
        </div>
        <ul>
          {client.map((p) => (
            <Row key={p.slug} p={p} />
          ))}
        </ul>
      </section>

      <section aria-labelledby="independent-heading" className="mt-20">
        <div className="flex items-baseline justify-between border-b border-ink pb-4">
          <h2 id="independent-heading" className="t-h3">
            Independent research & product design
          </h2>
          <span className="t-mono text-ink-3">{independent.length} projects</span>
        </div>
        <ul>
          {independent.map((p) => (
            <Row key={p.slug} p={p} />
          ))}
        </ul>
      </section>

      <p className="mt-16 max-w-[60ch] text-[15px] text-ink-3">
        Earlier visual explorations from 2023 to 2024 (landing pages and app UI concepts) are on{" "}
        <a href={site.links.behance} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1 text-ink-2">
          Behance <ArrowUpRight className="size-3" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        .
      </p>
    </div>
  );
}
