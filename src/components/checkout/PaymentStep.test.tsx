// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { PaymentStep } from "./PaymentStep"

describe("PaymentStep", () => {
  const mockOnBack = vi.fn()
  const mockOnSubmit = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("renders all form fields", () => {
    render(<PaymentStep onBack={mockOnBack} onSubmit={mockOnSubmit} isProcessing={false} />)

    expect(screen.getByLabelText("Name on Card")).toBeTruthy()
    expect(screen.getByLabelText("Card Number")).toBeTruthy()
    expect(screen.getByLabelText("Month")).toBeTruthy()
    expect(screen.getByLabelText("Year")).toBeTruthy()
    expect(screen.getByLabelText("CVC")).toBeTruthy()
  })

  it("renders the heading", () => {
    render(<PaymentStep onBack={mockOnBack} onSubmit={mockOnSubmit} isProcessing={false} />)
    expect(screen.getByText("Payment Details")).toBeTruthy()
  })

  it("renders Back and Place Order buttons", () => {
    render(<PaymentStep onBack={mockOnBack} onSubmit={mockOnSubmit} isProcessing={false} />)
    expect(screen.getByRole("button", { name: "Back" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Place Order" })).toBeTruthy()
  })

  it("calls onBack when Back button is clicked", async () => {
    const user = userEvent.setup()
    render(<PaymentStep onBack={mockOnBack} onSubmit={mockOnSubmit} isProcessing={false} />)

    await user.click(screen.getByRole("button", { name: "Back" }))
    expect(mockOnBack).toHaveBeenCalledOnce()
  })

  it("shows Processing... text when isProcessing is true", () => {
    render(<PaymentStep onBack={mockOnBack} onSubmit={mockOnSubmit} isProcessing={true} />)
    expect(screen.getByRole("button", { name: "Processing..." })).toBeTruthy()
    expect(screen.queryByRole("button", { name: "Place Order" })).toBeNull()
  })

  it("disables all inputs when isProcessing is true", () => {
    render(<PaymentStep onBack={mockOnBack} onSubmit={mockOnSubmit} isProcessing={true} />)

    expect((screen.getByLabelText("Name on Card") as HTMLInputElement).disabled).toBe(true)
    expect((screen.getByLabelText("Card Number") as HTMLInputElement).disabled).toBe(true)
    expect((screen.getByLabelText("Month") as HTMLInputElement).disabled).toBe(true)
    expect((screen.getByLabelText("Year") as HTMLInputElement).disabled).toBe(true)
    expect((screen.getByLabelText("CVC") as HTMLInputElement).disabled).toBe(true)
  })

  it("disables Back button when isProcessing is true", () => {
    render(<PaymentStep onBack={mockOnBack} onSubmit={mockOnSubmit} isProcessing={true} />)
    expect((screen.getByRole("button", { name: "Back" }) as HTMLButtonElement).disabled).toBe(true)
  })

  it("shows test mode information in non-production", () => {
    render(<PaymentStep onBack={mockOnBack} onSubmit={mockOnSubmit} isProcessing={false} />)
    expect(screen.getByRole("note", { name: "Test mode information" })).toBeTruthy()
    expect(screen.getByText("Test Mode")).toBeTruthy()
  })

  it("calls onSubmit with valid data", async () => {
    const user = userEvent.setup()
    render(<PaymentStep onBack={mockOnBack} onSubmit={mockOnSubmit} isProcessing={false} />)

    await user.type(screen.getByLabelText("Name on Card"), "Jane Doe")
    await user.type(screen.getByLabelText("Card Number"), "4242424242424242")
    await user.type(screen.getByLabelText("Month"), "12")
    await user.type(screen.getByLabelText("Year"), "27")
    await user.type(screen.getByLabelText("CVC"), "123")

    await user.click(screen.getByRole("button", { name: "Place Order" }))

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledOnce()
    })

    expect(mockOnSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        nameOnCard: "Jane Doe",
        cardNumber: "4242424242424242",
        expiryMonth: "12",
        expiryYear: "27",
        cvc: "123",
      }),
      expect.anything()
    )
  })

  it("shows validation errors when submitting empty form", async () => {
    const user = userEvent.setup()
    render(<PaymentStep onBack={mockOnBack} onSubmit={mockOnSubmit} isProcessing={false} />)

    await user.click(screen.getByRole("button", { name: "Place Order" }))

    await waitFor(() => {
      expect(screen.getAllByRole("alert").length).toBeGreaterThan(0)
    })

    expect(mockOnSubmit).not.toHaveBeenCalled()
  })

  it("shows error for invalid card number", async () => {
    const user = userEvent.setup()
    render(<PaymentStep onBack={mockOnBack} onSubmit={mockOnSubmit} isProcessing={false} />)

    await user.type(screen.getByLabelText("Card Number"), "1234")
    await user.click(screen.getByRole("button", { name: "Place Order" }))

    await waitFor(() => {
      expect(screen.getByText("Please enter a valid 16-digit card number")).toBeTruthy()
    })
  })

  it("shows error for invalid expiry month", async () => {
    const user = userEvent.setup()
    render(<PaymentStep onBack={mockOnBack} onSubmit={mockOnSubmit} isProcessing={false} />)

    await user.type(screen.getByLabelText("Month"), "13")
    await user.click(screen.getByRole("button", { name: "Place Order" }))

    await waitFor(() => {
      expect(screen.getByText("Please enter a valid month (01-12)")).toBeTruthy()
    })
  })
})
