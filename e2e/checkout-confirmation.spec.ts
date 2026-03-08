import { test, expect } from "@playwright/test";

test.describe("Order Confirmation Page", () => {
  test("redirects unauthenticated user to login", async ({ page }) => {
    await page.goto("/checkout/confirmation");
    await expect(page).toHaveURL(/\/login/);
  });

  test("redirects unauthenticated user with invalid orderId to login", async ({ page }) => {
    await page.goto("/checkout/confirmation?orderId=nonexistent-order-id");
    await expect(page).toHaveURL(/\/login/);
  });

  test("no server error for confirmation page access", async ({ page }) => {
    const response = await page.goto(
      "/checkout/confirmation?orderId=00000000-0000-0000-0000-000000000000"
    );
    expect(response?.status()).toBeLessThan(500);
  });
});
