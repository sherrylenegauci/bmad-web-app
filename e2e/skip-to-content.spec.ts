import { test, expect } from "@playwright/test"

test.describe("Skip to content link", () => {
  test("is hidden by default and visible on Tab focus", async ({ page }) => {
    await page.goto("/")
    const skipLink = page.getByText("Skip to main content")

    // Should exist in DOM but be visually hidden (sr-only makes it 1x1px)
    await expect(skipLink).toBeAttached()
    const box = await skipLink.boundingBox()
    expect(box?.width).toBeLessThanOrEqual(1)

    // Press Tab to focus the skip link
    await page.keyboard.press("Tab")
    await expect(skipLink).toBeFocused()

    // Now it should be visible
    const focusedBox = await skipLink.boundingBox()
    expect(focusedBox!.width).toBeGreaterThan(1)
  })

  test("pressing Enter moves focus to main content", async ({ page }) => {
    await page.goto("/")

    // Tab to focus skip link, then activate it
    await page.keyboard.press("Tab")
    await page.keyboard.press("Enter")

    // Focus should now be on #main-content
    const mainContent = page.locator("#main-content")
    await expect(mainContent).toBeFocused()
  })

  test("works on other pages too", async ({ page }) => {
    await page.goto("/products/coffee")
    const skipLink = page.getByText("Skip to main content")

    await page.keyboard.press("Tab")
    await expect(skipLink).toBeFocused()

    await page.keyboard.press("Enter")
    const mainContent = page.locator("#main-content")
    await expect(mainContent).toBeFocused()
  })
})
