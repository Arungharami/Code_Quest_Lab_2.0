"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ChevronDown, ChevronUp, GitBranch, Pause, Play, Repeat, RotateCcw, SkipForward, Trash2, GitCompare, Hammer } from "lucide-react";
import { type Dir, type Maze, type Pos, PRACTICE_MAZES, validateMaze } from "@/engines/maze-engine";
import { type Command, type CommandPath, type Program, compareRoutes, countCommands, describe, run } from "@/engines/robot-interpreter";
import { type ContainerPath, containerExists, getList, move, pathKey, updateAt, updateList } from "@/lib/program-edit";
import { completeTask, update } from "@/lib/progress";
import { Grid } from "./Grid";
import { Button } from "@/components/ui";
import { Byte } from "@/components/brand/Byte";

const ARROW: Record<Dir, typeof ArrowUp> = { up: ArrowUp, down: ArrowDown, left: ArrowLeft, right: ArrowRight };
const SPEEDS = [
  { label: "Slow", ms: 900 },
  { label: "Normal", ms: 500 },
  { label: "Fast", ms: 200 },
];

export function RobotCoder({ initialMaze = "garage-1" }: { initialMaze?: string }) {
  const [mazes, setMazes] = useState<Maze[]>(PRACTICE_MAZES);
  const [mazeId, setMazeId] = useState(initialMaze);
  const maze = mazes.find((m) => m.id === mazeId) ?? mazes[0]!;
  const [program, setProgramRaw] = useState<Program>([]);
  const [rawTarget, setTarget] = useState<ContainerPath>([]);
  const [cursor, setCursor] = useState(-1); // index into trace; -1 = not started
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [saved, setSaved] = useState<Program | null>(null);
  const [builder, setBuilder] = useState(false);
  const live = useRef<HTMLParagraphElement>(null);

  const target = containerExists(program, rawTarget) ? rawTarget : [];
  const result = useMemo(() => run(program, maze), [program, maze]);
  /** Any program edit resets the run so the robot never shows a stale result. */
  const setProgram: React.Dispatch<React.SetStateAction<Program>> = (v) => {
    setProgramRaw(v);
    setCursor(-1);
    setPlaying(false);
  };
  const chooseMaze = (id: string) => {
    setMazeId(id);
    setCursor(-1);
    setPlaying(false);
  };
  const isPlaying = playing && cursor < result.trace.length - 1;
  const finished = cursor >= result.trace.length - 1 && cursor >= 0;
  const shown = cursor >= 0 ? result.trace[cursor] : undefined;
  const robot: Pos = shown ? shown.to : maze.start;
  const trail = result.trace.slice(0, cursor + 1).filter((s) => s.kind === "move" && !s.error).map((s) => s.to);
  const collected = result.trace.slice(0, cursor + 1).filter((s) => s.collected).map((s) => s.to);
  const crashed = !!shown?.error;
  const activeKey = shown ? pathKey(shown.path) : "";

  useEffect(() => {
    if (!isPlaying) return;
    const t = setTimeout(() => setCursor((c) => c + 1), SPEEDS[speed]!.ms);
    return () => clearTimeout(t);
  }, [isPlaying, cursor, speed]);

  useEffect(() => {
    if (finished && result.outcome === "success" && PRACTICE_MAZES.some((m) => m.id === maze.id)) update((s) => completeTask(s, `robot:${maze.id}`));
  }, [finished, result.outcome, maze.id]);

  const add = (c: Command) => setProgram((p) => updateList(p, target, (l) => [...l, c]));
  const addMove = (dir: Dir) => add({ type: "move", dir });

  const start = () => {
    if (program.length === 0) return;
    if (finished || cursor < 0) setCursor(0);
    setPlaying(true);
  };
  const stepOnce = () => {
    setPlaying(false);
    setCursor((c) => Math.min(c + 1, result.trace.length - 1));
  };
  const reset = () => {
    setPlaying(false);
    setCursor(-1);
  };

  const onKeyPad = (e: React.KeyboardEvent) => {
    const map: Record<string, Dir> = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right" };
    if (map[e.key]) {
      e.preventDefault();
      addMove(map[e.key]!);
    } else if (e.key === "Enter") {
      e.preventDefault();
      start();
    } else if (e.key === "Backspace") {
      e.preventDefault();
      setProgram((p) => updateList(p, target, (l) => l.slice(0, -1)));
    }
  };

  const feedback =
    cursor < 0
      ? program.length
        ? "Press Run to test your program, or Step to go one instruction at a time."
        : "Build a program: choose arrow blocks, loops or IF blocks."
      : finished
        ? result.message
        : shown?.kind === "check"
          ? `Byte's sensor checks: is the path clear? ${shown.result ? "Yes, so Byte takes the THEN branch." : "No, so Byte takes the ELSE branch."}`
          : shown?.kind === "loop"
            ? `Loop, round ${shown.loopIteration}.`
            : shown?.error
              ? result.message
              : `Step ${cursor + 1}: Byte moves ${shown?.dir}.`;

  useEffect(() => {
    if (live.current) live.current.textContent = feedback;
  }, [feedback]);

  const comparison = saved ? compareRoutes(saved, program, maze) : null;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      {/* Floor */}
      <section aria-labelledby="floor-title" className="space-y-4">
        <div className="flex flex-wrap items-end gap-3">
          <div>
            <label htmlFor="floor" className="block font-display font-semibold" id="floor-title">
              Practice floor
            </label>
            <select id="floor" value={maze.id} onChange={(e) => chooseMaze(e.target.value)} className="mt-1 min-h-11 rounded-xl border-2 border-line bg-surface px-3">
              {mazes.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.title}
                  {m.par ? ` (best: ${m.par} moves)` : ""}
                </option>
              ))}
            </select>
          </div>
          <Button variant="secondary" onClick={() => setBuilder((b) => !b)} aria-pressed={builder}>
            <Hammer size={18} aria-hidden /> {builder ? "Close maze builder" : "Design a maze"}
          </Button>
        </div>
        {builder ? (
          <MazeBuilder
            onSave={(m) => {
              setMazes((all) => [...all.filter((x) => x.id !== m.id), m]);
              chooseMaze(m.id);
              setBuilder(false);
            }}
          />
        ) : (
          <>
            <Grid maze={maze} robot={robot} trail={trail} collected={collected} crashed={crashed} />
            {maze.hint && (
              <details className="rounded-xl border border-line bg-surface p-3">
                <summary className="cursor-pointer font-semibold">Need a hint?</summary>
                <p className="mt-2 text-muted">{maze.hint}</p>
              </details>
            )}
          </>
        )}
      </section>

      {/* Editor */}
      <section aria-labelledby="editor-title" className="space-y-4">
        <h2 id="editor-title" className="text-2xl font-bold">
          Your program
        </h2>
        <div className="rounded-2xl border border-line bg-surface p-4">
          <p className="text-sm text-muted">
            Adding to: <strong className="text-ink">{target.length === 0 ? "main program" : describeTarget(target)}</strong>
            {target.length > 0 && (
              <button type="button" className="ml-2 underline" onClick={() => setTarget([])}>
                back to main program
              </button>
            )}
          </p>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Command blocks">
            {(["up", "down", "left", "right"] as Dir[]).map((d) => {
              const I = ARROW[d];
              return (
                <button key={d} type="button" onClick={() => addMove(d)} className="inline-flex min-h-11 items-center gap-1 rounded-xl bg-cyan px-3 font-display font-semibold text-navy">
                  <I size={18} aria-hidden /> {d}
                </button>
              );
            })}
            <button type="button" onClick={() => add({ type: "repeat", times: 2, body: [] })} className="inline-flex min-h-11 items-center gap-1 rounded-xl bg-[#6d28d9] px-3 font-display font-semibold text-white">
              <Repeat size={18} aria-hidden /> repeat
            </button>
            <button
              type="button"
              onClick={() => add({ type: "if", condition: { kind: "clear", dir: "right" }, then: [], else: [] })}
              className="inline-flex min-h-11 items-center gap-1 rounded-xl bg-solar px-3 font-display font-semibold text-navy"
            >
              <GitBranch size={18} aria-hidden /> if path clear
            </button>
          </div>
          <div
            tabIndex={0}
            onKeyDown={onKeyPad}
            className="mt-3 rounded-xl border-2 border-dashed border-line p-3 text-sm text-muted focus:border-cyan-ink"
            aria-label="Keyboard coding pad. Arrow keys add moves, Enter runs, Backspace removes the last block."
          >
            ⌨ Keyboard pad: focus here, then use arrow keys to add moves, Enter to run, Backspace to undo.
          </div>
        </div>

        <ProgramList program={program} setProgram={setProgram} base={[]} activeKey={activeKey} target={target} setTarget={setTarget} />

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Run controls">
          {isPlaying ? (
            <Button onClick={() => setPlaying(false)}>
              <Pause size={18} aria-hidden /> Pause
            </Button>
          ) : (
            <Button onClick={start} disabled={program.length === 0}>
              <Play size={18} aria-hidden /> {cursor >= 0 && !finished ? "Resume" : "Run"}
            </Button>
          )}
          <Button variant="secondary" onClick={stepOnce} disabled={program.length === 0 || finished}>
            <SkipForward size={18} aria-hidden /> Step
          </Button>
          <Button variant="secondary" onClick={reset}>
            <RotateCcw size={18} aria-hidden /> Reset robot
          </Button>
          <Button variant="ghost" onClick={() => setProgram([])} disabled={program.length === 0}>
            <Trash2 size={18} aria-hidden /> Clear
          </Button>
          <label className="ml-auto flex items-center gap-2 text-sm">
            Speed
            <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))} className="min-h-11 rounded-xl border-2 border-line bg-surface px-2">
              {SPEEDS.map((s, i) => (
                <option key={s.label} value={i}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className={`flex items-start gap-3 rounded-2xl border-2 p-4 ${finished ? (result.outcome === "success" ? "border-lime-ink" : "border-solar-ink") : "border-line"} bg-surface`}>
          <Byte size={56} expression={finished ? (result.outcome === "success" ? "proud" : "oops") : crashed ? "oops" : "thinking"} title="" />
          <div>
            <p className="font-display font-bold">Byte says</p>
            <p ref={live} aria-live="polite" className="text-ink" />
            <p className="mt-1 font-mono text-sm text-muted">
              Step {Math.max(0, cursor + 1)} of {result.trace.length} · moves {trail.length} · blocks {countCommands(program)}
              {maze.par ? ` · best known ${maze.par} moves` : ""}
            </p>
          </div>
        </div>

        {result.trace.length > 0 && (
          <details className="rounded-2xl border border-line bg-surface p-4">
            <summary className="cursor-pointer font-display font-semibold">Execution timeline ({result.trace.length} steps)</summary>
            <ol className="mt-3 flex flex-wrap gap-1 font-mono text-xs">
              {result.trace.map((s, i) => (
                <li
                  key={i}
                  className={`rounded-md border px-2 py-1 ${i === cursor ? "border-cyan-ink bg-cyan/20" : i < cursor ? "border-line" : "border-line opacity-60"} ${s.error ? "border-solar-ink" : ""}`}
                >
                  {i + 1}. {s.kind === "move" ? `${s.dir}${s.error ? " ✗" : ""}` : s.kind === "loop" ? `loop ${s.loopIteration}` : `check: ${s.result ? "clear" : "blocked"}`}
                </li>
              ))}
            </ol>
          </details>
        )}

        <div className="rounded-2xl border border-line bg-surface p-4">
          <p className="font-display font-semibold">Compare routes</p>
          <p className="text-sm text-muted">Save this program as Route A, build another, and compare. Two different programs can both be correct.</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button variant="secondary" onClick={() => setSaved(program)} disabled={program.length === 0}>
              <GitCompare size={18} aria-hidden /> Save as Route A
            </Button>
            {saved && (
              <Button variant="ghost" onClick={() => setSaved(null)}>
                Forget Route A
              </Button>
            )}
          </div>
          {comparison && (
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {(["a", "b"] as const).map((k) => (
                <div key={k} className="rounded-xl border border-line p-3 text-sm">
                  <p className="font-semibold">{k === "a" ? "Route A (saved)" : "Route B (current)"}</p>
                  <p>Result: {comparison[k].outcome === "success" ? "reaches the battery" : comparison[k].outcome.replace("-", " ")}</p>
                  <p>Moves: {comparison[k].moves}</p>
                  <pre className="mt-1 whitespace-pre-wrap font-mono text-xs text-muted">{describe(k === "a" ? saved! : program).join("\n")}</pre>
                </div>
              ))}
              <p className="sm:col-span-2 font-semibold">{comparison.verdict}</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function describeTarget(t: ContainerPath) {
  const slot = t[t.length - 1];
  return slot === "body" ? "inside a repeat block" : slot === "then" ? "the THEN branch" : "the ELSE branch";
}

function ProgramList({
  program,
  setProgram,
  base,
  activeKey,
  target,
  setTarget,
}: {
  program: Program;
  setProgram: React.Dispatch<React.SetStateAction<Program>>;
  base: ContainerPath;
  activeKey: string;
  target: ContainerPath;
  setTarget: (t: ContainerPath) => void;
}) {
  const list = getList(program, base);
  if (list.length === 0)
    return <p className="rounded-xl border-2 border-dashed border-line p-3 text-sm text-muted">{base.length ? "Empty. Choose “add here”, then pick blocks." : "No blocks yet."}</p>;
  return (
    <ol className={`space-y-2 ${base.length ? "" : "rounded-2xl border border-line bg-surface p-3"}`} aria-label={base.length ? "Nested blocks" : "Program blocks"}>
      {list.map((c, i) => {
        const path: CommandPath = [...base, i];
        const k = pathKey(path);
        const active = activeKey === k;
        const tools = (
          <span className="ml-auto flex gap-1">
            <IconBtn label="Move up" onClick={() => setProgram((p) => move(p, path, -1))} disabled={i === 0}>
              <ChevronUp size={16} />
            </IconBtn>
            <IconBtn label="Move down" onClick={() => setProgram((p) => move(p, path, 1))} disabled={i === list.length - 1}>
              <ChevronDown size={16} />
            </IconBtn>
            <IconBtn label="Remove" onClick={() => setProgram((p) => updateAt(p, path, () => null))}>
              <Trash2 size={16} />
            </IconBtn>
          </span>
        );
        const ring = active ? "ring-4 ring-cyan" : "";
        if (c.type === "move") {
          const I = ARROW[c.dir];
          return (
            <li key={k} className={`flex items-center gap-2 rounded-xl bg-cyan/15 px-3 py-2 ${ring}`} aria-current={active ? "step" : undefined}>
              <span className="font-mono text-xs text-muted">{i + 1}</span>
              <I size={18} aria-hidden /> <span className="font-semibold">move {c.dir}</span>
              {tools}
            </li>
          );
        }
        if (c.type === "repeat") {
          const bodyPath: ContainerPath = [...path, "body"];
          return (
            <li key={k} className={`rounded-xl border-2 border-violet p-2 ${ring}`} aria-current={active ? "step" : undefined}>
              <div className="flex flex-wrap items-center gap-2">
                <Repeat size={18} aria-hidden />
                <label className="font-semibold">
                  repeat{" "}
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={c.times}
                    onChange={(e) => setProgram((p) => updateAt(p, path, (x) => (x.type === "repeat" ? { ...x, times: Math.max(1, Math.min(20, Number(e.target.value) || 1)) } : x)))}
                    className="w-16 rounded-lg border-2 border-line bg-surface px-2 py-1"
                  />{" "}
                  times
                </label>
                <AddHere active={pathKey(target) === pathKey(bodyPath)} onClick={() => setTarget(bodyPath)} />
                {tools}
              </div>
              <div className="mt-2 pl-4">
                <ProgramList program={program} setProgram={setProgram} base={bodyPath} activeKey={activeKey} target={target} setTarget={setTarget} />
              </div>
            </li>
          );
        }
        const thenPath: ContainerPath = [...path, "then"];
        const elsePath: ContainerPath = [...path, "else"];
        return (
          <li key={k} className={`rounded-xl border-2 border-solar p-2 ${ring}`} aria-current={active ? "step" : undefined}>
            <div className="flex flex-wrap items-center gap-2">
              <GitBranch size={18} aria-hidden />
              <label className="font-semibold">
                IF path clear{" "}
                <select
                  value={c.condition.dir}
                  onChange={(e) => setProgram((p) => updateAt(p, path, (x) => (x.type === "if" ? { ...x, condition: { kind: "clear", dir: e.target.value as Dir } } : x)))}
                  className="rounded-lg border-2 border-line bg-surface px-2 py-1"
                >
                  {(["up", "down", "left", "right"] as Dir[]).map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
              </label>
              {tools}
            </div>
            <div className="mt-2 space-y-2 pl-4">
              <div className="flex items-center gap-2 text-sm font-semibold">
                THEN <AddHere active={pathKey(target) === pathKey(thenPath)} onClick={() => setTarget(thenPath)} />
              </div>
              <ProgramList program={program} setProgram={setProgram} base={thenPath} activeKey={activeKey} target={target} setTarget={setTarget} />
              <div className="flex items-center gap-2 text-sm font-semibold">
                ELSE <AddHere active={pathKey(target) === pathKey(elsePath)} onClick={() => setTarget(elsePath)} />
              </div>
              <ProgramList program={program} setProgram={setProgram} base={elsePath} activeKey={activeKey} target={target} setTarget={setTarget} />
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function AddHere({ active, onClick }: { active: boolean; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active} className={`rounded-lg border px-2 py-1 text-xs font-semibold ${active ? "border-cyan-ink bg-cyan/20" : "border-line"}`}>
      {active ? "adding here" : "add here"}
    </button>
  );
}

function IconBtn({ label, children, ...p }: React.ComponentProps<"button"> & { label: string }) {
  return (
    <button type="button" {...p} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line disabled:opacity-40">
      <span aria-hidden>{children}</span>
      <span className="sr-only">{label}</span>
    </button>
  );
}

type Tool = "puddle" | "start" | "goal" | "gear";
function MazeBuilder({ onSave }: { onSave: (m: Maze) => void }) {
  const [size, setSize] = useState(5);
  const [tool, setTool] = useState<Tool>("puddle");
  const [m, setM] = useState<Maze>({ id: "custom", title: "My maze", width: 5, height: 5, start: { x: 0, y: 4 }, goal: { x: 4, y: 0 }, obstacles: [], gems: [] });
  const problems = validateMaze(m);
  const resize = (n: number) => {
    setSize(n);
    setM({ id: "custom", title: "My maze", width: n, height: n, start: { x: 0, y: n - 1 }, goal: { x: n - 1, y: 0 }, obstacles: [], gems: [] });
  };
  const click = (p: Pos) =>
    setM((cur) => {
      const has = (arr: Pos[]) => arr.some((o) => o.x === p.x && o.y === p.y);
      const toggle = (arr: Pos[]) => (has(arr) ? arr.filter((o) => !(o.x === p.x && o.y === p.y)) : [...arr, p]);
      if (tool === "puddle") return { ...cur, obstacles: toggle(cur.obstacles) };
      if (tool === "gear") return { ...cur, gems: toggle(cur.gems ?? []) };
      if (tool === "start") return { ...cur, start: p };
      return { ...cur, goal: p };
    });
  return (
    <div className="space-y-3 rounded-2xl border border-line bg-surface p-4">
      <p className="font-display text-lg font-bold">Maze builder</p>
      <div className="flex flex-wrap gap-3">
        <label className="text-sm">
          Size{" "}
          <select value={size} onChange={(e) => resize(Number(e.target.value))} className="min-h-11 rounded-xl border-2 border-line bg-surface px-2">
            {[4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={n}>
                {n} × {n}
              </option>
            ))}
          </select>
        </label>
        <fieldset className="flex flex-wrap gap-2">
          <legend className="sr-only">Tool</legend>
          {(["puddle", "gear", "start", "goal"] as Tool[]).map((t) => (
            <button key={t} type="button" aria-pressed={tool === t} onClick={() => setTool(t)} className={`min-h-11 rounded-xl border-2 px-3 font-semibold ${tool === t ? "border-cyan-ink bg-cyan/20" : "border-line"}`}>
              {t === "puddle" ? "Puddle" : t === "gear" ? "Gear" : t === "start" ? "Byte start" : "Battery"}
            </button>
          ))}
        </fieldset>
      </div>
      <Grid maze={m} robot={m.start} onCell={click} />
      {problems.length ? (
        <ul className="list-disc pl-5 text-solar-ink">
          {problems.map((p, i) => (
            <li key={i}>{p.message}</li>
          ))}
        </ul>
      ) : (
        <p className="text-lime-ink">This maze is valid and has at least one route.</p>
      )}
      <Button onClick={() => onSave({ ...m, id: `custom-${Date.now()}`, title: "My maze" })} disabled={problems.length > 0}>
        Test my maze
      </Button>
    </div>
  );
}
