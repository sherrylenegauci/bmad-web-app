"use server"

import { registerSchema, loginSchema } from "@/lib/validators/auth"
import { db } from "@/lib/db"
import { users } from "@/lib/db/schema/users"
import { eq } from "drizzle-orm"
import { hash } from "@node-rs/argon2"
import { signIn, signOut } from "@/lib/auth"
import { AuthError } from "next-auth"
import { checkRateLimit } from "@/lib/rate-limit"
import { headers } from "next/headers"

export async function registerUser(input: unknown) {
  const parsed = registerSchema.safeParse(input)
  if (!parsed.success) {
    return {
      success: false as const,
      error: { code: "VALIDATION_ERROR", message: parsed.error.issues[0].message },
    }
  }

  const { email, password, name } = parsed.data

  const headersList = await headers()
  const ip = headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"
  const { success: allowed } = await checkRateLimit(ip, "register")
  if (!allowed) {
    return {
      success: false as const,
      error: { code: "RATE_LIMITED", message: "Too many attempts. Please try again later." },
    }
  }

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

  const passwordHash = await hash(password)
  await db.insert(users).values({ email, name, password_hash: passwordHash })

  await signIn("credentials", { email, password, redirect: false })

  return { success: true as const, data: { email } }
}

export async function loginUser(input: unknown) {
  const parsed = loginSchema.safeParse(input)
  if (!parsed.success) {
    return {
      success: false as const,
      error: { code: "VALIDATION_ERROR", message: parsed.error.issues[0].message },
    }
  }

  const { email, password } = parsed.data

  const headersList = await headers()
  const ip = headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"
  const { success: allowed } = await checkRateLimit(ip, "login")
  if (!allowed) {
    return {
      success: false as const,
      error: { code: "RATE_LIMITED", message: "Too many login attempts. Please try again later." },
    }
  }

  try {
    await signIn("credentials", { email, password, redirect: false })
    return { success: true as const, data: { email } }
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        success: false as const,
        error: { code: "UNAUTHORIZED", message: "Invalid email or password" },
      }
    }
    throw error
  }
}

export async function logoutUser() {
  await signOut({ redirect: false })
  return { success: true as const }
}
