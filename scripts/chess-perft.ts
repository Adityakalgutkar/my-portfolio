/**
 * Rules-engine self test. Run with: npx tsx scripts/chess-perft.ts
 * Perft counts come from the Chess Programming Wiki reference positions.
 */
import {
  START_FEN,
  applyMove,
  fromFen,
  moveFromSan,
  perft,
  playLine,
  status,
  toFen,
} from "../lib/chess/engine";

let failed = 0;
const check = (label: string, got: unknown, want: unknown) => {
  const ok = got === want;
  if (!ok) failed++;
  console.log(`${ok ? "pass" : "FAIL"}  ${label}: ${got}${ok ? "" : ` (want ${want})`}`);
};

// Start position
const start = fromFen(START_FEN);
check("start perft 1", perft(start, 1), 20);
check("start perft 2", perft(start, 2), 400);
check("start perft 3", perft(start, 3), 8902);
check("start perft 4", perft(start, 4), 197281);

// "Kiwipete": castling, en passant, promotion, pins all in play
const kiwi = fromFen(
  "r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1",
);
check("kiwipete perft 1", perft(kiwi, 1), 48);
check("kiwipete perft 2", perft(kiwi, 2), 2039);
check("kiwipete perft 3", perft(kiwi, 3), 97862);

// Position 3: en passant discovered-check edge cases
const p3 = fromFen("8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1");
check("position 3 perft 4", perft(p3, 4), 43238);

// Position 4: promotions and castling under attack
const p4 = fromFen(
  "r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1",
);
check("position 4 perft 3", perft(p4, 3), 9467);

// Position 5
const p5 = fromFen(
  "rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8",
);
check("position 5 perft 3", perft(p5, 3), 62379);

// Scholar's mate line used on the Chess site
const line = playLine(START_FEN, ["e4", "e5", "Bc4", "Nc6", "Qh5", "Nf6"]);
const before = line[line.length - 1];
const mate = moveFromSan(before, "Qxf7");
check("Qxf7 found", Boolean(mate), true);
check("Qxf7 san", mate?.san, "Qxf7#");
check("Qxf7 is mate", status(applyMove(before, mate!)).kind, "checkmate");

// Explicit special moves
const ep = playLine(START_FEN, ["e4", "a6", "e5", "d5", "exd6"]);
check(
  "en passant removes pawn",
  toFen(ep[ep.length - 1]).split(" ")[0],
  "rnbqkbnr/1pp1pppp/p2P4/8/8/8/PPPP1PPP/RNBQKBNR",
);
const castle = playLine(START_FEN, ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "O-O"]);
check("short castle", toFen(castle[castle.length - 1]).split(" ")[0].split("/")[7], "RNBQ1RK1");
const promo = fromFen("7k/P7/8/8/8/8/8/K7 w - - 0 1");
check("promotion", moveFromSan(promo, "a8=Q+")?.san, "a8=Q+");
check("stalemate", status(fromFen("7k/5Q2/6K1/8/8/8/8/8 b - - 0 1")).kind, "stalemate");

console.log(failed ? `\n${failed} check(s) failed` : "\nAll checks passed");
process.exit(failed ? 1 : 0);
