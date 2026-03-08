import { test, expect } from "@playwright/test"

test.describe("Pairing Suggestions on Product Pages", () => {
  test.describe("Coffee detail page", () => {
    test("shows 'Pairs well with' section with vinyl suggestions", async ({
      page,
    }) => {
      await page.goto("/products/coffee/ethiopian-yirgacheffe")

      const section = page.locator("section", {
        has: page.getByText("Pairs well with"),
      })
      await expect(section).toBeVisible()

      // Should show at least one vinyl suggestion with a mood badge
      const cards = section.getByRole("link")
      await expect(cards.first()).toBeVisible()

      // Mood badge should be visible on at least one card
      const moodBadges = section.locator("span").filter({
        hasText: /(Slow Morning|Creative Focus|Evening Wind Down|Rainy Sunday|Weekend Energy)/,
      })
      await expect(moodBadges.first()).toBeVisible()
    })

    test("clicking a vinyl suggestion navigates to vinyl detail page", async ({
      page,
    }) => {
      await page.goto("/products/coffee/ethiopian-yirgacheffe")

      const section = page.locator("section", {
        has: page.getByText("Pairs well with"),
      })

      const firstCard = section.getByRole("link").first()
      await firstCard.click()

      await expect(page).toHaveURL(/\/products\/vinyl\//)
    })

    test("pairing suggestions are keyboard navigable", async ({ page }) => {
      await page.goto("/products/coffee/ethiopian-yirgacheffe")

      const section = page.locator("section", {
        has: page.getByText("Pairs well with"),
      })

      const firstCard = section.getByRole("link").first()

      // Focus the card using keyboard navigation
      await firstCard.focus()
      await expect(firstCard).toBeFocused()

      // Press Enter to navigate
      await page.keyboard.press("Enter")
      await expect(page).toHaveURL(/\/products\/vinyl\//)
    })
  })

  test.describe("Vinyl detail page", () => {
    test("shows 'Pairs well with' section with coffee suggestions", async ({
      page,
    }) => {
      await page.goto("/products/vinyl/kind-of-blue")

      const section = page.locator("section", {
        has: page.getByText("Pairs well with"),
      })
      await expect(section).toBeVisible()

      const cards = section.getByRole("link")
      await expect(cards.first()).toBeVisible()

      const moodBadges = section.locator("span").filter({
        hasText: /(Slow Morning|Creative Focus|Evening Wind Down|Rainy Sunday|Weekend Energy)/,
      })
      await expect(moodBadges.first()).toBeVisible()
    })

    test("clicking a coffee suggestion navigates to coffee detail page", async ({
      page,
    }) => {
      await page.goto("/products/vinyl/kind-of-blue")

      const section = page.locator("section", {
        has: page.getByText("Pairs well with"),
      })

      const firstCard = section.getByRole("link").first()
      await firstCard.click()

      await expect(page).toHaveURL(/\/products\/coffee\//)
    })

    test("pairing suggestions are keyboard navigable", async ({ page }) => {
      await page.goto("/products/vinyl/kind-of-blue")

      const section = page.locator("section", {
        has: page.getByText("Pairs well with"),
      })

      const firstCard = section.getByRole("link").first()

      await firstCard.focus()
      await expect(firstCard).toBeFocused()

      await page.keyboard.press("Enter")
      await expect(page).toHaveURL(/\/products\/coffee\//)
    })
  })
})
