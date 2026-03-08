"use client"

import { Minus, Plus, Trash2 } from "lucide-react"
import { useCartStore, type CartItem } from "@/stores/cart-store"
import { formatPenceToPounds } from "@/lib/utils/currency"

interface CartItemRowProps {
  item: CartItem
}

export function CartItemRow({ item }: CartItemRowProps) {
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const removeItem = useCartStore((s) => s.removeItem)

  const lineTotal = item.unitPrice * item.quantity

  return (
    <div
      className="flex items-center gap-4 border-b border-border py-4"
      role="group"
      aria-label={`${item.productName}, quantity ${item.quantity}`}
    >
      <div className="flex-1 min-w-0">
        <h3 className="font-medium truncate">{item.productName}</h3>
        <p className="text-sm text-muted-foreground capitalize">
          {item.productType}
        </p>
        <p className="text-sm text-muted-foreground" aria-label={`Unit price ${formatPenceToPounds(item.unitPrice)}`}>
          {formatPenceToPounds(item.unitPrice)} each
        </p>
      </div>

      {/* Quantity controls */}
      <div className="flex items-center gap-1">
        <button
          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
          disabled={item.quantity <= 1}
          aria-label={`Decrease quantity of ${item.productName}`}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Minus className="h-4 w-4" aria-hidden="true" />
        </button>
        <span
          className="min-w-[40px] text-center text-sm font-medium"
          aria-label={`Quantity: ${item.quantity}`}
        >
          {item.quantity}
        </span>
        <button
          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
          aria-label={`Increase quantity of ${item.productName}`}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Line total */}
      <div className="w-24 text-right">
        <span className="font-semibold" aria-label={`Line total ${formatPenceToPounds(lineTotal)}`}>
          {formatPenceToPounds(lineTotal)}
        </span>
      </div>

      {/* Remove button */}
      <button
        onClick={() => removeItem(item.productId)}
        aria-label={`Remove ${item.productName} from cart`}
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
      >
        <Trash2 className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  )
}
