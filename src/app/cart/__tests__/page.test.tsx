// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen } from "@testing-library/react"
import CartPage from "../page"
import { useCartStore } from "@/stores/cart-store"

// Mock next/link
vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string; [key: string]: unknown }) => (
    <a href={href} {...props}>{children}</a>
  ),
}))

// Mock lucide-react icons
vi.mock("lucide-react", () => ({
  ShoppingCart: (props: Record<string, unknown>) => <svg data-testid="cart-icon" {...props} />,
  Minus: (props: Record<string, unknown>) => <svg data-testid="minus-icon" {...props} />,
  Plus: (props: Record<string, unknown>) => <svg data-testid="plus-icon" {...props} />,
  Trash2: (props: Record<string, unknown>) => <svg data-testid="trash-icon" {...props} />,
}))

const mockCoffee = {
  productId: "coffee-1",
  productType: "coffee" as const,
  productName: "Ethiopian Yirgacheffe",
  quantity: 1,
  unitPrice: 1499,
  slug: "ethiopian-yirgacheffe",
}

const mockVinyl = {
  productId: "vinyl-1",
  productType: "vinyl" as const,
  productName: "Kind of Blue",
  quantity: 2,
  unitPrice: 2999,
  slug: "kind-of-blue",
}

describe("CartPage", () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] })
  })

  it("renders empty state when cart is empty", () => {
    render(<CartPage />)
    expect(screen.getByText("Your cart is empty")).toBeDefined()
    expect(screen.getByText("Time to discover your next pairing.")).toBeDefined()
  })

  it("shows Explore Moods link in empty state", () => {
    render(<CartPage />)
    const link = screen.getByRole("link", { name: "Explore Moods" })
    expect(link.getAttribute("href")).toBe("/moods")
  })

  it("renders cart items when cart has products", () => {
    useCartStore.setState({ items: [mockCoffee, mockVinyl] })
    render(<CartPage />)
    expect(screen.getByText("Your Cart")).toBeDefined()
    expect(screen.getByText("Ethiopian Yirgacheffe")).toBeDefined()
    expect(screen.getByText("Kind of Blue")).toBeDefined()
  })

  it("shows correct item count", () => {
    useCartStore.setState({ items: [mockCoffee, mockVinyl] })
    render(<CartPage />)
    // 1 + 2 = 3 items
    expect(screen.getByText("3 items in your cart")).toBeDefined()
  })

  it("shows correct subtotal", () => {
    useCartStore.setState({ items: [mockCoffee, mockVinyl] })
    const { container } = render(<CartPage />)
    // 1499 + 2999*2 = 7497 = £74.97
    expect(container.textContent).toContain("£74.97")
  })

  it("shows Proceed to Checkout link", () => {
    useCartStore.setState({ items: [mockCoffee] })
    render(<CartPage />)
    const link = screen.getByRole("link", { name: "Proceed to Checkout" })
    expect(link.getAttribute("href")).toBe("/checkout")
  })

  it("shows Continue Shopping link", () => {
    useCartStore.setState({ items: [mockCoffee] })
    render(<CartPage />)
    const link = screen.getByRole("link", { name: "Continue Shopping" })
    expect(link.getAttribute("href")).toBe("/products/coffee")
  })
})
