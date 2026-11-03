import "../css/chess.css";
import { Bodoni_Moda, Hanken_Grotesk } from "next/font/google";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

export default function ChessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`chess-site ${bodoni.variable} ${hanken.variable} min-h-screen`}>
      {children}
    </div>
  );
}
