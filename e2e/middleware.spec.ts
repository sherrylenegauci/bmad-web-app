import { test, expect } from "@playwright/test"

test.describe("Middleware - Protected Route Redirects", () => {
  test("redirects /account to login when unauthenticated", async ({ page }) => {
    await page.goto("/account")
    await expect(page).toHaveURL(/\/login/)
  })

  test("does not redirect /checkout (guest checkout allowed)", async ({ page }) => {
    await page.goto("/checkout")
    const url = page.url()
    expect(url).not.toContain("/login")
  })

  test("redirects /account/settings to login when unauthenticated", async ({ page }) => {
    await page.goto("/account/settings")
    await expect(page).toHaveURL(/\/login/)
  })

  test("does not redirect public pages", async ({ page }) => {
    await page.goto("/")
    await expect(page).toHaveURL("/")
    await expect(page.locator("h1")).toContainText("Coffee & Vinyl")
  })

  test("does not redirect login page", async ({ page }) => {
    await page.goto("/login")
    await expect(page).toHaveURL("/login")
  })

  test("does not redirect register page", async ({ page }) => {
    await page.goto("/register")
    await expect(page).toHaveURL("/register")
  })
})
