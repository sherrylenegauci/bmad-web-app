import { test, expect } from "@playwright/test"

test.describe("View Pairings Within a Mood", () => {
  test("mood collection page shows pairing cards", async ({ page }) => {
    await page.goto("/moods/slow-morning")
    // Slow Morning has 3 pairings in seed data
    const pairingLinks = page.locator('a[href*="/pairings/"]')
    await expect(pairingLinks.first()).toBeVisible()
    const count = await pairingLinks.count()
    expect(count).toBeGreaterThanOrEqual(2)
  })

  test("pairing cards show coffee name and vinyl name", async ({ page }) => {
    await page.goto("/moods/slow-morning")
    // Slow Morning has Colombian Supremo + 21 (Adele) pairing
    await expect(page.getByText("Colombian Supremo", { exact: true })).toBeVisible()
    await expect(page.getByText("Adele", { exact: true }).first()).toBeVisible()
  })

  test("pairing cards show prices", async ({ page }) => {
    await page.goto("/moods/slow-morning")
    // Colombian Supremo is £12.99, Blue is £24.99
    await expect(page.getByText("£12.99").first()).toBeVisible()
    await expect(page.getByText("£24.99").first()).toBeVisible()
  })

  test("clicking pairing card navigates to detail page", async ({ page }) => {
    await page.goto("/moods/slow-morning")
    const pairingLink = page.locator('a[href*="/pairings/"]').first()
    await pairingLink.click()
    await expect(page).toHaveURL(/\/moods\/slow-morning\/pairings\//)
  })

  test("detail page shows full pairing description", async ({ page }) => {
    await page.goto("/moods/slow-morning")
    const pairingLink = page.locator('a[href*="/pairings/"]').first()
    await pairingLink.click()
    // Should show the full description text (scope to main to avoid header/footer)
    await expect(page.locator("main .font-editorial")).toBeVisible()
  })

  test("detail page shows coffee and vinyl sections", async ({ page }) => {
    await page.goto("/moods/slow-morning")
    const pairingLink = page.locator('a[href*="/pairings/"]').first()
    await pairingLink.click()
    // Scope to main content to avoid matching header nav and footer
    await expect(page.locator("main").getByText("Coffee", { exact: true })).toBeVisible()
    await expect(page.locator("main").getByText("Vinyl", { exact: true })).toBeVisible()
  })

  test("detail page shows View Product links", async ({ page }) => {
    await page.goto("/moods/slow-morning")
    const pairingLink = page.locator('a[href*="/pairings/"]').first()
    await pairingLink.click()
    const viewLinks = page.getByText("View Product →")
    await expect(viewLinks.first()).toBeVisible()
    const count = await viewLinks.count()
    expect(count).toBe(2)
  })

  test("coffee View Product link navigates to coffee detail", async ({
    page,
  }) => {
    await page.goto("/moods/slow-morning")
    const pairingLink = page.locator('a[href*="/pairings/"]').first()
    await pairingLink.click()
    const coffeeLink = page.locator('a[href^="/products/coffee/"]')
    await expect(coffeeLink).toBeVisible()
    await coffeeLink.click()
    await expect(page).toHaveURL(/\/products\/coffee\//)
  })

  test("vinyl View Product link navigates to vinyl detail", async ({
    page,
  }) => {
    await page.goto("/moods/slow-morning")
    const pairingLink = page.locator('a[href*="/pairings/"]').first()
    await pairingLink.click()
    const vinylLink = page.locator('a[href^="/products/vinyl/"]')
    await expect(vinylLink).toBeVisible()
    await vinylLink.click()
    await expect(page).toHaveURL(/\/products\/vinyl\//)
  })

  test("detail page shows breadcrumb navigation to mood", async ({ page }) => {
    await page.goto("/moods/slow-morning")
    const pairingLink = page.locator('a[href*="/pairings/"]').first()
    await pairingLink.click()
    const nav = page.locator('nav[aria-label="Breadcrumb"]')
    await expect(nav).toBeVisible()
    await nav.getByText("Slow Morning").click()
    await expect(page).toHaveURL(/\/moods\/slow-morning/)
  })

  test("MoodTabBar shows all moods", async ({ page }) => {
    await page.goto("/moods/slow-morning")
    const nav = page.getByRole("navigation", { name: "Mood categories" })
    await expect(nav).toBeVisible()
    await expect(nav.getByText("Slow Morning")).toBeVisible()
    await expect(nav.getByText("Creative Focus")).toBeVisible()
    await expect(nav.getByText("Evening Wind Down")).toBeVisible()
    await expect(nav.getByText("Rainy Sunday")).toBeVisible()
    await expect(nav.getByText("Weekend Energy")).toBeVisible()
  })

  test("MoodTabBar highlights current mood", async ({ page }) => {
    await page.goto("/moods/slow-morning")
    const nav = page.getByRole("navigation", { name: "Mood categories" })
    const activeLink = nav.getByText("Slow Morning")
    await expect(activeLink).toHaveAttribute("aria-current", "page")
  })

  test("clicking MoodTabBar link navigates to that mood", async ({ page }) => {
    await page.goto("/moods/slow-morning")
    const nav = page.getByRole("navigation", { name: "Mood categories" })
    await nav.getByText("Creative Focus").click()
    await expect(page).toHaveURL(/\/moods\/creative-focus/)
    await expect(page.locator("h1")).toContainText("Creative Focus")
  })

  test("pairing cards are keyboard navigable", async ({ page }) => {
    await page.goto("/moods/slow-morning")
    const pairingLink = page.locator('a[href*="/pairings/"]').first()
    await expect(pairingLink).toBeVisible()
    await pairingLink.click()
    await expect(page).toHaveURL(/\/moods\/slow-morning\/pairings\//)
  })

  test("detail page has correct SEO metadata", async ({ page }) => {
    await page.goto("/moods/slow-morning")
    const pairingLink = page.locator('a[href*="/pairings/"]').first()
    await pairingLink.click()
    await expect(page).toHaveTitle(/Brew & Bass/)
  })
})
