// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { AddPairingToCartButton } from "./AddPairingToCartButton"

// Mock stores
const mockAddItem = vi.fn()
const mockShowToast = vi.fn()

vi.mock("@/stores/cart-store", () => ({
  useCartStore: (selector: (s: Record<string, unknown>) => unknown) =>
    selector({ addItem: mockAddItem }),
}))

vi.mock("@/stores/toast-store", () => ({
  useToastStore: (selector: (s: Record<string, unknown>) => unknown) =>
    selector({ showToast: mockShowToast }),
}))

const coffee = {
  productId: "coffee-1",
  productType: "coffee" as const,
  productName: "Colombian Supremo",
  unitPrice: 1299,
  slug: "colombian-supremo",
  stockLevel: 10,
}

const vinyl = {
  productId: "vinyl-1",
  productType: "vinyl" as const,
  productName: "Thriller",
  unitPrice: 3499,
  slug: "thriller",
  stockLevel: 22,
}

describe("AddPairingToCartButton", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe("both in stock", () => {
    it("renders Add Pairing to Cart button", () => {
      render(<AddPairingToCartButton coffee={coffee} vinyl={vinyl} />)
      expect(screen.getByRole("button", { name: /add pairing to cart/i })).toBeDefined()
      expect(screen.getByText("Add Pairing to Cart")).toBeDefined()
    })

    it("adds both items to cart on click", async () => {
      const user = userEvent.setup()
      render(<AddPairingToCartButton coffee={coffee} vinyl={vinyl} />)
      await user.click(screen.getByRole("button"))
      expect(mockAddItem).toHaveBeenCalledTimes(2)
      expect(mockAddItem).toHaveBeenCalledWith(expect.objectContaining({ productId: "coffee-1", productType: "coffee" }))
      expect(mockAddItem).toHaveBeenCalledWith(expect.objectContaining({ productId: "vinyl-1", productType: "vinyl" }))
    })

    it("shows toast with both product names", async () => {
      const user = userEvent.setup()
      render(<AddPairingToCartButton coffee={coffee} vinyl={vinyl} />)
      await user.click(screen.getByRole("button"))
      expect(mockShowToast).toHaveBeenCalledWith("Pairing added to cart: Colombian Supremo + Thriller")
    })

    it("shows success state after click", async () => {
      const user = userEvent.setup()
      render(<AddPairingToCartButton coffee={coffee} vinyl={vinyl} />)
      await user.click(screen.getByRole("button"))
      expect(screen.getByText("Pairing Added")).toBeDefined()
    })
  })

  describe("one item out of stock", () => {
    const outOfStockVinyl = { ...vinyl, stockLevel: 0 }

    it("shows out of stock label for unavailable item", () => {
      render(<AddPairingToCartButton coffee={coffee} vinyl={outOfStockVinyl} />)
      expect(screen.getByText(/Thriller/)).toBeDefined()
      expect(screen.getByText("Out of Stock")).toBeDefined()
    })

    it("shows add button for available item only", () => {
      render(<AddPairingToCartButton coffee={coffee} vinyl={outOfStockVinyl} />)
      expect(screen.getByRole("button", { name: /add colombian supremo to cart/i })).toBeDefined()
    })

    it("adds only the available item on click", async () => {
      const user = userEvent.setup()
      render(<AddPairingToCartButton coffee={coffee} vinyl={outOfStockVinyl} />)
      await user.click(screen.getByRole("button"))
      expect(mockAddItem).toHaveBeenCalledTimes(1)
      expect(mockAddItem).toHaveBeenCalledWith(expect.objectContaining({ productId: "coffee-1" }))
    })

    it("works when coffee is out of stock instead", () => {
      const outOfStockCoffee = { ...coffee, stockLevel: 0 }
      render(<AddPairingToCartButton coffee={outOfStockCoffee} vinyl={vinyl} />)
      expect(screen.getByText(/Colombian Supremo/)).toBeDefined()
      expect(screen.getByText("Out of Stock")).toBeDefined()
      expect(screen.getByRole("button", { name: /add thriller to cart/i })).toBeDefined()
    })
  })

  describe("both out of stock", () => {
    const outOfStockCoffee = { ...coffee, stockLevel: 0 }
    const outOfStockVinyl = { ...vinyl, stockLevel: 0 }

    it("shows out of stock for both items", () => {
      render(<AddPairingToCartButton coffee={outOfStockCoffee} vinyl={outOfStockVinyl} />)
      const outOfStockLabels = screen.getAllByText("Out of Stock")
      expect(outOfStockLabels).toHaveLength(2)
    })

    it("does not render any button", () => {
      render(<AddPairingToCartButton coffee={outOfStockCoffee} vinyl={outOfStockVinyl} />)
      expect(screen.queryByRole("button")).toBeNull()
    })
  })
})
