import { describe, it, expect, vi, beforeEach } from "vitest"

vi.mock("@/lib/db", () => ({
  db: {
    transaction: vi.fn(),
  },
}))

vi.mock("@/lib/auth/session", () => ({
  getCurrentUser: vi.fn().mockResolvedValue(null),
}))

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}))

import {
  subscribe,
  pauseSubscription,
  resumeSubscription,
  cancelSubscription,
  changePlan,
} from "./subscriptions"
import { db } from "@/lib/db"
import { getCurrentUser } from "@/lib/auth/session"
import { revalidatePath } from "next/cache"

const mockUser = {
  id: "user-123",
  email: "test@example.com",
  name: "Test",
  role: "customer",
} as never

/**
 * Helper: create a mock transaction executor.
 * Calls the callback with a mock `tx` that has chained select/insert/update.
 */
function setupTransaction(opts: {
  selectResult?: unknown[]
  insertResult?: unknown[]
  updateResult?: unknown
}) {
  const tx = {
    select: vi.fn(),
    insert: vi.fn(),
    update: vi.fn(),
  }

  // select chain
  const selectChain = {
    from: vi.fn().mockReturnThis(),
    where: vi.fn().mockReturnThis(),
    orderBy: vi.fn().mockReturnThis(),
    limit: vi.fn().mockResolvedValue(opts.selectResult ?? []),
  }
  // Make where resolve to the result when it's the terminal call (no orderBy/limit)
  // But since some queries chain orderBy().limit() and some just chain where(),
  // we need where to both resolve and be chainable.
  // The trick: make where return an object that is both thenable and chainable.
  selectChain.where = vi.fn().mockImplementation(() => ({
    then: (resolve: (v: unknown) => void) => resolve(opts.selectResult ?? []),
    orderBy: vi.fn().mockReturnValue({
      limit: vi.fn().mockResolvedValue(opts.selectResult ?? []),
    }),
  }))

  tx.select.mockReturnValue(selectChain)

  // insert chain
  const insertChain = {
    values: vi.fn().mockReturnThis(),
    returning: vi.fn().mockResolvedValue(opts.insertResult ?? []),
  }
  tx.insert.mockReturnValue(insertChain)

  // update chain
  const updateChain = {
    set: vi.fn().mockReturnThis(),
    where: vi.fn().mockResolvedValue(opts.updateResult ?? undefined),
  }
  tx.update.mockReturnValue(updateChain)

  type MockTx = typeof tx
  vi.mocked(db.transaction).mockImplementation(async (cb: unknown) => {
    return (cb as (t: MockTx) => Promise<unknown>)(tx)
  })

  return tx
}

describe("subscribe", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("returns UNAUTHENTICATED when not logged in", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(null)

    const result = await subscribe({ plan: "explorer" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("UNAUTHENTICATED")
    }
  })

  it("returns VALIDATION_ERROR for invalid input", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(mockUser)

    const result = await subscribe({ plan: "invalid-plan" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("VALIDATION_ERROR")
    }
  })

  it("returns VALIDATION_ERROR for missing plan", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(mockUser)

    const result = await subscribe({})
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("VALIDATION_ERROR")
    }
  })

  it("returns ALREADY_SUBSCRIBED when user has active subscription", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(mockUser)
    setupTransaction({ selectResult: [{ id: "existing-sub-id" }] })

    const result = await subscribe({ plan: "explorer" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("ALREADY_SUBSCRIBED")
    }
  })

  it("creates subscription successfully", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(mockUser)
    setupTransaction({
      selectResult: [],
      insertResult: [{ id: "new-sub-id" }],
    })

    const result = await subscribe({ plan: "explorer" })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.subscriptionId).toBe("new-sub-id")
      expect(result.data.plan).toBe("Explorer")
      expect(result.data.price).toBe(999)
      expect(result.data.nextDelivery).toBeDefined()
    }
    expect(revalidatePath).toHaveBeenCalledWith("/account/subscriptions")
  })

  it("does not revalidate path on failure", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(mockUser)
    setupTransaction({ selectResult: [{ id: "existing-sub-id" }] })

    await subscribe({ plan: "explorer" })
    expect(revalidatePath).not.toHaveBeenCalled()
  })

  it("works with enthusiast plan", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(mockUser)
    setupTransaction({
      selectResult: [],
      insertResult: [{ id: "sub-2" }],
    })

    const result = await subscribe({ plan: "enthusiast" })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.plan).toBe("Enthusiast")
      expect(result.data.price).toBe(1799)
    }
  })

  it("works with connoisseur plan", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(mockUser)
    setupTransaction({
      selectResult: [],
      insertResult: [{ id: "sub-3" }],
    })

    const result = await subscribe({ plan: "connoisseur" })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.plan).toBe("Connoisseur")
      expect(result.data.price).toBe(2999)
    }
  })
})

