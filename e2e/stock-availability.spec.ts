import { test, expect } from "@playwright/test"

test.describe("Stock Availability Display", () => {
  test("in-stock product shows 'In Stock'", async ({ page }) => {
    // Ethiopian Yirgacheffe has stock_level: 25
    await page.goto("/products/coffee/ethiopian-yirgacheffe")
    await expect(page.getByText("In Stock")).toBeVisible()
  })

  test("out-of-stock coffee shows 'Out of Stock'", async ({ page }) => {
    // Costa Rica Tarrazu has stock_level: 0
    await page.goto("/products/coffee/costa-rica-tarrazu")
    await expect(page.getByText("Out of Stock").first()).toBeVisible()
  })

  test("out-of-stock vinyl shows 'Out of Stock'", async ({ page }) => {
    // Rumours has stock_level: 0
    await page.goto("/products/vinyl/rumours")
    await expect(page.getByText("Out of Stock").first()).toBeVisible()
  })

  test("low-stock vinyl shows 'Only X left'", async ({ page }) => {
    // Back to Black (Amy Winehouse) has stock_level: 5
    await page.goto("/products/vinyl/back-to-black")
    await expect(page.getByText("Only 5 left")).toBeVisible()
  })

  test("stock API endpoint returns valid JSON for coffee", async ({
    request,
  }) => {
    const response = await request.get(
      "/api/stock/coffee/ethiopian-yirgacheffe"
    )
    expect(response.ok()).toBeTruthy()
    const json = await response.json()
    expect(json.success).toBe(true)
    expect(typeof json.data.stock_level).toBe("number")
  })

  test("stock API endpoint returns valid JSON for vinyl", async ({
    request,
  }) => {
    const response = await request.get("/api/stock/vinyl/kind-of-blue")
    expect(response.ok()).toBeTruthy()
    const json = await response.json()
    expect(json.success).toBe(true)
    expect(typeof json.data.stock_level).toBe("number")
  })

  test("stock API returns error for invalid type", async ({ request }) => {
    const response = await request.get("/api/stock/invalid/some-slug")
    expect(response.status()).toBe(400)
    const json = await response.json()
    expect(json.success).toBe(false)
    expect(json.error.code).toBe("VALIDATION_ERROR")
  })

  test("stock API returns 404 for nonexistent product", async ({
    request,
  }) => {
    const response = await request.get(
      "/api/stock/coffee/nonexistent-product"
    )
    expect(response.status()).toBe(404)
    const json = await response.json()
    expect(json.success).toBe(false)
    expect(json.error.code).toBe("NOT_FOUND")
  })
})
