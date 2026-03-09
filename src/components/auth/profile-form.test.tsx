// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import { ProfileForm } from "./profile-form"

const mockRefresh = vi.fn()
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), refresh: mockRefresh }),
}))

const mockUpdateProfile = vi.fn()
vi.mock("@/app/actions/auth", () => ({
  updateProfile: (...args: unknown[]) => mockUpdateProfile(...args),
}))

const defaultUser = { name: "Jane Doe", email: "jane@example.com" }

describe("ProfileForm", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("renders name input with default value", () => {
    render(<ProfileForm user={defaultUser} />)
    const nameInput = screen.getByLabelText(/name/i) as HTMLInputElement
    expect(nameInput.value).toBe("Jane Doe")
  })

  it("renders email as disabled", () => {
    render(<ProfileForm user={defaultUser} />)
    const emailInput = screen.getByLabelText(/email/i) as HTMLInputElement
    expect(emailInput.disabled).toBe(true)
    expect(emailInput.value).toBe("jane@example.com")
  })

  it("shows email cannot be changed hint", () => {
    render(<ProfileForm user={defaultUser} />)
    expect(screen.getByText(/email cannot be changed/i)).toBeDefined()
  })

  it("shows save changes button", () => {
    render(<ProfileForm user={defaultUser} />)
    expect(screen.getByRole("button", { name: /save changes/i })).toBeDefined()
  })

  it("shows success message and refreshes on successful update", async () => {
    mockUpdateProfile.mockResolvedValue({ success: true })

    render(<ProfileForm user={defaultUser} />)
    fireEvent.change(screen.getByLabelText(/name/i), {
      target: { value: "New Name" },
    })
    fireEvent.click(screen.getByRole("button", { name: /save changes/i }))

    await waitFor(() => {
      expect(screen.getByText(/profile updated successfully/i)).toBeDefined()
    })
    expect(mockRefresh).toHaveBeenCalled()
  })

  it("shows server error message on failed update", async () => {
    mockUpdateProfile.mockResolvedValue({
      success: false,
      error: { message: "Name already taken." },
    })

    render(<ProfileForm user={defaultUser} />)
    fireEvent.change(screen.getByLabelText(/name/i), {
      target: { value: "New Name" },
    })
    fireEvent.click(screen.getByRole("button", { name: /save changes/i }))

    await waitFor(() => {
      expect(screen.getByText(/name already taken/i)).toBeDefined()
    })
  })

  it("shows generic error when updateProfile throws", async () => {
    mockUpdateProfile.mockRejectedValue(new Error("network error"))

    render(<ProfileForm user={defaultUser} />)
    fireEvent.change(screen.getByLabelText(/name/i), {
      target: { value: "New Name" },
    })
    fireEvent.click(screen.getByRole("button", { name: /save changes/i }))

    await waitFor(() => {
      expect(screen.getByText(/something went wrong/i)).toBeDefined()
    })
  })

  it("shows saving state while submitting", async () => {
    let resolve: (v: unknown) => void
    mockUpdateProfile.mockReturnValue(new Promise((r) => { resolve = r }))

    render(<ProfileForm user={defaultUser} />)
    fireEvent.change(screen.getByLabelText(/name/i), {
      target: { value: "New Name" },
    })
    fireEvent.click(screen.getByRole("button", { name: /save changes/i }))

    await waitFor(() => {
      expect(screen.getByText(/saving/i)).toBeDefined()
    })

    resolve!({ success: true })

    await waitFor(() => {
      expect(screen.getByRole("button", { name: /save changes/i })).toBeDefined()
    })
  })
})
