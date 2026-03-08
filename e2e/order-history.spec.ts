import { test, expect } from "@playwright/test"

test.describe("Order History", () => {
  test.describe("unauthenticated user", () => {
    test("redirects to login from /account/orders", async ({ page }) => {
      await page.goto("/account/orders")
      await expect(page).toHaveURL(/\/login/)
    })

    test("redirects to login from order detail page", async ({ page }) => {
      await page.goto("/account/orders/some-fake-id")
      await expect(page).toHaveURL(/\/login/)
    })
  })

  test.describe("authenticated user", () => {
    // These tests require a logged-in session.
    // In a real CI setup, you would use a storageState fixture or
    // login programmatically before each test. For now, we document
    // the expected flows as skipped tests that can be enabled once
    // the auth fixture is available.

    test.skip("shows order history page with orders list", async ({ page }) => {
      await page.goto("/account/orders")
      await expect(page.locator("h1")).toHaveText("Order History")
    })

    test.skip("navigates from order list to order detail", async ({ page }) => {
      await page.goto("/account/orders")
      const firstOrder = page.locator("a[href^='/account/orders/']").first()
      await firstOrder.click()
      await expect(page.locator("h1")).toContainText("Order")
      await expect(page.locator('nav[aria-label="Breadcrumb"]')).toBeVisible()
    })

    test.skip("shows empty state for user with no orders", async ({ page }) => {
      await page.goto("/account/orders")
      await expect(
        page.getByText("No orders yet. Your first perfect morning is waiting.")
      ).toBeVisible()
      const ctaLink = page.getByRole("link", { name: "Browse Pairings" })
      await expect(ctaLink).toBeVisible()
      await expect(ctaLink).toHaveAttribute("href", "/moods")
    })

    test.skip("order detail shows items and total", async ({ page }) => {
      await page.goto("/account/orders")
      const firstOrder = page.locator("a[href^='/account/orders/']").first()
      await firstOrder.click()

      await expect(page.locator("h2", { hasText: "Items" })).toBeVisible()
      await expect(page.getByText("Total")).toBeVisible()
    })

    test.skip("order detail shows breadcrumb navigation", async ({ page }) => {
      await page.goto("/account/orders")
      const firstOrder = page.locator("a[href^='/account/orders/']").first()
      await firstOrder.click()

      const breadcrumb = page.locator('nav[aria-label="Breadcrumb"]')
      await expect(breadcrumb).toBeVisible()
      await expect(breadcrumb.getByText("Home")).toBeVisible()
      await expect(breadcrumb.getByText("Account")).toBeVisible()
      await expect(breadcrumb.getByText("Orders")).toBeVisible()
    })
  })

  test.describe("account page integration", () => {
    test.skip("account page has link to order history", async ({ page }) => {
      await page.goto("/account")
      const link = page.getByRole("link", { name: "View Order History" })
      await expect(link).toBeVisible()
      await expect(link).toHaveAttribute("href", "/account/orders")
    })
  })
})
