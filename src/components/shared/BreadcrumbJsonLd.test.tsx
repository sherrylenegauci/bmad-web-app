// @vitest-environment jsdom
import { describe, it, expect } from "vitest"
import { render } from "@testing-library/react"
import { BreadcrumbJsonLd } from "./BreadcrumbJsonLd"

describe("BreadcrumbJsonLd", () => {
  const items = [
    { label: "Home", href: "/" },
    { label: "Coffee", href: "/products/coffee" },
    { label: "Ethiopian Yirgacheffe" },
  ]

  it("renders a script tag with type application/ld+json", () => {
    const { container } = render(<BreadcrumbJsonLd items={items} />)
    const script = container.querySelector('script[type="application/ld+json"]')
    expect(script).not.toBeNull()
  })

  it("outputs valid BreadcrumbList JSON-LD", () => {
    const { container } = render(<BreadcrumbJsonLd items={items} />)
    const script = container.querySelector('script[type="application/ld+json"]')
    const data = JSON.parse(script!.textContent!)

    expect(data["@context"]).toBe("https://schema.org")
    expect(data["@type"]).toBe("BreadcrumbList")
    expect(data.itemListElement).toHaveLength(3)
  })

  it("has correct positions, names, and item URLs", () => {
    const { container } = render(<BreadcrumbJsonLd items={items} />)
    const script = container.querySelector('script[type="application/ld+json"]')
    const data = JSON.parse(script!.textContent!)
    const elements = data.itemListElement

    expect(elements[0].position).toBe(1)
    expect(elements[0].name).toBe("Home")
    expect(elements[0].item).toContain("/")

    expect(elements[1].position).toBe(2)
    expect(elements[1].name).toBe("Coffee")
    expect(elements[1].item).toContain("/products/coffee")

    expect(elements[2].position).toBe(3)
    expect(elements[2].name).toBe("Ethiopian Yirgacheffe")
    // Last item has no href, so item should be undefined
    expect(elements[2].item).toBeUndefined()
  })
})
