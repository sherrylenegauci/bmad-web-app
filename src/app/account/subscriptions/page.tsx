import { getCurrentUser } from "@/lib/auth/session"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import { subscriptions } from "@/lib/db/schema/subscriptions"
import { eq, desc } from "drizzle-orm"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { SubscriptionPlanSelector } from "@/components/subscriptions/SubscriptionPlanSelector"
import { SubscriptionManagement } from "@/components/subscriptions/SubscriptionManagement"
import { getPlanById } from "@/lib/subscriptions/plans"

export default async function SubscriptionsPage() {
  const user = await getCurrentUser()
  if (!user?.id) redirect("/login")

  // Get the user's most recent subscription (if any)
  const [subscription] = await db
    .select({
      id: subscriptions.id,
      plan: subscriptions.plan,
      status: subscriptions.status,
      price: subscriptions.price,
      nextDeliveryAt: subscriptions.next_delivery_at,
      createdAt: subscriptions.created_at,
      updatedAt: subscriptions.updated_at,
    })
    .from(subscriptions)
    .where(eq(subscriptions.user_id, user.id))
    .orderBy(desc(subscriptions.created_at))
    .limit(1)

  const hasActiveSubscription = subscription?.status === "active" || subscription?.status === "paused"
  const plan = subscription ? getPlanById(subscription.plan) : null

  return (
    <div className="flex flex-col gap-8">
      <div>
        <Link
          href="/account"
          className="font-body text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          &larr; Back to account
        </Link>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">Coffee Subscriptions</h1>
        <p className="mt-1 font-body text-sm text-muted-foreground">
          Never run out of your morning ritual.
        </p>
      </div>

      {/* Plan Selector — show if no active/paused subscription */}
      {!hasActiveSubscription && (
        <Card className="shadow-[var(--shadow-elevated)]">
          <CardHeader className="space-y-1.5">
            <CardTitle className="text-xl tracking-tight">Choose Your Plan</CardTitle>
            <CardDescription className="font-body text-sm">
              Select the perfect subscription for your coffee habits.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SubscriptionPlanSelector
              hasActiveSubscription={false}
              currentPlan={undefined}
            />
          </CardContent>
        </Card>
      )}

      {/* Subscription Management — show if has subscription */}
      {subscription && (
        <Card className="shadow-[var(--shadow-elevated)]">
          <CardHeader className="space-y-1.5">
            <CardTitle className="text-xl tracking-tight">
              {hasActiveSubscription ? "Your Subscription" : "Past Subscription"}
            </CardTitle>
            <CardDescription className="font-body text-sm">
              {hasActiveSubscription
                ? "Manage your coffee subscription."
                : "Your subscription has ended. Subscribe again to restart deliveries."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SubscriptionManagement
              subscription={{
                id: subscription.id,
                plan: subscription.plan,
                status: subscription.status,
                price: subscription.price,
                nextDeliveryAt: subscription.nextDeliveryAt?.toISOString() ?? null,
                createdAt: subscription.createdAt.toISOString(),
                updatedAt: subscription.updatedAt.toISOString(),
              }}
            />
          </CardContent>
        </Card>
      )}

      {/* Empty state for no subscription at all */}
      {!subscription && (
        <Card className="shadow-[var(--shadow-elevated)]">
          <CardContent className="py-10 text-center">
            <p className="text-muted-foreground">
              No subscription yet. Choose a plan above to get started!
            </p>
            <Link
              href="/moods"
              className="mt-3 inline-block text-sm font-medium text-primary transition-colors hover:text-primary/80"
            >
              Browse our coffee pairings for inspiration →
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
