"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/data";

/**
 * The hero's signature interaction: drag across a real project to compare
 * its layout plan (left) with the shipped site (right).
 */
export default function BuildViewer({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const [pos, setPos] = useState(100);
  const areaRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const project = projects[active];

  // One orchestrated moment on load: the finished site sweeps in over its plan.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setPos(50);
      return;
    }
    let raf = 0;
    const start = performance.now() + 700;
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / 1500));
      const eased = 1 - Math.pow(1 - t, 3);
      setPos(100 - 52 * eased);
      if (t < 1 && !dragging.current) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const fromPointer = (clientX: number) => {
    const el = areaRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  const host = project.url?.replace(/^https?:\/\//, "") ?? "";

  return (
    <figure className="fade-in [animation-delay:350ms]">
      <div className="overflow-hidden rounded-md border border-ink/15 bg-paper-2 shadow-[0_30px_60px_-30px_rgba(15,21,32,0.45)]">
        <div className="flex h-9 items-center justify-between border-b border-ink/10 bg-paper px-3.5 text-[0.8rem] text-muted">
          <span className="truncate">{project.internal ? "adityakalgutkar.com/chess" : host}</span>
          <span className="hidden sm:inline">{project.kind}</span>
        </div>

        <div
          ref={areaRef}
          className="relative aspect-[1912/970] cursor-ew-resize touch-pan-y select-none"
          onPointerDown={(e) => {
            dragging.current = true;
            (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
            fromPointer(e.clientX);
          }}
          onPointerMove={(e) => dragging.current && fromPointer(e.clientX)}
          onPointerUp={() => (dragging.current = false)}
          onPointerCancel={() => (dragging.current = false)}
        >
          <Blueprint project={project} />

          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
          >
            <Image
              key={project.slug}
              src={project.image!}
              alt={`${project.name} — finished site`}
              fill
              priority={active === 0}
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover object-top"
              draggable={false}
            />
          </div>

          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={Math.round(pos)}
            onChange={(e) => {
              dragging.current = true;
              setPos(Number(e.target.value));
            }}
            aria-label={`Compare the layout plan and finished site for ${project.name}`}
            aria-valuetext={`${Math.round(100 - pos)}% finished site showing`}
            className="peer sr-only"
          />

          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 w-px bg-ink"
            style={{ left: `${pos}%` }}
          >
            <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ink bg-paper text-[0.75rem] shadow-md">
              ⟷
            </span>
          </div>
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 hidden w-px peer-focus-visible:block"
            style={{ left: `${pos}%`, boxShadow: "0 0 0 3px var(--cobalt)" }}
          />

          <span
            aria-hidden
            className="pointer-events-none absolute left-3 top-3 rounded-sm bg-paper/90 px-2 py-1 text-[0.75rem] text-cobalt-ink transition-opacity"
            style={{ opacity: pos > 14 ? 1 : 0 }}
          >
            Plan
          </span>
          <span
            aria-hidden
            className="pointer-events-none absolute right-3 top-3 rounded-sm bg-ink/85 px-2 py-1 text-[0.75rem] text-on-ink transition-opacity"
            style={{ opacity: pos < 86 ? 1 : 0 }}
          >
            Shipped
          </span>
        </div>
      </div>

      <figcaption className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-sm text-muted">
          Drag across to compare the layout plan with the finished site.
        </span>
        <span role="group" aria-label="Choose a project" className="flex flex-wrap gap-1.5">
          {projects.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                i === active
                  ? "border-ink bg-ink text-on-ink"
                  : "border-line hover:border-ink"
              }`}
            >
              {p.name}
            </button>
          ))}
        </span>
      </figcaption>
    </figure>
  );
}

function Blueprint({ project }: { project: Project }) {
  return (
    <div
      className="absolute inset-0 bg-paper-2"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(31,79,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(31,79,255,0.08) 1px, transparent 1px)",
        backgroundSize: "calc(100% / 24) calc(100% / 12)",
      }}
    >
      {project.blueprint?.map((b, i) => (
        <div
          key={i}
          className="absolute flex items-start overflow-hidden border border-dashed border-cobalt/70"
          style={{
            left: `${b.x}%`,
            top: `${b.y}%`,
            width: `${b.w}%`,
            height: `${b.h}%`,
            background:
              b.kind === "action"
                ? "rgba(31,79,255,0.12)"
                : b.kind === "text"
                  ? "rgba(31,79,255,0.05)"
                  : "transparent",
          }}
        >
          {b.kind === "media" && (
            <svg
              className="absolute inset-0 h-full w-full text-cobalt/30"
              preserveAspectRatio="none"
              viewBox="0 0 100 100"
              aria-hidden
            >
              <path d="M0 0 L100 100 M100 0 L0 100" stroke="currentColor" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
            </svg>
          )}
          {b.label && (b.w > 7 || b.h > 6) && (
            <span className="relative m-[3px] whitespace-nowrap bg-paper-2/80 px-1 text-[clamp(7px,0.75vw,11px)] leading-tight text-cobalt-ink">
              {b.label}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
