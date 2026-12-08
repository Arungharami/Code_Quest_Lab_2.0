import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { ACTIVITIES } from "@/content/practice-activities/activities";
import { MISSIONS } from "@/content/public-missions/missions";

export const metadata = { title: "Contents", description: "All 40 activities and projects in Code Quest Lab Volume 01, with book pages and digital extensions." };

const front = [
  ["Title, copyright, welcome", "1–3"],
  ["Meet your guide: Byte", "4"],
  ["How to use this book", "5"],
  ["Learning passport", "6"],
];

export default function Contents() {
  return (
    <>
      <PageHeader crumbs={[{ href: "/book", label: "The book" }, { label: "Contents" }]} eyebrow="Curriculum overview" title="What's inside">
        Six missions with six activities each, four final projects, answer guidance and explorer resources. Each activity has a stable identifier and an optional digital extension.
      </PageHeader>
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6">
        <section aria-labelledby="front">
          <h2 id="front" className="text-2xl font-bold">
            Getting started
          </h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {front.map(([t, p]) => (
              <li key={t} className="flex justify-between rounded-xl border border-line bg-surface px-4 py-3">
                <span>{t}</span>
                <span className="text-muted">p. {p}</span>
              </li>
            ))}
          </ul>
        </section>
        {[...MISSIONS.map((m) => ({ key: m.slug, title: `Mission ${m.number}: ${m.title}`, sub: m.big, page: m.bookPage, acts: ACTIVITIES.filter((a) => a.mission === m.number) })), { key: "projects", title: "Final projects", sub: "Combine every skill", page: 79, acts: ACTIVITIES.filter((a) => a.kind === "project") }].map((g) => (
          <section key={g.key} aria-labelledby={`c-${g.key}`}>
            <h2 id={`c-${g.key}`} className="text-2xl font-bold">
              {g.title} <span className="text-base font-normal text-muted">· starts page {g.page} · {g.sub}</span>
            </h2>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-line">
              <table className="w-full min-w-[40rem] text-left">
                <thead className="bg-surface-2">
                  <tr>
                    <th className="p-3">#</th>
                    <th className="p-3">Activity</th>
                    <th className="p-3">Level</th>
                    <th className="p-3">Page</th>
                    <th className="p-3">Identifier</th>
                  </tr>
                </thead>
                <tbody>
                  {g.acts.map((a) => (
                    <tr key={a.id} className="border-t border-line bg-surface">
                      <td className="p-3 font-mono">{a.slug}</td>
                      <td className="p-3">
                        <Link href={`/activity/${a.slug}`} className="font-semibold underline-offset-4 hover:underline">
                          {a.title}
                        </Link>
                        <span className="block text-sm text-muted">{a.objective}</span>
                      </td>
                      <td className="p-3">{a.level}</td>
                      <td className="p-3">{a.bookPage}</td>
                      <td className="p-3 font-mono text-sm">{a.id}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
        <section aria-labelledby="back">
          <h2 id="back" className="text-2xl font-bold">
            At the back
          </h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {[
              ["Answer guidance", "87–100"],
              ["Technology glossary", "101"],
              ["Guide for grown-ups", "102"],
              ["My favorite discovery", "103"],
              ["Completion award", "104"],
            ].map(([t, p]) => (
              <li key={t} className="flex justify-between rounded-xl border border-line bg-surface px-4 py-3">
                <span>{t}</span>
                <span className="text-muted">p. {p}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
