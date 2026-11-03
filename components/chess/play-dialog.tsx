"use client";

import { useEffect, useRef } from "react";
import Board from "@/components/chess/board";
import { describeStatus, useGame } from "@/components/chess/use-game";
import { START_FEN, fromFen } from "@/lib/chess/engine";

const START = fromFen(START_FEN);

/** A full two-player game on one device: every rule, undo and restart. */
export default function PlayDialog({ onClose }: { onClose: () => void }) {
  const game = useGame(START);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]):not([tabindex="-1"]), [tabindex="0"]',
        );
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      prev?.focus();
    };
  }, [onClose]);

  const pairs: string[] = [];
  for (let i = 0; i < game.sans.length; i += 2) {
    pairs.push(`${i / 2 + 1}. ${game.sans[i]}${game.sans[i + 1] ? ` ${game.sans[i + 1]}` : ""}`);
  }

  return (
    <div
      className="fixed inset-0 z-[100] overflow-y-auto bg-[var(--black-side)]/92 backdrop-blur-sm"
      data-lenis-prevent
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="play-title"
        className="side-black mx-auto my-6 grid w-[min(100%-2rem,64rem)] gap-8 rounded-sm border border-[var(--rule)] p-5 md:my-12 md:grid-cols-[minmax(0,1fr)_16rem] md:p-8"
      >
        <div className="flex items-start justify-between gap-4 md:col-span-2">
          <div>
            <h2 id="play-title" className="font-display text-3xl md:text-4xl">
              Play a full game
            </h2>
            <p className="mt-1 text-sm text-[var(--muted-text)]">
              Two players, one board. Castling, en passant and promotion all work.
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-full border border-[var(--rule)] px-4 py-2 text-sm hover:border-current"
          >
            Close
          </button>
        </div>

        <div className="mx-auto w-full max-w-[min(36rem,70vh)] border-[10px] border-[var(--frame)] outline outline-1 outline-[var(--rule)]">
          <Board
            position={game.position}
            ids={game.ids}
            lastMove={game.lastMove}
            checkSquare={game.checkSquare}
            legal={game.legal}
            onMove={game.play}
            label="Playable chess board. Use arrow keys to move between squares and Enter to select."
          />
        </div>

        <div className="flex flex-col gap-6">
          <p aria-live="polite" className="font-display text-2xl leading-tight">
            {describeStatus(game.status, game.position.turn)}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={game.undo}
              disabled={!game.canUndo}
              className="flex-1 rounded-full border border-[var(--rule)] py-2.5 text-sm hover:border-current disabled:opacity-40"
            >
              Undo move
            </button>
            <button
              type="button"
              onClick={game.restart}
              disabled={!game.canUndo}
              className="flex-1 rounded-full border border-[var(--rule)] py-2.5 text-sm hover:border-current disabled:opacity-40"
            >
              Restart
            </button>
          </div>
          <div>
            <h3 className="mb-2 text-sm text-[var(--muted-text)]">Moves</h3>
            {pairs.length ? (
              <ol className="max-h-56 space-y-1 overflow-y-auto text-[0.95rem] [font-variant-numeric:tabular-nums]">
                {pairs.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ol>
            ) : (
              <p className="text-sm text-[var(--muted-text)]">
                Select a white piece to see where it can go.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
