import Image from "next/image";
import ProjectCard from "@/components/site/project-card";
import { ArrowLink, Button, ContactCta, SectionHeading } from "@/components/site/ui";
import { FEATURED, PROJECTS, SERVICES, SITE } from "@/lib/data";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  url: SITE.url,
  email: `mailto:${SITE.email}`,
  jobTitle: "Freelance Web Developer",
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  sameAs: [SITE.github, SITE.linkedin],
  knowsAbout: ["Shopify", "WordPress", "WooCommerce", "React", "Next.js", "Web performance", "Technical SEO"],
};

const featured = FEATURED.map((slug) => PROJECTS.find((p) => p.slug === slug)!);

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

      {/* Introduction */}
      <section className="container-page pb-16 pt-16 md:pb-24 md:pt-28">
        <h1 className="max-w-[19ch] font-serif text-[clamp(2.5rem,5.6vw,4.4rem)] font-normal leading-[1.06] tracking-[-0.02em]">
          I design and build websites that are clear, fast and easy to look after.
        </h1>
        <p className="mt-7 max-w-[56ch] text-[1.15rem] leading-relaxed md:text-[1.25rem]">
          I&apos;m {SITE.name}, a freelance web developer in {SITE.location}. I work with
          businesses, charities and online stores on new websites, redesigns and the
          ongoing care that keeps them running well.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href="/work">See my work</Button>
          <Button href="/contact" variant="secondary">
            Start a project
          </Button>
        </div>
        {SITE.now && <p className="mt-10 text-[0.95rem] text-muted">{SITE.now}</p>}
      </section>

      {/* Selected work */}
      <section aria-labelledby="work-title" className="border-t border-line">
        <div className="container-page py-16 md:py-24">
          <SectionHeading id="work-title" title="Selected work" link={{ href: "/work", label: "All projects" }} />
          <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 md:gap-y-16">
            {featured.map((p, i) => (
              <ProjectCard key={p.slug} project={p} priority={i < 2} />
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section aria-labelledby="services-title" className="border-t border-line">
        <div className="container-page py-16 md:py-24">
          <SectionHeading id="services-title" title="What I do" link={{ href: "/services", label: "Services and process" }} />
          <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <li key={s.title} className="border-t border-line pt-5">
                <h3 className="text-[1.05rem] font-semibold">{s.title}</h3>
                <p className="mt-2 text-[0.98rem] leading-relaxed">{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* About */}
      <section aria-labelledby="about-title" className="border-t border-line">
        <div className="container-page grid items-center gap-10 py-16 md:grid-cols-12 md:py-24">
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
              One person from first idea to launch, and after.
            </h2>
            <p className="mt-5 max-w-[56ch] text-[1.08rem] leading-relaxed">
              You work with me directly, so nothing gets lost between a designer, a
              developer and whoever looks after the site later. I explain things in plain
              language, agree the scope before starting and stay around once the site is live.
            </p>
            <div className="mt-7">
              <ArrowLink href="/about">More about me</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
