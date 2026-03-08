import { getCurrentUser } from "@/lib/auth/session"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import { orders } from "@/lib/db/schema/orders"
import { eq, desc } from "drizzle-orm"
import Link from "next/link"
import { formatOrderDate } from "@/lib/utils/dates"
import { formatPenceToPounds } from "@/lib/utils/currency"
import { OrderStatusBadge } from "@/components/shared/OrderStatusBadge"
import type { OrderStatus } from "@/components/shared/OrderStatusBadge"

export default async function OrderHistoryPage() {
  const sessionUser = await getCurrentUser()
  if (!sessionUser?.id) redirect("/login")

  const userOrders = await db
    .select({
      id: orders.id,
      status: orders.status,
      total: orders.total,
      created_at: orders.created_at,
    })
    .from(orders)
    .where(eq(orders.user_id, sessionUser.id))
    .orderBy(desc(orders.created_at))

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
            <li aria-current="page" className="font-medium text-foreground">Orders</li>
          </ol>
        </nav>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">Order History</h1>
        <p className="mt-1 font-body text-sm text-muted-foreground">
          View and track your past orders
        </p>
      </div>

      {userOrders.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed p-12 text-center">
          <p className="font-body text-lg text-muted-foreground">
            No orders yet. Your first perfect morning is waiting.
          </p>
          <Link
            href="/moods"
            className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Browse Pairings
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {userOrders.map((order) => (
            <Link
              key={order.id}
              href={`/account/orders/${order.id}`}
              className="group flex items-center justify-between rounded-xl border p-4 transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              tabIndex={0}
            >
              <div className="flex flex-col gap-1">
                <span className="text-sm font-medium">
                  Order {order.id.slice(0, 8).toUpperCase()}
                </span>
                <time
                  dateTime={order.created_at.toISOString()}
                  className="font-body text-xs text-muted-foreground"
                >
                  {formatOrderDate(order.created_at)}
                </time>
              </div>
              <div className="flex items-center gap-3">
                <OrderStatusBadge status={order.status as OrderStatus} />
                <span className="text-sm font-semibold">
                  {formatPenceToPounds(order.total)}
                </span>
                <span
                  className="text-muted-foreground transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  &rsaquo;
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
