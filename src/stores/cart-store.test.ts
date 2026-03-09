// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from "vitest";
import { useCartStore } from "./cart-store";

const mockCoffee = {
  productId: "coffee-1",
  productType: "coffee" as const,
  productName: "Ethiopian Yirgacheffe",
  quantity: 1,
  unitPrice: 1499,
  slug: "ethiopian-yirgacheffe",
};

const mockVinyl = {
  productId: "vinyl-1",
  productType: "vinyl" as const,
  productName: "Kind of Blue",
  quantity: 1,
  unitPrice: 2999,
  slug: "kind-of-blue",
};

describe("cart-store", () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] });
  });

  describe("addItem", () => {
    it("adds a new item to empty cart", () => {
      useCartStore.getState().addItem(mockCoffee);
      const { items } = useCartStore.getState();
      expect(items).toHaveLength(1);
      expect(items[0]).toEqual(mockCoffee);
    });

    it("adds multiple different items", () => {
      useCartStore.getState().addItem(mockCoffee);
      useCartStore.getState().addItem(mockVinyl);
      expect(useCartStore.getState().items).toHaveLength(2);
    });

    it("increments quantity when adding existing product", () => {
      useCartStore.getState().addItem(mockCoffee);
      useCartStore.getState().addItem({ ...mockCoffee, quantity: 2 });
      const { items } = useCartStore.getState();
      expect(items).toHaveLength(1);
      expect(items[0].quantity).toBe(3);
    });

    it("does not merge items with different productIds", () => {
      useCartStore.getState().addItem(mockCoffee);
      useCartStore.getState().addItem(mockVinyl);
      expect(useCartStore.getState().items).toHaveLength(2);
      expect(useCartStore.getState().items[0].quantity).toBe(1);
      expect(useCartStore.getState().items[1].quantity).toBe(1);
    });
  });

  describe("removeItem", () => {
    it("removes an item by productId", () => {
      useCartStore.getState().addItem(mockCoffee);
      useCartStore.getState().addItem(mockVinyl);
      useCartStore.getState().removeItem("coffee-1");
      const { items } = useCartStore.getState();
      expect(items).toHaveLength(1);
      expect(items[0].productId).toBe("vinyl-1");
    });

    it("does nothing when removing non-existent item", () => {
      useCartStore.getState().addItem(mockCoffee);
      useCartStore.getState().removeItem("non-existent");
      expect(useCartStore.getState().items).toHaveLength(1);
    });
  });

  describe("updateQuantity", () => {
    it("updates quantity to a specific value", () => {
      useCartStore.getState().addItem(mockCoffee);
      useCartStore.getState().updateQuantity("coffee-1", 5);
      expect(useCartStore.getState().items[0].quantity).toBe(5);
    });

    it("removes item when quantity is less than 1", () => {
      useCartStore.getState().addItem(mockCoffee);
      useCartStore.getState().updateQuantity("coffee-1", 0);
      expect(useCartStore.getState().items).toHaveLength(0);
    });

    it("does not affect other items", () => {
      useCartStore.getState().addItem(mockCoffee);
      useCartStore.getState().addItem(mockVinyl);
      useCartStore.getState().updateQuantity("coffee-1", 3);
      expect(useCartStore.getState().items[0].quantity).toBe(3);
      expect(useCartStore.getState().items[1].quantity).toBe(1);
    });
  });

  describe("clearCart", () => {
    it("removes all items", () => {
      useCartStore.getState().addItem(mockCoffee);
      useCartStore.getState().addItem(mockVinyl);
      useCartStore.getState().clearCart();
      expect(useCartStore.getState().items).toHaveLength(0);
    });

    it("works on already empty cart", () => {
      useCartStore.getState().clearCart();
      expect(useCartStore.getState().items).toHaveLength(0);
    });
  });

  describe("getItemCount", () => {
    it("returns 0 for empty cart", () => {
      expect(useCartStore.getState().getItemCount()).toBe(0);
    });

    it("returns total quantity of all items", () => {
      useCartStore.getState().addItem(mockCoffee);
      useCartStore.getState().addItem({ ...mockVinyl, quantity: 3 });
      expect(useCartStore.getState().getItemCount()).toBe(4);
    });
  });

  describe("getTotalPrice", () => {
    it("returns 0 for empty cart", () => {
      expect(useCartStore.getState().getTotalPrice()).toBe(0);
    });

    it("returns total price of all items", () => {
      useCartStore.getState().addItem(mockCoffee); // 1499
      useCartStore.getState().addItem({ ...mockVinyl, quantity: 2 }); // 2999 * 2
      expect(useCartStore.getState().getTotalPrice()).toBe(1499 + 2999 * 2);
    });
  });
});
