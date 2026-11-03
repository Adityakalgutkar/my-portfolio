import {
  START_FEN,
  fromFen,
  moveFromSan,
  applyMove,
  inCheck,
  kingSquare,
  type Move,
  type Position,
} from "@/lib/chess/engine";
import { initialIds, moveIds, type PieceIds } from "@/lib/chess/ids";

/** Scholar's Mate — the game the Chess site plays as you scroll. */
export const LINE = ["e4", "e5", "Bc4", "Nc6", "Qh5", "Nf6", "Qxf7#"] as const;

export type Ply = {
  position: Position;
  ids: PieceIds;
  move: Move | null;
  checkSquare: number | null;
};

function buildPlies(): Ply[] {
  const start = fromFen(START_FEN);
  const plies: Ply[] = [
    { position: start, ids: initialIds(start), move: null, checkSquare: null },
  ];
  for (const san of LINE) {
    const prev = plies[plies.length - 1];
    const m = moveFromSan(prev.position, san);
    if (!m) throw new Error(`Story line is illegal at ${san}`);
    const position = applyMove(prev.position, m);
    plies.push({
      position,
      ids: moveIds(prev.ids, m),
      move: m,
      checkSquare: inCheck(position) ? kingSquare(position, position.turn) : null,
    });
  }
  return plies;
}

export const PLIES = buildPlies();

/** Position the visitor is asked to finish: White to move and mate. */
export const PUZZLE_PLY = 6;

export const CHESS_SKILLS = [
  { piece: "Commerce", items: "Shopify, Liquid, WooCommerce" },
  { piece: "Content", items: "WordPress, PHP, custom themes" },
  { piece: "Applications", items: "React, Next.js, Angular, TypeScript, Node.js" },
  { piece: "Interface", items: "Tailwind CSS, SCSS, GSAP, Framer Motion" },
  { piece: "Quality", items: "Core Web Vitals, technical SEO, accessibility" },
];

export const CHESS_PRINCIPLES = [
  {
    title: "Every move answered",
    body: "Messages get a reply, questions get a straight answer, and progress is shared without you having to chase it.",
  },
  {
    title: "Calculated before played",
    body: "Scope, timeline and milestones agreed before the first line of code, so there are no surprises at launch.",
  },
  {
    title: "Positions that stay sound",
    body: "Readable, maintainable code that another developer can pick up without starting over.",
  },
  {
    title: "The endgame is covered",
    body: "Support after launch for fixes and changes, with ongoing maintenance if you want it.",
  },
];

export const CHESS_SERVICES = [
  { title: "Custom websites", body: "Business sites and landing pages built from scratch around what visitors need to do." },
  { title: "WordPress & WooCommerce", body: "Custom themes, stores and integrations your team can run day to day." },
  { title: "Shopify", body: "Liquid theme work, store setup and app integration that keeps the brand intact." },
  { title: "React & Next.js", body: "Front ends and web apps with clean TypeScript architecture." },
  { title: "Redesigns", body: "Modernising a site without losing content, rankings or integrations." },
  { title: "Performance & care", body: "Core Web Vitals, technical SEO, accessibility and maintenance." },
];
