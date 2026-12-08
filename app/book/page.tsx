import Link from "next/link";
import { BookOpen, Check, ListChecks, Printer, ScrollText } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { BookMockup } from "@/components/book/BookMockup";
import { ButtonLink, Card, Section } from "@/components/ui";
import { MISSIONS } from "@/content/public-missions/missions";

export const metadata = { title: "The book", description: "Code Quest Lab Volume 01: AI & Coding Adventure Workbook for Kids. 104 pages, 40 screen-free challenges, ages 8–12." };

export default function Book() {
  return (
    <>
      <PageHeader crumbs={[{ label: "The book" }]} eyebrow="Volume 01" title="AI & Coding Adventure Workbook for Kids">
        40 screen-free STEM challenges, robot missions, coding puzzles and artificial intelligence activities for ages 8–12. By Arun Kumar Gharami.
      </PageHeader>
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-10 sm:px-6 md:grid-cols-[auto_1fr]">
        <BookMockup />
        <div className="space-y-5 text-lg">
          <p>A storm has knocked out Code Quest Lab, and Byte the robot needs your help! With a pencil and your imagination, explore six missions that introduce algorithms, loops, debugging, data, machine learning, responsible AI and engineering design.</p>
          <ul className="space-y-2">
            {[
              "36 mission activities and 4 final projects",
              "Story-driven missions with Byte, the literal-minded lab robot",
              "Learning passport, Lab Power Meter and completion award",
              "Answer guidance at the back of the book",
              "No computer or AI account required",
            ].map((t) => (
              <li key={t} className="flex gap-2">
                <Check className="mt-1 shrink-0 text-lime-ink" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/book/preview">
              <BookOpen size={18} aria-hidden /> Look inside
            </ButtonLink>
            <ButtonLink href="/book/contents" variant="secondary">
              <ListChecks size={18} aria-hidden /> Contents
            </ButtonLink>
          </div>
          <p className="rounded-xl border border-line bg-surface p-4 text-base text-muted">Publication status: in production. The book is not on sale yet. A verified purchase link will be added when it is published.</p>
        </div>
      </div>
      <Section title="Six missions">
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {MISSIONS.map((m) => (
            <li key={m.slug} className="rounded-2xl border border-line bg-surface p-4">
              <p className="font-mono text-sm text-cyan-ink">
                Mission {m.number} · page {m.bookPage}
              </p>
              <p className="font-display text-lg font-bold">{m.title}</p>
              <p className="text-muted">{m.big}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section title="More about the book">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { href: "/book/editions", icon: Printer, t: "Editions", d: "Black-and-white paperback and a proposed full-colour edition." },
            { href: "/book/errata", icon: ScrollText, t: "Errata", d: "Corrections and changes between drafts and editions." },
            { href: "/teachers", icon: ListChecks, t: "Curriculum map", d: "Learning outcomes for every mission." },
          ].map((c) => (
            <Link key={c.href} href={c.href}>
              <Card className="h-full hover:border-cyan-ink">
                <c.icon className="text-cyan-ink" aria-hidden />
                <p className="mt-2 font-display text-xl font-bold">{c.t}</p>
                <p className="text-muted">{c.d}</p>
              </Card>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
