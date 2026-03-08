import { test, expect } from "@playwright/test";

test.describe("Registration Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/register");
  });

  test("displays registration form with all fields", async ({ page }) => {
    await expect(page.getByText(/create an account/i)).toBeVisible();
    await expect(page.getByLabel("Name")).toBeVisible();
    await expect(page.getByLabel("Email")).toBeVisible();
    await expect(page.getByLabel("Password")).toBeVisible();
    await expect(page.getByRole("button", { name: /create account/i })).toBeVisible();
  });

  test("shows validation errors for empty form submission", async ({ page }) => {
    await page.getByLabel("Name").focus();
    await page.getByLabel("Name").blur();
    await expect(page.getByText("Name is required")).toBeVisible();

    await page.getByLabel("Email").focus();
    await page.getByLabel("Email").blur();
    await expect(page.getByText("Please enter a valid email address")).toBeVisible();
  });

  test("shows error for invalid email format", async ({ page }) => {
    await page.getByLabel("Email").fill("not-an-email");
    await page.getByLabel("Email").blur();
    await expect(page.getByText("Please enter a valid email address")).toBeVisible();
  });

  test("shows error for weak password", async ({ page }) => {
    await page.getByLabel("Password").fill("weak");
    await page.getByLabel("Password").blur();
    await expect(page.getByText(/password must be at least 8 characters/i)).toBeVisible();
  });

  test("shows error for password without uppercase", async ({ page }) => {
    await page.getByLabel("Password").fill("password1");
    await page.getByLabel("Password").blur();
    await expect(page.getByText(/uppercase/i)).toBeVisible();
  });

  test("has link to login page", async ({ page }) => {
    // Scope to main content to avoid matching the header Sign in link
    const signInLink = page.locator("main").getByRole("link", { name: /sign in/i });
    await expect(signInLink).toBeVisible();
    await expect(signInLink).toHaveAttribute("href", "/login");
  });

  test("all form fields are keyboard accessible", async ({ page }) => {
    // Focus the first form field directly (header has its own focusable elements)
    await page.getByLabel("Name").focus();
    await expect(page.getByLabel("Name")).toBeFocused();

    await page.keyboard.press("Tab");
    await expect(page.getByLabel("Email")).toBeFocused();

    await page.keyboard.press("Tab");
    await expect(page.getByLabel("Password")).toBeFocused();

    await page.keyboard.press("Tab");
    await expect(page.getByRole("button", { name: /create account/i })).toBeFocused();
  });

  test("form fields have proper aria attributes on validation error", async ({ page }) => {
    await page.getByLabel("Name").focus();
    await page.getByLabel("Name").blur();

    await expect(page.getByLabel("Name")).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByLabel("Name")).toHaveAttribute("aria-describedby", "name-error");
  });
});
