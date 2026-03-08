/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen } from "@testing-library/react"
import "@testing-library/jest-dom/vitest"

// Mock next/link
vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string; [key: string]: unknown }) => (
    <a href={href} {...props}>{children}</a>
  ),
}))

// Mock auth session
vi.mock("@/lib/auth/session", () => ({
  getCurrentUser: vi.fn(),
}))

// Mock LogoutButton
vi.mock("@/components/auth/logout-button", () => ({
  LogoutButton: () => <button>Sign out</button>,
}))

// Mock MobileNav
vi.mock("../MobileNav", () => ({
  MobileNav: ({ isLoggedIn }: { isLoggedIn: boolean }) => (
    <div data-testid="mobile-nav" data-logged-in={isLoggedIn} />
  ),
}))

// Mock CartBadge
vi.mock("../CartBadge", () => ({
  CartBadge: () => (
    <a href="/cart" aria-label="Shopping cart" data-testid="cart-badge">
      <svg data-testid="cart-icon" />
    </a>
  ),
}))

// Mock lucide-react
vi.mock("lucide-react", () => ({
  ShoppingCart: () => <svg data-testid="cart-icon" />,
  Menu: () => <svg data-testid="menu-icon" />,
}))

import { getCurrentUser } from "@/lib/auth/session"
import { Header } from "../Header"

const mockedGetCurrentUser = vi.mocked(getCurrentUser)

describe("Header", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("renders the logo linking to homepage", async () => {
    mockedGetCurrentUser.mockResolvedValue(null)
    const headerEl = await Header()
    render(headerEl)

    const logo = screen.getByText("Brew & Bass")
    expect(logo).toBeInTheDocument()
    expect(logo.closest("a")).toHaveAttribute("href", "/")
  })

  it("renders nav links for Coffee, Vinyl, and Moods", async () => {
    mockedGetCurrentUser.mockResolvedValue(null)
    const headerEl = await Header()
    render(headerEl)

    expect(screen.getByText("Coffee")).toHaveAttribute("href", "/products/coffee")
    expect(screen.getByText("Vinyl")).toHaveAttribute("href", "/products/vinyl")
    expect(screen.getByText("Moods")).toHaveAttribute("href", "/moods")
  })

  it("shows Sign in link when not logged in", async () => {
    mockedGetCurrentUser.mockResolvedValue(null)
    const headerEl = await Header()
    render(headerEl)

    expect(screen.getByText("Sign in")).toHaveAttribute("href", "/login")
  })

  it("shows My Account and Sign out when logged in", async () => {
    mockedGetCurrentUser.mockResolvedValue({
      id: "1",
      name: "Test User",
      email: "test@example.com",
    })
    const headerEl = await Header()
    render(headerEl)

    expect(screen.getByText("My Account")).toHaveAttribute("href", "/account")
    expect(screen.getByText("Sign out")).toBeInTheDocument()
  })

  it("renders cart icon placeholder", async () => {
    mockedGetCurrentUser.mockResolvedValue(null)
    const headerEl = await Header()
    render(headerEl)

    expect(screen.getByLabelText("Shopping cart")).toBeInTheDocument()
  })

  it("passes isLoggedIn to MobileNav", async () => {
    mockedGetCurrentUser.mockResolvedValue({
      id: "1",
      name: "Test User",
      email: "test@example.com",
    })
    const headerEl = await Header()
    render(headerEl)

    const mobileNav = screen.getByTestId("mobile-nav")
    expect(mobileNav).toHaveAttribute("data-logged-in", "true")
  })
})
