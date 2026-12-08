import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = ["/", "/learn", "/missions", "/missions/robot-rescue", "/activity/01", "/playground", "/playground/robot-coder", "/playground/debugger", "/playground/data-lab", "/playground/ai-trainer", "/playground/prompt-lab", "/playground/invention-studio", "/book", "/book/preview", "/book/contents", "/passport", "/glossary", "/parents", "/teachers", "/resources/printables", "/privacy", "/accessibility", "/help"];

for (const theme of ["dark", "light"] as const) {
  test.describe(`axe (${theme} theme)`, () => {
    for (const path of PAGES) {
      test(path, async ({ page }) => {
        await page.addInitScript((t) => localStorage.setItem("cql-theme", t), theme);
        await page.goto(path);
        const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
        const summary = r.violations.map((v) => `${v.id}: ${v.nodes.length} × ${v.nodes[0]?.target.join(" ")}`);
        expect(summary).toEqual([]);
      });
    }
  });
}

test("keyboard: skip link moves focus to main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});
