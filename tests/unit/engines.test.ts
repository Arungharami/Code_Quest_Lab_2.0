import { describe, expect, it } from "vitest";
import { BUG_LEVELS, checkCounter, checkGrid, counterNumbers, runCounter, setCounterNumber, type CounterBugLevel, type GridBugLevel } from "@/engines/debugging-engine";
import { countOn, decodeRows, extend, findRules, missingReport, predictionRange, runLength, summarize } from "@/engines/data-engine";
import { PRESETS, TEST_SET, datasetWarnings, evaluate, pick, predictKnn, predictRule, ROCK_POOL } from "@/engines/tiny-ai-engine";
import { buildPrompt, checkPrompt, privacyFlags } from "@/engines/prompt-engine";
import { OBJECTIVES, PARTS, checkDesign } from "@/engines/invention-engine";
import { shortestPath } from "@/engines/maze-engine";
import { moves } from "@/engines/robot-interpreter";

describe("debugging engine", () => {
  it("every buggy program really fails before it is fixed", () => {
    for (const l of BUG_LEVELS) {
      if (l.kind === "grid") expect(checkGrid(l, l.buggy).fixed).toBe(false);
      else expect(checkCounter(l, l.buggy).fixed).toBe(false);
    }
  });
  it("every grid level can be fixed", () => {
    for (const l of BUG_LEVELS.filter((x): x is GridBugLevel => x.kind === "grid")) {
      const path = shortestPath(l.maze)!;
      expect(checkGrid(l, moves(...path)).fixed).toBe(true);
    }
  });
  it("counter levels: tracing and fixing by changing one editable number", () => {
    const toolbox = BUG_LEVELS[0] as CounterBugLevel;
    expect(runCounter(toolbox.buggy)).toEqual([0, 4, 6, 11]);
    const fixed = setCounterNumber(toolbox.buggy, 2, 3);
    expect(checkCounter(toolbox, fixed).fixed).toBe(true);
    const factory = BUG_LEVELS[3] as CounterBugLevel;
    expect(runCounter(factory.buggy)).toEqual([0, 2, 4, 6, 5]);
    expect(counterNumbers(factory.buggy)).toEqual([3, 2, 1]);
    expect(checkCounter(factory, setCounterNumber(factory.buggy, 0, 4)).fixed).toBe(true);
  });
  it("explains a wrong answer instead of only marking it", () => {
    const c = checkCounter(BUG_LEVELS[0] as CounterBugLevel, (BUG_LEVELS[0] as CounterBugLevel).buggy);
    expect(c.explanation).toMatch(/2 too many/);
  });
  it("the swapped-branch level is fixed by swapping branches back", () => {
    const l = BUG_LEVELS[4] as GridBugLevel;
    const cmd = l.buggy[0]!;
    if (cmd.type !== "repeat" || cmd.body[0]!.type !== "if") throw new Error("shape");
    const iff = cmd.body[0]!;
    const fixed = [{ ...cmd, body: [{ ...iff, then: iff.else, else: iff.then }] }];
    expect(checkGrid(l, fixed).fixed).toBe(true);
  });
});

describe("data engine", () => {
  it("finds repeating, add and alternating rules", () => {
    expect(findRules(["A", "B", "B", "A", "B", "B"])[0]).toEqual({ kind: "repeat", cycle: ["A", "B", "B"] });
    const add = findRules([3, 7, 11, 15]);
    expect(add).toContainEqual({ kind: "add", step: 4 });
    expect(extend([3, 7, 11, 15], add.find((r) => r.kind === "add")!, 2)).toEqual([19, 23]);
    const alt = findRules([1, 3, 4, 6, 7]).find((r) => r.kind === "alternate")!;
    expect(extend([1, 3, 4, 6, 7], alt, 2)).toEqual([9, 10]);
  });
  it("summarizes bar data with ties", () => {
    const s = summarize([{ label: "Mon", value: 2 }, { label: "Tue", value: 6 }, { label: "Wed", value: 6 }]);
    expect(s).toMatchObject({ total: 14, max: 6, mostLabels: ["Tue", "Wed"] });
  });
  it("decodes pixels and run-length encodes", () => {
    const g = decodeRows(["00100", "01110", "11111"]);
    expect(countOn(g)).toBe(9);
    expect(runLength("01110")).toBe("W1 B3 W1");
  });
  it("treats missing data as unknown, not zero", () => {
    const r = missingReport([5, null, 3, null, 2]);
    expect(r.knownSum).toBe(10);
    expect(r.missingIndexes).toEqual([1, 3]);
    expect(r.trueTotalKnown).toBe(false);
  });
  it("computes a prediction range", () => {
    expect(predictionRange([3, 5, 4, 6, 4])).toEqual({ min: 3, max: 6, median: 4, mean: 4.4 });
  });
});

