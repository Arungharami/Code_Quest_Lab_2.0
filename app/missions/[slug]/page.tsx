import Link from "next/link";
import { notFound } from "next/navigation";
import { MISSIONS, missionBySlug } from "@/content/public-missions/missions";
import { ACTIVITIES } from "@/content/practice-activities/activities";
import { PageHeader } from "@/components/layout/PageHeader";
import { MissionScene } from "@/components/missions/MissionScene";
import { MissionProgress } from "@/components/missions/MissionProgress";
import { Pill } from "@/components/ui";

export const dynamicParams = false;
export function generateStaticParams() {
  return MISSIONS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const m = missionBySlug((await params).slug);
  return m ? { title: `Mission ${m.number}: ${m.title}`, description: `${m.big}. ${m.story}` } : {};
}

export default async function MissionPage({ params }: { params: Promise<{ slug: string }> }) {
  const m = missionBySlug((await params).slug);
  if (!m) notFound();
  const acts = ACTIVITIES.filter((a) => a.mission === m.number);
  const prev = MISSIONS[m.number - 2];
  const next = MISSIONS[m.number];
  return (
    <>
      <PageHeader crumbs={[{ href: "/missions", label: "Missions" }, { label: m.title }]} eyebrow={`Mission ${m.number} · ${m.wing}`} title={m.title}>
        {m.big}
      </PageHeader>
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-8">
          <MissionScene mission={m.number} lit className="h-auto w-full rounded-2xl" />
          <p className="text-xl">{m.story}</p>
          <div>
            <h2 className="text-2xl font-bold">New words</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {m.concepts.map((c) => (
                <li key={c}>
                  <Link href={`/glossary#${c.replace(/\s+/g, "-")}`} className="inline-block rounded-full border border-line px-3 py-1 hover:border-cyan-ink">
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold">In the book (starts on page {m.bookPage})</h2>
            <ol className="mt-3 divide-y divide-line rounded-2xl border border-line bg-surface">
              {acts.map((a) => (
                <li key={a.id}>
                  <Link href={`/activity/${a.slug}`} className="flex flex-wrap items-center gap-3 p-4 hover:bg-surface-2">
                    <span className="font-mono text-cyan-ink">{a.slug}</span>
                    <span className="font-semibold">{a.title}</span>
                    <span className="ml-auto flex items-center gap-2 text-sm text-muted">
                      <Pill>{a.level}</Pill> p. {a.bookPage}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <aside>
          <MissionProgress mission={m} />
        </aside>
      </div>
      <nav aria-label="Other missions" className="mx-auto flex max-w-6xl justify-between gap-4 px-4 sm:px-6">
        {prev ? (
          <Link href={`/missions/${prev.slug}`} className="font-semibold text-cyan-ink underline-offset-4 hover:underline">
            ← Mission {prev.number}: {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/missions/${next.slug}`} className="font-semibold text-cyan-ink underline-offset-4 hover:underline">
            Mission {next.number}: {next.title} →
          </Link>
        )}
      </nav>
    </>
  );
}
