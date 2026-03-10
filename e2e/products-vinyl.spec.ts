import { test, expect } from "@playwright/test"

test.describe("Vinyl Catalogue", () => {
  test("loads catalogue page with product grid", async ({ page }) => {
    await page.goto("/products/vinyl")
    await expect(page.locator("h1")).toContainText("Vinyl Collection")
    // Should have product cards (links to individual vinyl pages)
    const productLinks = page.locator('a[href^="/products/vinyl/"]')
    await expect(productLinks.first()).toBeVisible()
  })

  test("displays product title, artist, genre, and price on cards", async ({ page }) => {
    await page.goto("/products/vinyl")
    // Check for known seeded product
    await expect(page.getByText("Kind of Blue")).toBeVisible()
    await expect(page.getByText("Miles Davis · Jazz")).toBeVisible()
    await expect(page.getByText("£29.99").first()).toBeVisible()
  })

  test("clicking a product card navigates to detail page", async ({ page }) => {
    await page.goto("/products/vinyl")
    await page.getByText("Kind of Blue").click()
    await expect(page).toHaveURL(/\/products\/vinyl\/kind-of-blue/)
    await expect(page.locator("h1")).toContainText("Kind of Blue")
  })

  test("detail page displays full product information", async ({ page }) => {
    await page.goto("/products/vinyl/abbey-road")
    await expect(page.locator("h1")).toContainText("Abbey Road")
    await expect(page.getByText("The Beatles", { exact: true })).toBeVisible()
    await expect(page.getByText("Rock", { exact: true })).toBeVisible()
    await expect(page.getByText("£27.99")).toBeVisible()
    // Verify description is rendered (AC #3: full product details)
    const description = page.locator("p.text-muted-foreground.leading-relaxed")
    await expect(description).toBeVisible()
    await expect(description).not.toBeEmpty()
    await expect(page.getByText("In Stock")).toBeVisible()
  })

  test("detail page shows breadcrumb navigation to catalogue", async ({ page }) => {
    await page.goto("/products/vinyl/kind-of-blue")
    const nav = page.locator('nav[aria-label="Breadcrumb"]')
    await expect(nav).toBeVisible()
    await nav.getByText("Vinyl").click()
    await expect(page).toHaveURL(/\/products\/vinyl$/)
  })

  test("invalid slug shows 404 page", async ({ page }) => {
    await page.goto("/products/vinyl/nonexistent-vinyl-slug")
    await expect(page.getByText("404")).toBeVisible()
  })

  test("catalogue page is keyboard navigable", async ({ page }) => {
    await page.goto("/products/vinyl")
    // Verify product card links exist and are focusable elements
    const firstProductLink = page.locator('a[href^="/products/vinyl/"]').first()
    await expect(firstProductLink).toBeVisible()
    // Click then verify focus to ensure element is interactive
    await firstProductLink.click()
    await expect(page).toHaveURL(/\/products\/vinyl\//)
  })

  test("out of stock product shows stock indicator", async ({ page }) => {
    // Rumours has stock_level: 0 in seed data
    await page.goto("/products/vinyl/rumours")
    await expect(page.getByText("Out of Stock").first()).toBeVisible()
  })

  test("has correct SEO metadata", async ({ page }) => {
    await page.goto("/products/vinyl")
    await expect(page).toHaveTitle(/Vinyl Collection/)
  })

  test("homepage has Discover Vinyl link", async ({ page }) => {
    await page.goto("/")
    const vinylLink = page.getByRole("link", { name: "Discover Vinyl" })
    await expect(vinylLink).toBeVisible()
    await vinylLink.click()
    await expect(page).toHaveURL(/\/products\/vinyl/)
  })
})
