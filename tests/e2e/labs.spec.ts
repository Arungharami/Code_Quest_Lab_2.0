import { expect, test } from "@playwright/test";

test("debugger: fix the toolbox count by changing one number", async ({ page }) => {
  await page.goto("/playground/debugger");
  await page.getByRole("spinbutton", { name: /Number 3/ }).fill("3");
  await page.getByRole("button", { name: "Test the fix" }).click();
  await expect(page.getByText("Bug fixed!")).toBeVisible();
});

test("tiny AI: train, test, and see metrics", async ({ page }) => {
  await page.goto("/playground/ai-trainer");
  await page.getByRole("button", { name: /Incomplete set/ }).click();
  await expect(page.getByText(/no Pebble examples/)).toBeVisible();
  await page.getByRole("button", { name: /Train/ }).click();
  await expect(page.getByText("Accuracy")).toBeVisible();
  await expect(page.getByText("50%")).toBeVisible();
});

test("prompt lab flags private information", async ({ page }) => {
  await page.goto("/playground/prompt-lab");
  await page.getByLabel(/Improve this instruction/).fill("Write a sign for lab visitors in two sentences. My email is a@b.co");
  await expect(page.getByText(/looks like an email address/)).toBeVisible();
});

test("invention studio: requirements and tests", async ({ page }) => {
  await page.goto("/playground/invention-studio");
  for (const p of ["Garden post", "Rechargeable battery", "Control board", "Stop switch", "Moisture sensor", "Water pump"]) await page.getByRole("button", { name: new RegExp(p) }).click();
  await page.getByRole("button", { name: /Run the test scenarios/ }).click();
  await expect(page.getByText(/Every test passes/)).toBeVisible();
});

test("passport: progress persists across reloads and can be deleted", async ({ page }) => {
  await page.goto("/missions/train-tiny-ai");
  await page.getByLabel(/I finished Mission 4 in my book/).check();
  await page.reload();
  await expect(page.getByText("Power cell 4 is restored!")).toBeVisible();
  await page.goto("/passport");
  await expect(page.getByRole("list", { name: /1 of 6 cells lit/ }).first()).toBeVisible();
  await page.getByRole("button", { name: /Reset and delete progress/ }).click();
  await page.getByRole("button", { name: /Yes, delete everything/ }).click();
  expect(await page.evaluate(() => localStorage.getItem("cql-progress-v1"))).toBeNull();
  await expect(page.getByRole("list", { name: /0 of 6 cells lit/ }).first()).toBeVisible();
});
