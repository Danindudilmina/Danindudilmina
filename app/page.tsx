import Link from "next/link";
import { featuredProjects, projects } from "@/content/projects";
import { experience, education, site } from "@/content/site";
import { ProjectRow } from "@/components/ProjectRow";
import { LocalTime } from "@/components/client";
import { ArrowDown, ArrowRight, ArrowUpRight, ButtonLink, IndexLabel } from "@/components/ui";

const practices = [
  {
    index: "02.1",
    title: "Structure complex products",
    body: "Information architecture, workflows and data-dense interfaces for products where one task crosses many objects.",
    evidence: [
      { label: "Message Hub", href: "/work/message-hub/" },
      { label: "Hutch Sales Analytics", href: "/work/hutch-sales-analytics/" },
    ],
    tags: ["Enterprise UX", "Information architecture", "Data-intensive interfaces"],
  },
  {
    index: "02.2",
    title: "Ground decisions in research",
    body: "Mapping how people arrive, behave and what they need, and validating structure through usability testing.",
    evidence: [
      { label: "Know the Room", href: "/work/know-the-room/" },
      { label: "HOPP payments", href: "/work/hutch-hopp/" },
    ],
    tags: ["UX research", "Product strategy", "Interaction design"],
  },
  {
    index: "02.3",
    title: "Build systems engineers can use",
    body: "Token-based and multi-brand design systems, accessible components and handoff that matches how front-end teams build.",
    evidence: [
      { label: "Multi-brand design system", href: "/work/multi-brand-design-system/" },
      { label: "Message Hub tokens", href: "/work/message-hub/#design-system" },
    ],
    tags: ["Design systems", "Multi-brand theming", "Accessibility", "Design-to-development"],
  },
];

