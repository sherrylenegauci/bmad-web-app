"use client"

import { useState, useTransition } from "react"
import { pauseSubscription, resumeSubscription, cancelSubscription, changePlan } from "@/app/actions/subscriptions"
import { SubscriptionStatusBadge, type SubscriptionStatus } from "@/components/shared/SubscriptionStatusBadge"
import { SUBSCRIPTION_PLANS } from "@/lib/subscriptions/plans"
import { formatPenceToPounds } from "@/lib/utils/currency"
import { formatOrderDate } from "@/lib/utils/dates"
import { Button } from "@/components/ui/button"
import { showToast } from "@/stores/toast-store"

interface SubscriptionData {
  id: string
  plan: string
  status: SubscriptionStatus
  price: number
  nextDeliveryAt: string | null
  createdAt: string
  updatedAt: string
}

interface SubscriptionManagementProps {
  subscription: SubscriptionData
}

export function SubscriptionManagement({ subscription }: SubscriptionManagementProps) {
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const [showChangePlan, setShowChangePlan] = useState(false)
  const [showCancelConfirm, setShowCancelConfirm] = useState(false)

  const plan = SUBSCRIPTION_PLANS.find((p) => p.id === subscription.plan)

  function handlePause() {
    startTransition(async () => {
      setError(null)
      const result = await pauseSubscription()
      if (result.success) {
        showToast("Subscription paused", "success")
      } else {
        setError(result.error.message)
        showToast(result.error.message, "error")
      }
    })
  }

  function handleResume() {
    startTransition(async () => {
      setError(null)
      const result = await resumeSubscription()
      if (result.success) {
        showToast("Subscription resumed", "success")
      } else {
        setError(result.error.message)
        showToast(result.error.message, "error")
      }
    })
  }

  function handleCancel() {
    startTransition(async () => {
      setError(null)
      const result = await cancelSubscription()
      if (result.success) {
        showToast("Subscription cancelled", "success")
      } else {
        setError(result.error.message)
        showToast(result.error.message, "error")
      }
      setShowCancelConfirm(false)
    })
  }

  function handleChangePlan(newPlan: string) {
    startTransition(async () => {
      setError(null)
      const result = await changePlan({ plan: newPlan })
      if (result.success) {
        showToast("Plan updated", "success")
        setShowChangePlan(false)
      } else {
        setError(result.error.message)
        showToast(result.error.message, "error")
      }
    })
  }

  return (
    <div className="space-y-6">
      {/* Status Overview */}
      <div className="rounded-lg border p-5">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold">{plan?.name ?? subscription.plan} Plan</h3>
            <p className="mt-0.5 text-sm text-muted-foreground">{plan?.frequency ?? ""}</p>
          </div>
          <SubscriptionStatusBadge status={subscription.status} />
        </div>

        <div className="mt-4 flex flex-col gap-2 text-sm">
          <p>
            <span className="text-muted-foreground">Price:</span>{" "}
            <span className="font-medium">{formatPenceToPounds(subscription.price)}/month</span>
          </p>
          {subscription.status === "active" && subscription.nextDeliveryAt && (
            <p>
              <span className="text-muted-foreground">Next delivery:</span>{" "}
              <span className="font-medium">
                <time dateTime={subscription.nextDeliveryAt}>
                  {formatOrderDate(subscription.nextDeliveryAt)}
                </time>
              </span>
            </p>
          )}
          {subscription.status === "paused" && (
            <p className="text-amber-600 dark:text-amber-400">
              Your subscription is paused. No deliveries are scheduled.
            </p>
          )}
          {subscription.status === "cancelled" && (
            <p className="text-muted-foreground">
              Cancelled on{" "}
              <time dateTime={subscription.updatedAt}>
                {formatOrderDate(subscription.updatedAt)}
              </time>
            </p>
          )}
          <p className="text-xs text-muted-foreground">
            Subscribed since{" "}
            <time dateTime={subscription.createdAt}>
              {formatOrderDate(subscription.createdAt)}
            </time>
          </p>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive" role="alert">
          {error}
        </div>
      )}

      {/* Actions */}
      {subscription.status === "active" && (
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" onClick={handlePause} disabled={isPending}>
            {isPending ? "Processing..." : "Pause Subscription"}
          </Button>
          <Button variant="outline" onClick={() => setShowChangePlan(!showChangePlan)} disabled={isPending}>
            Change Plan
          </Button>
          <Button variant="outline" className="text-destructive hover:text-destructive" onClick={() => setShowCancelConfirm(true)} disabled={isPending}>
            Cancel Subscription
          </Button>
        </div>
      )}

      {subscription.status === "paused" && (
        <div className="flex flex-wrap gap-3">
          <Button onClick={handleResume} disabled={isPending}>
            {isPending ? "Processing..." : "Resume Subscription"}
          </Button>
          <Button variant="outline" className="text-destructive hover:text-destructive" onClick={() => setShowCancelConfirm(true)} disabled={isPending}>
            Cancel Subscription
          </Button>
        </div>
      )}

      {subscription.status === "cancelled" && (
        <p className="text-sm text-muted-foreground">
          Your subscription has been cancelled. You can subscribe again from the plans above.
        </p>
      )}

      {/* Change Plan */}
      {showChangePlan && (
        <div className="rounded-lg border p-5">
          <h4 className="mb-3 font-semibold">Select a new plan</h4>
          <div className="grid gap-3 sm:grid-cols-3">
            {SUBSCRIPTION_PLANS.filter((p) => p.id !== subscription.plan).map((p) => (
              <button
                key={p.id}
                onClick={() => handleChangePlan(p.id)}
                disabled={isPending}
                className="rounded-lg border p-4 text-left transition-colors hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 disabled:opacity-50"
              >
                <span className="font-semibold">{p.name}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{p.frequency}</span>
                <span className="mt-2 block font-bold">{formatPenceToPounds(p.price)}/mo</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Cancel Confirmation */}
      {showCancelConfirm && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-5" role="alert">
          <h4 className="font-semibold text-destructive">Are you sure?</h4>
          <p className="mt-1 text-sm text-muted-foreground">
            You will lose access to your subscription immediately. You can always resubscribe later.
          </p>
          <div className="mt-4 flex gap-3">
            <Button variant="outline" size="sm" onClick={() => setShowCancelConfirm(false)} disabled={isPending}>
              Keep Subscription
            </Button>
            <Button variant="destructive" size="sm" onClick={handleCancel} disabled={isPending}>
              {isPending ? "Cancelling..." : "Yes, Cancel"}
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
