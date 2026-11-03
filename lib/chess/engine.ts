/**
 * Small, dependency-free chess rules engine.
 *
 * Covers everything a playable board needs: legal move generation
 * (pins and checks included), castling, en passant, promotion,
 * check / checkmate / stalemate detection, SAN notation and FEN in/out.
 * Verified against standard perft counts (see scripts/chess-perft.ts).
 *
 * Squares are indexed 0..63 from a8 (0) to h1 (63), so row 0 is rank 8.
 */

export type Color = "w" | "b";
export type PieceType = "p" | "n" | "b" | "r" | "q" | "k";
export type Piece = { color: Color; type: PieceType };
export type Square = number;

export type Move = {
  from: Square;
  to: Square;
  piece: PieceType;
  color: Color;
  captured?: PieceType;
  promotion?: PieceType;
  /** "k" or "q" when the move is a castle */
  castle?: "k" | "q";
  enPassant?: boolean;
  san?: string;
};

export type Castling = { wk: boolean; wq: boolean; bk: boolean; bq: boolean };

export type Position = {
  board: (Piece | null)[];
  turn: Color;
  castling: Castling;
  /** square a pawn may capture onto en passant, or null */
  ep: Square | null;
  halfmove: number;
  fullmove: number;
};

export const START_FEN =
  "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

const FILES = "abcdefgh";

export const rowOf = (sq: Square) => sq >> 3;
export const colOf = (sq: Square) => sq & 7;
export const sqName = (sq: Square) => `${FILES[colOf(sq)]}${8 - rowOf(sq)}`;
export const sqFromName = (name: string): Square =>
  (8 - Number(name[1])) * 8 + FILES.indexOf(name[0]);

const other = (c: Color): Color => (c === "w" ? "b" : "w");

/* ------------------------------------------------------------------ FEN */

export function fromFen(fen: string): Position {
  const [placement, turn, castle, ep, half, full] = fen.trim().split(/\s+/);
  const board: (Piece | null)[] = [];
  for (const ch of placement.replace(/\//g, "")) {
    if (/\d/.test(ch)) {
      for (let i = 0; i < Number(ch); i++) board.push(null);
    } else {
      board.push({
        color: ch === ch.toUpperCase() ? "w" : "b",
        type: ch.toLowerCase() as PieceType,
      });
    }
  }
  if (board.length !== 64) throw new Error(`Bad FEN: ${fen}`);
  return {
    board,
    turn: turn === "b" ? "b" : "w",
    castling: {
      wk: castle.includes("K"),
      wq: castle.includes("Q"),
      bk: castle.includes("k"),
      bq: castle.includes("q"),
    },
    ep: ep && ep !== "-" ? sqFromName(ep) : null,
    halfmove: Number(half ?? 0),
    fullmove: Number(full ?? 1),
  };
}

export function toFen(pos: Position): string {
  let out = "";
  for (let r = 0; r < 8; r++) {
    let empty = 0;
    for (let c = 0; c < 8; c++) {
      const p = pos.board[r * 8 + c];
      if (!p) {
        empty++;
        continue;
      }
      if (empty) out += empty;
      empty = 0;
      out += p.color === "w" ? p.type.toUpperCase() : p.type;
    }
    if (empty) out += empty;
    if (r < 7) out += "/";
  }
  const { wk, wq, bk, bq } = pos.castling;
  const castle =
    (wk ? "K" : "") + (wq ? "Q" : "") + (bk ? "k" : "") + (bq ? "q" : "") ||
    "-";
  return `${out} ${pos.turn} ${castle} ${
    pos.ep === null ? "-" : sqName(pos.ep)
  } ${pos.halfmove} ${pos.fullmove}`;
}

/* ------------------------------------------------------- attack tables */

const KNIGHT = [
  [-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1],
];
const KING = [
  [-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1],
];
const ROOK_DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];
const BISHOP_DIRS = [[-1, -1], [-1, 1], [1, -1], [1, 1]];

const onBoard = (r: number, c: number) => r >= 0 && r < 8 && c >= 0 && c < 8;

/** Is `sq` attacked by any piece of colour `by`? */
export function isAttacked(pos: Position, sq: Square, by: Color): boolean {
  const r = rowOf(sq);
  const c = colOf(sq);
  const b = pos.board;

  // pawns: a white pawn attacks upwards (towards row 0)
  const pr = by === "w" ? r + 1 : r - 1;
  for (const dc of [-1, 1]) {
    if (onBoard(pr, c + dc)) {
      const p = b[pr * 8 + c + dc];
      if (p && p.color === by && p.type === "p") return true;
    }
  }
  for (const [dr, dc] of KNIGHT) {
    if (!onBoard(r + dr, c + dc)) continue;
    const p = b[(r + dr) * 8 + c + dc];
    if (p && p.color === by && p.type === "n") return true;
  }
  for (const [dr, dc] of KING) {
    if (!onBoard(r + dr, c + dc)) continue;
    const p = b[(r + dr) * 8 + c + dc];
    if (p && p.color === by && p.type === "k") return true;
  }
  const slide = (dirs: number[][], types: PieceType[]) => {
    for (const [dr, dc] of dirs) {
      let rr = r + dr;
      let cc = c + dc;
      while (onBoard(rr, cc)) {
        const p = b[rr * 8 + cc];
        if (p) {
          if (p.color === by && types.includes(p.type)) return true;
          break;
        }
        rr += dr;
        cc += dc;
      }
    }
    return false;
  };
  return slide(ROOK_DIRS, ["r", "q"]) || slide(BISHOP_DIRS, ["b", "q"]);
}

