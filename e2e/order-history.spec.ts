import { test, expect } from "@playwright/test"
import { STORAGE_STATE } from "../playwright.config"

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
    test.use({ storageState: STORAGE_STATE })

    test("shows order history page", async ({ page }) => {
      await page.goto("/account/orders")
      await expect(page.locator("h1")).toHaveText("Order History")
    })

    test("shows empty state for user with no orders", async ({ page }) => {
      await page.goto("/account/orders")
      await expect(
        page.getByText("No orders yet. Your first perfect morning is waiting.")
      ).toBeVisible()
      const ctaLink = page.getByRole("link", { name: "Browse Pairings" })
      await expect(ctaLink).toBeVisible()
      await expect(ctaLink).toHaveAttribute("href", "/moods")
    })

    // These tests need a user with existing orders (seed data fixture)
    test.skip("navigates from order list to order detail", async ({ page }) => {
      await page.goto("/account/orders")
      const firstOrder = page.locator("a[href^='/account/orders/']").first()
      await firstOrder.click()
      await expect(page.locator("h1")).toContainText("Order")
    })

    test.skip("order detail shows items and total", async ({ page }) => {
      await page.goto("/account/orders")
      const firstOrder = page.locator("a[href^='/account/orders/']").first()
      await firstOrder.click()
      await expect(page.locator("h2", { hasText: "Items" })).toBeVisible()
      await expect(page.getByText("Total")).toBeVisible()
    })
  })

  test.describe("account page integration", () => {
    test.use({ storageState: STORAGE_STATE })

    test("account page has link to order history", async ({ page }) => {
      await page.goto("/account")
      const link = page.getByRole("link", { name: "View Order History" })
      await expect(link).toBeVisible()
      await expect(link).toHaveAttribute("href", "/account/orders")
    })
  })
})
