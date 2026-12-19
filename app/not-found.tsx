import Header from "@/components/site/header";
import Footer from "@/components/site/footer";
import { Button } from "@/components/site/ui";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main" className="container-page flex-1 pb-24 pt-16 md:pt-28">
        <p className="text-muted">Page not found</p>
        <h1 className="mt-3 max-w-[18ch] font-serif text-[clamp(2.4rem,5vw,3.75rem)] font-normal leading-[1.08] tracking-[-0.015em]">
          This page doesn&apos;t exist, or it has moved.
        </h1>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href="/">Go to the home page</Button>
          <Button href="/work" variant="secondary">
            See my work
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
