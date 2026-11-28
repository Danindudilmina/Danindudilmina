import Link from "next/link";
import manifest from "@/content/image-manifest.json";
import type { ReactNode } from "react";

type ManifestEntry = { width: number; height: number; srcset: { src: string; width: number }[] };
const images = manifest as Record<string, ManifestEntry>;

/* ---------- Icons (inline, decorative, aria-hidden) ---------- */
export function ArrowUpRight({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
    </svg>
  );
}
export function ArrowRight({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path d="M2.5 8h11M9 3.5L13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
    </svg>
  );
}
export function ArrowDown({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path d="M8 2.5v11M3.5 9L8 13.5 12.5 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
    </svg>
  );
}

/* ---------- Index label: the structural motif ---------- */
export function IndexLabel({
  index,
  children,
  className = "",
  onInk = false,
}: {
  index?: string;
  children: ReactNode;
  className?: string;
  onInk?: boolean;
}) {
  return (
    <p className={`t-mono flex items-center gap-3 ${onInk ? "text-on-ink-2" : "text-ink-3"} ${className}`}>
      {index && <span className={onInk ? "text-signal" : "text-accent"}>{index}</span>}
      {index && <span aria-hidden="true" className={`h-px w-6 ${onInk ? "bg-rule-ink" : "bg-rule"}`} />}
      <span>{children}</span>
    </p>
  );
}

/* ---------- Heading with optional serif accent ---------- */
export function Accented({ text, accent }: { text: string; accent?: string }) {
  if (!accent || !text.includes(accent)) return <>{text}</>;
  const [before, ...rest] = text.split(accent);
  return (
    <>
      {before}
      <span className="t-serif">{accent}</span>
      {rest.join(accent)}
    </>
  );
}

/* ---------- Status tag: text + shape, never colour alone ---------- */
export function StatusTag({ status, onInk = false }: { status: string; onInk?: boolean }) {
  return (
    <span
      className={`t-mono inline-flex items-center gap-2 border px-2 py-1 ${
        onInk ? "border-rule-ink text-on-ink-2" : "border-rule text-ink-2"
      }`}
    >
      <span aria-hidden="true" className={`size-1.5 rotate-45 ${onInk ? "bg-signal" : "bg-accent"}`} />
      {status}
    </span>
  );
}

/* ---------- Responsive image from the optimised manifest ---------- */
export function Img({
  id,
  alt,
  sizes = "(min-width: 1024px) 66vw, 100vw",
  className = "",
  priority = false,
}: {
  id: string;
  alt: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  const entry = images[id];
  if (!entry) throw new Error(`Image not in manifest: ${id}. Run npm run images.`);
  const largest = entry.srcset[entry.srcset.length - 1];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={largest.src}
      srcSet={entry.srcset.map((s) => `${s.src} ${s.width}w`).join(", ")}
      sizes={sizes}
      width={entry.width}
      height={entry.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : undefined}
      className={`h-auto w-full ${className}`}
    />
  );
}

/* ---------- Buttons / links ---------- */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  download = false,
  srHint,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "onInk";
  external?: boolean;
  download?: boolean;
  srHint?: string;
}) {
  const base =
    "group inline-flex min-h-11 items-center gap-2 px-5 text-[15px] font-medium transition-colors duration-200";
  const styles = {
    primary: "bg-ink text-paper hover:bg-accent",
    ghost: "border border-ink/20 text-ink hover:border-ink",
    onInk: "bg-signal text-ink hover:bg-paper",
  }[variant];
  const content = (
    <>
      {children}
      {srHint && <span className="sr-only"> {srHint}</span>}
      {external || download ? (
        <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      ) : (
        <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
      )}
    </>
  );
  if (external || download || href.startsWith("#") || href.endsWith(".pdf")) {
    return (
      <a
        href={href}
        className={`${base} ${styles}`}
        {...(external || href.endsWith(".pdf") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={`${base} ${styles}`}>
      {content}
    </Link>
  );
}
