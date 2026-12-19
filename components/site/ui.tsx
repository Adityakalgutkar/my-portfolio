import Link from "next/link";
import type { ReactNode } from "react";

/** Page title block used at the top of every inner page. */
export function PageIntro({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="container-page pb-12 pt-14 md:pb-16 md:pt-24">
      <h1 className="max-w-[20ch] font-serif text-[clamp(2.4rem,5vw,3.75rem)] font-normal leading-[1.08] tracking-[-0.015em]">
        {title}
      </h1>
      {children && (
        <div className="mt-6 max-w-[58ch] text-[1.15rem] leading-relaxed text-body md:text-[1.2rem]">{children}</div>
      )}
    </div>
  );
}

/** Section heading with an optional link on the right. */
export function SectionHeading({
  title,
  link,
  id,
}: {
  title: string;
  link?: { href: string; label: string };
  id?: string;
}) {
  return (
    <div className="mb-10 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 md:mb-12">
      <h2 id={id} className="font-serif text-[clamp(1.8rem,3vw,2.4rem)] font-normal leading-tight tracking-[-0.01em]">
        {title}
      </h2>
      {link && <ArrowLink href={link.href}>{link.label}</ArrowLink>}
    </div>
  );
}

export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-1.5 text-[0.95rem] font-medium text-ink">
      <span className="underline decoration-line-strong decoration-1 underline-offset-[5px] transition-colors group-hover:decoration-ink">
        {children}
      </span>
      <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
        →
      </span>
    </Link>
  );
}

export function Button({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
}) {
  const base =
    "inline-flex h-12 items-center justify-center rounded-md px-6 text-[0.95rem] font-medium transition-colors";
  const styles =
    variant === "primary"
      ? "bg-ink text-bg hover:bg-accent"
      : "border border-line-strong text-ink hover:border-ink";
  const external = /^(https?:|mailto:)/.test(href);
  return external ? (
    <a href={href} className={`${base} ${styles}`}>
      {children}
    </a>
  ) : (
    <Link href={href} className={`${base} ${styles}`}>
      {children}
    </Link>
  );
}

/** Closing call to action used at the bottom of most pages. */
export function ContactCta() {
  return (
    <section aria-labelledby="cta-title" className="border-t border-line bg-surface">
      <div className="container-page grid gap-8 py-16 md:grid-cols-12 md:items-end md:py-20">
        <div className="md:col-span-8">
          <h2 id="cta-title" className="font-serif text-[clamp(1.9rem,3.4vw,2.6rem)] font-normal leading-tight tracking-[-0.01em]">
            Have a project in mind?
          </h2>
          <p className="mt-3 max-w-[52ch] text-body">
            Tell me what you&apos;re building and when you need it. I&apos;ll reply within a day
            with questions, a rough timeline and a quote.
          </p>
        </div>
        <div className="md:col-span-4 md:text-right">
          <Button href="/contact">Start a project</Button>
        </div>
      </div>
    </section>
  );
}
