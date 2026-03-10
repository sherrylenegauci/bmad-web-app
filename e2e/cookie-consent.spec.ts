import { test, expect } from "@playwright/test"
import { STORAGE_STATE } from "../playwright.config"

test.describe("Cookie Consent Banner", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/")
    await page.evaluate(() => localStorage.clear())
  })

  test("shows cookie banner on first visit", async ({ page }) => {
    await page.goto("/")
    const banner = page.getByRole("dialog", { name: /cookie consent/i })
    await expect(banner).toBeVisible()
    await expect(banner.getByText(/essential cookies/i)).toBeVisible()
  })

  test("hides banner after accepting", async ({ page }) => {
    await page.goto("/")
    await page.getByRole("button", { name: /accept all/i }).click()
    await expect(page.getByRole("dialog", { name: /cookie consent/i })).not.toBeVisible()

    await page.reload()
    await expect(page.getByRole("dialog", { name: /cookie consent/i })).not.toBeVisible()
  })

  test("hides banner after rejecting", async ({ page }) => {
    await page.goto("/")
    await page.getByRole("button", { name: /reject all/i }).click()
    await expect(page.getByRole("dialog", { name: /cookie consent/i })).not.toBeVisible()

    await page.reload()
    await expect(page.getByRole("dialog", { name: /cookie consent/i })).not.toBeVisible()
  })

  test("links to privacy policy", async ({ page }) => {
    await page.goto("/")
    await page.getByRole("dialog", { name: /cookie consent/i }).getByRole("link", { name: /privacy policy/i }).click()
    await expect(page).toHaveURL("/privacy")
  })
})

test.describe("Privacy Policy Page", () => {
  test("displays privacy policy content", async ({ page }) => {
    await page.goto("/privacy")
    await expect(page.getByRole("heading", { name: "Privacy Policy" })).toBeVisible()
    await expect(page.getByText(/who we are/i)).toBeVisible()
    await expect(page.getByText(/data we collect/i)).toBeVisible()
    await expect(page.getByText(/your rights/i)).toBeVisible()
  })

  test("is accessible from footer", async ({ page }) => {
    await page.goto("/")
    await page.getByRole("contentinfo").getByRole("link", { name: /privacy/i }).click()
    await expect(page).toHaveURL("/privacy")
  })

  test("links to account privacy settings", async ({ page }) => {
    await page.goto("/privacy")
    const link = page.getByRole("link", { name: /account privacy settings/i })
    await expect(link).toHaveAttribute("href", "/account/privacy")
  })
})

test.describe("Account Privacy & Deletion", () => {
  test("redirects unauthenticated users to login", async ({ page }) => {
    await page.goto("/account/privacy")
    await expect(page).toHaveURL(/\/login/)
  })

  test.describe("authenticated user", () => {
    test.use({ storageState: STORAGE_STATE })

    test("shows delete account section", async ({ page }) => {
      await page.goto("/account/privacy")
      await expect(page.getByRole("heading", { name: /delete account/i })).toBeVisible()
    })

    test("requires DELETE confirmation to enable delete button", async ({ page }) => {
      await page.goto("/account/privacy")
      await page.getByRole("button", { name: /delete account/i }).click()
      const confirmBtn = page.getByRole("button", { name: /permanently delete/i })
      await expect(confirmBtn).toBeDisabled()
      await page.getByLabel(/confirmation input/i).fill("DELETE")
      await expect(confirmBtn).toBeEnabled()
    })
  })
})
