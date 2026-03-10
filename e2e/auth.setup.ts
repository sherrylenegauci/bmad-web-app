import { test as setup, expect } from "@playwright/test"
import { STORAGE_STATE } from "../playwright.config"

setup("authenticate as demo user", async ({ page }) => {
  await page.goto("/login")
  await page.getByLabel("Email").fill("demo@example.com")
  await page.getByLabel("Password").fill("Password1!")
  await page.getByRole("button", { name: /sign in/i }).click()

  await expect(page).not.toHaveURL(/\/login/)

  await page.context().storageState({ path: STORAGE_STATE })
})
