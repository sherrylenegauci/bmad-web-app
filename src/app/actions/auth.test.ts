import { describe, it, expect, vi, beforeEach } from "vitest"

vi.mock("@/lib/db", () => ({
  db: {
    select: vi.fn(),
    insert: vi.fn(),
    delete: vi.fn(),
    update: vi.fn(),
  },
}))

vi.mock("@node-rs/argon2", () => ({
  hash: vi.fn().mockResolvedValue("hashed_password"),
}))

vi.mock("@/lib/auth", () => ({
  signIn: vi.fn().mockResolvedValue(undefined),
  signOut: vi.fn().mockResolvedValue(undefined),
}))

vi.mock("@/lib/rate-limit", () => ({
  checkRateLimit: vi.fn().mockResolvedValue({ success: true }),
}))

vi.mock("next/headers", () => ({
  headers: vi.fn().mockResolvedValue({
    get: vi.fn().mockReturnValue("127.0.0.1"),
  }),
}))

vi.mock("next-auth", () => {
  class AuthError extends Error {
    constructor(message?: string) {
      super(message)
      this.name = "AuthError"
    }
  }
  return { AuthError }
})

vi.mock("@/lib/services/email", () => ({
  getEmailService: vi.fn().mockReturnValue({
    sendPasswordResetEmail: vi.fn().mockResolvedValue(undefined),
  }),
}))

vi.mock("@/lib/auth/session", () => ({
  getCurrentUser: vi.fn().mockResolvedValue(null),
}))

import { registerUser, loginUser, logoutUser, requestPasswordReset, resetPassword, updateProfile } from "./auth"
import { db } from "@/lib/db"
import { signIn, signOut } from "@/lib/auth"
import { checkRateLimit } from "@/lib/rate-limit"
import { AuthError } from "next-auth"
import { getEmailService } from "@/lib/services/email"
import { getCurrentUser } from "@/lib/auth/session"

function mockSelectChain(results: unknown[]) {
  const chain = {
    from: vi.fn().mockReturnThis(),
    where: vi.fn().mockResolvedValue(results),
  }
  vi.mocked(db.select).mockReturnValue(chain as never)
  return chain
}

function mockInsertChain() {
  const chain = {
    values: vi.fn().mockResolvedValue(undefined),
  }
  vi.mocked(db.insert).mockReturnValue(chain as never)
  return chain
}

function mockDeleteChain() {
  const chain = {
    where: vi.fn().mockResolvedValue(undefined),
  }
  vi.mocked(db.delete).mockReturnValue(chain as never)
  return chain
}

function mockUpdateChain() {
  const chain = {
    set: vi.fn().mockReturnThis(),
    where: vi.fn().mockResolvedValue(undefined),
  }
  vi.mocked(db.update).mockReturnValue(chain as never)
  return chain
}

const validRegisterInput = {
  name: "Test User",
  email: "test@example.com",
  password: "Password1",
}

const validLoginInput = {
  email: "test@example.com",
  password: "Password1",
}

describe("registerUser", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("returns VALIDATION_ERROR for invalid input", async () => {
    const result = await registerUser({ email: "bad", password: "short", name: "" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("VALIDATION_ERROR")
    }
  })

  it("returns CONFLICT when email already exists", async () => {
    mockSelectChain([{ id: "existing-id" }])

    const result = await registerUser(validRegisterInput)
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("CONFLICT")
      expect(result.error.message).toContain("already exists")
    }
  })

  it("creates user and signs in on valid registration", async () => {
    mockSelectChain([])
    const insertChain = mockInsertChain()

    const result = await registerUser(validRegisterInput)
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.email).toBe("test@example.com")
    }

    expect(insertChain.values).toHaveBeenCalledWith({
      email: "test@example.com",
      name: "Test User",
      password_hash: "hashed_password",
    })
    expect(checkRateLimit).toHaveBeenCalledWith("127.0.0.1", "register")

    expect(signIn).toHaveBeenCalledWith("credentials", {
      email: "test@example.com",
      password: "Password1",
      redirect: false,
    })
  })

  it("returns VALIDATION_ERROR for missing fields", async () => {
    const result = await registerUser({})
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("VALIDATION_ERROR")
    }
  })

  it("returns VALIDATION_ERROR for non-object input", async () => {
    const result = await registerUser(null)
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("VALIDATION_ERROR")
    }
  })
})

describe("loginUser", () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(checkRateLimit).mockResolvedValue({ success: true })
    vi.mocked(signIn).mockResolvedValue(undefined)
  })

  it("returns success on valid login", async () => {
    const result = await loginUser(validLoginInput)
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.email).toBe("test@example.com")
    }
    expect(checkRateLimit).toHaveBeenCalledWith("127.0.0.1", "login")
    expect(signIn).toHaveBeenCalledWith("credentials", {
      email: "test@example.com",
      password: "Password1",
      redirect: false,
    })
  })

  it("returns VALIDATION_ERROR for invalid input", async () => {
    const result = await loginUser({ email: "bad", password: "" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("VALIDATION_ERROR")
    }
  })

  it("returns UNAUTHORIZED on invalid credentials", async () => {
    vi.mocked(signIn).mockRejectedValue(new AuthError("CredentialsSignin"))

    const result = await loginUser(validLoginInput)
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("UNAUTHORIZED")
      expect(result.error.message).toBe("Invalid email or password")
    }
  })

  it("does not reveal whether email exists on failure", async () => {
    vi.mocked(signIn).mockRejectedValue(new AuthError("CredentialsSignin"))

    const result = await loginUser(validLoginInput)
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.message).toBe("Invalid email or password")
      expect(result.error.message).not.toContain("not found")
      expect(result.error.message).not.toContain("does not exist")
    }
  })

  it("returns RATE_LIMITED when rate limit exceeded", async () => {
    vi.mocked(checkRateLimit).mockResolvedValue({ success: false })

    const result = await loginUser(validLoginInput)
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("RATE_LIMITED")
      expect(result.error.message).toContain("Too many")
    }
  })

  it("re-throws non-auth errors", async () => {
    vi.mocked(signIn).mockRejectedValue(new Error("Database connection failed"))

    await expect(loginUser(validLoginInput)).rejects.toThrow("Database connection failed")
  })
})

