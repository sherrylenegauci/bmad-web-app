import { test, expect } from "@playwright/test"

test.describe("Coffee Search & Filtering", () => {
  test("search bar is visible on coffee catalogue page", async ({ page }) => {
    await page.goto("/products/coffee")
    const searchInput = page.getByRole("searchbox", { name: "Search" })
    await expect(searchInput).toBeVisible()
  })

  test("searching by name filters products", async ({ page }) => {
    await page.goto("/products/coffee")
    const searchInput = page.getByRole("searchbox", { name: "Search" })
    await searchInput.fill("Ethiopian")
    // Wait for debounced URL update
    await expect(page).toHaveURL(/q=Ethiopian/)
    await expect(page.getByText("Ethiopian Yirgacheffe")).toBeVisible()
    // Should not show non-matching products
    await expect(page.getByText("Colombian Supremo")).not.toBeVisible()
  })

  test("searching updates URL with q param", async ({ page }) => {
    await page.goto("/products/coffee")
    const searchInput = page.getByRole("searchbox", { name: "Search" })
    await searchInput.fill("Kenya")
    await expect(page).toHaveURL(/q=Kenya/)
  })

  test("clearing search shows all products", async ({ page }) => {
    await page.goto("/products/coffee?q=Ethiopian")
    await expect(page.getByText("Ethiopian Yirgacheffe")).toBeVisible()
    const clearBtn = page.getByRole("button", { name: "Clear search" })
    await clearBtn.click()
    await expect(page).not.toHaveURL(/q=/)
    // Should now show all products
    await expect(page.getByText("Colombian Supremo")).toBeVisible()
  })

  test("origin filter checkboxes are visible", async ({ page }) => {
    await page.goto("/products/coffee")
    await expect(page.getByText("Origin", { exact: true })).toBeVisible()
    // Use the checkbox within the filter panel
    const ethiopiaCheckbox = page.locator('label').filter({ hasText: /^Ethiopia$/ }).locator("input[type='checkbox']")
    await expect(ethiopiaCheckbox).toBeVisible()
  })

  test("filtering by origin updates results", async ({ page }) => {
    await page.goto("/products/coffee")
    const ethiopiaLabel = page.locator('label').filter({ hasText: /^Ethiopia$/ })
    await ethiopiaLabel.click()
    await expect(page).toHaveURL(/origin=Ethiopia/)
    await expect(page.getByText("Ethiopian Yirgacheffe")).toBeVisible()
    // Colombian product should not be visible
    await expect(page.getByText("Colombian Supremo")).not.toBeVisible()
  })

  test("filtering by roast profile updates results", async ({ page }) => {
    await page.goto("/products/coffee")
    const darkLabel = page.locator('label').filter({ hasText: /^Dark$/ })
    await darkLabel.click()
    await expect(page).toHaveURL(/roast_profile=Dark/)
    await expect(page.getByText("Sumatra Mandheling")).toBeVisible()
  })

  test("empty state shows when no products match filters", async ({ page }) => {
    await page.goto("/products/coffee?q=xyznonexistent")
    await expect(page.getByText("No products match your filters")).toBeVisible()
  })

  test("clear all filters button resets filters", async ({ page }) => {
    await page.goto("/products/coffee?q=xyznonexistent")
    await expect(page.getByText("No products match your filters")).toBeVisible()
    await page.getByRole("button", { name: "Clear all filters" }).click()
    await expect(page).toHaveURL(/\/products\/coffee$/)
    // Products should be visible again
    await expect(page.getByText("Ethiopian Yirgacheffe")).toBeVisible()
  })

  test("price filter constrains results", async ({ page }) => {
    await page.goto("/products/coffee")
    const maxPriceInput = page.getByLabel("Maximum price in pounds")
    await maxPriceInput.fill("12")
    await maxPriceInput.blur()
    await expect(page).toHaveURL(/maxPrice=12/)
    // Brazilian Santos at £11.99 should be visible
    await expect(page.getByText("Brazilian Santos")).toBeVisible()
    // Ethiopian Yirgacheffe at £14.99 should not be visible
    await expect(page.getByText("Ethiopian Yirgacheffe")).not.toBeVisible()
  })

  test("filter state persists in URL", async ({ page }) => {
    await page.goto("/products/coffee?origin=Ethiopia&q=Yirgacheffe")
    await expect(page.getByText("Ethiopian Yirgacheffe")).toBeVisible()
    const searchInput = page.getByRole("searchbox", { name: "Search" })
    await expect(searchInput).toHaveValue("Yirgacheffe")
  })

  test("has correct SEO metadata with search", async ({ page }) => {
    await page.goto("/products/coffee")
    await expect(page).toHaveTitle(/Coffee Collection/)
  })
})
