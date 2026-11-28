import Link from "next/link";
import { site } from "@/content/site";
import { CopyEmail } from "./client";
import { ArrowUpRight, IndexLabel } from "./ui";

const channels = [
  { label: "LinkedIn", href: site.links.linkedin },
  { label: "Behance", href: site.links.behance },
  { label: "GitHub", href: site.links.github },
  { label: "Medium", href: site.links.medium },
];

export function SiteFooter() {
  return (
    <footer className="on-ink bg-ink text-paper">
      <section id="contact" aria-labelledby="contact-heading" className="container-site pb-16 pt-24 md:pb-24 md:pt-36">
        <IndexLabel index="∞" onInk>
          Contact
        </IndexLabel>
        <h2 id="contact-heading" className="t-h1 mt-8 max-w-[14ch]">
          Working on something <span className="t-serif text-signal">complex?</span>
        </h2>
        <p className="t-lead mt-6 max-w-[46ch] text-on-ink-2">
          I work on products where structure, research and systems decide whether people succeed. For conversations
          about UX engineering and product design, email is the fastest way to reach me.
        </p>

        <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href={`mailto:${site.email}`}
            className="group inline-flex items-center gap-3 text-[clamp(22px,3.4vw,40px)] font-medium tracking-[-0.03em] text-paper"
          >
            <span className="break-all border-b border-rule-ink pb-1 transition-colors group-hover:border-signal">
              {site.email}
            </span>
            <ArrowUpRight className="size-6 shrink-0 text-signal transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </a>
          <CopyEmail email={site.email} />
        </div>

        <div className="mt-20 grid gap-10 border-t border-rule-ink pt-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="t-mono text-on-ink-2">Elsewhere</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-11 items-center gap-2 text-paper transition-colors hover:text-signal"
                  >
                    {c.label}
                    <ArrowUpRight className="size-3.5 text-on-ink-2 group-hover:text-signal" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-4">
            <p className="t-mono text-on-ink-2">Resume</p>
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-4 flex min-h-11 items-center gap-2 transition-colors hover:text-signal"
            >
              Download CV <span className="t-mono text-on-ink-2">PDF · 149 KB</span>
              <ArrowUpRight className="size-3.5 text-on-ink-2 group-hover:text-signal" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <div className="md:col-span-3">
            <p className="t-mono text-on-ink-2">Based in</p>
            <p className="mt-4 flex min-h-11 items-center">{site.location}</p>
          </div>
        </div>
      </section>

      <div className="border-t border-rule-ink">
        <div className="container-site flex flex-col gap-3 py-6 text-[13px] text-on-ink-2 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.fullName}
          </p>
          <p className="max-w-[70ch]">
            Client names and logos identify companies I worked for through Omobio. They do not imply endorsement.
          </p>
          <Link href="/" className="link">
            Home
          </Link>
        </div>
      </div>
    </footer>
  );
}
