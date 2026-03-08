// @vitest-environment jsdom
import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import { MoodTabBar } from "./MoodTabBar"

// Mock next/link
vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string; [key: string]: unknown }) => (
    <a href={href} {...props}>{children}</a>
  ),
}))

const mockMoods = [
  { name: "Creative Focus", slug: "creative-focus", colour: "#C75D3A" },
  { name: "Evening Wind Down", slug: "evening-wind-down", colour: "#B54D2E" },
  { name: "Slow Morning", slug: "slow-morning", colour: "#E8A849" },
]

describe("MoodTabBar", () => {
  it("renders all mood names", () => {
    render(<MoodTabBar moods={mockMoods} currentSlug="slow-morning" />)
    expect(screen.getByText("Creative Focus")).toBeDefined()
    expect(screen.getByText("Evening Wind Down")).toBeDefined()
    expect(screen.getByText("Slow Morning")).toBeDefined()
  })

  it("links each mood to correct page", () => {
    render(<MoodTabBar moods={mockMoods} currentSlug="slow-morning" />)
    const links = screen.getAllByRole("link")
    expect(links[0].getAttribute("href")).toBe("/moods/creative-focus")
    expect(links[1].getAttribute("href")).toBe("/moods/evening-wind-down")
    expect(links[2].getAttribute("href")).toBe("/moods/slow-morning")
  })

  it("marks current mood with aria-current=page", () => {
    render(<MoodTabBar moods={mockMoods} currentSlug="slow-morning" />)
    const currentLink = screen.getByText("Slow Morning")
    expect(currentLink.getAttribute("aria-current")).toBe("page")
  })

  it("does not set aria-current on non-active moods", () => {
    render(<MoodTabBar moods={mockMoods} currentSlug="slow-morning" />)
    const otherLink = screen.getByText("Creative Focus")
    expect(otherLink.getAttribute("aria-current")).toBeNull()
  })

  it("applies colour background to active mood", () => {
    render(<MoodTabBar moods={mockMoods} currentSlug="slow-morning" />)
    const activeLink = screen.getByText("Slow Morning")
    const style = activeLink.getAttribute("style")
    expect(style).toContain("background-color")
  })

  it("has nav with aria-label", () => {
    render(<MoodTabBar moods={mockMoods} currentSlug="slow-morning" />)
    const nav = screen.getByRole("navigation")
    expect(nav.getAttribute("aria-label")).toBe("Mood categories")
  })
})
