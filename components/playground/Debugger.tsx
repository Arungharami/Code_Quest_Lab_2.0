"use client";
import { useEffect, useMemo, useState } from "react";
import { Bug, CheckCircle2, RotateCcw, SkipForward } from "lucide-react";
import { BUG_LEVELS, type BugLevel, type CounterBugLevel, type GridBugLevel, checkCounter, checkGrid, counterNumbers, describeCounter, runCounter, setCounterNumber } from "@/engines/debugging-engine";
import { type Dir } from "@/engines/maze-engine";
import { type Command, type Program, describe } from "@/engines/robot-interpreter";
import { completeTask, update } from "@/lib/progress";
import { Grid } from "./Grid";
import { Button, Callout, Pill } from "@/components/ui";
import { Byte } from "@/components/brand/Byte";

export function Debugger() {
  const [levelIndex, setLevelIndex] = useState(0);
  const level = BUG_LEVELS[levelIndex]!;
  return (
    <div className="space-y-6">
      <nav aria-label="Bug levels">
        <ol className="flex flex-wrap gap-2">
          {BUG_LEVELS.map((l, i) => (
            <li key={l.id}>
              <button
                type="button"
                onClick={() => setLevelIndex(i)}
                aria-current={i === levelIndex ? "step" : undefined}
                className={`min-h-11 rounded-xl border-2 px-3 font-display font-semibold ${i === levelIndex ? "border-violet-ink bg-violet/20" : "border-line"}`}
              >
                Level {i + 1}: {l.title}
              </button>
            </li>
          ))}
        </ol>
      </nav>
      <LevelView key={level.id} level={level} onNext={levelIndex < BUG_LEVELS.length - 1 ? () => setLevelIndex(levelIndex + 1) : undefined} />
    </div>
  );
}

function LevelView({ level, onNext }: { level: BugLevel; onNext?: () => void }) {
  return (
    <section aria-labelledby="level-title" className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <h2 id="level-title" className="text-2xl font-bold">
          {level.title}
        </h2>
        <Pill t="violet">{level.concept}</Pill>
      </div>
      <div className="flex items-start gap-3">
        <Byte size={56} expression="oops" title="" />
        <p className="text-lg">{level.story}</p>
      </div>
      {level.kind === "grid" ? <GridLevel level={level} onNext={onNext} /> : <CounterLevel level={level} onNext={onNext} />}
      <details className="rounded-xl border border-line bg-surface p-3">
        <summary className="cursor-pointer font-semibold">Need a hint?</summary>
        <p className="mt-2 text-muted">{level.hint}</p>
      </details>
    </section>
  );
}

function Done({ text, onNext }: { text: string; onNext?: () => void }) {
  return (
    <Callout title="Bug fixed!" t="lime" icon={<CheckCircle2 size={18} aria-hidden />}>
      <p>{text}</p>
      {onNext && (
        <Button className="mt-3" onClick={onNext}>
          Next level
        </Button>
      )}
    </Callout>
  );
}

