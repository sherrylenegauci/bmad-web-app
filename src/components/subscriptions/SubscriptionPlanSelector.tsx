"use client"

import { useState, useTransition } from "react"
import { SUBSCRIPTION_PLANS, type SubscriptionPlan } from "@/lib/subscriptions/plans"
import { subscribe } from "@/app/actions/subscriptions"
import { formatPenceToPounds } from "@/lib/utils/currency"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { showToast } from "@/stores/toast-store"

interface SubscriptionPlanSelectorProps {
  hasActiveSubscription: boolean
  currentPlan?: string
}

export function SubscriptionPlanSelector({ hasActiveSubscription, currentPlan }: SubscriptionPlanSelectorProps) {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()
  const [success, setSuccess] = useState<{ plan: string; nextDelivery: string } | null>(null)
  const [error, setError] = useState<string | null>(null)

  function handleSubscribe() {
    if (!selectedPlan) return

    startTransition(async () => {
      setError(null)
      const result = await subscribe({ plan: selectedPlan })
      if (result.success) {
        setSuccess({ plan: result.data.plan, nextDelivery: result.data.nextDelivery })
        showToast("Subscription activated", "success")
      } else {
        setError(result.error.message)
        showToast(result.error.message, "error")
      }
    })
  }

  if (success) {
    const deliveryDate = new Date(success.nextDelivery).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })

    return (
      <div className="rounded-lg border border-green-200 bg-green-50 p-6 text-center dark:border-green-800 dark:bg-green-950/50">
        <Check className="mx-auto mb-3 h-10 w-10 text-green-600" aria-hidden="true" />
        <h3 className="text-lg font-semibold text-green-800 dark:text-green-200">Subscription Confirmed!</h3>
        <p className="mt-1 text-sm text-green-700 dark:text-green-300">
          You&apos;re now on the <strong>{success.plan}</strong> plan.
        </p>
        <p className="mt-1 text-sm text-green-700 dark:text-green-300">
          Your first delivery is expected on <strong>{deliveryDate}</strong>.
        </p>
      </div>
    )
  }

  if (hasActiveSubscription) {
    return (
      <div className="rounded-lg border p-6 text-center">
        <p className="text-sm text-muted-foreground">
          You already have an active subscription ({currentPlan}).
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your subscription below.
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-3" role="radiogroup" aria-label="Subscription plans">
        {SUBSCRIPTION_PLANS.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            selected={selectedPlan === plan.id}
            onSelect={() => setSelectedPlan(plan.id)}
          />
        ))}
      </div>

      {error && (
        <div className="mt-4 rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive" role="alert">
          {error}
        </div>
      )}

      <div className="mt-6">
        <Button
          onClick={handleSubscribe}
          disabled={!selectedPlan || isPending}
          size="lg"
          className="w-full sm:w-auto"
        >
          {isPending ? "Subscribing..." : "Subscribe Now"}
        </Button>
      </div>
    </div>
  )
}

function PlanCard({
  plan,
  selected,
  onSelect,
}: {
  plan: SubscriptionPlan
  selected: boolean
  onSelect: () => void
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={`flex flex-col rounded-lg border-2 p-5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 ${
        selected
          ? "border-foreground bg-foreground/5"
          : "border-border hover:border-foreground/30"
      }`}
    >
      <span className="text-lg font-semibold">{plan.name}</span>
      <span className="mt-0.5 text-sm text-muted-foreground">{plan.frequency}</span>
      <span className="mt-3 text-2xl font-bold">{formatPenceToPounds(plan.price)}</span>
      <span className="text-xs text-muted-foreground">per month</span>
      <p className="mt-3 text-sm text-muted-foreground">{plan.description}</p>
    </button>
  )
}
