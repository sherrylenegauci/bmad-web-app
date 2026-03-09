import { test, expect } from "@playwright/test"

test.describe("Site Navigation Shell", () => {
  test.describe("Header", () => {
    test("header is visible on homepage", async ({ page }) => {
      await page.goto("/")
      const header = page.locator("header")
      await expect(header).toBeVisible()
    })

    test("logo links to homepage", async ({ page }) => {
      await page.goto("/")
      const logo = page.getByRole("link", { name: /brew & bass/i })
      await expect(logo).toHaveAttribute("href", "/")
    })

    test("desktop nav links are present", async ({ page }) => {
      await page.goto("/")
      const nav = page.getByRole("navigation", { name: /main/i })
      await expect(nav.getByText("Coffee")).toHaveAttribute("href", "/products/coffee")
      await expect(nav.getByText("Vinyl")).toHaveAttribute("href", "/products/vinyl")
      await expect(nav.getByText("Moods")).toHaveAttribute("href", "/moods")
      await expect(nav.getByText("Subscribe")).toHaveAttribute("href", "/account/subscriptions")
    })

    test("cart icon placeholder is visible", async ({ page }) => {
      await page.goto("/")
      await expect(page.getByLabel("Shopping cart")).toBeVisible()
    })

    test("shows Sign in link when not logged in", async ({ page }) => {
      await page.goto("/")
      await expect(page.getByRole("link", { name: /sign in/i })).toBeVisible()
    })
  })

  test.describe("Footer", () => {
    test("footer is visible on homepage", async ({ page }) => {
      await page.goto("/")
      const footer = page.locator("footer")
      await expect(footer).toBeVisible()
    })

    test("footer contains About link", async ({ page }) => {
      await page.goto("/")
      const footerNav = page.locator("footer").getByRole("navigation")
      await expect(footerNav.getByText("About")).toHaveAttribute("href", "/about")
    })

    test("footer contains Privacy Policy link", async ({ page }) => {
      await page.goto("/")
      const footerNav = page.locator("footer").getByRole("navigation")
      await expect(footerNav.getByText("Privacy Policy")).toHaveAttribute("href", "/privacy")
    })
  })

  test.describe("Homepage", () => {
    test("displays hero heading", async ({ page }) => {
      await page.goto("/")
      await expect(page.locator("h1")).toContainText("Coffee & Vinyl")
    })

    test("displays tagline", async ({ page }) => {
      await page.goto("/")
      // Scope to main content to avoid matching the footer tagline
      await expect(page.locator("main").getByText(/curated pairings for every mood/i)).toBeVisible()
    })

    test("has Explore Coffee CTA", async ({ page }) => {
      await page.goto("/")
      await expect(page.getByRole("link", { name: /explore coffee/i })).toHaveAttribute("href", "/products/coffee")
    })

    test("has Discover Vinyl CTA", async ({ page }) => {
      await page.goto("/")
      await expect(page.getByRole("link", { name: /discover vinyl/i })).toHaveAttribute("href", "/products/vinyl")
    })

    test("has Browse by Mood CTA", async ({ page }) => {
      await page.goto("/")
      await expect(page.getByRole("link", { name: /browse by mood/i })).toHaveAttribute("href", "/moods")
    })
  })

  test.describe("Cross-Page Navigation", () => {
    test("login page 'Sign up' link navigates to register page", async ({ page }) => {
      await page.goto("/login")
      await page.getByRole("link", { name: /sign up/i }).click()
      await expect(page).toHaveURL("/register")
    })

    test("register page 'Sign in' link navigates to login page", async ({ page }) => {
      await page.goto("/register")
      // Use the form-level sign in link (not the header one)
      await page.locator("main").getByRole("link", { name: /sign in/i }).click()
      await expect(page).toHaveURL("/login")
    })

    test("login page 'Forgot your password?' link navigates to reset-password", async ({ page }) => {
      await page.goto("/login")
      await page.getByRole("link", { name: /forgot your password/i }).click()
      await expect(page).toHaveURL("/reset-password")
    })
  })
})
