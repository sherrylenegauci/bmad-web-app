// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { SubscriptionPlanSelector } from "./SubscriptionPlanSelector"

// Mock the subscribe action
const mockSubscribe = vi.fn()
vi.mock("@/app/actions/subscriptions", () => ({
  subscribe: (...args: unknown[]) => mockSubscribe(...args),
}))

// Mock currency formatter
vi.mock("@/lib/utils/currency", () => ({
  formatPenceToPounds: (pence: number) => `£${(pence / 100).toFixed(2)}`,
}))

describe("SubscriptionPlanSelector", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("renders all three plans", () => {
    render(<SubscriptionPlanSelector hasActiveSubscription={false} />)
    expect(screen.getByText("Explorer")).toBeDefined()
    expect(screen.getByText("Enthusiast")).toBeDefined()
    expect(screen.getByText("Connoisseur")).toBeDefined()
  })

  it("renders plan prices", () => {
    render(<SubscriptionPlanSelector hasActiveSubscription={false} />)
    expect(screen.getByText("£9.99")).toBeDefined()
    expect(screen.getByText("£17.99")).toBeDefined()
    expect(screen.getByText("£29.99")).toBeDefined()
  })

  it("renders plan frequencies", () => {
    render(<SubscriptionPlanSelector hasActiveSubscription={false} />)
    expect(screen.getByText("Monthly")).toBeDefined()
    expect(screen.getByText("Bi-weekly")).toBeDefined()
    expect(screen.getByText("Weekly")).toBeDefined()
  })

  it("has radio group role for accessibility", () => {
    render(<SubscriptionPlanSelector hasActiveSubscription={false} />)
    expect(screen.getByRole("radiogroup")).toBeDefined()
  })

  it("selects a plan on click", async () => {
    const user = userEvent.setup()
    render(<SubscriptionPlanSelector hasActiveSubscription={false} />)
    const explorerCard = screen.getByRole("radio", { name: /explorer/i })
    await user.click(explorerCard)
    expect(explorerCard.getAttribute("aria-checked")).toBe("true")
  })

  it("subscribe button is disabled without plan selected", () => {
    render(<SubscriptionPlanSelector hasActiveSubscription={false} />)
    const button = screen.getByRole("button", { name: /subscribe now/i })
    expect(button.hasAttribute("disabled")).toBe(true)
  })

  it("calls subscribe action with selected plan", async () => {
    mockSubscribe.mockResolvedValue({
      success: true,
      data: { plan: "Explorer", price: 999, nextDelivery: "2026-03-23T00:00:00.000Z", subscriptionId: "sub-1" },
    })

    const user = userEvent.setup()
    render(<SubscriptionPlanSelector hasActiveSubscription={false} />)
    await user.click(screen.getByRole("radio", { name: /explorer/i }))
    await user.click(screen.getByRole("button", { name: /subscribe now/i }))

    expect(mockSubscribe).toHaveBeenCalledWith({ plan: "explorer" })
  })

  it("shows success confirmation after subscribing", async () => {
    mockSubscribe.mockResolvedValue({
      success: true,
      data: { plan: "Explorer", price: 999, nextDelivery: "2026-03-23T00:00:00.000Z", subscriptionId: "sub-1" },
    })

    const user = userEvent.setup()
    render(<SubscriptionPlanSelector hasActiveSubscription={false} />)
    await user.click(screen.getByRole("radio", { name: /explorer/i }))
    await user.click(screen.getByRole("button", { name: /subscribe now/i }))

    expect(await screen.findByText("Subscription Confirmed!")).toBeDefined()
    expect(screen.getByText(/explorer/i)).toBeDefined()
  })

  it("shows error message on failure", async () => {
    mockSubscribe.mockResolvedValue({
      success: false,
      error: { code: "ALREADY_SUBSCRIBED", message: "You already have an active subscription." },
    })

    const user = userEvent.setup()
    render(<SubscriptionPlanSelector hasActiveSubscription={false} />)
    await user.click(screen.getByRole("radio", { name: /explorer/i }))
    await user.click(screen.getByRole("button", { name: /subscribe now/i }))

    expect(await screen.findByRole("alert")).toBeDefined()
    expect(screen.getByText("You already have an active subscription.")).toBeDefined()
  })

  it("shows existing subscription message when hasActiveSubscription is true", () => {
    render(<SubscriptionPlanSelector hasActiveSubscription={true} currentPlan="Explorer" />)
    expect(screen.getByText(/already have an active subscription/i)).toBeDefined()
  })
})
