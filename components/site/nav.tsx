"use client";

import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/data";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`wide text-[1.35rem] font-extrabold tracking-[-0.04em] ${className}`}>
      AK<span className="text-cobalt">.</span>
    </span>
  );
}

export function Availability({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 text-sm">
      <span className="live-dot" data-off={SITE.available ? undefined : ""} aria-hidden />
      {SITE.available
        ? compact
          ? "Available"
          : "Available for new projects"
        : "Booked for now"}
    </span>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        scrolled || open
          ? "border-b border-line bg-paper/90 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between gap-6 md:h-[4.5rem]">
        <a href="#top" aria-label="Aditya Kalgutkar, back to top" className="text-ink">
          <Wordmark />
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-9 text-[0.95rem]">
            {NAV.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="link-draw pb-0.5">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#contact"
          className="hidden rounded-full border border-line px-4 py-2 transition-colors hover:border-ink md:inline-flex"
        >
          <Availability />
        </a>

        <button
          type="button"
          className="-mr-2 inline-flex h-11 items-center gap-3 px-2 text-[0.95rem] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
          <span aria-hidden className="relative block h-3 w-5">
            <span
              className={`absolute left-0 h-[1.5px] w-5 bg-current transition-transform duration-300 ${
                open ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 h-[1.5px] w-5 bg-current transition-transform duration-300 ${
                open ? "top-1.5 -rotate-45" : "top-3"
              }`}
            />
          </span>
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-paper md:hidden"
      >
        <nav aria-label="Mobile" className="wrap flex h-full flex-col justify-between py-8">
          <ul>
            {NAV.map((l) => (
              <li key={l.href} className="border-b border-line">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="semi-wide flex items-baseline justify-between py-4 text-[2.25rem] font-bold tracking-[-0.03em]"
                >
                  {l.label}
                  <span aria-hidden className="text-base font-normal text-muted">
                    ↓
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="space-y-3 pt-10">
            <Availability />
            <a href={`mailto:${SITE.email}`} className="block text-lg underline underline-offset-4">
              {SITE.email}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
