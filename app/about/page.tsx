import type { Metadata } from "next";
import Link from "next/link";
import { cocurricular, education, experience, site, tools } from "@/content/site";
import { ButtonLink, IndexLabel, Img } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Danindu Dilmina: UX Engineer and Product Designer at Omobio, Colombo. Approach, experience, design systems, engineering background and education.",
  alternates: { canonical: "/about/" },
  openGraph: { url: "/about/" },
};

const approach = [
  {
    k: "Arrive",
    t: "How do people get here?",
    b: "Entry points shape expectations. I start by mapping how users arrive at a product and what they bring with them.",
  },
  {
    k: "Behave",
    t: "What do they actually do?",
    b: "Behaviour beats stated preference. Workflows, workarounds and where people give up tell me where the structure is failing.",
  },
  {
    k: "Need",
    t: "What are they trying to get done?",
    b: "Goals, such as making a claim or reloading a phone, become the organising principle instead of the org chart or the database.",
  },
  {
    k: "Structure",
    t: "Information architecture and interaction models",
    b: "Then the structure: navigation, flows, states and the token-based system that keeps hundreds of screens consistent.",
  },
  {
    k: "Validate",
    t: "Test the structure, not just the pixels",
    b: "Usability testing and stakeholder feedback decide what stays. Where I have not tested something yet, I say so.",
  },
];

const capabilities = [
  {
    id: "research",
    title: "Research & discovery",
    items: ["User research and usability testing", "User journey mapping", "Research synthesis into themes and personas", "Stakeholder feedback and iteration"],
    used: [{ label: "Know the Room", href: "/work/know-the-room/" }, { label: "Message Hub", href: "/work/message-hub/" }],
  },
  {
    id: "ia",
    title: "Information architecture & interaction",
    items: ["Flow-first information architecture", "User flows and wireframes", "Interaction design and interface states", "Cognitive load reduction"],
    used: [{ label: "Message Hub", href: "/work/message-hub/" }, { label: "HOPP payments", href: "/work/hutch-hopp/" }],
  },
  {
    id: "enterprise",
    title: "Enterprise & data-intensive UX",
    items: ["Enterprise applications and admin portals", "Dashboard design", "Data tables and data visualisation", "BA and PO collaboration on business requirements"],
    used: [{ label: "Hutch Sales Analytics", href: "/work/hutch-sales-analytics/" }, { label: "AIA+", href: "/work/aia-plus/" }],
  },
];

