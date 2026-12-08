import Link from "next/link";
import { BookOpen, FileText, HeartHandshake, Printer, ShieldCheck, Users } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata = { title: "Resources", description: "Printables, guides and curriculum resources for Code Quest Lab." };

const items = [
  { href: "/resources/printables", icon: Printer, t: "Printable worksheets", d: "Robot grid, invention plan, paper passport and command cards." },
  { href: "/parents", icon: HeartHandshake, t: "Parent guide", d: "Supporting screen-free coding and responsible AI at home." },
  { href: "/teachers", icon: Users, t: "Teacher center", d: "Curriculum map, outcomes, classroom ideas and a homeschool plan." },
  { href: "/book/contents", icon: FileText, t: "Activity index", d: "All 40 activities with pages, levels and identifiers." },
  { href: "/glossary", icon: BookOpen, t: "Glossary", d: "Kid-friendly technology words." },
  { href: "/privacy", icon: ShieldCheck, t: "Privacy and safety", d: "What we do and don't collect." },
];

export default function Resources() {
  return (
    <>
      <PageHeader crumbs={[{ label: "Resources" }]} eyebrow="Resource center" title="Resources for grown-ups">
        Everything here is free to use with the book. Answer keys and restricted teacher materials are not published online.
      </PageHeader>
      <ul className="mx-auto grid max-w-6xl gap-4 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="block h-full rounded-2xl border border-line bg-surface p-6 hover:border-cyan-ink">
              <i.icon className="text-cyan-ink" aria-hidden />
              <h2 className="mt-3 text-xl font-bold">{i.t}</h2>
              <p className="mt-1 text-muted">{i.d}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
