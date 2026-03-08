import { describe, it, expect, vi, beforeEach } from "vitest"

vi.mock("@/lib/db", () => ({
  db: {
    select: vi.fn(),
    insert: vi.fn(),
    update: vi.fn(),
  },
}))

vi.mock("@node-rs/argon2", () => ({
  hash: vi.fn().mockResolvedValue("hashed_password"),
}))

vi.mock("@/lib/auth", () => ({
  signIn: vi.fn().mockResolvedValue(undefined),
}))

vi.mock("@/lib/rate-limit", () => ({
  checkRateLimit: vi.fn().mockResolvedValue({ success: true }),
}))

vi.mock("next/headers", () => ({
  headers: vi.fn().mockResolvedValue({
    get: vi.fn().mockReturnValue("127.0.0.1"),
  }),
}))

import { registerPostCheckout } from "./checkout"
import { db } from "@/lib/db"
import { signIn } from "@/lib/auth"
import { checkRateLimit } from "@/lib/rate-limit"

function mockSelectChain(results: unknown[]) {
  const chain = {
    from: vi.fn().mockReturnThis(),
    where: vi.fn().mockResolvedValue(results),
  }
  vi.mocked(db.select).mockReturnValue(chain as never)
  return chain
}

function mockInsertChain(returning: unknown[] = [{ id: "new-user-id" }]) {
  const chain = {
    values: vi.fn().mockReturnThis(),
    returning: vi.fn().mockResolvedValue(returning),
  }
  vi.mocked(db.insert).mockReturnValue(chain as never)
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

const validInput = {
  name: "Test User",
  email: "test@example.com",
  password: "Password1",
  orderId: "550e8400-e29b-41d4-a716-446655440000",
}

describe("registerPostCheckout", () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(checkRateLimit).mockResolvedValue({ success: true })
  })

  it("returns VALIDATION_ERROR for invalid input", async () => {
    const result = await registerPostCheckout({ email: "bad", password: "short", name: "" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("VALIDATION_ERROR")
    }
  })

  it("returns VALIDATION_ERROR for invalid orderId", async () => {
    const result = await registerPostCheckout({ ...validInput, orderId: "not-a-uuid" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("VALIDATION_ERROR")
    }
  })

  it("returns RATE_LIMITED when rate limit exceeded", async () => {
    vi.mocked(checkRateLimit).mockResolvedValue({ success: false })

    const result = await registerPostCheckout(validInput)
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("RATE_LIMITED")
    }
  })

  it("returns NOT_FOUND when order does not exist", async () => {
    // First select returns no order
    mockSelectChain([])

    const result = await registerPostCheckout(validInput)
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("NOT_FOUND")
    }
  })

  it("returns CONFLICT when email already exists", async () => {
    // First select: order found, Second select: existing user
    let callCount = 0
    const orderChain = {
      from: vi.fn().mockReturnThis(),
      where: vi.fn().mockResolvedValue([{ id: validInput.orderId, user_id: "some-user" }]),
    }
    const userChain = {
      from: vi.fn().mockReturnThis(),
      where: vi.fn().mockResolvedValue([{ id: "existing-user" }]),
    }
    vi.mocked(db.select).mockImplementation(() => {
      callCount++
      return (callCount === 1 ? orderChain : userChain) as never
    })

    const result = await registerPostCheckout(validInput)
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("CONFLICT")
    }
  })

  it("creates user, links order, and signs in on success", async () => {
    // First select: order found, Second select: no existing user
    let selectCount = 0
    const orderChain = {
      from: vi.fn().mockReturnThis(),
      where: vi.fn().mockResolvedValue([{ id: validInput.orderId, user_id: "guest-user" }]),
    }
    const userChain = {
      from: vi.fn().mockReturnThis(),
      where: vi.fn().mockResolvedValue([]),
    }
    vi.mocked(db.select).mockImplementation(() => {
      selectCount++
      return (selectCount === 1 ? orderChain : userChain) as never
    })

    mockInsertChain([{ id: "new-user-id" }])
    mockUpdateChain()

    const result = await registerPostCheckout(validInput)
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.email).toBe("test@example.com")
    }

    expect(db.insert).toHaveBeenCalled()
    expect(db.update).toHaveBeenCalled()
    expect(signIn).toHaveBeenCalledWith("credentials", {
      email: "test@example.com",
      password: "Password1",
      redirect: false,
    })
  })
})
