import type { Metadata } from "next";
import Image from "next/image";
import { Button, ContactCta, SectionHeading } from "@/components/site/ui";
import { EXPERIENCE, SITE, SKILLS } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: `${SITE.name} is a freelance frontend and website developer in ${SITE.location}. Experience, skills and how he works.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="container-page grid gap-12 pb-16 pt-14 md:grid-cols-12 md:pb-24 md:pt-24">
        <div className="md:col-span-7">
          <h1 className="font-serif text-[clamp(2.4rem,5vw,3.75rem)] font-normal leading-[1.08] tracking-[-0.015em]">
            About me
          </h1>
          <div className="mt-8 max-w-[60ch] space-y-5 text-[1.1rem] leading-relaxed">
            <p>
              I&apos;m Aditya, a frontend and website developer based in {SITE.location}. I build
              and look after websites for businesses, charities, events and online stores.
            </p>
            <p>
              What I enjoy most is the step from idea to something people can use. A good
              website is mostly made of small decisions done well: copy that&apos;s easy to
              scan, buttons where your thumb expects them, images that don&apos;t slow the page
              down, and an admin the owner can manage on their own.
            </p>
            <p>
              I pick the platform to fit the job: Shopify when you sell products, WordPress
              when your team needs to publish, a static build when speed and simplicity matter
              most, and React or Next.js when the site needs to behave like an application.
            </p>
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="/contact">Let&apos;s talk</Button>
            <Button href="/work" variant="secondary">
              View my work
            </Button>
          </div>
        </div>
        <div className="md:col-span-4 md:col-start-9 md:pt-4">
          <div className="relative aspect-[4/5] w-full max-w-[20rem] overflow-hidden rounded-md bg-surface">
            <Image
              src="/images/aditya.png"
              alt={`Portrait of ${SITE.name}`}
              fill
              priority
              sizes="(min-width: 768px) 20rem, 80vw"
              className="object-cover object-[50%_30%]"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="experience-title" className="border-t border-line">
        <div className="container-page py-16 md:py-24">
          <SectionHeading id="experience-title" title="Experience" />
          <ol className="border-t border-line">
            {EXPERIENCE.map((e) => (
              <li key={e.title} className="grid gap-2 border-b border-line py-8 md:grid-cols-12 md:gap-10">
                <p className="text-[0.95rem] text-muted md:col-span-3">{e.period}</p>
                <div className="md:col-span-8 md:col-start-5">
                  <h3 className="text-[1.1rem] font-semibold">{e.title}</h3>
                  <p className="text-muted">{e.org}</p>
                  <p className="mt-3 max-w-[62ch] leading-relaxed">{e.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="skills-title" className="border-t border-line bg-surface">
        <div className="container-page grid gap-10 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-4">
            <h2 id="skills-title" className="font-serif text-[clamp(1.8rem,3vw,2.4rem)] font-normal leading-tight tracking-[-0.01em]">
              Skills and tools
            </h2>
          </div>
          <dl className="md:col-span-8">
            {SKILLS.map((c) => (
              <div
                key={c.group}
                className="grid gap-1 border-b border-line-strong py-4 first:border-t sm:grid-cols-[11rem_1fr] sm:gap-6"
              >
                <dt className="text-muted">{c.group}</dt>
                <dd className="text-ink">{c.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
