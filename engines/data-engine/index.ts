/** Data Detective Laboratory: patterns, sorting, tallies, pixels, missing data and predictions. */

// ---------- patterns ----------
export type PatternRule =
  | { kind: "repeat"; cycle: (string | number)[] }
  | { kind: "add"; step: number }
  | { kind: "alternate"; steps: [number, number] };

export function describeRule(r: PatternRule): string {
  if (r.kind === "repeat") return `repeat ${r.cycle.join(" ")}`;
  if (r.kind === "add") return `${r.step >= 0 ? "add" : "subtract"} ${Math.abs(r.step)} each time`;
  return `alternate +${r.steps[0]} and +${r.steps[1]}`;
}

/** Find the simplest rule that fits. Returns every candidate so learners see that short sequences can fit more than one rule. */
export function findRules(seq: (string | number)[]): PatternRule[] {
  const rules: PatternRule[] = [];
  for (let len = 1; len <= Math.floor(seq.length / 2); len++) {
    const cycle = seq.slice(0, len);
    if (seq.every((v, i) => v === cycle[i % len])) {
      rules.push({ kind: "repeat", cycle });
      break;
    }
  }
  if (seq.length >= 3 && seq.every((v) => typeof v === "number")) {
    const n = seq as number[];
    const d = n.slice(1).map((v, i) => v - n[i]!);
    if (d.every((x) => x === d[0])) rules.push({ kind: "add", step: d[0]! });
    else if (d.length >= 3 && d.every((x, i) => x === d[i % 2])) rules.push({ kind: "alternate", steps: [d[0]!, d[1]!] });
  }
  return rules;
}

export function extend(seq: (string | number)[], rule: PatternRule, count: number): (string | number)[] {
  const out = [...seq];
  for (let k = 0; k < count; k++) {
    const i = out.length;
    if (rule.kind === "repeat") out.push(rule.cycle[i % rule.cycle.length]!);
    else if (rule.kind === "add") out.push((out[i - 1] as number) + rule.step);
    else out.push((out[i - 1] as number) + rule.steps[(i - 1) % 2]!);
  }
  return out.slice(seq.length);
}

// ---------- classification / sorting ----------
export function groupBy<T, K extends string>(items: T[], f: (t: T) => K): Record<K, T[]> {
  return items.reduce(
    (acc, it) => {
      const k = f(it);
      (acc[k] ??= []).push(it);
      return acc;
    },
    {} as Record<K, T[]>,
  );
}

// ---------- tallies and charts ----------
export interface Bar {
  label: string;
  value: number;
}
export function summarize(bars: Bar[]) {
  const values = bars.map((b) => b.value);
  const total = values.reduce((a, b) => a + b, 0);
  const max = values.length ? Math.max(...values) : 0;
  const min = values.length ? Math.min(...values) : 0;
  return {
    total,
    max,
    min,
    mostLabels: bars.filter((b) => b.value === max).map((b) => b.label),
    mean: values.length ? total / values.length : 0,
  };
}

// ---------- pixels ----------
export type PixelGrid = (0 | 1)[][];
export function decodeRows(rows: string[]): PixelGrid {
  return rows.map((r) => [...r].map((c) => (c === "1" ? 1 : 0)));
}
export function encodeRows(g: PixelGrid): string[] {
  return g.map((r) => r.join(""));
}
export function countOn(g: PixelGrid): number {
  return g.flat().reduce<number>((a, b) => a + b, 0);
}
/** Run-length code, e.g. "01110" -> "W1 B3 W1". */
export function runLength(row: string): string {
  const out: string[] = [];
  let i = 0;
  while (i < row.length) {
    let j = i;
    while (j < row.length && row[j] === row[i]) j++;
    out.push(`${row[i] === "1" ? "B" : "W"}${j - i}`);
    i = j;
  }
  return out.join(" ");
}

// ---------- missing data ----------
export function missingReport(values: (number | null)[]) {
  const known = values.filter((v): v is number => v !== null);
  const knownSum = known.reduce((a, b) => a + b, 0);
  const missing = values.map((v, i) => (v === null ? i : -1)).filter((i) => i >= 0);
  return {
    knownSum,
    knownCount: known.length,
    missingIndexes: missing,
    /** Treating "missing" as zero gives this total, which is misleading when data are missing. */
    zeroFilledSum: knownSum,
    trueTotalKnown: missing.length === 0,
    knownMean: known.length ? knownSum / known.length : null,
  };
}

// ---------- prediction ----------
export function predictionRange(values: number[]) {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  const median = sorted.length % 2 ? sorted[mid]! : (sorted[mid - 1]! + sorted[mid]!) / 2;
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  return { min: sorted[0]!, max: sorted[sorted.length - 1]!, median, mean: Math.round(mean * 10) / 10 };
}
