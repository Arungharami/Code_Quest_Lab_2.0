"use client";
import { useState } from "react";
import { GLOSSARY } from "@/content/glossary/glossary";
import { MISSIONS } from "@/content/public-missions/missions";

export function GlossaryList() {
  const [q, setQ] = useState("");
  const [mission, setMission] = useState(0);
  const terms = GLOSSARY.filter(
    (t) => (!mission || t.mission === mission) && (t.term + " " + t.meaning).toLowerCase().includes(q.trim().toLowerCase()),
  );
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        <label className="block">
          <span className="font-semibold">Search</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} className="mt-1 block min-h-11 w-64 rounded-xl border-2 border-line bg-surface px-3" />
        </label>
        <label className="block">
          <span className="font-semibold">Mission</span>
          <select value={mission} onChange={(e) => setMission(Number(e.target.value))} className="mt-1 block min-h-11 rounded-xl border-2 border-line bg-surface px-2">
            <option value={0}>All missions</option>
            {MISSIONS.map((m) => (
              <option key={m.number} value={m.number}>
                {m.number}. {m.title}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p aria-live="polite" className="text-muted">
        {terms.length} term{terms.length === 1 ? "" : "s"}
      </p>
      {terms.length === 0 ? (
        <p className="rounded-2xl border-2 border-dashed border-line p-6 text-center">No words match. Try a shorter search.</p>
      ) : (
        <dl className="grid gap-3 sm:grid-cols-2">
          {terms.map((t) => (
            <div key={t.term} id={t.term.toLowerCase().replace(/[^a-z]+/g, "-").replace(/-$/, "")} className="scroll-mt-24 rounded-2xl border border-line bg-surface p-4">
              <dt className="font-display text-xl font-bold">{t.term}</dt>
              <dd className="mt-1">{t.meaning}</dd>
              <dd className="mt-1 text-sm text-muted">Example: {t.example}</dd>
              <dd className="mt-1 text-xs text-muted">Mission {t.mission}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
