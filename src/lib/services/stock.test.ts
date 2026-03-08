import { describe, it, expect, vi, beforeEach } from "vitest"

vi.mock("@/lib/db", () => ({
  db: {
    select: vi.fn(),
    update: vi.fn(),
  },
}))

import { validateStock, decrementStock } from "./stock"
import { db } from "@/lib/db"

function mockSelectChain(results: unknown[]) {
  const chain = {
    from: vi.fn().mockReturnThis(),
    where: vi.fn().mockResolvedValue(results),
  }
  vi.mocked(db.select).mockReturnValue(chain as never)
  return chain
}

function mockUpdateChain() {
  const chain = {
    set: vi.fn().mockReturnThis(),
    where: vi.fn().mockResolvedValue(undefined),
  }
  vi.mocked(db.update).mockReturnValue(chain as never)
  return chain
}

describe("validateStock", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("returns valid when all items are in stock", async () => {
    mockSelectChain([{ stock_level: 10 }])

    const result = await validateStock([
      {
        productId: "550e8400-e29b-41d4-a716-446655440000",
        productType: "coffee",
        productName: "Ethiopian Yirgacheffe",
        quantity: 2,
      },
    ])

    expect(result.valid).toBe(true)
    expect(result.unavailableItems).toHaveLength(0)
  })

  it("returns invalid when item is out of stock", async () => {
    mockSelectChain([{ stock_level: 0 }])

    const result = await validateStock([
      {
        productId: "550e8400-e29b-41d4-a716-446655440000",
        productType: "coffee",
        productName: "Ethiopian Yirgacheffe",
        quantity: 2,
      },
    ])

    expect(result.valid).toBe(false)
    expect(result.unavailableItems).toHaveLength(1)
    expect(result.unavailableItems[0]).toEqual({
      productId: "550e8400-e29b-41d4-a716-446655440000",
      productName: "Ethiopian Yirgacheffe",
      requested: 2,
      available: 0,
    })
  })

  it("returns invalid when requested quantity exceeds stock", async () => {
    mockSelectChain([{ stock_level: 3 }])

    const result = await validateStock([
      {
        productId: "550e8400-e29b-41d4-a716-446655440000",
        productType: "vinyl",
        productName: "Kind of Blue",
        quantity: 5,
      },
    ])

    expect(result.valid).toBe(false)
    expect(result.unavailableItems[0].available).toBe(3)
    expect(result.unavailableItems[0].requested).toBe(5)
  })

  it("returns invalid when product not found (0 stock)", async () => {
    mockSelectChain([])

    const result = await validateStock([
      {
        productId: "550e8400-e29b-41d4-a716-446655440000",
        productType: "coffee",
        productName: "Unknown Product",
        quantity: 1,
      },
    ])

    expect(result.valid).toBe(false)
    expect(result.unavailableItems[0].available).toBe(0)
  })
})

describe("decrementStock", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("calls update for each item", async () => {
    mockUpdateChain()

    await decrementStock([
      {
        productId: "id-1",
        productType: "coffee",
        productName: "Test Coffee",
        quantity: 2,
      },
      {
        productId: "id-2",
        productType: "vinyl",
        productName: "Test Vinyl",
        quantity: 1,
      },
    ])

    expect(db.update).toHaveBeenCalledTimes(2)
  })
})
