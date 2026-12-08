"use client";
import Link from "next/link";
import { MISSIONS } from "@/content/public-missions/missions";
import { useProgress } from "@/hooks/useProgress";
import { missionComplete } from "@/lib/progress";
import { MissionScene } from "./MissionScene";

export function MissionMap({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const s = useProgress();
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Six laboratory wings">
      {MISSIONS.map((m) => {
        const done = missionComplete(s, m.number);
        return (
          <li key={m.slug} className="group relative">
            <Link
              href={`/missions/${m.slug}`}
              className={`block overflow-hidden rounded-2xl border-2 bg-surface transition-colors hover:border-cyan-ink ${done ? "border-lime-ink" : "border-line"}`}
            >
              <MissionScene mission={m.number} lit={done} className="block h-auto w-full" />
              <div className="p-4">
                <p className="font-mono text-xs uppercase tracking-widest text-muted">
                  Wing {m.number} · {m.wing}
                </p>
                <H className="mt-1 text-xl font-bold">{m.title}</H>
                <p className="mt-1 text-muted">{m.big}</p>
                <p className={`mt-3 inline-flex items-center gap-2 text-sm font-semibold ${done ? "text-lime-ink" : "text-muted"}`}>
                  <span aria-hidden className={`inline-block h-3 w-3 rounded-sm border-2 ${done ? "border-lime-ink bg-lime" : "border-line"}`} />
                  {done ? `Power cell ${m.number} restored` : `Power cell ${m.number} offline`}
                </p>
              </div>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
