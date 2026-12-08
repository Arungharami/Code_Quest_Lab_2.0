import { expect, test } from "@playwright/test";

const PAGES = ["/", "/missions", "/playground/robot-coder", "/playground/ai-trainer", "/book/preview", "/passport", "/teachers"];

for (const p of PAGES) {
  test(`no horizontal overflow on ${p}`, async ({ page }) => {
    await page.goto(p);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });
}

test("navigation works at this size", async ({ page }, info) => {
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Open menu" });
  if (await menu.isVisible()) {
    await menu.click();
    await page.getByRole("navigation", { name: "Main mobile" }).getByRole("link", { name: "Missions" }).click();
  } else {
    await page.getByRole("navigation", { name: "Main", exact: true }).getByRole("link", { name: "Missions" }).click();
  }
  await expect(page).toHaveURL(/\/missions$/);
  await page.screenshot({ path: `test-results/screens/${info.project.name}-missions.png` });
});

test("homepage screenshot", async ({ page }, info) => {
  await page.goto("/");
  await page.screenshot({ path: `test-results/screens/${info.project.name}-home.png`, fullPage: true });
});
