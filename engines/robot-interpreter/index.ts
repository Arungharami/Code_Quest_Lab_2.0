/**
 * Deterministic interpreter for Byte's block language.
 * Commands: move, repeat (loop), if/else with a sensor condition.
 * The interpreter really executes the program; success is only reported when the
 * robot is on the goal square with every gear collected.
 */
import { type Dir, type Maze, type Pos, inBounds, isObstacle, samePos, step } from "../maze-engine";

export type Condition = { kind: "clear"; dir: Dir };

export type Command =
  | { type: "move"; dir: Dir }
  | { type: "repeat"; times: number; body: Command[] }
  | { type: "if"; condition: Condition; then: Command[]; else: Command[] };

export type Program = Command[];
/** Location of a command in the program tree, e.g. [2, "body", 0]. */
export type CommandPath = (number | "body" | "then" | "else")[];

export type Outcome = "success" | "hit-wall" | "hit-puddle" | "stopped-short" | "missing-gear" | "step-limit" | "empty";

export interface TraceStep {
  index: number;
  path: CommandPath;
  kind: "move" | "check" | "loop";
  dir?: Dir;
  from: Pos;
  to: Pos;
  result?: boolean;
  loopIteration?: number;
  collected?: boolean;
  error?: Exclude<Outcome, "success" | "stopped-short" | "missing-gear" | "empty">;
}

export interface RunResult {
  outcome: Outcome;
  trace: TraceStep[];
  final: Pos;
  moves: number;
  gearsCollected: number;
  message: string;
}

export const MAX_STEPS = 500;
export const MAX_REPEAT = 20;

const DIR_WORD: Record<Dir, string> = { up: "up", down: "down", left: "left", right: "right" };

export function countCommands(p: Program): number {
  return p.reduce(
    (n, c) => n + 1 + (c.type === "repeat" ? countCommands(c.body) : c.type === "if" ? countCommands(c.then) + countCommands(c.else) : 0),
    0,
  );
}

class Halt extends Error {}

export function run(program: Program, maze: Maze, opts: { maxSteps?: number } = {}): RunResult {
  const maxSteps = opts.maxSteps ?? MAX_STEPS;
  const trace: TraceStep[] = [];
  let pos: Pos = { ...maze.start };
  const gears = maze.gems ?? [];
  const got = new Set<number>();
  gears.forEach((g, i) => samePos(g, pos) && got.add(i));
  let moves = 0;
  let outcome: Outcome | null = null;

  const push = (s: Omit<TraceStep, "index">) => {
    if (trace.length >= maxSteps) {
      outcome = "step-limit";
      throw new Halt();
    }
    trace.push({ ...s, index: trace.length });
  };

  const exec = (cmds: Command[], base: CommandPath) => {
    cmds.forEach((c, i) => {
      const path: CommandPath = [...base, i];
      if (c.type === "move") {
        const next = step(pos, c.dir);
        if (!inBounds(maze, next)) {
          push({ path, kind: "move", dir: c.dir, from: pos, to: pos, error: "hit-wall" });
          outcome = "hit-wall";
          throw new Halt();
        }
        if (isObstacle(maze, next)) {
          push({ path, kind: "move", dir: c.dir, from: pos, to: pos, error: "hit-puddle" });
          outcome = "hit-puddle";
          throw new Halt();
        }
        const gi = gears.findIndex((g) => samePos(g, next));
        const collected = gi >= 0 && !got.has(gi);
        if (collected) got.add(gi);
        push({ path, kind: "move", dir: c.dir, from: pos, to: next, collected });
        pos = next;
        moves++;
      } else if (c.type === "repeat") {
        const times = Math.max(0, Math.min(MAX_REPEAT, Math.floor(c.times)));
        for (let k = 0; k < times; k++) {
          push({ path, kind: "loop", from: pos, to: pos, loopIteration: k + 1 });
          exec(c.body, [...path, "body"]);
        }
      } else {
        const result = evaluate(c.condition, pos, maze);
        push({ path, kind: "check", from: pos, to: pos, result });
        exec(result ? c.then : c.else, [...path, result ? "then" : "else"]);
      }
    });
  };

  if (program.length === 0) {
    return { outcome: "empty", trace, final: pos, moves, gearsCollected: got.size, message: "Add some commands first, then press Run." };
  }

  try {
    exec(program, []);
  } catch (e) {
    if (!(e instanceof Halt)) throw e;
  }

  if (!outcome) {
    if (samePos(pos, maze.goal)) outcome = got.size === gears.length ? "success" : "missing-gear";
    else outcome = "stopped-short";
  }
  return { outcome, trace, final: pos, moves, gearsCollected: got.size, message: explain(outcome, trace) };
}

/** Byte's sensor: is the next square in that direction on the floor and free of puddles? */
export function evaluate(c: Condition, pos: Pos, maze: Maze): boolean {
  const n = step(pos, c.dir);
  return inBounds(maze, n) && !isObstacle(maze, n);
}

export function explain(outcome: Outcome, trace: TraceStep[]): string {
  const last = trace[trace.length - 1];
  const stepNo = last ? last.index + 1 : 0;
  switch (outcome) {
    case "success":
      return "Byte reached the battery! Your program worked. Can you find a shorter one?";
    case "hit-wall":
      return `Oops! At step ${stepNo}, moving ${DIR_WORD[last!.dir!]} would take Byte off the floor. Byte stopped safely. Check that step.`;
    case "hit-puddle":
      return `Oops! At step ${stepNo}, moving ${DIR_WORD[last!.dir!]} would roll Byte into an oil puddle. Byte stopped safely. Try a different direction there.`;
    case "stopped-short":
      return "The program finished, but Byte is not on the battery yet. Which moves are missing?";
    case "missing-gear":
      return "Byte reached the battery but did not pick up every gear. Plan a route through the gear first.";
    case "step-limit":
      return `Byte stopped after ${MAX_STEPS} steps to stay safe. A loop may be repeating too many times.`;
    case "empty":
      return "Add some commands first, then press Run.";
  }
}

/** Compare two programs on the same maze (route comparison). */
export function compareRoutes(a: Program, b: Program, maze: Maze) {
  const ra = run(a, maze);
  const rb = run(b, maze);
  const bothWork = ra.outcome === "success" && rb.outcome === "success";
  let verdict: string;
  if (bothWork) {
    if (ra.moves === rb.moves) verdict = "Both programs work and use the same number of moves. More than one answer can be correct!";
    else verdict = `Both programs work. ${ra.moves < rb.moves ? "Program A" : "Program B"} uses fewer moves.`;
  } else if (ra.outcome === "success") verdict = "Only Program A reaches the battery.";
  else if (rb.outcome === "success") verdict = "Only Program B reaches the battery.";
  else verdict = "Neither program reaches the battery yet.";
  return { a: ra, b: rb, verdict, commandsA: countCommands(a), commandsB: countCommands(b) };
}

/** Human-readable listing used for screen readers and printing. */
export function describe(program: Program, indent = ""): string[] {
  return program.flatMap((c) => {
    if (c.type === "move") return [`${indent}move ${c.dir}`];
    if (c.type === "repeat") return [`${indent}repeat ${c.times} times:`, ...describe(c.body, indent + "  ")];
    return [`${indent}if path clear ${c.condition.dir}:`, ...describe(c.then, indent + "  "), `${indent}else:`, ...describe(c.else, indent + "  ")];
  });
}

/** Flatten simple move lists for convenience. */
export const moves = (...dirs: Dir[]): Program => dirs.map((dir) => ({ type: "move", dir }));
