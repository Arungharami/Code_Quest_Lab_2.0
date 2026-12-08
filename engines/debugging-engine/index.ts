/**
 * Bug Hunter Laboratory: broken programs, expected-vs-actual traces and repair checks.
 * Two kinds of level: grid programs (run by the robot interpreter) and counter programs
 * (a tiny ADD/REMOVE/REPEAT machine, like the factory robot in Mission 2).
 */
import { type Maze, type Pos } from "../maze-engine";
import { type Program, type RunResult, run } from "../robot-interpreter";

// ---------- counter machine ----------
export type CounterCmd = { op: "add" | "remove"; n: number } | { op: "repeat"; times: number; body: CounterCmd[] };

export function runCounter(program: CounterCmd[], start = 0): number[] {
  const totals = [start];
  let v = start;
  const exec = (cmds: CounterCmd[]) => {
    for (const c of cmds) {
      if (c.op === "repeat") {
        for (let i = 0; i < Math.min(20, Math.max(0, c.times)); i++) exec(c.body);
      } else {
        v += c.op === "add" ? c.n : -c.n;
        totals.push(v);
      }
    }
  };
  exec(program);
  return totals;
}

export function describeCounter(p: CounterCmd[]): string {
  return p
    .map((c) => (c.op === "repeat" ? `REPEAT ${c.times} [${describeCounter(c.body)}]` : `${c.op.toUpperCase()} ${c.n}`))
    .join(", ");
}

// ---------- levels ----------
interface LevelBase {
  id: string;
  title: string;
  concept: "sequence" | "loop" | "condition" | "trace";
  story: string;
  hint: string;
  lesson: string;
}
export interface GridBugLevel extends LevelBase {
  kind: "grid";
  maze: Maze;
  buggy: Program;
  /** Where Byte should end up and how many moves a correct fix needs at most. */
  expectedEnd: Pos;
}
export interface CounterBugLevel extends LevelBase {
  kind: "counter";
  buggy: CounterCmd[];
  target: number;
  /** Which numbers the learner may edit, by flattened index. */
  editable: number[];
}
export type BugLevel = GridBugLevel | CounterBugLevel;

const m = (id: string, width: number, height: number, start: Pos, goal: Pos, obstacles: Pos[]): Maze => ({
  id,
  title: id,
  width,
  height,
  start,
  goal,
  obstacles,
});

