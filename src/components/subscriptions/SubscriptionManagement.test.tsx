// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { SubscriptionManagement } from "./SubscriptionManagement"

const mockPause = vi.fn()
const mockResume = vi.fn()
const mockCancel = vi.fn()
const mockChangePlan = vi.fn()

vi.mock("@/app/actions/subscriptions", () => ({
  pauseSubscription: (...args: unknown[]) => mockPause(...args),
  resumeSubscription: (...args: unknown[]) => mockResume(...args),
  cancelSubscription: (...args: unknown[]) => mockCancel(...args),
  changePlan: (...args: unknown[]) => mockChangePlan(...args),
}))

vi.mock("@/lib/utils/currency", () => ({
  formatPenceToPounds: (pence: number) => `£${(pence / 100).toFixed(2)}`,
}))

vi.mock("@/lib/utils/dates", () => ({
  formatOrderDate: (d: string) => new Date(d).toLocaleDateString("en-GB"),
}))

const activeSub = {
  id: "sub-1",
  plan: "explorer",
  status: "active" as const,
  price: 999,
  nextDeliveryAt: "2026-03-23T00:00:00.000Z",
  createdAt: "2026-03-09T00:00:00.000Z",
  updatedAt: "2026-03-09T00:00:00.000Z",
}

const pausedSub = { ...activeSub, status: "paused" as const, nextDeliveryAt: null }
const cancelledSub = { ...activeSub, status: "cancelled" as const, nextDeliveryAt: null }

describe("SubscriptionManagement", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe("active subscription", () => {
    it("renders plan name and status badge", () => {
      render(<SubscriptionManagement subscription={activeSub} />)
      expect(screen.getByText("Explorer Plan")).toBeDefined()
      expect(screen.getByText("Active")).toBeDefined()
    })

    it("shows price and next delivery", () => {
      render(<SubscriptionManagement subscription={activeSub} />)
      expect(screen.getByText("£9.99/month")).toBeDefined()
      expect(screen.getByText(/next delivery/i)).toBeDefined()
    })

    it("shows pause, change plan, and cancel buttons", () => {
      render(<SubscriptionManagement subscription={activeSub} />)
      expect(screen.getByRole("button", { name: /pause subscription/i })).toBeDefined()
      expect(screen.getByRole("button", { name: /change plan/i })).toBeDefined()
      expect(screen.getByRole("button", { name: /cancel subscription/i })).toBeDefined()
    })

    it("calls pauseSubscription on pause click", async () => {
      mockPause.mockResolvedValue({ success: true })
      const user = userEvent.setup()
      render(<SubscriptionManagement subscription={activeSub} />)
      await user.click(screen.getByRole("button", { name: /pause subscription/i }))
      expect(mockPause).toHaveBeenCalled()
    })

    it("shows change plan options when clicked", async () => {
      const user = userEvent.setup()
      render(<SubscriptionManagement subscription={activeSub} />)
      await user.click(screen.getByRole("button", { name: /change plan/i }))
      expect(screen.getByText("Enthusiast")).toBeDefined()
      expect(screen.getByText("Connoisseur")).toBeDefined()
    })

    it("calls changePlan action", async () => {
      mockChangePlan.mockResolvedValue({ success: true, data: { plan: "Enthusiast", price: 1799 } })
      const user = userEvent.setup()
      render(<SubscriptionManagement subscription={activeSub} />)
      await user.click(screen.getByRole("button", { name: /change plan/i }))
      await user.click(screen.getByText("Enthusiast"))
      expect(mockChangePlan).toHaveBeenCalledWith({ plan: "enthusiast" })
    })
  })

  describe("paused subscription", () => {
    it("shows paused status", () => {
      render(<SubscriptionManagement subscription={pausedSub} />)
      expect(screen.getByText("Paused")).toBeDefined()
      expect(screen.getByText(/no deliveries are scheduled/i)).toBeDefined()
    })

    it("shows resume button", () => {
      render(<SubscriptionManagement subscription={pausedSub} />)
      expect(screen.getByRole("button", { name: /resume subscription/i })).toBeDefined()
    })

    it("calls resumeSubscription on click", async () => {
      mockResume.mockResolvedValue({ success: true })
      const user = userEvent.setup()
      render(<SubscriptionManagement subscription={pausedSub} />)
      await user.click(screen.getByRole("button", { name: /resume subscription/i }))
      expect(mockResume).toHaveBeenCalled()
    })
  })

  describe("cancelled subscription", () => {
    it("shows cancelled status badge", () => {
      render(<SubscriptionManagement subscription={cancelledSub} />)
      expect(screen.getByText("Cancelled")).toBeDefined()
    })

    it("shows resubscribe message", () => {
      render(<SubscriptionManagement subscription={cancelledSub} />)
      expect(screen.getByText(/subscribe again/i)).toBeDefined()
    })
  })

  describe("cancel confirmation", () => {
    it("shows confirmation dialog on cancel click", async () => {
      const user = userEvent.setup()
      render(<SubscriptionManagement subscription={activeSub} />)
      await user.click(screen.getByRole("button", { name: /cancel subscription/i }))
      expect(screen.getByText("Are you sure?")).toBeDefined()
    })

    it("calls cancelSubscription on confirm", async () => {
      mockCancel.mockResolvedValue({ success: true })
      const user = userEvent.setup()
      render(<SubscriptionManagement subscription={activeSub} />)
      await user.click(screen.getByRole("button", { name: /cancel subscription/i }))
      await user.click(screen.getByRole("button", { name: /yes, cancel/i }))
      expect(mockCancel).toHaveBeenCalled()
    })

    it("dismisses confirmation on keep click", async () => {
      const user = userEvent.setup()
      render(<SubscriptionManagement subscription={activeSub} />)
      await user.click(screen.getByRole("button", { name: /cancel subscription/i }))
      await user.click(screen.getByRole("button", { name: /keep subscription/i }))
      expect(screen.queryByText("Are you sure?")).toBeNull()
    })
  })

  describe("error handling", () => {
    it("shows error on failed pause", async () => {
      mockPause.mockResolvedValue({ success: false, error: { code: "NOT_FOUND", message: "No active subscription found." } })
      const user = userEvent.setup()
      render(<SubscriptionManagement subscription={activeSub} />)
      await user.click(screen.getByRole("button", { name: /pause subscription/i }))
      expect(await screen.findByRole("alert")).toBeDefined()
    })
  })
})
