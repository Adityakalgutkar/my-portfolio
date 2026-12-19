import { FAQS } from "@/lib/data";

export default function Faq() {
  return (
    <section aria-labelledby="faq-title" className="border-t border-line">
      <div className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-12">
        <h2
          id="faq-title"
          className="semi-wide text-[clamp(1.9rem,3.6vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.025em] lg:col-span-4"
        >
          Questions clients ask first
        </h2>
        <div className="border-t border-ink lg:col-span-7 lg:col-start-6">
          {FAQS.map((f) => (
            <details key={f.q} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[1.1rem] font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden
                  className="relative h-3.5 w-3.5 shrink-0 before:absolute before:left-0 before:top-1/2 before:h-[1.5px] before:w-full before:bg-current after:absolute after:left-1/2 after:top-0 after:h-full after:w-[1.5px] after:-translate-x-1/2 after:bg-current after:transition-transform after:duration-300 group-open:after:scale-y-0"
                />
              </summary>
              <p className="max-w-[60ch] pb-6 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
