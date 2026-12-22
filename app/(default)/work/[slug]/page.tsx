import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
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
    title: `${p.name} case study`,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: p.image ? { images: [{ url: p.image }] } : undefined,
  };
}

/** One section of the case study: label on the left, content on the right. */
function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-line py-10 md:grid-cols-12 md:gap-10 md:py-14">
      <h2 className="text-[1.05rem] font-semibold md:col-span-3">{title}</h2>
      <div className="max-w-[64ch] space-y-5 leading-relaxed md:col-span-8 md:col-start-5">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const host = p.url && !p.internal ? p.url.replace(/^https?:\/\//, "") : null;

  const website =
    p.internal && p.url ? (
      <Link href={p.url} className="text-link">
        Open the site
      </Link>
    ) : host ? (
      <a href={p.url!} target="_blank" rel="noopener noreferrer" className="text-link">
        {host}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    ) : (
      <span className="text-ink">Launching soon</span>
    );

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
          <p className="mt-5 max-w-[60ch] text-[1.15rem] leading-relaxed md:text-[1.25rem]">{p.summary}</p>

          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-6 text-[0.95rem] md:grid-cols-4">
            <div>
              <dt className="text-muted">Client</dt>
              <dd className="mt-1 text-ink">{p.client}</dd>
            </div>
            <div>
              <dt className="text-muted">Year</dt>
              <dd className="mt-1 text-ink">{p.year}</dd>
            </div>
            <div>
              <dt className="text-muted">Built with</dt>
              <dd className="mt-1 text-ink">{p.stack.join(", ")}</dd>
            </div>
            <div>
              <dt className="text-muted">Website</dt>
              <dd className="mt-1">{website}</dd>
            </div>
          </dl>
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
              <span className="absolute inset-0 grid place-items-center px-6 text-center text-muted">
                Screenshots will be added when the site launches.
              </span>
            )}
          </div>
        </div>

        <div className="container-page pb-6 pt-10 md:pt-16">
          {p.objective && (
            <Section title="The objective">
              <p>{p.objective}</p>
            </Section>
          )}

          <Section title="My role">
            {p.responsibilities ? (
              <ul className="space-y-2">
                {p.responsibilities.map((r) => (
                  <li key={r} className="flex gap-3">
                    <span aria-hidden className="text-muted">
                      –
                    </span>
                    {r}
                  </li>
                ))}
              </ul>
            ) : (
              <p>{p.role}</p>
            )}
          </Section>

          {p.approach && (
            <Section title="Approach">
              {p.approach.map((para) => (
                <p key={para.slice(0, 32)}>{para}</p>
              ))}
            </Section>
          )}

          {p.challenges && p.challenges.length > 0 && (
            <Section title="Challenges and solutions">
              <div className="space-y-8">
                {p.challenges.map((c) => (
                  <div key={c.title}>
                    <h3 className="font-semibold">{c.title}</h3>
                    <p className="mt-2">{c.body}</p>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {p.outcome && (
            <Section title="Outcome">
              <p>{p.outcome}</p>
              {(host || (p.internal && p.url)) && <p>{website}</p>}
            </Section>
          )}
        </div>
      </article>

      <nav aria-label="Next project" className="border-t border-line">
        <Link href={`/work/${next.slug}`} className="group container-page flex items-baseline justify-between gap-6 py-10 md:py-12">
          <span className="text-[0.95rem] text-muted">Next project</span>
          <span className="font-serif text-[clamp(1.6rem,3vw,2.2rem)] leading-tight text-ink group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
            {next.name} <span aria-hidden>→</span>
          </span>
        </Link>
      </nav>

      <ContactCta />
    </>
  );
}
