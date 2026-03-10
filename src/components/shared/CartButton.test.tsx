// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import { CartButton } from "./CartButton"
import { useCartStore } from "@/stores/cart-store"

// Mock lucide-react icons
vi.mock("lucide-react", () => ({
  ShoppingCart: ({ children, ...props }: Record<string, unknown>) => (
    <svg data-testid="shopping-cart-icon" {...props}>{children as React.ReactNode}</svg>
  ),
  Check: ({ children, ...props }: Record<string, unknown>) => (
    <svg data-testid="check-icon" {...props}>{children as React.ReactNode}</svg>
  ),
}))

const mockShowToast = vi.fn()
vi.mock("@/stores/toast-store", () => ({
  showToast: (...args: unknown[]) => mockShowToast(...args),
}))

const defaultProps = {
  productId: "coffee-1",
  productType: "coffee" as const,
  productName: "Ethiopian Yirgacheffe",
  unitPrice: 1499,
  slug: "ethiopian-yirgacheffe",
  stockLevel: 10,
}

describe("CartButton", () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] })
    vi.clearAllMocks()
  })

  it("renders Add to Cart button when in stock", () => {
    render(<CartButton {...defaultProps} />)
    expect(screen.getByRole("button", { name: /add ethiopian yirgacheffe to cart/i })).toBeDefined()
    expect(screen.getByText("Add to Cart")).toBeDefined()
  })

  it("renders disabled Out of Stock button when stockLevel is 0", () => {
    render(<CartButton {...defaultProps} stockLevel={0} />)
    const button = screen.getByRole("button", { name: /out of stock/i })
    expect(button).toBeDefined()
    expect(button.hasAttribute("disabled")).toBe(true)
    expect(screen.getByText("Out of Stock")).toBeDefined()
  })

  it("adds item to cart on click", () => {
    render(<CartButton {...defaultProps} />)
    fireEvent.click(screen.getByRole("button"))
    const { items } = useCartStore.getState()
    expect(items).toHaveLength(1)
    expect(items[0].productId).toBe("coffee-1")
    expect(items[0].quantity).toBe(1)
  })

  it("shows success toast with undo action on add", () => {
    render(<CartButton {...defaultProps} />)
    fireEvent.click(screen.getByRole("button"))
    expect(mockShowToast).toHaveBeenCalledWith(
      "Ethiopian Yirgacheffe added to cart",
      "success",
      expect.objectContaining({
        action: expect.objectContaining({ label: "Undo" }),
      })
    )
  })

  it("does not add to cart when out of stock", () => {
    render(<CartButton {...defaultProps} stockLevel={0} />)
    fireEvent.click(screen.getByRole("button"))
    expect(useCartStore.getState().items).toHaveLength(0)
  })
})