export default function AboutPage() {
  return (
    <div className="pb-24 md:pb-36">
      {/* Intro */}
      <section className="container-site pt-12 md:pt-20" aria-labelledby="about-h">
        <IndexLabel index="A">About</IndexLabel>
        <div className="mt-8 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 id="about-h" className="t-h1 max-w-[16ch]">
              Designer by practice, <span className="t-serif">engineer</span> by training.
            </h1>
            <div className="t-lead mt-8 max-w-[52ch] space-y-5 text-ink-2">
              <p>
                I’m Danindu Dilmina Leewanage, a UX Engineer and Product Designer at Omobio in Colombo. Since 2024 I’ve
                worked on enterprise telecom, insurance and healthcare products for AIA, Airtel, Hutch and Hemas, and
                owned the UX of Omobio’s own SMS hubbing platform.
              </p>
              <p>
                The common thread is complexity: products with hundreds of screens, many user types and requirements that
                pull in different directions. My job is to find the structure that makes them make sense.
              </p>
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <figure className="relative">
              <div className="overflow-hidden bg-ink">
                <Img id="portrait/portrait" alt="Portrait of Danindu Dilmina in profile against a dark background with a blue patterned circle." sizes="(min-width: 1024px) 380px, 80vw" priority />
              </div>
              <figcaption className="t-mono mt-3 flex justify-between text-ink-3">
                <span>{site.location}</span>
                <span>UX Engineer</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="container-site mt-24 md:mt-36" aria-labelledby="approach-h">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <IndexLabel index="A.1">How I work</IndexLabel>
            <h2 id="approach-h" className="t-h2 mt-6 max-w-[14ch]">
              From arrival to <span className="t-serif">structure</span>
            </h2>
            <p className="mt-6 max-w-[40ch] text-ink-2">
              The approach I use on every project, from a 500-screen platform to a single payment flow.
            </p>
          </div>
          <ol className="lg:col-span-8">
            {approach.map((a, i) => (
              <li key={a.k} className="reveal grid gap-3 border-t border-ink/80 py-7 sm:grid-cols-[9rem_1fr]">
                <p className="t-mono pt-1.5 text-accent">
                  0{i + 1} · {a.k}
                </p>
                <div>
                  <h3 className="t-h3">{a.t}</h3>
                  <p className="mt-2 max-w-[58ch] text-ink-2">{a.b}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Capabilities */}
      <section className="mt-24 border-y border-rule bg-paper-2/60 md:mt-36" aria-labelledby="cap-h">
        <div className="container-site py-20 md:py-28">
          <IndexLabel index="A.2">Capabilities</IndexLabel>
          <h2 id="cap-h" className="t-h2 mt-6">What I bring to a team</h2>
          <div className="mt-12 grid gap-px border border-rule bg-rule md:grid-cols-3">
            {capabilities.map((c) => (
              <div key={c.id} className="reveal flex flex-col bg-paper p-6">
                <h3 className="t-h3">{c.title}</h3>
                <div className="prose-case mt-5 text-[15px]">
                  <ul>
                    {c.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
                <p className="mt-auto flex flex-wrap items-center gap-x-4 pt-6 text-[15px]">
                  <span className="t-mono text-ink-3">Used on</span>
                  {c.used.map((u) => (
                    <Link key={u.href} href={u.href} className="link inline-flex min-h-11 items-center">
                      {u.label}
                    </Link>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Design systems */}
      <section id="design-systems" className="container-site mt-24 md:mt-36" aria-labelledby="ds-h">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <IndexLabel index="A.3">Design systems</IndexLabel>
            <h2 id="ds-h" className="t-h2 mt-6 max-w-[14ch]">
              Systems that <span className="t-serif">scale</span> past one brand
            </h2>
          </div>
          <div className="prose-case lg:col-span-7 lg:col-start-6">
            <p className="reveal">
              Large products stay coherent through systems, not effort. My design-systems work covers <strong>design
              tokens, multi-brand theming, token migration, reusable components and interface patterns</strong>, built in
              Figma with Variables and documented for developers in Dev Mode, with accessibility to WCAG 2.1 AA.
            </p>
            <ul className="reveal">
              <li>
                <strong>Multi-brand admin portals (on hold):</strong> contributing to the design-system direction for one shared
                foundation across six admin portals (Hutch, AIA, Hemas, Airtel, SOR and Message Hub), with brand identity
                carried by tokens.{" "}
                <Link href="/work/multi-brand-design-system/" className="link text-ink">Case study</Link>
              </li>
              <li>
                <strong>Token migration on Message Hub:</strong> started from the component structure known from AIA,
                adapted it to the admin portal, then migrated colour and typography bindings to Omobio’s own design tokens.{" "}
                <Link href="/work/message-hub/#design-system" className="link text-ink">How it worked</Link>
              </li>
              <li>
                <strong>Working inside a client system at scale:</strong> 600+ AIA+ screens designed within AIA’s design system.
              </li>
              <li>
                <strong>Building a reference system:</strong> for Know the Room, a reference design system rebuilt from measured iOS values.
              </li>
              <li>
                <strong>AI-assisted audits:</strong> using Claude with the Figma MCP to audit design-system usage and move from problem to prototype faster.
              </li>
              <li>
                <strong>This site:</strong> built on a documented token system (colour, type, spacing, motion) with contrast checked against WCAG.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Engineering */}
      <section id="engineering" className="container-site mt-24 md:mt-36" aria-labelledby="eng-h">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <IndexLabel index="A.4">Engineering</IndexLabel>
            <h2 id="eng-h" className="t-h2 mt-6 max-w-[14ch]">
              Designing with the build <span className="t-serif">in mind</span>
            </h2>
            <p className="mt-6 max-w-[40ch] text-ink-2">
              A Computer Science degree means I read specs the way engineers do. Each tool below is listed with what it does
              in my workflow.
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <dl className="border-t border-ink">
              {tools.map((t) => (
                <div key={t.name} className="reveal grid gap-1 border-b border-rule py-4 sm:grid-cols-[15rem_1fr] sm:gap-6">
                  <dt className="font-medium">{t.name}</dt>
                  <dd className="text-[15px] text-ink-2">{t.use}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-[15px] text-ink-3">
              Collaboration practices: Agile and Scrum, developer handoff, component specifications and design QA.
            </p>
          </div>
        </div>
      </section>

      {/* Experience + education */}
      <section className="container-site mt-24 md:mt-36" aria-labelledby="exp-h">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <IndexLabel index="A.5">Experience</IndexLabel>
            <h2 id="exp-h" className="t-h2 mt-6">Experience</h2>
            <ol className="mt-10 border-t border-rule">
              {experience.map((e) => (
                <li key={e.role} className="reveal grid gap-2 border-b border-rule py-6 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <p className="t-mono pt-1 text-ink-3">{e.period}</p>
                  <div>
                    <p className="text-[19px] font-medium tracking-[-0.01em]">{e.role}</p>
                    <p className="text-ink-2">
                      {e.org} · {e.place}
                    </p>
                    <p className="mt-2 text-[15px] text-ink-3">{e.note}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <IndexLabel index="A.6">Education</IndexLabel>
            <div className="reveal mt-10 border-t border-rule pt-6">
              <p className="text-[19px] font-medium tracking-[-0.01em]">{education.degree}</p>
              <p className="text-ink-2">{education.org}</p>
              <p className="t-mono mt-3 text-ink-3">{education.period}</p>
              <p className="mt-2 text-[15px] text-ink-2">{education.result}</p>
            </div>

            <div className="mt-14">
              <IndexLabel index="A.7">Beyond work</IndexLabel>
              <ul className="reveal mt-6 border-t border-rule">
                {cocurricular.map((c) => (
                  <li key={c} className="border-b border-rule py-3 text-[15px] text-ink-2">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="container-site mt-24 md:mt-32" aria-label="Next steps">
        <div className="flex flex-wrap gap-3 border-t border-ink pt-8">
          <ButtonLink href="/work/">See the work</ButtonLink>
          <ButtonLink href={site.resume} variant="ghost" download srHint="(PDF, opens in a new tab)">
            Download CV
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}
