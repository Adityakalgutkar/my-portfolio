import Image from "next/image";
import { CAPABILITIES, PRINCIPLES, SITE } from "@/lib/data";

export default function About() {
  return (
    <>
      <section id="about" aria-labelledby="about-title" className="wrap py-20 md:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-md bg-paper-2">
              <Image
                src="/images/aditya.png"
                alt="Portrait of Aditya Kalgutkar"
                fill
                sizes="(min-width: 1024px) 28vw, (min-width: 640px) 384px, 100vw"
                className="object-cover object-[50%_30%]"
              />
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <h2
              id="about-title"
              className="semi-wide balance text-[clamp(1.9rem,3.6vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.025em]"
            >
              I&apos;m Aditya. I look after the parts of a website most people
              never notice, until they go wrong.
            </h2>
            <div className="mt-8 max-w-[62ch] space-y-5 text-[1.075rem] leading-[1.7] text-ink/80">
              <p>
                I&apos;m a freelance web developer based in {SITE.location},
                working with businesses on new sites, online stores and
                redesigns. Most of my work sits where design meets code: taking
                a layout, a brand or just a clear goal and turning it into
                something fast, accessible and easy to run.
              </p>
              <p>
                I start with what the site needs to do for your business, then
                choose the platform to fit — Shopify when you sell products,
                WordPress when your team needs to publish, React or Next.js when
                it needs to behave like an application. Problems get broken
                down, solved in the open, and explained in plain language.
              </p>
              <p>
                {SITE.available
                  ? "I'm currently taking on new freelance projects, from single landing pages to full builds and ongoing maintenance."
                  : "I'm fully booked at the moment, but happy to talk about projects starting later."}
              </p>
            </div>

            <div className="mt-14">
              <h3 className="mb-5 font-semibold">What I work with</h3>
              <dl className="border-t border-ink">
                {CAPABILITIES.map((c) => (
                  <div
                    key={c.group}
                    className="grid gap-1 border-b border-line py-4 sm:grid-cols-[10rem_1fr] sm:gap-6"
                  >
                    <dt className="text-muted">{c.group}</dt>
                    <dd className="semi-wide font-semibold tracking-[-0.01em]">
                      {c.items.join(" / ")}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="principles-title" className="border-t border-line">
        <div className="wrap py-20 md:py-28">
          <h2
            id="principles-title"
            className="semi-wide mb-12 max-w-[20ch] text-[clamp(1.9rem,3.6vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.025em] md:mb-16"
          >
            What working together looks like
          </h2>
          <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {PRINCIPLES.map((p) => (
              <li key={p.title} className="border-t border-ink pt-5">
                <h3 className="mb-2.5 text-lg font-semibold leading-snug">{p.title}</h3>
                <p className="leading-relaxed text-muted">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
