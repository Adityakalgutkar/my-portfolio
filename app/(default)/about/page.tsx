import type { Metadata } from "next";
import Image from "next/image";
import { ContactCta, SectionHeading } from "@/components/site/ui";
import { CAPABILITIES, PRINCIPLES, SITE } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: `${SITE.name} is a freelance web developer in ${SITE.location} building websites, online stores and redesigns.`,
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
              I&apos;m Aditya, a freelance web developer based in {SITE.location}. I work with
              businesses, charities and online stores on new websites, redesigns and the
              ongoing care that keeps a site fast, secure and up to date.
            </p>
            <p>
              Most of my work sits where design meets code: taking a brief, a brand or just a
              clear goal and turning it into a site that&apos;s easy to use and easy to run. I
              choose the platform to fit the job: Shopify when you sell products, WordPress
              when your team needs to publish, and React or Next.js when the site needs to
              behave like an application.
            </p>
            <p>
              {SITE.available
                ? "I'm currently taking on new projects, from single landing pages to full builds and ongoing maintenance."
                : "I'm fully booked at the moment, but happy to talk about projects starting later."}
            </p>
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

      <section aria-labelledby="principles-title" className="border-t border-line">
        <div className="container-page py-16 md:py-24">
          <SectionHeading id="principles-title" title="How I work" />
          <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {PRINCIPLES.map((p) => (
              <li key={p.title} className="border-t border-line pt-5">
                <h3 className="text-[1.05rem] font-semibold">{p.title}</h3>
                <p className="mt-2 text-[0.98rem] leading-relaxed">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="tools-title" className="border-t border-line">
        <div className="container-page grid gap-10 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-4">
            <h2 id="tools-title" className="font-serif text-[clamp(1.8rem,3vw,2.4rem)] font-normal leading-tight tracking-[-0.01em]">
              Tools I use
            </h2>
          </div>
          <dl className="md:col-span-8">
            {CAPABILITIES.map((c) => (
              <div key={c.group} className="grid gap-1 border-b border-line py-4 first:border-t sm:grid-cols-[10rem_1fr] sm:gap-6">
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
