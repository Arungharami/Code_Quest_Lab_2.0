"use client";
import { useEffect, useState } from "react";
import { countOn, decodeRows, describeRule, encodeRows, extend, findRules, groupBy, missingReport, type PixelGrid, predictionRange, runLength, summarize } from "@/engines/data-engine";
import { completeTask, update } from "@/lib/progress";
import { Button, Callout } from "@/components/ui";
import { Tabs } from "./Tabs";

const done = (id: string) => update((s) => completeTask(s, id));

export function DataLab() {
  return (
    <Tabs
      label="Data experiments"
      tabs={[
        { id: "pattern", label: "Pattern finder", content: <PatternFinder /> },
        { id: "sort", label: "Sort space objects", content: <Sorter /> },
        { id: "chart", label: "Data collector", content: <BarChart /> },
        { id: "pixel", label: "Pixel code", content: <PixelLab /> },
        { id: "missing", label: "Missing data", content: <MissingData /> },
        { id: "predict", label: "Prediction", content: <Prediction /> },
      ]}
    />
  );
}

const PUZZLES: (string | number)[][] = [
  ["▲", "●", "●", "▲", "●", "●"],
  [3, 7, 11, 15],
  [1, 3, 4, 6, 7],
  [20, 17, 14, 11],
];

function PatternFinder() {
  const [i, setI] = useState(0);
  const [guess, setGuess] = useState("");
  const [checked, setChecked] = useState<null | boolean>(null);
  const seq = PUZZLES[i]!;
  const rules = findRules(seq);
  const answer = rules[0] ? extend(seq, rules[0], 2) : [];
  const check = () => {
    const parts = guess.split(/[\s,]+/).filter(Boolean);
    const ok = parts.length === 2 && parts.every((p, k) => String(answer[k]) === p);
    setChecked(ok);
    if (ok) done("data:pattern");
  };
  return (
    <div className="space-y-4">
      <p className="text-lg">The observatory flashes a signal. Find the rule and type the next two items.</p>
      <p className="font-mono text-3xl tracking-widest" aria-label={`Sequence: ${seq.join(", ")}, then two blanks`}>
        {seq.join("  ")} <span className="text-muted">_ _</span>
      </p>
      <label className="block">
        <span className="font-semibold">Next two (separate with a space)</span>
        <input value={guess} onChange={(e) => (setGuess(e.target.value), setChecked(null))} className="mt-1 block min-h-11 w-60 rounded-xl border-2 border-line bg-surface px-3 font-mono" />
      </label>
      {typeof seq[0] === "string" && (
        <p className="text-sm text-muted">
          Tip: copy the shapes{" "}
          {[...new Set(seq)].map((s) => (
            <button key={String(s)} type="button" className="mx-1 rounded border border-line px-2 font-mono" onClick={() => setGuess((g) => (g ? g + " " : "") + s)} aria-label={`add ${s}`}>
              {s}
            </button>
          ))}
        </p>
      )}
      <div className="flex gap-2">
        <Button onClick={check}>Check</Button>
        <Button variant="secondary" onClick={() => (setI((i + 1) % PUZZLES.length), setGuess(""), setChecked(null))}>
          New signal
        </Button>
      </div>
      <div aria-live="polite">
        {checked === true && (
          <Callout title="Pattern cracked!" t="lime">
            Rule: {rules.map(describeRule).join(" — or — ")}. Knowing the rule lets you predict what comes next.
          </Callout>
        )}
        {checked === false && <p className="font-semibold text-solar-ink">Not yet. Look at how each item changes from the one before it.</p>}
      </div>
      <p className="text-sm text-muted">Did you know? A short sequence can fit more than one rule. That is why scientists collect more data before they are sure.</p>
    </div>
  );
}

