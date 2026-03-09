import { describe, it, expect, vi, beforeEach } from "vitest"

vi.mock("@/lib/db", () => ({
  db: {
    select: vi.fn(),
  },
}))

import { getPairingsForCoffee, getPairingsForVinyl } from "./pairings"
import { db } from "@/lib/db"

/* ------------------------------------------------------------------ */
/*  helpers                                                           */
/* ------------------------------------------------------------------ */

/**
 * Pairings queries use:  db.select().from().innerJoin().innerJoin().where()
 */
function mockPairingChain(results: unknown[]) {
  const chain = {
    from: vi.fn().mockReturnThis(),
    innerJoin: vi.fn().mockReturnThis(),
    where: vi.fn().mockResolvedValue(results),
  }
  vi.mocked(db.select).mockReturnValue(chain as never)
  return chain
}

/* ------------------------------------------------------------------ */
/*  getPairingsForCoffee                                              */
/* ------------------------------------------------------------------ */

describe("getPairingsForCoffee", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("returns vinyl pairings mapped correctly", async () => {
    mockPairingChain([
      {
        pairingId: "p1",
        description: "A mellow pairing",
        moodName: "Chill",
        moodSlug: "chill",
        moodColour: "#4488cc",
        vinylTitle: "Kind of Blue",
        vinylSlug: "kind-of-blue",
        vinylArtist: "Miles Davis",
        vinylPrice: 2999,
        vinylImageUrl: "/images/kind-of-blue.jpg",
      },
    ])

    const result = await getPairingsForCoffee("coffee-id-1")

    expect(result).toEqual([
      {
        pairingId: "p1",
        description: "A mellow pairing",
        moodName: "Chill",
        moodSlug: "chill",
        moodColour: "#4488cc",
        product: {
          type: "vinyl",
          name: "Kind of Blue",
          slug: "kind-of-blue",
          price: 2999,
          attribute: "Miles Davis",
          imageUrl: "/images/kind-of-blue.jpg",
        },
      },
    ])
  })

  it("returns multiple pairings", async () => {
    mockPairingChain([
      {
        pairingId: "p1",
        description: "Pairing one",
        moodName: "Chill",
        moodSlug: "chill",
        moodColour: "#aaa",
        vinylTitle: "Album A",
        vinylSlug: "album-a",
        vinylArtist: "Artist A",
        vinylPrice: 1999,
        vinylImageUrl: null,
      },
      {
        pairingId: "p2",
        description: "Pairing two",
        moodName: "Energetic",
        moodSlug: "energetic",
        moodColour: "#bbb",
        vinylTitle: "Album B",
        vinylSlug: "album-b",
        vinylArtist: "Artist B",
        vinylPrice: 2499,
        vinylImageUrl: "/images/album-b.jpg",
      },
    ])

    const result = await getPairingsForCoffee("coffee-id-2")

    expect(result).toHaveLength(2)
    expect(result[0].product.type).toBe("vinyl")
    expect(result[1].product.type).toBe("vinyl")
  })

  it("returns empty array when no pairings exist", async () => {
    mockPairingChain([])

    const result = await getPairingsForCoffee("coffee-with-no-pairings")

    expect(result).toEqual([])
  })

  it("calls db.select and chains the correct methods", async () => {
    const chain = mockPairingChain([])

    await getPairingsForCoffee("coffee-id-1")

    expect(db.select).toHaveBeenCalledTimes(1)
    expect(chain.from).toHaveBeenCalledTimes(1)
    // Two innerJoin calls: moods + vinyl_records
    expect(chain.innerJoin).toHaveBeenCalledTimes(2)
    expect(chain.where).toHaveBeenCalledTimes(1)
  })

  it("handles null imageUrl", async () => {
    mockPairingChain([
      {
        pairingId: "p1",
        description: "No image",
        moodName: "Calm",
        moodSlug: "calm",
        moodColour: "#000",
        vinylTitle: "No Cover",
        vinylSlug: "no-cover",
        vinylArtist: "Unknown",
        vinylPrice: 999,
        vinylImageUrl: null,
      },
    ])

    const result = await getPairingsForCoffee("c1")

    expect(result[0].product.imageUrl).toBeNull()
  })
})

