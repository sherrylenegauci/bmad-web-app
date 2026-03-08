// @vitest-environment jsdom
import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import { PairingSuggestionsSection } from "./PairingSuggestionsSection"
import type { PairingResult } from "@/lib/queries/pairings"

const mockPairings: PairingResult[] = [
  {
    pairingId: "p1",
    description: "A great pairing",
    moodName: "Slow Morning",
    moodSlug: "slow-morning",
    moodColour: "#E8A849",
    product: {
      type: "vinyl",
      name: "Kind of Blue",
      slug: "kind-of-blue",
      price: 2999,
      attribute: "Miles Davis",
      imageUrl: null,
    },
  },
  {
    pairingId: "p2",
    description: "Another pairing",
    moodName: "Creative Focus",
    moodSlug: "creative-focus",
    moodColour: "#C75D3A",
    product: {
      type: "vinyl",
      name: "In Rainbows",
      slug: "in-rainbows",
      price: 3499,
      attribute: "Radiohead",
      imageUrl: null,
    },
  },
]

vi.mock("@/lib/queries/pairings", () => ({
  getPairingsForCoffee: vi.fn(),
  getPairingsForVinyl: vi.fn(),
}))

describe("PairingSuggestionsSection", () => {
  it("renders heading and cards when pairings exist for coffee", async () => {
    const { getPairingsForCoffee } = await import("@/lib/queries/pairings")
    vi.mocked(getPairingsForCoffee).mockResolvedValue(mockPairings)

    const jsx = await PairingSuggestionsSection({
      productId: "coffee-1",
      productType: "coffee",
    })
    render(jsx!)

    expect(screen.getByText("Pairs well with")).toBeDefined()
    expect(screen.getByText("Kind of Blue")).toBeDefined()
    expect(screen.getByText("In Rainbows")).toBeDefined()
    expect(screen.getByText("Slow Morning")).toBeDefined()
    expect(screen.getByText("Creative Focus")).toBeDefined()
  })

  it("renders null when no pairings found", async () => {
    const { getPairingsForCoffee } = await import("@/lib/queries/pairings")
    vi.mocked(getPairingsForCoffee).mockResolvedValue([])

    const jsx = await PairingSuggestionsSection({
      productId: "coffee-1",
      productType: "coffee",
    })
    expect(jsx).toBeNull()
  })

  it("calls getPairingsForVinyl when productType is vinyl", async () => {
    const { getPairingsForVinyl } = await import("@/lib/queries/pairings")
    vi.mocked(getPairingsForVinyl).mockResolvedValue([
      {
        pairingId: "p3",
        description: "Great combo",
        moodName: "Rainy Sunday",
        moodSlug: "rainy-sunday",
        moodColour: "#A68B6B",
        product: {
          type: "coffee",
          name: "Sumatra Mandheling",
          slug: "sumatra-mandheling",
          price: 1399,
          attribute: "Indonesia",
          imageUrl: null,
        },
      },
    ])

    const jsx = await PairingSuggestionsSection({
      productId: "vinyl-1",
      productType: "vinyl",
    })
    render(jsx!)

    expect(screen.getByText("Sumatra Mandheling")).toBeDefined()
    expect(getPairingsForVinyl).toHaveBeenCalledWith("vinyl-1")
  })

  it("has proper aria-labelledby on the section", async () => {
    const { getPairingsForCoffee } = await import("@/lib/queries/pairings")
    vi.mocked(getPairingsForCoffee).mockResolvedValue(mockPairings)

    const jsx = await PairingSuggestionsSection({
      productId: "coffee-1",
      productType: "coffee",
    })
    render(jsx!)

    const section = screen.getByRole("region", { name: "Pairs well with" })
    expect(section).toBeDefined()
  })
})
