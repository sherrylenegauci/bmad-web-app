/**
 * Story 9.2: Checkout Flow Integration Tests
 * Tests createOrder and registerPostCheckout against a real database.
 */
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { eq } from "drizzle-orm";
import { getTestDb, seedTestData, cleanupTestData } from "./setup";
import { orders, order_items } from "@/lib/db/schema/orders";
import { coffee_products, vinyl_records } from "@/lib/db/schema/products";
import { users } from "@/lib/db/schema/users";
import { TEST_COFFEE, TEST_VINYL, TEST_USER_1 } from "./fixtures";

// Mock next/headers (for rate limiting IP extraction)
vi.mock("next/headers", () => ({
  headers: vi.fn().mockResolvedValue(
    new Headers({ "x-forwarded-for": "127.0.0.1" })
  ),
}));

// Mock next/cache (revalidatePath not relevant in tests)
vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}));

// Mock auth session (getCurrentUser returns null for guest, or test user)
const mockGetCurrentUser = vi.fn().mockResolvedValue(null);
vi.mock("@/lib/auth/session", () => ({
  getCurrentUser: () => mockGetCurrentUser(),
}));

// Mock signIn (called by registerPostCheckout)
vi.mock("@/lib/auth", () => ({
  signIn: vi.fn().mockResolvedValue(undefined),
}));

// Mock payment to skip 1.5s delay and always succeed
vi.mock("@/lib/services/payment", () => ({
  getPaymentProvider: () => ({
    process: vi.fn().mockResolvedValue({ success: true, transactionId: "txn_test_123" }),
  }),
}));

// Valid checkout input helpers
function makeCheckoutInput(overrides: {
  items?: Array<{
    productId: string;
    productType: "coffee" | "vinyl";
    productName: string;
    quantity: number;
    unitPrice: number;
  }>;
} = {}) {
  return {
    details: {
      email: "guest@test.com",
      name: "Guest User",
      addressLine1: "123 Test St",
      city: "London",
      postcode: "SW1A 1AA",
      country: "GB",
    },
    payment: {
      cardNumber: "4242 4242 4242 4242",
      expiryMonth: "12",
      expiryYear: "29",
      cvc: "123",
      nameOnCard: "Guest User",
    },
    items: overrides.items ?? [
      {
        productId: TEST_COFFEE[0].id,
        productType: "coffee" as const,
        productName: TEST_COFFEE[0].name,
        quantity: 3,
        unitPrice: TEST_COFFEE[0].price,
      },
    ],
  };
}