function CounterLevel({ level, onNext }: { level: CounterBugLevel; onNext?: () => void }) {
  const [prog, setProg] = useState(level.buggy);
  const [tested, setTested] = useState(false);
  const nums = counterNumbers(prog);
  const before = runCounter(level.buggy);
  const check = checkCounter(level, prog);
  useEffect(() => {
    if (tested && check.fixed) update((s) => completeTask(s, `bug:${level.id}`));
  }, [tested, check.fixed, level.id]);
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="space-y-3 rounded-2xl border border-line bg-surface p-4">
        <p className="font-display font-semibold">Program</p>
        <p className="font-mono">{describeCounter(prog)}</p>
        <p className="text-sm text-muted">Target: end at {level.target}. You may change the highlighted number{level.editable.length > 1 ? "s" : ""}.</p>
        <div className="flex flex-wrap gap-3">
          {nums.map((n, i) =>
            level.editable.includes(i) ? (
              <label key={i} className="font-semibold">
                Number {i + 1}{" "}
                <input
                  type="number"
                  min={0}
                  max={20}
                  value={n}
                  onChange={(e) => {
                    setProg(setCounterNumber(prog, i, Math.max(0, Math.min(20, Number(e.target.value) || 0))));
                    setTested(false);
                  }}
                  className="w-20 rounded-lg border-2 border-violet-ink bg-surface px-2 py-1"
                />
              </label>
            ) : null,
          )}
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setTested(true)}>
            <Bug size={18} aria-hidden /> Test the fix
          </Button>
          <Button variant="secondary" onClick={() => (setProg(level.buggy), setTested(false))}>
            <RotateCcw size={18} aria-hidden /> Start over
          </Button>
        </div>
      </div>
      <div className="space-y-3">
        <table className="w-full rounded-2xl border border-line bg-surface text-left">
          <caption className="p-3 text-left font-display font-semibold">Trace table: expected versus actual</caption>
          <thead>
            <tr className="border-b border-line">
              <th className="p-2">Step</th>
              <th className="p-2">Before the fix</th>
              <th className="p-2">After your fix</th>
            </tr>
          </thead>
          <tbody className="font-mono">
            {Array.from({ length: Math.max(before.length, check.totals.length) }, (_, i) => (
              <tr key={i} className="border-b border-line last:border-0">
                <td className="p-2">{i === 0 ? "start" : i}</td>
                <td className="p-2">{before[i] ?? "—"}</td>
                <td className="p-2">{tested ? (check.totals[i] ?? "—") : "?"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p aria-live="polite" className="font-semibold">
          {tested ? (check.fixed ? "" : check.explanation) : `Before the fix the program ends at ${before[before.length - 1]}, not ${level.target}. That is a clue!`}
        </p>
        {tested && check.fixed && <Done text={check.explanation} onNext={onNext} />}
      </div>
    </div>
  );
}

/** Grid bugs: learner edits move directions, repeat counts or swaps IF branches. */
function GridLevel({ level, onNext }: { level: GridBugLevel; onNext?: () => void }) {
  const [prog, setProg] = useState<Program>(level.buggy);
  const [cursor, setCursor] = useState(-1);
  const result = useMemo(() => checkGrid(level, prog), [level, prog]);
  const original = useMemo(() => checkGrid(level, level.buggy), [level]);
  const trace = result.actual.trace;
  const shown = cursor >= 0 ? trace[cursor] : undefined;
  const finished = cursor >= trace.length - 1;
  useEffect(() => {
    if (finished && result.fixed) update((s) => completeTask(s, `bug:${level.id}`));
  }, [finished, result.fixed, level.id]);

  const edit = (fn: (p: Program) => Program) => {
    setProg((p) => fn(p));
    setCursor(-1);
  };
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div>
        <Grid
          maze={level.maze}
          robot={shown ? shown.to : level.maze.start}
          trail={trace.slice(0, cursor + 1).filter((s) => s.kind === "move" && !s.error).map((s) => s.to)}
          crashed={!!shown?.error}
        />
      </div>
      <div className="space-y-3">
        <div className="rounded-2xl border border-line bg-surface p-4">
          <p className="font-display font-semibold">Repair the program</p>
          <EditableProgram program={prog} onChange={edit} activePath={shown?.path.join(".")} />
          <div className="mt-3 flex flex-wrap gap-2">
            <Button onClick={() => setCursor((c) => Math.min(c + 1, trace.length - 1))} disabled={finished}>
              <SkipForward size={18} aria-hidden /> Step
            </Button>
            <Button variant="secondary" onClick={() => setCursor(trace.length - 1)}>
              Run to the end
            </Button>
            <Button variant="secondary" onClick={() => (setProg(level.buggy), setCursor(-1))}>
              <RotateCcw size={18} aria-hidden /> Start over
            </Button>
          </div>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <div className="rounded-xl border border-line bg-surface p-3">
            <p className="font-semibold">Expected</p>
            <p className="text-muted">{result.expected}</p>
          </div>
          <div className="rounded-xl border border-line bg-surface p-3">
            <p className="font-semibold">Actual {finished ? "(after your edits)" : "(before the fix)"}</p>
            <p className="text-muted">{finished ? result.actual.message : original.actual.message}</p>
          </div>
        </div>
        <p aria-live="polite" className="font-semibold">
          {shown ? (shown.kind === "check" ? `Sensor: path ${shown.result ? "clear" : "blocked"}.` : shown.kind === "loop" ? `Loop round ${shown.loopIteration}.` : shown.error ? `Problem at step ${cursor + 1}: ${shown.error === "hit-wall" ? "the wall" : "a puddle"}.` : `Step ${cursor + 1}: move ${shown.dir}.`) : "Step through to watch what really happens."}
        </p>
        {finished && result.fixed && <Done text={result.explanation} onNext={onNext} />}
      </div>
    </div>
  );
}

function EditableProgram({ program, onChange, activePath, base = [] }: { program: Program; onChange: (fn: (p: Program) => Program) => void; activePath?: string; base?: (number | string)[] }) {
  const setAt = (i: number, fn: (c: Command) => Command) =>
    onChange((p) => {
      const walk = (list: Command[], path: (number | string)[]): Command[] => {
        if (path.length === 0) return list.map((c, j) => (j === i ? fn(c) : c));
        const [idx, slot, ...rest] = path as [number, "body" | "then" | "else", ...(number | string)[]];
        return list.map((c, j) => {
          if (j !== idx) return c;
          if (c.type === "repeat") return { ...c, body: walk(c.body, rest) };
          if (c.type === "if") return { ...c, [slot]: walk(c[slot as "then" | "else"], rest) };
          return c;
        });
      };
      return walk(p, base);
    });
  const list = getAt(program, base);
  return (
    <ol className="mt-2 space-y-2">
      {list.map((c, i) => {
        const key = [...base, i].join(".");
        const ring = activePath === key ? "ring-4 ring-cyan" : "";
        if (c.type === "move")
          return (
            <li key={key} className={`flex items-center gap-2 rounded-xl bg-cyan/15 px-3 py-2 ${ring}`}>
              <span className="font-mono text-xs text-muted">{i + 1}</span>
              <label>
                move{" "}
                <select value={c.dir} onChange={(e) => setAt(i, () => ({ type: "move", dir: e.target.value as Dir }))} className="rounded-lg border-2 border-line bg-surface px-2 py-1">
                  {["up", "down", "left", "right"].map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
              </label>
            </li>
          );
        if (c.type === "repeat")
          return (
            <li key={key} className={`rounded-xl border-2 border-violet p-2 ${ring}`}>
              <label className="font-semibold">
                repeat{" "}
                <input type="number" min={1} max={20} value={c.times} onChange={(e) => setAt(i, (x) => (x.type === "repeat" ? { ...x, times: Math.max(1, Math.min(20, Number(e.target.value) || 1)) } : x))} className="w-16 rounded-lg border-2 border-line bg-surface px-2 py-1" />{" "}
                times
              </label>
              <div className="pl-4">
                <EditableProgram program={program} onChange={onChange} activePath={activePath} base={[...base, i, "body"]} />
              </div>
            </li>
          );
        return (
          <li key={key} className={`rounded-xl border-2 border-solar p-2 ${ring}`}>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold">IF path clear {c.condition.dir}</span>
              <button type="button" className="rounded-lg border border-line px-2 py-1 text-sm font-semibold" onClick={() => setAt(i, (x) => (x.type === "if" ? { ...x, then: x.else, else: x.then } : x))}>
                Swap THEN and ELSE
              </button>
            </div>
            <p className="mt-1 text-sm">THEN: {describe(c.then).join(", ") || "nothing"}</p>
            <p className="text-sm">ELSE: {describe(c.else).join(", ") || "nothing"}</p>
          </li>
        );
      })}
    </ol>
  );
}

function getAt(program: Program, path: (number | string)[]): Command[] {
  let list: Command[] = program;
  for (let k = 0; k < path.length; k += 2) {
    const c = list[path[k] as number];
    const slot = path[k + 1];
    if (!c) return [];
    list = c.type === "repeat" ? c.body : c.type === "if" ? c[slot as "then" | "else"] : [];
  }
  return list;
}
