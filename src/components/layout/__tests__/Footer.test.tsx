/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import "@testing-library/jest-dom/vitest"

// Mock next/link
vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string; [key: string]: unknown }) => (
    <a href={href} {...props}>{children}</a>
  ),
}))

import { Footer } from "../Footer"

describe("Footer", () => {
  it("renders the brand name", () => {
    render(<Footer />)
    expect(screen.getByText("Brew & Bass")).toBeInTheDocument()
  })

  it("renders the tagline", () => {
    render(<Footer />)
    expect(screen.getByText(/curated pairings for every mood/i)).toBeInTheDocument()
  })

  it("renders About link", () => {
    render(<Footer />)
    const aboutLink = screen.getByText("About")
    expect(aboutLink).toHaveAttribute("href", "/about")
  })

  it("renders Privacy Policy link", () => {
    render(<Footer />)
    const privacyLink = screen.getByText("Privacy Policy")
    expect(privacyLink).toHaveAttribute("href", "/privacy")
  })

  it("renders copyright notice", () => {
    render(<Footer />)
    const currentYear = new Date().getFullYear().toString()
    expect(screen.getByText(new RegExp(currentYear))).toBeInTheDocument()
  })

  it("has footer navigation landmark", () => {
    render(<Footer />)
    expect(screen.getByRole("navigation", { name: /footer/i })).toBeInTheDocument()
  })
})
