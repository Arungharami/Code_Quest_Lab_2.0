import Link from "next/link";
import { SITE } from "@/lib/site";

const cols = [
  { title: "Learn", links: [["/learn", "Dashboard"], ["/missions", "Mission map"], ["/playground", "Playground"], ["/projects", "Final projects"], ["/passport", "Passport"], ["/glossary", "Glossary"]] },
  { title: "The book", links: [["/book", "Overview"], ["/book/contents", "Contents"], ["/book/preview", "Sample pages"], ["/book/editions", "Editions"], ["/book/errata", "Errata"]] },
  { title: "Grown-ups", links: [["/parents", "Parents"], ["/teachers", "Teachers"], ["/resources", "Resources"], ["/resources/printables", "Printables"]] },
  { title: "About", links: [["/about", "About the author"], ["/privacy", "Privacy"], ["/accessibility", "Accessibility"], ["/help", "Help"]] },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <p className="font-display text-lg font-bold">Code Quest Lab</p>
          <p className="mt-2 text-muted">{SITE.tagline}</p>
          <p className="mt-4 text-sm text-muted">No accounts, no ads, no tracking. Progress stays on this device.</p>
        </div>
        {cols.map((c) => (
          <nav key={c.title} aria-label={`${c.title} links`}>
            <p className="font-display font-bold">{c.title}</p>
            <ul className="mt-3 space-y-2">
              {c.links.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-muted underline-offset-4 hover:text-ink hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-4 py-5 text-sm text-muted sm:px-6">
          © 2026 {SITE.author}. Code Quest Lab is a working series name; trademark clearance is pending. Website source:{" "}
          <a href={SITE.repo} className="underline underline-offset-4" rel="noopener noreferrer">
            GitHub
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
