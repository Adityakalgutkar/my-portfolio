import Image from "next/image";
import { FEATURED, PROJECTS, type Project } from "@/lib/data";

const featured = FEATURED.map((s) => PROJECTS.find((p) => p.slug === s)!);
const more = PROJECTS.filter((p) => !FEATURED.includes(p.slug));

function linkProps(p: Project) {
  return p.internal ? {} : { target: "_blank", rel: "noopener noreferrer" };
}

function linkLabel(p: Project) {
  if (p.internal) return "Open the Chess site";
  return `Visit ${p.url?.replace(/^https?:\/\//, "")}`;
}

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-line">
      <div className="wrap py-20 md:py-32">
        <header className="mb-16 grid gap-6 md:mb-24 lg:grid-cols-12">
          <h2
            id="work-title"
            className="wide text-[clamp(2.25rem,5vw,4.5rem)] font-semibold leading-none tracking-[-0.03em] lg:col-span-7"
          >
            Selected work
          </h2>
          <p className="max-w-[44ch] self-end text-[1.05rem] leading-relaxed text-muted lg:col-span-5">
            Online stores, charity and event sites, and one experiment of my own. Each
            entry says what the project is, what I was responsible for, and
            links to the live site.
          </p>
        </header>

        <ol className="space-y-24 md:space-y-36">
          {featured.map((p, i) => (
            <CaseStudy key={p.slug} project={p} flip={i % 2 === 1} />
          ))}
        </ol>

        <div className="mt-28 md:mt-40">
          <h3 className="semi-wide mb-6 text-xl font-semibold tracking-[-0.02em]">
            More projects
          </h3>
          <ul className="border-t border-ink">
            {more.map((p) => (
              <li key={p.slug} className="border-b border-line">
                <MoreRow project={p}>
                  <span className="relative block aspect-[1912/970] overflow-hidden rounded-[3px] border border-line bg-paper-2">
                    {p.image ? (
                      <Image
                        src={p.image}
                        alt=""
                        fill
                        sizes="112px"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <span className="absolute inset-0 grid place-items-center text-[0.7rem] text-muted">
                        Coming soon
                      </span>
                    )}
                  </span>
                  <span>
                    <span className="semi-wide block text-lg font-semibold tracking-[-0.02em] md:text-2xl">
                      {p.name}
                    </span>
                    <span className="text-sm text-muted sm:hidden">{p.kind}</span>
                  </span>
                  <span className="hidden text-muted sm:block">
                    {p.kind}
                    <span className="block text-sm">{p.stack.join(", ")}</span>
                  </span>
                  {p.url ? (
                    <>
                      <span
                        aria-hidden
                        className="text-xl transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      >
                        ↗
                      </span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </>
                  ) : (
                    <span className="text-sm text-muted">In progress</span>
                  )}
                </MoreRow>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const ROW =
  "group grid grid-cols-[5.5rem_1fr_auto] items-center gap-4 py-4 sm:grid-cols-[7rem_1.2fr_1fr_auto] md:gap-8";

function MoreRow({ project: p, children }: { project: Project; children: React.ReactNode }) {
  if (!p.url) return <div className={ROW}>{children}</div>;
  return (
    <a href={p.url} {...linkProps(p)} className={ROW}>
      {children}
    </a>
  );
}

function CaseStudy({ project: p, flip }: { project: Project; flip: boolean }) {
  return (
    <li>
      <article aria-labelledby={`p-${p.slug}`} className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2 border-b border-ink pb-4 lg:col-span-12">
          <h3
            id={`p-${p.slug}`}
            className="wide text-[clamp(2rem,4.6vw,4rem)] font-semibold leading-[0.95] tracking-[-0.03em]"
          >
            {p.name}
          </h3>
          <p className="text-[1.05rem] text-muted">{p.kind}</p>
        </header>

        <a
          href={p.url ?? "#"}
          {...linkProps(p)}
          aria-label={`${linkLabel(p)}${p.internal ? "" : " (opens in a new tab)"}`}
          className={`group relative block overflow-hidden rounded-md border border-ink/15 bg-paper-2 lg:col-span-8 ${
            flip ? "lg:order-2" : ""
          }`}
        >
          <span className="relative block aspect-[1912/970]">
            <Image
              src={p.image!}
              alt={`${p.name} homepage`}
              fill
              sizes="(min-width: 1024px) 62vw, 100vw"
              className="object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-[1.025]"
            />
          </span>
        </a>

        <div className={`flex flex-col gap-7 lg:col-span-4 ${flip ? "lg:order-1" : ""}`}>
          <p className="text-[1.1rem] leading-relaxed">{p.summary}</p>
          <dl className="grid grid-cols-1 gap-5 text-[0.95rem] sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <dt className="mb-1 font-semibold">My part</dt>
              <dd className="leading-relaxed text-muted">{p.role}</dd>
            </div>
            <div>
              <dt className="mb-1 font-semibold">Built with</dt>
              <dd className="leading-relaxed text-muted">{p.stack.join(", ")}</dd>
            </div>
            {p.highlights.length > 0 && (
              <div className="sm:col-span-2 lg:col-span-1">
                <dt className="mb-1 font-semibold">What went into it</dt>
                <dd>
                  <ul className="space-y-1.5 text-muted">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex gap-2.5 leading-snug">
                        <span aria-hidden className="mt-[0.55em] h-px w-3 shrink-0 bg-cobalt" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}
          </dl>
          {p.url && (
            <a
              href={p.url}
              {...linkProps(p)}
              className="mt-auto inline-flex w-fit items-center gap-2 font-medium text-cobalt-ink"
            >
              <span className="link-draw pb-0.5">{linkLabel(p)}</span>
              <span aria-hidden>{p.internal ? "→" : "↗"}</span>
            </a>
          )}
        </div>
      </article>
    </li>
  );
}
