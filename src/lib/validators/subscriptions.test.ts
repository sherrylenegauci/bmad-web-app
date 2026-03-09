import { describe, it, expect } from "vitest"
import { subscribeSchema, changePlanSchema } from "./subscriptions"

describe("subscribeSchema", () => {
  it("accepts explorer plan", () => {
    const result = subscribeSchema.safeParse({ plan: "explorer" })
    expect(result.success).toBe(true)
  })

  it("accepts enthusiast plan", () => {
    const result = subscribeSchema.safeParse({ plan: "enthusiast" })
    expect(result.success).toBe(true)
  })

  it("accepts connoisseur plan", () => {
    const result = subscribeSchema.safeParse({ plan: "connoisseur" })
    expect(result.success).toBe(true)
  })

  it("rejects invalid plan", () => {
    const result = subscribeSchema.safeParse({ plan: "invalid" })
    expect(result.success).toBe(false)
  })

  it("rejects empty string", () => {
    const result = subscribeSchema.safeParse({ plan: "" })
    expect(result.success).toBe(false)
  })

  it("rejects missing plan field", () => {
    const result = subscribeSchema.safeParse({})
    expect(result.success).toBe(false)
  })

  it("provides custom error message for invalid plan", () => {
    const result = subscribeSchema.safeParse({ plan: "bad" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toBe("Please select a subscription plan")
    }
  })
})

describe("changePlanSchema", () => {
  it("accepts valid plans", () => {
    expect(changePlanSchema.safeParse({ plan: "explorer" }).success).toBe(true)
    expect(changePlanSchema.safeParse({ plan: "enthusiast" }).success).toBe(true)
    expect(changePlanSchema.safeParse({ plan: "connoisseur" }).success).toBe(true)
  })

  it("rejects invalid plan", () => {
    const result = changePlanSchema.safeParse({ plan: "premium" })
    expect(result.success).toBe(false)
  })

  it("provides custom error message for invalid plan", () => {
    const result = changePlanSchema.safeParse({ plan: "bad" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toBe("Please select a subscription plan")
    }
  })
})
