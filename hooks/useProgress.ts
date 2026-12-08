"use client";
import { useSyncExternalStore } from "react";
import { EMPTY, type ProgressState, read, subscribe } from "@/lib/progress";

export function useProgress(): ProgressState {
  return useSyncExternalStore(subscribe, () => read(), () => EMPTY);
}
