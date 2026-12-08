# Architecture

**Static first.** Every page is pre-rendered at build time (`○`/`●` in the build output). There is no server code, database, API route or external service. Interactive labs are client components that call framework-free engines in `engines/`.

**Engines are pure and deterministic.** Each engine takes data in and returns results with no randomness and no DOM access, so it can be unit-tested directly. The robot interpreter really executes programs and records a step trace (`TraceStep[]`) that the UI animates. Success is computed from the final state, never assumed.

**Progress** (`lib/progress.ts`) is a tiny external store over `localStorage` key `cql-progress-v1`, read with `useSyncExternalStore`. Data is validated on read, capped in size and holds no identity fields. A mission's power cell lights when enough practice tasks are complete *or* the learner ticks the paper mission, so screen-free completion counts.

**Content boundary.** `content/practice-activities/activities.ts` was generated from the private canonical manuscript index and holds titles, pages, levels, objectives and a two-sentence story hook only. Puzzle data and answers stay private. The website labs use original puzzles so they never reveal book answers.

**3D** is opt-in (`components/three`), loaded with `next/dynamic` only after the learner presses "Explore Byte in 3D". It uses no external environment maps or models, so it makes no network requests.
