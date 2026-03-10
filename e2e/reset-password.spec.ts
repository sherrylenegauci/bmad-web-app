import { test, expect } from "@playwright/test"

test.describe("Password Reset Request Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/reset-password")
  })

  test("displays reset password form with email field", async ({ page }) => {
    await expect(page.getByText("Reset your password")).toBeVisible()
    await expect(page.getByLabel("Email")).toBeVisible()
    await expect(page.getByRole("button", { name: /send reset link/i })).toBeVisible()
  })

  test("shows validation error for empty email on submit", async ({ page }) => {
    await page.getByRole("button", { name: /send reset link/i }).click()
    await expect(page.getByText("Please enter a valid email address")).toBeVisible()
  })

  test("shows validation error for invalid email format", async ({ page }) => {
    await page.getByLabel("Email").fill("not-an-email")
    await page.getByRole("button", { name: /send reset link/i }).click()
    await expect(page.getByText("Please enter a valid email address")).toBeVisible()
  })

  test("has link back to login page", async ({ page }) => {
    const signInLink = page.getByRole("link", { name: /back to sign in/i })
    await expect(signInLink).toBeVisible()
    await expect(signInLink).toHaveAttribute("href", "/login")
  })

  test("email field is keyboard accessible", async ({ page }) => {
    // Focus the email field directly (header has its own focusable elements)
    await page.getByLabel("Email").focus()
    await expect(page.getByLabel("Email")).toBeFocused()

    await page.keyboard.press("Tab")
    await expect(page.getByRole("button", { name: /send reset link/i })).toBeFocused()
  })

  test("form fields have proper aria attributes on validation error", async ({ page }) => {
    await page.getByRole("button", { name: /send reset link/i }).click()

    await expect(page.getByLabel("Email")).toHaveAttribute("aria-invalid", "true")
    await expect(page.getByLabel("Email")).toHaveAttribute("aria-describedby", "email-error")
  })
})

test.describe("Password Reset Confirm Page", () => {
  test("shows invalid link message when no token provided", async ({ page }) => {
    await page.goto("/reset-password/confirm")
    await expect(page.getByText("Invalid reset link")).toBeVisible()
    await expect(page.getByRole("link", { name: /request a new reset link/i })).toBeVisible()
  })

  test("shows password form when token is provided", async ({ page }) => {
    await page.goto("/reset-password/confirm?token=test-token")
    await expect(page.getByText("Set new password")).toBeVisible()
    await expect(page.getByLabel("New password")).toBeVisible()
    await expect(page.getByRole("button", { name: /reset password/i })).toBeVisible()
  })

  test("shows validation error for weak password", async ({ page }) => {
    await page.goto("/reset-password/confirm?token=test-token")
    await page.getByLabel("New password").fill("weak")
    await page.getByRole("button", { name: /reset password/i }).click()
    await expect(page.getByText(/password must be at least 8 characters/i)).toBeVisible()
  })

  test("shows validation error for password without uppercase", async ({ page }) => {
    await page.goto("/reset-password/confirm?token=test-token")
    await page.getByLabel("New password").fill("password1")
    await page.getByRole("button", { name: /reset password/i }).click()
    await expect(page.getByText(/uppercase/i)).toBeVisible()
  })

  test("has link back to login page", async ({ page }) => {
    await page.goto("/reset-password/confirm?token=test-token")
    const signInLink = page.getByRole("link", { name: /back to sign in/i })
    await expect(signInLink).toBeVisible()
    await expect(signInLink).toHaveAttribute("href", "/login")
  })

  test("password field has proper aria attributes on validation error", async ({ page }) => {
    await page.goto("/reset-password/confirm?token=test-token")
    await page.getByLabel("New password").click()
    await page.getByRole("button", { name: /reset password/i }).click()

    await expect(page.getByLabel("New password")).toHaveAttribute("aria-invalid", "true")
    await expect(page.getByLabel("New password")).toHaveAttribute("aria-describedby", "password-error")
  })
})

test.describe("Login Page Reset Success", () => {
  test("shows success message when redirected after password reset", async ({ page }) => {
    await page.goto("/login?reset=success")
    await expect(page.getByText(/password has been reset successfully/i)).toBeVisible()
  })
})
