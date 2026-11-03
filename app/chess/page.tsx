import type { Metadata } from "next";
import ChessSite from "@/components/chess/chess-site";

export const metadata: Metadata = {
  title: "Chess — Code as calculated as chess",
  description:
    "A portfolio told as a game of chess. Scroll to watch Scholar's Mate play out, then deliver the final move yourself on a fully playable board.",
  alternates: { canonical: "/chess" },
  openGraph: {
    title: "Code as calculated as chess — Aditya Kalgutkar",
    description:
      "A portfolio told as a game of chess, with a playable board built on a hand-written rules engine.",
    url: "/chess",
  },
};

export default function ChessPage() {
  return <ChessSite />;
}
