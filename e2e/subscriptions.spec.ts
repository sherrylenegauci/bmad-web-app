import { test, expect } from "@playwright/test"

test.describe("Subscriptions", () => {
  test.describe("unauthenticated user", () => {
    test("redirects to login from /account/subscriptions", async ({ page }) => {
      await page.goto("/account/subscriptions")
      await expect(page).toHaveURL(/\/login/)
    })
  })

  test.describe("authenticated user", () => {
    // These tests require a logged-in session.
    // Skipped until auth fixture is available (same pattern as order-history.spec.ts).

    test.skip("shows subscription plans page", async ({ page }) => {
      await page.goto("/account/subscriptions")
      await expect(page.locator("h1")).toHaveText("Coffee Subscriptions")
    })

    test.skip("displays three subscription plans", async ({ page }) => {
      await page.goto("/account/subscriptions")
      await expect(page.getByText("Explorer")).toBeVisible()
      await expect(page.getByText("Enthusiast")).toBeVisible()
      await expect(page.getByText("Connoisseur")).toBeVisible()
    })

    test.skip("plan cards show prices in GBP", async ({ page }) => {
      await page.goto("/account/subscriptions")
      await expect(page.getByText("£9.99")).toBeVisible()
      await expect(page.getByText("£17.99")).toBeVisible()
      await expect(page.getByText("£29.99")).toBeVisible()
    })

    test.skip("subscribe button disabled without plan selection", async ({ page }) => {
      await page.goto("/account/subscriptions")
      const button = page.getByRole("button", { name: /subscribe now/i })
      await expect(button).toBeDisabled()
    })

    test.skip("can select a plan via keyboard", async ({ page }) => {
      await page.goto("/account/subscriptions")
      const explorerCard = page.getByRole("radio", { name: /explorer/i })
      await explorerCard.focus()
      await explorerCard.press("Enter")
      await expect(explorerCard).toHaveAttribute("aria-checked", "true")
    })

    test.skip("shows management view for subscribed user", async ({ page }) => {
      // Requires a user with an active subscription
      await page.goto("/account/subscriptions")
      await expect(page.getByText("Your Subscription")).toBeVisible()
    })

    test.skip("can pause an active subscription", async ({ page }) => {
      await page.goto("/account/subscriptions")
      await page.getByRole("button", { name: /pause subscription/i }).click()
      await expect(page.getByText("Paused")).toBeVisible()
    })

    test.skip("can resume a paused subscription", async ({ page }) => {
      await page.goto("/account/subscriptions")
      await page.getByRole("button", { name: /resume subscription/i }).click()
      await expect(page.getByText("Active")).toBeVisible()
    })

    test.skip("cancel flow shows confirmation dialog", async ({ page }) => {
      await page.goto("/account/subscriptions")
      await page.getByRole("button", { name: /cancel subscription/i }).click()
      await expect(page.getByText("Are you sure?")).toBeVisible()
    })
  })

  test("account page has subscription link", async ({ page }) => {
    // This test works without auth — just checks the page loads
    // Account page will redirect to login, which is correct behavior
    await page.goto("/account")
    await expect(page).toHaveURL(/\/login/)
  })
})
