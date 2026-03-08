// @vitest-environment jsdom
import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { OrderStatusBadge } from "./OrderStatusBadge"
import type { OrderStatus } from "./OrderStatusBadge"

describe("OrderStatusBadge", () => {
  const statuses: { status: OrderStatus; label: string; colourClass: string }[] = [
    { status: "pending", label: "Pending", colourClass: "bg-amber-100" },
    { status: "confirmed", label: "Confirmed", colourClass: "bg-blue-100" },
    { status: "processing", label: "Processing", colourClass: "bg-blue-100" },
    { status: "shipped", label: "Shipped", colourClass: "bg-purple-100" },
    { status: "delivered", label: "Delivered", colourClass: "bg-green-100" },
    { status: "cancelled", label: "Cancelled", colourClass: "bg-red-100" },
  ]

  it.each(statuses)(
    "renders correct label for $status status",
    ({ status, label }) => {
      render(<OrderStatusBadge status={status} />)
      expect(screen.getByText(label)).toBeDefined()
    }
  )

  it.each(statuses)(
    "applies correct colour class for $status status",
    ({ status, colourClass }) => {
      const { container } = render(<OrderStatusBadge status={status} />)
      const badge = container.querySelector("span")
      expect(badge?.className).toContain(colourClass)
    }
  )

  it("applies custom className", () => {
    const { container } = render(
      <OrderStatusBadge status="pending" className="ml-2" />
    )
    const badge = container.querySelector("span")
    expect(badge?.className).toContain("ml-2")
  })

  it("renders as inline-flex badge with rounded-full styling", () => {
    const { container } = render(<OrderStatusBadge status="delivered" />)
    const badge = container.querySelector("span")
    expect(badge?.className).toContain("inline-flex")
    expect(badge?.className).toContain("rounded-full")
  })

  it("includes text content (not colour alone) for accessibility", () => {
    const { container } = render(<OrderStatusBadge status="shipped" />)
    expect(container.textContent).toBe("Shipped")
  })
})
