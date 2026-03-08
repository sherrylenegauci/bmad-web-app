import { test, expect } from "@playwright/test"

test.describe("Cross-Page Navigation", () => {
  test("login page 'Sign up' link navigates to register page", async ({ page }) => {
    await page.goto("/login")
    await page.getByRole("link", { name: /sign up/i }).click()
    await expect(page).toHaveURL("/register")
  })

  test("register page 'Sign in' link navigates to login page", async ({ page }) => {
    await page.goto("/register")
    await page.getByRole("link", { name: /sign in/i }).click()
    await expect(page).toHaveURL("/login")
  })

  test("homepage 'Sign in' link navigates to login page", async ({ page }) => {
    await page.goto("/")
    await page.getByRole("link", { name: /sign in/i }).click()
    await expect(page).toHaveURL("/login")
  })

  test("homepage 'Sign up' link navigates to register page", async ({ page }) => {
    await page.goto("/")
    await page.getByRole("link", { name: /sign up/i }).click()
    await expect(page).toHaveURL("/register")
  })

  test("login page 'Forgot your password?' link navigates to reset-password", async ({ page }) => {
    await page.goto("/login")
    await page.getByRole("link", { name: /forgot your password/i }).click()
    await expect(page).toHaveURL("/reset-password")
  })
})
