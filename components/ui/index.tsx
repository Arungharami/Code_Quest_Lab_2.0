import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
const base =
  "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-display font-semibold text-base transition-colors min-h-11 disabled:opacity-50 disabled:cursor-not-allowed";
const variants: Record<Variant, string> = {
  primary: "bg-cyan text-navy hover:bg-[#67e8f9]",
  secondary: "border-2 border-line bg-surface text-ink hover:border-cyan-ink",
  ghost: "text-ink hover:bg-surface-2",
};

export function ButtonLink({ variant = "primary", className = "", ...p }: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link {...p} className={`${base} ${variants[variant]} ${className}`} />;
}

export function Button({ variant = "primary", className = "", ...p }: ComponentProps<"button"> & { variant?: Variant }) {
  return <button type="button" {...p} className={`${base} ${variants[variant]} ${className}`} />;
}

export function Card({ children, className = "", as: Tag = "div" }: { children: ReactNode; className?: string; as?: "div" | "section" | "article" | "li" }) {
  return <Tag className={`rounded-2xl border border-line bg-surface p-5 sm:p-6 ${className}`}>{children}</Tag>;
}

const tone = {
  cyan: "border-cyan-ink text-cyan-ink",
  violet: "border-violet-ink text-violet-ink",
  lime: "border-lime-ink text-lime-ink",
  solar: "border-solar-ink text-solar-ink",
  muted: "border-line text-muted",
} as const;
export type Tone = keyof typeof tone;

export function Pill({ children, t = "muted" }: { children: ReactNode; t?: Tone }) {
  return <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-sm font-semibold ${tone[t]}`}>{children}</span>;
}

export function Callout({ title, children, t = "cyan", icon }: { title: string; children: ReactNode; t?: Tone; icon?: ReactNode }) {
  return (
    <div className={`rounded-2xl border-l-4 bg-surface-2 p-4 ${tone[t].split(" ")[0]}`} role="note">
      <p className={`flex items-center gap-2 font-display font-bold ${tone[t].split(" ")[1]}`}>
        {icon}
        {title}
      </p>
      <div className="mt-1 text-ink">{children}</div>
    </div>
  );
}

export function Section({ id, eyebrow, title, intro, children, className = "" }: { id?: string; eyebrow?: string; title: string; intro?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className={`mx-auto max-w-6xl px-4 py-14 sm:px-6 ${className}`}>
      {eyebrow && <p className="font-mono text-sm uppercase tracking-widest text-cyan-ink">{eyebrow}</p>}
      <h2 id={id ? `${id}-title` : undefined} className="mt-2 text-3xl font-bold sm:text-4xl">
        {title}
      </h2>
      {intro && <div className="mt-3 max-w-3xl text-lg text-muted">{intro}</div>}
      <div className="mt-8">{children}</div>
    </section>
  );
}
