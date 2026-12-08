/**
 * Tiny AI Training Studio: a genuine, very small machine-learning simulation.
 * - Nearest-neighbour classifier (k = 1 or 3) on two numeric features.
 * - Hand-written threshold rule, so learners can compare rule-based automation with learning from examples.
 * All data are synthetic "space rocks"; nothing about the learner is collected.
 */
export type Label = string;
export interface Example {
  id: string;
  /** feature 0..10 */
  glow: number;
  /** feature 0..10 */
  bumps: number;
  label: Label;
}
export type Point = Pick<Example, "glow" | "bumps">;

export const FEATURES = { glow: "Glow (how bright)", bumps: "Bumps (how rough)" } as const;
export const LABELS = ["Crystal", "Pebble"] as const;

export function distance(a: Point, b: Point): number {
  return Math.hypot(a.glow - b.glow, a.bumps - b.bumps);
}

export interface Prediction {
  label: Label | null;
  neighbours: { example: Example; distance: number }[];
  votes: Record<Label, number>;
  tie: boolean;
}

/** Deterministic k-NN: ties in distance broken by example id, ties in votes reported as `tie` and resolved by nearest neighbour. */
export function predictKnn(train: Example[], p: Point, k = 3): Prediction {
  if (train.length === 0) return { label: null, neighbours: [], votes: {}, tie: false };
  const neighbours = train
    .map((example) => ({ example, distance: distance(example, p) }))
    .sort((a, b) => a.distance - b.distance || a.example.id.localeCompare(b.example.id))
    .slice(0, Math.min(k, train.length));
  const votes: Record<Label, number> = {};
  for (const n of neighbours) votes[n.example.label] = (votes[n.example.label] ?? 0) + 1;
  const best = Math.max(...Object.values(votes));
  const leaders = Object.keys(votes).filter((l) => votes[l] === best);
  const tie = leaders.length > 1;
  const label = tie ? neighbours.find((n) => leaders.includes(n.example.label))!.example.label : leaders[0]!;
  return { label, neighbours, votes, tie };
}

export interface ThresholdRule {
  feature: keyof Point;
  threshold: number;
  /** Label when feature >= threshold */
  above: Label;
  below: Label;
}
export function predictRule(rule: ThresholdRule, p: Point): Label {
  return p[rule.feature] >= rule.threshold ? rule.above : rule.below;
}

export interface Metrics {
  correct: number;
  incorrect: number;
  total: number;
  /** Whole-number percentage, or null if there are no test examples. */
  accuracy: number | null;
  mistakes: { example: Example; predicted: Label | null }[];
}

export function evaluate(test: Example[], predict: (p: Point) => Label | null): Metrics {
  const mistakes: Metrics["mistakes"] = [];
  let correct = 0;
  for (const ex of test) {
    const predicted = predict(ex);
    if (predicted === ex.label) correct++;
    else mistakes.push({ example: ex, predicted });
  }
  const total = test.length;
  return { correct, incorrect: total - correct, total, accuracy: total ? Math.round((correct / total) * 100) : null, mistakes };
}

export function labelCounts(set: Example[]): Record<Label, number> {
  return set.reduce<Record<Label, number>>((acc, e) => ((acc[e.label] = (acc[e.label] ?? 0) + 1), acc), {});
}

/** Warns about tiny or unbalanced training sets. */
export function datasetWarnings(train: Example[]): string[] {
  const w: string[] = [];
  const counts = labelCounts(train);
  for (const l of LABELS) if (!counts[l]) w.push(`There are no ${l} examples. The model can never predict ${l}.`);
  const vals = Object.values(counts);
  if (vals.length >= 2 && Math.max(...vals) >= 3 * Math.min(...vals))
    w.push("The training set is unbalanced: one label has at least three times as many examples as the other.");
  if (train.length < 4) w.push("Very few examples. Predictions will be easy to fool.");
  return w;
}

const ex = (id: string, glow: number, bumps: number, label: Label): Example => ({ id, glow, bumps, label });

/** Crystals glow and are smooth; pebbles are dull and bumpy. Some tricky rocks sit near the border. */
export const ROCK_POOL: Example[] = [
  ex("r01", 9, 2, "Crystal"),
  ex("r02", 8, 1, "Crystal"),
  ex("r03", 7, 3, "Crystal"),
  ex("r04", 8, 4, "Crystal"),
  ex("r05", 6, 2, "Crystal"),
  ex("r06", 9, 5, "Crystal"),
  ex("r07", 2, 8, "Pebble"),
  ex("r08", 1, 7, "Pebble"),
  ex("r09", 3, 9, "Pebble"),
  ex("r10", 2, 5, "Pebble"),
  ex("r11", 4, 8, "Pebble"),
  ex("r12", 3, 6, "Pebble"),
];

export const TEST_SET: Example[] = [
  ex("t01", 8, 3, "Crystal"),
  ex("t02", 7, 1, "Crystal"),
  ex("t03", 6, 4, "Crystal"),
  ex("t04", 2, 7, "Pebble"),
  ex("t05", 3, 8, "Pebble"),
  ex("t06", 5, 7, "Pebble"),
  ex("t07", 4, 3, "Crystal"),
  ex("t08", 6, 8, "Pebble"),
];

export const PRESETS = {
  balanced: ["r01", "r02", "r03", "r07", "r08", "r09"],
  incomplete: ["r01", "r02", "r03", "r04"],
  unbalanced: ["r01", "r02", "r03", "r04", "r05", "r06", "r10"],
} as const;

export function pick(ids: readonly string[]): Example[] {
  return ROCK_POOL.filter((e) => ids.includes(e.id));
}
