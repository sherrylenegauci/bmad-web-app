"use client"

import Link from "next/link"
import { ShoppingCart } from "lucide-react"
import { useCartStore } from "@/stores/cart-store"
import { CartItemRow } from "@/components/shared/CartItemRow"
import { formatPenceToPounds } from "@/lib/utils/currency"

export default function CartPage() {
  const items = useCartStore((s) => s.items)
  const totalPrice = useCartStore((s) => s.getTotalPrice())
  const itemCount = useCartStore((s) => s.getItemCount())

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center">
            <ShoppingCart
              className="h-16 w-16 text-muted-foreground"
              aria-hidden="true"
            />
            <h1 className="mt-6 text-2xl font-semibold tracking-tight">
              Your cart is empty
            </h1>
            <p className="mt-2 text-muted-foreground">
              Time to discover your next pairing.
            </p>
            <Link
              href="/moods"
              className="mt-8 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-foreground px-6 py-3 text-sm font-semibold text-background transition-all hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
            >
              Explore Moods
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Your Cart
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {itemCount} {itemCount === 1 ? "item" : "items"} in your cart
        </p>

        <div className="mt-8">
          {items.map((item) => (
            <CartItemRow key={item.productId} item={item} />
          ))}
        </div>

        {/* Subtotal */}
        <div className="mt-6 flex items-center justify-between border-t border-border pt-6">
          <span className="text-lg font-medium">Subtotal</span>
          <span className="text-lg font-semibold" aria-label={`Subtotal ${formatPenceToPounds(totalPrice)}`}>
            {formatPenceToPounds(totalPrice)}
          </span>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Link
            href="/products/coffee"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-border px-6 py-3 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
          >
            Continue Shopping
          </Link>
          <Link
            href="/checkout"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-foreground px-6 py-3 text-sm font-semibold text-background transition-all hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  )
}
