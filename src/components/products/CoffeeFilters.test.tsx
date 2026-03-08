// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import { CoffeeFilters } from "./CoffeeFilters"

const mockPush = vi.fn()

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
  useSearchParams: () => ({
    get: () => null,
    getAll: () => [],
    toString: () => "",
  }),
}))

describe("CoffeeFilters", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("renders origin filter options", () => {
    render(
      <CoffeeFilters
        availableOrigins={["Ethiopia", "Colombia"]}
        availableRoastProfiles={["Light", "Medium"]}
      />
    )
    expect(screen.getByText("Ethiopia")).toBeDefined()
    expect(screen.getByText("Colombia")).toBeDefined()
  })

  it("renders roast profile filter options", () => {
    render(
      <CoffeeFilters
        availableOrigins={["Ethiopia"]}
        availableRoastProfiles={["Light", "Medium", "Dark"]}
      />
    )
    expect(screen.getByText("Light")).toBeDefined()
    expect(screen.getByText("Medium")).toBeDefined()
    expect(screen.getByText("Dark")).toBeDefined()
  })

  it("renders price range inputs", () => {
    render(
      <CoffeeFilters
        availableOrigins={["Ethiopia"]}
        availableRoastProfiles={["Light"]}
      />
    )
    expect(screen.getByLabelText("Minimum price in pounds")).toBeDefined()
    expect(screen.getByLabelText("Maximum price in pounds")).toBeDefined()
  })

  it("renders collapsible sections with details/summary", () => {
    render(
      <CoffeeFilters
        availableOrigins={["Ethiopia"]}
        availableRoastProfiles={["Light"]}
      />
    )
    expect(screen.getByText("Origin")).toBeDefined()
    expect(screen.getByText("Roast Profile")).toBeDefined()
    expect(screen.getByText("Price Range")).toBeDefined()
  })

  it("updates URL when origin checkbox is checked", () => {
    render(
      <CoffeeFilters
        availableOrigins={["Ethiopia", "Colombia"]}
        availableRoastProfiles={["Light"]}
      />
    )
    const checkbox = screen.getByLabelText("Ethiopia")
    fireEvent.click(checkbox)
    expect(mockPush).toHaveBeenCalledWith("?origin=Ethiopia")
  })

  it("updates URL when price input loses focus", () => {
    render(
      <CoffeeFilters
        availableOrigins={["Ethiopia"]}
        availableRoastProfiles={["Light"]}
      />
    )
    const minInput = screen.getByLabelText("Minimum price in pounds")
    fireEvent.change(minInput, { target: { value: "10" } })
    expect(mockPush).not.toHaveBeenCalled()
    fireEvent.blur(minInput)
    expect(mockPush).toHaveBeenCalledWith("?minPrice=10")
  })
})
