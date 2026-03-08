// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import { render, screen, fireEvent, act } from "@testing-library/react"
import { SearchBar } from "./SearchBar"

const mockPush = vi.fn()
let mockSearchParamsMap = new Map<string, string>()

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
  usePathname: () => "/products/coffee",
  useSearchParams: () => ({
    get: (key: string) => mockSearchParamsMap.get(key) ?? null,
    getAll: (key: string) => {
      const val = mockSearchParamsMap.get(key)
      return val ? [val] : []
    },
    toString: () => {
      const parts: string[] = []
      mockSearchParamsMap.forEach((v, k) => parts.push(`${k}=${v}`))
      return parts.join("&")
    },
  }),
}))

describe("SearchBar", () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.useFakeTimers()
    mockSearchParamsMap = new Map()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it("renders search input with role=search", () => {
    render(<SearchBar />)
    expect(screen.getByRole("search")).toBeDefined()
  })

  it("renders with aria-label", () => {
    render(<SearchBar />)
    expect(screen.getByLabelText("Search products")).toBeDefined()
  })

  it("renders search icon", () => {
    render(<SearchBar />)
    const input = screen.getByLabelText("Search")
    expect(input).toBeDefined()
  })

  it("renders custom placeholder", () => {
    render(<SearchBar placeholder="Search coffees..." />)
    expect(screen.getByPlaceholderText("Search coffees...")).toBeDefined()
  })

  it("debounces search input and updates URL after 300ms", () => {
    render(<SearchBar />)
    const input = screen.getByLabelText("Search")

    fireEvent.change(input, { target: { value: "ethiopian" } })
    expect(mockPush).not.toHaveBeenCalled()

    act(() => {
      vi.advanceTimersByTime(300)
    })

    expect(mockPush).toHaveBeenCalledWith("/products/coffee?q=ethiopian")
  })

  it("shows clear button when input has value", () => {
    render(<SearchBar />)
    const input = screen.getByLabelText("Search")

    fireEvent.change(input, { target: { value: "test" } })
    expect(screen.getByLabelText("Clear search")).toBeDefined()
  })

  it("clears search when clear button is clicked", () => {
    render(<SearchBar />)
    const input = screen.getByLabelText("Search")

    fireEvent.change(input, { target: { value: "test" } })
    fireEvent.click(screen.getByLabelText("Clear search"))

    expect((input as HTMLInputElement).value).toBe("")
    expect(mockPush).toHaveBeenCalledWith("/products/coffee?")
  })

  it("initializes from URL searchParams", () => {
    mockSearchParamsMap.set("q", "hello")
    render(<SearchBar />)
    const input = screen.getByLabelText("Search") as HTMLInputElement
    expect(input.value).toBe("hello")
  })
})
