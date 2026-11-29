import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { ArrowRight, ArrowUpRight, IndexLabel } from "@/components/ui";
import type { Project } from "@/content/types";
import { CoverImage } from "@/components/ProjectRow";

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
      <span className="relative block aspect-[8/5] overflow-hidden bg-paper-2 ring-1 ring-ink/10">
        {p.coverImage && (
          <CoverImage
            project={p}
            decorative
            sizes="(min-width: 768px) 200px, 112px"
            className="absolute inset-0 h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        )}
      </span>
      <span className="min-w-0">
        <span className="t-mono block text-accent">{p.index}</span>
        <span className="mt-1 block text-[clamp(20px,2.2vw,28px)] font-medium leading-tight tracking-[-0.025em] transition-colors group-hover:text-accent">
          {p.title}
        </span>
        <span className="mt-2 hidden max-w-[62ch] text-[15px] text-ink-2 sm:block">{p.summary}</span>
        <span className="t-mono mt-3 flex flex-wrap gap-x-4 gap-y-1 text-ink-3">
          <span>{p.client}</span>
          <span className="hidden sm:inline">{p.industry}</span>
          {p.status && <span className="text-ink-2">{p.status}</span>}
        </span>
        {!p.hasPage && p.external?.map((e) => (
          <a
            key={e.href}
            href={e.href}
            target="_blank"
            rel="noopener noreferrer"
            className="link mt-2 inline-flex min-h-8 items-center gap-1 text-[15px] text-ink-2"
          >
            {e.label} <ArrowUpRight className="size-3" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ))}
      </span>
      <span className="hidden justify-end pt-1 sm:flex">
        {p.hasPage ? (
          <ArrowRight className="size-5 text-ink-3 transition-transform group-hover:translate-x-1 group-hover:text-ink" />
        ) : (
          <span className="t-mono whitespace-nowrap text-ink-3">No page yet</span>
        )}
      </span>
    </>
  );
  const cls =
    "group grid grid-cols-[7rem_1fr] items-start gap-x-4 border-b border-rule py-6 sm:grid-cols-[10rem_1fr_auto] md:grid-cols-[12.5rem_1fr_7rem] md:gap-x-8";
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
