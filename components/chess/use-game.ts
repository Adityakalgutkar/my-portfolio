"use client";

import { useMemo, useRef, useState } from "react";
import {
  applyMove,
  inCheck,
  kingSquare,
  legalMoves,
  status,
  toSan,
  type Move,
  type Position,
} from "@/lib/chess/engine";
import { initialIds, moveIds, type PieceIds } from "@/lib/chess/ids";

type Entry = { position: Position; ids: PieceIds; move: Move | null; san: string | null };

/** Game state with full history, so undo and restart are exact. */
export function useGame(start: Position, startIds?: PieceIds) {
  const first: Entry = {
    position: start,
    ids: startIds ?? initialIds(start),
    move: null,
    san: null,
  };
  const [history, setHistory] = useState<Entry[]>([first]);
  const current = history[history.length - 1];
  // latest entry, so a move queued right after restart() uses the reset position
  const latest = useRef(current);
  latest.current = current;

  const legal = useMemo(() => legalMoves(current.position), [current.position]);
  const st = useMemo(() => status(current.position), [current.position]);

  const play = (m: Move) => {
    const base = latest.current;
    const san = toSan(base.position, m);
    const entry: Entry = {
      position: applyMove(base.position, m),
      ids: moveIds(base.ids, m),
      move: m,
      san,
    };
    latest.current = entry;
    setHistory((h) => [...h, entry]);
    return san;
  };

  return {
    position: current.position,
    ids: current.ids,
    lastMove: current.move,
    checkSquare: inCheck(current.position)
      ? kingSquare(current.position, current.position.turn)
      : null,
    legal: st.kind === "playing" ? legal : [],
    status: st,
    sans: history.slice(1).map((e) => e.san!),
    canUndo: history.length > 1,
    play,
    undo: () => setHistory((h) => (h.length > 1 ? h.slice(0, -1) : h)),
    restart: () => {
      latest.current = first;
      setHistory([first]);
    },
  };
}

export function describeStatus(
  st: ReturnType<typeof status>,
  turn: "w" | "b",
): string {
  const side = turn === "w" ? "White" : "Black";
  switch (st.kind) {
    case "checkmate":
      return `Checkmate. ${st.winner === "w" ? "White" : "Black"} wins.`;
    case "stalemate":
      return "Stalemate. The game is drawn.";
    case "draw":
      return st.reason === "fifty-move"
        ? "Draw by the fifty-move rule."
        : "Draw: neither side can deliver mate.";
    default:
      return st.check ? `${side} is in check.` : `${side} to move.`;
  }
}
