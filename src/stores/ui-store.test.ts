import { describe, it, expect, beforeEach } from "vitest";
import { useUIStore } from "./ui-store";

describe("ui-store", () => {
  beforeEach(() => {
    useUIStore.setState({ isCartOpen: false, isMobileMenuOpen: false });
  });

  describe("setCartOpen", () => {
    it("opens cart", () => {
      useUIStore.getState().setCartOpen(true);
      expect(useUIStore.getState().isCartOpen).toBe(true);
    });

    it("closes cart", () => {
      useUIStore.getState().setCartOpen(true);
      useUIStore.getState().setCartOpen(false);
      expect(useUIStore.getState().isCartOpen).toBe(false);
    });
  });

  describe("setMobileMenuOpen", () => {
    it("opens mobile menu", () => {
      useUIStore.getState().setMobileMenuOpen(true);
      expect(useUIStore.getState().isMobileMenuOpen).toBe(true);
    });

    it("closes mobile menu", () => {
      useUIStore.getState().setMobileMenuOpen(true);
      useUIStore.getState().setMobileMenuOpen(false);
      expect(useUIStore.getState().isMobileMenuOpen).toBe(false);
    });
  });

  it("defaults to all closed", () => {
    const state = useUIStore.getState();
    expect(state.isCartOpen).toBe(false);
    expect(state.isMobileMenuOpen).toBe(false);
  });
});
