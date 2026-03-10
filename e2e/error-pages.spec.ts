import { test, expect } from "@playwright/test"

test.describe("404 Page", () => {
  test("shows branded 404 page with navigation links", async ({ page }) => {
    await page.goto("/this-page-does-not-exist")
    await expect(page.getByText("404")).toBeVisible()
    await expect(page.getByText("Page not found")).toBeVisible()
  })

  test("has navigation links to main sections", async ({ page }) => {
    await page.goto("/this-page-does-not-exist")
    await expect(page.getByRole("link", { name: "Home" })).toBeVisible()
    await expect(page.getByRole("link", { name: "Coffee" })).toBeVisible()
    await expect(page.getByRole("link", { name: "Vinyl" })).toBeVisible()
    await expect(page.getByRole("link", { name: "Moods" })).toBeVisible()
  })

  test("home link navigates to homepage", async ({ page }) => {
    await page.goto("/this-page-does-not-exist")
    await page.getByRole("link", { name: "Home" }).click()
    await expect(page).toHaveURL("/")
  })

  test("header and footer remain visible", async ({ page }) => {
    await page.goto("/this-page-does-not-exist")
    await expect(page.getByRole("banner")).toBeVisible()
    await expect(page.getByRole("contentinfo")).toBeVisible()
  })
})
