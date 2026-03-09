// @vitest-environment jsdom
import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { OrderSummary } from "./OrderSummary"

const mockItems = [
  {
    productId: "p1",
    productName: "Ethiopian Yirgacheffe",
    quantity: 2,
    unitPrice: 1499,
  },
  {
    productId: "p2",
    productName: "Kind of Blue Vinyl",
    quantity: 1,
    unitPrice: 2999,
  },
]

describe("OrderSummary", () => {
  it("renders the heading", () => {
    render(<OrderSummary items={mockItems} />)
    expect(screen.getByText("Order Summary")).toBeTruthy()
  })

  it("renders all item names", () => {
    render(<OrderSummary items={mockItems} />)
    expect(screen.getByText("Ethiopian Yirgacheffe")).toBeTruthy()
    expect(screen.getByText("Kind of Blue Vinyl")).toBeTruthy()
  })

  it("renders item quantities", () => {
    render(<OrderSummary items={mockItems} />)
    expect(screen.getByText("Qty: 2")).toBeTruthy()
    expect(screen.getByText("Qty: 1")).toBeTruthy()
  })

  it("renders line totals correctly", () => {
    const { container } = render(<OrderSummary items={mockItems} />)
    // 1499 * 2 = 2998 = £29.98
    expect(container.textContent).toContain("£29.98")
    // 2999 * 1 = 2999 = £29.99
    expect(container.textContent).toContain("£29.99")
  })

  it("renders subtotal correctly", () => {
    const { container } = render(<OrderSummary items={mockItems} />)
    // 2998 + 2999 = 5997 = £59.97
    expect(container.textContent).toContain("£59.97")
  })

  it("shows free shipping", () => {
    render(<OrderSummary items={mockItems} />)
    expect(screen.getByText("Free")).toBeTruthy()
  })

  it("renders total equal to subtotal when shipping is free", () => {
    const { container } = render(<OrderSummary items={mockItems} />)
    expect(container.textContent).toContain("Total")
    // Total should also be £59.97
    const totalsSection = screen.getByLabelText("Order totals")
    expect(totalsSection.textContent).toContain("£59.97")
  })

  it("renders a list of cart items with aria-label", () => {
    render(<OrderSummary items={mockItems} />)
    expect(screen.getByRole("list", { name: "Cart items" })).toBeTruthy()
  })

  it("renders empty summary with zero total", () => {
    const { container } = render(<OrderSummary items={[]} />)
    expect(container.textContent).toContain("£0.00")
  })
})
