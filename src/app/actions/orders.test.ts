import { describe, it, expect, vi, beforeEach } from "vitest"

vi.mock("@/lib/db", () => ({
  db: {
    insert: vi.fn(),
  },
}))

vi.mock("@/lib/services/stock", () => ({
  validateStock: vi.fn(),
  decrementStock: vi.fn(),
}))

vi.mock("@/lib/services/payment", () => ({
  getPaymentProvider: vi.fn(),
}))

vi.mock("@/lib/auth/session", () => ({
  getCurrentUser: vi.fn().mockResolvedValue(null),
}))

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}))

import { createOrder } from "./orders"
import { db } from "@/lib/db"
import { validateStock, decrementStock } from "@/lib/services/stock"
import { getPaymentProvider } from "@/lib/services/payment"
import { getCurrentUser } from "@/lib/auth/session"

const validInput = {
  details: {
    email: "test@example.com",
    name: "John Doe",
    addressLine1: "123 High Street",
    city: "London",
    postcode: "SW1A 1AA",
    country: "GB",
  },
  payment: {
    cardNumber: "4242424242424242",
    expiryMonth: "12",
    expiryYear: "27",
    cvc: "123",
    nameOnCard: "John Doe",
  },
  items: [
    {
      productId: "550e8400-e29b-41d4-a716-446655440000",
      productType: "coffee" as const,
      productName: "Ethiopian Yirgacheffe",
      quantity: 1,
      unitPrice: 1299,
    },
  ],
}

function mockInsertChain(returning: unknown[]) {
  const chain = {
    values: vi.fn().mockReturnThis(),
    returning: vi.fn().mockResolvedValue(returning),
  }
  vi.mocked(db.insert).mockReturnValue(chain as never)
  return chain
}

describe("createOrder", () => {
  beforeEach(() => {
    vi.clearAllMocks()

    vi.mocked(validateStock).mockResolvedValue({
      valid: true,
      unavailableItems: [],
    })

    vi.mocked(getPaymentProvider).mockReturnValue({
      process: vi.fn().mockResolvedValue({
        success: true,
        transactionId: "txn_test_123",
      }),
    })

    vi.mocked(decrementStock).mockResolvedValue(undefined)
    vi.mocked(getCurrentUser).mockResolvedValue(null)

    mockInsertChain([{ id: "order-123", order_number: "BB-20260308-12345" }])
  })

  it("returns VALIDATION_ERROR for invalid input", async () => {
    const result = await createOrder({})
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("VALIDATION_ERROR")
    }
  })

  it("returns VALIDATION_ERROR for empty cart", async () => {
    const result = await createOrder({ ...validInput, items: [] })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("VALIDATION_ERROR")
    }
  })

  it("returns OUT_OF_STOCK when stock validation fails", async () => {
    vi.mocked(validateStock).mockResolvedValue({
      valid: false,
      unavailableItems: [
        {
          productId: "550e8400-e29b-41d4-a716-446655440000",
          productName: "Ethiopian Yirgacheffe",
          requested: 1,
          available: 0,
        },
      ],
    })

    const result = await createOrder(validInput)
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("OUT_OF_STOCK")
      expect(result.error.message).toContain("Ethiopian Yirgacheffe")
    }
  })

  it("returns PAYMENT_FAILED when payment fails", async () => {
    vi.mocked(getPaymentProvider).mockReturnValue({
      process: vi.fn().mockResolvedValue({
        success: false,
        transactionId: "",
        error: "Card declined",
      }),
    })

    const result = await createOrder(validInput)
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("PAYMENT_FAILED")
      expect(result.error.message).toBe("Card declined")
    }
  })

  it("creates order successfully for guest user", async () => {
    const result = await createOrder(validInput)
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.orderId).toBe("order-123")
      expect(result.data.orderNumber).toBe("BB-20260308-12345")
    }

    expect(validateStock).toHaveBeenCalled()
    expect(decrementStock).toHaveBeenCalled()
    expect(db.insert).toHaveBeenCalled()
  })

  it("creates order with user_id for logged-in user", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue({
      id: "user-456",
      email: "user@example.com",
      name: "Test User",
      role: "customer",
    } as never)

    const result = await createOrder(validInput)
    expect(result.success).toBe(true)
    expect(db.insert).toHaveBeenCalled()
  })

  it("calculates total from items correctly", async () => {
    const multiItemInput = {
      ...validInput,
      items: [
        {
          productId: "550e8400-e29b-41d4-a716-446655440000",
          productType: "coffee" as const,
          productName: "Coffee A",
          quantity: 2,
          unitPrice: 1000,
        },
        {
          productId: "550e8400-e29b-41d4-a716-446655440001",
          productType: "vinyl" as const,
          productName: "Vinyl B",
          quantity: 1,
          unitPrice: 2500,
        },
      ],
    }

    await createOrder(multiItemInput)

    const paymentProvider = getPaymentProvider()
    expect(paymentProvider.process).toHaveBeenCalledWith(
      4500, // 2*1000 + 1*2500
      expect.any(Object)
    )
  })
})
