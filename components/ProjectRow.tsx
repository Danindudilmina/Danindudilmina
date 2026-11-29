import Link from "next/link";
import type { Project } from "@/content/types";
import { ArrowRight, Img, StatusTag } from "./ui";

/** Typographic editorial cover for projects without approved imagery. Never imitates a UI. */
export function TypeCover({ project, dark = false }: { project: Project; dark?: boolean }) {
  return (
    <div
      className={`relative flex aspect-square flex-col sm:aspect-[4/3] justify-between overflow-hidden p-6 sm:p-8 ${
        dark ? "on-ink bg-ink text-paper" : "bg-paper-2 text-ink"
      }`}
    >
      {/* blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage: `linear-gradient(${dark ? "#2a2c30" : "#d6d5cf"} 1px, transparent 1px), linear-gradient(90deg, ${
            dark ? "#2a2c30" : "#d6d5cf"
          } 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
          backgroundPosition: "-1px -1px",
          maskImage: "linear-gradient(to bottom, black 30%, transparent 95%)",
        }}
      />
      <div className="relative flex items-start justify-between gap-4">
        <span className={`t-mono ${dark ? "text-signal" : "text-accent"}`}>{project.index}</span>
        <span className={`t-mono text-right ${dark ? "text-on-ink-2" : "text-ink-3"}`}>{project.industry}</span>
      </div>

      <div className="relative">
        {project.scopeFigure && (
          <p className="text-[clamp(56px,9vw,120px)] font-medium leading-[0.9] tracking-[-0.05em] transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:-translate-y-1">
            {project.scopeFigure}
          </p>
        )}
        {project.scopeLabel && (
          <p className={`t-mono mt-2 ${dark ? "text-on-ink-2" : "text-ink-3"}`}>{project.scopeLabel}</p>
        )}
      </div>

      <ul className="relative flex flex-wrap items-center gap-x-2 gap-y-2" aria-label="Key terms">
        {project.coverTerms.map((t, i) => (
          <li key={t} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true" className={`h-px w-4 ${dark ? "bg-rule-ink" : "bg-ink/30"}`} />}
            <span
              className={`t-mono border px-2 py-1 ${dark ? "border-rule-ink text-paper" : "border-ink/25 text-ink-2"}`}
            >
              {t}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Art-directed cover image (scripts/covers.mjs). `variant` picks the 8:5 card or 16:9 hero crop. */
export function CoverImage({
  project,
  variant = "cover",
  priority = false,
  sizes,
  decorative = false,
  className = "",
}: {
  project: Project;
  variant?: "cover" | "hero";
  priority?: boolean;
  sizes?: string;
  decorative?: boolean;
  className?: string;
}) {
  const base = `/images/projects/${project.coverImage}-${variant}`;
  const [w, h] = variant === "cover" ? [1600, 1000] : [1920, 1080];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${base}.webp`}
      srcSet={`${base}-${w / 2}.webp ${w / 2}w, ${base}.webp ${w}w`}
      sizes={sizes ?? (variant === "cover" ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1360px) 1320px, 100vw")}
      width={w}
      height={h}
      alt={decorative ? "" : project.coverAlt ?? ""}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : undefined}
      className={`block h-auto w-full ${className}`}
    />
  );
}

export function ProjectCover({
  project,
  dark,
  priority,
  badge = true,
}: {
  project: Project;
  dark?: boolean;
  priority?: boolean;
  badge?: boolean;
}) {
  if (project.coverImage) {
    return (
      <div className="relative aspect-[8/5] overflow-hidden bg-paper-2 ring-1 ring-ink/10">
        <CoverImage
          project={project}
          priority={priority}
          className="absolute inset-0 h-full object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.02]"
        />
        {badge && project.slug === "know-the-room" && (
          <span className="t-mono absolute bottom-3 left-3 bg-paper/90 px-2 py-1 text-ink-2">
            Independent concept · not affiliated with WhatsApp
          </span>
        )}
      </div>
    );
  }
  return <TypeCover project={project} dark={dark} />;
}

export function ProjectRow({ project, flip = false, dark = false }: { project: Project; flip?: boolean; dark?: boolean }) {
  const meta = [
    { k: "Role", v: project.role },
    { k: "Period", v: project.period },
    { k: "Scope", v: project.scope },
    { k: "Type", v: project.type },
  ].filter((m) => m.v);

  return (
    <article className="reveal group relative border-t border-rule py-10 md:py-14">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-6">
        <div className={`lg:col-span-7 ${flip ? "lg:order-2 lg:col-start-6" : ""}`}>
          <ProjectCover project={project} dark={dark} />
        </div>

        <div className={`flex flex-col lg:col-span-5 ${flip ? "lg:order-1 lg:pr-10" : "lg:pl-10"}`}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="t-mono text-accent">{project.index}</span>
            {project.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={project.logo.src}
                alt={project.logo.alt}
                style={{ height: project.logo.height ?? 18 }}
                className="logo-mono w-auto"
              />
            ) : (
              <span className="t-mono text-ink-2">{project.client}</span>
            )}
            {project.kind === "client" && project.client !== "Omobio" && (
              <span className="t-mono text-ink-3">via Omobio</span>
            )}
          </div>

          <h3 className="t-h2 mt-5">
            <Link
              href={`/work/${project.slug}/`}
              className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
            >
              {project.title}
            </Link>
          </h3>
          <p className="mt-4 text-ink-2">{project.problem}</p>

          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-rule pt-5">
            {meta.map((m) => (
              <div key={m.k}>
                <dt className="t-mono text-ink-3">{m.k}</dt>
                <dd className="mt-1 text-[15px] leading-snug">{m.v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
            {project.status ? <StatusTag status={project.status} /> : <span />}
            <span className="inline-flex items-center gap-2 text-[15px] font-medium">
              Read case study
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </div>
      {/* Visible focus state for the whole row when its link is focused */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-3 inset-y-3 hidden outline-2 outline-offset-0 outline-accent group-has-[a:focus-visible]:block"
      />
    </article>
  );
}
