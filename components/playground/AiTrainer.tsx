"use client";
import { useEffect, useMemo, useState } from "react";
import { FlaskConical, GraduationCap } from "lucide-react";
import { type Example, type Label, LABELS, PRESETS, ROCK_POOL, TEST_SET, type ThresholdRule, datasetWarnings, evaluate, labelCounts, predictKnn, predictRule } from "@/engines/tiny-ai-engine";
import { completeTask, update } from "@/lib/progress";
import { Button, Callout } from "@/components/ui";

const COLOR: Record<string, string> = { Crystal: "#22D3EE", Pebble: "#FBBF24" };

function Marker({ e, x, y, hollow = false, wrong = false }: { e: Example; x: number; y: number; hollow?: boolean; wrong?: boolean }) {
  const c = COLOR[e.label] ?? "#94A3B8";
  // Shape AND colour encode the label (circle = Crystal, square = Pebble)
  return e.label === "Crystal" ? (
    <circle cx={x} cy={y} r="7" fill={hollow ? "none" : c} stroke={wrong ? "#F43F5E" : hollow ? c : "#081426"} strokeWidth={wrong ? 3 : 2} />
  ) : (
    <rect x={x - 7} y={y - 7} width="14" height="14" fill={hollow ? "none" : c} stroke={wrong ? "#F43F5E" : hollow ? c : "#081426"} strokeWidth={wrong ? 3 : 2} />
  );
}

