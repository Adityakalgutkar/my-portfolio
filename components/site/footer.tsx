import Link from "next/link";
import { NAV, SITE } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-line">
      <div className="container-page grid gap-10 py-12 text-[0.95rem] md:grid-cols-12 md:py-14">
        <div className="md:col-span-5">
          <p className="font-semibold text-ink">{SITE.name}</p>
          <p className="mt-1 text-muted">Freelance web developer, {SITE.location}</p>
          <a href={`mailto:${SITE.email}`} className="text-link mt-4 inline-block">
            {SITE.email}
          </a>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <ul className="space-y-2">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted transition-colors hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="space-y-2 md:col-span-3">
          <li>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted transition-colors hover:text-ink">
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="text-muted transition-colors hover:text-ink">
              GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        </ul>
      </div>
      <div className="container-page">
        <p className="border-t border-line py-6 text-sm text-muted">
          © {new Date().getFullYear()} {SITE.name}
        </p>
      </div>
    </footer>
  );
}
