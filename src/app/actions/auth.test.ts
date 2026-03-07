import { describe, it, expect, vi, beforeEach } from "vitest"

vi.mock("@/lib/db", () => ({
  db: {
    select: vi.fn(),
    insert: vi.fn(),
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

import { registerUser, loginUser, logoutUser } from "./auth"
import { db } from "@/lib/db"
import { signIn, signOut } from "@/lib/auth"
import { checkRateLimit } from "@/lib/rate-limit"
import { AuthError } from "next-auth"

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
