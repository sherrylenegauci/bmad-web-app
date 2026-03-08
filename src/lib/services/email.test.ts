import { describe, it, expect, vi } from "vitest"
import { getEmailService } from "./email"

describe("EmailService", () => {
  it("returns an email service instance", () => {
    const service = getEmailService()
    expect(service).toBeDefined()
    expect(typeof service.sendPasswordResetEmail).toBe("function")
    expect(typeof service.sendOrderConfirmation).toBe("function")
  })

  it("console email service logs password reset to console", async () => {
    const consoleSpy = vi.spyOn(console, "log").mockImplementation(() => {})
    const service = getEmailService()

    await service.sendPasswordResetEmail("test@example.com", "https://example.com/reset")

    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining("test@example.com")
    )
    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining("https://example.com/reset")
    )

    consoleSpy.mockRestore()
  })

  it("console email service logs order confirmation to console", async () => {
    const consoleSpy = vi.spyOn(console, "log").mockImplementation(() => {})
    const service = getEmailService()

    await service.sendOrderConfirmation("buyer@example.com", {
      orderId: "order-abc",
      items: [
        { name: "Ethiopian Blend", quantity: 2, unitPrice: 1200, lineTotal: 2400 },
        { name: "Kind of Blue Vinyl", quantity: 1, unitPrice: 599, lineTotal: 599 },
      ],
      total: 2999,
      shippingAddress: "123 Test Street, London",
    })

    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining("Order confirmation for buyer@example.com")
    )
    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining("Order ID: order-abc")
    )
    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining("Ethiopian Blend x2")
    )
    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining("£29.99")
    )

    consoleSpy.mockRestore()
  })
})
