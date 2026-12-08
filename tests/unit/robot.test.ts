import { describe, expect, it } from "vitest";
import { PRACTICE_MAZES, type Maze, shortestPath, validateMaze, coordLabel } from "@/engines/maze-engine";
import { compareRoutes, countCommands, describe as describeProgram, moves, run, type Program } from "@/engines/robot-interpreter";

const open: Maze = { id: "t", title: "t", width: 3, height: 3, start: { x: 0, y: 2 }, goal: { x: 2, y: 0 }, obstacles: [] };

describe("robot movement", () => {
  it("moves one square per command and reaches the goal", () => {
    const r = run(moves("right", "right", "up", "up"), open);
    expect(r.outcome).toBe("success");
    expect(r.moves).toBe(4);
    expect(r.trace.map((s) => s.to)).toEqual([
      { x: 1, y: 2 },
      { x: 2, y: 2 },
      { x: 2, y: 1 },
      { x: 2, y: 0 },
    ]);
  });
  it("reports stopping short without claiming success", () => {
    expect(run(moves("right"), open).outcome).toBe("stopped-short");
  });
  it("reports an empty program", () => {
    expect(run([], open).outcome).toBe("empty");
  });
});

describe("maze boundaries and obstacles", () => {
  it("stops at the wall and does not move off the grid", () => {
    const r = run(moves("left"), open);
    expect(r.outcome).toBe("hit-wall");
    expect(r.final).toEqual(open.start);
    expect(r.message).toMatch(/step 1/);
  });
  it("detects a puddle and stops before entering it", () => {
    const m = { ...open, obstacles: [{ x: 1, y: 2 }] };
    const r = run(moves("right"), m);
    expect(r.outcome).toBe("hit-puddle");
    expect(r.final).toEqual(m.start);
  });
  it("does not execute commands after a crash", () => {
    const r = run(moves("left", "right", "right"), open);
    expect(r.trace).toHaveLength(1);
  });
});

describe("loops", () => {
  it("repeats the body the given number of times", () => {
    const p: Program = [{ type: "repeat", times: 2, body: moves("right", "up") }];
    const r = run(p, open);
    expect(r.outcome).toBe("success");
    expect(r.trace.filter((s) => s.kind === "loop")).toHaveLength(2);
    expect(r.moves).toBe(4);
  });
  it("caps runaway loops with a step limit", () => {
    const big: Maze = { ...open, width: 12, height: 12, start: { x: 0, y: 0 }, goal: { x: 11, y: 11 } };
    const p: Program = [{ type: "repeat", times: 20, body: [{ type: "repeat", times: 20, body: moves("right", "left") }] }];
    const r = run(p, big, { maxSteps: 100 });
    expect(r.outcome).toBe("step-limit");
    expect(r.trace).toHaveLength(100);
  });
});

describe("conditionals", () => {
  const corridor: Maze = { id: "c", title: "c", width: 4, height: 2, start: { x: 0, y: 1 }, goal: { x: 3, y: 0 }, obstacles: [{ x: 2, y: 1 }] };
  const smart: Program = [
    {
      type: "repeat",
      times: 4,
      body: [{ type: "if", condition: { kind: "clear", dir: "right" }, then: moves("right"), else: moves("up") }],
    },
  ];
  it("evaluates the sensor and takes the matching branch", () => {
    const r = run(smart, corridor);
    const checks = r.trace.filter((s) => s.kind === "check").map((s) => s.result);
    expect(checks).toEqual([true, false, true, true]);
    expect(r.outcome).toBe("success");
  });
  it("records the branch path for highlighting", () => {
    const r = run(smart, corridor);
    expect(r.trace.find((s) => s.kind === "move" && s.dir === "up")?.path).toEqual([0, "body", 0, "else", 0]);
  });
});

describe("gears and route comparison", () => {
  it("requires every gear before success", () => {
    const m: Maze = { ...open, gems: [{ x: 0, y: 0 }] };
    expect(run(moves("right", "right", "up", "up"), m).outcome).toBe("missing-gear");
    expect(run(moves("up", "up", "right", "right"), m).outcome).toBe("success");
  });
  it("compares two working routes", () => {
    const c = compareRoutes(moves("right", "right", "up", "up"), moves("up", "right", "up", "right"), open);
    expect(c.verdict).toMatch(/same number of moves/);
  });
  it("counts and describes nested commands", () => {
    const p: Program = [{ type: "repeat", times: 2, body: [{ type: "if", condition: { kind: "clear", dir: "up" }, then: moves("up"), else: [] }] }];
    expect(countCommands(p)).toBe(3);
    expect(describeProgram(p)[0]).toBe("repeat 2 times:");
  });
});

describe("practice mazes", () => {
  it.each(PRACTICE_MAZES)("$id is valid, solvable and its par matches BFS", (m) => {
    expect(validateMaze(m)).toEqual([]);
    const path = shortestPath(m)!;
    expect(path).not.toBeNull();
    expect(path.length).toBe(m.par);
    expect(run(moves(...path), m).outcome).toBe("success");
  });
  it("rejects an unsolvable custom maze", () => {
    const m: Maze = { ...open, obstacles: [{ x: 1, y: 2 }, { x: 0, y: 1 }] };
    expect(validateMaze(m).map((p) => p.code)).toContain("unsolvable");
  });
  it("labels coordinates like the book (column letter, row from bottom)", () => {
    expect(coordLabel(open, { x: 0, y: 2 })).toBe("A1");
    expect(coordLabel(open, { x: 2, y: 0 })).toBe("C3");
  });
});

import { getList, move as moveCmd, updateAt, updateList } from "@/lib/program-edit";
describe("program editing", () => {
  const p: Program = [{ type: "repeat", times: 2, body: moves("up", "right") }, { type: "move", dir: "left" }];
  it("adds inside a loop body", () => {
    const q = updateList(p, [0, "body"], (l) => [...l, { type: "move", dir: "down" }]);
    expect(getList(q, [0, "body"])).toHaveLength(3);
  });
  it("removes and reorders commands", () => {
    expect(updateAt(p, [1], () => null)).toHaveLength(1);
    const q = moveCmd(p, [0, "body", 1], -1);
    expect(getList(q, [0, "body"]).map((c) => (c.type === "move" ? c.dir : ""))).toEqual(["right", "up"]);
  });
});
