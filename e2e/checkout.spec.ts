import { test, expect } from "@playwright/test";

test.describe("Checkout Page", () => {
  test("redirects to /cart when cart is empty", async ({ page }) => {
    await page.goto("/checkout");
    await page.waitForURL("**/cart");
    expect(page.url()).toContain("/cart");
  });

  test("displays checkout form with details step", async ({ page }) => {
    // Add item to cart via Zustand store before navigating
    await page.goto("/");
    await page.evaluate(() => {
      localStorage.setItem(
        "cart-storage",
        JSON.stringify({
          state: {
            items: [
              {
                productId: "550e8400-e29b-41d4-a716-446655440000",
                productType: "coffee",
                productName: "Ethiopian Yirgacheffe",
                quantity: 1,
                unitPrice: 1299,
              },
            ],
          },
          version: 0,
        })
      );
    });
    await page.goto("/checkout");

    await expect(page.getByRole("heading", { name: "Checkout" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Your Details" })).toBeVisible();
    await expect(page.getByLabel("Email")).toBeVisible();
    await expect(page.getByLabel("Full Name")).toBeVisible();
    await expect(page.getByLabel("Address Line 1")).toBeVisible();
    await expect(page.getByLabel("City")).toBeVisible();
    await expect(page.getByLabel("Postcode")).toBeVisible();
  });

  test("shows validation errors on details step", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => {
      localStorage.setItem(
        "cart-storage",
        JSON.stringify({
          state: {
            items: [
              {
                productId: "550e8400-e29b-41d4-a716-446655440000",
                productType: "coffee",
                productName: "Ethiopian Yirgacheffe",
                quantity: 1,
                unitPrice: 1299,
              },
            ],
          },
          version: 0,
        })
      );
    });
    await page.goto("/checkout");

    // Try to submit empty form
    await page.getByRole("button", { name: "Continue to Payment" }).click();

    // Expect validation errors
    await expect(page.getByText("Email is required")).toBeVisible();
    await expect(page.getByText("Name is required")).toBeVisible();
    await expect(page.getByText("Address is required")).toBeVisible();
  });

  test("shows order summary with cart items", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => {
      localStorage.setItem(
        "cart-storage",
        JSON.stringify({
          state: {
            items: [
              {
                productId: "550e8400-e29b-41d4-a716-446655440000",
                productType: "coffee",
                productName: "Ethiopian Yirgacheffe",
                quantity: 2,
                unitPrice: 1299,
              },
            ],
          },
          version: 0,
        })
      );
    });
    await page.goto("/checkout");

    await expect(page.getByRole("heading", { name: "Order Summary" })).toBeVisible();
    await expect(page.getByText("Ethiopian Yirgacheffe")).toBeVisible();
    await expect(page.getByText("Qty: 2")).toBeVisible();
  });

  test("navigates between details and payment steps", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => {
      localStorage.setItem(
        "cart-storage",
        JSON.stringify({
          state: {
            items: [
              {
                productId: "550e8400-e29b-41d4-a716-446655440000",
                productType: "coffee",
                productName: "Ethiopian Yirgacheffe",
                quantity: 1,
                unitPrice: 1299,
              },
            ],
          },
          version: 0,
        })
      );
    });
    await page.goto("/checkout");

    // Fill details step
    await page.getByLabel("Email").fill("test@example.com");
    await page.getByLabel("Full Name").fill("John Doe");
    await page.getByLabel("Address Line 1").fill("123 High Street");
    await page.getByLabel("City").fill("London");
    await page.getByLabel("Postcode").fill("SW1A 1AA");

    await page.getByRole("button", { name: "Continue to Payment" }).click();

    // Now on payment step
    await expect(page.getByRole("heading", { name: "Payment Details" })).toBeVisible();
    await expect(page.getByLabel("Card Number")).toBeVisible();
    await expect(page.getByLabel("Name on Card")).toBeVisible();

    // Go back
    await page.getByRole("button", { name: "Back" }).click();
    await expect(page.getByRole("heading", { name: "Your Details" })).toBeVisible();
  });

  test("checkout progress indicator shows correct step", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => {
      localStorage.setItem(
        "cart-storage",
        JSON.stringify({
          state: {
            items: [
              {
                productId: "550e8400-e29b-41d4-a716-446655440000",
                productType: "coffee",
                productName: "Ethiopian Yirgacheffe",
                quantity: 1,
                unitPrice: 1299,
              },
            ],
          },
          version: 0,
        })
      );
    });
    await page.goto("/checkout");

    const progressNav = page.getByRole("navigation", { name: "Checkout progress" });
    await expect(progressNav).toBeVisible();
    await expect(progressNav.getByText("Details")).toBeVisible();
    await expect(progressNav.getByText("Payment")).toBeVisible();
  });
});
