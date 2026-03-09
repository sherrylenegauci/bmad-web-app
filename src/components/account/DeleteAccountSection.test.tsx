// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import { DeleteAccountSection } from "./DeleteAccountSection"

const mockPush = vi.fn()
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
}))

const mockDeleteAccount = vi.fn()
vi.mock("@/app/actions/account", () => ({
  deleteAccount: (...args: unknown[]) => mockDeleteAccount(...args),
}))

describe("DeleteAccountSection", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("shows delete button initially", () => {
    render(<DeleteAccountSection />)
    expect(screen.getByRole("button", { name: /delete account/i })).toBeDefined()
  })

  it("shows confirmation UI after clicking delete", () => {
    render(<DeleteAccountSection />)
    fireEvent.click(screen.getByRole("button", { name: /delete account/i }))
    expect(screen.getByText(/permanently delete all your data/i)).toBeDefined()
    expect(screen.getByLabelText(/confirmation input/i)).toBeDefined()
  })

  it("disables confirm button until DELETE is typed", () => {
    render(<DeleteAccountSection />)
    fireEvent.click(screen.getByRole("button", { name: /delete account/i }))
    const confirmBtn = screen.getByRole("button", { name: /permanently delete/i })
    expect((confirmBtn as HTMLButtonElement).disabled).toBe(true)

    fireEvent.change(screen.getByLabelText(/confirmation input/i), {
      target: { value: "DELETE" },
    })
    expect((confirmBtn as HTMLButtonElement).disabled).toBe(false)
  })

  it("calls deleteAccount and redirects on success", async () => {
    mockDeleteAccount.mockResolvedValue({ success: true })

    render(<DeleteAccountSection />)
    fireEvent.click(screen.getByRole("button", { name: /delete account/i }))
    fireEvent.change(screen.getByLabelText(/confirmation input/i), {
      target: { value: "DELETE" },
    })
    fireEvent.click(screen.getByRole("button", { name: /permanently delete/i }))

    await waitFor(() => {
      expect(mockDeleteAccount).toHaveBeenCalledWith("DELETE")
      expect(mockPush).toHaveBeenCalledWith("/?deleted=1")
    })
  })

  it("shows error on failure", async () => {
    mockDeleteAccount.mockResolvedValue({
      success: false,
      error: { code: "DELETE_FAILED", message: "Something went wrong." },
    })

    render(<DeleteAccountSection />)
    fireEvent.click(screen.getByRole("button", { name: /delete account/i }))
    fireEvent.change(screen.getByLabelText(/confirmation input/i), {
      target: { value: "DELETE" },
    })
    fireEvent.click(screen.getByRole("button", { name: /permanently delete/i }))

    await waitFor(() => {
      expect(screen.getByText(/something went wrong/i)).toBeDefined()
    })
  })

  it("cancels and hides confirmation UI", () => {
    render(<DeleteAccountSection />)
    fireEvent.click(screen.getByRole("button", { name: /delete account/i }))
    expect(screen.getByLabelText(/confirmation input/i)).toBeDefined()

    fireEvent.click(screen.getByRole("button", { name: /cancel/i }))
    expect(screen.queryByLabelText(/confirmation input/i)).toBeNull()
  })

  it("describes the action as permanent", () => {
    render(<DeleteAccountSection />)
    expect(screen.getByText(/cannot be undone/i)).toBeDefined()
  })
})