type Obj = { id: string; shape: "circle" | "triangle" | "square"; surface: "smooth" | "rough"; size: "small" | "large" };
const OBJECTS: Obj[] = [
  { id: "P", shape: "circle", surface: "rough", size: "large" },
  { id: "Q", shape: "square", surface: "smooth", size: "small" },
  { id: "R", shape: "triangle", surface: "smooth", size: "large" },
  { id: "S", shape: "circle", surface: "smooth", size: "small" },
  { id: "T", shape: "square", surface: "rough", size: "large" },
  { id: "U", shape: "triangle", surface: "rough", size: "small" },
  { id: "V", shape: "circle", surface: "smooth", size: "large" },
];

function ShapeIcon({ o }: { o: Obj }) {
  const s = o.size === "large" ? 36 : 24;
  const fill = o.surface === "rough" ? "url(#dots)" : "#22D3EE";
  return (
    <svg width={40} height={40} viewBox="0 0 40 40" aria-hidden>
      <defs>
        <pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse">
          <rect width="5" height="5" fill="#A3E635" />
          <circle cx="2.5" cy="2.5" r="1.3" fill="#081426" />
        </pattern>
      </defs>
      {o.shape === "circle" && <circle cx="20" cy="20" r={s / 2} fill={fill} stroke="#081426" strokeWidth="2" />}
      {o.shape === "square" && <rect x={20 - s / 2} y={20 - s / 2} width={s} height={s} fill={fill} stroke="#081426" strokeWidth="2" />}
      {o.shape === "triangle" && <path d={`M20 ${20 - s / 2} L${20 + s / 2} ${20 + s / 2} L${20 - s / 2} ${20 + s / 2}Z`} fill={fill} stroke="#081426" strokeWidth="2" />}
    </svg>
  );
}

