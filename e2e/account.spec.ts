import { test, expect } from "@playwright/test"

test.describe("Account Page - Unauthenticated", () => {
  test("redirects to login when not authenticated", async ({ page }) => {
    await page.goto("/account")
    await page.waitForURL("**/login**")
    await expect(page).toHaveURL(/\/login/)
  })
})

test.describe("Account Page - Form UI", () => {
  // These tests verify the form renders correctly when accessed
  // Full authenticated flow requires test auth helpers (deferred)

  test("login page is accessible from account redirect", async ({ page }) => {
    await page.goto("/account")
    await page.waitForURL("**/login**")
    await expect(page.getByRole("button", { name: /sign in/i })).toBeVisible()
  })
})

test.describe("Homepage Account Link", () => {
  test("shows sign in and sign up links when not authenticated", async ({ page }) => {
    await page.goto("/")
    await expect(page.getByRole("link", { name: /sign in/i })).toBeVisible()
    await expect(page.getByRole("link", { name: /sign up/i })).toBeVisible()
  })
})
