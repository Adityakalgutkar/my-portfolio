import Nav from "@/components/site/nav";
import Footer from "@/components/site/footer";
import ChessHint from "@/components/site/chess-hint";

export default function DefaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <main id="main">{children}</main>
      <Footer />
      <ChessHint />
    </>
  );
}
