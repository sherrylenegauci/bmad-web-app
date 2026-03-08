// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen } from "@testing-library/react"

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    refresh: vi.fn(),
  }),
}))

vi.mock("@/app/actions/checkout", () => ({
  registerPostCheckout: vi.fn().mockResolvedValue({ success: true, data: { email: "test@example.com" } }),
}))

import { PostCheckoutRegistration } from "./PostCheckoutRegistration"

describe("PostCheckoutRegistration", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("renders the registration form", () => {
    render(<PostCheckoutRegistration orderId="order-123" guestEmail={null} />)

    expect(screen.getByText("Save your order history")).toBeTruthy()
    expect(screen.getByText(/Create a free account/)).toBeTruthy()
    expect(screen.getByLabelText("Name")).toBeTruthy()
    expect(screen.getByLabelText("Email")).toBeTruthy()
    expect(screen.getByLabelText("Password")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Create account" })).toBeTruthy()
  })

  it("pre-fills email when guestEmail is provided", () => {
    render(<PostCheckoutRegistration orderId="order-123" guestEmail="guest@example.com" />)

    const emailInput = screen.getByLabelText("Email") as HTMLInputElement
    expect(emailInput.value).toBe("guest@example.com")
    expect(emailInput.readOnly).toBe(true)
  })

  it("does not set email to readonly when guestEmail is null", () => {
    render(<PostCheckoutRegistration orderId="order-123" guestEmail={null} />)

    const emailInput = screen.getByLabelText("Email") as HTMLInputElement
    expect(emailInput.readOnly).toBe(false)
  })
})
