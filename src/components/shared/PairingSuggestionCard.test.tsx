// @vitest-environment jsdom
import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import {
  PairingSuggestionCard,
  type PairingSuggestionCardProps,
} from "./PairingSuggestionCard"

const defaultProps: PairingSuggestionCardProps = {
  productType: "vinyl",
  name: "Kind of Blue",
  slug: "kind-of-blue",
  attribute: "Miles Davis",
  price: 2999,
  moodName: "Slow Morning",
  moodColour: "#E8A849",
}

describe("PairingSuggestionCard", () => {
  it("renders the product name", () => {
    render(<PairingSuggestionCard {...defaultProps} />)
    expect(screen.getByText("Kind of Blue")).toBeDefined()
  })

  it("renders the attribute (artist/origin)", () => {
    render(<PairingSuggestionCard {...defaultProps} />)
    expect(screen.getByText("Miles Davis")).toBeDefined()
  })

  it("renders the price", () => {
    render(<PairingSuggestionCard {...defaultProps} />)
    expect(screen.getByText("£29.99")).toBeDefined()
  })

  it("renders the mood badge", () => {
    render(<PairingSuggestionCard {...defaultProps} />)
    const badge = screen.getByText("Slow Morning")
    expect(badge).toBeDefined()
    expect(badge.style.backgroundColor).toBe("rgb(232, 168, 73)")
  })

  it("links to the correct vinyl product page", () => {
    render(<PairingSuggestionCard {...defaultProps} />)
    const link = screen.getByRole("link")
    expect(link.getAttribute("href")).toBe("/products/vinyl/kind-of-blue")
  })

  it("links to the correct coffee product page", () => {
    render(
      <PairingSuggestionCard
        {...defaultProps}
        productType="coffee"
        name="Ethiopian Yirgacheffe"
        slug="ethiopian-yirgacheffe"
        attribute="Ethiopia"
      />
    )
    const link = screen.getByRole("link")
    expect(link.getAttribute("href")).toBe(
      "/products/coffee/ethiopian-yirgacheffe"
    )
  })

  it("has an accessible aria-label", () => {
    render(<PairingSuggestionCard {...defaultProps} />)
    const link = screen.getByRole("link")
    expect(link.getAttribute("aria-label")).toBe(
      "View Kind of Blue by Miles Davis"
    )
  })

  it("uses coffee-specific aria-label for coffee type", () => {
    render(
      <PairingSuggestionCard
        {...defaultProps}
        productType="coffee"
        name="Ethiopian Yirgacheffe"
        slug="ethiopian-yirgacheffe"
        attribute="Ethiopia"
      />
    )
    const link = screen.getByRole("link")
    expect(link.getAttribute("aria-label")).toBe(
      "View Ethiopian Yirgacheffe coffee"
    )
  })
})
