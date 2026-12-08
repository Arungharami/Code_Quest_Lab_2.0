"use client";
import { useState } from "react";
import { Award, Coffee, Printer, Trash2 } from "lucide-react";
import { MISSIONS } from "@/content/public-missions/missions";
import { useProgress } from "@/hooks/useProgress";
import { missionComplete, poweredCells, reset, update } from "@/lib/progress";
import { Byte } from "@/components/brand/Byte";
import { Button } from "@/components/ui";
import { PowerMeter } from "./PowerMeter";

export function PassportView() {
  const s = useProgress();
  const cells = poweredCells(s);
  const n = cells.filter(Boolean).length;
  const [confirm, setConfirm] = useState(false);
  const [certName, setCertName] = useState("");
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-6 rounded-3xl border border-line bg-surface p-6">
        <Byte size={120} expression={n === 6 ? "proud" : n ? "happy" : "smile"} cells={cells} title={`Byte with ${n} of 6 power cells lit`} />
        <div>
          <p className="font-display text-2xl font-bold">Junior Code Explorer passport</p>
          <p className="text-muted">No name needed. This passport lives only in this browser.</p>
          <div className="mt-3">
            <PowerMeter />
          </div>
        </div>
      </div>

      <section aria-labelledby="badges-title">
        <h2 id="badges-title" className="text-2xl font-bold">
          Mission badges
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {MISSIONS.map((m) => {
            const ok = missionComplete(s, m.number);
            return (
              <li key={m.slug} className={`flex items-center gap-3 rounded-2xl border-2 p-4 ${ok ? "border-lime-ink bg-lime/10" : "border-dashed border-line"}`}>
                <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 ${ok ? "border-lime-ink bg-lime text-navy" : "border-line text-muted"}`}>
                  <Award aria-hidden />
                </span>
                <span>
                  <span className="block font-display font-bold">{m.badge}</span>
                  <span className="block text-sm text-muted">
                    Mission {m.number}: {m.title} · {ok ? "earned" : "not yet"}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      {Object.keys(s.reflections).length > 0 && (
        <section aria-labelledby="ref-title">
          <h2 id="ref-title" className="text-2xl font-bold">
            Your reflections
          </h2>
          <ul className="mt-3 space-y-2">
            {Object.entries(s.reflections)
              .filter(([, v]) => v.trim())
              .map(([k, v]) => (
                <li key={k} className="rounded-xl border border-line bg-surface p-3">
                  <p className="text-sm text-muted">Mission {k.slice(1)}</p>
                  <p>{v}</p>
                </li>
              ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="cert-title" className="rounded-2xl border border-line bg-surface p-5">
        <h2 id="cert-title" className="text-2xl font-bold">
          Completion award
        </h2>
        {n === 6 ? (
          <>
            <p className="text-muted">All six cells are lit! Print your award. You can type a first name or nickname for the printout. It is not saved.</p>
            <label className="mt-3 block">
              <span className="font-semibold">Name on the award (optional, not saved)</span>
              <input value={certName} onChange={(e) => setCertName(e.target.value.slice(0, 30))} className="mt-1 block min-h-11 w-72 rounded-xl border-2 border-line bg-bg px-3" autoComplete="off" />
            </label>
            <Button className="mt-3" onClick={() => window.print()}>
              <Printer size={18} aria-hidden /> Print award
            </Button>
            <div className="mt-6 rounded-2xl border-4 border-double border-lime-ink p-8 text-center print:block">
              <p className="font-mono uppercase tracking-widest">Code Quest Lab</p>
              <p className="mt-2 font-display text-3xl font-bold">Junior Code Explorer Award</p>
              <p className="mt-4 text-xl">{certName || "____________________"}</p>
              <p className="mt-4">restored all six wings of the lab by practising algorithms, debugging, data, AI, clear communication and invention.</p>
              <div className="mt-4 flex justify-center">
                <Byte size={90} expression="proud" cells={6} title="" />
              </div>
              <p className="mt-2 text-sm">A celebration of learning, not a professional qualification.</p>
            </div>
          </>
        ) : (
          <p className="text-muted">Light all six power cells to unlock a printable award. {6 - n} to go. Take your time!</p>
        )}
      </section>

      <section aria-labelledby="settings-title" className="rounded-2xl border border-line bg-surface p-5">
        <h2 id="settings-title" className="text-2xl font-bold">
          Your data and settings
        </h2>
        <label className="mt-3 flex min-h-11 items-center gap-3">
          <input type="checkbox" checked={s.focusBreaks} onChange={() => update((x) => ({ ...x, focusBreaks: !x.focusBreaks }))} className="h-5 w-5 accent-[#22d3ee]" />
          <Coffee size={18} aria-hidden /> Show gentle focus-break reminders on the learning dashboard
        </label>
        <p className="mt-3 text-muted">
          Stored on this device: which practice tasks you finished, which book missions you ticked, any reflections and this setting. Nothing else, and nothing is sent to a server.
        </p>
        {confirm ? (
          <div className="mt-3 flex flex-wrap items-center gap-2" role="alert">
            <span className="font-semibold">Delete all progress on this device? This cannot be undone.</span>
            <Button onClick={() => (reset(), setConfirm(false))}>Yes, delete everything</Button>
            <Button variant="secondary" onClick={() => setConfirm(false)}>
              Keep my progress
            </Button>
          </div>
        ) : (
          <Button variant="secondary" className="mt-3" onClick={() => setConfirm(true)}>
            <Trash2 size={18} aria-hidden /> Reset and delete progress
          </Button>
        )}
      </section>
    </div>
  );
}