export function AiTrainer() {
  const [selected, setSelected] = useState<string[]>([...PRESETS.balanced]);
  const [labels, setLabels] = useState<Record<string, Label>>({});
  const [k, setK] = useState(3);
  const [mode, setMode] = useState<"learn" | "rule">("learn");
  const [rule, setRule] = useState<ThresholdRule>({ feature: "glow", threshold: 5, above: "Crystal", below: "Pebble" });
  const [trained, setTrained] = useState<Example[] | null>(null);
  const [tried, setTried] = useState<Set<string>>(new Set());

  const train = useMemo(() => ROCK_POOL.filter((e) => selected.includes(e.id)).map((e) => ({ ...e, label: labels[e.id] ?? e.label })), [selected, labels]);
  const warnings = datasetWarnings(train);
  const predict = (p: { glow: number; bumps: number }) => (mode === "rule" ? predictRule(rule, p) : trained ? predictKnn(trained, p, k).label : null);
  const metrics = mode === "rule" || trained ? evaluate(TEST_SET, predict) : null;

  useEffect(() => {
    if (!metrics) return;
    if (mode === "learn") update((s) => completeTask(s, "ai:tested"));
    if (mode === "learn" && (metrics.accuracy ?? 0) >= 75) update((s) => completeTask(s, "ai:improved"));
  }, [metrics?.accuracy, mode, trained]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (trained && datasetWarnings(trained).length) update((s) => completeTask(s, "ai:unbalanced"));
  }, [trained]);

  const sx = (v: number) => 30 + v * 24;
  const sy = (v: number) => 270 - v * 24;
  const preset = (name: keyof typeof PRESETS) => {
    setSelected([...PRESETS[name]]);
    setLabels({});
    setTrained(null);
    setTried((t) => new Set(t).add(name));
  };

  return (
    <div className="space-y-6">
      <Callout title="What kind of AI is this?" t="violet">
        This is a tiny machine-learning model called <strong>nearest neighbours</strong>. To label a new rock, it finds the {k} most similar training rocks and goes with the most common label. It does not think or understand. It only compares numbers. You can also switch to a <strong>hand-written rule</strong> to see the difference between rules and learning.
      </Callout>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Mode">
        <button type="button" aria-pressed={mode === "learn"} onClick={() => setMode("learn")} className={`min-h-11 rounded-xl border-2 px-3 font-semibold ${mode === "learn" ? "border-violet-ink bg-violet/20" : "border-line"}`}>
          Learn from examples
        </button>
        <button type="button" aria-pressed={mode === "rule"} onClick={() => setMode("rule")} className={`min-h-11 rounded-xl border-2 px-3 font-semibold ${mode === "rule" ? "border-violet-ink bg-violet/20" : "border-line"}`}>
          Hand-written rule
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <figure className="rounded-2xl border border-line bg-surface p-3">
          <svg viewBox="0 0 300 300" className="w-full" role="img" aria-labelledby="plot-desc">
            <desc id="plot-desc">
              Scatter plot of rocks. Horizontal axis glow from 0 to 10, vertical axis bumps from 0 to 10. Filled shapes are training examples; hollow shapes are test rocks. Circles are Crystals, squares are Pebbles.
            </desc>
            <rect x="30" y="30" width="240" height="240" fill="none" stroke="currentColor" strokeOpacity="0.3" />
            {Array.from({ length: 11 }, (_, i) => (
              <g key={i} fontSize="9" fill="currentColor">
                <text x={sx(i)} y="285" textAnchor="middle">
                  {i}
                </text>
                <text x="20" y={sy(i) + 3} textAnchor="end">
                  {i}
                </text>
              </g>
            ))}
            <text x="150" y="298" fontSize="10" textAnchor="middle" fill="currentColor">
              Glow →
            </text>
            <text x="10" y="20" fontSize="10" fill="currentColor">
              ↑ Bumps
            </text>
            {mode === "rule" &&
              (rule.feature === "glow" ? (
                <line x1={sx(rule.threshold)} x2={sx(rule.threshold)} y1="30" y2="270" stroke="#8B5CF6" strokeWidth="2" strokeDasharray="5 4" />
              ) : (
                <line y1={sy(rule.threshold)} y2={sy(rule.threshold)} x1="30" x2="270" stroke="#8B5CF6" strokeWidth="2" strokeDasharray="5 4" />
              ))}
            {mode === "learn" && train.map((e) => <Marker key={e.id} e={e} x={sx(e.glow)} y={sy(e.bumps)} />)}
            {TEST_SET.map((e) => (
              <Marker key={e.id} e={e} x={sx(e.glow)} y={sy(e.bumps)} hollow wrong={!!metrics?.mistakes.some((m) => m.example.id === e.id)} />
            ))}
          </svg>
          <figcaption className="text-sm text-muted">Filled = training rock. Hollow = test rock. Circle = Crystal, square = Pebble. A thick red outline marks a wrong prediction.</figcaption>
        </figure>

        <div className="space-y-4">
          {mode === "learn" ? (
            <>
              <div>
                <p className="font-display font-semibold">1. Choose training examples and their labels</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Button variant="secondary" onClick={() => preset("balanced")}>
                    Balanced set
                  </Button>
                  <Button variant="secondary" onClick={() => preset("incomplete")}>
                    Incomplete set
                  </Button>
                  <Button variant="secondary" onClick={() => preset("unbalanced")}>
                    Unbalanced set
                  </Button>
                </div>
                <ul className="mt-3 grid max-h-64 gap-1 overflow-auto rounded-xl border border-line p-2 sm:grid-cols-2">
                  {ROCK_POOL.map((e) => (
                    <li key={e.id} className="flex items-center gap-2 text-sm">
                      <input
                        id={`use-${e.id}`}
                        type="checkbox"
                        checked={selected.includes(e.id)}
                        onChange={() => (setSelected((s) => (s.includes(e.id) ? s.filter((x) => x !== e.id) : [...s, e.id])), setTrained(null))}
                        className="h-5 w-5 accent-[#8b5cf6]"
                      />
                      <label htmlFor={`use-${e.id}`}>
                        Rock {e.id.slice(1)} (glow {e.glow}, bumps {e.bumps})
                      </label>
                      <select
                        aria-label={`Label for rock ${e.id.slice(1)}`}
                        value={labels[e.id] ?? e.label}
                        onChange={(ev) => (setLabels((l) => ({ ...l, [e.id]: ev.target.value })), setTrained(null))}
                        className="ml-auto rounded border border-line bg-surface"
                      >
                        {LABELS.map((l) => (
                          <option key={l}>{l}</option>
                        ))}
                      </select>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-sm">
                  Training set: {train.length} rocks ({Object.entries(labelCounts(train)).map(([l, n]) => `${n} ${l}`).join(", ") || "none"}).
                </p>
                {warnings.map((w) => (
                  <p key={w} className="text-sm font-semibold text-solar-ink">
                    ⚠ {w}
                  </p>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <label className="text-sm font-semibold">
                  Neighbours (k){" "}
                  <select value={k} onChange={(e) => setK(Number(e.target.value))} className="min-h-11 rounded-xl border-2 border-line bg-surface px-2">
                    <option value={1}>1</option>
                    <option value={3}>3</option>
                  </select>
                </label>
                <Button onClick={() => setTrained(train)} disabled={train.length === 0}>
                  <GraduationCap size={18} aria-hidden /> 2. Train
                </Button>
                {trained && <span className="text-sm text-lime-ink">Trained on {trained.length} rocks.</span>}
              </div>
            </>
          ) : (
            <div className="space-y-3 rounded-2xl border border-line bg-surface p-4">
              <p className="font-display font-semibold">Write a rule (a person decides, nothing is learned)</p>
              <div className="flex flex-wrap items-center gap-2">
                IF
                <select value={rule.feature} onChange={(e) => setRule({ ...rule, feature: e.target.value as "glow" | "bumps" })} className="rounded-lg border-2 border-line bg-surface px-2 py-1">
                  <option value="glow">glow</option>
                  <option value="bumps">bumps</option>
                </select>
                is at least
                <input type="number" min={0} max={10} value={rule.threshold} onChange={(e) => setRule({ ...rule, threshold: Number(e.target.value) })} className="w-16 rounded-lg border-2 border-line bg-surface px-2 py-1" aria-label="threshold" />
                THEN
                <select value={rule.above} onChange={(e) => setRule({ ...rule, above: e.target.value, below: e.target.value === "Crystal" ? "Pebble" : "Crystal" })} className="rounded-lg border-2 border-line bg-surface px-2 py-1" aria-label="label when true">
                  {LABELS.map((l) => (
                    <option key={l}>{l}</option>
                  ))}
                </select>
                ELSE {rule.below}
              </div>
            </div>
          )}

          {metrics && (
            <section aria-labelledby="results-title" className="rounded-2xl border-2 border-violet-ink bg-surface p-4">
              <h3 id="results-title" className="flex items-center gap-2 text-xl font-bold">
                <FlaskConical size={20} aria-hidden /> 3. Test on {metrics.total} rocks it has never seen
              </h3>
              <dl className="mt-3 grid grid-cols-2 gap-2 text-center sm:grid-cols-4">
                {[
                  ["Correct", metrics.correct],
                  ["Incorrect", metrics.incorrect],
                  ["Total tests", metrics.total],
                  ["Accuracy", `${metrics.accuracy}%`],
                ].map(([t, v]) => (
                  <div key={t} className="rounded-xl bg-surface-2 p-2">
                    <dt className="text-sm text-muted">{t}</dt>
                    <dd className="font-mono text-2xl font-bold">{v}</dd>
                  </div>
                ))}
              </dl>
              <table className="mt-3 w-full text-left text-sm">
                <caption className="sr-only">Test predictions</caption>
                <thead>
                  <tr className="border-b border-line">
                    <th className="p-1">Test rock</th>
                    <th className="p-1">Prediction</th>
                    <th className="p-1">True label</th>
                    <th className="p-1">Right?</th>
                  </tr>
                </thead>
                <tbody>
                  {TEST_SET.map((t) => {
                    const p = predict(t);
                    return (
                      <tr key={t.id} className="border-b border-line last:border-0">
                        <td className="p-1">
                          glow {t.glow}, bumps {t.bumps}
                        </td>
                        <td className="p-1">{p ?? "—"}</td>
                        <td className="p-1">{t.label}</td>
                        <td className="p-1">{p === t.label ? "✓ yes" : "✗ no"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <p className="mt-3 text-sm text-muted">
                {metrics.incorrect > 0 ? "Look at the wrong predictions. What training examples could help? Change the set and train again. " : "Every test was correct, but that is only 8 rocks! "}
                A high score on a tiny test set does not prove the model will work on every rock in the real world.
              </p>
            </section>
          )}
          {tried.size > 0 && (
            <p className="text-sm text-muted">
              Experiments tried: {[...tried].join(", ")}. With an incomplete set the model never predicts the missing label. With an unbalanced set, one label can crowd out the other.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
