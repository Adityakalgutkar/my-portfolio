"use client";

import { useState } from "react";
import Board from "@/components/chess/board";
import { useGame } from "@/components/chess/use-game";
import { PLIES, PUZZLE_PLY } from "@/lib/chess-data";
import { moveFromSan } from "@/lib/chess/engine";
import { PROJECT_TYPES, SITE } from "@/lib/data";
import { useEnquiry } from "@/lib/use-enquiry";

const start = PLIES[PUZZLE_PLY];

type Outcome = "waiting" | "solved" | "missed";

export default function Finale({ onPlay }: { onPlay: () => void }) {
  const game = useGame(start.position, start.ids);
  const [outcome, setOutcome] = useState<Outcome>("waiting");
  const [missedSan, setMissedSan] = useState("");

  const onMove = (m: Parameters<typeof game.play>[0]) => {
    const san = game.play(m);
    if (san.endsWith("#")) {
      setOutcome("solved");
    } else {
      setMissedSan(san);
      setOutcome("missed");
    }
  };

  const retry = () => {
    game.restart();
    setOutcome("waiting");
  };

  const showAnswer = () => {
    game.restart();
    // let the reset render, then play the answer so it animates
    setTimeout(() => {
      const m = moveFromSan(start.position, "Qxf7#");
      if (m) {
        game.play(m);
        setOutcome("solved");
      }
    }, 60);
  };


  return (
    <section id="your-move" aria-labelledby="your-move-title" className="side-white">
      <div className="mx-auto grid w-full max-w-[90rem] gap-12 px-5 py-24 md:px-12 md:py-32 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <p className="font-display text-[clamp(3.5rem,9vw,8rem)] leading-[0.85] tracking-[-0.03em] text-[var(--stone)]">
            4. ?
          </p>
          <h2 id="your-move-title" className="font-display mt-6 text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.03em]">
            Your move.
          </h2>
          <p className="mt-6 max-w-[40ch] text-[1.1rem] leading-relaxed text-[var(--muted-text)]">
            White to play and win in one. Select a piece, then the square you
            want it on — or use the arrow keys and Enter.
          </p>

          <div aria-live="polite" className="mt-8 min-h-[7.5rem]">
            {outcome === "waiting" && (
              <button
                type="button"
                onClick={showAnswer}
                className="text-[0.95rem] underline decoration-[var(--rule)] underline-offset-4 hover:decoration-current"
              >
                Show me the answer
              </button>
            )}
            {outcome === "missed" && (
              <div>
                <p className="text-[1.05rem]">
                  <strong className="font-semibold">{missedSan}</strong> is legal,
                  but Black survives. The weak square is next to the king.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button type="button" onClick={retry} className="rounded-full bg-[var(--black-side)] px-5 py-2.5 text-[0.95rem] text-[var(--white-side)] hover:bg-[var(--accent)]">
                    Try again
                  </button>
                  <button type="button" onClick={showAnswer} className="rounded-full border border-[var(--rule)] px-5 py-2.5 text-[0.95rem] hover:border-current">
                    Show me the answer
                  </button>
                </div>
              </div>
            )}
            {outcome === "solved" && (
              <div>
                <p className="font-display text-3xl">Qxf7#. Checkmate.</p>
                <p className="mt-2 text-[1.05rem] text-[var(--muted-text)]">
                  Four moves, planned from the first. That&apos;s how I like to
                  run projects too.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <a href="#contact" className="rounded-full bg-[var(--black-side)] px-5 py-2.5 text-[0.95rem] text-[var(--white-side)] hover:bg-[var(--accent)]">
                    Tell me about your project
                  </a>
                  <button type="button" onClick={retry} className="text-[0.95rem] underline decoration-[var(--rule)] underline-offset-4 hover:decoration-current">
                    Reset the position
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="mx-auto w-full max-w-[min(40rem,80vh)] border-[12px] border-[var(--frame)] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)]">
            <Board
              position={game.position}
              ids={game.ids}
              lastMove={game.lastMove ?? start.move}
              checkSquare={game.checkSquare}
              legal={outcome === "waiting" ? game.legal : []}
              onMove={onMove}
              label="Puzzle board, White to move. Use arrow keys to move between squares and Enter to select."
            />
          </div>
          <p className="mt-4 text-center text-sm text-[var(--muted-text)]">
            Want the whole game?{" "}
            <button type="button" onClick={onPlay} className="underline underline-offset-4">
              Play a full game
            </button>
          </p>
        </div>
      </div>

      <div id="contact" className="side-black">
        <ChessContact />
      </div>
    </section>
  );
}

function ChessContact() {
  const { fields, errors, state, set, submit, reset } = useEnquiry();
  const input =
    "mt-2 block w-full rounded-none border-0 border-b border-[var(--rule)] bg-transparent px-0 py-3 text-[1.05rem] text-[var(--white-side)] placeholder:text-[var(--muted-text)]/70 focus:border-[var(--white-side)] focus:ring-0 aria-[invalid=true]:border-[var(--accent)]";

  return (
    <div className="mx-auto grid w-full max-w-[90rem] gap-12 px-5 py-24 md:px-12 md:py-32 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <h2 className="font-display text-[clamp(2.5rem,5.5vw,5rem)] leading-[0.95] tracking-[-0.03em]">
          Start a game with me.
        </h2>
        <p className="mt-6 max-w-[38ch] text-[1.1rem] leading-relaxed text-[var(--muted-text)]">
          Tell me about the website you need. I&apos;ll reply with questions, a
          rough timeline and a quote.
        </p>
        <p className="mt-10 text-sm text-[var(--muted-text)]">Or email directly</p>
        <a href={`mailto:${SITE.email}`} className="font-display mt-1 inline-block break-all text-2xl underline decoration-[var(--rule)] underline-offset-4 hover:decoration-current md:text-3xl">
          {SITE.email}
        </a>
      </div>

      <div className="lg:col-span-6 lg:col-start-7">
        {state === "sent" ? (
          <div role="status" className="border-t border-[var(--rule)] pt-8">
            <p className="font-display text-3xl">Enquiry sent.</p>
            <p className="mt-3 text-[var(--muted-text)]">Thanks. I&apos;ll be in touch soon.</p>
            <button type="button" onClick={reset} className="mt-5 underline underline-offset-4">
              Send another enquiry
            </button>
          </div>
        ) : (
          <form noValidate onSubmit={submit} className="space-y-8">
            <div className="grid gap-8 sm:grid-cols-2">
              <label className="block text-sm text-[var(--muted-text)]">
                Your name
                <input name="name" autoComplete="name" value={fields.name} onChange={(e) => set("name", e.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "c-name-err" : undefined} className={input} />
                {errors.name && <span id="c-name-err" className="mt-2 block text-[#ff9a8f]">{errors.name}</span>}
              </label>
              <label className="block text-sm text-[var(--muted-text)]">
                Email
                <input name="email" type="email" autoComplete="email" inputMode="email" value={fields.email} onChange={(e) => set("email", e.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "c-email-err" : undefined} className={input} />
                {errors.email && <span id="c-email-err" className="mt-2 block text-[#ff9a8f]">{errors.email}</span>}
              </label>
            </div>
            <label className="block text-sm text-[var(--muted-text)]">
              What do you need?
              <select name="project" value={fields.project} onChange={(e) => set("project", e.target.value)} className={`${input} cursor-pointer bg-[var(--black-side)]`}>
                <option value="">Choose one (optional)</option>
                {PROJECT_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </label>
            <label className="block text-sm text-[var(--muted-text)]">
              About the project
              <textarea name="message" rows={4} value={fields.message} onChange={(e) => set("message", e.target.value)} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "c-msg-err" : undefined} className={`${input} resize-y`} />
              {errors.message && <span id="c-msg-err" className="mt-2 block text-[#ff9a8f]">{errors.message}</span>}
            </label>
            <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <input name="website" tabIndex={-1} autoComplete="off" value={fields.website} onChange={(e) => set("website", e.target.value)} />
            </div>
            {state === "error" && (
              <p role="alert" className="text-[#ff9a8f]">
                Your enquiry didn&apos;t send. Try again, or email {SITE.email}.
              </p>
            )}
            <button type="submit" disabled={state === "sending"} className="rounded-full bg-[var(--white-side)] px-8 py-3.5 font-semibold text-[var(--black-side)] transition-colors hover:bg-[var(--accent)] hover:text-white disabled:cursor-wait disabled:opacity-60">
              {state === "sending" ? "Sending enquiry…" : "Send enquiry"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
