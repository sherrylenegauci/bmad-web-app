// @vitest-environment jsdom
import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { StockIndicator } from "./StockIndicator"

describe("StockIndicator", () => {
  it("shows 'In Stock' for stock level > 5", () => {
    render(<StockIndicator stockLevel={25} />)
    expect(screen.getByText("In Stock")).toBeDefined()
  })

  it("shows 'Only X left' for stock level 1-5", () => {
    render(<StockIndicator stockLevel={3} />)
    expect(screen.getByText("Only 3 left")).toBeDefined()
  })

  it("shows 'Only 1 left' for stock level 1", () => {
    render(<StockIndicator stockLevel={1} />)
    expect(screen.getByText("Only 1 left")).toBeDefined()
  })

  it("shows 'Only 5 left' at boundary", () => {
    render(<StockIndicator stockLevel={5} />)
    expect(screen.getByText("Only 5 left")).toBeDefined()
  })

  it("shows 'Out of Stock' for stock level 0", () => {
    render(<StockIndicator stockLevel={0} />)
    expect(screen.getByText("Out of Stock")).toBeDefined()
  })

  it("shows 'In Stock' at boundary stock level 6", () => {
    render(<StockIndicator stockLevel={6} />)
    expect(screen.getByText("In Stock")).toBeDefined()
  })
})
