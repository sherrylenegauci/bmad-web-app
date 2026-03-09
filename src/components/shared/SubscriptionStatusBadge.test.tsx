// @vitest-environment jsdom
import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { SubscriptionStatusBadge } from "./SubscriptionStatusBadge"

describe("SubscriptionStatusBadge", () => {
  it("renders active status", () => {
    render(<SubscriptionStatusBadge status="active" />)
    expect(screen.getByText("Active")).toBeDefined()
  })

  it("renders paused status", () => {
    render(<SubscriptionStatusBadge status="paused" />)
    expect(screen.getByText("Paused")).toBeDefined()
  })

  it("renders cancelled status", () => {
    render(<SubscriptionStatusBadge status="cancelled" />)
    expect(screen.getByText("Cancelled")).toBeDefined()
  })

  it("applies green styling for active", () => {
    const { container } = render(<SubscriptionStatusBadge status="active" />)
    expect(container.firstElementChild?.className).toContain("green")
  })

  it("applies amber styling for paused", () => {
    const { container } = render(<SubscriptionStatusBadge status="paused" />)
    expect(container.firstElementChild?.className).toContain("amber")
  })

  it("applies red styling for cancelled", () => {
    const { container } = render(<SubscriptionStatusBadge status="cancelled" />)
    expect(container.firstElementChild?.className).toContain("red")
  })

  it("accepts custom className", () => {
    const { container } = render(<SubscriptionStatusBadge status="active" className="mt-2" />)
    expect(container.firstElementChild?.className).toContain("mt-2")
  })
})
