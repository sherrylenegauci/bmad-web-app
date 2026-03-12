// @vitest-environment jsdom
import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { createRef } from "react"
import { PasswordInput } from "./password-input"

function getInput() {
  return document.getElementById("pw") as HTMLInputElement
}

describe("PasswordInput", () => {
  it("renders as password type by default", () => {
    render(<PasswordInput id="pw" />)
    expect(getInput().type).toBe("password")
  })

  it("toggles to text type when show button is clicked", async () => {
    const user = userEvent.setup()
    render(<PasswordInput id="pw" />)
    const toggle = screen.getByRole("button", { name: "Show password" })

    await user.click(toggle)
    expect(getInput().type).toBe("text")
    expect(toggle.getAttribute("aria-label")).toBe("Hide password")
  })

  it("toggles back to password type when hide button is clicked", async () => {
    const user = userEvent.setup()
    render(<PasswordInput id="pw" />)
    const toggle = screen.getByRole("button", { name: "Show password" })

    await user.click(toggle)
    expect(getInput().type).toBe("text")

    await user.click(toggle)
    expect(getInput().type).toBe("password")
    expect(toggle.getAttribute("aria-label")).toBe("Show password")
  })

  it("forwards ref to the input element", () => {
    const ref = createRef<HTMLInputElement>()
    render(<PasswordInput id="pw" ref={ref} />)
    expect(ref.current).toBeInstanceOf(HTMLInputElement)
    expect(ref.current?.id).toBe("pw")
  })

  it("has tabIndex={-1} on the toggle button", () => {
    render(<PasswordInput id="pw" />)
    const toggle = screen.getByRole("button", { name: "Show password" })
    expect(toggle.getAttribute("tabindex")).toBe("-1")
  })

  it("passes through additional props", () => {
    render(<PasswordInput id="pw" autoComplete="new-password" aria-invalid={true} />)
    expect(getInput().getAttribute("autocomplete")).toBe("new-password")
    expect(getInput().getAttribute("aria-invalid")).toBe("true")
  })
})
