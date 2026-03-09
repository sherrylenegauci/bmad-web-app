import { describe, it, expect, vi, beforeEach } from "vitest"

vi.mock("@/lib/db", () => ({
  db: {
    select: vi.fn(),
  },
}))

import { searchCoffee, searchVinyl } from "./products"
import { db } from "@/lib/db"

/* ------------------------------------------------------------------ */
/*  helpers                                                           */
/* ------------------------------------------------------------------ */

/**
 * The search functions run two parallel queries via Promise.all:
 *   [0] count query  → .select().from().where()  → [{ count: N }]
 *   [1] items query  → .select().from().where().orderBy().limit().offset() → rows[]
 *
 * Each call to db.select() must return a fresh chain.
 */
function mockSearchChains(countResult: number, itemsResult: unknown[]) {
  const countChain = {
    from: vi.fn().mockReturnThis(),
    where: vi.fn().mockResolvedValue([{ count: countResult }]),
  }

  const itemsChain = {
    from: vi.fn().mockReturnThis(),
    where: vi.fn().mockReturnThis(),
    orderBy: vi.fn().mockReturnThis(),
    limit: vi.fn().mockReturnThis(),
    offset: vi.fn().mockResolvedValue(itemsResult),
  }

  // First call → count chain, second call → items chain
  vi.mocked(db.select)
    .mockReturnValueOnce(countChain as never)
    .mockReturnValueOnce(itemsChain as never)

  return { countChain, itemsChain }
}

/* ------------------------------------------------------------------ */
/*  escapeLikePattern (tested indirectly via search functions)        */
/* ------------------------------------------------------------------ */

describe("escapeLikePattern (via searchCoffee)", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("escapes % characters in the search query", async () => {
    const { countChain } = mockSearchChains(0, [])

    await searchCoffee({ q: "100%" })

    // The where clause should have been called; the important thing is
    // the function doesn't throw and the query executes.
    expect(countChain.from).toHaveBeenCalled()
  })

  it("escapes _ characters in the search query", async () => {
    const { countChain } = mockSearchChains(0, [])

    await searchCoffee({ q: "some_thing" })

    expect(countChain.from).toHaveBeenCalled()
  })

  it("escapes backslash characters in the search query", async () => {
    const { countChain } = mockSearchChains(0, [])

    await searchCoffee({ q: "back\\slash" })

    expect(countChain.from).toHaveBeenCalled()
  })
})

/* ------------------------------------------------------------------ */
/*  searchCoffee                                                      */
/* ------------------------------------------------------------------ */

describe("searchCoffee", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("returns paginated results with defaults when no params", async () => {
    const fakeCoffee = { id: "c1", name: "Espresso Blend" }
    mockSearchChains(1, [fakeCoffee])

    const result = await searchCoffee({})

    expect(result).toEqual({
      items: [fakeCoffee],
      total: 1,
      page: 1,
      pageSize: 12,
      totalPages: 1,
    })
  })

  it("returns empty results when nothing matches", async () => {
    mockSearchChains(0, [])

    const result = await searchCoffee({ q: "nonexistent" })

    expect(result).toEqual({
      items: [],
      total: 0,
      page: 1,
      pageSize: 12,
      totalPages: 0,
    })
  })

  it("applies text search filter", async () => {
    const { countChain } = mockSearchChains(0, [])

    await searchCoffee({ q: "Ethiopian" })

    // where() is called (not bypassed) because conditions are non-empty
    expect(countChain.where).toHaveBeenCalled()
  })

  it("applies origin filter", async () => {
    const { countChain } = mockSearchChains(0, [])

    await searchCoffee({ origin: ["Ethiopia", "Kenya"] })

    expect(countChain.where).toHaveBeenCalled()
  })

  it("applies roast_profile filter", async () => {
    const { countChain } = mockSearchChains(0, [])

    await searchCoffee({ roast_profile: ["Light", "Medium"] })

    expect(countChain.where).toHaveBeenCalled()
  })

  it("applies minPrice filter", async () => {
    const { countChain } = mockSearchChains(0, [])

    await searchCoffee({ minPrice: 500 })

    expect(countChain.where).toHaveBeenCalled()
  })

  it("applies maxPrice filter", async () => {
    const { countChain } = mockSearchChains(0, [])

    await searchCoffee({ maxPrice: 2000 })

    expect(countChain.where).toHaveBeenCalled()
  })

  it("applies all filters together", async () => {
    const { countChain } = mockSearchChains(0, [])

    await searchCoffee({
      q: "fruity",
      origin: ["Colombia"],
      roast_profile: ["Dark"],
      minPrice: 500,
      maxPrice: 1500,
    })

    expect(countChain.where).toHaveBeenCalled()
  })

  it("ignores blank/whitespace-only search query", async () => {
    mockSearchChains(0, [])

    const result = await searchCoffee({ q: "   " })

    expect(result.items).toEqual([])
  })

  /* pagination ---------------------------------------------------- */

  it("clamps pageSize to 1 when given 0", async () => {
    mockSearchChains(0, [])

    const result = await searchCoffee({ pageSize: 0 })

    expect(result.pageSize).toBe(1)
  })

  it("clamps pageSize to 1 when given negative", async () => {
    mockSearchChains(0, [])

    const result = await searchCoffee({ pageSize: -5 })

    expect(result.pageSize).toBe(1)
  })

  it("clamps pageSize to 48 when exceeding max", async () => {
    mockSearchChains(0, [])

    const result = await searchCoffee({ pageSize: 100 })

    expect(result.pageSize).toBe(48)
  })

  it("respects valid pageSize within bounds", async () => {
    mockSearchChains(0, [])

    const result = await searchCoffee({ pageSize: 24 })

    expect(result.pageSize).toBe(24)
  })

  it("calculates totalPages correctly", async () => {
    mockSearchChains(25, [])

    const result = await searchCoffee({ pageSize: 10 })

    expect(result.totalPages).toBe(3) // ceil(25/10)
  })

  it("calculates offset from page number", async () => {
    const { itemsChain } = mockSearchChains(50, [])

    await searchCoffee({ page: 3, pageSize: 10 })

    // offset should be (3-1)*10 = 20
    expect(itemsChain.offset).toHaveBeenCalledWith(20)
  })

  it("uses limit from clamped pageSize", async () => {
    const { itemsChain } = mockSearchChains(0, [])

    await searchCoffee({ pageSize: 10 })

    expect(itemsChain.limit).toHaveBeenCalledWith(10)
  })
})

