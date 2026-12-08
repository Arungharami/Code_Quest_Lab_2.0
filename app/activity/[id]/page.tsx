import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, Laptop } from "lucide-react";
import { ACTIVITIES } from "@/content/practice-activities/activities";
import { MISSIONS } from "@/content/public-missions/missions";
import { PageHeader } from "@/components/layout/PageHeader";
import { ButtonLink, Callout, Card, Pill } from "@/components/ui";
import { Byte } from "@/components/brand/Byte";

export const dynamicParams = false;
export function generateStaticParams() {
  return ACTIVITIES.map((a) => ({ id: a.slug }));
}

const find = (id: string) => ACTIVITIES.find((a) => a.slug === id);

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const a = find((await params).id);
  return a ? { title: `${a.kind === "project" ? "Project" : "Activity"} ${a.slug}: ${a.title}`, description: a.objective } : {};
}

export default async function ActivityPage({ params }: { params: Promise<{ id: string }> }) {
  const a = find((await params).id);
  if (!a) notFound();
  const m = a.mission ? MISSIONS[a.mission - 1] : undefined;
  const prev = ACTIVITIES[a.number - 2];
  const next = ACTIVITIES[a.number];
  return (
    <>
      <PageHeader
        crumbs={[m ? { href: `/missions/${m.slug}`, label: m.title } : { href: "/projects", label: "Final projects" }, { label: `${a.kind === "project" ? "Project" : "Activity"} ${a.slug}` }]}
        eyebrow={`${a.kind === "project" ? "Project" : "Activity"} ${a.slug} · ${a.id}`}
        title={a.title}
      >
        {a.objective}
      </PageHeader>
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <div className="flex items-start gap-4 rounded-2xl border border-line bg-surface p-5">
            <Byte size={72} expression="surprised" title="" />
            <div>
              <p className="font-display font-bold">Byte&apos;s mission</p>
              <p className="text-lg">{a.bytesMission}</p>
            </div>
          </div>
          <Card>
            <p className="flex items-center gap-2 font-display text-xl font-bold">
              <Laptop className="text-cyan-ink" aria-hidden /> Digital extension
            </p>
            <p className="mt-2 text-lg">{a.extension.label}</p>
            <ButtonLink href={a.extension.href} className="mt-4">
              Open the practice lab
            </ButtonLink>
            <p className="mt-3 text-sm text-muted">The practice lab uses new puzzles, so it won&apos;t give away the answers in your book.</p>
          </Card>
          <Callout title="Paper first" t="lime" icon={<BookOpen size={18} aria-hidden />}>
            The printed activity works completely without this website. Finish it with a pencil first, then come here if you want more practice.
          </Callout>
        </div>
        <aside>
          <Card>
            <h2 className="font-display text-lg font-bold">Activity details</h2>
            <dl className="mt-3 space-y-2">
              {[
                ["Identifier", a.id],
                ["Mission", m ? `${m.number}. ${m.title}` : "Final projects"],
                ["Book page", `Page ${a.bookPage}`],
                ["Level", a.level],
                ["Printed URL", `/activity/${a.slug}`],
                ["Content version", a.version],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-line pb-2 last:border-0">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-right font-semibold">{k === "Level" ? <Pill t="cyan">{v}</Pill> : v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm text-muted">Answers are in the back of the printed book. They are not published on this website.</p>
          </Card>
        </aside>
      </div>
      <nav aria-label="Other activities" className="mx-auto flex max-w-6xl justify-between gap-4 px-4 sm:px-6">
        {prev ? (
          <Link href={`/activity/${prev.slug}`} className="font-semibold text-cyan-ink underline-offset-4 hover:underline">
            ← {prev.slug}: {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/activity/${next.slug}`} className="font-semibold text-cyan-ink underline-offset-4 hover:underline">
            {next.slug}: {next.title} →
          </Link>
        )}
      </nav>
    </>
  );
}
