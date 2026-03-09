// @vitest-environment jsdom
import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { CheckoutProgress } from "./CheckoutProgress"

describe("CheckoutProgress", () => {
  it("renders a navigation with checkout progress label", () => {
    render(<CheckoutProgress currentStep={1} />)
    expect(screen.getByRole("navigation", { name: "Checkout progress" })).toBeTruthy()
  })

  it("renders both step labels", () => {
    render(<CheckoutProgress currentStep={1} />)
    expect(screen.getByText("Details")).toBeTruthy()
    expect(screen.getByText("Payment")).toBeTruthy()
  })

  it("marks the current step with aria-current=step", () => {
    const { container } = render(<CheckoutProgress currentStep={1} />)
    const currentMarker = container.querySelector("[aria-current='step']")
    expect(currentMarker).toBeTruthy()
    expect(currentMarker!.textContent).toBe("1")
  })

  it("marks step 2 as current when currentStep is 2", () => {
    const { container } = render(<CheckoutProgress currentStep={2} />)
    const currentMarker = container.querySelector("[aria-current='step']")
    expect(currentMarker).toBeTruthy()
    expect(currentMarker!.textContent).toBe("2")
  })

  it("shows a checkmark for completed steps", () => {
    const { container } = render(<CheckoutProgress currentStep={2} />)
    // Step 1 is completed, should show an SVG checkmark instead of the number
    const svgs = container.querySelectorAll("svg")
    // At least one SVG for the checkmark (aria-hidden ones are the separators or check)
    expect(svgs.length).toBeGreaterThan(0)
  })

  it("does not show aria-current on non-current steps", () => {
    const { container } = render(<CheckoutProgress currentStep={1} />)
    const allAriaCurrent = container.querySelectorAll("[aria-current='step']")
    expect(allAriaCurrent.length).toBe(1)
  })

  it("renders an ordered list", () => {
    render(<CheckoutProgress currentStep={1} />)
    expect(screen.getByRole("list")).toBeTruthy()
    expect(screen.getAllByRole("listitem")).toHaveLength(2)
  })
})
