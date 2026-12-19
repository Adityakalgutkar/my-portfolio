"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import Board from "@/components/chess/board";
import Finale from "@/components/chess/finale";
import PlayDialog from "@/components/chess/play-dialog";
import {
  CHESS_PRINCIPLES,
  CHESS_SERVICES,
  CHESS_SKILLS,
  PLIES,
} from "@/lib/chess-data";
import { PROJECTS, type Project } from "@/lib/data";

const KONAMI = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a",
];

/** Story sections, one per half-move of Scholar's Mate. */
type Chapter = {
  ply: number;
  id: string;
  notation: string;
  caption: string;
  title: string;
};

const CHAPTERS: Chapter[] = [
  { ply: 1, id: "opening", notation: "1. e4", caption: "White claims the centre.", title: "Start with a plan." },
  { ply: 2, id: "approach", notation: "1… e5", caption: "Black answers in kind.", title: "Every move gets a reply." },
  { ply: 3, id: "services", notation: "2. Bc4", caption: "The bishop eyes f7.", title: "Pieces with a purpose." },
  { ply: 4, id: "work", notation: "2… Nc6", caption: "Black develops.", title: "Games played." },
  { ply: 5, id: "stack", notation: "3. Qh5", caption: "The queen joins the attack.", title: "The tools in play." },
  { ply: 6, id: "oversight", notation: "3… Nf6??", caption: "Black misses the threat.", title: "One unchecked square." },
];

export default function ChessSite() {
  const [ply, setPly] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [project, setProject] = useState<Project | null>(null);
  const [intro, setIntro] = useState(false);
  const keys = useRef<string[]>([]);

  // Smooth scrolling, skipped for people who ask for less motion.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.15, autoRaf: true, anchors: true });
    return () => lenis.destroy();
  }, []);

  // Short intro once per visit.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem("chess-intro") === "1";
      sessionStorage.setItem("chess-intro", "1");
    } catch {}
    if (reduce || seen) return;
    setIntro(true);
    const t = setTimeout(() => setIntro(false), 2000);
    return () => clearTimeout(t);
  }, []);

  // Konami code still opens the board, as on the original site.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      keys.current = [...keys.current, e.key].slice(-KONAMI.length);
      if (keys.current.join() === KONAMI.join()) setPlaying(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // The sticky board follows whichever chapter is in the middle of the screen.
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-ply]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setPly(Number(e.target.getAttribute("data-ply")));
        }
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const closePlay = useCallback(() => setPlaying(false), []);
  const closeProject = useCallback(() => setProject(null), []);
  const current = PLIES[ply];

  return (
    <>
      {intro && <Intro onSkip={() => setIntro(false)} />}
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:bg-[var(--black-side)] focus:p-3 focus:text-[var(--white-side)]">
        Skip to content
      </a>
      <ChessNav onPlay={() => setPlaying(true)} />

      <main id="main">
        <div className="relative">
          {/* Sticky board for large screens */}
          <aside aria-hidden className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 lg:block">
            <div className="sticky top-0 flex h-screen items-center justify-center px-12">
              <div className="w-[min(100%,78vh)] border-[12px] border-[var(--frame)] shadow-[0_50px_90px_-45px_rgba(0,0,0,0.65)] outline outline-1 outline-[var(--rule)]">
                <Board
                  position={current.position}
                  ids={current.ids}
                  lastMove={current.move}
                  checkSquare={current.checkSquare}
                  label={`Board after ${ply === 0 ? "the start" : CHAPTERS[ply - 1].notation}`}
                />
              </div>
            </div>
          </aside>

          <Hero />

          {CHAPTERS.map((c) => (
            <ChapterSection key={c.id} chapter={c}>
              <ChapterBody id={c.id} onProject={setProject} />
            </ChapterSection>
          ))}
        </div>

        <Finale onPlay={() => setPlaying(true)} />
      </main>

      <footer className="side-black border-t border-[var(--rule)]">
        <div className="mx-auto flex w-full max-w-[90rem] flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-12">
          <p className="text-sm text-[var(--muted-text)]">
            © {new Date().getFullYear()} Aditya Kalgutkar. Pieces drawn for this site; rules engine written from scratch.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <li>
              <button type="button" onClick={() => setPlaying(true)} className="underline decoration-[var(--rule)] underline-offset-4 hover:decoration-current">
                Play a full game
              </button>
            </li>
            <li>
              <Link href="/" className="underline decoration-[var(--rule)] underline-offset-4 hover:decoration-current">
                Back to adityakalgutkar.com
              </Link>
            </li>
          </ul>
        </div>
      </footer>

      {playing && <PlayDialog onClose={closePlay} />}
      {project && <ProjectDialog project={project} onClose={closeProject} />}
    </>
  );
}

