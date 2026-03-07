import { test, expect } from "@playwright/test";

test.describe("Homepage", () => {
  test("loads and displays welcome heading", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toContainText("Welcome");
  });

  test("has correct page title", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Sherrylenegauci/);
  });
});
