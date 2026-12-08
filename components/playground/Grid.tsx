"use client";
import { Byte } from "@/components/brand/Byte";
import { type Maze, type Pos, coordLabel, isObstacle, samePos } from "@/engines/maze-engine";

export function Grid({
  maze,
  robot,
  trail = [],
  collected = [],
  crashed = false,
  onCell,
  cellLabel,
}: {
  maze: Maze;
  robot: Pos;
  trail?: Pos[];
  collected?: Pos[];
  crashed?: boolean;
  /** When set, cells become buttons (maze builder). */
  onCell?: (p: Pos) => void;
  cellLabel?: (p: Pos) => string;
}) {
  const cells: Pos[] = [];
  for (let y = 0; y < maze.height; y++) for (let x = 0; x < maze.width; x++) cells.push({ x, y });
  const describe = (p: Pos) => {
    const parts: string[] = [coordLabel(maze, p)];
    if (samePos(p, robot)) parts.push("Byte");
    if (samePos(p, maze.goal)) parts.push("battery");
    if (isObstacle(maze, p)) parts.push("oil puddle");
    if ((maze.gems ?? []).some((g) => samePos(g, p)) && !collected.some((c) => samePos(c, p))) parts.push("gear");
    if (trail.some((t) => samePos(t, p))) parts.push("visited");
    return parts.join(", ");
  };
  return (
    <div className="w-full max-w-[min(100%,34rem)]">
      <div
        className="grid gap-1 rounded-2xl border-2 border-line bg-surface-2 p-2"
        style={{ gridTemplateColumns: `repeat(${maze.width}, minmax(0, 1fr))` }}
        role={onCell ? "group" : "img"}
        aria-label={
          onCell
            ? "Maze builder grid"
            : `Lab floor ${maze.width} by ${maze.height}. Byte at ${coordLabel(maze, robot)}, battery at ${coordLabel(maze, maze.goal)}${
                maze.obstacles.length ? `, puddles at ${maze.obstacles.map((o) => coordLabel(maze, o)).join(", ")}` : ""
              }${crashed ? ". Byte stopped before a problem." : "."}`
        }
      >
        {cells.map((p) => {
          const isRobot = samePos(p, robot);
          const isGoal = samePos(p, maze.goal);
          const puddle = isObstacle(maze, p);
          const gear = (maze.gems ?? []).some((g) => samePos(g, p)) && !collected.some((c) => samePos(c, p));
          const visited = trail.some((t) => samePos(t, p));
          const content = (
            <>
              <span className="absolute left-1 top-0.5 font-mono text-[0.6rem] text-muted" aria-hidden>
                {coordLabel(maze, p)}
              </span>
              {puddle && (
                <svg viewBox="0 0 40 40" className="h-3/4 w-3/4" aria-hidden>
                  <path d="M6 24c0-7 8-9 14-9s14 2 14 9-6 9-14 9S6 31 6 24z" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
                  <path d="M12 22h6M22 26h6" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
                </svg>
              )}
              {isGoal && !isRobot && (
                <svg viewBox="0 0 40 40" className="h-3/4 w-3/4" aria-hidden>
                  <rect x="11" y="8" width="18" height="28" rx="3" fill="#0b1a33" stroke="#a3e635" strokeWidth="2.5" />
                  <rect x="16" y="4" width="8" height="4" fill="#a3e635" />
                  <path d="M18 26l4-7v5l4-1-4 7v-5z" fill="#a3e635" />
                </svg>
              )}
              {gear && (
                <svg viewBox="0 0 40 40" className="h-2/3 w-2/3" aria-hidden>
                  <circle cx="20" cy="20" r="9" fill="none" stroke="#fbbf24" strokeWidth="5" strokeDasharray="5 3" />
                  <circle cx="20" cy="20" r="3" fill="#fbbf24" />
                </svg>
              )}
              {isRobot && (
                <span className={`relative ${crashed ? "animate-pulse" : ""}`}>
                  <Byte size={40} expression={crashed ? "oops" : isGoal ? "proud" : "smile"} title="" />
                </span>
              )}
            </>
          );
          const cls = `relative grid aspect-square place-items-center rounded-lg border ${
            visited ? "border-cyan-ink bg-cyan/15" : "border-line bg-surface"
          } ${puddle ? "bg-[#0f172a]" : ""}`;
          return onCell ? (
            <button key={`${p.x},${p.y}`} type="button" className={`${cls} hover:border-cyan-ink`} onClick={() => onCell(p)} aria-label={cellLabel ? cellLabel(p) : describe(p)}>
              {content}
            </button>
          ) : (
            <div key={`${p.x},${p.y}`} className={cls}>
              {content}
            </div>
          );
        })}
      </div>
      <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
        <span>Byte = start</span>
        <span>Battery = goal</span>
        <span>Dark puddle = no entry</span>
        {(maze.gems ?? []).length > 0 && <span>Gear = collect first</span>}
        <span>Squares Byte visits are outlined</span>
      </p>
    </div>
  );
}
