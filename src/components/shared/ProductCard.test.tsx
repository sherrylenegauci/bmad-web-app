// @vitest-environment jsdom
import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import { ProductCard } from "./ProductCard"

// Mock next/link
vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string; [key: string]: unknown }) => (
    <a href={href} {...props}>{children}</a>
  ),
}))

// Mock next/image
vi.mock("next/image", () => ({
  default: ({ alt, ...props }: { alt: string; [key: string]: unknown }) => (
    <img alt={alt} {...props} />
  ),
}))

const mockCoffeeProduct = {
  name: "Ethiopian Yirgacheffe",
  slug: "ethiopian-yirgacheffe",
  price: 1499,
  stock_level: 25,
  image_url: null,
}

describe("ProductCard", () => {
  it("renders product name", () => {
    render(
      <ProductCard
        product={mockCoffeeProduct}
        type="coffee"
        attributes="Ethiopia · Light"
      />
    )
    expect(screen.getByText("Ethiopian Yirgacheffe")).toBeDefined()
  })

  it("renders attributes text", () => {
    render(
      <ProductCard
        product={mockCoffeeProduct}
        type="coffee"
        attributes="Ethiopia · Light"
      />
    )
    expect(screen.getByText("Ethiopia · Light")).toBeDefined()
  })

  it("renders formatted price", () => {
    const { container } = render(
      <ProductCard
        product={mockCoffeeProduct}
        type="coffee"
        attributes="Ethiopia · Light"
      />
    )
    expect(container.textContent).toContain("£14.99")
  })

  it("links to correct coffee detail page", () => {
    render(
      <ProductCard
        product={mockCoffeeProduct}
        type="coffee"
        attributes="Ethiopia · Light"
      />
    )
    const link = screen.getByRole("link")
    expect(link.getAttribute("href")).toBe("/products/coffee/ethiopian-yirgacheffe")
  })

  it("links to correct vinyl detail page", () => {
    render(
      <ProductCard
        product={{ ...mockCoffeeProduct, slug: "blue-train" }}
        type="vinyl"
        attributes="John Coltrane · Jazz"
      />
    )
    const link = screen.getByRole("link")
    expect(link.getAttribute("href")).toBe("/products/vinyl/blue-train")
  })

  it("shows stock indicator", () => {
    render(
      <ProductCard
        product={mockCoffeeProduct}
        type="coffee"
        attributes="Ethiopia · Light"
      />
    )
    expect(screen.getByText("In Stock")).toBeDefined()
  })

  it("shows out of stock indicator", () => {
    render(
      <ProductCard
        product={{ ...mockCoffeeProduct, stock_level: 0 }}
        type="coffee"
        attributes="Ethiopia · Light"
      />
    )
    expect(screen.getByText("Out of Stock")).toBeDefined()
  })

  it("renders gradient placeholder when no image", () => {
    render(
      <ProductCard
        product={mockCoffeeProduct}
        type="coffee"
        attributes="Ethiopia · Light"
      />
    )
    const imgPlaceholder = screen.getByRole("img")
    expect(imgPlaceholder.getAttribute("aria-label")).toBe("Ethiopian Yirgacheffe coffee")
  })

  it("renders image when image_url provided", () => {
    render(
      <ProductCard
        product={{ ...mockCoffeeProduct, image_url: "/images/coffee.jpg" }}
        type="coffee"
        attributes="Ethiopia · Light"
      />
    )
    const img = screen.getByAltText("Ethiopian Yirgacheffe coffee")
    expect(img).toBeDefined()
  })
})
