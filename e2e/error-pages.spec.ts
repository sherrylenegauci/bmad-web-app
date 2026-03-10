import { test, expect } from "@playwright/test"

test.describe("404 Page", () => {
  test("displays branded 404 page", async ({ page }) => {
    await page.goto("/this-page-does-not-exist")
    await expect(page.getByText("404")).toBeVisible()
    await expect(page.getByText("Page not found")).toBeVisible()
  })

  test("has navigation links to main sections", async ({ page }) => {
    await page.goto("/this-page-does-not-exist")
    const main = page.locator("#main-content")
    await expect(main.getByRole("link", { name: "Home" })).toBeVisible()
    await expect(main.getByRole("link", { name: "Coffee" })).toBeVisible()
    await expect(main.getByRole("link", { name: "Vinyl" })).toBeVisible()
    await expect(main.getByRole("link", { name: "Moods" })).toBeVisible()
  })

  test("home link navigates to homepage", async ({ page }) => {
    await page.goto("/this-page-does-not-exist")
    await page.locator("#main-content").getByRole("link", { name: "Home" }).click()
    await expect(page).toHaveURL("/")
  })

  test("header and footer remain visible", async ({ page }) => {
    await page.goto("/this-page-does-not-exist")
    await expect(page.getByRole("banner")).toBeVisible()
    await expect(page.getByRole("contentinfo")).toBeVisible()
  })
})
