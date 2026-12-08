"use client";
import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

const get = () => (typeof document === "undefined" ? "dark" : document.documentElement.dataset.theme ?? "dark");
const listeners = new Set<() => void>();

export function ThemeToggle() {
  const theme = useSyncExternalStore(
    (l) => (listeners.add(l), () => listeners.delete(l)),
    get,
    () => "dark",
  );
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line"
      onClick={() => {
        document.documentElement.dataset.theme = next;
        try {
          localStorage.setItem("cql-theme", next);
        } catch {}
        listeners.forEach((l) => l());
      }}
    >
      {theme === "dark" ? <Sun aria-hidden /> : <Moon aria-hidden />}
      <span className="sr-only">Switch to {next} theme</span>
    </button>
  );
}
