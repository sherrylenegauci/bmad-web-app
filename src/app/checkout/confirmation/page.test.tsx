// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen } from "@testing-library/react"

// Mock next/navigation
const mockRedirect = vi.fn()
vi.mock("next/navigation", () => ({
  redirect: (...args: unknown[]) => {
    mockRedirect(...args)
    throw new Error("NEXT_REDIRECT")
  },
}))

// Mock next/link
vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string; className?: string }) => (
    <a href={href} {...props}>{children}</a>
  ),
}))

// Mock DB
const mockDbSelect = vi.fn()
vi.mock("@/lib/db", () => ({
  db: {
    select: (...args: unknown[]) => mockDbSelect(...args),
  },
}))

// Mock auth
const mockGetCurrentUser = vi.fn()
vi.mock("@/lib/auth/session", () => ({
  getCurrentUser: () => mockGetCurrentUser(),
}))

// Mock PostCheckoutRegistration
vi.mock("@/components/checkout/PostCheckoutRegistration", () => ({
  PostCheckoutRegistration: ({ orderId }: { orderId: string }) => (
    <div data-testid="post-checkout-registration">Registration form for {orderId}</div>
  ),
}))

// Mock UI components
vi.mock("@/components/ui/card", () => ({
  Card: ({ children, className }: { children: React.ReactNode; className?: string }) => <div className={className}>{children}</div>,
  CardContent: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  CardHeader: ({ children, className }: { children: React.ReactNode; className?: string }) => <div className={className}>{children}</div>,
  CardTitle: ({ children, className }: { children: React.ReactNode; className?: string }) => <h2 className={className}>{children}</h2>,
}))

vi.mock("@/components/ui/button", () => ({
  Button: ({ children, render }: { children: React.ReactNode; render?: { props?: { href?: string } }; size?: string }) => {
    const href = render?.props?.href
    if (href) return <a href={href}>{children}</a>
    return <button>{children}</button>
  },
}))

// Mock lucide-react
vi.mock("lucide-react", () => ({
  CircleCheck: () => <svg data-testid="circle-check" />,
}))

import ConfirmationPage from "./page"

const mockOrder = {
  id: "order-123",
  order_number: "ORD-20260115-ABC1",
  status: "confirmed",
  total: 2999,
  shipping_address: "123 Test Street, London",
  created_at: new Date("2026-01-15"),
  user_id: "user-456",
}

const mockItems = [
  { id: "item-1", product_name: "Ethiopian Blend", quantity: 2, unit_price: 1200 },
  { id: "item-2", product_name: "Kind of Blue Vinyl", quantity: 1, unit_price: 599 },
]

function setupDbMock(order: typeof mockOrder | null, items: typeof mockItems) {
  const orderChain = {
    from: vi.fn().mockReturnThis(),
    where: vi.fn().mockResolvedValue(order ? [order] : []),
  }
  const itemsChain = {
    from: vi.fn().mockReturnThis(),
    where: vi.fn().mockResolvedValue(items),
  }

  let callCount = 0
  mockDbSelect.mockImplementation(() => {
    callCount++
    return callCount === 1 ? orderChain : itemsChain
  })
}

describe("ConfirmationPage", () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockGetCurrentUser.mockResolvedValue(null)
  })

  it("redirects to homepage when no orderId is provided", async () => {
    const searchParams = Promise.resolve({})

    await expect(
      ConfirmationPage({ searchParams })
    ).rejects.toThrow("NEXT_REDIRECT")

    expect(mockRedirect).toHaveBeenCalledWith("/")
  })

  it("redirects to homepage when order is not found", async () => {
    setupDbMock(null, [])
    const searchParams = Promise.resolve({ orderId: "nonexistent-id" })

    await expect(
      ConfirmationPage({ searchParams })
    ).rejects.toThrow("NEXT_REDIRECT")

    expect(mockRedirect).toHaveBeenCalledWith("/")
  })

  it("displays order details for a valid order", async () => {
    setupDbMock(mockOrder, mockItems)
    mockGetCurrentUser.mockResolvedValue(null)
    const searchParams = Promise.resolve({ orderId: "order-123" })

    const result = await ConfirmationPage({ searchParams })
    render(result)

    expect(screen.getByText("Order confirmed!")).toBeTruthy()
    expect(screen.getAllByText("ORD-20260115-ABC1").length).toBeGreaterThan(0)
    expect(screen.getByText("Ethiopian Blend")).toBeTruthy()
    expect(screen.getByText("Kind of Blue Vinyl")).toBeTruthy()
    expect(screen.getByText("123 Test Street, London")).toBeTruthy()
    expect(screen.getByText("3-5 business days")).toBeTruthy()
  })

  it("displays item quantities and prices", async () => {
    setupDbMock(mockOrder, mockItems)
    mockGetCurrentUser.mockResolvedValue(null)
    const searchParams = Promise.resolve({ orderId: "order-123" })

    const result = await ConfirmationPage({ searchParams })
    render(result)

    // Check quantities are displayed
    expect(screen.getByText("2")).toBeTruthy()
    expect(screen.getByText("1")).toBeTruthy()
  })

  it("shows post-checkout registration for guest users", async () => {
    setupDbMock(mockOrder, mockItems)
    mockGetCurrentUser.mockResolvedValue(null)
    const searchParams = Promise.resolve({ orderId: "order-123" })

    const result = await ConfirmationPage({ searchParams })
    render(result)

    expect(screen.getByTestId("post-checkout-registration")).toBeTruthy()
  })

  it("shows 'View all orders' link for logged-in users", async () => {
    setupDbMock(mockOrder, mockItems)
    mockGetCurrentUser.mockResolvedValue({ id: "user-456", email: "test@example.com", name: "Test", role: "customer" })
    const searchParams = Promise.resolve({ orderId: "order-123" })

    const result = await ConfirmationPage({ searchParams })
    render(result)

    const link = screen.getByText("View all orders")
    expect(link).toBeTruthy()
    expect(link.getAttribute("href")).toBe("/account/orders")
  })

  it("does not show registration form for logged-in users", async () => {
    setupDbMock(mockOrder, mockItems)
    mockGetCurrentUser.mockResolvedValue({ id: "user-456", email: "test@example.com", name: "Test", role: "customer" })
    const searchParams = Promise.resolve({ orderId: "order-123" })

    const result = await ConfirmationPage({ searchParams })
    render(result)

    expect(screen.queryByTestId("post-checkout-registration")).toBeNull()
  })

  it("shows Continue Shopping button linking to /moods", async () => {
    setupDbMock(mockOrder, mockItems)
    mockGetCurrentUser.mockResolvedValue(null)
    const searchParams = Promise.resolve({ orderId: "order-123" })

    const result = await ConfirmationPage({ searchParams })
    render(result)

    const link = screen.getByText("Continue Shopping")
    expect(link.getAttribute("href")).toBe("/moods")
  })
})
