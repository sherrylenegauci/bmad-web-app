// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import { LogoutButton } from "./logout-button"

const mockPush = vi.fn()
const mockRefresh = vi.fn()
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush, refresh: mockRefresh }),
}))

const mockLogoutUser = vi.fn()
vi.mock("@/app/actions/auth", () => ({
  logoutUser: (...args: unknown[]) => mockLogoutUser(...args),
}))

describe("LogoutButton", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("renders sign out button", () => {
    render(<LogoutButton />)
    expect(screen.getByRole("button", { name: /sign out/i })).toBeDefined()
  })

  it("calls logoutUser and redirects to home on click", async () => {
    mockLogoutUser.mockResolvedValue(undefined)

    render(<LogoutButton />)
    fireEvent.click(screen.getByRole("button", { name: /sign out/i }))

    await waitFor(() => {
      expect(mockLogoutUser).toHaveBeenCalled()
      expect(mockPush).toHaveBeenCalledWith("/")
      expect(mockRefresh).toHaveBeenCalled()
    })
  })

  it("shows signing out state while loading", async () => {
    let resolve: (v: unknown) => void
    mockLogoutUser.mockReturnValue(new Promise((r) => { resolve = r }))

    render(<LogoutButton />)
    fireEvent.click(screen.getByRole("button", { name: /sign out/i }))

    await waitFor(() => {
      expect(screen.getByText(/signing out/i)).toBeDefined()
    })

    const btn = screen.getByRole("button") as HTMLButtonElement
    expect(btn.disabled).toBe(true)

    resolve!(undefined)

    await waitFor(() => {
      expect(screen.getByText(/sign out/i)).toBeDefined()
    })
  })
})
