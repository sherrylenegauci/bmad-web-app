import { test, expect } from "@playwright/test";

test.describe("Homepage", () => {
  test("loads and displays welcome heading", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toContainText("Coffee & Vinyl");
  });

  test("has correct page title", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Sherrylenegauci/);
  });

  test("shows Explore Coffee link", async ({ page }) => {
    await page.goto("/");
    const browseLink = page.getByRole("link", { name: /explore coffee/i });
    await expect(browseLink).toBeVisible();
    await expect(browseLink).toHaveAttribute("href", "/products/coffee");
  });
});
