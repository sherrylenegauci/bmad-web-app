import { test, expect } from "@playwright/test";
import { checkAccessibility } from "./helpers/axe-helper";

test.describe("Accessibility - Public Pages", () => {
  test("homepage has no critical accessibility violations", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator("main")).toBeVisible();
    await checkAccessibility(page);
  });

  test("coffee products page has no critical accessibility violations", async ({
    page,
  }) => {
    await page.goto("/products/coffee");
    await expect(page.locator("main")).toBeVisible();
    await checkAccessibility(page);
  });

  test("vinyl products page has no critical accessibility violations", async ({
    page,
  }) => {
    await page.goto("/products/vinyl");
    await expect(page.locator("main")).toBeVisible();
    await checkAccessibility(page);
  });

  test("coffee detail page has no critical accessibility violations", async ({
    page,
  }) => {
    await page.goto("/products/coffee/ethiopian-yirgacheffe");
    await expect(page.locator("main")).toBeVisible();
    await checkAccessibility(page);
  });

  test("moods page has no critical accessibility violations", async ({
    page,
  }) => {
    await page.goto("/moods");
    await expect(page.locator("main")).toBeVisible();
    await checkAccessibility(page);
  });

  test("cart page has no critical accessibility violations", async ({
    page,
  }) => {
    await page.goto("/cart");
    await expect(page.locator("main")).toBeVisible();
    await checkAccessibility(page);
  });

  test("privacy page has no critical accessibility violations", async ({
    page,
  }) => {
    await page.goto("/privacy");
    await expect(page.locator("main")).toBeVisible();
    await checkAccessibility(page);
  });
});

test.describe("Accessibility - Auth Pages", () => {
  test("login page has no critical accessibility violations", async ({
    page,
  }) => {
    await page.goto("/login");
    await expect(page.getByRole("button", { name: /sign in/i })).toBeVisible();
    await checkAccessibility(page);
  });

  test("register page has no critical accessibility violations", async ({
    page,
  }) => {
    await page.goto("/register");
    await expect(
      page.getByRole("button", { name: /create account/i })
    ).toBeVisible();
    await checkAccessibility(page);
  });

  test("reset password page has no critical accessibility violations", async ({
    page,
  }) => {
    await page.goto("/reset-password");
    await expect(page.locator("main")).toBeVisible();
    await checkAccessibility(page);
  });
});

test.describe("Accessibility - Authenticated Pages", () => {
  test.beforeEach(async ({ page }) => {
    // Log in as the seeded test user (login redirects to /)
    await page.goto("/login");
    await page.getByLabel("Email").fill("customer@example.com");
    await page.getByLabel("Password").fill("Password1!");
    await page.getByRole("button", { name: /sign in/i }).click();
    await page.waitForURL("/");
  });

  test("account page has no critical accessibility violations", async ({
    page,
  }) => {
    await page.goto("/account");
    await expect(page.locator("main")).toBeVisible();
    await checkAccessibility(page);
  });

  test("orders page has no critical accessibility violations", async ({
    page,
  }) => {
    await page.goto("/account/orders");
    await expect(page.locator("main")).toBeVisible();
    await checkAccessibility(page);
  });

  test("subscriptions page has no critical accessibility violations", async ({
    page,
  }) => {
    await page.goto("/account/subscriptions");
    await expect(page.locator("main")).toBeVisible();
    await checkAccessibility(page);
  });
});
