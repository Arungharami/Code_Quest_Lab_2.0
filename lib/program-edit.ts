import type { Command, CommandPath, Program } from "@/engines/robot-interpreter";

/** A container is the root list ([]) or a block's body/then/else, e.g. [2, "body"]. */
export type ContainerPath = CommandPath;

export const pathKey = (p: CommandPath) => p.join(".");

export function getList(program: Program, c: ContainerPath): Command[] {
  let list: Command[] = program;
  for (let i = 0; i < c.length; i += 2) {
    const cmd = list[c[i] as number];
    const slot = c[i + 1] as "body" | "then" | "else";
    if (!cmd) return [];
    if (cmd.type === "repeat" && slot === "body") list = cmd.body;
    else if (cmd.type === "if" && (slot === "then" || slot === "else")) list = cmd[slot];
    else return [];
  }
  return list;
}

export function updateList(program: Program, c: ContainerPath, fn: (l: Command[]) => Command[]): Program {
  if (c.length === 0) return fn(program);
  const [idx, slot, ...rest] = c as [number, "body" | "then" | "else", ...CommandPath];
  return program.map((cmd, i) => {
    if (i !== idx) return cmd;
    if (cmd.type === "repeat" && slot === "body") return { ...cmd, body: updateList(cmd.body, rest, fn) };
    if (cmd.type === "if" && (slot === "then" || slot === "else")) return { ...cmd, [slot]: updateList(cmd[slot], rest, fn) };
    return cmd;
  });
}

export function updateAt(program: Program, path: CommandPath, fn: (c: Command) => Command | null): Program {
  const container = path.slice(0, -1);
  const index = path[path.length - 1] as number;
  return updateList(program, container, (l) => l.flatMap((c, i) => (i === index ? (fn(c) ?? []) : [c])));
}

export function move(program: Program, path: CommandPath, delta: -1 | 1): Program {
  const container = path.slice(0, -1);
  const index = path[path.length - 1] as number;
  return updateList(program, container, (l) => {
    const j = index + delta;
    if (j < 0 || j >= l.length) return l;
    const copy = [...l];
    [copy[index], copy[j]] = [copy[j]!, copy[index]!];
    return copy;
  });
}

export function containerExists(program: Program, c: ContainerPath): boolean {
  if (c.length === 0) return true;
  let list: Command[] = program;
  for (let i = 0; i < c.length; i += 2) {
    const cmd = list[c[i] as number];
    const slot = c[i + 1];
    if (!cmd) return false;
    if (cmd.type === "repeat" && slot === "body") list = cmd.body;
    else if (cmd.type === "if" && (slot === "then" || slot === "else")) list = cmd[slot];
    else return false;
  }
  return true;
}
