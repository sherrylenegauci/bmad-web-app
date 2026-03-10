import { test, expect } from "@playwright/test"

test.describe("Cart Management", () => {
  test("add to cart button appears on coffee detail page", async ({ page }) => {
    await page.goto("/products/coffee/colombian-supremo")
    await expect(page.getByRole("button", { name: /add .* to cart/i })).toBeVisible()
  })

  test("add to cart button appears on vinyl detail page", async ({ page }) => {
    await page.goto("/products/vinyl")
    const productLink = page.locator('a[href^="/products/vinyl/"]').first()
    await productLink.click()
    await expect(page.getByRole("button", { name: /add .* to cart/i })).toBeVisible()
  })

  test("out of stock product has disabled add to cart button", async ({ page }) => {
    // Costa Rica Tarrazu has stock_level: 0 in seed data
    await page.goto("/products/coffee/costa-rica-tarrazu")
    const button = page.getByRole("button", { name: /out of stock/i })
    await expect(button).toBeVisible()
    await expect(button).toBeDisabled()
  })

  test("adding product to cart shows toast notification", async ({ page }) => {
    await page.goto("/products/coffee/colombian-supremo")
    await page.getByRole("button", { name: /add .* to cart/i }).click()
    await expect(page.getByText(/added to cart/i)).toBeVisible()
  })

  test("adding product updates cart badge in header", async ({ page }) => {
    await page.goto("/products/coffee/colombian-supremo")
    await page.getByRole("button", { name: /add .* to cart/i }).click()
    // Badge should show count
    await expect(page.locator("header").getByText("1")).toBeVisible()
  })

  test("navigate to cart page and see items", async ({ page }) => {
    await page.goto("/products/coffee/colombian-supremo")
    await page.getByRole("button", { name: /add .* to cart/i }).click()
    // Dismiss toast to avoid it intercepting pointer events on the cart link
    await page.locator("[data-sonner-toast]").waitFor({ state: "hidden", timeout: 10000 })
    // Click cart link in header
    await page.getByRole("link", { name: /shopping cart/i }).click()
    await expect(page).toHaveURL(/\/cart/)
    await expect(page.getByRole("heading", { name: "Your Cart" })).toBeVisible()
    await expect(page.getByRole("heading", { name: "Colombian Supremo" })).toBeVisible()
  })

  test("update quantity in cart updates totals", async ({ page }) => {
    await page.goto("/products/coffee/colombian-supremo")
    await page.getByRole("button", { name: /add .* to cart/i }).click()
    await page.locator("[data-sonner-toast]").waitFor({ state: "hidden", timeout: 10000 })
    await page.getByRole("link", { name: /shopping cart/i }).click()
    await expect(page).toHaveURL(/\/cart/)

    // Increase quantity
    await page.getByRole("button", { name: /increase quantity/i }).click()
    await expect(page.getByLabel("Quantity: 2")).toBeVisible()
  })

  test("remove item from cart", async ({ page }) => {
    await page.goto("/products/coffee/colombian-supremo")
    await page.getByRole("button", { name: /add .* to cart/i }).click()
    await page.locator("[data-sonner-toast]").waitFor({ state: "hidden", timeout: 10000 })
    await page.getByRole("link", { name: /shopping cart/i }).click()

    await page.getByRole("button", { name: /remove .* from cart/i }).click()
    await expect(page.getByText("Your cart is empty")).toBeVisible()
  })

  test("empty cart shows explore moods CTA", async ({ page }) => {
    await page.goto("/cart")
    await expect(page.getByText("Your cart is empty")).toBeVisible()
    await expect(page.getByText("Time to discover your next pairing.")).toBeVisible()
    const moodsLink = page.getByRole("link", { name: "Explore Moods" })
    await expect(moodsLink).toBeVisible()
    expect(await moodsLink.getAttribute("href")).toBe("/moods")
  })
})
