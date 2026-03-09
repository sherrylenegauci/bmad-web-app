"use server"

import { db } from "@/lib/db"
import { subscriptions } from "@/lib/db/schema/subscriptions"
import { getCurrentUser } from "@/lib/auth/session"
import { subscribeSchema, changePlanSchema } from "@/lib/validators/subscriptions"
import { getPlanById } from "@/lib/subscriptions/plans"
import { eq, and } from "drizzle-orm"
import { revalidatePath } from "next/cache"

export async function subscribe(input: unknown) {
  const user = await getCurrentUser()
  if (!user?.id) {
    return { success: false as const, error: { code: "UNAUTHENTICATED", message: "Please log in to subscribe." } }
  }

  const parsed = subscribeSchema.safeParse(input)
  if (!parsed.success) {
    return { success: false as const, error: { code: "VALIDATION_ERROR", message: parsed.error.issues[0].message } }
  }

  // Check for existing active/paused subscription
  const [existing] = await db
    .select({ id: subscriptions.id, status: subscriptions.status })
    .from(subscriptions)
    .where(and(eq(subscriptions.user_id, user.id), eq(subscriptions.status, "active")))

  if (existing) {
    return { success: false as const, error: { code: "ALREADY_SUBSCRIBED", message: "You already have an active subscription. Manage it from your account." } }
  }

  const plan = getPlanById(parsed.data.plan)
  if (!plan) {
    return { success: false as const, error: { code: "VALIDATION_ERROR", message: "Invalid plan selected." } }
  }

  const nextDelivery = new Date()
  nextDelivery.setDate(nextDelivery.getDate() + 14)

  const [newSub] = await db
    .insert(subscriptions)
    .values({
      user_id: user.id,
      plan: parsed.data.plan,
      status: "active",
      price: plan.price,
      next_delivery_at: nextDelivery,
    })
    .returning({ id: subscriptions.id })

  revalidatePath("/account/subscriptions")

  return {
    success: true as const,
    data: {
      subscriptionId: newSub.id,
      plan: plan.name,
      price: plan.price,
      nextDelivery: nextDelivery.toISOString(),
    },
  }
}

export async function pauseSubscription() {
  const user = await getCurrentUser()
  if (!user?.id) {
    return { success: false as const, error: { code: "UNAUTHENTICATED", message: "Please log in." } }
  }

  const [sub] = await db
    .select({ id: subscriptions.id, status: subscriptions.status })
    .from(subscriptions)
    .where(and(eq(subscriptions.user_id, user.id), eq(subscriptions.status, "active")))

  if (!sub) {
    return { success: false as const, error: { code: "NOT_FOUND", message: "No active subscription found." } }
  }

  await db
    .update(subscriptions)
    .set({ status: "paused", next_delivery_at: null, updated_at: new Date() })
    .where(eq(subscriptions.id, sub.id))

  revalidatePath("/account/subscriptions")
  return { success: true as const }
}

export async function resumeSubscription() {
  const user = await getCurrentUser()
  if (!user?.id) {
    return { success: false as const, error: { code: "UNAUTHENTICATED", message: "Please log in." } }
  }

  const [sub] = await db
    .select({ id: subscriptions.id, status: subscriptions.status })
    .from(subscriptions)
    .where(and(eq(subscriptions.user_id, user.id), eq(subscriptions.status, "paused")))

  if (!sub) {
    return { success: false as const, error: { code: "NOT_FOUND", message: "No paused subscription found." } }
  }

  const nextDelivery = new Date()
  nextDelivery.setDate(nextDelivery.getDate() + 14)

  await db
    .update(subscriptions)
    .set({ status: "active", next_delivery_at: nextDelivery, updated_at: new Date() })
    .where(eq(subscriptions.id, sub.id))

  revalidatePath("/account/subscriptions")
  return { success: true as const }
}

export async function cancelSubscription() {
  const user = await getCurrentUser()
  if (!user?.id) {
    return { success: false as const, error: { code: "UNAUTHENTICATED", message: "Please log in." } }
  }

  const [sub] = await db
    .select({ id: subscriptions.id, status: subscriptions.status })
    .from(subscriptions)
    .where(eq(subscriptions.user_id, user.id))

  if (!sub || sub.status === "cancelled") {
    return { success: false as const, error: { code: "NOT_FOUND", message: "No active or paused subscription found." } }
  }

  await db
    .update(subscriptions)
    .set({ status: "cancelled", next_delivery_at: null, updated_at: new Date() })
    .where(eq(subscriptions.id, sub.id))

  revalidatePath("/account/subscriptions")
  return { success: true as const }
}

export async function changePlan(input: unknown) {
  const user = await getCurrentUser()
  if (!user?.id) {
    return { success: false as const, error: { code: "UNAUTHENTICATED", message: "Please log in." } }
  }

  const parsed = changePlanSchema.safeParse(input)
  if (!parsed.success) {
    return { success: false as const, error: { code: "VALIDATION_ERROR", message: parsed.error.issues[0].message } }
  }

  const plan = getPlanById(parsed.data.plan)
  if (!plan) {
    return { success: false as const, error: { code: "VALIDATION_ERROR", message: "Invalid plan selected." } }
  }

  const [sub] = await db
    .select({ id: subscriptions.id, status: subscriptions.status, plan: subscriptions.plan })
    .from(subscriptions)
    .where(and(eq(subscriptions.user_id, user.id), eq(subscriptions.status, "active")))

  if (!sub) {
    return { success: false as const, error: { code: "NOT_FOUND", message: "No active subscription found." } }
  }

  if (sub.plan === parsed.data.plan) {
    return { success: false as const, error: { code: "SAME_PLAN", message: "You are already on this plan." } }
  }

  await db
    .update(subscriptions)
    .set({ plan: parsed.data.plan, price: plan.price, updated_at: new Date() })
    .where(eq(subscriptions.id, sub.id))

  revalidatePath("/account/subscriptions")
  return { success: true as const, data: { plan: plan.name, price: plan.price } }
}
