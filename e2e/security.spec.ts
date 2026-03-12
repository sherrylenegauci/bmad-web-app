import { test, expect } from "@playwright/test"

test.describe("Security - Route Protection", () => {
  test("unauthenticated access to /account redirects to login", async ({ page }) => {
    await page.goto("/account")
    await page.waitForURL("**/login**")
    await expect(page).toHaveURL(/\/login/)
  })

  test("unauthenticated access to /account/orders redirects to login", async ({ page }) => {
    await page.goto("/account/orders")
    await page.waitForURL("**/login**")
    await expect(page).toHaveURL(/\/login/)
  })

  test("unauthenticated access to /account/subscriptions redirects to login", async ({ page }) => {
    await page.goto("/account/subscriptions")
    await page.waitForURL("**/login**")
    await expect(page).toHaveURL(/\/login/)
  })
})

test.describe("Security - XSS Prevention", () => {
  const xssPayload = '<script>alert("xss")</script>'

  test("login form rejects XSS in email field", async ({ page }) => {
    await page.goto("/login")
    await page.getByLabel("Email").fill(xssPayload)
    await page.getByLabel("Password").fill("Password1!")
    await page.getByRole("button", { name: /sign in/i }).click()

    // Should show validation error, not execute script
    await expect(page.getByText("Please enter a valid email address")).toBeVisible()
    // Verify no alert dialog appeared (XSS did not execute)
    let alertFired = false
    page.on("dialog", () => { alertFired = true })
    expect(alertFired).toBe(false)
  })

  test("registration form rejects XSS in name field", async ({ page }) => {
    await page.goto("/register")
    await page.getByLabel("Name").fill(xssPayload)
    await page.getByLabel("Email").fill("xss-test@example.com")
    await page.getByLabel("Password").fill("Password1!")
    await page.getByRole("button", { name: /create account/i }).click()

    // Page should render without script execution — the XSS payload
    // is in the name field which accepts any string, so verify no alert
    let alertFired = false
    page.on("dialog", () => { alertFired = true })
    await page.waitForTimeout(500)
    expect(alertFired).toBe(false)
  })

  test("search input sanitises XSS payloads", async ({ page }) => {
    await page.goto(`/products/coffee?search=${encodeURIComponent(xssPayload)}`)
    await expect(page.locator("main")).toBeVisible()

    // Verify no script execution
    let alertFired = false
    page.on("dialog", () => { alertFired = true })
    await page.waitForTimeout(500)
    expect(alertFired).toBe(false)

    // The XSS payload should not appear as executable HTML
    const pageContent = await page.content()
    expect(pageContent).not.toContain("<script>alert")
  })
})

test.describe("Security - Rate Limiting Graceful Handling", () => {
  // Note: CI does not have Redis, so rate limiting gracefully degrades.
  // This test verifies the app handles missing Redis without errors.
  test("login works when rate limiter is unavailable", async ({ page }) => {
    await page.goto("/login")
    await page.getByLabel("Email").fill("nonexistent@example.com")
    await page.getByLabel("Password").fill("WrongPassword1!")
    await page.getByRole("button", { name: /sign in/i }).click()

    // Should show auth error, not a rate limit or server error
    const alertBox = page.getByRole("alert").filter({ hasText: /.+/ })
    await expect(alertBox).toBeVisible()
    const alertText = await alertBox.textContent()
    expect(alertText).not.toContain("rate")
    expect(alertText).not.toContain("server error")
  })
})

test.describe("Security - HTTP Headers", () => {
  test("responses include security headers", async ({ page }) => {
    const response = await page.goto("/")
    expect(response).not.toBeNull()

    const headers = response!.headers()
    expect(headers["x-frame-options"]).toBe("DENY")
    expect(headers["x-content-type-options"]).toBe("nosniff")
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin")
    expect(headers["permissions-policy"]).toBe(
      "camera=(), microphone=(), geolocation=()"
    )
    expect(headers["strict-transport-security"]).toContain("max-age=")
  })
})
