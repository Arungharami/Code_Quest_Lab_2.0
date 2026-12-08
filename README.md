# Code Quest Lab 2.0

The interactive companion website for **Code Quest Lab — AI & Coding Adventure Workbook for Kids (Volume 01)** by **Arun Kumar Gharami**.

*Small Explorers. Big Ideas. Infinite Possibilities.*

Six browser-based practice labs that match the six missions of the paperback: robot coding, debugging, data, a tiny machine-learning trainer, a simulated prompt studio and an invention studio. It also has book information, parent and teacher resources, and a local learning passport. There are no accounts, no ads and no tracking. Progress stays in the browser.

> **Public repository.** The unpublished manuscript, answer keys, research, print files and production scripts live in a separate private publishing workspace and must never be committed here. `npm run validate:content` and `.gitignore` enforce part of this. Always inspect `git diff --staged` before pushing.

## Quick start

```bash
npm ci
npm run dev          # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run typecheck` | `tsc --noEmit` in strict mode |
| `npm test` | Vitest unit tests for engines, progress store and content |
| `npm run validate:content` | Activity IDs, maze solvability, and a scan for private files and secrets |
| `npm run build` | Production build (all pages are statically generated) |
| `npm run test:e2e` | Playwright: routes, links, labs, axe accessibility, privacy, responsive |
| `npm run verify:qr` | Checks live activity URLs, then writes QR SVGs (production host only) |

Requires Node.js ≥ 20.9 (CI uses Node 22). To use an existing Chromium for Playwright, set `PW_CHROMIUM_PATH=/path/to/chrome`.

## Architecture

```
app/                Next.js App Router pages (all static)
components/         ui, layout, brand (Byte), book, missions, playground, three
content/            public curriculum index (40 activities), missions, glossary, preview text
engines/            framework-free, deterministic learning engines (unit-tested)
  maze-engine/        grid model, validation, BFS shortest path
  robot-interpreter/  move / repeat / if-else interpreter with execution trace
  debugging-engine/   bug levels, counter machine, expected-vs-actual checks
  data-engine/        patterns, grouping, charts, pixels, missing data, prediction
  tiny-ai-engine/     k-nearest-neighbours, threshold rules, metrics, dataset warnings
  prompt-engine/      prompt clarity checks, privacy detector, fictional replies
  invention-engine/   parts, objectives, requirement and scenario checks
lib/                progress store (localStorage), program editing, routes, site config
tests/unit, tests/e2e
scripts/            validate-content, verify-qr
docs/               architecture, testing, privacy, accessibility, rendering, deployment
```

Activity identifiers are stable: `CQL-M01-A01` … `CQL-M06-A36` and `CQL-FP-P37` … `CQL-FP-P40`. The printed URL for activity *n* is `/activity/nn`, for example `/activity/01`.

## Fonts and licences

Space Grotesk, Atkinson Hyperlegible and JetBrains Mono are under the SIL Open Font License 1.1, which allows commercial use. They are self-hosted through `@fontsource`, so no requests go to Google Fonts. Icons: Lucide (ISC). 3D: three.js, @react-three/fiber and drei (MIT).

## Deployment

Vercel project `code-quest-lab-2` is linked to this repository. Pushes to feature branches create preview deployments, and `main` is production. See [docs/deployment.md](docs/deployment.md).

© 2026 Arun Kumar Gharami. "Code Quest Lab" is a working series name; trademark clearance is pending.
