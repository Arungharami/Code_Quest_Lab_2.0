/**
 * Local learning passport. Stored only in this browser's localStorage.
 * Contains no names, emails or other identity information.
 */
import { MISSIONS } from "@/content/public-missions/missions";

export const STORAGE_KEY = "cql-progress-v1";

export interface ProgressState {
  version: 1;
  /** Completed practice task ids, e.g. "robot:garage-1" */
  practice: string[];
  /** Missions the learner marked as finished in the paper book */
  bookMissions: number[];
  /** Optional short reflections, kept on this device only */
  reflections: Record<string, string>;
  focusBreaks: boolean;
}

export const EMPTY: ProgressState = { version: 1, practice: [], bookMissions: [], reflections: {}, focusBreaks: true };

export interface StorageLike {
  getItem(k: string): string | null;
  setItem(k: string, v: string): void;
  removeItem(k: string): void;
}

export function parse(raw: string | null): ProgressState {
  if (!raw) return EMPTY;
  try {
    const d = JSON.parse(raw) as Partial<ProgressState>;
    if (d.version !== 1) return EMPTY;
    return {
      version: 1,
      practice: Array.isArray(d.practice) ? d.practice.filter((x): x is string => typeof x === "string").slice(0, 200) : [],
      bookMissions: Array.isArray(d.bookMissions) ? d.bookMissions.filter((n): n is number => Number.isInteger(n) && n >= 1 && n <= 6) : [],
      reflections:
        d.reflections && typeof d.reflections === "object"
          ? Object.fromEntries(Object.entries(d.reflections).filter(([, v]) => typeof v === "string").map(([k, v]) => [k, (v as string).slice(0, 500)]))
          : {},
      focusBreaks: d.focusBreaks !== false,
    };
  } catch {
    return EMPTY;
  }
}

export function missionComplete(s: ProgressState, n: number): boolean {
  const m = MISSIONS.find((x) => x.number === n);
  if (!m) return false;
  if (s.bookMissions.includes(n)) return true;
  return m.practice.filter((t) => s.practice.includes(t.id)).length >= m.needed;
}

export function poweredCells(s: ProgressState): boolean[] {
  return MISSIONS.map((m) => missionComplete(s, m.number));
}

export const completeTask = (s: ProgressState, id: string): ProgressState =>
  s.practice.includes(id) ? s : { ...s, practice: [...s.practice, id] };

export const toggleBookMission = (s: ProgressState, n: number): ProgressState => ({
  ...s,
  bookMissions: s.bookMissions.includes(n) ? s.bookMissions.filter((x) => x !== n) : [...s.bookMissions, n].sort(),
});

export const setReflection = (s: ProgressState, key: string, text: string): ProgressState => ({
  ...s,
  reflections: { ...s.reflections, [key]: text.slice(0, 500) },
});

// ---------- tiny external store ----------
type Listener = () => void;
const listeners = new Set<Listener>();
let cache: { raw: string | null; state: ProgressState } | null = null;

function storage(): StorageLike | null {
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function read(store: StorageLike | null = storage()): ProgressState {
  const raw = store?.getItem(STORAGE_KEY) ?? null;
  if (cache && cache.raw === raw) return cache.state;
  cache = { raw, state: parse(raw) };
  return cache.state;
}

export function write(next: ProgressState, store: StorageLike | null = storage()) {
  store?.setItem(STORAGE_KEY, JSON.stringify(next));
  listeners.forEach((l) => l());
}

export function update(fn: (s: ProgressState) => ProgressState, store: StorageLike | null = storage()) {
  write(fn(read(store)), store);
}

export function reset(store: StorageLike | null = storage()) {
  store?.removeItem(STORAGE_KEY);
  cache = null;
  listeners.forEach((l) => l());
}

export function subscribe(l: Listener) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => e.key === STORAGE_KEY && l();
  if (typeof window !== "undefined") window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(l);
    if (typeof window !== "undefined") window.removeEventListener("storage", onStorage);
  };
}