describe("Checkout flow integration tests", () => {
  beforeEach(async () => {
    await cleanupTestData();
    await seedTestData();
    mockGetCurrentUser.mockResolvedValue(null);
  });

  afterEach(async () => {
    await cleanupTestData();
  });

  describe("createOrder — successful order creation", () => {
    it("should create order and decrement stock (AC #1)", async () => {
      const { createOrder } = await import("@/app/actions/orders");
      const input = makeCheckoutInput({
        items: [
          {
            productId: TEST_COFFEE[0].id,
            productType: "coffee",
            productName: TEST_COFFEE[0].name,
            quantity: 3,
            unitPrice: TEST_COFFEE[0].price,
          },
        ],
      });

      const result = await createOrder(input);

      expect(result.success).toBe(true);
      if (!result.success) return;

      // Verify order record in DB
      const db = getTestDb();
      const [order] = await db
        .select()
        .from(orders)
        .where(eq(orders.id, result.data.orderId));

      expect(order).toBeDefined();
      expect(order.order_number).toMatch(/^BB-\d{8}-\d{5}$/);
      expect(order.status).toBe("pending");
      expect(order.total).toBe(TEST_COFFEE[0].price * 3);
      expect(order.guest_email).toBe("guest@test.com");
      expect(order.user_id).toBeNull();

      // Verify order items
      const items = await db
        .select()
        .from(order_items)
        .where(eq(order_items.order_id, result.data.orderId));

      expect(items).toHaveLength(1);
      expect(items[0].product_id).toBe(TEST_COFFEE[0].id);
      expect(items[0].product_name).toBe(TEST_COFFEE[0].name);
      expect(items[0].quantity).toBe(3);
      expect(items[0].unit_price).toBe(TEST_COFFEE[0].price);

      // Verify stock decremented
      const [product] = await db
        .select()
        .from(coffee_products)
        .where(eq(coffee_products.id, TEST_COFFEE[0].id));
      expect(product.stock_level).toBe(TEST_COFFEE[0].stock_level - 3);
    });

    it("should create order for authenticated user", async () => {
      mockGetCurrentUser.mockResolvedValue({
        id: TEST_USER_1.id,
        email: TEST_USER_1.email,
        name: TEST_USER_1.name,
        role: TEST_USER_1.role,
      });

      const { createOrder } = await import("@/app/actions/orders");
      const input = makeCheckoutInput();
      const result = await createOrder(input);

      expect(result.success).toBe(true);
      if (!result.success) return;

      const db = getTestDb();
      const [order] = await db
        .select()
        .from(orders)
        .where(eq(orders.id, result.data.orderId));

      expect(order.user_id).toBe(TEST_USER_1.id);
      expect(order.guest_email).toBeNull();
    });
  });

  describe("createOrder — insufficient stock", () => {
    it("should fail when quantity exceeds stock (AC #2)", async () => {
      const { createOrder } = await import("@/app/actions/orders");
      const input = makeCheckoutInput({
        items: [
          {
            productId: TEST_COFFEE[0].id,
            productType: "coffee",
            productName: TEST_COFFEE[0].name,
            quantity: 50, // stock is 25
            unitPrice: TEST_COFFEE[0].price,
          },
        ],
      });

      const result = await createOrder(input);

      expect(result.success).toBe(false);
      if (result.success) return;
      expect(result.error.code).toBe("OUT_OF_STOCK");

      // Verify no order was created
      const db = getTestDb();
      const allOrders = await db.select().from(orders);
      expect(allOrders).toHaveLength(0);

      // Verify stock unchanged
      const [product] = await db
        .select()
        .from(coffee_products)
        .where(eq(coffee_products.id, TEST_COFFEE[0].id));
      expect(product.stock_level).toBe(TEST_COFFEE[0].stock_level);
    });

    it("should fail for zero-stock product", async () => {
      const { createOrder } = await import("@/app/actions/orders");
      const input = makeCheckoutInput({
        items: [
          {
            productId: TEST_COFFEE[2].id, // stock_level: 0
            productType: "coffee",
            productName: TEST_COFFEE[2].name,
            quantity: 1,
            unitPrice: TEST_COFFEE[2].price,
          },
        ],
      });

      const result = await createOrder(input);
      expect(result.success).toBe(false);
      if (result.success) return;
      expect(result.error.code).toBe("OUT_OF_STOCK");
    });
  });

  describe("createOrder — multi-item order", () => {
    it("should create order with multiple products and decrement all stock (AC #1)", async () => {
      const { createOrder } = await import("@/app/actions/orders");
      const input = makeCheckoutInput({
        items: [
          {
            productId: TEST_COFFEE[0].id,
            productType: "coffee",
            productName: TEST_COFFEE[0].name,
            quantity: 2,
            unitPrice: TEST_COFFEE[0].price,
          },
          {
            productId: TEST_VINYL[0].id,
            productType: "vinyl",
            productName: TEST_VINYL[0].title,
            quantity: 1,
            unitPrice: TEST_VINYL[0].price,
          },
        ],
      });

      const result = await createOrder(input);
      expect(result.success).toBe(true);
      if (!result.success) return;

      const db = getTestDb();

      // Verify order items
      const items = await db
        .select()
        .from(order_items)
        .where(eq(order_items.order_id, result.data.orderId));
      expect(items).toHaveLength(2);

      // Verify total
      const [order] = await db
        .select()
        .from(orders)
        .where(eq(orders.id, result.data.orderId));
      const expectedTotal =
        TEST_COFFEE[0].price * 2 + TEST_VINYL[0].price * 1;
      expect(order.total).toBe(expectedTotal);

      // Verify stock decremented for both products
      const [coffee] = await db
        .select()
        .from(coffee_products)
        .where(eq(coffee_products.id, TEST_COFFEE[0].id));
      expect(coffee.stock_level).toBe(TEST_COFFEE[0].stock_level - 2);

      const [vinyl] = await db
        .select()
        .from(vinyl_records)
        .where(eq(vinyl_records.id, TEST_VINYL[0].id));
      expect(vinyl.stock_level).toBe(TEST_VINYL[0].stock_level - 1);
    });
  });

  describe("createOrder — order number generation", () => {
    it("should generate unique order numbers matching BB-YYYYMMDD-XXXXX pattern", async () => {
      const { createOrder } = await import("@/app/actions/orders");

      const result1 = await createOrder(makeCheckoutInput({
        items: [{
          productId: TEST_COFFEE[0].id,
          productType: "coffee",
          productName: TEST_COFFEE[0].name,
          quantity: 1,
          unitPrice: TEST_COFFEE[0].price,
        }],
      }));
      const result2 = await createOrder(makeCheckoutInput({
        items: [{
          productId: TEST_COFFEE[1].id,
          productType: "coffee",
          productName: TEST_COFFEE[1].name,
          quantity: 1,
          unitPrice: TEST_COFFEE[1].price,
        }],
      }));

      expect(result1.success).toBe(true);
      expect(result2.success).toBe(true);
      if (!result1.success || !result2.success) return;

      expect(result1.data.orderNumber).toMatch(/^BB-\d{8}-\d{5}$/);
      expect(result2.data.orderNumber).toMatch(/^BB-\d{8}-\d{5}$/);
      expect(result1.data.orderNumber).not.toBe(result2.data.orderNumber);
    });
  });

  describe("registerPostCheckout — guest to registered user", () => {
    it("should create user, hash password, and link order (AC #3)", async () => {
      // First create a guest order
      const { createOrder } = await import("@/app/actions/orders");
      const orderResult = await createOrder(makeCheckoutInput({
        items: [{
          productId: TEST_COFFEE[0].id,
          productType: "coffee",
          productName: TEST_COFFEE[0].name,
          quantity: 1,
          unitPrice: TEST_COFFEE[0].price,
        }],
      }));
      expect(orderResult.success).toBe(true);
      if (!orderResult.success) return;

      // Now register post-checkout
      const { registerPostCheckout } = await import("@/app/actions/checkout");
      const regResult = await registerPostCheckout({
        orderId: orderResult.data.orderId,
        email: "newuser@test.com",
        name: "New User",
        password: "Password1!",
      });

      expect(regResult.success).toBe(true);

      // Verify user created in DB
      const db = getTestDb();
      const [newUser] = await db
        .select()
        .from(users)
        .where(eq(users.email, "newuser@test.com"));

      expect(newUser).toBeDefined();
      expect(newUser.name).toBe("New User");
      // Verify password is hashed, not plaintext
      expect(newUser.password_hash).not.toBe("Password1!");
      expect(newUser.password_hash).toMatch(/^\$argon2/);

      // Verify order linked to new user
      const [order] = await db
        .select()
        .from(orders)
        .where(eq(orders.id, orderResult.data.orderId));
      expect(order.user_id).toBe(newUser.id);
    });

    it("should reject duplicate email", async () => {
      // Create a guest order
      const { createOrder } = await import("@/app/actions/orders");
      const orderResult = await createOrder(makeCheckoutInput({
        items: [{
          productId: TEST_COFFEE[0].id,
          productType: "coffee",
          productName: TEST_COFFEE[0].name,
          quantity: 1,
          unitPrice: TEST_COFFEE[0].price,
        }],
      }));
      expect(orderResult.success).toBe(true);
      if (!orderResult.success) return;

      // Try to register with existing user's email
      const { registerPostCheckout } = await import("@/app/actions/checkout");
      const regResult = await registerPostCheckout({
        orderId: orderResult.data.orderId,
        email: TEST_USER_1.email,
        name: "Duplicate User",
        password: "Password1!",
      });

      expect(regResult.success).toBe(false);
      if (regResult.success) return;
      expect(regResult.error.code).toBe("CONFLICT");
    });
  });
});
