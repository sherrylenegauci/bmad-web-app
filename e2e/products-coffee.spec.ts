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

  test("detail page shows back link to catalogue", async ({ page }) => {
    await page.goto("/products/coffee/ethiopian-yirgacheffe")
    const backLink = page.getByText("Back to Coffee Collection")
    await expect(backLink).toBeVisible()
    await backLink.click()
    await expect(page).toHaveURL(/\/products\/coffee$/)
  })

  test("invalid slug shows 404 page", async ({ page }) => {
    await page.goto("/products/coffee/nonexistent-coffee-slug")
    await expect(page.getByText("404")).toBeVisible()
  })

  test("catalogue page is keyboard navigable", async ({ page }) => {
    await page.goto("/products/coffee")
    // Tab into the page and verify a product link eventually receives focus
    const firstProductLink = page.locator('a[href^="/products/coffee/"]').first()
    await expect(firstProductLink).toBeVisible()
    // Use keyboard Tab to navigate — more reliable in headless CI than .focus()
    for (let i = 0; i < 20; i++) {
      await page.keyboard.press("Tab")
      if (await firstProductLink.evaluate(el => el === document.activeElement)) break
    }
    await expect(firstProductLink).toBeFocused()
  })

  test("out of stock product shows stock indicator", async ({ page }) => {
    // Costa Rica Tarrazu has stock_level: 0 in seed data
    await page.goto("/products/coffee/costa-rica-tarrazu")
    await expect(page.getByText("Out of Stock")).toBeVisible()
  })

  test("has correct SEO metadata", async ({ page }) => {
    await page.goto("/products/coffee")
    await expect(page).toHaveTitle(/Coffee Collection/)
  })
})
