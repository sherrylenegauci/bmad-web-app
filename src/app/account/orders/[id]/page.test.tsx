// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen } from "@testing-library/react"

// Mock next/navigation
const mockRedirect = vi.fn()
const mockNotFound = vi.fn()
vi.mock("next/navigation", () => ({
  redirect: (...args: unknown[]) => {
    mockRedirect(...args)
    throw new Error("NEXT_REDIRECT")
  },
  notFound: (...args: unknown[]) => {
    mockNotFound(...args)
    throw new Error("NEXT_NOT_FOUND")
  },
}))

// Mock next/link
vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string; [key: string]: unknown }) => (
    <a href={href} {...props}>{children}</a>
  ),
}))

// Mock auth
const mockGetCurrentUser = vi.fn()
vi.mock("@/lib/auth/session", () => ({
  getCurrentUser: () => mockGetCurrentUser(),
}))

// Track call sequence for chained db calls
let dbCallResults: unknown[][] = []
let dbCallIndex = 0

vi.mock("@/lib/db", () => ({
  db: {
    select: () => ({
      from: () => ({
        where: () => {
          const result = dbCallResults[dbCallIndex] ?? []
          dbCallIndex++
          return result
        },
      }),
    }),
  },
}))

vi.mock("drizzle-orm", () => ({
  eq: vi.fn((...args: unknown[]) => args),
  and: vi.fn((...args: unknown[]) => args),
}))

import OrderDetailPage from "./page"

const mockOrder = {
  id: "abcdef12-3456-7890-abcd-ef1234567890",
  user_id: "user-1",
  status: "delivered",
  total: 3499,
  shipping_address: "123 Test Street\nLondon\nSW1A 1AA",
  created_at: new Date("2026-03-07T10:30:00.000Z"),
  updated_at: new Date("2026-03-07T10:30:00.000Z"),
}

const mockItems = [
  {
    id: "item-1",
    order_id: mockOrder.id,
    product_type: "coffee",
    product_id: "prod-1",
    product_name: "Ethiopian Yirgacheffe",
    quantity: 2,
    unit_price: 1250,
    created_at: new Date("2026-03-07T10:30:00.000Z"),
  },
  {
    id: "item-2",
    order_id: mockOrder.id,
    product_type: "vinyl",
    product_id: "prod-2",
    product_name: "Kind of Blue",
    quantity: 1,
    unit_price: 999,
    created_at: new Date("2026-03-07T10:30:00.000Z"),
  },
]

describe("OrderDetailPage", () => {
  beforeEach(() => {
    vi.clearAllMocks()
    dbCallIndex = 0
    dbCallResults = []
  })

  it("redirects to /login when not authenticated", async () => {
    mockGetCurrentUser.mockResolvedValue(null)
    await expect(
      OrderDetailPage({ params: Promise.resolve({ id: "some-id" }) })
    ).rejects.toThrow("NEXT_REDIRECT")
    expect(mockRedirect).toHaveBeenCalledWith("/login")
  })

  it("returns notFound when order does not exist or belongs to another user", async () => {
    mockGetCurrentUser.mockResolvedValue({ id: "user-1" })
    dbCallResults = [
      [], // no order found
    ]

    await expect(
      OrderDetailPage({ params: Promise.resolve({ id: "non-existent" }) })
    ).rejects.toThrow("NEXT_NOT_FOUND")
    expect(mockNotFound).toHaveBeenCalled()
  })

  it("renders full order details", async () => {
    mockGetCurrentUser.mockResolvedValue({ id: "user-1" })
    dbCallResults = [
      [mockOrder],
      mockItems,
    ]

    const result = await OrderDetailPage({
      params: Promise.resolve({ id: mockOrder.id }),
    })
    const { container } = render(result)

    // Order number
    expect(container.textContent).toContain("ABCDEF12")

    // Status badge
    expect(screen.getByText("Delivered")).toBeDefined()

    // Items
    expect(container.textContent).toContain("Ethiopian Yirgacheffe")
    expect(container.textContent).toContain("Kind of Blue")

    // Total
    expect(container.textContent).toContain("£34.99")

    // Shipping address
    expect(container.textContent).toContain("123 Test Street")
    expect(container.textContent).toContain("London")
  })

  it("renders breadcrumb navigation with order number", async () => {
    mockGetCurrentUser.mockResolvedValue({ id: "user-1" })
    dbCallResults = [[mockOrder], mockItems]

    const result = await OrderDetailPage({
      params: Promise.resolve({ id: mockOrder.id }),
    })
    const { container } = render(result)

    const nav = container.querySelector('nav[aria-label="Breadcrumb"]')
    expect(nav).toBeDefined()

    const links = container.querySelectorAll("nav a")
    const hrefs = Array.from(links).map((l) => l.getAttribute("href"))
    expect(hrefs).toContain("/")
    expect(hrefs).toContain("/account")
    expect(hrefs).toContain("/account/orders")
  })

  it("renders back to orders link", async () => {
    mockGetCurrentUser.mockResolvedValue({ id: "user-1" })
    dbCallResults = [[mockOrder], mockItems]

    const result = await OrderDetailPage({
      params: Promise.resolve({ id: mockOrder.id }),
    })
    render(result)

    const backLink = screen.getByText(/Back to Orders/)
    expect(backLink.getAttribute("href")).toBe("/account/orders")
  })
})
