import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-1">
        <li>
          <Link href="/" className="underline-offset-4 hover:underline">
            Home
          </Link>
        </li>
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1">
            <ChevronRight size={14} aria-hidden />
            {it.href && i < items.length - 1 ? (
              <Link href={it.href} className="underline-offset-4 hover:underline">
                {it.label}
              </Link>
            ) : (
              <span aria-current="page">{it.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeader({ crumbs, eyebrow, title, children, aside }: { crumbs: { href?: string; label: string }[]; eyebrow?: string; title: string; children?: ReactNode; aside?: ReactNode }) {
  return (
    <div className="grid-bg border-b border-line">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 pb-10 pt-6 sm:px-6 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <Breadcrumbs items={crumbs} />
          {eyebrow && <p className="mt-6 font-mono text-sm uppercase tracking-widest text-cyan-ink">{eyebrow}</p>}
          <h1 className="mt-2 text-4xl font-bold sm:text-5xl">{title}</h1>
          {children && <div className="mt-4 max-w-3xl text-lg text-muted">{children}</div>}
        </div>
        {aside && <div className="justify-self-start md:justify-self-end">{aside}</div>}
      </div>
    </div>
  );
}
