import { describe, expect, it } from "vitest";
import { EMPTY, STORAGE_KEY, completeTask, missionComplete, parse, poweredCells, read, reset, toggleBookMission, update, type StorageLike } from "@/lib/progress";

const mem = (): StorageLike & { data: Record<string, string> } => {
  const data: Record<string, string> = {};
  return { data, getItem: (k) => data[k] ?? null, setItem: (k, v) => void (data[k] = v), removeItem: (k) => void delete data[k] };
};

describe("local progress", () => {
  it("starts empty and ignores corrupt data", () => {
    expect(parse(null)).toEqual(EMPTY);
    expect(parse("{not json")).toEqual(EMPTY);
    expect(parse(JSON.stringify({ version: 9 }))).toEqual(EMPTY);
  });
  it("completes a mission after enough practice tasks", () => {
    let s = EMPTY;
    s = completeTask(s, "robot:garage-1");
    s = completeTask(s, "robot:garage-2");
    expect(missionComplete(s, 1)).toBe(false);
    s = completeTask(s, "robot:garage-3");
    expect(missionComplete(s, 1)).toBe(true);
    expect(poweredCells(s)).toEqual([true, false, false, false, false, false]);
  });
  it("lets learners mark the paper mission done (screen-free path)", () => {
    const s = toggleBookMission(EMPTY, 4);
    expect(missionComplete(s, 4)).toBe(true);
    expect(missionComplete(toggleBookMission(s, 4), 4)).toBe(false);
  });
  it("persists, reloads and resets", () => {
    const store = mem();
    update((s) => completeTask(s, "bug:bug-1"), store);
    expect(JSON.parse(store.data[STORAGE_KEY]!).practice).toEqual(["bug:bug-1"]);
    expect(read(store).practice).toEqual(["bug:bug-1"]);
    reset(store);
    expect(store.data[STORAGE_KEY]).toBeUndefined();
    expect(read(store)).toEqual(EMPTY);
  });
  it("stores no identity fields", () => {
    const store = mem();
    update((s) => completeTask(s, "x"), store);
    expect(Object.keys(JSON.parse(store.data[STORAGE_KEY]!)).sort()).toEqual(["bookMissions", "focusBreaks", "practice", "reflections", "version"]);
  });
});
