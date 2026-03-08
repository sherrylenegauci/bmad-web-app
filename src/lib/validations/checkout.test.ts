import { describe, it, expect } from "vitest"
import { detailsSchema, paymentSchema, cartItemSchema, checkoutSchema } from "./checkout"

describe("detailsSchema", () => {
  const validDetails = {
    email: "test@example.com",
    name: "John Doe",
    addressLine1: "123 High Street",
    city: "London",
    postcode: "SW1A 1AA",
    country: "GB",
  }

  it("accepts valid details", () => {
    const result = detailsSchema.safeParse(validDetails)
    expect(result.success).toBe(true)
  })

  it("lowercases and trims email", () => {
    const result = detailsSchema.safeParse({ ...validDetails, email: "  Test@Example.COM  " })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.email).toBe("test@example.com")
    }
  })

  it("rejects invalid email", () => {
    const result = detailsSchema.safeParse({ ...validDetails, email: "not-an-email" })
    expect(result.success).toBe(false)
  })

  it("rejects empty name", () => {
    const result = detailsSchema.safeParse({ ...validDetails, name: "" })
    expect(result.success).toBe(false)
  })

  it("rejects empty address", () => {
    const result = detailsSchema.safeParse({ ...validDetails, addressLine1: "" })
    expect(result.success).toBe(false)
  })

  it("rejects empty city", () => {
    const result = detailsSchema.safeParse({ ...validDetails, city: "" })
    expect(result.success).toBe(false)
  })

  it("rejects empty postcode", () => {
    const result = detailsSchema.safeParse({ ...validDetails, postcode: "" })
    expect(result.success).toBe(false)
  })

  it("rejects postcode with special characters", () => {
    const result = detailsSchema.safeParse({ ...validDetails, postcode: "SW1@!" })
    expect(result.success).toBe(false)
  })

  it("accepts optional addressLine2", () => {
    const result = detailsSchema.safeParse({ ...validDetails, addressLine2: "Flat 2B" })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.addressLine2).toBe("Flat 2B")
    }
  })

  it("defaults country to GB", () => {
    const { country, ...rest } = validDetails
    const result = detailsSchema.safeParse(rest)
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.country).toBe("GB")
    }
  })
})

describe("paymentSchema", () => {
  const validPayment = {
    cardNumber: "4242424242424242",
    expiryMonth: "12",
    expiryYear: "27",
    cvc: "123",
    nameOnCard: "John Doe",
  }

  it("accepts valid payment details", () => {
    const result = paymentSchema.safeParse(validPayment)
    expect(result.success).toBe(true)
  })

  it("accepts card number with spaces", () => {
    const result = paymentSchema.safeParse({ ...validPayment, cardNumber: "4242 4242 4242 4242" })
    expect(result.success).toBe(true)
  })

  it("rejects short card number", () => {
    const result = paymentSchema.safeParse({ ...validPayment, cardNumber: "424242" })
    expect(result.success).toBe(false)
  })

  it("rejects invalid month", () => {
    const result = paymentSchema.safeParse({ ...validPayment, expiryMonth: "13" })
    expect(result.success).toBe(false)
  })

  it("rejects invalid month format", () => {
    const result = paymentSchema.safeParse({ ...validPayment, expiryMonth: "1" })
    expect(result.success).toBe(false)
  })

  it("rejects empty CVC", () => {
    const result = paymentSchema.safeParse({ ...validPayment, cvc: "" })
    expect(result.success).toBe(false)
  })

  it("accepts 4-digit CVC", () => {
    const result = paymentSchema.safeParse({ ...validPayment, cvc: "1234" })
    expect(result.success).toBe(true)
  })

  it("rejects CVC with letters", () => {
    const result = paymentSchema.safeParse({ ...validPayment, cvc: "12a" })
    expect(result.success).toBe(false)
  })

  it("rejects empty name on card", () => {
    const result = paymentSchema.safeParse({ ...validPayment, nameOnCard: "" })
    expect(result.success).toBe(false)
  })
})

describe("cartItemSchema", () => {
  it("accepts valid cart item", () => {
    const result = cartItemSchema.safeParse({
      productId: "550e8400-e29b-41d4-a716-446655440000",
      productType: "coffee",
      productName: "Ethiopian Yirgacheffe",
      quantity: 2,
      unitPrice: 1299,
    })
    expect(result.success).toBe(true)
  })

  it("rejects invalid UUID", () => {
    const result = cartItemSchema.safeParse({
      productId: "not-a-uuid",
      productType: "coffee",
      productName: "Test",
      quantity: 1,
      unitPrice: 100,
    })
    expect(result.success).toBe(false)
  })

  it("rejects invalid product type", () => {
    const result = cartItemSchema.safeParse({
      productId: "550e8400-e29b-41d4-a716-446655440000",
      productType: "book",
      productName: "Test",
      quantity: 1,
      unitPrice: 100,
    })
    expect(result.success).toBe(false)
  })

  it("rejects zero quantity", () => {
    const result = cartItemSchema.safeParse({
      productId: "550e8400-e29b-41d4-a716-446655440000",
      productType: "coffee",
      productName: "Test",
      quantity: 0,
      unitPrice: 100,
    })
    expect(result.success).toBe(false)
  })
})

describe("checkoutSchema", () => {
  const validCheckout = {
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

  it("accepts valid checkout data", () => {
    const result = checkoutSchema.safeParse(validCheckout)
    expect(result.success).toBe(true)
  })

  it("rejects empty cart", () => {
    const result = checkoutSchema.safeParse({ ...validCheckout, items: [] })
    expect(result.success).toBe(false)
  })
})
