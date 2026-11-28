"use client";

import { useEffect, useRef, useState } from "react";

/** Adds `.js` to <html> and reveals `.reveal` / `.diagram` elements on scroll. */
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = () => Array.from(document.querySelectorAll<HTMLElement>(".reveal, .diagram"));
    if (reduce || !("IntersectionObserver" in window)) {
      targets().forEach((el) => el.classList.add("is-visible"));
      return;
    }
    root.classList.add("js");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );
    const observe = () => targets().forEach((el) => !el.classList.contains("is-visible") && io.observe(el));
    observe();
    // Re-scan after client navigations.
    const mo = new MutationObserver(observe);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}

/** Local time in Colombo, updated every 30 s. Renders a stable placeholder on the server. */
export function LocalTime({ timeZone }: { timeZone: string }) {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, [timeZone]);
  return (
    <span>
      <span className="sr-only">Local time in Colombo: </span>
      <time suppressHydrationWarning>{time ?? "--:--"}</time> <span aria-hidden="true">GMT+5:30</span>
    </span>
  );
}

/** Copy-to-clipboard button for the email address, announced politely. */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="t-mono inline-flex min-h-11 items-center gap-2 border border-rule-ink px-4 text-on-ink-2 transition-colors hover:border-signal hover:text-paper"
      >
        {copied ? "Copied" : "Copy email"}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </>
  );
}
