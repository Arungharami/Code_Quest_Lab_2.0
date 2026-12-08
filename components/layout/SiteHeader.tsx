"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV } from "@/lib/site";
import { Byte } from "@/components/brand/Byte";
import { ThemeToggle } from "./ThemeToggle";
import { PowerMeter } from "@/components/missions/PowerMeter";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur supports-[backdrop-filter]:bg-bg/80">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2 sm:px-6">
        <Link href="/" className="flex items-center gap-2 rounded-lg py-1 pr-2" aria-label="Code Quest Lab home">
          <Byte size={34} expression="happy" title="" />
          <span className="font-display text-lg font-bold leading-none">
            Code Quest <span className="text-cyan-ink">Lab</span>
          </span>
        </Link>
        <nav aria-label="Main" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((n) => {
              const active = pathname === n.href || pathname.startsWith(n.href + "/");
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-lg px-3 py-2 font-display font-medium hover:bg-surface-2 ${active ? "text-cyan-ink underline decoration-2 underline-offset-8" : ""}`}
                  >
                    {n.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2 lg:ml-2">
          <Link href="/passport" className="hidden rounded-lg px-2 py-1 sm:block">
            <PowerMeter compact />
          </Link>
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Main mobile" className="border-t border-line bg-bg lg:hidden">
          <ul className="mx-auto grid max-w-6xl gap-1 px-4 py-3">
            {[...NAV, { href: "/learn", label: "Learning dashboard" }, { href: "/glossary", label: "Glossary" }, { href: "/help", label: "Help" }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="block rounded-lg px-3 py-3 font-display text-lg hover:bg-surface-2">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
