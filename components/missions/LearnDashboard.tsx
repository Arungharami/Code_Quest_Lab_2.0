"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Coffee } from "lucide-react";
import { MISSIONS } from "@/content/public-missions/missions";
import { useProgress } from "@/hooks/useProgress";
import { missionComplete } from "@/lib/progress";
import { Byte } from "@/components/brand/Byte";
import { ButtonLink } from "@/components/ui";
import { PowerMeter } from "./PowerMeter";

export function LearnDashboard() {
  const s = useProgress();
  const next = MISSIONS.find((m) => !missionComplete(s, m.number));
  const total = MISSIONS.filter((m) => missionComplete(s, m.number)).length;
  const [breakDue, setBreakDue] = useState(false);
  useEffect(() => {
    if (!s.focusBreaks) return;
    const t = setTimeout(() => setBreakDue(true), 20 * 60 * 1000);
    return () => clearTimeout(t);
  }, [s.focusBreaks]);
  return (
    <div className="space-y-8">
      <div className="grid gap-6 rounded-3xl border border-line bg-surface p-6 md:grid-cols-[auto_1fr]">
        <Byte size={130} expression={total === 6 ? "proud" : "happy"} pose="wave" cells={total} title={`Byte with ${total} power cells lit`} />
        <div>
          <p className="font-display text-2xl font-bold">{total === 0 ? "Welcome, Junior Code Explorer!" : total === 6 ? "The whole lab is powered. Amazing work!" : `${total} of 6 wings restored. Nice and steady!`}</p>
          <div className="mt-3">
            <PowerMeter />
          </div>
          {next ? (
            <div className="mt-4">
              <p className="text-muted">Suggested next stop (go at your own pace):</p>
              <ButtonLink href={`/missions/${next.slug}`} className="mt-2">
                Mission {next.number}: {next.title}
              </ButtonLink>
            </div>
          ) : (
            <ButtonLink href="/projects" className="mt-4">
              Try a final project
            </ButtonLink>
          )}
        </div>
      </div>
      {breakDue && (
        <div role="status" className="flex flex-wrap items-center gap-3 rounded-2xl border-2 border-cyan-ink bg-surface p-4">
          <Coffee className="text-cyan-ink" aria-hidden />
          <p className="flex-1">You&apos;ve been exploring for a while. How about a stretch, a drink of water, or a look out of the window?</p>
          <button type="button" className="min-h-11 rounded-xl border border-line px-3 font-semibold" onClick={() => setBreakDue(false)}>
            Thanks, Byte
          </button>
        </div>
      )}
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {MISSIONS.map((m) => {
          const ok = missionComplete(s, m.number);
          const n = m.practice.filter((t) => s.practice.includes(t.id)).length;
          return (
            <li key={m.slug} className={`rounded-2xl border-2 p-4 ${ok ? "border-lime-ink" : "border-line"} bg-surface`}>
              <p className="font-mono text-xs uppercase tracking-widest text-muted">Mission {m.number}</p>
              <p className="font-display text-lg font-bold">{m.title}</p>
              <p className="text-sm text-muted">{ok ? "Power cell restored ✓" : `${n} practice task${n === 1 ? "" : "s"} done`}</p>
              <div className="mt-3 flex flex-wrap gap-2 text-sm font-semibold">
                <Link href={`/missions/${m.slug}`} className="text-cyan-ink underline underline-offset-4">
                  Mission page
                </Link>
                <Link href={m.playground.href} className="text-cyan-ink underline underline-offset-4">
                  {m.playground.name}
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
