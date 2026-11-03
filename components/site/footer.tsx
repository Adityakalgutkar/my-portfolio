import { NAV, SITE } from "@/lib/data";
import { Wordmark } from "@/components/site/nav";

export default function Footer() {
  return (
    <footer className="bg-ink text-on-ink">
      <div className="wrap flex flex-col gap-8 border-t border-on-ink/15 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <Wordmark />
          <span className="text-sm text-on-ink-muted">
            © {new Date().getFullYear()} {SITE.name}
          </span>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-7 gap-y-2 text-sm text-on-ink/80">
            {NAV.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="link-draw pb-0.5">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="/chess" className="link-draw pb-0.5">
                Chess
              </a>
            </li>
            <li>
              <a href="#top" className="link-draw pb-0.5">
                Back to top
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
