// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import { CartItemRow } from "./CartItemRow"
import { useCartStore, type CartItem } from "@/stores/cart-store"

// Mock lucide-react icons
vi.mock("lucide-react", () => ({
  Minus: (props: Record<string, unknown>) => <svg data-testid="minus-icon" {...props} />,
  Plus: (props: Record<string, unknown>) => <svg data-testid="plus-icon" {...props} />,
  Trash2: (props: Record<string, unknown>) => <svg data-testid="trash-icon" {...props} />,
}))

const mockItem: CartItem = {
  productId: "coffee-1",
  productType: "coffee",
  productName: "Ethiopian Yirgacheffe",
  quantity: 2,
  unitPrice: 1499,
  slug: "ethiopian-yirgacheffe",
}

describe("CartItemRow", () => {
  beforeEach(() => {
    useCartStore.setState({ items: [mockItem] })
  })

  it("renders product name", () => {
    render(<CartItemRow item={mockItem} />)
    expect(screen.getByText("Ethiopian Yirgacheffe")).toBeDefined()
  })

  it("renders product type", () => {
    render(<CartItemRow item={mockItem} />)
    expect(screen.getByText("coffee")).toBeDefined()
  })

  it("renders unit price", () => {
    const { container } = render(<CartItemRow item={mockItem} />)
    expect(container.textContent).toContain("£14.99 each")
  })

  it("renders quantity", () => {
    render(<CartItemRow item={mockItem} />)
    expect(screen.getByText("2")).toBeDefined()
  })

  it("renders line total", () => {
    const { container } = render(<CartItemRow item={mockItem} />)
    // 1499 * 2 = 2998 = £29.98
    expect(container.textContent).toContain("£29.98")
  })

  it("calls updateQuantity when increase button is clicked", () => {
    render(<CartItemRow item={mockItem} />)
    fireEvent.click(screen.getByRole("button", { name: /increase quantity/i }))
    const items = useCartStore.getState().items
    expect(items[0].quantity).toBe(3)
  })

  it("calls updateQuantity when decrease button is clicked", () => {
    render(<CartItemRow item={mockItem} />)
    fireEvent.click(screen.getByRole("button", { name: /decrease quantity/i }))
    const items = useCartStore.getState().items
    expect(items[0].quantity).toBe(1)
  })

  it("disables decrease button when quantity is 1", () => {
    const itemQty1 = { ...mockItem, quantity: 1 }
    useCartStore.setState({ items: [itemQty1] })
    render(<CartItemRow item={itemQty1} />)
    const decreaseBtn = screen.getByRole("button", { name: /decrease quantity/i })
    expect(decreaseBtn.hasAttribute("disabled")).toBe(true)
  })

  it("removes item when remove button is clicked", () => {
    render(<CartItemRow item={mockItem} />)
    fireEvent.click(screen.getByRole("button", { name: /remove ethiopian yirgacheffe/i }))
    expect(useCartStore.getState().items).toHaveLength(0)
  })
})
