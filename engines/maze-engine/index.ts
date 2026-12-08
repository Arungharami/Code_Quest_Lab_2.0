/** Grid mazes for the Robot Coding Lab. x = column (0 at left), y = row (0 at top). */
export type Pos = { x: number; y: number };
export type Dir = "up" | "down" | "left" | "right";

export interface Maze {
  id: string;
  title: string;
  width: number;
  height: number;
  start: Pos;
  goal: Pos;
  obstacles: Pos[];
  /** Optional items to collect before reaching the goal. */
  gems?: Pos[];
  /** Fewest moves known for the level (checked by tests against BFS). */
  par?: number;
  hint?: string;
}

export const DIRS: Record<Dir, Pos> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

export const samePos = (a: Pos, b: Pos) => a.x === b.x && a.y === b.y;
export const key = (p: Pos) => `${p.x},${p.y}`;
export const step = (p: Pos, d: Dir): Pos => ({ x: p.x + DIRS[d].x, y: p.y + DIRS[d].y });
export const inBounds = (m: Pick<Maze, "width" | "height">, p: Pos) =>
  p.x >= 0 && p.y >= 0 && p.x < m.width && p.y < m.height;
export const isObstacle = (m: Pick<Maze, "obstacles">, p: Pos) => m.obstacles.some((o) => samePos(o, p));

/** Spreadsheet-style label used in the book (columns A.., rows 1.. from the bottom). */
export function coordLabel(m: Pick<Maze, "height">, p: Pos): string {
  return `${String.fromCharCode(65 + p.x)}${m.height - p.y}`;
}

export interface MazeProblem {
  code: "size" | "start" | "goal" | "overlap" | "obstacle-bounds" | "gem" | "unsolvable";
  message: string;
}

export function validateMaze(m: Maze): MazeProblem[] {
  const problems: MazeProblem[] = [];
  if (m.width < 2 || m.height < 2 || m.width > 12 || m.height > 12)
    problems.push({ code: "size", message: "A lab floor must be between 2 and 12 squares on each side." });
  if (!inBounds(m, m.start)) problems.push({ code: "start", message: "Byte's start square is off the floor." });
  if (!inBounds(m, m.goal)) problems.push({ code: "goal", message: "The battery is off the floor." });
  if (samePos(m.start, m.goal)) problems.push({ code: "overlap", message: "Byte cannot start on the battery." });
  if (isObstacle(m, m.start) || isObstacle(m, m.goal))
    problems.push({ code: "overlap", message: "Start and goal squares must be free of puddles." });
  if (m.obstacles.some((o) => !inBounds(m, o)))
    problems.push({ code: "obstacle-bounds", message: "A puddle is off the floor." });
  for (const g of m.gems ?? []) {
    if (!inBounds(m, g) || isObstacle(m, g)) problems.push({ code: "gem", message: "A gear sits somewhere Byte cannot reach." });
  }
  if (problems.length === 0 && shortestPath(m) === null)
    problems.push({ code: "unsolvable", message: "There is no route from Byte to the battery. Remove a puddle." });
  return problems;
}

/** Breadth-first search over (position, collected-gems) states. Returns the move list or null. */
export function shortestPath(m: Maze): Dir[] | null {
  const gems = m.gems ?? [];
  const full = (1 << gems.length) - 1;
  const gemMask = (p: Pos) => {
    const i = gems.findIndex((g) => samePos(g, p));
    return i < 0 ? 0 : 1 << i;
  };
  const startMask = gemMask(m.start);
  const seen = new Set<string>([`${key(m.start)}|${startMask}`]);
  const queue: { p: Pos; mask: number; path: Dir[] }[] = [{ p: m.start, mask: startMask, path: [] }];
  const order: Dir[] = ["up", "right", "down", "left"];
  while (queue.length) {
    const cur = queue.shift()!;
    if (samePos(cur.p, m.goal) && cur.mask === full) return cur.path;
    for (const d of order) {
      const n = step(cur.p, d);
      if (!inBounds(m, n) || isObstacle(m, n)) continue;
      const mask = cur.mask | gemMask(n);
      const k = `${key(n)}|${mask}`;
      if (seen.has(k)) continue;
      seen.add(k);
      queue.push({ p: n, mask, path: [...cur.path, d] });
    }
  }
  return null;
}

/** Original practice floors for the website (not the book's puzzles). */
export const PRACTICE_MAZES: Maze[] = [
  {
    id: "garage-1",
    title: "First Roll",
    width: 4,
    height: 4,
    start: { x: 0, y: 3 },
    goal: { x: 3, y: 3 },
    obstacles: [],
    par: 3,
    hint: "The battery is on the same row as Byte.",
  },
  {
    id: "garage-2",
    title: "Puddle Dodge",
    width: 5,
    height: 5,
    start: { x: 0, y: 4 },
    goal: { x: 4, y: 0 },
    obstacles: [{ x: 1, y: 3 }, { x: 2, y: 3 }, { x: 3, y: 1 }, { x: 2, y: 1 }],
    par: 8,
    hint: "Try going up the left wall first, then look for a gap.",
  },
  {
    id: "garage-3",
    title: "Loop Lane",
    width: 6,
    height: 6,
    start: { x: 0, y: 5 },
    goal: { x: 5, y: 0 },
    obstacles: [{ x: 1, y: 4 }, { x: 2, y: 3 }, { x: 3, y: 2 }, { x: 4, y: 1 }],
    par: 10,
    hint: "A staircase of puddles blocks the middle. Try one REPEAT block to climb the left wall and another to roll along the top.",
  },
  {
    id: "garage-4",
    title: "Gear Detour",
    width: 6,
    height: 5,
    start: { x: 0, y: 4 },
    goal: { x: 5, y: 4 },
    obstacles: [{ x: 2, y: 4 }, { x: 2, y: 3 }, { x: 2, y: 2 }, { x: 4, y: 1 }, { x: 4, y: 2 }],
    gems: [{ x: 3, y: 0 }],
    par: 13,
    hint: "Collect the gear before you reach the battery.",
  },
  {
    id: "garage-5",
    title: "Sensor Corridor",
    width: 7,
    height: 3,
    start: { x: 0, y: 1 },
    goal: { x: 6, y: 1 },
    obstacles: [{ x: 2, y: 1 }, { x: 4, y: 1 }],
    par: 8,
    hint: "Use IF path clear right THEN move right ELSE move up inside a loop.",
  },
];
