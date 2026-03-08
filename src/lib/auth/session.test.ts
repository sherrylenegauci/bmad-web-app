import { describe, it, expect, vi, beforeEach } from "vitest"

vi.mock("@/lib/auth", () => ({
  auth: vi.fn(),
}))

import { getCurrentUser } from "./session"
import { auth } from "@/lib/auth"

describe("getCurrentUser", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("returns user when session exists", async () => {
    const mockUser = { id: "user-1", email: "test@example.com", name: "Test User", role: "customer" }
    vi.mocked(auth).mockResolvedValue({ user: mockUser, expires: "" } as never)

    const user = await getCurrentUser()
    expect(user).toEqual(mockUser)
  })

  it("returns null when no session", async () => {
    vi.mocked(auth).mockResolvedValue(null as never)

    const user = await getCurrentUser()
    expect(user).toBeNull()
  })

  it("returns null when session has no user", async () => {
    vi.mocked(auth).mockResolvedValue({ user: undefined, expires: "" } as never)

    const user = await getCurrentUser()
    expect(user).toBeNull()
  })
})
