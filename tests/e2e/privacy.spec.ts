import { expect, test } from "@playwright/test";

test("no third-party network requests on key pages", async ({ page, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  const external = new Set<string>();
  page.on("request", (r) => {
    const u = r.url();
    if (!u.startsWith(origin) && !u.startsWith("data:") && !u.startsWith("blob:")) external.add(u);
  });
  for (const p of ["/", "/playground/robot-coder", "/playground/ai-trainer", "/playground/prompt-lab", "/book/preview", "/passport"]) {
    await page.goto(p);
    await page.waitForLoadState("networkidle");
  }
  expect([...external]).toEqual([]);
});

test("3D view loads only on request and makes no external requests", async ({ page, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  const external: string[] = [];
  page.on("request", (r) => !r.url().startsWith(origin) && !r.url().startsWith("data:") && !r.url().startsWith("blob:") && external.push(r.url()));
  await page.goto("/");
  await expect(page.locator("canvas")).toHaveCount(0);
  await page.getByRole("button", { name: /Explore Byte in 3D/ }).click();
  await expect(page.locator("canvas").or(page.getByText(/3D is not available/))).toBeVisible({ timeout: 20_000 });
  expect(external).toEqual([]);
});

test("security headers are set", async ({ request }) => {
  const r = await request.get("/");
  const h = r.headers();
  expect(h["content-security-policy"]).toContain("default-src 'self'");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["x-frame-options"]).toBe("DENY");
});

test("private publishing files are not served", async ({ request }) => {
  for (const p of ["/mission-01-answer-key.pdf", "/answer-key", "/manuscript", "/book-preview/page-087.png", "/book-preview/page-088.png"]) {
    expect((await request.get(p)).status(), p).toBe(404);
  }
});
