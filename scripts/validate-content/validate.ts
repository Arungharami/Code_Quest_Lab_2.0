/**
 * Validates the public content index and checks that no private publishing material
 * is present in the repository. Run: npm run validate:content
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { ACTIVITIES } from "../../content/practice-activities/activities.ts";
import { MISSIONS } from "../../content/public-missions/missions.ts";
import { PRACTICE_MAZES, shortestPath, validateMaze } from "../../engines/maze-engine/index.ts";

const errors: string[] = [];
const ok = (cond: unknown, msg: string) => !cond && errors.push(msg);

// 1. Activity identifiers and mapping
ok(ACTIVITIES.length === 40, `expected 40 activities, found ${ACTIVITIES.length}`);
const ids = new Set(ACTIVITIES.map((a) => a.id));
ok(ids.size === 40, "activity ids must be unique");
for (const a of ACTIVITIES) {
  const want = a.number <= 36 ? `CQL-M${String(Math.ceil(a.number / 6)).padStart(2, "0")}-A${String(a.number).padStart(2, "0")}` : `CQL-FP-P${a.number}`;
  ok(a.id === want, `${a.id} should be ${want}`);
  ok(a.bookPage >= 1 && a.bookPage <= 104, `${a.id} page ${a.bookPage} out of range`);
  ok(a.extension.href.startsWith("/"), `${a.id} extension must be a site path`);
}
ok(MISSIONS.length === 6, "expected six missions");

// 2. Practice mazes are solvable and their stated par is the true optimum
for (const m of PRACTICE_MAZES) {
  ok(validateMaze(m).length === 0, `maze ${m.id} invalid`);
  ok(shortestPath(m)?.length === m.par, `maze ${m.id} par mismatch`);
}

// 3. Privacy boundary: no private publishing files in the repo
const root = new URL("../..", import.meta.url).pathname;
const SKIP = new Set(["node_modules", ".next", ".git", "test-results", "playwright-report"]);
const BLOCK = [/answer[-_ ]?key/i, /interior.*\.pdf$/i, /cover.*\.pdf$/i, /manuscript/i, /\.zip$/i, /^\.env(?!\.example)/];
const ALLOWED_PREVIEW = new Set(["cover-front.png", "page-007.png", "page-008.png", "page-009.png"]);
const walk = (dir: string) => {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const p = join(dir, name);
    const rel = relative(root, p);
    if (statSync(p).isDirectory()) walk(p);
    else {
      if (BLOCK.some((r) => r.test(name)) && !rel.startsWith("scripts/validate-content")) errors.push(`private-looking file in repo: ${rel}`);
      if (rel.startsWith("public/book-preview/") && !ALLOWED_PREVIEW.has(name)) errors.push(`unapproved book page in public/: ${rel}`);
      if (/\.(ts|tsx|md|json)$/.test(name) && !rel.includes("package-lock")) {
        const text = readFileSync(p, "utf8");
        if (/sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|-----BEGIN (RSA|EC|OPENSSH) PRIVATE KEY/.test(text)) errors.push(`possible secret in ${rel}`);
      }
    }
  }
};
walk(root);

if (errors.length) {
  console.error("Content validation failed:\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log(`Content OK: ${ACTIVITIES.length} activities, ${MISSIONS.length} missions, ${PRACTICE_MAZES.length} practice mazes, no private files.`);