export const BUG_LEVELS: BugLevel[] = [
  {
    id: "bug-1",
    kind: "counter",
    title: "The Toolbox Count",
    concept: "trace",
    story: "Byte must carry the toolbox exactly 9 squares to the repair bench, but the program goes too far.",
    buggy: [
      { op: "add", n: 4 },
      { op: "add", n: 2 },
      { op: "add", n: 5 },
    ],
    target: 9,
    editable: [2],
    hint: "Trace the total after each command. How far is Byte after the first two commands?",
    lesson: "Tracing means writing down what happens after every step. It shows exactly where a program goes wrong.",
  },
  {
    id: "bug-2",
    kind: "grid",
    title: "One Wrong Turn",
    concept: "sequence",
    story: "Byte's route to the charger has one arrow pointing the wrong way.",
    maze: m("bug-2", 4, 4, { x: 0, y: 3 }, { x: 3, y: 0 }, [{ x: 1, y: 2 }]),
    buggy: [
      { type: "move", dir: "right" },
      { type: "move", dir: "right" },
      { type: "move", dir: "down" },
      { type: "move", dir: "up" },
      { type: "move", dir: "up" },
      { type: "move", dir: "right" },
    ],
    expectedEnd: { x: 3, y: 0 },
    hint: "Run it step by step. Watch which move sends Byte toward the wall.",
    lesson: "A single wrong step changes everything after it. Testing step by step finds it fast.",
  },
  {
    id: "bug-3",
    kind: "grid",
    title: "Too Many Loops",
    concept: "loop",
    story: "The loop should carry Byte along the corridor, but Byte bumps the far wall.",
    maze: m("bug-3", 6, 2, { x: 0, y: 1 }, { x: 4, y: 1 }, []),
    buggy: [{ type: "repeat", times: 6, body: [{ type: "move", dir: "right" }] }],
    expectedEnd: { x: 4, y: 1 },
    hint: "Count the squares between Byte and the battery. How many times should the loop repeat?",
    lesson: "A loop repeats commands a set number of times. The count matters as much as the commands inside.",
  },
  {
    id: "bug-4",
    kind: "counter",
    title: "The Factory Robot",
    concept: "loop",
    story: "The factory robot should leave exactly 7 bolts in the tray after removing one spare.",
    buggy: [
      { op: "repeat", times: 3, body: [{ op: "add", n: 2 }] },
      { op: "remove", n: 1 },
    ],
    target: 7,
    editable: [0],
    hint: "Each loop adds 2 bolts. How many loops do you need before removing 1?",
    lesson: "When a loop count is wrong, every repetition adds to the mistake.",
  },
  {
    id: "bug-5",
    kind: "grid",
    title: "The Backwards Sensor",
    concept: "condition",
    story: "Byte should roll right when the path is clear and climb up when a puddle blocks the way. The two branches are swapped.",
    maze: m("bug-5", 5, 3, { x: 0, y: 2 }, { x: 4, y: 1 }, [{ x: 2, y: 2 }]),
    buggy: [
      {
        type: "repeat",
        times: 5,
        body: [
          {
            type: "if",
            condition: { kind: "clear", dir: "right" },
            then: [{ type: "move", dir: "up" }],
            else: [{ type: "move", dir: "right" }],
          },
        ],
      },
    ],
    expectedEnd: { x: 4, y: 1 },
    hint: "Read the IF out loud: if the path right is clear, what should Byte do?",
    lesson: "IF-THEN-ELSE lets a program choose. Swapping the branches makes it choose the opposite thing.",
  },
];

// ---------- checks ----------
export interface GridCheck {
  kind: "grid";
  expected: string;
  actual: RunResult;
  fixed: boolean;
  firstProblemStep: number | null;
  explanation: string;
}

export function checkGrid(level: GridBugLevel, program: Program): GridCheck {
  const actual = run(program, level.maze);
  const fixed = actual.outcome === "success";
  const bad = actual.trace.find((s) => s.error);
  return {
    kind: "grid",
    expected: "Byte stops on the battery without touching a wall or puddle.",
    actual,
    fixed,
    firstProblemStep: bad ? bad.index + 1 : null,
    explanation: fixed ? `Fixed! ${level.lesson}` : actual.message,
  };
}

export interface CounterCheck {
  kind: "counter";
  totals: number[];
  final: number;
  target: number;
  fixed: boolean;
  explanation: string;
}

export function checkCounter(level: CounterBugLevel, program: CounterCmd[]): CounterCheck {
  const totals = runCounter(program);
  const final = totals[totals.length - 1] ?? 0;
  const fixed = final === level.target;
  const diff = final - level.target;
  return {
    kind: "counter",
    totals,
    final,
    target: level.target,
    fixed,
    explanation: fixed
      ? `Fixed! The trace ends at ${final}. ${level.lesson}`
      : `The trace ends at ${final}, which is ${Math.abs(diff)} ${diff > 0 ? "too many" : "too few"}. That is useful information: change one number and test again.`,
  };
}

/** Numbers in a counter program in reading order (used for editing). */
export function counterNumbers(p: CounterCmd[]): number[] {
  return p.flatMap((c) => (c.op === "repeat" ? [c.times, ...counterNumbers(c.body)] : [c.n]));
}

export function setCounterNumber(p: CounterCmd[], index: number, value: number): CounterCmd[] {
  let i = 0;
  const walk = (cmds: CounterCmd[]): CounterCmd[] =>
    cmds.map((c) => {
      if (c.op === "repeat") {
        const times = i++ === index ? value : c.times;
        return { ...c, times, body: walk(c.body) };
      }
      return i++ === index ? { ...c, n: value } : c;
    });
  return walk(p);
}
