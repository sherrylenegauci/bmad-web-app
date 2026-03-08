// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import { VinylFilters } from "./VinylFilters"

const mockPush = vi.fn()

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
  useSearchParams: () => ({
    get: () => null,
    getAll: () => [],
    toString: () => "",
  }),
}))

describe("VinylFilters", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("renders genre filter options", () => {
    render(
      <VinylFilters
        availableGenres={["Jazz", "Rock"]}
        availableArtists={["Miles Davis"]}
      />
    )
    expect(screen.getByText("Jazz")).toBeDefined()
    expect(screen.getByText("Rock")).toBeDefined()
  })

  it("renders artist filter options", () => {
    render(
      <VinylFilters
        availableGenres={["Jazz"]}
        availableArtists={["Miles Davis", "John Coltrane"]}
      />
    )
    expect(screen.getByText("Miles Davis")).toBeDefined()
    expect(screen.getByText("John Coltrane")).toBeDefined()
  })

  it("renders price range inputs", () => {
    render(
      <VinylFilters
        availableGenres={["Jazz"]}
        availableArtists={["Miles Davis"]}
      />
    )
    expect(screen.getByLabelText("Minimum price in pounds")).toBeDefined()
    expect(screen.getByLabelText("Maximum price in pounds")).toBeDefined()
  })

  it("renders collapsible sections", () => {
    render(
      <VinylFilters
        availableGenres={["Jazz"]}
        availableArtists={["Miles Davis"]}
      />
    )
    expect(screen.getByText("Genre")).toBeDefined()
    expect(screen.getByText("Artist")).toBeDefined()
    expect(screen.getByText("Price Range")).toBeDefined()
  })

  it("updates URL when genre checkbox is checked", () => {
    render(
      <VinylFilters
        availableGenres={["Jazz", "Rock"]}
        availableArtists={["Miles Davis"]}
      />
    )
    const checkbox = screen.getByLabelText("Jazz")
    fireEvent.click(checkbox)
    expect(mockPush).toHaveBeenCalledWith("?genre=Jazz")
  })

  it("updates URL when price input loses focus", () => {
    render(
      <VinylFilters
        availableGenres={["Jazz"]}
        availableArtists={["Miles Davis"]}
      />
    )
    const maxInput = screen.getByLabelText("Maximum price in pounds")
    fireEvent.change(maxInput, { target: { value: "30" } })
    expect(mockPush).not.toHaveBeenCalled()
    fireEvent.blur(maxInput)
    expect(mockPush).toHaveBeenCalledWith("?maxPrice=30")
  })
})
