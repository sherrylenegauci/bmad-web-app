// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from "vitest"
import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { ErrorFallback } from "./ErrorFallback"

afterEach(cleanup)

describe("ErrorFallback", () => {
  it("renders default title and message", () => {
    render(<ErrorFallback />)
    expect(screen.getByRole("heading", { name: /something went wrong/i })).toBeDefined()
    expect(screen.getByText(/sorry for the inconvenience/i)).toBeDefined()
  })

  it("renders custom title and message", () => {
    render(<ErrorFallback title="Oops" message="Custom error message" />)
    expect(screen.getByRole("heading", { name: /oops/i })).toBeDefined()
    expect(screen.getByText(/custom error message/i)).toBeDefined()
  })

  it("does not render try again button when reset is not provided", () => {
    render(<ErrorFallback />)
    expect(screen.queryByRole("button", { name: /try again/i })).toBeNull()
  })

  it("renders try again button when reset is provided", () => {
    const reset = vi.fn()
    render(<ErrorFallback reset={reset} />)
    expect(screen.getByRole("button", { name: /try again/i })).toBeDefined()
  })

  it("calls reset when try again is clicked", () => {
    const reset = vi.fn()
    render(<ErrorFallback reset={reset} />)
    fireEvent.click(screen.getByRole("button", { name: /try again/i }))
    expect(reset).toHaveBeenCalledOnce()
  })

  it("shows error message in development mode", () => {
    vi.stubEnv("NODE_ENV", "development")

    render(<ErrorFallback error={new Error("Test error details")} />)
    expect(screen.getByText("Test error details")).toBeDefined()

    vi.unstubAllEnvs()
  })

  it("hides error message in production mode", () => {
    vi.stubEnv("NODE_ENV", "production")

    render(<ErrorFallback error={new Error("Secret error")} />)
    expect(screen.queryByText("Secret error")).toBeNull()

    vi.unstubAllEnvs()
  })
})
