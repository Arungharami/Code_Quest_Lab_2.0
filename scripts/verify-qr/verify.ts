/**
 * Verifies activity destinations on a LIVE production URL and only then writes QR codes.
 * Usage: SITE_URL=https://code-quest-lab-2.vercel.app OUT=../private/qr npm run verify:qr
 * Refuses preview/temporary deployment hosts. Output belongs in the private publishing workspace.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import QRCode from "qrcode";
import { ACTIVITIES } from "../../content/practice-activities/activities.ts";

const site = process.env.SITE_URL;
const out = process.env.OUT;
const only = (process.env.ONLY ?? "").split(",").filter(Boolean);
if (!site || !out) {
  console.error("Set SITE_URL and OUT.");
  process.exit(2);
}
const host = new URL(site).host;
if (/-git-|-[a-z0-9]{9}-|localhost|127\.0\.0\.1/.test(host)) {
  console.error(`Refusing temporary or preview host: ${host}`);
  process.exit(2);
}
mkdirSync(out, { recursive: true });
let failed = 0;
for (const a of ACTIVITIES.filter((x) => !only.length || only.includes(x.slug))) {
  const url = `${site.replace(/\/$/, "")}/activity/${a.slug}`;
  const res = await fetch(url, { redirect: "manual" });
  const html = res.status === 200 ? await res.text() : "";
  const good = res.status === 200 && html.includes(a.title.replace(/'/g, "&#x27;"));
  console.log(`${good ? "OK  " : "FAIL"} ${a.id} ${url} (${res.status})`);
  if (!good) {
    failed++;
    continue;
  }
  writeFileSync(`${out}/${a.id}.svg`, await QRCode.toString(url, { type: "svg", errorCorrectionLevel: "M", margin: 4 }));
}
if (failed) process.exit(1);
console.log("All destinations verified. Scan-test the printed codes on a real device before release.");
