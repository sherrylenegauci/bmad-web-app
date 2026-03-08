// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import { EmptyFilterState } from "./EmptyFilterState"

const mockPush = vi.fn()

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
}))

describe("EmptyFilterState", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("renders no products message", () => {
    render(<EmptyFilterState basePath="/products/coffee" />)
    expect(screen.getByText("No products match your filters")).toBeDefined()
  })

  it("renders clear all filters button", () => {
    render(<EmptyFilterState basePath="/products/coffee" />)
    expect(screen.getByText("Clear all filters")).toBeDefined()
  })

  it("navigates to base path when clear button clicked", () => {
    render(<EmptyFilterState basePath="/products/coffee" />)
    fireEvent.click(screen.getByText("Clear all filters"))
    expect(mockPush).toHaveBeenCalledWith("/products/coffee")
  })

  it("uses correct basePath for vinyl", () => {
    render(<EmptyFilterState basePath="/products/vinyl" />)
    fireEvent.click(screen.getByText("Clear all filters"))
    expect(mockPush).toHaveBeenCalledWith("/products/vinyl")
  })
})
