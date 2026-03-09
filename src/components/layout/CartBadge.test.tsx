// @vitest-environment jsdom
import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import { CartBadge } from "./CartBadge"

vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string; "aria-label"?: string }) => (
    <a href={href} {...props}>{children}</a>
  ),
}))

const mockGetItemCount = vi.fn()
vi.mock("@/stores/cart-store", () => ({
  useCartStore: (selector: (s: { getItemCount: () => number }) => unknown) =>
    selector({ getItemCount: mockGetItemCount }),
}))

describe("CartBadge", () => {
  it("renders cart link to /cart", () => {
    mockGetItemCount.mockReturnValue(0)
    render(<CartBadge />)
    const link = screen.getByRole("link")
    expect(link.getAttribute("href")).toBe("/cart")
  })

  it("shows aria-label without count when cart is empty", () => {
    mockGetItemCount.mockReturnValue(0)
    render(<CartBadge />)
    expect(screen.getByLabelText("Shopping cart")).toBeDefined()
  })

  it("does not show badge when cart is empty", () => {
    mockGetItemCount.mockReturnValue(0)
    const { container } = render(<CartBadge />)
    expect(container.querySelector("span[aria-hidden]")).toBeNull()
  })

  it("shows badge with item count", () => {
    mockGetItemCount.mockReturnValue(3)
    const { container } = render(<CartBadge />)
    const badge = container.querySelector("span[aria-hidden]")
    expect(badge).not.toBeNull()
    expect(badge!.textContent).toBe("3")
  })

  it("shows singular item label for 1 item", () => {
    mockGetItemCount.mockReturnValue(1)
    render(<CartBadge />)
    expect(screen.getByLabelText("Shopping cart, 1 item")).toBeDefined()
  })

  it("shows plural items label for multiple items", () => {
    mockGetItemCount.mockReturnValue(5)
    render(<CartBadge />)
    expect(screen.getByLabelText("Shopping cart, 5 items")).toBeDefined()
  })

  it("caps displayed count at 99+", () => {
    mockGetItemCount.mockReturnValue(150)
    const { container } = render(<CartBadge />)
    const badge = container.querySelector("span[aria-hidden]")
    expect(badge!.textContent).toBe("99+")
  })
})
