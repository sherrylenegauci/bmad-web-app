import { test, expect } from "@playwright/test";

test.describe("Order Confirmation Page", () => {
  test("redirects to homepage when no orderId is provided", async ({ page }) => {
    await page.goto("/checkout/confirmation");
    await expect(page).toHaveURL("/");
  });

  test("redirects to homepage for invalid orderId", async ({ page }) => {
    await page.goto("/checkout/confirmation?orderId=00000000-0000-0000-0000-000000000000");
    await expect(page).toHaveURL("/");
  });

  test("no server error for confirmation page access", async ({ page }) => {
    const response = await page.goto(
      "/checkout/confirmation?orderId=00000000-0000-0000-0000-000000000000"
    );
    expect(response?.status()).toBeLessThan(500);
  });
});
