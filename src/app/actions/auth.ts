"use server"

import { registerSchema, loginSchema, resetPasswordRequestSchema, resetPasswordSchema, updateProfileSchema } from "@/lib/validators/auth"
import { db } from "@/lib/db"
import { users, sessions } from "@/lib/db/schema/users"
import { passwordResetTokens } from "@/lib/db/schema/password-reset-tokens"
import { eq } from "drizzle-orm"
import { hash } from "@node-rs/argon2"
import { signIn, signOut } from "@/lib/auth"
import { AuthError } from "next-auth"
import { checkRateLimit } from "@/lib/rate-limit"
import { getCurrentUser } from "@/lib/auth/session"
import { headers } from "next/headers"
import crypto from "crypto"
import { getEmailService } from "@/lib/services/email"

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

function hashToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex")
}

export async function requestPasswordReset(input: unknown) {
  const parsed = resetPasswordRequestSchema.safeParse(input)
  if (!parsed.success) {
    return {
      success: false as const,
      error: { code: "VALIDATION_ERROR", message: parsed.error.issues[0].message },
    }
  }

  const { email } = parsed.data

  const headersList = await headers()
  const ip = headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"
  const { success: allowed } = await checkRateLimit(ip, "password_reset")
  if (!allowed) {
    return {
      success: false as const,
      error: { code: "RATE_LIMITED", message: "Too many requests. Please try again later." },
    }
  }

  // Always return success to prevent email enumeration
  const successResponse = {
    success: true as const,
    data: { message: "If an account with that email exists, we've sent a reset link." },
  }

  const existing = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, email))

  if (existing.length === 0) {
    return successResponse
  }

  const userId = existing[0].id

  // Delete any existing reset tokens for this user
  await db.delete(passwordResetTokens).where(eq(passwordResetTokens.user_id, userId))

  // Generate secure token
  const token = crypto.randomBytes(32).toString("hex")
  const tokenHash = hashToken(token)
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000) // 1 hour

  await db.insert(passwordResetTokens).values({
    user_id: userId,
    token_hash: tokenHash,
    expires_at: expiresAt,
  })

  // Send email with unhashed token
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
  const resetUrl = `${baseUrl}/reset-password/confirm?token=${token}`
  const emailService = getEmailService()
  await emailService.sendPasswordResetEmail(email, resetUrl)

  return successResponse
}

export async function resetPassword(input: unknown) {
  const parsed = resetPasswordSchema.safeParse(input)
  if (!parsed.success) {
    return {
      success: false as const,
      error: { code: "VALIDATION_ERROR", message: parsed.error.issues[0].message },
    }
  }

  const { token, password } = parsed.data
  const tokenHash = hashToken(token)

  const tokenRecords = await db
    .select({ id: passwordResetTokens.id, user_id: passwordResetTokens.user_id, expires_at: passwordResetTokens.expires_at })
    .from(passwordResetTokens)
    .where(eq(passwordResetTokens.token_hash, tokenHash))

  if (tokenRecords.length === 0) {
    return {
      success: false as const,
      error: { code: "INVALID_TOKEN", message: "This reset link is invalid or has expired. Please request a new one." },
    }
  }

  const tokenRecord = tokenRecords[0]

  if (new Date() > tokenRecord.expires_at) {
    // Clean up expired token
    await db.delete(passwordResetTokens).where(eq(passwordResetTokens.id, tokenRecord.id))
    return {
      success: false as const,
      error: { code: "EXPIRED_TOKEN", message: "This reset link has expired. Please request a new one." },
    }
  }

  // Hash new password and update user
  const passwordHash = await hash(password)
  await db.update(users).set({ password_hash: passwordHash, updated_at: new Date() }).where(eq(users.id, tokenRecord.user_id))

  // Delete all reset tokens for this user
  await db.delete(passwordResetTokens).where(eq(passwordResetTokens.user_id, tokenRecord.user_id))

  // Invalidate all existing sessions
  await db.delete(sessions).where(eq(sessions.user_id, tokenRecord.user_id))

  return {
    success: true as const,
    data: { message: "Your password has been reset successfully." },
  }
}

export async function updateProfile(input: unknown) {
  const parsed = updateProfileSchema.safeParse(input)
  if (!parsed.success) {
    return {
      success: false as const,
      error: { code: "VALIDATION_ERROR", message: parsed.error.issues[0].message },
    }
  }

  const user = await getCurrentUser()
  if (!user?.id) {
    return {
      success: false as const,
      error: { code: "UNAUTHORIZED", message: "You must be logged in" },
    }
  }

  await db.update(users).set({ name: parsed.data.name, updated_at: new Date() }).where(eq(users.id, user.id))

  return { success: true as const, data: { name: parsed.data.name } }
}
