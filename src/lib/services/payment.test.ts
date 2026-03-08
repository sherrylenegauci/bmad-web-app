import { describe, it, expect, vi, beforeEach } from "vitest"
import { getPaymentProvider, setPaymentProvider, type CardDetails, type PaymentProvider } from "./payment"

const validCard: CardDetails = {
  cardNumber: "4242424242424242",
  expiryMonth: "12",
  expiryYear: "27",
  cvc: "123",
  nameOnCard: "John Doe",
}

describe("MockPaymentProvider", () => {
  beforeEach(() => {
    // Reset to default mock provider
    setPaymentProvider(undefined)
  })

  it("returns success for valid payment amount", async () => {
    const provider = getPaymentProvider()
    const result = await provider.process(1299, validCard)
    expect(result.success).toBe(true)
    expect(result.transactionId).toBeTruthy()
    expect(result.transactionId).toMatch(/^txn_/)
  })

  it("returns failure for zero amount", async () => {
    const provider = getPaymentProvider()
    const result = await provider.process(0, validCard)
    expect(result.success).toBe(false)
    expect(result.error).toBeTruthy()
  })

  it("returns failure for negative amount", async () => {
    const provider = getPaymentProvider()
    const result = await provider.process(-100, validCard)
    expect(result.success).toBe(false)
    expect(result.error).toBeTruthy()
  })
})

describe("setPaymentProvider", () => {
  it("allows injecting a custom provider", async () => {
    const mockProvider: PaymentProvider = {
      process: vi.fn().mockResolvedValue({
        success: false,
        transactionId: "",
        error: "Insufficient funds",
      }),
    }

    setPaymentProvider(mockProvider)
    const provider = getPaymentProvider()
    const result = await provider.process(1000, validCard)

    expect(result.success).toBe(false)
    expect(result.error).toBe("Insufficient funds")
    expect(mockProvider.process).toHaveBeenCalledWith(1000, validCard)
  })
})
