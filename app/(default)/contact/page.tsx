import type { Metadata } from "next";
import ContactForm from "@/components/site/contact-form";
import { PageIntro } from "@/components/site/ui";
import { SITE } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: `Start a project with ${SITE.name}. Send a short brief and get a reply within a day.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageIntro title="Start a project">
        <p>
          Tell me a little about what you need. I&apos;ll reply within a day with any
          questions, a rough timeline and a quote.
        </p>
      </PageIntro>

      <div className="container-page grid gap-14 pb-20 md:grid-cols-12 md:pb-28">
        <div className="md:col-span-7">
          <ContactForm />
        </div>

        <aside className="space-y-8 text-[0.98rem] md:col-span-4 md:col-start-9">
          <div>
            <h2 className="text-sm font-normal text-muted">Email</h2>
            <a href={`mailto:${SITE.email}`} className="text-link mt-1 inline-block break-all">
              {SITE.email}
            </a>
          </div>
          <div>
            <h2 className="text-sm font-normal text-muted">Elsewhere</h2>
            <ul className="mt-1 space-y-1">
              <li>
                <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="text-link">
                  LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="text-link">
                  GitHub<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-normal text-muted">Availability</h2>
            <p className="mt-1 text-ink">
              {SITE.available ? "Taking on new projects" : "Fully booked for now"}
            </p>
            <p className="text-muted">Based in {SITE.location}, working with clients anywhere.</p>
          </div>
        </aside>
      </div>
    </>
  );
}
