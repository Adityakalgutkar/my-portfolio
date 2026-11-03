import type { Move, Position } from "./engine";

/**
 * Stable identities for pieces so the board can animate a piece sliding
 * from one square to another instead of re-rendering in place.
 */
export type PieceIds = (string | null)[];

export function initialIds(pos: Position): PieceIds {
  return pos.board.map((p, sq) => (p ? `${p.color}${p.type}${sq}` : null));
}

export function moveIds(ids: PieceIds, m: Move): PieceIds {
  const next = ids.slice();
  if (m.enPassant) next[m.to + (m.color === "w" ? 8 : -8)] = null;
  next[m.to] = next[m.from];
  next[m.from] = null;
  if (m.castle) {
    const home = m.color === "w" ? 60 : 4;
    if (m.castle === "k") {
      next[home + 1] = next[home + 3];
      next[home + 3] = null;
    } else {
      next[home - 1] = next[home - 4];
      next[home - 4] = null;
    }
  }
  return next;
}
