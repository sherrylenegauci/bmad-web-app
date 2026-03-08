/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import "@testing-library/jest-dom/vitest"

// Mock next/link
vi.mock("next/link", () => ({
  default: ({ children, href, onClick, ...props }: { children: React.ReactNode; href: string; onClick?: () => void; [key: string]: unknown }) => (
    <a href={href} onClick={onClick} {...props}>{children}</a>
  ),
}))

// Mock LogoutButton
vi.mock("@/components/auth/logout-button", () => ({
  LogoutButton: () => <button>Sign out</button>,
}))

// Mock lucide-react
vi.mock("lucide-react", () => ({
  Menu: () => <svg data-testid="menu-icon" />,
  XIcon: () => <svg data-testid="close-icon" />,
}))

// Mock sheet components to render simply
vi.mock("@/components/ui/sheet", () => ({
  Sheet: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="sheet">{children}</div>
  ),
  SheetTrigger: ({ children, render }: { children: React.ReactNode; render: React.ReactElement }) => {
    const triggerProps = render?.props as Record<string, unknown> | undefined
    return <button aria-label={triggerProps?.["aria-label"] as string | undefined}>{children}</button>
  },
  SheetContent: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="sheet-content">{children}</div>
  ),
  SheetTitle: ({ children, className }: { children: React.ReactNode; className?: string }) => (
    <h2 className={className}>{children}</h2>
  ),
}))

import { MobileNav } from "../MobileNav"

describe("MobileNav", () => {
  it("renders the menu trigger button with aria label", () => {
    render(<MobileNav isLoggedIn={false} />)
    expect(screen.getByLabelText("Open navigation menu")).toBeInTheDocument()
  })

  it("renders nav links for Coffee, Vinyl, and Moods", () => {
    render(<MobileNav isLoggedIn={false} />)
    expect(screen.getByText("Coffee")).toHaveAttribute("href", "/products/coffee")
    expect(screen.getByText("Vinyl")).toHaveAttribute("href", "/products/vinyl")
    expect(screen.getByText("Moods")).toHaveAttribute("href", "/moods")
  })

  it("shows Sign in and Sign up when not logged in", () => {
    render(<MobileNav isLoggedIn={false} />)
    expect(screen.getByText("Sign in")).toHaveAttribute("href", "/login")
    expect(screen.getByText("Sign up")).toHaveAttribute("href", "/register")
  })

  it("shows My Account and Sign out when logged in", () => {
    render(<MobileNav isLoggedIn={true} />)
    expect(screen.getByText("My Account")).toHaveAttribute("href", "/account")
    expect(screen.getByText("Sign out")).toBeInTheDocument()
  })

  it("renders brand name in sheet", () => {
    render(<MobileNav isLoggedIn={false} />)
    expect(screen.getByText("Brew & Bass")).toBeInTheDocument()
  })

  it("has mobile navigation landmark", () => {
    render(<MobileNav isLoggedIn={false} />)
    expect(screen.getByRole("navigation", { name: /mobile/i })).toBeInTheDocument()
  })
})
