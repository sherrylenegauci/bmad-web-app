"use server"

import { db } from "@/lib/db"
import { users } from "@/lib/db/schema/users"
import { eq } from "drizzle-orm"
import { getCurrentUser } from "@/lib/auth/session"
import { signOut } from "@/lib/auth"
import { checkRateLimit } from "@/lib/rate-limit"
import { headers } from "next/headers"

export async function deleteAccount(confirmation: string) {
  const user = await getCurrentUser()
  if (!user?.id) {
    return {
      success: false as const,
      error: { code: "UNAUTHORIZED", message: "You must be logged in to delete your account." },
    }
  }

  const headersList = await headers()
  const ip = headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"
  const { success: allowed } = await checkRateLimit(ip, "account_delete")
  if (!allowed) {
    return {
      success: false as const,
      error: { code: "RATE_LIMITED", message: "Too many attempts. Please try again later." },
    }
  }

  if (confirmation !== "DELETE") {
    return {
      success: false as const,
      error: { code: "INVALID_CONFIRMATION", message: "Please type DELETE to confirm account deletion." },
    }
  }

  try {
    await db.delete(users).where(eq(users.id, user.id))
    await signOut({ redirect: false })
    return { success: true as const }
  } catch {
    return {
      success: false as const,
      error: { code: "DELETE_FAILED", message: "Something went wrong. Your account has not been deleted. Please try again." },
    }
  }
}