export function kingSquare(pos: Position, color: Color): Square {
  return pos.board.findIndex((p) => p?.type === "k" && p.color === color);
}

export function inCheck(pos: Position, color: Color = pos.turn): boolean {
  const k = kingSquare(pos, color);
  return k >= 0 && isAttacked(pos, k, other(color));
}

/* ------------------------------------------------------ move generation */

function pseudoMoves(pos: Position): Move[] {
  const moves: Move[] = [];
  const { board, turn } = pos;

  const push = (from: Square, to: Square, extra: Partial<Move> = {}) => {
    const piece = board[from]!;
    const target = board[to];
    moves.push({
      from,
      to,
      piece: piece.type,
      color: turn,
      captured: target?.type,
      ...extra,
    });
  };

  for (let from = 0; from < 64; from++) {
    const p = board[from];
    if (!p || p.color !== turn) continue;
    const r = rowOf(from);
    const c = colOf(from);

    if (p.type === "p") {
      const dir = turn === "w" ? -1 : 1;
      const startRow = turn === "w" ? 6 : 1;
      const lastRow = turn === "w" ? 0 : 7;
      const addPawn = (to: Square, extra: Partial<Move> = {}) => {
        if (rowOf(to) === lastRow) {
          for (const promo of ["q", "r", "b", "n"] as PieceType[]) {
            push(from, to, { ...extra, promotion: promo });
          }
        } else push(from, to, extra);
      };
      const one = (r + dir) * 8 + c;
      if (onBoard(r + dir, c) && !board[one]) {
        addPawn(one);
        const two = (r + 2 * dir) * 8 + c;
        if (r === startRow && !board[two]) push(from, two);
      }
      for (const dc of [-1, 1]) {
        if (!onBoard(r + dir, c + dc)) continue;
        const to = (r + dir) * 8 + c + dc;
        const t = board[to];
        if (t && t.color !== turn) addPawn(to);
        else if (to === pos.ep) {
          push(from, to, { enPassant: true, captured: "p" });
        }
      }
      continue;
    }

    if (p.type === "n" || p.type === "k") {
      for (const [dr, dc] of p.type === "n" ? KNIGHT : KING) {
        if (!onBoard(r + dr, c + dc)) continue;
        const to = (r + dr) * 8 + c + dc;
        const t = board[to];
        if (!t || t.color !== turn) push(from, to);
      }
      if (p.type === "k") {
        const home = turn === "w" ? 60 : 4;
        const enemy = other(turn);
        const rights =
          turn === "w"
            ? { k: pos.castling.wk, q: pos.castling.wq }
            : { k: pos.castling.bk, q: pos.castling.bq };
        if (from === home && !isAttacked(pos, home, enemy)) {
          const rook = (sq: Square) =>
            board[sq]?.type === "r" && board[sq]?.color === turn;
          if (
            rights.k &&
            rook(home + 3) &&
            !board[home + 1] &&
            !board[home + 2] &&
            !isAttacked(pos, home + 1, enemy) &&
            !isAttacked(pos, home + 2, enemy)
          ) {
            push(from, home + 2, { castle: "k" });
          }
          if (
            rights.q &&
            rook(home - 4) &&
            !board[home - 1] &&
            !board[home - 2] &&
            !board[home - 3] &&
            !isAttacked(pos, home - 1, enemy) &&
            !isAttacked(pos, home - 2, enemy)
          ) {
            push(from, home - 2, { castle: "q" });
          }
        }
      }
      continue;
    }

    const dirs =
      p.type === "r"
        ? ROOK_DIRS
        : p.type === "b"
          ? BISHOP_DIRS
          : [...ROOK_DIRS, ...BISHOP_DIRS];
    for (const [dr, dc] of dirs) {
      let rr = r + dr;
      let cc = c + dc;
      while (onBoard(rr, cc)) {
        const to = rr * 8 + cc;
        const t = board[to];
        if (t) {
          if (t.color !== turn) push(from, to);
          break;
        }
        push(from, to);
        rr += dr;
        cc += dc;
      }
    }
  }
  return moves;
}

