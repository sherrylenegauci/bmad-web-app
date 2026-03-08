import { test, expect } from "@playwright/test"

test.describe("Vinyl Search & Filtering", () => {
  test("search bar is visible on vinyl catalogue page", async ({ page }) => {
    await page.goto("/products/vinyl")
    const searchInput = page.getByRole("searchbox", { name: "Search" })
    await expect(searchInput).toBeVisible()
  })

  test("searching by title filters products", async ({ page }) => {
    await page.goto("/products/vinyl")
    const searchInput = page.getByRole("searchbox", { name: "Search" })
    await searchInput.fill("Kind of Blue")
    await expect(page).toHaveURL(/q=Kind/)
    await expect(page.getByText("Kind of Blue")).toBeVisible()
    // Should not show non-matching products
    await expect(page.getByText("In Rainbows")).not.toBeVisible()
  })

  test("searching by artist filters products", async ({ page }) => {
    await page.goto("/products/vinyl")
    const searchInput = page.getByRole("searchbox", { name: "Search" })
    await searchInput.fill("Miles Davis")
    await expect(page).toHaveURL(/q=Miles/)
    await expect(page.getByText("Kind of Blue")).toBeVisible()
  })

  test("clearing search shows all products", async ({ page }) => {
    await page.goto("/products/vinyl?q=Miles")
    const clearBtn = page.getByRole("button", { name: "Clear search" })
    await clearBtn.click()
    await expect(page).not.toHaveURL(/q=/)
    await expect(page.getByText("In Rainbows")).toBeVisible()
  })

  test("genre filter checkboxes are visible", async ({ page }) => {
    await page.goto("/products/vinyl")
    await expect(page.getByText("Genre", { exact: true })).toBeVisible()
    const jazzCheckbox = page.locator('label').filter({ hasText: /^Jazz$/ }).locator("input[type='checkbox']")
    await expect(jazzCheckbox).toBeVisible()
  })

  test("filtering by genre updates results", async ({ page }) => {
    await page.goto("/products/vinyl")
    const jazzLabel = page.locator('label').filter({ hasText: /^Jazz$/ })
    await jazzLabel.click()
    await expect(page).toHaveURL(/genre=Jazz/)
    await expect(page.getByText("Kind of Blue")).toBeVisible()
    await expect(page.getByText("A Love Supreme")).toBeVisible()
    // Non-jazz should not be visible
    await expect(page.getByText("In Rainbows")).not.toBeVisible()
  })

  test("filtering by artist updates results", async ({ page }) => {
    await page.goto("/products/vinyl")
    const bowieLabel = page.locator('label').filter({ hasText: /^David Bowie$/ })
    await bowieLabel.click()
    await expect(page).toHaveURL(/artist=David/)
    await expect(page.getByText("Ziggy Stardust", { exact: false })).toBeVisible()
  })

  test("empty state shows when no products match", async ({ page }) => {
    await page.goto("/products/vinyl?q=xyznonexistent")
    await expect(page.getByText("No products match your filters")).toBeVisible()
  })

  test("clear all filters button resets filters", async ({ page }) => {
    await page.goto("/products/vinyl?q=xyznonexistent")
    await expect(page.getByText("No products match your filters")).toBeVisible()
    await page.getByRole("button", { name: "Clear all filters" }).click()
    await expect(page).toHaveURL(/\/products\/vinyl$/)
    await expect(page.getByText("Kind of Blue")).toBeVisible()
  })

  test("price filter constrains results", async ({ page }) => {
    await page.goto("/products/vinyl")
    const maxPriceInput = page.getByLabel("Maximum price in pounds")
    await maxPriceInput.fill("25")
    await maxPriceInput.blur()
    await expect(page).toHaveURL(/maxPrice=25/)
    // Blue by Joni Mitchell at £24.99 should be visible
    await expect(page.getByText("Blue", { exact: true })).toBeVisible()
    // Blonde at £44.99 should not be visible
    await expect(page.getByText("Blonde")).not.toBeVisible()
  })

  test("has correct SEO metadata", async ({ page }) => {
    await page.goto("/products/vinyl")
    await expect(page).toHaveTitle(/Vinyl Collection/)
  })
})
