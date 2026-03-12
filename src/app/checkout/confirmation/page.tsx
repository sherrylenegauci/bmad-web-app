import { redirect } from "next/navigation"
import Link from "next/link"
import { CircleCheck } from "lucide-react"
import { db } from "@/lib/db"
import { orders, order_items } from "@/lib/db/schema/orders"
import { eq } from "drizzle-orm"
import { getCurrentUser } from "@/lib/auth/session"
import { PriceDisplay } from "@/components/shared/PriceDisplay"
import { PostCheckoutRegistration } from "@/components/checkout/PostCheckoutRegistration"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface ConfirmationPageProps {
  searchParams: Promise<{ orderId?: string }>
}

export default async function ConfirmationPage({ searchParams }: ConfirmationPageProps) {
  const { orderId } = await searchParams

  if (!orderId) {
    redirect("/")
  }

  const [order] = await db
    .select({
      id: orders.id,
      order_number: orders.order_number,
      status: orders.status,
      total: orders.total,
      shipping_address: orders.shipping_address,
      created_at: orders.created_at,
      user_id: orders.user_id,
    })
    .from(orders)
    .where(eq(orders.id, orderId))

  if (!order) {
    redirect("/")
  }

  const items = await db
    .select({
      id: order_items.id,
      product_name: order_items.product_name,
      quantity: order_items.quantity,
      unit_price: order_items.unit_price,
    })
    .from(order_items)
    .where(eq(order_items.order_id, orderId))

  const user = await getCurrentUser()
  const isLoggedIn = !!user

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <div className="mb-8 text-center" role="status" aria-live="polite">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <CircleCheck className="h-10 w-10 text-green-600" />
        </div>
        <h1 className="text-3xl font-semibold tracking-tight">
          Order confirmed!
        </h1>
        <p className="mt-2 font-body text-muted-foreground">
          Thank you for your order. We&apos;ll start preparing it right away.
        </p>
        <p className="mt-1 font-body text-sm text-muted-foreground">
          Order number: <span className="font-medium text-foreground">{order.order_number}</span>
        </p>
      </div>

      <Card className="mb-6 shadow-[var(--shadow-elevated)]">
        <CardHeader className="space-y-1.5">
          <CardTitle className="text-xl tracking-tight">Order Details</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="mb-4 flex flex-col gap-2 font-body text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Order number</dt>
              <dd className="font-medium" data-testid="order-id">{order.order_number}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Status</dt>
              <dd className="font-medium capitalize">{order.status}</dd>
            </div>
          </dl>

          <div className="border-t pt-4">
            <h2 className="mb-3 text-sm font-semibold">Items</h2>
            <table className="w-full font-body text-sm" aria-label="Order items">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-2 font-medium">Item</th>
                  <th className="pb-2 text-center font-medium">Qty</th>
                  <th className="pb-2 text-right font-medium">Price</th>
                  <th className="pb-2 text-right font-medium">Total</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="border-b last:border-0">
                    <td className="py-2">{item.product_name}</td>
                    <td className="py-2 text-center">{item.quantity}</td>
                    <td className="py-2 text-right">
                      <PriceDisplay pence={item.unit_price} />
                    </td>
                    <td className="py-2 text-right">
                      <PriceDisplay pence={item.unit_price * item.quantity} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex justify-between border-t pt-4 font-body text-sm">
            <span className="font-semibold">Order total</span>
            <PriceDisplay pence={order.total} className="text-base" />
          </div>

          {order.shipping_address && (
            <div className="mt-4 border-t pt-4">
              <h2 className="mb-1 text-sm font-semibold">Delivery address</h2>
              <p className="font-body text-sm text-muted-foreground">{order.shipping_address}</p>
            </div>
          )}

          <div className="mt-4 border-t pt-4">
            <h2 className="mb-1 text-sm font-semibold">Estimated delivery</h2>
            <p className="font-body text-sm text-muted-foreground">3-5 business days</p>
          </div>
        </CardContent>
      </Card>

      {!isLoggedIn && (
        <PostCheckoutRegistration
          orderId={order.id}
          guestEmail={null}
        />
      )}

      {isLoggedIn && (
        <div className="mb-6 text-center">
          <Link
            href="/account/orders"
            className="font-body text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            View all orders
          </Link>
        </div>
      )}

      <div className="text-center">
        <Button size="lg" nativeButton={false} render={<Link href="/moods" />}>
          Continue Shopping
        </Button>
      </div>
    </div>
  )
}
