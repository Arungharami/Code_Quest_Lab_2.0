"use client";
import Link from "next/link";
import { CheckCircle2, Circle } from "lucide-react";
import type { Mission } from "@/types";
import { useProgress } from "@/hooks/useProgress";
import { missionComplete, setReflection, toggleBookMission, update } from "@/lib/progress";
import { ButtonLink } from "@/components/ui";

export function MissionProgress({ mission }: { mission: Mission }) {
  const s = useProgress();
  const done = missionComplete(s, mission.number);
  const count = mission.practice.filter((t) => s.practice.includes(t.id)).length;
  const key = `m${mission.number}`;
  return (
    <div className="space-y-4">
      <div className={`rounded-2xl border-2 p-5 ${done ? "border-lime-ink" : "border-line"} bg-surface`}>
        <p className="font-display text-xl font-bold" aria-live="polite">
          {done ? `Power cell ${mission.number} is restored!` : `Power cell ${mission.number} is offline`}
        </p>
        <p className="mt-1 text-muted">
          Finish any {mission.needed} of these in the {mission.playground.name} ({count} done), or tick the box when you finish the mission in your book.
        </p>
        <ul className="mt-3 space-y-2">
          {mission.practice.map((t) => {
            const ok = s.practice.includes(t.id);
            return (
              <li key={t.id} className="flex items-center gap-2">
                {ok ? <CheckCircle2 className="text-lime-ink" size={20} aria-hidden /> : <Circle className="text-muted" size={20} aria-hidden />}
                <span>
                  {t.label}
                  <span className="sr-only">{ok ? " (done)" : " (not yet)"}</span>
                </span>
              </li>
            );
          })}
        </ul>
        <label className="mt-4 flex min-h-11 items-center gap-3 rounded-xl border border-line px-3">
          <input type="checkbox" checked={s.bookMissions.includes(mission.number)} onChange={() => update((x) => toggleBookMission(x, mission.number))} className="h-5 w-5 accent-[#a3e635]" />
          I finished Mission {mission.number} in my book (screen-free counts!)
        </label>
        <ButtonLink href={mission.playground.href} className="mt-4">
          Open the {mission.playground.name}
        </ButtonLink>
      </div>
      <div className="rounded-2xl border border-line bg-surface p-5">
        <label htmlFor={`reflect-${key}`} className="font-display text-lg font-bold">
          Reflect (optional)
        </label>
        <p className="text-sm text-muted">What did you learn? What was tricky? Saved only on this device. Please don&apos;t write your name or other personal details.</p>
        <textarea
          id={`reflect-${key}`}
          rows={3}
          value={s.reflections[key] ?? ""}
          onChange={(e) => update((x) => setReflection(x, key, e.target.value))}
          className="mt-2 w-full rounded-xl border-2 border-line bg-bg p-3"
          maxLength={500}
        />
        <p className="mt-1 text-sm text-muted">
          You can delete everything on the <Link href="/passport" className="underline">passport page</Link>.
        </p>
      </div>
    </div>
  );
}
