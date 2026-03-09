// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import { render, screen, fireEvent, act } from "@testing-library/react"
import "@testing-library/jest-dom/vitest"
import { Toast } from "./Toast"

const mockDismissToast = vi.fn()

let mockMessage: string | null = null
let mockOnUndo: (() => void) | null = null

vi.mock("@/stores/toast-store", () => ({
  useToastStore: (selector: (s: Record<string, unknown>) => unknown) =>
    selector({
      message: mockMessage,
      onUndo: mockOnUndo,
      dismissToast: mockDismissToast,
    }),
}))

describe("Toast", () => {
  beforeEach(() => {
    mockMessage = null
    mockOnUndo = null
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it("renders null when no message", () => {
    const { container } = render(<Toast />)
    expect(container.innerHTML).toBe("")
  })

  it("renders message when provided", () => {
    mockMessage = "Item added to cart"
    render(<Toast />)
    expect(screen.getByText("Item added to cart")).toBeInTheDocument()
  })

  it("renders with role=status and aria-live=polite", () => {
    mockMessage = "Something happened"
    render(<Toast />)
    const status = screen.getByRole("status")
    expect(status).toHaveAttribute("aria-live", "polite")
  })

  it("does not show Undo button when onUndo is null", () => {
    mockMessage = "No undo available"
    render(<Toast />)
    expect(screen.queryByText("Undo")).not.toBeInTheDocument()
  })

  it("shows Undo button when onUndo is provided", () => {
    mockMessage = "Item removed"
    mockOnUndo = vi.fn()
    render(<Toast />)
    expect(screen.getByText("Undo")).toBeInTheDocument()
  })

  it("calls dismissToast when close button clicked", () => {
    mockMessage = "Dismiss me"
    render(<Toast />)
    fireEvent.click(screen.getByLabelText("Dismiss notification"))
    expect(mockDismissToast).toHaveBeenCalledOnce()
  })

  it("calls onUndo and dismissToast when Undo clicked", () => {
    mockMessage = "Item removed"
    mockOnUndo = vi.fn()
    render(<Toast />)
    fireEvent.click(screen.getByText("Undo"))
    expect(mockOnUndo).toHaveBeenCalledOnce()
    expect(mockDismissToast).toHaveBeenCalledOnce()
  })

  it("auto-dismisses after 4 seconds", () => {
    vi.useFakeTimers()
    mockMessage = "Auto dismiss me"
    render(<Toast />)

    expect(mockDismissToast).not.toHaveBeenCalled()

    act(() => {
      vi.advanceTimersByTime(4000)
    })

    expect(mockDismissToast).toHaveBeenCalledOnce()
  })

  it("does not auto-dismiss before 4 seconds", () => {
    vi.useFakeTimers()
    mockMessage = "Still showing"
    render(<Toast />)

    act(() => {
      vi.advanceTimersByTime(3999)
    })

    expect(mockDismissToast).not.toHaveBeenCalled()
  })
})