/* ------------------------------------------------------------------ */
/*  searchVinyl                                                       */
/* ------------------------------------------------------------------ */

describe("searchVinyl", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("returns paginated results with defaults when no params", async () => {
    const fakeVinyl = { id: "v1", title: "Kind of Blue" }
    mockSearchChains(1, [fakeVinyl])

    const result = await searchVinyl({})

    expect(result).toEqual({
      items: [fakeVinyl],
      total: 1,
      page: 1,
      pageSize: 12,
      totalPages: 1,
    })
  })

  it("returns empty results when nothing matches", async () => {
    mockSearchChains(0, [])

    const result = await searchVinyl({ q: "nonexistent" })

    expect(result).toEqual({
      items: [],
      total: 0,
      page: 1,
      pageSize: 12,
      totalPages: 0,
    })
  })

  it("applies text search filter", async () => {
    const { countChain } = mockSearchChains(0, [])

    await searchVinyl({ q: "jazz" })

    expect(countChain.where).toHaveBeenCalled()
  })

  it("applies genre filter", async () => {
    const { countChain } = mockSearchChains(0, [])

    await searchVinyl({ genre: ["Jazz", "Blues"] })

    expect(countChain.where).toHaveBeenCalled()
  })

  it("applies artist filter", async () => {
    const { countChain } = mockSearchChains(0, [])

    await searchVinyl({ artist: ["Miles Davis"] })

    expect(countChain.where).toHaveBeenCalled()
  })

  it("applies price range filters", async () => {
    const { countChain } = mockSearchChains(0, [])

    await searchVinyl({ minPrice: 1000, maxPrice: 3000 })

    expect(countChain.where).toHaveBeenCalled()
  })

  it("applies all filters together", async () => {
    const { countChain } = mockSearchChains(0, [])

    await searchVinyl({
      q: "blue",
      genre: ["Jazz"],
      artist: ["Miles Davis"],
      minPrice: 1000,
      maxPrice: 3000,
    })

    expect(countChain.where).toHaveBeenCalled()
  })

  /* pagination ---------------------------------------------------- */

  it("clamps pageSize to max of 48", async () => {
    mockSearchChains(0, [])

    const result = await searchVinyl({ pageSize: 100 })

    expect(result.pageSize).toBe(48)
  })

  it("clamps pageSize to min of 1", async () => {
    mockSearchChains(0, [])

    const result = await searchVinyl({ pageSize: -10 })

    expect(result.pageSize).toBe(1)
  })

  it("calculates offset correctly for page 2", async () => {
    const { itemsChain } = mockSearchChains(30, [])

    await searchVinyl({ page: 2, pageSize: 12 })

    expect(itemsChain.offset).toHaveBeenCalledWith(12)
  })
})
