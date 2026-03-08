// @vitest-environment jsdom
import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import { MoodCollectionCard } from "./MoodCollectionCard"

// Mock next/link
vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string; [key: string]: unknown }) => (
    <a href={href} {...props}>{children}</a>
  ),
}))

const mockMood = {
  name: "Slow Morning",
  slug: "slow-morning",
  description: "Ease into the day with gentle warmth.",
  colour: "#E8A849",
  pairingCount: 3,
}

describe("MoodCollectionCard", () => {
  it("renders mood name", () => {
    render(<MoodCollectionCard mood={mockMood} />)
    expect(screen.getByText("Slow Morning")).toBeDefined()
  })

  it("renders mood description", () => {
    render(<MoodCollectionCard mood={mockMood} />)
    expect(screen.getByText("Ease into the day with gentle warmth.")).toBeDefined()
  })

  it("renders pairing count badge", () => {
    render(<MoodCollectionCard mood={mockMood} />)
    expect(screen.getByText("3 pairings")).toBeDefined()
  })

  it("renders singular pairing text for count of 1", () => {
    render(<MoodCollectionCard mood={{ ...mockMood, pairingCount: 1 }} />)
    expect(screen.getByText("1 pairing")).toBeDefined()
  })

  it("links to correct mood page", () => {
    render(<MoodCollectionCard mood={mockMood} />)
    const link = screen.getByRole("link")
    expect(link.getAttribute("href")).toBe("/moods/slow-morning")
  })

  it("has descriptive aria-label with pairing count", () => {
    render(<MoodCollectionCard mood={mockMood} />)
    const link = screen.getByRole("link")
    expect(link.getAttribute("aria-label")).toBe(
      "Slow Morning — 3 pairings"
    )
  })

  it("has singular pairing in aria-label for count of 1", () => {
    render(<MoodCollectionCard mood={{ ...mockMood, pairingCount: 1 }} />)
    const link = screen.getByRole("link")
    expect(link.getAttribute("aria-label")).toBe(
      "Slow Morning — 1 pairing"
    )
  })

  it("applies gradient background with mood colour", () => {
    render(<MoodCollectionCard mood={mockMood} />)
    const link = screen.getByRole("link")
    const style = link.getAttribute("style")
    expect(style).toContain("linear-gradient")
  })

  it("uses dark text on light backgrounds for contrast", () => {
    // #F5F5DC is a very light beige — should get dark text
    render(
      <MoodCollectionCard
        mood={{ ...mockMood, colour: "#F5F5DC" }}
      />
    )
    const link = screen.getByRole("link")
    // jsdom converts hex to rgb, so check for rgb(26, 26, 26) which is #1a1a1a
    expect(link.style.color).toBe("rgb(26, 26, 26)")
  })

  it("uses white text on dark backgrounds for contrast", () => {
    // #1a1a2e is very dark — should get white text
    render(
      <MoodCollectionCard
        mood={{ ...mockMood, colour: "#1a1a2e" }}
      />
    )
    const link = screen.getByRole("link")
    expect(link.style.color).toBe("rgb(255, 255, 255)")
  })
})
