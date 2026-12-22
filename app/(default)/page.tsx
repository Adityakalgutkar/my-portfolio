import Image from "next/image";
import ProjectFeature from "@/components/site/project-feature";
import Reveal from "@/components/site/reveal";
import { ArrowLink, Button, ContactCta, SectionHeading } from "@/components/site/ui";
import { FEATURED, PROJECTS, SERVICES, SITE } from "@/lib/data";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  url: SITE.url,
  email: `mailto:${SITE.email}`,
  jobTitle: "Frontend and Website Developer",
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  sameAs: [SITE.github, SITE.linkedin],
  knowsAbout: ["Frontend development", "WordPress", "WooCommerce", "Shopify", "React", "Next.js", "Web performance"],
};

const featured = FEATURED.map((slug) => PROJECTS.find((p) => p.slug === slug)!);

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

      {/* Introduction */}
      <section className="container-page pb-16 pt-14 md:pb-24 md:pt-24">
        <p className="text-[0.95rem] text-muted">
          {SITE.name} · {SITE.role}
        </p>
        <h1 className="mt-5 max-w-[20ch] font-serif text-[clamp(2.5rem,5.6vw,4.4rem)] font-normal leading-[1.06] tracking-[-0.02em]">
          Websites that look professional, work properly and are easy to run.
        </h1>
        <p className="mt-7 max-w-[58ch] text-[1.15rem] leading-relaxed md:text-[1.25rem]">
          I build and look after websites for businesses, charities, events and online stores:
          new sites, redesigns, Shopify and WordPress work, and designs turned into fast,
          responsive pages. You work with me directly, from the first conversation to launch
          and after.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Button href="/work">View my work</Button>
          <Button href="/contact" variant="secondary">
            Let&apos;s talk
          </Button>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.95rem] text-muted">
          {SITE.now && <p>{SITE.now}</p>}
          <p className="flex gap-5">
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink">
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink">
              GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      </section>

      {/* Selected work */}
      <section aria-labelledby="work-title" className="border-t border-line">
        <div className="container-page py-16 md:py-24">
          <SectionHeading id="work-title" title="Selected work" link={{ href: "/work", label: "All projects" }} />
          <div className="space-y-20 md:space-y-28">
            {featured.map((p, i) => (
              <ProjectFeature key={p.slug} project={p} priority={i === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section aria-labelledby="services-title" className="border-t border-line bg-surface">
        <div className="container-page py-16 md:py-24">
          <SectionHeading id="services-title" title="What I can help with" link={{ href: "/services", label: "Services and process" }} />
          <Reveal>
            <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((s) => (
                <li key={s.title} className="border-t border-line-strong pt-5">
                  <h3 className="text-[1.05rem] font-semibold">{s.title}</h3>
                  <p className="mt-2 text-[0.98rem] leading-relaxed">{s.body}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* About */}
      <section aria-labelledby="about-title" className="border-t border-line">
        <Reveal className="container-page grid items-center gap-10 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-4">
            <div className="relative aspect-[4/5] w-full max-w-[18rem] overflow-hidden rounded-md bg-surface">
              <Image
                src="/images/aditya.png"
                alt={`Portrait of ${SITE.name}`}
                fill
                sizes="(min-width: 768px) 18rem, 70vw"
                className="object-cover object-[50%_30%]"
              />
            </div>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <h2 id="about-title" className="font-serif text-[clamp(1.8rem,3vw,2.4rem)] font-normal leading-tight tracking-[-0.01em]">
              Hi, I&apos;m Aditya.
            </h2>
            <p className="mt-5 max-w-[56ch] text-[1.08rem] leading-relaxed">
              I like the part of a project where a good idea becomes something people can
              actually use. I care about the details visitors notice without thinking about
              them: text that&apos;s easy to read, pages that load quickly, forms that work, and a
              site the owner can update without calling me.
            </p>
            <div className="mt-7">
              <ArrowLink href="/about">About me and my experience</ArrowLink>
            </div>
          </div>
        </Reveal>
      </section>

      <ContactCta />
    </>
  );
}
