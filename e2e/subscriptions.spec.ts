import { test, expect } from "@playwright/test"
import { STORAGE_STATE } from "../playwright.config"

test.describe("Subscriptions", () => {
  test.describe("unauthenticated user", () => {
    test("redirects to login from /account/subscriptions", async ({ page }) => {
      await page.goto("/account/subscriptions")
      await expect(page).toHaveURL(/\/login/)
    })

    test("account page redirects to login", async ({ page }) => {
      await page.goto("/account")
      await expect(page).toHaveURL(/\/login/)
    })
  })

  test.describe("authenticated user", () => {
    test.use({ storageState: STORAGE_STATE })

    test("shows subscription page heading", async ({ page }) => {
      await page.goto("/account/subscriptions")
      await expect(page.locator("h1")).toHaveText("Coffee Subscriptions")
    })

    // Demo user has an active subscription (seeded), so management view is shown
    test("shows management view for subscribed user", async ({ page }) => {
      await page.goto("/account/subscriptions")
      await expect(page.locator("text=Your Subscription").first()).toBeVisible({ timeout: 10000 })
    })

    test("shows current plan info", async ({ page }) => {
      await page.goto("/account/subscriptions")
      await expect(page.getByText("Enthusiast Plan")).toBeVisible()
      await expect(page.getByText("£24.99/month")).toBeVisible()
    })

    test("cancel flow shows confirmation dialog", async ({ page }) => {
      await page.goto("/account/subscriptions")
      const cancelButton = page.getByRole("button", { name: /cancel subscription/i })
      await expect(cancelButton).toBeVisible()
      await cancelButton.click()
      await expect(page.getByText("Are you sure?")).toBeVisible()
      await page.getByRole("button", { name: /keep subscription/i }).click()
      await expect(page.getByText("Are you sure?")).not.toBeVisible()
    })
  })

  // These tests mutate subscription state — run serially and last
  test.describe("subscription actions", () => {
    test.describe.configure({ mode: "serial" })
    test.use({ storageState: STORAGE_STATE })

    test("can pause an active subscription", async ({ page }) => {
      await page.goto("/account/subscriptions")
      // If subscription is paused from a prior run, resume it first
      const resumeBtn = page.getByRole("button", { name: /resume subscription/i })
      if (await resumeBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
        await resumeBtn.click()
        await expect(page.getByRole("button", { name: /pause subscription/i })).toBeVisible({ timeout: 10000 })
      }
      const pauseButton = page.getByRole("button", { name: /pause subscription/i })
      await expect(pauseButton).toBeVisible({ timeout: 10000 })
      await pauseButton.click()
      await expect(page.getByText(/no deliveries are scheduled/i)).toBeVisible({ timeout: 10000 })
    })

    test("can resume a paused subscription", async ({ page }) => {
      await page.goto("/account/subscriptions")
      const resumeButton = page.getByRole("button", { name: /resume subscription/i })
      await expect(resumeButton).toBeVisible({ timeout: 10000 })
      await resumeButton.click()
      await expect(page.getByRole("button", { name: /pause subscription/i })).toBeVisible({ timeout: 10000 })
    })
  })
})
