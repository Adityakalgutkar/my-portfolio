import { SERVICES } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-ink text-on-ink">
      <div className="wrap grid gap-14 py-20 md:py-32 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2
              id="services-title"
              className="wide text-[clamp(2.25rem,5vw,4.5rem)] font-extrabold leading-none tracking-[-0.04em]"
            >
              Services
            </h2>
            <p className="mt-6 max-w-[34ch] text-[1.05rem] leading-relaxed text-on-ink-muted">
              One developer from first layout to launch day and after, so
              nothing gets lost between a designer, a builder and whoever
              maintains it.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-flex h-12 items-center rounded-full border border-on-ink/30 px-6 text-[0.95rem] transition-colors hover:border-on-ink hover:bg-on-ink hover:text-ink"
            >
              Discuss your project
            </a>
          </div>
        </div>

        <ul className="lg:col-span-8">
          {SERVICES.map((s) => (
            <li
              key={s.title}
              className="group grid gap-3 border-t border-on-ink/15 py-8 first:border-t-0 first:pt-0 md:grid-cols-[1fr_1.35fr] md:gap-10 md:py-10 lg:first:pt-2"
            >
              <h3 className="semi-wide text-[1.6rem] font-bold leading-tight tracking-[-0.03em] transition-colors group-hover:text-[#8ea6ff] md:text-[1.9rem]">
                {s.title}
              </h3>
              <div>
                <p className="leading-relaxed text-on-ink/85">{s.body}</p>
                <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-on-ink-muted">
                  {s.includes.map((x) => (
                    <span key={x} className="inline-flex items-center gap-2">
                      <span aria-hidden className="h-1 w-1 rounded-full bg-[#8ea6ff]" />
                      {x}
                    </span>
                  ))}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