const clientNames = ["AIA", "Hutch", "Airtel", "Hemas"];

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.fullName,
    alternateName: site.name,
    jobTitle: site.role,
    url: site.url,
    email: `mailto:${site.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Colombo", addressCountry: "LK" },
    worksFor: { "@type": "Organization", name: "Omobio (Pvt) Ltd" },
    alumniOf: { "@type": "CollegeOrUniversity", name: education.org },
    sameAs: Object.values(site.links),
    knowsAbout: ["User experience design", "Information architecture", "Design systems", "Enterprise software", "UX research"],
  };
  const others = projects.filter((p) => !p.featured);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ------------------------------------------------ Hero */}
      <section aria-labelledby="hero-heading" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden md:block"
          style={{
            backgroundImage: "linear-gradient(90deg, var(--color-rule) 1px, transparent 1px)",
            backgroundSize: "calc((min(100vw, 1400px) - 2 * var(--gutter)) / 6) 100%",
            backgroundPosition: "var(--gutter) 0",
            maskImage: "linear-gradient(to bottom, transparent, black 20%, black 60%, transparent)",
            opacity: 0.55,
          }}
        />
        <div className="container-site relative pb-16 pt-10 md:pb-28 md:pt-16">
          <div className="t-mono flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-rule pb-4 text-ink-3">
            <span className="text-ink-2">{site.role}</span>
            <span>{site.location}</span>
            <LocalTime timeZone={site.timeZone} />
            {site.availability && (
              <span className="flex items-center gap-2 text-ink-2">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                {site.availability}
              </span>
            )}
          </div>

          <h1 id="hero-heading" className="t-display mt-14 max-w-[15ch] md:mt-24">
            <span className="hero-line" style={{ ["--i" as string]: 0 }}>
              I design the <span className="t-serif text-accent">structure</span>
            </span>
            <span className="hero-line" style={{ ["--i" as string]: 1 }}>
              that makes complex
            </span>
            <span className="hero-line" style={{ ["--i" as string]: 2 }}>
              products usable.
            </span>
          </h1>

          <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-12">
            <p className="t-lead text-ink-2 lg:col-span-6">
              I’m Danindu Dilmina, a UX Engineer and Product Designer at Omobio in Colombo. For 2.5+ years I’ve worked on
              enterprise telecom, insurance and healthcare products, turning dense requirements into information
              architecture, journeys and design systems that teams can build.
            </p>
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="t-mono text-ink-3">Client work at Omobio for</p>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[19px] font-medium tracking-[-0.01em]">
                {clientNames.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <p className="mt-3 text-[15px] text-ink-2">
                Contributed to AIA+ Sri Lanka, HOPP, the Hutch App, the Hutch Sales Analytics Dashboard, Hemas Health
                and My Airtel, and own the UX of Omobio’s Message Hub.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="#work">
                  View selected work
                </ButtonLink>
                <ButtonLink href="/about/" variant="ghost">
                  About me
                </ButtonLink>
              </div>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
                <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center gap-1">
                  LinkedIn <ArrowUpRight className="size-3.5" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <a href={site.resume} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center gap-1">
                  Resume <span className="t-mono text-ink-3">PDF</span> <ArrowUpRight className="size-3.5" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Selected work */}
      <section id="work" aria-labelledby="work-heading" className="container-site pb-20 pt-8 md:pb-32">
        <div className="flex flex-wrap items-end justify-between gap-6 pb-10">
          <div>
            <IndexLabel index="01">Selected work</IndexLabel>
            <h2 id="work-heading" className="t-h1 mt-6 max-w-[16ch]">
              Six projects, <span className="t-serif">ranked</span> by what they show.
            </h2>
          </div>
          <p className="max-w-[38ch] text-ink-2">
            Enterprise work first, including a multi-brand design system, plus one independent concept where every step of the process is public.
          </p>
        </div>

        <div>
          {featuredProjects.map((p, i) => (
            <ProjectRow key={p.slug} project={p} flip={i % 2 === 1} dark={i % 2 === 0} />
          ))}
        </div>

        <div className="reveal mt-6 border-t border-rule pt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <p className="t-mono text-ink-3">More work</p>
            <Link href="/work/" className="group inline-flex min-h-11 items-center gap-2 font-medium">
              Full work index
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <ul className="mt-4">
            {others.map((p) => (
              <li key={p.slug} className="border-b border-rule">
                {p.hasPage ? (
                  <Link
                    href={`/work/${p.slug}/`}
                    className="group grid min-h-16 grid-cols-[3rem_1fr_auto] items-center gap-4 py-4 sm:grid-cols-[3rem_1.4fr_1fr_auto]"
                  >
                    <span className="t-mono text-accent">{p.index}</span>
                    <span className="font-medium tracking-[-0.01em] transition-colors group-hover:text-accent">{p.title}</span>
                    <span className="hidden text-[15px] text-ink-3 sm:block">{p.client}</span>
                    <ArrowRight className="size-4 text-ink-3 transition-transform group-hover:translate-x-1 group-hover:text-ink" />
                  </Link>
                ) : (
                  <div className="grid min-h-16 grid-cols-[3rem_1fr_auto] items-center gap-4 py-4 sm:grid-cols-[3rem_1.4fr_1fr_auto]">
                    <span className="t-mono text-ink-3">{p.index}</span>
                    <span className="font-medium tracking-[-0.01em] text-ink-2">{p.title}</span>
                    <span className="hidden text-[15px] text-ink-3 sm:block">{p.client}</span>
                    <span className="t-mono text-ink-3">{p.status}</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------ Practice */}
      <section aria-labelledby="practice-heading" className="border-t border-rule bg-paper-2/60">
        <div className="container-site py-20 md:py-32">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <IndexLabel index="02">What I do</IndexLabel>
              <h2 id="practice-heading" className="t-h2 mt-6 max-w-[14ch]">
                Three practices, each <span className="t-serif">with</span> evidence.
              </h2>
            </div>
            <div className="lg:col-span-8">
              <ol>
                {practices.map((p, i) => (
                  <li key={p.title} className="reveal grid gap-4 border-t border-ink/80 py-8 sm:grid-cols-[5rem_1fr]" style={{ ["--delay" as string]: `${i * 60}ms` }}>
                    <span className="t-mono pt-2 text-accent">{p.index}</span>
                    <div>
                      <h3 className="t-h3">{p.title}</h3>
                      <p className="mt-2 max-w-[56ch] text-ink-2">{p.body}</p>
                      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                        <ul className="flex flex-wrap gap-2" aria-label="Capabilities">
                          {p.tags.map((t) => (
                            <li key={t} className="t-mono border border-rule bg-paper px-2 py-1 text-ink-2">
                              {t}
                            </li>
                          ))}
                        </ul>
                        <p className="flex flex-wrap items-center gap-x-4 text-[15px]">
                          <span className="t-mono text-ink-3">See</span>
                          {p.evidence.map((e) => (
                            <Link key={e.href} href={e.href} className="link inline-flex min-h-11 items-center">
                              {e.label}
                            </Link>
                          ))}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Experience + About preview */}
      <section aria-labelledby="experience-heading" className="container-site py-20 md:py-32">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <IndexLabel index="03">Experience</IndexLabel>
            <h2 id="experience-heading" className="t-h2 mt-6">
              Where the work happened
            </h2>
            <ol className="mt-10 border-t border-rule">
              {experience.map((e) => (
                <li key={e.role} className="reveal grid gap-2 border-b border-rule py-6 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <p className="t-mono pt-1 text-ink-3">{e.period}</p>
                  <div>
                    <p className="text-[19px] font-medium tracking-[-0.01em]">{e.role}</p>
                    <p className="text-ink-2">{e.org}</p>
                    <p className="mt-2 text-[15px] text-ink-3">{e.note}</p>
                  </div>
                </li>
              ))}
              <li className="reveal grid gap-2 border-b border-rule py-6 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <p className="t-mono pt-1 text-ink-3">{education.period}</p>
                <div>
                  <p className="text-[19px] font-medium tracking-[-0.01em]">{education.degree}</p>
                  <p className="text-ink-2">{education.org}</p>
                  <p className="mt-2 text-[15px] text-ink-3">{education.result}</p>
                </div>
              </li>
            </ol>
          </div>

          <aside aria-labelledby="about-preview-heading" className="lg:col-span-4 lg:col-start-9">
            <IndexLabel index="04">About</IndexLabel>
            <h2 id="about-preview-heading" className="t-h3 mt-6">
              A designer with a computer science degree
            </h2>
            <p className="mt-4 text-ink-2">
              I studied Computer Science before moving into UX. It shapes how I work: I map how people arrive, behave and
              what they need, then design structures and systems that make sense to the engineers who build them.
            </p>
            <div className="mt-8">
              <ButtonLink href="/about/" variant="ghost">
                More about me
              </ButtonLink>
            </div>
            <a
              href="#contact"
              className="t-mono mt-12 inline-flex min-h-11 items-center gap-2 text-ink-3 transition-colors hover:text-ink"
            >
              <ArrowDown className="size-3.5" /> Get in touch
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}
