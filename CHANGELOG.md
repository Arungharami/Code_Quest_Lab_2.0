# Changelog

## 2.0.0 — unreleased (feature/code-quest-lab-v2)

### Added
- Next.js 16 App Router site with 72 public pages (all statically generated), strict TypeScript and Tailwind CSS 4 design tokens for the Code Quest Lab palette.
- Byte master character as one parametric SVG (6 expressions, 3 poses, live power meter, grayscale mode) plus an opt-in real-time 3D Byte (three.js, lazy-loaded).
- Six mission environment illustrations (programmatic SVG) and an interactive mission map tied to the Lab Power Meter.
- Robot Coding Lab: blocks, nesting, loops, IF path-clear sensor, run/pause/step/reset, speed, execution timeline, route comparison, maze builder with solvability check, keyboard coding pad.
- Bug Hunter Lab (5 levels), Data Detective Lab (6 experiments), Tiny AI Trainer (k-NN vs. hand-written rule, metrics, incomplete/unbalanced sets), Prompt Power Studio (simulated, no live AI), Invention Studio (requirements, scenarios, printable plan).
- Local learning passport: badges, reflections, award, focus-break reminders, reset/delete.
- Book pages: overview, 3-page sample reader (zoom, fullscreen, thumbnails, text reading mode), contents for all 40 activities, editions, errata.
- Parents, teachers (curriculum map, classroom ideas, homeschool plan), resources, printables, privacy, accessibility, help, custom 404/error.
- Security headers (CSP, frame denial, nosniff), sitemap, robots.
- Unit tests (Vitest), end-to-end, accessibility (axe) and privacy tests (Playwright), GitHub Actions CI.

### Replaced
- The single-file prototype homepage from PR #1. It failed strict type checking on Vercel, and its features are covered by the new labs.
