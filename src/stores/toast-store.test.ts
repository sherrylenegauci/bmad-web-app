// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest"

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
    warning: vi.fn(),
    info: vi.fn(),
  },
}))

import { toast } from "sonner"
import { showToast } from "./toast-store"

describe("showToast", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("calls toast.success with correct message and default duration", () => {
    showToast("Item added", "success")
    expect(toast.success).toHaveBeenCalledWith("Item added", { duration: 4000 })
  })

  it("calls toast.error with correct message and 6s duration", () => {
    showToast("Something went wrong", "error")
    expect(toast.error).toHaveBeenCalledWith("Something went wrong", { duration: 6000 })
  })

  it("calls toast.warning with correct message and default duration", () => {
    showToast("Stock is low", "warning")
    expect(toast.warning).toHaveBeenCalledWith("Stock is low", { duration: 4000 })
  })

  it("calls toast.info with correct message and default duration", () => {
    showToast("Your order is being processed", "info")
    expect(toast.info).toHaveBeenCalledWith("Your order is being processed", { duration: 4000 })
  })

  it("defaults to success variant when no variant specified", () => {
    showToast("Done")
    expect(toast.success).toHaveBeenCalledWith("Done", { duration: 4000 })
  })

  it("passes action option through to toast call", () => {
    const action = { label: "Undo", onClick: vi.fn() }
    showToast("Item removed", "success", { action })
    expect(toast.success).toHaveBeenCalledWith("Item removed", {
      duration: 4000,
      action,
    })
  })

  it("allows custom duration override", () => {
    showToast("Custom", "info", { duration: 10000 })
    expect(toast.info).toHaveBeenCalledWith("Custom", { duration: 10000 })
  })
})
