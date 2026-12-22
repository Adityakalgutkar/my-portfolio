"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Fades content up slightly the first time it scrolls into view.
 * Anything already on screen when the page loads is never hidden, and
 * nothing moves for visitors who prefer reduced motion.
 */
export default function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"static" | "waiting" | "shown">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;

    setState("waiting");
    // Show once the element's top is on screen, or if the visitor has
    // jumped past it (End key, anchor link), so nothing stays hidden.
    const check = () => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
        setState("shown");
        cleanup();
      }
    };
    const cleanup = () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return cleanup;
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} ${
        state === "static"
          ? ""
          : `transition-[opacity,transform] duration-700 ease-out ${
              state === "waiting" ? "translate-y-4 opacity-0" : "translate-y-0 opacity-100"
            }`
      }`}
    >
      {children}
    </div>
  );
}
