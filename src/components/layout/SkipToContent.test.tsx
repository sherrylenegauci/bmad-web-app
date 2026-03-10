// @vitest-environment jsdom
import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { SkipToContent } from "./SkipToContent"

describe("SkipToContent", () => {
  it("renders an anchor with correct href and text", () => {
    render(<SkipToContent />)
    const link = screen.getByText("Skip to main content")
    expect(link.tagName).toBe("A")
    expect(link.getAttribute("href")).toBe("#main-content")
  })

  it("has sr-only class for visual hiding by default", () => {
    render(<SkipToContent />)
    const link = screen.getByText("Skip to main content")
    expect(link.className).toContain("sr-only")
  })

  it("has focus classes to reveal the link on keyboard focus", () => {
    render(<SkipToContent />)
    const link = screen.getByText("Skip to main content")
    expect(link.className).toContain("focus:not-sr-only")
    expect(link.className).toContain("focus:absolute")
  })
})
