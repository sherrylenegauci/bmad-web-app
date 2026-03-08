// @vitest-environment jsdom
import { describe, it, expect } from "vitest"
import { render } from "@testing-library/react"
import { PriceDisplay } from "./PriceDisplay"

describe("PriceDisplay", () => {
  it("formats pence to pounds correctly", () => {
    const { container } = render(<PriceDisplay pence={1499} />)
    expect(container.textContent).toBe("£14.99")
  })

  it("handles zero pence", () => {
    const { container } = render(<PriceDisplay pence={0} />)
    expect(container.textContent).toBe("£0.00")
  })

  it("handles single digit pence", () => {
    const { container } = render(<PriceDisplay pence={5} />)
    expect(container.textContent).toBe("£0.05")
  })

  it("applies custom className", () => {
    const { container } = render(<PriceDisplay pence={1000} className="text-xl" />)
    const span = container.querySelector("span")
    expect(span?.className).toContain("text-xl")
    expect(span?.className).toContain("font-semibold")
  })
})
