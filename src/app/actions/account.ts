"use server"

import { db } from "@/lib/db"
import { users } from "@/lib/db/schema/users"
import { eq } from "drizzle-orm"
import { getCurrentUser } from "@/lib/auth/session"
import { signOut } from "@/lib/auth"

export async function deleteAccount(confirmation: string) {
  if (confirmation !== "DELETE") {
    return {
      success: false as const,
      error: { code: "INVALID_CONFIRMATION", message: "Please type DELETE to confirm account deletion." },
    }
  }

  const user = await getCurrentUser()
  if (!user?.id) {
    return {
      success: false as const,
      error: { code: "UNAUTHORIZED", message: "You must be logged in to delete your account." },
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
