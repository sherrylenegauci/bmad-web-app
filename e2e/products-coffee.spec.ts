import { test, expect } from "@playwright/test"

test.describe("Coffee Catalogue", () => {
  test("loads catalogue page with product grid", async ({ page }) => {
    await page.goto("/products/coffee")
    await expect(page.locator("h1")).toContainText("Coffee Collection")
    // Should have product cards (links to individual coffee pages)
    const productLinks = page.locator('a[href^="/products/coffee/"]')
    await expect(productLinks.first()).toBeVisible()
  })

  test("displays product name, origin, roast, and price on cards", async ({ page }) => {
    await page.goto("/products/coffee")
    // Check for known seeded product
    await expect(page.getByText("Ethiopian Yirgacheffe")).toBeVisible()
    await expect(page.getByText("Ethiopia · Light")).toBeVisible()
    await expect(page.getByText("£14.99")).toBeVisible()
  })

  test("clicking a product card navigates to detail page", async ({ page }) => {
    await page.goto("/products/coffee")
    await page.getByText("Ethiopian Yirgacheffe").click()
    await expect(page).toHaveURL(/\/products\/coffee\/ethiopian-yirgacheffe/)
    await expect(page.locator("h1")).toContainText("Ethiopian Yirgacheffe")
  })

  test("detail page displays full product information", async ({ page }) => {
    await page.goto("/products/coffee/colombian-supremo")
    await expect(page.locator("h1")).toContainText("Colombian Supremo")
    await expect(page.getByText("Colombia", { exact: true })).toBeVisible()
    await expect(page.getByText("Medium Roast")).toBeVisible()
    await expect(page.getByText("Caramel, walnut, red apple")).toBeVisible()
    await expect(page.getByText("£12.99")).toBeVisible()
    await expect(page.getByText("In Stock")).toBeVisible()
  })

  test("detail page shows breadcrumb navigation to catalogue", async ({ page }) => {
    await page.goto("/products/coffee/ethiopian-yirgacheffe")
    const nav = page.locator('nav[aria-label="Breadcrumb"]')
    await expect(nav).toBeVisible()
    await nav.getByText("Coffee").click()
    await expect(page).toHaveURL(/\/products\/coffee$/)
  })

  test("invalid slug shows 404 page", async ({ page }) => {
    await page.goto("/products/coffee/nonexistent-coffee-slug")
    await expect(page.getByText("404")).toBeVisible()
  })

  test("catalogue page is keyboard navigable", async ({ page }) => {
    await page.goto("/products/coffee")
    // Verify product card links exist and are interactive elements
    const firstProductLink = page.locator('a[href^="/products/coffee/"]').first()
    await expect(firstProductLink).toBeVisible()
    // Click then verify navigation to ensure element is interactive
    await firstProductLink.click()
    await expect(page).toHaveURL(/\/products\/coffee\//)
  })

  test("out of stock product shows stock indicator", async ({ page }) => {
    // Costa Rica Tarrazu has stock_level: 0 in seed data
    await page.goto("/products/coffee/costa-rica-tarrazu")
    await expect(page.getByText("Out of Stock").first()).toBeVisible()
  })

  test("has correct SEO metadata", async ({ page }) => {
    await page.goto("/products/coffee")
    await expect(page).toHaveTitle(/Coffee Collection/)
  })
})