function Sorter() {
  const [feature, setFeature] = useState<keyof Omit<Obj, "id">>("shape");
  const [used, setUsed] = useState<Set<string>>(new Set(["shape"]));
  const groups = groupBy(OBJECTS, (o) => o[feature]);
  useEffect(() => {
    if (used.size >= 2) done("data:sort");
  }, [used]);
  return (
    <div className="space-y-4">
      <p className="text-lg">Byte catalogs seven space objects. Choose a feature, and Byte groups the objects by it. The same objects can be sorted in different ways.</p>
      <fieldset className="flex flex-wrap gap-2">
        <legend className="mb-2 font-semibold">Sort by feature</legend>
        {(["shape", "surface", "size"] as const).map((f) => (
          <button key={f} type="button" aria-pressed={feature === f} onClick={() => (setFeature(f), setUsed((u) => new Set(u).add(f)))} className={`min-h-11 rounded-xl border-2 px-3 font-semibold ${feature === f ? "border-cyan-ink bg-cyan/15" : "border-line"}`}>
            {f}
          </button>
        ))}
      </fieldset>
      <div className="grid gap-3 sm:grid-cols-3">
        {Object.entries(groups).map(([k, items]) => (
          <div key={k} className="rounded-2xl border border-line bg-surface p-3">
            <p className="font-display font-bold capitalize">
              {k} ({items.length})
            </p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {items.map((o) => (
                <li key={o.id} className="flex items-center gap-1 rounded-lg border border-line px-2 py-1">
                  <ShapeIcon o={o} />
                  <span>
                    {o.id}
                    <span className="sr-only">
                      : {o.size} {o.surface} {o.shape}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="text-sm text-muted">Rough objects have a dotted pattern, so you can tell them apart without colour. Features sorted so far: {[...used].join(", ")}.</p>
    </div>
  );
}

function BarChart() {
  const [vals, setVals] = useState([3, 6, 2, 6, 4]);
  const days = ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5"];
  const bars = days.map((label, i) => ({ label, value: vals[i]! }));
  const s = summarize(bars);
  const max = 10;
  return (
    <div className="space-y-4">
      <p className="text-lg">Byte counts pretend deliveries over five days. Change the numbers and watch the chart and the totals update.</p>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-2">
          {days.map((d, i) => (
            <label key={d} className="flex items-center gap-3">
              <span className="w-16">{d}</span>
              <input type="range" min={0} max={max} value={vals[i]} onChange={(e) => setVals((v) => v.map((x, j) => (j === i ? Number(e.target.value) : x)))} className="flex-1 accent-[#22d3ee]" />
              <output className="w-8 font-mono">{vals[i]}</output>
            </label>
          ))}
        </div>
        <figure>
          <svg viewBox="0 0 260 180" className="w-full" role="img" aria-labelledby="chart-desc">
            <desc id="chart-desc">{bars.map((b) => `${b.label}: ${b.value}`).join(", ")}</desc>
            {Array.from({ length: max + 1 }, (_, k) => (
              <g key={k}>
                <line x1="30" x2="255" y1={160 - k * 14} y2={160 - k * 14} stroke="currentColor" strokeOpacity="0.15" />
                {k % 2 === 0 && (
                  <text x="22" y={164 - k * 14} fontSize="9" textAnchor="end" fill="currentColor">
                    {k}
                  </text>
                )}
              </g>
            ))}
            {bars.map((b, i) => (
              <g key={b.label}>
                {Array.from({ length: b.value }, (_, k) => (
                  <rect key={k} x={40 + i * 44} y={160 - (k + 1) * 14 + 1} width="30" height="12" fill={b.value === s.max ? "#A3E635" : "#22D3EE"} stroke="#081426" />
                ))}
                <text x={55 + i * 44} y="175" fontSize="10" textAnchor="middle" fill="currentColor">
                  {i + 1}
                </text>
                <text x={55 + i * 44} y={154 - b.value * 14} fontSize="10" textAnchor="middle" fill="currentColor" fontWeight="bold">
                  {b.value}
                </text>
              </g>
            ))}
          </svg>
          <figcaption className="text-sm text-muted">Each square is one delivery. The tallest bars are green and show their number on top.</figcaption>
        </figure>
      </div>
      <p className="font-semibold" aria-live="polite">
        Total: {s.total}. Most deliveries: {s.mostLabels.join(" and ")} ({s.max}). Average: {s.mean.toFixed(1)} per day.
      </p>
      <p className="text-sm text-muted">What can this chart not tell you? It shows how many, not what was delivered.</p>
    </div>
  );
}

const PICTURES: { name: string; rows: string[] }[] = [
  { name: "Heart", rows: ["01010", "11111", "11111", "01110", "00100"] },
  { name: "Arrow", rows: ["00100", "01110", "10101", "00100", "00100"] },
  { name: "Smile", rows: ["00000", "01010", "00000", "10001", "01110"] },
];

function PixelLab() {
  const [grid, setGrid] = useState<PixelGrid>(() => decodeRows(["00000", "00000", "00000", "00000", "00000"]));
  const [target, setTarget] = useState(0);
  const pic = PICTURES[target]!;
  const matches = encodeRows(grid).join() === pic.rows.join();
  useEffect(() => {
    if (matches) done("data:pixel");
  }, [matches]);
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-3">
        <p className="text-lg">Decode the picture: shade each 1, leave each 0 white. Read rows from the top, left to right.</p>
        <label className="block">
          <span className="font-semibold">Code card</span>{" "}
          <select value={target} onChange={(e) => setTarget(Number(e.target.value))} className="min-h-11 rounded-xl border-2 border-line bg-surface px-2">
            {PICTURES.map((p, i) => (
              <option key={p.name} value={i}>
                Card {i + 1}
              </option>
            ))}
          </select>
        </label>
        <ol className="font-mono text-xl">
          {pic.rows.map((r, i) => (
            <li key={i}>
              Row {i + 1}: {r}
            </li>
          ))}
        </ol>
      </div>
      <div className="space-y-3">
        <div className="grid w-64 grid-cols-5 gap-1" role="group" aria-label="Pixel grid, 5 by 5">
          {grid.map((row, y) =>
            row.map((v, x) => (
              <button
                key={`${x}${y}`}
                type="button"
                aria-pressed={v === 1}
                aria-label={`Row ${y + 1}, column ${x + 1}`}
                onClick={() => setGrid((g) => g.map((r, yy) => r.map((c, xx) => (xx === x && yy === y ? ((1 - c) as 0 | 1) : c))))}
                className={`aspect-square rounded border-2 border-line ${v ? "bg-ink" : "bg-surface"}`}
              />
            )),
          )}
        </div>
        <p className="font-mono text-sm">Your code: {encodeRows(grid).join(" / ")}</p>
        <p className="font-mono text-sm">Run-length for row 1: {runLength(encodeRows(grid)[0]!)}</p>
        <p aria-live="polite" className="font-semibold">
          Shaded pixels: {countOn(grid)}. {matches ? `You decoded it: it's a ${pic.name.toLowerCase()}!` : ""}
        </p>
        <Button variant="secondary" onClick={() => setGrid(decodeRows(["00000", "00000", "00000", "00000", "00000"]))}>
          Clear
        </Button>
      </div>
    </div>
  );
}

function MissingData() {
  const log: (number | null)[] = [5, null, 3, 6, null];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const r = missingReport(log);
  const [answer, setAnswer] = useState<string | null>(null);
  useEffect(() => {
    if (answer === "unknown") done("data:missing");
  }, [answer]);
  return (
    <div className="space-y-4">
      <p className="text-lg">A storm smudged Byte&apos;s sensor log. What do we really know?</p>
      <table className="rounded-2xl border border-line bg-surface">
        <caption className="sr-only">Sensor log</caption>
        <thead>
          <tr>
            {days.map((d) => (
              <th key={d} className="border-b border-line px-4 py-2">
                {d}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            {log.map((v, i) => (
              <td key={i} className="px-4 py-2 text-center font-mono text-xl">
                {v ?? <span aria-label="missing">?</span>}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
      <p>Known readings add up to {r.knownSum}. What is the true weekly total?</p>
      <div className="flex flex-wrap gap-2">
        {[
          ["14", `${r.knownSum}`],
          ["zero", "Count the ? days as 0"],
          ["unknown", "We can't know until the missing readings are found"],
        ].map(([k, label]) => (
          <button key={k} type="button" aria-pressed={answer === k} onClick={() => setAnswer(k!)} className={`min-h-11 rounded-xl border-2 px-3 text-left font-semibold ${answer === k ? "border-cyan-ink bg-cyan/15" : "border-line"}`}>
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {answer === "unknown" && (
          <Callout title="Detective thinking!" t="lime">
            Missing is not the same as zero. {r.missingIndexes.length} days are missing, so the true total is unknown. We can say it is <em>at least</em> {r.knownSum}.
          </Callout>
        )}
        {answer && answer !== "unknown" && <p className="font-semibold text-solar-ink">That total treats the missing days as zero. Would the sensor really read 0 on Tuesday?</p>}
      </div>
    </div>
  );
}

function Prediction() {
  const [vals, setVals] = useState([4, 5, 4, 6, 5]);
  const [guess, setGuess] = useState(5);
  const p = predictionRange(vals)!;
  return (
    <div className="space-y-4">
      <p className="text-lg">Byte used these numbers of battery packs over five days. Make a reasonable prediction for tomorrow.</p>
      <div className="flex flex-wrap gap-2">
        {vals.map((v, i) => (
          <label key={i} className="flex flex-col text-sm">
            Day {i + 1}
            <input type="number" min={0} max={20} value={v} onChange={(e) => setVals((a) => a.map((x, j) => (j === i ? Math.max(0, Math.min(20, Number(e.target.value) || 0)) : x)))} className="w-16 rounded-lg border-2 border-line bg-surface px-2 py-1" />
          </label>
        ))}
      </div>
      <p>
        Smallest {p.min}, largest {p.max}, middle value {p.median}, average {p.mean}.
      </p>
      <label className="block">
        <span className="font-semibold">Your prediction for tomorrow: {guess}</span>
        <input type="range" min={0} max={20} value={guess} onChange={(e) => setGuess(Number(e.target.value))} className="block w-72 accent-[#a3e635]" />
      </label>
      <p aria-live="polite" className="font-semibold">
        {guess >= p.min && guess <= p.max
          ? "That fits the evidence. It is still a guess: tomorrow could be different!"
          : "That is outside everything Byte has seen. Can you explain why it might happen?"}
      </p>
    </div>
  );
}
