# Testing

| Suite | Tool | Covers |
|---|---|---|
| `tests/unit/robot.test.ts` | Vitest | movement, wall and puddle detection, loops, step limit, conditionals, branch paths, gears, route comparison, practice-maze par = BFS optimum, program editing |
| `tests/unit/engines.test.ts` | Vitest | debugging levels (buggy really fails, fixes really pass), data engine, k-NN, accuracy, incomplete/unbalanced sets, prompt checks, privacy flags, invention requirements |
| `tests/unit/progress.test.ts` | Vitest | persistence, corrupt data, mission completion, paper path, reset, no identity fields |
| `tests/unit/content.test.ts` | Vitest | 40 activity IDs, page order and ranges, no answer text, glossary links |
| `tests/e2e/routes.spec.ts` | Playwright | every route returns 200 with one h1 and no console errors; 404; broken internal links; printed activity URLs |
| `tests/e2e/a11y.spec.ts` | axe-core | WCAG 2.0/2.1/2.2 A and AA rules on 23 pages in dark and light themes; skip link |
| `tests/e2e/robot.spec.ts`, `labs.spec.ts` | Playwright | the real labs end to end, including keyboard coding, the debugger fix, AI metrics, the invention test and passport reset |
| `tests/e2e/privacy.spec.ts` | Playwright | zero third-party requests (including 3D), security headers, private files not served |
| `tests/e2e/responsive.spec.ts` | Playwright | desktop, Pixel 7 and 820 px tablet: no horizontal overflow, navigation and menu, screenshots |

Book answer keys are verified separately in the private workspace (`v2-private/qa/test_answer_key.py`, pytest), because those tests contain the answers.

Remaining human testing: screen readers (NVDA, VoiceOver), supervised usability sessions with children aged 8–12 (with consent), teacher review, and physical device and QR scan tests.
