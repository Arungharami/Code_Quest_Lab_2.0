import { expect, test } from "@playwright/test";
import { ROUTES } from "@/lib/routes";

test.describe("every route resolves with meaningful content", () => {
  for (const route of ROUTES) {
    test(`GET ${route}`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      expect((await page.locator("main").innerText()).length).toBeGreaterThan(200);
      expect(errors).toEqual([]);
    });
  }
});

test("unknown routes show the custom 404", async ({ page }) => {
  const res = await page.goto("/activity/99");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: /rolled off the map/i })).toBeVisible();
});

test("no broken internal links", async ({ page, request }) => {
  const seen = new Set<string>();
  for (const route of ROUTES.filter((r) => !r.startsWith("/activity/") || r === "/activity/01")) {
    await page.goto(route);
    const hrefs = await page.$$eval("a[href^='/']", (as) => as.map((a) => (a as HTMLAnchorElement).getAttribute("href")!.split("#")[0]!));
    hrefs.forEach((h) => seen.add(h || "/"));
  }
  for (const h of seen) {
    const r = await request.get(h);
    expect(r.status(), h).toBe(200);
  }
});

test("printed activity URLs (QR destinations) resolve to the right activity", async ({ page }) => {
  for (const [slug, title] of [
    ["01", "Guide Byte to the Battery"],
    ["24", "Design an Animal Classifier"],
    ["40", "Complete the Junior AI Engineer Challenge"],
  ]) {
    await page.goto(`/activity/${slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title!);
  }
});