/** Apply a move without checking legality. Returns a new position. */
export function applyMove(pos: Position, m: Move): Position {
  const board = pos.board.slice();
  const piece = board[m.from]!;
  board[m.from] = null;
  board[m.to] = m.promotion ? { color: piece.color, type: m.promotion } : piece;

  if (m.enPassant) {
    board[m.to + (piece.color === "w" ? 8 : -8)] = null;
  }
  if (m.castle) {
    const home = piece.color === "w" ? 60 : 4;
    if (m.castle === "k") {
      board[home + 1] = board[home + 3];
      board[home + 3] = null;
    } else {
      board[home - 1] = board[home - 4];
      board[home - 4] = null;
    }
  }

  const castling = { ...pos.castling };
  if (piece.type === "k") {
    if (piece.color === "w") castling.wk = castling.wq = false;
    else castling.bk = castling.bq = false;
  }
  // a rook leaving or being captured on its corner removes that right
  for (const sq of [m.from, m.to]) {
    if (sq === 63) castling.wk = false;
    if (sq === 56) castling.wq = false;
    if (sq === 7) castling.bk = false;
    if (sq === 0) castling.bq = false;
  }

  let ep: Square | null = null;
  if (piece.type === "p" && Math.abs(m.to - m.from) === 16) {
    ep = (m.to + m.from) / 2;
  }

  return {
    board,
    turn: other(pos.turn),
    castling,
    ep,
    halfmove: piece.type === "p" || m.captured ? 0 : pos.halfmove + 1,
    fullmove: pos.turn === "b" ? pos.fullmove + 1 : pos.fullmove,
  };
}

export function legalMoves(pos: Position): Move[] {
  return pseudoMoves(pos).filter((m) => !inCheck(applyMove(pos, m), pos.turn));
}

export type GameStatus =
  | { kind: "playing"; check: boolean }
  | { kind: "checkmate"; winner: Color }
  | { kind: "stalemate" }
  | { kind: "draw"; reason: "fifty-move" | "insufficient-material" };

function insufficientMaterial(pos: Position): boolean {
  const rest = pos.board.filter((p) => p && p.type !== "k") as Piece[];
  if (rest.length === 0) return true;
  if (rest.length === 1 && (rest[0].type === "b" || rest[0].type === "n")) {
    return true;
  }
  return false;
}

export function status(pos: Position): GameStatus {
  const check = inCheck(pos);
  if (legalMoves(pos).length === 0) {
    return check
      ? { kind: "checkmate", winner: other(pos.turn) }
      : { kind: "stalemate" };
  }
  if (pos.halfmove >= 100) return { kind: "draw", reason: "fifty-move" };
  if (insufficientMaterial(pos)) {
    return { kind: "draw", reason: "insufficient-material" };
  }
  return { kind: "playing", check };
}

/* ------------------------------------------------------------------ SAN */

export function toSan(pos: Position, m: Move): string {
  let san: string;
  if (m.castle) {
    san = m.castle === "k" ? "O-O" : "O-O-O";
  } else if (m.piece === "p") {
    san = m.captured
      ? `${FILES[colOf(m.from)]}x${sqName(m.to)}`
      : sqName(m.to);
    if (m.promotion) san += `=${m.promotion.toUpperCase()}`;
  } else {
    // disambiguate between identical pieces that can reach the same square
    const rivals = legalMoves(pos).filter(
      (o) => o.piece === m.piece && o.to === m.to && o.from !== m.from,
    );
    let dis = "";
    if (rivals.length) {
      const sameFile = rivals.some((o) => colOf(o.from) === colOf(m.from));
      const sameRow = rivals.some((o) => rowOf(o.from) === rowOf(m.from));
      if (!sameFile) dis = FILES[colOf(m.from)];
      else if (!sameRow) dis = String(8 - rowOf(m.from));
      else dis = sqName(m.from);
    }
    san = `${m.piece.toUpperCase()}${dis}${m.captured ? "x" : ""}${sqName(m.to)}`;
  }
  const next = applyMove(pos, m);
  const st = status(next);
  if (st.kind === "checkmate") san += "#";
  else if (inCheck(next)) san += "+";
  return san;
}

/** Find the legal move matching a SAN string (e.g. "Qxf7#", "e4", "O-O"). */
export function moveFromSan(pos: Position, san: string): Move | null {
  const clean = (s: string) => s.replace(/[+#?!]/g, "");
  const want = clean(san);
  for (const m of legalMoves(pos)) {
    if (clean(toSan(pos, m)) === want) return { ...m, san: toSan(pos, m) };
  }
  return null;
}

/** Play a sequence of SAN moves from a FEN, returning every position. */
export function playLine(fen: string, sans: string[]): Position[] {
  const out = [fromFen(fen)];
  for (const san of sans) {
    const pos = out[out.length - 1];
    const m = moveFromSan(pos, san);
    if (!m) throw new Error(`Illegal move ${san} in ${toFen(pos)}`);
    out.push(applyMove(pos, m));
  }
  return out;
}

/* --------------------------------------------------------------- perft */

export function perft(pos: Position, depth: number): number {
  if (depth === 0) return 1;
  const moves = legalMoves(pos);
  if (depth === 1) return moves.length;
  let n = 0;
  for (const m of moves) n += perft(applyMove(pos, m), depth - 1);
  return n;
}