/* ------------------------------------------------------------------ nav */

function ChessNav({ onPlay }: { onPlay: () => void }) {
  return (
    <header className="side-white fixed inset-x-0 top-0 z-50 border-b border-[var(--rule)] bg-[var(--white-side)]/88 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-[90rem] items-center justify-between gap-4 px-5 md:h-16 md:px-12">
        <Link href="/" className="flex items-baseline gap-2" aria-label="Aditya Kalgutkar, back to the main portfolio">
          <span className="font-display text-2xl font-bold tracking-[-0.03em]">AK</span>
          <span className="hidden text-sm text-[var(--muted-text)] sm:inline">Chess</span>
        </Link>
        <nav aria-label="Chess site">
          <ul className="flex items-center gap-5 text-[0.95rem] md:gap-8">
            <li className="hidden md:block"><a href="#opening" className="hover:underline hover:underline-offset-4">Opening</a></li>
            <li className="hidden md:block"><a href="#work" className="hover:underline hover:underline-offset-4">Work</a></li>
            <li className="hidden md:block"><a href="#services" className="hover:underline hover:underline-offset-4">Services</a></li>
            <li>
              <button type="button" onClick={onPlay} className="hover:underline hover:underline-offset-4">
                Play
              </button>
            </li>
            <li>
              <a href="#your-move" className="rounded-full bg-[var(--black-side)] px-4 py-2 text-[var(--white-side)] transition-colors hover:bg-[var(--accent)]">
                Your move
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

/* ----------------------------------------------------------------- hero */

function Hero() {
  return (
    <section data-ply={0} aria-labelledby="chess-title" className="side-white">
      <div className="mx-auto grid min-h-[100svh] w-full max-w-[90rem] items-center gap-10 px-5 pb-16 pt-28 md:px-12 lg:grid-cols-2">
        <div>
          <p className="mb-6 text-[1.05rem] text-[var(--muted-text)]">
            Aditya Kalgutkar, web developer — a portfolio in seven moves
          </p>
          <h1 id="chess-title" className="font-display text-[clamp(3.25rem,8.5vw,8.75rem)] leading-[0.88] tracking-[-0.035em]">
            Code as calculated as chess.
          </h1>
          <p className="mt-8 max-w-[38ch] text-[1.15rem] leading-relaxed text-[var(--muted-text)]">
            Scroll and the board plays a real game, one move per section. At the
            end, the winning move is yours to find.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href="#opening" className="rounded-full bg-[var(--black-side)] px-6 py-3.5 text-[var(--white-side)] transition-colors hover:bg-[var(--accent)]">
              Play through it
            </a>
            <a href="#your-move" className="underline decoration-[var(--rule)] underline-offset-4 hover:decoration-current">
              Skip to the final move
            </a>
          </div>
        </div>
        <div className="lg:hidden">
          <MobileBoard ply={0} />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- chapters */

function ChapterSection({ chapter: c, children }: { chapter: Chapter; children: React.ReactNode }) {
  const side = c.ply % 2 === 1 ? "side-white" : "side-black";
  const ref = useRef<HTMLHeadingElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id={c.id} data-ply={c.ply} aria-labelledby={`${c.id}-title`} className={side}>
      <div className="mx-auto grid min-h-[100svh] w-full max-w-[90rem] items-center px-5 py-24 md:px-12 lg:grid-cols-2">
        <div className="lg:pr-12">
          <p
            ref={ref}
            data-in={seen ? "" : undefined}
            className="notation-in font-display text-[clamp(4rem,11vw,9.5rem)] leading-[0.82] tracking-[-0.04em]"
          >
            {c.notation}
          </p>
          <p className="mt-4 text-[var(--muted-text)]">{c.caption}</p>
          <h2 id={`${c.id}-title`} className="font-display mt-12 text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1] tracking-[-0.025em]">
            {c.title}
          </h2>
          <div className="mt-6">{children}</div>
          <div className="mt-12 lg:hidden">
            <MobileBoard ply={c.ply} />
          </div>
        </div>
      </div>
    </section>
  );
}

function ChapterBody({ id, onProject }: { id: string; onProject: (p: Project) => void }) {
  const body = "max-w-[46ch] text-[1.08rem] leading-relaxed text-[var(--muted-text)]";
  switch (id) {
    case "opening":
      return (
        <p className={body}>
          I&apos;m Aditya, a freelance web developer in India. Before writing any
          code I work out what the site has to achieve, who it&apos;s for and
          which platform suits it — then build towards that, one deliberate
          move at a time.
        </p>
      );
    case "approach":
      return (
        <ul className="grid max-w-[40rem] gap-6 sm:grid-cols-2">
          {CHESS_PRINCIPLES.map((p) => (
            <li key={p.title} className="border-t border-[var(--rule)] pt-4">
              <h3 className="font-semibold">{p.title}</h3>
              <p className="mt-1.5 text-[0.98rem] leading-relaxed text-[var(--muted-text)]">{p.body}</p>
            </li>
          ))}
        </ul>
      );
    case "services":
      return (
        <ul className="max-w-[40rem] border-t border-[var(--rule)]">
          {CHESS_SERVICES.map((s) => (
            <li key={s.title} className="grid gap-1 border-b border-[var(--rule)] py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
              <h3 className="font-semibold">{s.title}</h3>
              <p className="text-[0.98rem] leading-relaxed text-[var(--muted-text)]">{s.body}</p>
            </li>
          ))}
        </ul>
      );
    case "work":
      return (
        <ul className="max-w-[40rem] border-t border-[var(--rule)]">
          {PROJECTS.filter((p) => p.slug !== "chess").map((p) => (
            <li key={p.slug} className="border-b border-[var(--rule)]">
              <button
                type="button"
                onClick={() => onProject(p)}
                className="group flex w-full items-baseline justify-between gap-6 py-4 text-left"
              >
                <span>
                  <span className="font-display block text-[1.7rem] leading-tight transition-colors group-hover:text-[var(--accent)]">
                    {p.name}
                  </span>
                  <span className="text-[0.95rem] text-[var(--muted-text)]">{p.kind}</span>
                </span>
                <span aria-hidden className="text-sm text-[var(--muted-text)] group-hover:text-current">
                  Details
                </span>
              </button>
            </li>
          ))}
        </ul>
      );
    case "stack":
      return (
        <dl className="max-w-[40rem] border-t border-[var(--rule)]">
          {CHESS_SKILLS.map((s) => (
            <div key={s.piece} className="grid gap-1 border-b border-[var(--rule)] py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
              <dt className="text-[var(--muted-text)]">{s.piece}</dt>
              <dd className="font-semibold">{s.items}</dd>
            </div>
          ))}
        </dl>
      );
    case "oversight":
      return (
        <div className={`${body} space-y-4`}>
          <p>
            Black brings out the knight and leaves f7 guarded only by the king.
            It looks like a normal developing move. It loses on the spot.
          </p>
          <p>
            Websites fail the same way: a form that never sends, a page that
            breaks on one phone, a missing redirect. I test the unglamorous
            details before launch so they don&apos;t become your problem after
            it.
          </p>
          <p>
            <a href="#your-move" className="text-current underline underline-offset-4">
              White has a winning move. Find it.
            </a>
          </p>
        </div>
      );
    default:
      return null;
  }
}

/** On phones and tablets each chapter carries its own board. */
function MobileBoard({ ply }: { ply: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(Math.max(0, ply - 1));

  useEffect(() => {
    const el = ref.current;
    if (!el || ply === 0) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(ply);
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ply]);

  const p = PLIES[shown];
  return (
    <div ref={ref} className="mx-auto w-full max-w-[26rem] border-[8px] border-[var(--frame)] outline outline-1 outline-[var(--rule)]">
      <Board
        position={p.position}
        ids={p.ids}
        lastMove={p.move}
        checkSquare={p.checkSquare}
        label={`Board position after move ${ply}`}
      />
    </div>
  );
}

/* --------------------------------------------------------------- intro */

function Intro({ onSkip }: { onSkip: () => void }) {
  return (
    <div
      aria-hidden
      onClick={onSkip}
      className="chess-intro fixed inset-0 z-[110] flex items-center justify-center bg-[var(--black-side)]"
    >
      <div className="grid w-[min(60vw,22rem)] grid-cols-8">
        {Array.from({ length: 64 }, (_, i) => {
          const r = i >> 3;
          const c = i & 7;
          return (
            <span
              key={i}
              className="sq aspect-square"
              style={{
                background: (r + c) % 2 ? "var(--sq-dark)" : "var(--sq-light)",
                animationDelay: `${(r + c) * 55}ms`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------- project dialog */

function ProjectDialog({ project: p, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      prev?.focus();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] overflow-y-auto bg-[var(--black-side)]/80 p-4 backdrop-blur-sm md:p-10"
      data-lenis-prevent
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div role="dialog" aria-modal="true" aria-labelledby="project-title" className="side-white mx-auto max-w-4xl rounded-sm">
        <div className="relative aspect-[1912/970] overflow-hidden rounded-t-sm bg-[var(--sq-light)]">
          {p.image ? (
            <Image src={p.image} alt={`${p.name} homepage`} fill sizes="(min-width: 900px) 56rem, 100vw" className="object-cover object-top" />
          ) : (
            <span className="absolute inset-0 grid place-items-center text-[var(--muted-text)]">Screenshot coming soon</span>
          )}
        </div>
        <div className="grid gap-8 p-6 md:grid-cols-[1fr_15rem] md:p-10">
          <div>
            <p className="text-[var(--muted-text)]">{p.kind}</p>
            <h2 id="project-title" className="font-display mt-1 text-[clamp(2.25rem,5vw,3.5rem)] leading-none tracking-[-0.025em]">
              {p.name}
            </h2>
            <p className="mt-5 text-[1.08rem] leading-relaxed">{p.summary}</p>
          </div>
          <dl className="space-y-4 text-[0.95rem]">
            <div>
              <dt className="font-semibold">My part</dt>
              <dd className="text-[var(--muted-text)]">{p.role}</dd>
            </div>
            <div>
              <dt className="font-semibold">Built with</dt>
              <dd className="text-[var(--muted-text)]">{p.stack.join(", ")}</dd>
            </div>
          </dl>
          <div className="flex flex-wrap gap-3 md:col-span-2">
            {p.url && (
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[var(--black-side)] px-6 py-3 text-[var(--white-side)] hover:bg-[var(--accent)]"
              >
                Visit the site <span aria-hidden>↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
            <button ref={closeRef} type="button" onClick={onClose} className="rounded-full border border-[var(--rule)] px-6 py-3 hover:border-current">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
