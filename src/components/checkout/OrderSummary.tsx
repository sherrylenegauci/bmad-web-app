"use client"

interface OrderSummaryItem {
  productId: string
  productName: string
  quantity: number
  unitPrice: number
}

interface OrderSummaryProps {
  items: OrderSummaryItem[]
}

function formatPrice(pence: number): string {
  return `\u00A3${(pence / 100).toFixed(2)}`
}

export function OrderSummary({ items }: OrderSummaryProps) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  )
  const shipping = 0 // Free shipping
  const total = subtotal + shipping

  return (
    <div className="rounded-lg border bg-card p-6">
      <h2 className="mb-4 text-lg font-semibold">Order Summary</h2>
      <ul className="space-y-3" aria-label="Cart items">
        {items.map((item) => (
          <li
            key={item.productId}
            className="flex items-start justify-between text-sm"
          >
            <div>
              <p className="font-medium">{item.productName}</p>
              <p className="text-muted-foreground">Qty: {item.quantity}</p>
            </div>
            <p className="font-medium">
              {formatPrice(item.unitPrice * item.quantity)}
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-4 space-y-2 border-t pt-4 text-sm" aria-label="Order totals">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping</span>
          <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
        </div>
        <div className="flex justify-between border-t pt-2 text-base font-semibold">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </div>
      </div>
    </div>
  )
}
