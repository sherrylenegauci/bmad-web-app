// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest"
import { render } from "@testing-library/react"
import { AccountDeletedToast } from "./AccountDeletedToast"

const mockGet = vi.fn()
vi.mock("next/navigation", () => ({
  useSearchParams: () => ({ get: mockGet }),
}))

const mockShowToast = vi.fn()
vi.mock("@/stores/toast-store", () => ({
  useToastStore: (selector: (s: { showToast: typeof mockShowToast }) => unknown) =>
    selector({ showToast: mockShowToast }),
}))

const mockReplaceState = vi.fn()
Object.defineProperty(window, "history", {
  value: { replaceState: mockReplaceState },
  writable: true,
})

describe("AccountDeletedToast", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("shows toast when deleted=1 is in search params", () => {
    mockGet.mockReturnValue("1")
    render(<AccountDeletedToast />)
    expect(mockShowToast).toHaveBeenCalledWith("Your account has been permanently deleted.")
  })

  it("clears the URL param after showing toast", () => {
    mockGet.mockReturnValue("1")
    render(<AccountDeletedToast />)
    expect(mockReplaceState).toHaveBeenCalledWith({}, "", "/")
  })

  it("does not show toast when deleted param is absent", () => {
    mockGet.mockReturnValue(null)
    render(<AccountDeletedToast />)
    expect(mockShowToast).not.toHaveBeenCalled()
  })

  it("does not show toast when deleted param is not 1", () => {
    mockGet.mockReturnValue("0")
    render(<AccountDeletedToast />)
    expect(mockShowToast).not.toHaveBeenCalled()
  })

  it("renders nothing (returns null)", () => {
    mockGet.mockReturnValue(null)
    const { container } = render(<AccountDeletedToast />)
    expect(container.innerHTML).toBe("")
  })
})
