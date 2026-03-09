import { describe, it, expect } from "vitest"
import { getPlanById, SUBSCRIPTION_PLANS } from "./plans"

describe("getPlanById", () => {
  it("returns the explorer plan", () => {
    const plan = getPlanById("explorer")
    expect(plan).toBeDefined()
    expect(plan!.id).toBe("explorer")
    expect(plan!.name).toBe("Explorer")
    expect(plan!.price).toBe(999)
    expect(plan!.bagsPerMonth).toBe(1)
  })

  it("returns the enthusiast plan", () => {
    const plan = getPlanById("enthusiast")
    expect(plan).toBeDefined()
    expect(plan!.id).toBe("enthusiast")
    expect(plan!.name).toBe("Enthusiast")
    expect(plan!.price).toBe(1799)
    expect(plan!.bagsPerMonth).toBe(2)
  })

  it("returns the connoisseur plan", () => {
    const plan = getPlanById("connoisseur")
    expect(plan).toBeDefined()
    expect(plan!.id).toBe("connoisseur")
    expect(plan!.name).toBe("Connoisseur")
    expect(plan!.price).toBe(2999)
    expect(plan!.bagsPerMonth).toBe(4)
  })

  it("returns undefined for invalid ID", () => {
    expect(getPlanById("invalid")).toBeUndefined()
  })

  it("returns undefined for empty string", () => {
    expect(getPlanById("")).toBeUndefined()
  })

  it("SUBSCRIPTION_PLANS contains exactly 3 plans", () => {
    expect(SUBSCRIPTION_PLANS).toHaveLength(3)
  })
})
