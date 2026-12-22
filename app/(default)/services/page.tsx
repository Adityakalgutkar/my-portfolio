import type { Metadata } from "next";
import { ContactCta, PageIntro, SectionHeading } from "@/components/site/ui";
import { FAQS, PROCESS, SERVICES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Frontend development, responsive websites, Figma to website, WordPress, Shopify and website maintenance by Aditya Kalgutkar.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro title="Services">
        <p>
          From a single landing page to a full website or store, and the care that keeps it
          running well afterwards. You work with one person from the first conversation to
          launch day and beyond.
        </p>
      </PageIntro>

      <section aria-label="What I offer" className="container-page pb-16 md:pb-24">
        <ul className="border-t border-line">
          {SERVICES.map((s) => (
            <li key={s.title} className="grid gap-3 border-b border-line py-8 md:grid-cols-12 md:gap-10 md:py-10">
              <h2 className="text-[1.25rem] font-semibold leading-snug md:col-span-4">{s.title}</h2>
              <div className="md:col-span-7 md:col-start-6">
                <p className="leading-relaxed">{s.body}</p>
                <p className="mt-3 text-[0.95rem] text-muted">{s.includes.join(" · ")}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="process-title" className="border-t border-line bg-surface">
        <div className="container-page py-16 md:py-24">
          <SectionHeading id="process-title" title="How I work" />
          <ol className="border-t border-line-strong">
            {PROCESS.map((step, i) => (
              <li key={step.title} className="grid gap-2 border-b border-line-strong py-6 md:grid-cols-12 md:gap-10 md:py-8">
                <p className="font-serif text-[1.6rem] leading-none text-muted md:col-span-1">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="text-[1.1rem] font-semibold md:col-span-4">{step.title}</h3>
                <p className="max-w-[60ch] leading-relaxed md:col-span-7">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="border-t border-line">
        <div className="container-page grid gap-10 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-4">
            <h2 id="faq-title" className="font-serif text-[clamp(1.8rem,3vw,2.4rem)] font-normal leading-tight tracking-[-0.01em]">
              Common questions
            </h2>
          </div>
          <div className="md:col-span-8">
            {FAQS.map((f) => (
              <details key={f.q} className="group border-b border-line first:border-t">
                <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 text-[1.05rem] font-medium text-ink">
                  {f.q}
                  <span aria-hidden className="faq-icon mt-0.5 text-xl leading-none text-muted transition-transform">
                    +
                  </span>
                </summary>
                <p className="max-w-[62ch] pb-6 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
