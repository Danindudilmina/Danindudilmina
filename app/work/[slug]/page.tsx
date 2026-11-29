import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, pagedProjects } from "@/content/projects";
import { site } from "@/content/site";
import { Ledger, RenderBlock } from "@/components/CaseBlocks";
import { CoverImage } from "@/components/ProjectRow";
import { Accented, ArrowRight, ArrowUpRight, IndexLabel, StatusTag } from "@/components/ui";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return pagedProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const title = `${p.title}${p.kind === "client" ? ` · ${p.client}` : ""}`;
  const og = p.coverImage ? `/og/${p.coverImage}.png` : "/og/default.png";
  return {
    title,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}/` },
    openGraph: {
      type: "article",
      url: `/work/${p.slug}/`,
      title: `${title} · ${site.name}`,
      description: p.summary,
      images: [{ url: og, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", images: [og] },
  };
}

export default async function CaseStudy({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p || !p.hasPage) notFound();

  const idx = pagedProjects.findIndex((x) => x.slug === p.slug);
  const next = pagedProjects[(idx + 1) % pagedProjects.length];

  const meta = [
    { k: p.kind === "client" ? "Client" : "Type", v: p.kind === "client" ? `${p.client}${p.client !== "Omobio" ? " (via Omobio)" : ""}` : p.client },
    { k: "Role", v: p.role },
    { k: "Scope", v: p.scope },
    { k: "Period", v: p.period },
  ].filter((m) => m.v);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title,
    description: p.summary,
    url: `${site.url}/work/${p.slug}/`,
    author: { "@type": "Person", name: site.fullName, url: site.url },
    genre: p.type,
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Header */}
      <header className="container-site pb-12 pt-10 md:pb-16 md:pt-16">
        <nav aria-label="Breadcrumb" className="t-mono text-ink-3">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="link">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/work/" className="link">Work</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink-2">
              {p.index} {p.title}
            </li>
          </ol>
        </nav>

        <div className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-3">
          {p.logo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.logo.src} alt={p.logo.alt} style={{ height: (p.logo.height ?? 18) + 4 }} className="logo-mono w-auto" />
          )}
          <span className="t-mono text-ink-3">{p.industry}</span>
          {p.status && <StatusTag status={p.status} />}
        </div>

        <h1 className="t-h1 mt-6 max-w-[18ch]">{p.title}</h1>
        <p className="t-lead mt-6 max-w-[60ch] text-ink-2">{p.summary}</p>

        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-ink pt-6 md:grid-cols-4">
          {meta.map((m) => (
            <div key={m.k}>
              <dt className="t-mono text-ink-3">{m.k}</dt>
              <dd className="mt-2 text-[15px] leading-snug">{m.v}</dd>
            </div>
          ))}
        </dl>
      </header>

      {p.coverImage && (
        <figure className="container-site">
          <div className="overflow-hidden bg-paper-2 ring-1 ring-ink/10">
            <CoverImage project={p} variant="hero" priority />
          </div>
          <figcaption className="t-mono mt-3 text-ink-3">
            {p.slug === "know-the-room" ? "Cover artwork from the original case study." : "Cover: an abstract composition built from the project’s stated scope. Not a product screen."}
          </figcaption>
        </figure>
      )}

      {p.disclaimer && (
        <div className="container-site mt-4">
          <p className="t-mono text-ink-3">{p.disclaimer}</p>
        </div>
      )}

      {/* TL;DR + Ledger */}
      <section aria-label="Summary" className="container-site mt-12 md:mt-20">
        <div className="grid gap-10 lg:grid-cols-12">
          {p.tldr && (
            <div className="lg:col-span-5">
              <IndexLabel index="00">In short</IndexLabel>
              <dl className="mt-6 space-y-6">
                {[
                  { k: "Problem", v: p.tldr.problem },
                  { k: "What I did", v: p.tldr.did },
                  { k: "Result / status", v: p.tldr.result },
                ].map((x) => (
                  <div key={x.k} className="reveal">
                    <dt className="t-mono text-accent">{x.k}</dt>
                    <dd className="mt-2 text-[17px] leading-relaxed text-ink">{x.v}</dd>
                  </div>
                ))}
              </dl>
              {p.readingTime && <p className="t-mono mt-8 text-ink-3">{p.readingTime}</p>}
            </div>
          )}
          <div className="lg:col-span-6 lg:col-start-7">
            <Ledger project={p} />
          </div>
        </div>
      </section>

      {/* Sections */}
      <div className="container-site mt-20 md:mt-32">
        {p.sections?.map((s, i) => {
          const n = String(i + 1).padStart(2, "0");
          return (
            <section
              key={s.id}
              id={s.id}
              aria-labelledby={`${s.id}-h`}
              className="grid gap-6 border-t border-rule py-14 md:py-20 lg:grid-cols-12"
            >
              <div className="lg:col-span-3">
                <p className="t-mono text-accent lg:sticky lg:top-28">
                  {p.index}.{n}
                </p>
              </div>
              <div className="lg:col-span-8">
                <h2 id={`${s.id}-h`} className="t-h2 max-w-[22ch]">
                  <Accented text={s.title} accent={s.accent} />
                </h2>
                <div className="prose-case mt-8">
                  {s.blocks.map((b, j) => (
                    <RenderBlock key={j} block={b} />
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* External + next */}
      <div className="container-site pb-24 md:pb-32">
        {p.external && (
          <div className="border-t border-rule py-10">
            <p className="t-mono text-ink-3">
              {p.kind === "client" ? "Live product · public reference, not all screens are my work" : "Original presentations"}
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
              {p.external.map((e) => (
                <li key={e.href}>
                  <a href={e.href} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center gap-1.5 text-[17px]">
                    {e.label} <ArrowUpRight className="size-4" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <nav aria-label="Next project" className="border-t border-ink pt-8">
          <Link href={`/work/${next.slug}/`} className="group grid gap-4 md:grid-cols-12 md:items-end">
            <span className="t-mono text-ink-3 md:col-span-3">Next project · {next.index}</span>
            <span className="t-h2 transition-colors group-hover:text-accent md:col-span-8">{next.title}</span>
            <span className="flex md:col-span-1 md:justify-end">
              <ArrowRight className="size-7 transition-transform group-hover:translate-x-1.5" />
            </span>
          </Link>
          <div className="mt-10">
            <Link href="/work/" className="link t-mono text-ink-3">
              Back to all work
            </Link>
          </div>
        </nav>
      </div>
    </article>
  );
}
