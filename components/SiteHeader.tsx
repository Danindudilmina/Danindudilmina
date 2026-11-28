"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

const nav = [
  { href: "/work/", label: "Work" },
  { href: "/about/", label: "About" },
  { href: site.resume, label: "Resume", file: true },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the sheet on route change.
  useEffect(() => setOpen(false), [pathname]);

  // Focus trap + Escape + scroll lock while the mobile sheet is open.
  useEffect(() => {
    if (!open) return;
    const sheet = sheetRef.current;
    const focusables = [
      ...(buttonRef.current ? [buttonRef.current] : []),
      ...Array.from(sheet?.querySelectorAll<HTMLElement>("a, button") ?? []),
    ];
    focusables[1]?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab" || !focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, close]);

  const isActive = (href: string) => href !== "#contact" && !href.endsWith(".pdf") && pathname.startsWith(href);

  return (
    <>
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color] duration-300 ${
        scrolled || open ? "border-b border-rule bg-paper/92 backdrop-blur-md" : "border-b border-transparent bg-paper"
      }`}
    >
      <div className="container-site flex h-16 items-center justify-between md:h-[72px]">
        <Link href="/" className="group flex items-baseline gap-2 py-2">
          <span className="text-[17px] font-semibold tracking-[-0.02em]">Danindu Dilmina</span>
          <span className="t-mono hidden text-ink-3 sm:inline">UX Engineer</span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  {...(item.file ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`relative inline-flex min-h-11 items-center px-3 text-[15px] transition-colors hover:text-accent ${
                    isActive(item.href) ? "text-ink" : "text-ink-2"
                  }`}
                >
                  {item.label}
                  {item.file && <span className="sr-only"> (PDF, opens in a new tab)</span>}
                  {isActive(item.href) && (
                    <span aria-hidden="true" className="absolute inset-x-3 bottom-2 h-px bg-ink" />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={buttonRef}
          type="button"
          className="t-mono inline-flex min-h-11 items-center gap-2 px-1 text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => (open ? close() : setOpen(true))}
        >
          {open ? "Close" : "Menu"}
          <span aria-hidden="true" className="relative block h-2.5 w-4">
            <span
              className={`absolute left-0 block h-px w-4 bg-current transition-transform duration-300 ${
                open ? "top-1/2 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 block h-px w-4 bg-current transition-transform duration-300 ${
                open ? "top-1/2 -rotate-45" : "bottom-0"
              }`}
            />
          </span>
        </button>
      </div>
    </header>

      {open && (
        <div
          id="mobile-menu"
          ref={sheetRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-x-0 bottom-0 top-16 z-30 flex flex-col overflow-y-auto bg-paper md:hidden"
        >
          <nav aria-label="Mobile" className="container-site flex-1 pt-6">
            <ul className="border-t border-rule">
              {[{ href: "/", label: "Home" }, ...nav].map((item, i) => (
                <li key={item.label} className="border-b border-rule">
                  <a
                    href={item.href}
                    onClick={() => close(false)}
                    {...("file" in item && item.file ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    aria-current={
                      (item.href === "/" ? pathname === "/" : isActive(item.href)) ? "page" : undefined
                    }
                    className="flex min-h-16 items-center justify-between text-[32px] font-medium tracking-[-0.03em]"
                  >
                    <span>
                      <span className="t-mono mr-4 align-middle text-accent">0{i}</span>
                      {item.label}
                    </span>
                    {"file" in item && item.file && <span className="t-mono text-ink-3">PDF</span>}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="container-site border-t border-rule py-6">
            <a className="link text-[15px]" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
