"use client";
import { useProgress } from "@/hooks/useProgress";
import { poweredCells } from "@/lib/progress";
import { MISSIONS } from "@/content/public-missions/missions";

export function PowerMeter({ compact = false }: { compact?: boolean }) {
  const cells = poweredCells(useProgress());
  const n = cells.filter(Boolean).length;
  if (compact)
    return (
      <span className="flex items-center gap-1">
        <span aria-hidden className="flex gap-1">
          {cells.map((on, i) => (
            <span key={i} className={`grid h-6 w-4 place-items-center rounded border-2 font-mono text-[0.6rem] font-bold ${on ? "border-lime-ink bg-lime text-navy" : "border-line text-muted"}`}>
              {on ? "✓" : i + 1}
            </span>
          ))}
        </span>
        <span className="sr-only">Learning passport: Lab Power {n} of 6</span>
      </span>
    );
  return (
    <div className="flex items-center gap-2">
      {!compact && <span className="font-display font-semibold">Lab Power</span>}
      <ol className="flex gap-1" aria-label={`Lab Power Meter: ${n} of 6 cells lit`}>
        {cells.map((on, i) => (
          <li
            key={i}
            title={`${MISSIONS[i]!.wing}: ${on ? "powered" : "not yet"}`}
            className={`grid place-items-center rounded border-2 font-mono font-bold ${compact ? "h-6 w-4 text-[0.6rem]" : "h-10 w-8 text-sm"} ${
              on ? "border-lime-ink bg-lime text-navy" : "border-line text-muted"
            }`}
          >
            <span aria-hidden>{on ? "✓" : i + 1}</span>
            <span className="sr-only">
              Cell {i + 1} {on ? "lit" : "not lit"}
            </span>
          </li>
        ))}
      </ol>
      {!compact && <span className="text-muted">{n}/6</span>}
    </div>
  );
}
