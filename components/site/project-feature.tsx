import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/data";
import Reveal from "./reveal";

/** Large project row used on the home page. */
export default function ProjectFeature({ project: p, priority }: { project: Project; priority?: boolean }) {
  const host = p.url && !p.internal ? p.url.replace(/^https?:\/\//, "") : null;
  const caseStudy = `/work/${p.slug}`;

  return (
    <Reveal>
      <article className="grid gap-7 md:grid-cols-12 md:gap-10 lg:gap-14">
        <Link
          href={caseStudy}
          tabIndex={-1}
          aria-hidden
          className="group relative block aspect-[16/10] overflow-hidden rounded-md border border-line bg-surface md:col-span-7"
        >
          {p.image && (
            <Image
              src={p.image}
              alt=""
              fill
              priority={priority}
              sizes="(min-width: 1184px) 40rem, (min-width: 768px) 58vw, 100vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
          )}
        </Link>

        <div className="flex flex-col md:col-span-5 md:py-2">
          <p className="text-sm text-muted">
            {p.kind} · {p.year}
          </p>
          <h3 className="mt-2 font-serif text-[clamp(1.75rem,2.8vw,2.25rem)] font-normal leading-tight tracking-[-0.01em]">
            <Link href={caseStudy} className="hover:underline hover:decoration-1 hover:underline-offset-4">
              {p.name}
            </Link>
          </h3>
          <p className="mt-4 leading-relaxed">{p.summary}</p>

          <dl className="mt-6 space-y-3 border-t border-line pt-5 text-[0.95rem]">
            <div className="grid grid-cols-[6.5rem_1fr] gap-3">
              <dt className="text-muted">My role</dt>
              <dd className="text-ink">{p.role}</dd>
            </div>
            <div className="grid grid-cols-[6.5rem_1fr] gap-3">
              <dt className="text-muted">Built with</dt>
              <dd className="text-ink">{p.stack.join(", ")}</dd>
            </div>
          </dl>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.95rem] font-medium">
            <Link href={caseStudy} className="group inline-flex items-center gap-1.5 text-ink">
              <span className="underline decoration-line-strong decoration-1 underline-offset-[5px] transition-colors group-hover:decoration-ink">
                Read the case study
              </span>
              <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
              <span className="sr-only">: {p.name}</span>
            </Link>
            {p.internal && p.url ? (
              <Link href={p.url} className="text-muted transition-colors hover:text-ink">
                Open the site
              </Link>
            ) : host ? (
              <a
                href={p.url!}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted transition-colors hover:text-ink"
              >
                {host} <span aria-hidden>↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
