"use client"

import { useState, useCallback } from "react"
import { ShoppingCart, Check } from "lucide-react"
import { useCartStore } from "@/stores/cart-store"
import { useToastStore } from "@/stores/toast-store"

interface PairingProduct {
  productId: string
  productType: "coffee" | "vinyl"
  productName: string
  unitPrice: number
  slug: string
  stockLevel: number
}

interface AddPairingToCartButtonProps {
  coffee: PairingProduct
  vinyl: PairingProduct
}

export function AddPairingToCartButton({ coffee, vinyl }: AddPairingToCartButtonProps) {
  const [state, setState] = useState<"default" | "success">("default")
  const addItem = useCartStore((s) => s.addItem)
  const showToast = useToastStore((s) => s.showToast)

  const coffeeInStock = coffee.stockLevel > 0
  const vinylInStock = vinyl.stockLevel > 0
  const bothInStock = coffeeInStock && vinylInStock
  const bothOutOfStock = !coffeeInStock && !vinylInStock

  const handleAddBoth = useCallback(() => {
    addItem({ productId: coffee.productId, productType: coffee.productType, productName: coffee.productName, quantity: 1, unitPrice: coffee.unitPrice, slug: coffee.slug })
    addItem({ productId: vinyl.productId, productType: vinyl.productType, productName: vinyl.productName, quantity: 1, unitPrice: vinyl.unitPrice, slug: vinyl.slug })
    setState("success")
    showToast(`Pairing added to cart: ${coffee.productName} + ${vinyl.productName}`)
    setTimeout(() => setState("default"), 1500)
  }, [addItem, showToast, coffee, vinyl])

  const availableItem = coffeeInStock ? coffee : vinyl

  const handleAddSingle = useCallback(() => {
    addItem({ productId: availableItem.productId, productType: availableItem.productType, productName: availableItem.productName, quantity: 1, unitPrice: availableItem.unitPrice, slug: availableItem.slug })
    setState("success")
    showToast(`${availableItem.productName} added to cart`)
    setTimeout(() => setState("default"), 1500)
  }, [addItem, showToast, availableItem])

  if (bothOutOfStock) {
    return (
      <div className="flex flex-col gap-2">
        <p className="text-sm text-muted-foreground">{coffee.productName} — <span className="font-medium text-destructive">Out of Stock</span></p>
        <p className="text-sm text-muted-foreground">{vinyl.productName} — <span className="font-medium text-destructive">Out of Stock</span></p>
      </div>
    )
  }

  if (bothInStock) {
    return (
      <button
        onClick={handleAddBoth}
        aria-label={`Add pairing to cart: ${coffee.productName} and ${vinyl.productName}`}
        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-foreground px-6 py-3 text-sm font-semibold text-background transition-all hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
      >
        {state === "success" ? (
          <>
            <Check className="h-5 w-5" aria-hidden="true" />
            Pairing Added
          </>
        ) : (
          <>
            <ShoppingCart className="h-5 w-5" aria-hidden="true" />
            Add Pairing to Cart
          </>
        )}
      </button>
    )
  }

  // One item out of stock
  const unavailable = coffeeInStock ? vinyl : coffee

  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm text-muted-foreground">{unavailable.productName} — <span className="font-medium text-destructive">Out of Stock</span></p>
      <button
        onClick={handleAddSingle}
        aria-label={`Add ${availableItem.productName} to cart`}
        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-foreground px-6 py-3 text-sm font-semibold text-background transition-all hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
      >
        {state === "success" ? (
          <>
            <Check className="h-5 w-5" aria-hidden="true" />
            Added
          </>
        ) : (
          <>
            <ShoppingCart className="h-5 w-5" aria-hidden="true" />
            Add {availableItem.productName} to Cart
          </>
        )}
      </button>
    </div>
  )
}
