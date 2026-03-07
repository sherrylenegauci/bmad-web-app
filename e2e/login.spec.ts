import { test, expect } from "@playwright/test";

test.describe("Login Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login", { waitUntil: "networkidle" });
  });

  test("displays login form with all fields", async ({ page }) => {
    await expect(page.getByRole("heading", { name: /sign in/i })).toBeVisible();
    await expect(page.getByLabel("Email")).toBeVisible();
    await expect(page.getByLabel("Password")).toBeVisible();
    await expect(page.getByRole("button", { name: /sign in/i })).toBeVisible();
  });

  test("shows validation error for empty email on blur", async ({ page }) => {
    await page.getByLabel("Email").focus();
    await page.getByLabel("Email").blur();
    await expect(page.getByText("Please enter a valid email address")).toBeVisible();
  });

  test("shows validation error for empty password on blur", async ({ page }) => {
    await page.getByLabel("Password").focus();
    await page.getByLabel("Password").blur();
    await expect(page.getByText("Password is required")).toBeVisible();
  });

  test("shows error for invalid email format", async ({ page }) => {
    await page.getByLabel("Email").fill("not-an-email");
    await page.getByLabel("Email").blur();
    await expect(page.getByText("Please enter a valid email address")).toBeVisible();
  });

  test("has link to register page", async ({ page }) => {
    const signUpLink = page.getByRole("link", { name: /sign up/i });
    await expect(signUpLink).toBeVisible();
    await expect(signUpLink).toHaveAttribute("href", "/register");
  });

  test("has link to forgot password page", async ({ page }) => {
    const forgotLink = page.getByRole("link", { name: /forgot your password/i });
    await expect(forgotLink).toBeVisible();
    await expect(forgotLink).toHaveAttribute("href", "/reset-password");
  });

  test("all form fields are keyboard accessible", async ({ page }) => {
    await page.keyboard.press("Tab");
    await expect(page.getByLabel("Email")).toBeFocused();

    await page.keyboard.press("Tab");
    await expect(page.getByLabel("Password")).toBeFocused();

    await page.keyboard.press("Tab");
    await expect(page.getByRole("button", { name: /sign in/i })).toBeFocused();
  });

  test("form fields have proper aria attributes on validation error", async ({ page }) => {
    await page.getByLabel("Email").focus();
    await page.getByLabel("Email").blur();

    await expect(page.getByLabel("Email")).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByLabel("Email")).toHaveAttribute("aria-describedby", "email-error");
  });
});

test.describe("Homepage Auth State", () => {
  test("shows sign in and sign up links when logged out", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: /sign in/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /sign up/i })).toBeVisible();
  });
});
