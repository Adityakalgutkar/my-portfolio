import type { Metadata } from "next";
import { ContactCta, PageIntro, SectionHeading } from "@/components/site/ui";
import { FAQS, PROCESS, SERVICES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom websites, WordPress and WooCommerce, Shopify, React and Next.js, redesigns, and ongoing care by Aditya Kalgutkar.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro title="Services">
        <p>
          New websites, online stores, redesigns and the ongoing care that keeps them running
          well. You work with one person from the first conversation to launch day and after.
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
          <SectionHeading id="process-title" title="How a project runs" />
          <ol className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((step, i) => (
              <li key={step.title} className="border-t border-line-strong pt-5">
                <p className="text-sm text-muted">Step {i + 1}</p>
                <h3 className="mt-1 text-[1.05rem] font-semibold">{step.title}</h3>
                <p className="mt-2 text-[0.98rem] leading-relaxed">{step.body}</p>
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
