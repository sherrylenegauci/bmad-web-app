// @vitest-environment jsdom
import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { Breadcrumbs } from "./Breadcrumbs"

describe("Breadcrumbs", () => {
  const items = [
    { label: "Home", href: "/" },
    { label: "Coffee", href: "/products/coffee" },
    { label: "Ethiopian Yirgacheffe" },
  ]

  it("renders a nav element with aria-label", () => {
    render(<Breadcrumbs items={items} />)
    const nav = screen.getByRole("navigation", { name: "Breadcrumb" })
    expect(nav).toBeDefined()
  })

  it("renders an ordered list with correct number of items", () => {
    render(<Breadcrumbs items={items} />)
    const list = screen.getByRole("list")
    expect(list.tagName).toBe("OL")
    const listItems = screen.getAllByRole("listitem")
    expect(listItems).toHaveLength(3)
  })

  it("renders non-current items as links with correct hrefs", () => {
    render(<Breadcrumbs items={items} />)
    const homeLink = screen.getByText("Home")
    expect(homeLink.tagName).toBe("A")
    expect(homeLink.getAttribute("href")).toBe("/")

    const coffeeLink = screen.getByText("Coffee")
    expect(coffeeLink.tagName).toBe("A")
    expect(coffeeLink.getAttribute("href")).toBe("/products/coffee")
  })

  it("renders current (last) item as span with aria-current=page", () => {
    render(<Breadcrumbs items={items} />)
    const current = screen.getByText("Ethiopian Yirgacheffe")
    expect(current.tagName).toBe("SPAN")
    expect(current.getAttribute("aria-current")).toBe("page")
  })

  it("renders separators with aria-hidden", () => {
    const { container } = render(<Breadcrumbs items={items} />)
    const separators = container.querySelectorAll("[aria-hidden='true']")
    // ChevronRight SVGs as separators (at least 2 for 3 items, plus possible ellipsis)
    expect(separators.length).toBeGreaterThanOrEqual(2)
  })

  it("hides early items on mobile via CSS classes", () => {
    render(<Breadcrumbs items={items} />)
    // "Home" list item should have hidden sm:flex classes
    const homeItem = screen.getByText("Home").closest("li")
    expect(homeItem?.className).toContain("hidden")
    expect(homeItem?.className).toContain("sm:flex")
  })
})
