import { expect, test } from "@playwright/test";

test("solve a floor with blocks, run it, and power progress is saved", async ({ page }) => {
  await page.goto("/playground/robot-coder");
  const blocks = page.getByRole("group", { name: "Command blocks" });
  for (let i = 0; i < 3; i++) await blocks.getByRole("button", { name: "right" }).click();
  await page.getByRole("combobox", { name: "Speed" }).selectOption({ label: "Fast" });
  await page.getByRole("button", { name: "Run" }).click();
  await expect(page.getByText(/Byte reached the battery/)).toBeVisible();
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem("cql-progress-v1") ?? "{}"));
  expect(stored.practice).toContain("robot:garage-1");
});

test("errors are detected and explained, not faked", async ({ page }) => {
  await page.goto("/playground/robot-coder");
  await page.getByRole("group", { name: "Command blocks" }).getByRole("button", { name: "down" }).click();
  await page.getByRole("button", { name: "Step" }).click();
  await expect(page.getByText(/off the floor/)).toBeVisible();
});

test("keyboard coding pad adds moves and runs", async ({ page }) => {
  await page.goto("/playground/robot-coder");
  await page.getByLabel(/Keyboard coding pad/).focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("list", { name: "Program blocks" }).getByRole("listitem")).toHaveCount(3);
  await page.keyboard.press("Enter");
  await expect(page.getByText(/Byte reached the battery/)).toBeVisible({ timeout: 10_000 });
});

test("loops nest blocks and step through the timeline", async ({ page }) => {
  await page.goto("/playground/robot-coder");
  const blocks = page.getByRole("group", { name: "Command blocks" });
  await blocks.getByRole("button", { name: "repeat" }).click();
  await page.getByRole("button", { name: "add here" }).click();
  await blocks.getByRole("button", { name: "right" }).click();
  await page.getByRole("spinbutton").fill("3");
  await page.getByRole("button", { name: "Step" }).click();
  await expect(page.getByText("Loop, round 1.")).toBeVisible();
});
