import { describe, expect, it } from "vitest";
import { ACTIVITIES } from "@/content/practice-activities/activities";
import { MISSIONS } from "@/content/public-missions/missions";

describe("activity identifiers", () => {
  it("has 36 mission activities and 4 projects with stable ids", () => {
    expect(ACTIVITIES).toHaveLength(40);
    ACTIVITIES.forEach((a, i) => {
      const n = i + 1;
      expect(a.number).toBe(n);
      expect(a.slug).toBe(String(n).padStart(2, "0"));
      if (n <= 36) {
        expect(a.id).toBe(`CQL-M${String(Math.ceil(n / 6)).padStart(2, "0")}-A${String(n).padStart(2, "0")}`);
        expect(a.mission).toBe(Math.ceil(n / 6));
      } else {
        expect(a.id).toBe(`CQL-FP-P${n}`);
        expect(a.kind).toBe("project");
      }
    });
  });
  it("book pages increase and fall within the 104-page interior", () => {
    const pages = ACTIVITIES.map((a) => a.bookPage);
    expect([...pages].sort((a, b) => a - b)).toEqual(pages);
    expect(Math.max(...pages)).toBeLessThanOrEqual(104);
  });
  it("every activity sits inside its mission's page range", () => {
    for (const a of ACTIVITIES.filter((x) => x.mission)) {
      const m = MISSIONS[a.mission! - 1]!;
      const next = MISSIONS[a.mission!]?.bookPage ?? 79;
      expect(a.bookPage).toBeGreaterThan(m.bookPage);
      expect(a.bookPage).toBeLessThan(next);
    }
  });
  it("public content contains no answer-key text", () => {
    const blob = JSON.stringify(ACTIVITIES).toLowerCase();
    expect(blob).not.toMatch(/answer key|solution:|answers:/);
  });
});

import { GLOSSARY } from "@/content/glossary/glossary";
describe("glossary links", () => {
  it("every mission concept has a glossary entry", () => {
    const terms = new Set(GLOSSARY.map((t) => t.term.toLowerCase()));
    for (const m of MISSIONS) for (const c of m.concepts) expect(terms.has(c)).toBe(true);
  });
});
