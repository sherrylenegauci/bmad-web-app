import { describe, it, expect, vi, beforeEach } from "vitest"

vi.mock("@/lib/db", () => ({
  db: {
    delete: vi.fn(),
  },
}))

vi.mock("@/lib/auth", () => ({
  signOut: vi.fn().mockResolvedValue(undefined),
}))

vi.mock("@/lib/auth/session", () => ({
  getCurrentUser: vi.fn().mockResolvedValue(null),
}))

vi.mock("@/lib/rate-limit", () => ({
  checkRateLimit: vi.fn().mockResolvedValue({ success: true }),
}))

vi.mock("next/headers", () => ({
  headers: vi.fn().mockResolvedValue({
    get: vi.fn().mockReturnValue("127.0.0.1"),
  }),
}))

import { deleteAccount } from "./account"
import { db } from "@/lib/db"
import { signOut } from "@/lib/auth"
import { getCurrentUser } from "@/lib/auth/session"
import { checkRateLimit } from "@/lib/rate-limit"

function mockDeleteChain() {
  const chain = {
    where: vi.fn().mockResolvedValue(undefined),
  }
  vi.mocked(db.delete).mockReturnValue(chain as never)
  return chain
}

const mockUser = {
  id: "user-123",
  email: "test@example.com",
  name: "Test",
  role: "customer",
} as never

describe("deleteAccount", () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(checkRateLimit).mockResolvedValue({ success: true })
  })

  it("returns UNAUTHORIZED when not logged in", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(null)

    const result = await deleteAccount("DELETE")
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("UNAUTHORIZED")
    }
  })

  it("checks auth before confirmation", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(null)

    const result = await deleteAccount("wrong")
    expect(result.success).toBe(false)
    if (!result.success) {
      // Should return UNAUTHORIZED, not INVALID_CONFIRMATION
      expect(result.error.code).toBe("UNAUTHORIZED")
    }
  })

  it("returns RATE_LIMITED when rate limit exceeded", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(mockUser)
    vi.mocked(checkRateLimit).mockResolvedValue({ success: false })

    const result = await deleteAccount("DELETE")
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("RATE_LIMITED")
    }
  })

  it("returns INVALID_CONFIRMATION when confirmation is not DELETE", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(mockUser)

    const result = await deleteAccount("wrong")
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("INVALID_CONFIRMATION")
    }
  })

  it("deletes user and signs out on valid confirmation", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(mockUser)
    mockDeleteChain()

    const result = await deleteAccount("DELETE")
    expect(result.success).toBe(true)
    expect(db.delete).toHaveBeenCalled()
    expect(signOut).toHaveBeenCalledWith({ redirect: false })
  })

  it("returns DELETE_FAILED on database error", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(mockUser)
    vi.mocked(db.delete).mockImplementation(() => {
      throw new Error("DB error")
    })

    const result = await deleteAccount("DELETE")
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("DELETE_FAILED")
      expect(result.error.message).toContain("not been deleted")
    }
  })

  it("returns INVALID_CONFIRMATION for empty string", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(mockUser)

    const result = await deleteAccount("")
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("INVALID_CONFIRMATION")
    }
  })

  it("is case-sensitive for confirmation", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(mockUser)

    const result = await deleteAccount("delete")
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("INVALID_CONFIRMATION")
    }
  })
})
