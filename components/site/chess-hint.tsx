"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import PieceSvg from "@/components/chess/piece";

const SQUARES = 8;

/**
 * A quiet nod to the Chess site: a pawn on a single file of eight squares
 * that advances as you scroll. On the last rank it promotes to a queen.
 * Clicking it opens /chess.
 */
export default function ChessHint() {
  const [rank, setRank] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const t = max > 0 ? window.scrollY / max : 0;
      setRank(Math.min(SQUARES - 1, Math.round(t * (SQUARES - 1))));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const promoted = rank === SQUARES - 1;

  return (
    <Link
      href="/chess"
      aria-label="Play the Chess site"
      className="group fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 lg:block xl:right-6"
    >
      <span className="relative flex flex-col-reverse overflow-hidden rounded-[3px] border border-line">
        {Array.from({ length: SQUARES }, (_, i) => (
          <span
            key={i}
            className={`block h-5 w-5 ${i % 2 === 0 ? "bg-paper-2" : "bg-paper"}`}
          />
        ))}
        <span
          className="absolute left-0 h-5 w-5 p-px transition-[bottom] duration-500 ease-out"
          style={{ bottom: `${rank * 1.25}rem` }}
        >
          <PieceSvg type={promoted ? "q" : "p"} color="b" className="h-full w-full" />
        </span>
      </span>
      <span className="pointer-events-none absolute right-8 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-xs text-on-ink opacity-0 ring-1 ring-on-ink/25 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
        {promoted ? "Promoted. Play the Chess site →" : "Play the Chess site →"}
      </span>
    </Link>
  );
}