describe("tiny AI engine", () => {
  it("classifies by nearest neighbours deterministically", () => {
    const train = pick(PRESETS.balanced);
    expect(predictKnn(train, { glow: 9, bumps: 1 }).label).toBe("Crystal");
    expect(predictKnn(train, { glow: 1, bumps: 9 }).label).toBe("Pebble");
    expect(predictKnn([], { glow: 1, bumps: 1 }).label).toBeNull();
  });
  it("computes correct, incorrect, total and accuracy", () => {
    const train = pick(PRESETS.balanced);
    const m = evaluate(TEST_SET, (p) => predictKnn(train, p, 1).label);
    expect(m.total).toBe(TEST_SET.length);
    expect(m.correct + m.incorrect).toBe(m.total);
    expect(m.accuracy).toBe(Math.round((m.correct / m.total) * 100));
  });
  it("an incomplete training set can never predict the missing label", () => {
    const train = pick(PRESETS.incomplete);
    const m = evaluate(TEST_SET, (p) => predictKnn(train, p).label);
    expect(m.mistakes.every((x) => x.example.label === "Pebble")).toBe(true);
    expect(m.accuracy).toBe(50);
    expect(datasetWarnings(train).join(" ")).toMatch(/no Pebble/);
  });
  it("warns about unbalanced sets", () => {
    expect(datasetWarnings(pick(PRESETS.unbalanced)).join(" ")).toMatch(/unbalanced/);
  });
  it("using the whole pool scores at least as well as the balanced preset", () => {
    const a = evaluate(TEST_SET, (p) => predictKnn(pick(PRESETS.balanced), p).label).accuracy!;
    const b = evaluate(TEST_SET, (p) => predictKnn(ROCK_POOL, p).label).accuracy!;
    expect(b).toBeGreaterThanOrEqual(a);
  });
  it("threshold rules are rule-based, not learned", () => {
    expect(predictRule({ feature: "glow", threshold: 5, above: "Crystal", below: "Pebble" }, { glow: 5, bumps: 9 })).toBe("Crystal");
  });
});

describe("prompt engine", () => {
  it("scores a clear prompt 5/5", () => {
    expect(checkPrompt("Write a friendly sign for lab visitors asking them to keep the lab tidy, in two sentences.").score).toBe(5);
  });
  it("finds what is missing in a vague prompt", () => {
    const r = checkPrompt("Write something.");
    expect(r.checks.filter((c) => !c.ok).map((c) => c.id)).toEqual(["topic", "audience", "length"]);
  });
  it("flags private information", () => {
    const kinds = privacyFlags("my name is Sam, email sam@example.com, I live at 12 Oak Street, password 1234").map((f) => f.kind);
    expect(kinds).toEqual(expect.arrayContaining(["email", "address", "password", "full-name"]));
  });
  it("builds a prompt from fields", () => {
    expect(buildPrompt({ task: "Write", topic: "a poem about rain", audience: "my class", length: "four lines", tone: "" })).toBe(
      "Write a poem about rain for my class. Keep it to four lines.",
    );
  });
});

describe("invention engine", () => {
  it("every objective can be satisfied with available parts", () => {
    for (const o of OBJECTIVES) {
      const caps = new Set(PARTS.flatMap((p) => p.provides));
      expect(o.requires.every((r) => caps.has(r.capability))).toBe(true);
    }
  });
  it("reports missing requirements and failing scenarios", () => {
    const garden = OBJECTIVES[0]!;
    const r = checkDesign(garden, ["body-post", "battery", "controller"]);
    expect(r.ready).toBe(false);
    expect(r.requirements.filter((x) => !x.met).map((x) => x.capability)).toEqual(["stop", "sense-moisture", "water"]);
    const ok = checkDesign(garden, ["body-post", "battery", "controller", "stop", "sensor-moisture", "pump"]);
    expect(ok.ready).toBe(true);
  });
});