/* ------------------------------------------------------------------ */
/*  getPairingsForVinyl                                               */
/* ------------------------------------------------------------------ */

describe("getPairingsForVinyl", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("returns coffee pairings mapped correctly", async () => {
    mockPairingChain([
      {
        pairingId: "p1",
        description: "A bold pairing",
        moodName: "Energetic",
        moodSlug: "energetic",
        moodColour: "#ff4444",
        coffeeName: "Ethiopian Yirgacheffe",
        coffeeSlug: "ethiopian-yirgacheffe",
        coffeeOrigin: "Ethiopia",
        coffeePrice: 1499,
        coffeeImageUrl: "/images/yirgacheffe.jpg",
      },
    ])

    const result = await getPairingsForVinyl("vinyl-id-1")

    expect(result).toEqual([
      {
        pairingId: "p1",
        description: "A bold pairing",
        moodName: "Energetic",
        moodSlug: "energetic",
        moodColour: "#ff4444",
        product: {
          type: "coffee",
          name: "Ethiopian Yirgacheffe",
          slug: "ethiopian-yirgacheffe",
          price: 1499,
          attribute: "Ethiopia",
          imageUrl: "/images/yirgacheffe.jpg",
        },
      },
    ])
  })

  it("returns multiple coffee pairings", async () => {
    mockPairingChain([
      {
        pairingId: "p1",
        description: "First",
        moodName: "Calm",
        moodSlug: "calm",
        moodColour: "#111",
        coffeeName: "Coffee A",
        coffeeSlug: "coffee-a",
        coffeeOrigin: "Brazil",
        coffeePrice: 1200,
        coffeeImageUrl: null,
      },
      {
        pairingId: "p2",
        description: "Second",
        moodName: "Bold",
        moodSlug: "bold",
        moodColour: "#222",
        coffeeName: "Coffee B",
        coffeeSlug: "coffee-b",
        coffeeOrigin: "Kenya",
        coffeePrice: 1800,
        coffeeImageUrl: "/images/coffee-b.jpg",
      },
    ])

    const result = await getPairingsForVinyl("vinyl-id-2")

    expect(result).toHaveLength(2)
    expect(result[0].product.type).toBe("coffee")
    expect(result[1].product.type).toBe("coffee")
    expect(result[0].product.attribute).toBe("Brazil")
    expect(result[1].product.attribute).toBe("Kenya")
  })

  it("returns empty array when no pairings exist", async () => {
    mockPairingChain([])

    const result = await getPairingsForVinyl("vinyl-with-no-pairings")

    expect(result).toEqual([])
  })

  it("calls db.select and chains the correct methods", async () => {
    const chain = mockPairingChain([])

    await getPairingsForVinyl("vinyl-id-1")

    expect(db.select).toHaveBeenCalledTimes(1)
    expect(chain.from).toHaveBeenCalledTimes(1)
    // Two innerJoin calls: moods + coffee_products
    expect(chain.innerJoin).toHaveBeenCalledTimes(2)
    expect(chain.where).toHaveBeenCalledTimes(1)
  })

  it("handles null imageUrl", async () => {
    mockPairingChain([
      {
        pairingId: "p1",
        description: "No image coffee",
        moodName: "Calm",
        moodSlug: "calm",
        moodColour: "#000",
        coffeeName: "Plain Roast",
        coffeeSlug: "plain-roast",
        coffeeOrigin: "Colombia",
        coffeePrice: 999,
        coffeeImageUrl: null,
      },
    ])

    const result = await getPairingsForVinyl("v1")

    expect(result[0].product.imageUrl).toBeNull()
  })
})