describe("pauseSubscription", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("returns UNAUTHENTICATED when not logged in", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(null)

    const result = await pauseSubscription()
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("UNAUTHENTICATED")
    }
  })

  it("returns NOT_FOUND when no active subscription exists", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(mockUser)
    setupTransaction({ selectResult: [] })

    const result = await pauseSubscription()
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("NOT_FOUND")
      expect(result.error.message).toContain("No active subscription")
    }
  })

  it("pauses subscription successfully", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(mockUser)
    const tx = setupTransaction({ selectResult: [{ id: "sub-123" }] })

    const result = await pauseSubscription()
    expect(result.success).toBe(true)
    expect(tx.update).toHaveBeenCalled()
    expect(revalidatePath).toHaveBeenCalledWith("/account/subscriptions")
  })

  it("does not revalidate on failure", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(mockUser)
    setupTransaction({ selectResult: [] })

    await pauseSubscription()
    expect(revalidatePath).not.toHaveBeenCalled()
  })
})

describe("resumeSubscription", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("returns UNAUTHENTICATED when not logged in", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(null)

    const result = await resumeSubscription()
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("UNAUTHENTICATED")
    }
  })

  it("returns NOT_FOUND when no paused subscription exists", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(mockUser)
    setupTransaction({ selectResult: [] })

    const result = await resumeSubscription()
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("NOT_FOUND")
      expect(result.error.message).toContain("No paused subscription")
    }
  })

  it("resumes subscription successfully", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(mockUser)
    const tx = setupTransaction({ selectResult: [{ id: "sub-123" }] })

    const result = await resumeSubscription()
    expect(result.success).toBe(true)
    expect(tx.update).toHaveBeenCalled()
    expect(revalidatePath).toHaveBeenCalledWith("/account/subscriptions")
  })

  it("does not revalidate on failure", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(mockUser)
    setupTransaction({ selectResult: [] })

    await resumeSubscription()
    expect(revalidatePath).not.toHaveBeenCalled()
  })
})

describe("cancelSubscription", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("returns UNAUTHENTICATED when not logged in", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(null)

    const result = await cancelSubscription()
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("UNAUTHENTICATED")
    }
  })

  it("returns NOT_FOUND when no active or paused subscription exists", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(mockUser)
    setupTransaction({ selectResult: [] })

    const result = await cancelSubscription()
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("NOT_FOUND")
      expect(result.error.message).toContain("No active or paused subscription")
    }
  })

  it("cancels subscription successfully", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(mockUser)
    const tx = setupTransaction({
      selectResult: [{ id: "sub-123", status: "active" }],
    })

    const result = await cancelSubscription()
    expect(result.success).toBe(true)
    expect(tx.update).toHaveBeenCalled()
    expect(revalidatePath).toHaveBeenCalledWith("/account/subscriptions")
  })

  it("does not revalidate on failure", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(mockUser)
    setupTransaction({ selectResult: [] })

    await cancelSubscription()
    expect(revalidatePath).not.toHaveBeenCalled()
  })
})

describe("changePlan", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("returns UNAUTHENTICATED when not logged in", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(null)

    const result = await changePlan({ plan: "enthusiast" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("UNAUTHENTICATED")
    }
  })

  it("returns VALIDATION_ERROR for invalid plan", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(mockUser)

    const result = await changePlan({ plan: "invalid" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("VALIDATION_ERROR")
    }
  })

  it("returns VALIDATION_ERROR for missing plan", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(mockUser)

    const result = await changePlan({})
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("VALIDATION_ERROR")
    }
  })

  it("returns NOT_FOUND when no active subscription exists", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(mockUser)
    setupTransaction({ selectResult: [] })

    const result = await changePlan({ plan: "enthusiast" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("NOT_FOUND")
      expect(result.error.message).toContain("No active subscription")
    }
  })

  it("returns SAME_PLAN when changing to current plan", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(mockUser)
    setupTransaction({
      selectResult: [{ id: "sub-123", plan: "enthusiast" }],
    })

    const result = await changePlan({ plan: "enthusiast" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe("SAME_PLAN")
      expect(result.error.message).toContain("already on this plan")
    }
  })

  it("changes plan successfully", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(mockUser)
    const tx = setupTransaction({
      selectResult: [{ id: "sub-123", plan: "explorer" }],
    })

    const result = await changePlan({ plan: "connoisseur" })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.plan).toBe("Connoisseur")
      expect(result.data.price).toBe(2999)
    }
    expect(tx.update).toHaveBeenCalled()
    expect(revalidatePath).toHaveBeenCalledWith("/account/subscriptions")
  })

  it("does not revalidate on failure", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(mockUser)
    setupTransaction({
      selectResult: [{ id: "sub-123", plan: "explorer" }],
    })

    await changePlan({ plan: "explorer" })
    expect(revalidatePath).not.toHaveBeenCalled()
  })
})
