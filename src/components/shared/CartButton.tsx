"use client"

import { useState, useCallback } from "react"
import { ShoppingCart, Check } from "lucide-react"
import { useCartStore } from "@/stores/cart-store"
import { useToastStore } from "@/stores/toast-store"

interface CartButtonProps {
  productId: string
  productType: "coffee" | "vinyl"
  productName: string
  unitPrice: number
  slug: string
  stockLevel: number
}

export function CartButton({
  productId,
  productType,
  productName,
  unitPrice,
  slug,
  stockLevel,
}: CartButtonProps) {
  const [state, setState] = useState<"default" | "success">("default")
  const addItem = useCartStore((s) => s.addItem)
  const removeItem = useCartStore((s) => s.removeItem)
  const showToast = useToastStore((s) => s.showToast)

  const isOutOfStock = stockLevel === 0

  const handleClick = useCallback(() => {
    if (isOutOfStock) return

    addItem({
      productId,
      productType,
      productName,
      quantity: 1,
      unitPrice,
      slug,
    })

    setState("success")

    showToast(`${productName} added to cart`, () => {
      removeItem(productId)
    })

    setTimeout(() => {
      setState("default")
    }, 1500)
  }, [
    isOutOfStock,
    addItem,
    removeItem,
    showToast,
    productId,
    productType,
    productName,
    unitPrice,
    slug,
  ])

  return (
    <button
      onClick={handleClick}
      disabled={isOutOfStock}
      aria-label={
        isOutOfStock ? "Out of Stock" : `Add ${productName} to cart`
      }
      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-foreground px-6 py-3 text-sm font-semibold text-background transition-all hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {isOutOfStock ? (
        "Out of Stock"
      ) : state === "success" ? (
        <>
          <Check className="h-5 w-5" aria-hidden="true" />
          Added
        </>
      ) : (
        <>
          <ShoppingCart className="h-5 w-5" aria-hidden="true" />
          Add to Cart
        </>
      )}
    </button>
  )
}
