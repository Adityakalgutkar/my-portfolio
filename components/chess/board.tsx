"use client";

import { useRef, useState } from "react";
import PieceSvg from "@/components/chess/piece";
import {
  colOf,
  rowOf,
  sqName,
  type Move,
  type Piece,
  type Position,
  type Square,
} from "@/lib/chess/engine";
import type { PieceIds } from "@/lib/chess/ids";

const NAMES: Record<Piece["type"], string> = {
  p: "pawn",
  n: "knight",
  b: "bishop",
  r: "rook",
  q: "queen",
  k: "king",
};

export type BoardProps = {
  position: Position;
  ids: PieceIds;
  lastMove?: { from: Square; to: Square } | null;
  /** square of a king in check, highlighted */
  checkSquare?: Square | null;
  /** interactive mode */
  legal?: Move[];
  onMove?: (m: Move) => void;
  label: string;
  className?: string;
  /** show a,b,c / 1,2,3 coordinates */
  coordinates?: boolean;
};

/**
 * Chess board that renders a position. Pieces are keyed by identity so
 * moves animate. When `legal` and `onMove` are given, it becomes playable
 * with mouse, touch or keyboard (arrow keys + Enter/Space).
 */
export default function Board({
  position,
  ids,
  lastMove,
  checkSquare,
  legal,
  onMove,
  label,
  className = "",
  coordinates = true,
}: BoardProps) {
  const interactive = Boolean(legal && onMove);
  const [selected, setSelected] = useState<Square | null>(null);
  const [focusSq, setFocusSq] = useState<Square>(52);
  const [promo, setPromo] = useState<Move[] | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const targets = new Set(
    selected === null ? [] : legal!.filter((m) => m.from === selected).map((m) => m.to),
  );

  const choose = (sq: Square) => {
    if (!interactive) return;
    const piece = position.board[sq];
    if (selected !== null && targets.has(sq)) {
      const options = legal!.filter((m) => m.from === selected && m.to === sq);
      setSelected(null);
      if (options.length > 1) setPromo(options);
      else onMove!(options[0]);
      return;
    }
    if (piece && piece.color === position.turn && legal!.some((m) => m.from === sq)) {
      setSelected(sq === selected ? null : sq);
    } else {
      setSelected(null);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!interactive) return;
    const r = rowOf(focusSq);
    const c = colOf(focusSq);
    const moves: Record<string, [number, number]> = {
      ArrowUp: [-1, 0],
      ArrowDown: [1, 0],
      ArrowLeft: [0, -1],
      ArrowRight: [0, 1],
    };
    if (moves[e.key]) {
      e.preventDefault();
      const [dr, dc] = moves[e.key];
      const nr = Math.min(7, Math.max(0, r + dr));
      const nc = Math.min(7, Math.max(0, c + dc));
      const next = nr * 8 + nc;
      setFocusSq(next);
      (gridRef.current?.querySelector(`[data-sq="${next}"]`) as HTMLElement | null)?.focus();
    } else if (e.key === "Escape") {
      setSelected(null);
    }
  };

  const squares = [];
  for (let sq = 0; sq < 64; sq++) {
    const r = rowOf(sq);
    const c = colOf(sq);
    const light = (r + c) % 2 === 0;
    const piece = position.board[sq];
    const isLast = lastMove && (lastMove.from === sq || lastMove.to === sq);
    const isTarget = targets.has(sq);
    const desc = `${sqName(sq)}${
      piece ? `, ${piece.color === "w" ? "white" : "black"} ${NAMES[piece.type]}` : ""
    }${isTarget ? ", can move here" : ""}${selected === sq ? ", selected" : ""}`;

    const cls = `relative flex items-end justify-between p-[3%] text-[clamp(7px,1.3cqw,12px)] leading-none ${
      light ? "bg-[var(--sq-light)] text-[var(--sq-dark)]" : "bg-[var(--sq-dark)] text-[var(--sq-light)]"
    }`;
    const inner = (
      <>
        {isLast && <span aria-hidden className="absolute inset-0 bg-[var(--accent)]/22" />}
        {checkSquare === sq && (
          <span
            aria-hidden
            className="absolute inset-0"
            style={{ background: "radial-gradient(circle, var(--accent) 0%, transparent 72%)" }}
          />
        )}
        {selected === sq && <span aria-hidden className="absolute inset-0 bg-[var(--accent)]/35" />}
        {isTarget && (
          <span
            aria-hidden
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ${
              piece ? "h-[86%] w-[86%] border-[3px] border-[var(--accent)]/70" : "h-[26%] w-[26%] bg-[var(--accent)]/70"
            }`}
          />
        )}
        {coordinates && c === 0 && (
          <span aria-hidden className="absolute left-[5%] top-[5%] font-semibold">{8 - r}</span>
        )}
        {coordinates && r === 7 && (
          <span aria-hidden className="absolute bottom-[4%] right-[6%] font-semibold">
            {"abcdefgh"[c]}
          </span>
        )}
      </>
    );

    squares.push(
      interactive ? (
        <button
          key={sq}
          type="button"
          data-sq={sq}
          tabIndex={sq === focusSq ? 0 : -1}
          aria-label={desc}
          aria-pressed={selected === sq}
          onFocus={() => setFocusSq(sq)}
          onClick={() => choose(sq)}
          className={`${cls} cursor-pointer focus-visible:z-10 focus-visible:outline-[3px] focus-visible:-outline-offset-[3px] focus-visible:outline-[var(--accent)]`}
        >
          {inner}
        </button>
      ) : (
        <div key={sq} className={cls}>
          {inner}
        </div>
      ),
    );
  }

  return (
    <div className={`relative [container-type:inline-size] ${className}`}>
      <div
        ref={gridRef}
        role={interactive ? "group" : "img"}
        aria-label={label}
        onKeyDown={onKeyDown}
        className="grid aspect-square w-full grid-cols-8 grid-rows-8 overflow-hidden"
      >
        {squares}
      </div>

      {/* piece layer: animated by identity */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {position.board.map((piece, sq) => {
          if (!piece) return null;
          const id = ids[sq] ?? `${piece.color}${piece.type}${sq}`;
          return (
            <div
              key={id}
              className="chess-piece absolute left-0 top-0 h-[12.5%] w-[12.5%] p-[4%]"
              style={{
                transform: `translate(${colOf(sq) * 100}%, ${rowOf(sq) * 100}%)`,
              }}
            >
              <PieceSvg type={piece.type} color={piece.color} className="h-full w-full" />
            </div>
          );
        })}
      </div>

      {promo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Choose a piece to promote to"
          className="absolute inset-0 z-20 flex items-center justify-center bg-[var(--black-side)]/70 backdrop-blur-[2px]"
        >
          <div className="flex gap-2 rounded-sm bg-[var(--white-side)] p-3 shadow-xl">
            {(["q", "r", "b", "n"] as const).map((t) => {
              const m = promo.find((x) => x.promotion === t)!;
              return (
                <button
                  key={t}
                  type="button"
                  autoFocus={t === "q"}
                  aria-label={`Promote to ${NAMES[t]}`}
                  onClick={() => {
                    setPromo(null);
                    onMove!(m);
                  }}
                  className="h-16 w-16 rounded-sm bg-[var(--sq-light)] p-1 hover:bg-[var(--sq-dark)] focus-visible:outline-[3px] focus-visible:outline-[var(--accent)]"
                >
                  <PieceSvg type={t} color={position.turn} className="h-full w-full" />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
