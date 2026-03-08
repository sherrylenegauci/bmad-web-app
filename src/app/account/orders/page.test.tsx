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
  notFound: vi.fn(),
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

// Mock db
const mockSelect = vi.fn()
const mockFrom = vi.fn()
const mockWhere = vi.fn()
const mockOrderBy = vi.fn()
let mockOrderByResult: unknown[] = []

vi.mock("@/lib/db", () => ({
  db: {
    select: (...args: unknown[]) => {
      mockSelect(...args)
      return {
        from: (...fArgs: unknown[]) => {
          mockFrom(...fArgs)
          return {
            where: (...wArgs: unknown[]) => {
              mockWhere(...wArgs)
              return {
                orderBy: (...oArgs: unknown[]) => {
                  mockOrderBy(...oArgs)
                  return mockOrderByResult
                },
              }
            },
          }
        },
      }
    },
  },
}))

vi.mock("drizzle-orm", () => ({
  eq: vi.fn((...args: unknown[]) => args),
  desc: vi.fn((...args: unknown[]) => args),
}))

import OrderHistoryPage from "./page"

describe("OrderHistoryPage", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("redirects to /login when not authenticated", async () => {
    mockGetCurrentUser.mockResolvedValue(null)
    await expect(OrderHistoryPage()).rejects.toThrow("NEXT_REDIRECT")
    expect(mockRedirect).toHaveBeenCalledWith("/login")
  })

  it("renders empty state when user has no orders", async () => {
    mockGetCurrentUser.mockResolvedValue({ id: "user-1" })
    mockOrderByResult =[]

    const result = await OrderHistoryPage()
    const { container } = render(result)

    expect(container.textContent).toContain(
      "No orders yet. Your first perfect morning is waiting."
    )
    const browseLink = screen.getByText("Browse Pairings")
    expect(browseLink.getAttribute("href")).toBe("/moods")
  })

  it("renders order list when user has orders", async () => {
    mockGetCurrentUser.mockResolvedValue({ id: "user-1" })
    mockOrderByResult =[
      {
        id: "abcdef12-3456-7890-abcd-ef1234567890",
        status: "delivered",
        total: 2499,
        created_at: new Date("2026-03-07T10:30:00.000Z"),
      },
      {
        id: "12345678-abcd-ef01-2345-678901234567",
        status: "pending",
        total: 1599,
        created_at: new Date("2026-03-01T08:00:00.000Z"),
      },
    ]

    const result = await OrderHistoryPage()
    const { container } = render(result)

    // Check order numbers (first 8 chars uppercase)
    expect(container.textContent).toContain("Order ABCDEF12")
    expect(container.textContent).toContain("Order 12345678")

    // Check status badges
    expect(screen.getByText("Delivered")).toBeDefined()
    expect(screen.getByText("Pending")).toBeDefined()

    // Check totals
    expect(container.textContent).toContain("£24.99")
    expect(container.textContent).toContain("£15.99")
  })

  it("renders breadcrumb navigation", async () => {
    mockGetCurrentUser.mockResolvedValue({ id: "user-1" })
    mockOrderByResult =[]

    const result = await OrderHistoryPage()
    const { container } = render(result)

    const nav = container.querySelector('nav[aria-label="Breadcrumb"]')
    expect(nav).toBeDefined()
    expect(container.textContent).toContain("Home")
    expect(container.textContent).toContain("Account")
    expect(container.textContent).toContain("Orders")
  })
})