describe("logoutUser", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("calls signOut and returns success", async () => {
    const result = await logoutUser()
    expect(result.success).toBe(true)
    expect(signOut).toHaveBeenCalledWith({ redirect: false })
  })
})

describe("requestPasswordReset", () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(checkRateLimit).mockResolvedValue({ success: true })
  })

  it("returns VALIDATION_ERROR for invalid email", async () => {
    const result = await requestPasswordReset({ email: "bad" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("VALIDATION_ERROR")
    }
  })

  it("returns RATE_LIMITED when rate limit exceeded", async () => {
    vi.mocked(checkRateLimit).mockResolvedValue({ success: false })

    const result = await requestPasswordReset({ email: "test@example.com" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("RATE_LIMITED")
    }
    expect(checkRateLimit).toHaveBeenCalledWith("127.0.0.1", "password_reset")
  })

  it("returns success even when email not found (no enumeration)", async () => {
    mockSelectChain([])

    const result = await requestPasswordReset({ email: "unknown@example.com" })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.message).toContain("If an account")
    }
  })

  it("sends reset email when user exists", async () => {
    mockSelectChain([{ id: "user-123" }])
    mockDeleteChain()
    mockInsertChain()

    const result = await requestPasswordReset({ email: "test@example.com" })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.message).toContain("If an account")
    }
    const emailService = getEmailService()
    expect(emailService.sendPasswordResetEmail).toHaveBeenCalled()
  })

  it("returns same response for existing and non-existing email", async () => {
    // Non-existing email
    mockSelectChain([])
    const result1 = await requestPasswordReset({ email: "unknown@example.com" })

    // Existing email
    vi.clearAllMocks()
    vi.mocked(checkRateLimit).mockResolvedValue({ success: true })
    mockSelectChain([{ id: "user-123" }])
    mockDeleteChain()
    mockInsertChain()
    const result2 = await requestPasswordReset({ email: "test@example.com" })

    expect(result1.success).toBe(true)
    expect(result2.success).toBe(true)
    if (result1.success && result2.success) {
      expect(result1.data.message).toBe(result2.data.message)
    }
  })
})

describe("resetPassword", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("returns VALIDATION_ERROR for invalid input", async () => {
    const result = await resetPassword({ token: "", password: "short" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("VALIDATION_ERROR")
    }
  })

  it("returns INVALID_TOKEN when token not found", async () => {
    mockSelectChain([])

    const result = await resetPassword({ token: "invalid-token", password: "Password1" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("INVALID_TOKEN")
    }
  })

  it("returns EXPIRED_TOKEN when token is expired", async () => {
    const expiredDate = new Date(Date.now() - 1000)
    mockSelectChain([{ id: "token-id", user_id: "user-123", expires_at: expiredDate }])
    mockDeleteChain()

    const result = await resetPassword({ token: "expired-token", password: "Password1" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("EXPIRED_TOKEN")
    }
  })

  it("resets password and invalidates sessions on valid token", async () => {
    const futureDate = new Date(Date.now() + 60 * 60 * 1000)
    mockSelectChain([{ id: "token-id", user_id: "user-123", expires_at: futureDate }])
    mockUpdateChain()
    // delete is called multiple times (tokens + sessions), mock it to be reusable
    const deleteChain = mockDeleteChain()

    const result = await resetPassword({ token: "valid-token", password: "NewPassword1" })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.message).toContain("reset successfully")
    }
    // Verify password was hashed and update was called
    expect(db.update).toHaveBeenCalled()
    // Verify tokens and sessions were deleted
    expect(db.delete).toHaveBeenCalled()
    expect(deleteChain.where).toHaveBeenCalled()
  })
})

describe("updateProfile", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("returns VALIDATION_ERROR for invalid input", async () => {
    const result = await updateProfile({ name: "" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("VALIDATION_ERROR")
    }
  })

  it("returns UNAUTHORIZED when not logged in", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(null)

    const result = await updateProfile({ name: "New Name" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("UNAUTHORIZED")
    }
  })

  it("updates name and returns success", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue({
      id: "user-123",
      email: "test@example.com",
      name: "Old Name",
      role: "customer",
    } as never)
    const updateChain = mockUpdateChain()

    const result = await updateProfile({ name: "New Name" })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.name).toBe("New Name")
    }
    expect(db.update).toHaveBeenCalled()
    expect(updateChain.set).toHaveBeenCalledWith(
      expect.objectContaining({ name: "New Name" })
    )
  })

  it("returns VALIDATION_ERROR for name exceeding 255 characters", async () => {
    const result = await updateProfile({ name: "a".repeat(256) })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("VALIDATION_ERROR")
    }
  })
})
