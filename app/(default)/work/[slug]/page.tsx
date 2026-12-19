import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/site/ui";
import { PROJECTS } from "@/lib/data";

type Params = { slug: string };

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const host = p.url && !p.internal ? p.url.replace(/^https?:\/\//, "") : null;

  return (
    <>
      <article>
        <header className="container-page pb-10 pt-10 md:pb-14 md:pt-16">
          <Link href="/work" className="text-[0.95rem] text-muted transition-colors hover:text-ink">
            <span aria-hidden>←</span> All work
          </Link>
          <h1 className="mt-8 font-serif text-[clamp(2.4rem,5vw,3.75rem)] font-normal leading-[1.08] tracking-[-0.015em]">
            {p.name}
          </h1>
          <p className="mt-2 text-[1.1rem] text-muted">{p.kind}</p>
        </header>

        <div className="container-page">
          <div className="relative aspect-[1912/970] overflow-hidden rounded-md border border-line bg-surface">
            {p.image ? (
              <Image
                src={p.image}
                alt={`${p.name} homepage`}
                fill
                priority
                sizes="(min-width: 1184px) 69rem, 100vw"
                className="object-cover object-top"
              />
            ) : (
              <span className="absolute inset-0 grid place-items-center text-muted">
                Screenshot coming when the site launches
              </span>
            )}
          </div>
        </div>

        <div className="container-page grid gap-12 py-14 md:grid-cols-12 md:py-20">
          <div className="md:col-span-7">
            <h2 className="sr-only">About the project</h2>
            <p className="text-[1.2rem] leading-relaxed text-ink md:text-[1.3rem]">{p.summary}</p>

            {p.highlights.length > 0 && (
              <div className="mt-12">
                <h2 className="text-[1.05rem] font-semibold">What went into it</h2>
                <ul className="mt-4 border-t border-line">
                  {p.highlights.map((h) => (
                    <li key={h} className="border-b border-line py-3.5">
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside className="md:col-span-4 md:col-start-9">
            <dl className="space-y-6 text-[0.98rem]">
              <div>
                <dt className="text-sm text-muted">My part</dt>
                <dd className="mt-1 text-ink">{p.role}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Built with</dt>
                <dd className="mt-1 text-ink">{p.stack.join(", ")}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Website</dt>
                <dd className="mt-1">
                  {p.internal && p.url ? (
                    <Link href={p.url} className="text-link">
                      Open the Chess site
                    </Link>
                  ) : host ? (
                    <a href={p.url!} target="_blank" rel="noopener noreferrer" className="text-link">
                      {host}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <span className="text-ink">Launching soon</span>
                  )}
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </article>

      <nav aria-label="Next project" className="border-t border-line">
        <Link href={`/work/${next.slug}`} className="group container-page flex items-baseline justify-between gap-6 py-10 md:py-12">
          <span className="text-[0.95rem] text-muted">Next project</span>
          <span className="font-serif text-[clamp(1.6rem,3vw,2.2rem)] leading-tight text-ink group-hover:underline group-hover:underline-offset-4">
            {next.name} <span aria-hidden>→</span>
          </span>
        </Link>
      </nav>

      <ContactCta />
    </>
  );
}
