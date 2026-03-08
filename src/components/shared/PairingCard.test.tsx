// @vitest-environment jsdom
import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import { PairingCard } from "./PairingCard"

// Mock next/link
vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string; [key: string]: unknown }) => (
    <a href={href} {...props}>{children}</a>
  ),
}))

const mockPairing = {
  id: "pairing-123",
  description:
    "The caramel warmth of Colombian Supremo and Joni Mitchell's tender poetry — a slow morning ritual that feeds the soul.",
  coffee: {
    name: "Colombian Supremo",
    slug: "colombian-supremo",
    origin: "Colombia",
    price: 1299,
  },
  vinyl: {
    title: "Blue",
    slug: "blue",
    artist: "Joni Mitchell",
    price: 2499,
  },
}

describe("PairingCard", () => {
  it("renders coffee name", () => {
    render(
      <PairingCard
        pairing={mockPairing}
        moodSlug="slow-morning"
        moodColour="#E8A849"
      />
    )
    expect(screen.getByText("Colombian Supremo")).toBeDefined()
  })

  it("renders coffee origin", () => {
    render(
      <PairingCard
        pairing={mockPairing}
        moodSlug="slow-morning"
        moodColour="#E8A849"
      />
    )
    expect(screen.getByText("Colombia")).toBeDefined()
  })

  it("renders vinyl title", () => {
    render(
      <PairingCard
        pairing={mockPairing}
        moodSlug="slow-morning"
        moodColour="#E8A849"
      />
    )
    expect(screen.getByText("Blue")).toBeDefined()
  })

  it("renders vinyl artist", () => {
    render(
      <PairingCard
        pairing={mockPairing}
        moodSlug="slow-morning"
        moodColour="#E8A849"
      />
    )
    expect(screen.getByText("Joni Mitchell")).toBeDefined()
  })

  it("renders formatted prices", () => {
    const { container } = render(
      <PairingCard
        pairing={mockPairing}
        moodSlug="slow-morning"
        moodColour="#E8A849"
      />
    )
    expect(container.textContent).toContain("£12.99")
    expect(container.textContent).toContain("£24.99")
  })

  it("links to correct pairing detail page", () => {
    render(
      <PairingCard
        pairing={mockPairing}
        moodSlug="slow-morning"
        moodColour="#E8A849"
      />
    )
    const link = screen.getByRole("link")
    expect(link.getAttribute("href")).toBe(
      "/moods/slow-morning/pairings/pairing-123"
    )
  })

  it("has accessible aria-label", () => {
    render(
      <PairingCard
        pairing={mockPairing}
        moodSlug="slow-morning"
        moodColour="#E8A849"
      />
    )
    const link = screen.getByRole("link")
    expect(link.getAttribute("aria-label")).toBe(
      "Colombian Supremo paired with Blue"
    )
  })

  it("truncates long descriptions to ~100 chars", () => {
    render(
      <PairingCard
        pairing={mockPairing}
        moodSlug="slow-morning"
        moodColour="#E8A849"
      />
    )
    // The description is >100 chars, so it should be truncated with "..."
    const snippetEl = screen.getByText(/\.\.\.$/i)
    expect(snippetEl).toBeDefined()
  })

  it("applies mood colour as left border", () => {
    render(
      <PairingCard
        pairing={mockPairing}
        moodSlug="slow-morning"
        moodColour="#E8A849"
      />
    )
    const link = screen.getByRole("link")
    const style = link.getAttribute("style")
    expect(style).toContain("border-left: 4px solid")
  })

  it("renders gradient placeholders for both products", () => {
    render(
      <PairingCard
        pairing={mockPairing}
        moodSlug="slow-morning"
        moodColour="#E8A849"
      />
    )
    const imgs = screen.getAllByRole("img")
    expect(imgs).toHaveLength(2)
    expect(imgs[0].getAttribute("aria-label")).toBe("Colombian Supremo coffee")
    expect(imgs[1].getAttribute("aria-label")).toBe("Blue vinyl record")
  })
})
