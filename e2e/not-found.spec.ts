import { test, expect } from "@playwright/test";

test.describe("404 Page", () => {
  test("displays 404 for non-existent route", async ({ page }) => {
    await page.goto("/this-page-does-not-exist");
    await expect(page.locator("h1")).toContainText("404");
    await expect(page.locator("h2")).toContainText("Page not found");
  });

  test("has a link back to homepage", async ({ page }) => {
    await page.goto("/this-page-does-not-exist");
    const homeLink = page.getByRole("link", { name: "Go home" });
    await expect(homeLink).toBeVisible();
    await homeLink.click();
    await expect(page.locator("h1")).toContainText("Coffee & Vinyl");
  });
});
