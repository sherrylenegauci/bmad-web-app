import { test, expect } from "@playwright/test"

test.describe("Moods Catalogue", () => {
  test("loads moods page with mood cards", async ({ page }) => {
    await page.goto("/moods")
    await expect(page.locator("h1")).toContainText("Discover Your Mood")
    const moodLinks = page.locator('a[href^="/moods/"]')
    await expect(moodLinks.first()).toBeVisible()
  })

  test("displays mood name and description on cards", async ({ page }) => {
    await page.goto("/moods")
    await expect(page.getByText("Slow Morning")).toBeVisible()
    await expect(
      page.getByText("Ease into the day with gentle warmth")
    ).toBeVisible()
  })

  test("displays pairing count on cards", async ({ page }) => {
    await page.goto("/moods")
    // Slow Morning has 3 pairings in seed data
    await expect(page.getByText("3 pairings").first()).toBeVisible()
  })

  test("clicking a mood card navigates to mood collection page", async ({
    page,
  }) => {
    await page.goto("/moods")
    await page.getByText("Slow Morning").click()
    await expect(page).toHaveURL(/\/moods\/slow-morning/)
    await expect(page.locator("h1")).toContainText("Slow Morning")
  })

  test("mood collection page shows mood name and description", async ({
    page,
  }) => {
    await page.goto("/moods/creative-focus")
    await expect(page.locator("h1")).toContainText("Creative Focus")
    await expect(
      page.getByText("Sharpen the senses and let ideas flow")
    ).toBeVisible()
  })

  test("mood collection page shows pairing cards when pairings exist", async ({
    page,
  }) => {
    await page.goto("/moods/slow-morning")
    // Slow Morning has pairings, so cards should be visible
    const pairingLinks = page.locator('a[href*="/pairings/"]')
    await expect(pairingLinks.first()).toBeVisible()
  })

  test("mood detail page shows breadcrumb navigation to moods", async ({ page }) => {
    await page.goto("/moods/slow-morning")
    const nav = page.locator('nav[aria-label="Breadcrumb"]')
    await expect(nav).toBeVisible()
    await nav.getByText("Moods").click()
    await expect(page).toHaveURL(/\/moods$/)
  })

  test("invalid slug shows 404 page", async ({ page }) => {
    await page.goto("/moods/nonexistent-mood-slug")
    await expect(page.getByText("404")).toBeVisible()
  })

  test("moods page is keyboard navigable", async ({ page }) => {
    await page.goto("/moods")
    const firstMoodLink = page.locator('a[href^="/moods/"]').first()
    await expect(firstMoodLink).toBeVisible()

    // Tab to the first mood link and activate via Enter
    await page.keyboard.press("Tab")
    // Keep tabbing until we reach a mood link
    for (let i = 0; i < 10; i++) {
      const focused = page.locator(":focus")
      const href = await focused.getAttribute("href")
      if (href?.startsWith("/moods/")) break
      await page.keyboard.press("Tab")
    }
    await page.keyboard.press("Enter")
    await expect(page).toHaveURL(/\/moods\//)
  })

  test("mood cards have accessible aria-labels", async ({ page }) => {
    await page.goto("/moods")
    const firstMoodLink = page.locator('a[href^="/moods/"]').first()
    const ariaLabel = await firstMoodLink.getAttribute("aria-label")
    expect(ariaLabel).toBeTruthy()
    // Aria-label should contain the mood name and pairing info
    expect(ariaLabel).toMatch(/\w+.*\d+\s+pairing/)
  })

  test("has correct SEO metadata", async ({ page }) => {
    await page.goto("/moods")
    await expect(page).toHaveTitle(/Discover Your Mood/)
  })

  test("mood detail page has correct SEO metadata", async ({ page }) => {
    await page.goto("/moods/slow-morning")
    await expect(page).toHaveTitle(/Slow Morning/)
  })
})

test.describe("Homepage Pairing of the Week", () => {
  test("homepage shows pairing of the week section", async ({ page }) => {
    await page.goto("/")
    await expect(page.getByText("Pairing of the Week")).toBeVisible()
  })

  test("featured pairing links to mood page", async ({ page }) => {
    await page.goto("/")
    const moodLinks = page.locator('a[href^="/moods/"]')
    await expect(moodLinks.first()).toBeVisible()
  })

  test("featured pairing section has browse all moods link", async ({ page }) => {
    await page.goto("/")
    const browseLink = page.getByRole("link", { name: "Browse all moods" })
    await expect(browseLink).toBeVisible()
    await browseLink.click()
    await expect(page).toHaveURL(/\/moods$/)
  })

  test("featured pairing section has proper heading structure", async ({
    page,
  }) => {
    await page.goto("/")
    const section = page.locator('section[aria-labelledby="featured-pairing-heading"]')
    await expect(section).toBeVisible()
    await expect(section.locator("h2")).toContainText("Pairing of the Week")
  })
})
