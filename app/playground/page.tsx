import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { MissionScene } from "@/components/missions/MissionScene";
import { LABS } from "@/content/labs";

export const metadata = { title: "Playground", description: "Six interactive practice labs that match the Code Quest Lab curriculum." };

export default function Playground() {
  return (
    <>
      <PageHeader crumbs={[{ label: "Playground" }]} eyebrow="Practice center" title="The Playground">
        Six labs, one for each mission. Everything runs in your browser, works without an account, and saves progress only on this device.
      </PageHeader>
      <ul className="mx-auto grid max-w-6xl gap-4 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        {LABS.map((l) => (
          <li key={l.slug}>
            <Link href={`/playground/${l.slug}`} className="block h-full overflow-hidden rounded-2xl border-2 border-line bg-surface hover:border-cyan-ink">
              <MissionScene mission={l.mission} className="block h-auto w-full" />
              <div className="p-4">
                <p className="font-mono text-xs uppercase tracking-widest text-muted">
                  Mission {l.mission} · {l.concept}
                </p>
                <h2 className="mt-1 text-xl font-bold">{l.name}</h2>
                <p className="mt-1 text-muted">{l.blurb}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
