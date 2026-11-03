import type { Color, PieceType } from "@/lib/chess/engine";

/**
 * Original geometric piece set drawn for this site (100×100 grid).
 * White pieces are paper with an ink outline; black pieces are solid ink
 * with paper details, so both read on light and dark squares.
 */

const BASE = "M22 80 h56 a2 2 0 0 1 2 2 v6 a2 2 0 0 1 -2 2 h-56 a2 2 0 0 1 -2 -2 v-6 a2 2 0 0 1 2 -2 z";

const SHAPES: Record<PieceType, { body: string; detail?: string }> = {
  p: {
    body:
      "M50 17 a13 13 0 1 1 0 26 a13 13 0 1 1 0 -26 z M38 46 h24 l9 34 h-42 z",
  },
  r: {
    body:
      "M27 16 h11 v8 h7 v-8 h10 v8 h7 v-8 h11 v20 l-5 4 v40 h-36 v-40 l-5 -4 z",
    detail: "M34 44 h32",
  },
  n: {
    body:
      "M30 80 C 30 66 37 58 45 52 L 33 54 C 25 55 21 49 24 44 L 42 24 L 43 13 L 51 20 C 66 22 76 37 74 56 L 70 80 z",
    detail: "M47 33 a2.6 2.6 0 1 0 0.1 0 M56 24 L 49 46",
  },
  b: {
    body:
      "M50 8 a5 5 0 1 1 0 10 a5 5 0 1 1 0 -10 z M50 19 C 63 28 66 42 59 52 H41 C 34 42 37 28 50 19 z M38 52 h24 v6 h-24 z M42 58 h16 l10 22 h-36 z",
    detail: "M56 29 L 46 41",
  },
  q: {
    body:
      "M16 29 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 z M33 21 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 z M45 16 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 z M57 21 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 z M74 29 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 z M22 32 L 34 58 h32 L 78 32 L 64 46 L 62 24 L 54 42 L 50 19 L 46 42 L 38 24 L 36 46 z M36 58 h28 l8 22 h-44 z",
    detail: "M34 64 h32",
  },
  k: {
    body:
      "M46.5 6 h7 v7 h7 v7 h-7 v8 h-7 v-8 h-7 v-7 h7 z M30 34 C 30 26 70 26 70 34 L 63 58 H37 z M36 58 h28 l8 22 h-44 z",
    detail: "M34 64 h32",
  },
};

export default function PieceSvg({
  type,
  color,
  className,
  title,
}: {
  type: PieceType;
  color: Color;
  className?: string;
  title?: string;
}) {
  const s = SHAPES[type];
  const light = color === "w";
  const ink = "#141413";
  const paper = "#f6f5f0";
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <g
        fill={light ? paper : ink}
        stroke={light ? ink : paper}
        strokeWidth={light ? 3.4 : 1.2}
        strokeLinejoin="round"
        fillRule="nonzero"
      >
        <path d={s.body} />
        <path d={BASE} />
      </g>
      {s.detail && (
        <path
          d={s.detail}
          fill={light ? ink : paper}
          stroke={light ? ink : paper}
          strokeWidth={3}
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}
