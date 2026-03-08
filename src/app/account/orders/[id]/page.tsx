import { getCurrentUser } from "@/lib/auth/session"
import { redirect, notFound } from "next/navigation"
import { db } from "@/lib/db"
import { orders, order_items } from "@/lib/db/schema/orders"
import { eq, and } from "drizzle-orm"
import Link from "next/link"
import { formatOrderDate } from "@/lib/utils/dates"
import { formatPenceToPounds } from "@/lib/utils/currency"
import { OrderStatusBadge } from "@/components/shared/OrderStatusBadge"
import { PriceDisplay } from "@/components/shared/PriceDisplay"
import type { OrderStatus } from "@/components/shared/OrderStatusBadge"

interface OrderDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function OrderDetailPage({ params }: OrderDetailPageProps) {
  const { id } = await params
  const sessionUser = await getCurrentUser()
  if (!sessionUser?.id) redirect("/login")

  // Fetch order and verify it belongs to the current user
  const [order] = await db
    .select()
    .from(orders)
    .where(and(eq(orders.id, id), eq(orders.user_id, sessionUser.id)))

  if (!order) notFound()

  // Fetch order items
  const items = await db
    .select()
    .from(order_items)
    .where(eq(order_items.order_id, order.id))

  const orderNumber = order.id.slice(0, 8).toUpperCase()

  return (
    <div className="flex flex-col gap-8">
      <div>
        <nav className="font-body text-sm text-muted-foreground" aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5">
            <li>
              <Link href="/" className="transition-colors hover:text-foreground">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/account" className="transition-colors hover:text-foreground">Account</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/account/orders" className="transition-colors hover:text-foreground">Orders</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-medium text-foreground">{orderNumber}</li>
          </ol>
        </nav>
        <div className="mt-3 flex items-center gap-3">
          <h1 className="text-3xl font-semibold tracking-tight">
            Order {orderNumber}
          </h1>
          <OrderStatusBadge status={order.status as OrderStatus} />
        </div>
        <p className="mt-1 font-body text-sm text-muted-foreground">
          Placed on{" "}
          <time dateTime={order.created_at.toISOString()}>
            {formatOrderDate(order.created_at)}
          </time>
        </p>
      </div>

      {/* Order Items */}
      <section aria-labelledby="items-heading">
        <h2 id="items-heading" className="text-lg font-semibold tracking-tight">
          Items
        </h2>
        <div className="mt-3 divide-y rounded-xl border">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-4"
            >
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-medium">{item.product_name}</span>
                <span className="font-body text-xs text-muted-foreground capitalize">
                  {item.product_type} &middot; Qty: {item.quantity}
                </span>
              </div>
              <PriceDisplay pence={item.unit_price * item.quantity} className="text-sm" />
            </div>
          ))}
          <div className="flex items-center justify-between bg-muted/50 p-4">
            <span className="text-sm font-semibold">Total</span>
            <PriceDisplay pence={order.total} className="text-sm" />
          </div>
        </div>
      </section>

      {/* Delivery Address */}
      {order.shipping_address && (
        <section aria-labelledby="address-heading">
          <h2 id="address-heading" className="text-lg font-semibold tracking-tight">
            Delivery Address
          </h2>
          <p className="mt-2 whitespace-pre-line rounded-xl border p-4 font-body text-sm text-muted-foreground">
            {order.shipping_address}
          </p>
        </section>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <Link
          href="/account/orders"
          className="inline-flex items-center rounded-md border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
        >
          &larr; Back to Orders
        </Link>
        <Link
          href="/moods"
          className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Browse Similar Pairings
        </Link>
      </div>
    </div>
  )
}
