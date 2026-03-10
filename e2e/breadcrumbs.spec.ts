import { test, expect } from "@playwright/test"

test.describe("Breadcrumbs", () => {
  test("coffee detail page shows correct breadcrumbs", async ({ page }) => {
    await page.goto("/products/coffee/colombian-supremo")
    const nav = page.locator('nav[aria-label="Breadcrumb"]')
    await expect(nav).toBeVisible()
    await expect(nav.getByText("Home")).toBeVisible()
    await expect(nav.getByText("Coffee")).toBeVisible()
    await expect(nav.getByText("Colombian Supremo")).toBeVisible()
  })

  test("vinyl detail page shows correct breadcrumbs", async ({ page }) => {
    await page.goto("/products/vinyl")
    const productLink = page.locator('a[href^="/products/vinyl/"]').first()
    await productLink.click()
    const nav = page.locator('nav[aria-label="Breadcrumb"]')
    await expect(nav).toBeVisible()
    await expect(nav.getByText("Home")).toBeVisible()
    await expect(nav.getByText("Vinyl")).toBeVisible()
  })

  test("mood detail page shows correct breadcrumbs", async ({ page }) => {
    await page.goto("/moods")
    const moodLink = page.locator('a[href^="/moods/"]').first()
    await moodLink.click()
    const nav = page.locator('nav[aria-label="Breadcrumb"]')
    await expect(nav).toBeVisible()
    await expect(nav.getByText("Home")).toBeVisible()
    await expect(nav.getByText("Moods")).toBeVisible()
  })

  test("clicking Coffee breadcrumb navigates to coffee collection", async ({ page }) => {
    await page.goto("/products/coffee/colombian-supremo")
    const nav = page.locator('nav[aria-label="Breadcrumb"]')
    await nav.getByText("Coffee").click()
    await expect(page).toHaveURL(/\/products\/coffee$/)
  })

  test("clicking Home breadcrumb navigates to homepage", async ({ page }) => {
    await page.goto("/products/coffee/colombian-supremo")
    const nav = page.locator('nav[aria-label="Breadcrumb"]')
    await nav.getByText("Home").click()
    await expect(page).toHaveURL(/^\/$/)
  })

  test("current page item is not a link", async ({ page }) => {
    await page.goto("/products/coffee/colombian-supremo")
    const nav = page.locator('nav[aria-label="Breadcrumb"]')
    const current = nav.locator('[aria-current="page"]')
    await expect(current).toBeVisible()
    // Should be a span, not a link
    expect(await current.evaluate((el) => el.tagName)).toBe("SPAN")
  })

  test("JSON-LD structured data is present", async ({ page }) => {
    await page.goto("/products/coffee/colombian-supremo")
    const jsonLd = page.locator('script[type="application/ld+json"]')
    const content = await jsonLd.first().textContent()
    const data = JSON.parse(content!)
    expect(data["@type"]).toBe("BreadcrumbList")
    expect(data.itemListElement.length).toBeGreaterThanOrEqual(2)
  })
})
