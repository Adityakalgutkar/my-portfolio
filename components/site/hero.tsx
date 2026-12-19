import BuildViewer from "@/components/site/build-viewer";
import { PROJECTS, SITE } from "@/lib/data";

const VIEWER = ["goa-marathon", "overstitch", "shanti-niketan"]
  .map((slug) => PROJECTS.find((p) => p.slug === slug)!)
  .filter(Boolean);

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="wrap pb-20 pt-28 md:pb-28 md:pt-36"
    >
      <div className="fade-in mb-6 flex flex-col gap-2 text-[0.95rem] text-muted md:mb-8">
        <p>
          {SITE.name}, freelance web developer in {SITE.location}
        </p>
        {SITE.now && (
          <p className="flex items-center gap-2.5">
            <span className="live-dot shrink-0" aria-hidden />
            <span>
              <span className="text-ink">{SITE.now.label}:</span> {SITE.now.what}
            </span>
          </p>
        )}
      </div>

      <h1
        id="hero-title"
        className="wide max-w-[17ch] text-[clamp(2.4rem,5.6vw,5.5rem)] font-semibold leading-[1] tracking-[-0.03em]"
      >
        <span className="rise-line">
          <span>Engineered</span>
        </span>
        <span className="rise-line">
          <span className="[animation-delay:90ms]">underneath.</span>
        </span>
        <span className="rise-line">
          <span className="text-muted [animation-delay:180ms]">Considered</span>
        </span>
        <span className="rise-line">
          <span className="text-muted [animation-delay:270ms]">on top.</span>
        </span>
      </h1>

      <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-10">
        <div className="fade-in flex flex-col justify-between gap-10 [animation-delay:250ms] lg:col-span-4">
          <p className="max-w-[34ch] text-[1.15rem] leading-[1.6] md:text-[1.25rem]">
            I build Shopify stores, WordPress and WooCommerce sites, and React
            and Next.js front ends for businesses that care how their website
            works — then I stay on to look after them.
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href="#work"
              className="inline-flex h-12 items-center rounded-full bg-ink px-6 text-[0.95rem] font-medium text-on-ink transition-colors hover:bg-cobalt"
            >
              View selected work
            </a>
            <a href="#contact" className="link-draw pb-0.5 text-[0.95rem] font-medium">
              Let&apos;s work together
            </a>
          </div>
        </div>
        <div className="lg:col-span-8">
          <BuildViewer projects={VIEWER} />
        </div>
      </div>
    </section>
  );
}
