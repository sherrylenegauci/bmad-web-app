// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import { CookieConsent } from "./CookieConsent"

vi.mock("next/link", () => ({
  default: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}))

let store: Record<string, string> = {}
const mockGetItem = vi.fn((key: string) => store[key] ?? null)
const mockSetItem = vi.fn((key: string, value: string) => {
  store[key] = value
})

Object.defineProperty(window, "localStorage", {
  value: {
    getItem: mockGetItem,
    setItem: mockSetItem,
    removeItem: vi.fn(),
    clear: vi.fn(),
  },
})

describe("CookieConsent", () => {
  beforeEach(() => {
    store = {}
    mockGetItem.mockClear()
    mockSetItem.mockClear()
  })

  it("renders banner when no consent stored", () => {
    render(<CookieConsent />)
    expect(screen.getByRole("dialog", { name: /cookie consent/i })).toBeDefined()
    expect(screen.getByText(/we use cookies/i)).toBeDefined()
  })

  it("does not render when consent already accepted", () => {
    store["cookie-consent"] = "accepted"
    render(<CookieConsent />)
    expect(screen.queryByRole("dialog")).toBeNull()
  })

  it("does not render when consent already rejected", () => {
    store["cookie-consent"] = "rejected"
    render(<CookieConsent />)
    expect(screen.queryByRole("dialog")).toBeNull()
  })

  it("stores accepted and hides banner on accept", () => {
    render(<CookieConsent />)
    fireEvent.click(screen.getByText(/accept all/i))
    expect(mockSetItem).toHaveBeenCalledWith("cookie-consent", "accepted")
    expect(screen.queryByRole("dialog")).toBeNull()
  })

  it("stores rejected and hides banner on reject", () => {
    render(<CookieConsent />)
    fireEvent.click(screen.getByText(/reject all/i))
    expect(mockSetItem).toHaveBeenCalledWith("cookie-consent", "rejected")
    expect(screen.queryByRole("dialog")).toBeNull()
  })

  it("links to privacy policy", () => {
    render(<CookieConsent />)
    const link = screen.getByText(/read our privacy policy/i)
    expect(link.getAttribute("href")).toBe("/privacy")
  })

  it("has accessible dialog role and label", () => {
    render(<CookieConsent />)
    const dialog = screen.getByRole("dialog")
    expect(dialog.getAttribute("aria-label")).toBe("Cookie consent")
  })
})
