"use server"

import { registerSchema } from "@/lib/validators/auth"
import { db } from "@/lib/db"
import { users } from "@/lib/db/schema/users"
import { orders } from "@/lib/db/schema/orders"
import { eq } from "drizzle-orm"
import { hash } from "@node-rs/argon2"
import { signIn } from "@/lib/auth"
import { checkRateLimit } from "@/lib/rate-limit"
import { headers } from "next/headers"
import { z } from "zod"

const postCheckoutRegisterSchema = registerSchema.extend({
  orderId: z.string().uuid("Invalid order ID"),
})

export async function registerPostCheckout(input: unknown) {
  const parsed = postCheckoutRegisterSchema.safeParse(input)
  if (!parsed.success) {
    return {
      success: false as const,
      error: { code: "VALIDATION_ERROR", message: parsed.error.issues[0].message },
    }
  }

  const { email, password, name, orderId } = parsed.data

  const headersList = await headers()
  const ip = headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"
  const { success: allowed } = await checkRateLimit(ip, "register")
  if (!allowed) {
    return {
      success: false as const,
      error: { code: "RATE_LIMITED", message: "Too many attempts. Please try again later." },
    }
  }

  // Check the order exists
  const [order] = await db
    .select({ id: orders.id, user_id: orders.user_id })
    .from(orders)
    .where(eq(orders.id, orderId))

  if (!order) {
    return {
      success: false as const,
      error: { code: "NOT_FOUND", message: "Order not found" },
    }
  }

  // Check email is not already taken
  const existing = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, email))
  if (existing.length > 0) {
    return {
      success: false as const,
      error: { code: "CONFLICT", message: "An account with this email already exists" },
    }
  }

  // Create user
  const passwordHash = await hash(password)
  const [newUser] = await db
    .insert(users)
    .values({ email, name, password_hash: passwordHash })
    .returning({ id: users.id })

  // Link order to the new user
  await db
    .update(orders)
    .set({ user_id: newUser.id, updated_at: new Date() })
    .where(eq(orders.id, orderId))

  // Sign in the new user
  await signIn("credentials", { email, password, redirect: false })

  return { success: true as const, data: { email } }
}
