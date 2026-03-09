// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { DetailsStep } from "./DetailsStep"

describe("DetailsStep", () => {
  const mockOnNext = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("renders all form fields", () => {
    render(<DetailsStep onNext={mockOnNext} />)

    expect(screen.getByLabelText("Email")).toBeTruthy()
    expect(screen.getByLabelText("Full Name")).toBeTruthy()
    expect(screen.getByLabelText("Address Line 1")).toBeTruthy()
    expect(screen.getByLabelText("Address Line 2 (optional)")).toBeTruthy()
    expect(screen.getByLabelText("City")).toBeTruthy()
    expect(screen.getByLabelText("Postcode")).toBeTruthy()
  })

  it("renders the heading", () => {
    render(<DetailsStep onNext={mockOnNext} />)
    expect(screen.getByText("Your Details")).toBeTruthy()
  })

  it("renders the submit button", () => {
    render(<DetailsStep onNext={mockOnNext} />)
    expect(screen.getByRole("button", { name: "Continue to Payment" })).toBeTruthy()
  })

  it("pre-fills default values when provided", () => {
    render(
      <DetailsStep
        onNext={mockOnNext}
        defaultValues={{ email: "test@example.com", name: "John Doe" }}
      />
    )

    expect((screen.getByLabelText("Email") as HTMLInputElement).value).toBe("test@example.com")
    expect((screen.getByLabelText("Full Name") as HTMLInputElement).value).toBe("John Doe")
  })

  it("calls onNext with valid data on submit", async () => {
    const user = userEvent.setup()
    render(<DetailsStep onNext={mockOnNext} />)

    await user.type(screen.getByLabelText("Email"), "test@example.com")
    await user.type(screen.getByLabelText("Full Name"), "Jane Doe")
    await user.type(screen.getByLabelText("Address Line 1"), "123 Main St")
    await user.type(screen.getByLabelText("City"), "London")
    await user.type(screen.getByLabelText("Postcode"), "SW1A 1AA")

    await user.click(screen.getByRole("button", { name: "Continue to Payment" }))

    await waitFor(() => {
      expect(mockOnNext).toHaveBeenCalledOnce()
    })

    expect(mockOnNext).toHaveBeenCalledWith(
      expect.objectContaining({
        email: "test@example.com",
        name: "Jane Doe",
        addressLine1: "123 Main St",
        city: "London",
        postcode: "SW1A 1AA",
        country: "GB",
      }),
      expect.anything()
    )
  })

  it("shows validation errors when submitting empty form", async () => {
    const user = userEvent.setup()
    render(<DetailsStep onNext={mockOnNext} />)

    await user.click(screen.getByRole("button", { name: "Continue to Payment" }))

    await waitFor(() => {
      expect(screen.getAllByRole("alert").length).toBeGreaterThan(0)
    })

    expect(mockOnNext).not.toHaveBeenCalled()
  })

  it("shows email validation error for invalid email", async () => {
    const user = userEvent.setup()
    render(<DetailsStep onNext={mockOnNext} />)

    await user.type(screen.getByLabelText("Email"), "not-an-email")
    await user.click(screen.getByRole("button", { name: "Continue to Payment" }))

    await waitFor(() => {
      expect(screen.getByText("Please enter a valid email address")).toBeTruthy()
    })
  })

  it("sets aria-invalid on fields with errors", async () => {
    const user = userEvent.setup()
    render(<DetailsStep onNext={mockOnNext} />)

    await user.click(screen.getByRole("button", { name: "Continue to Payment" }))

    await waitFor(() => {
      expect(screen.getByLabelText("Email").getAttribute("aria-invalid")).toBe("true")
    })
  })
})
