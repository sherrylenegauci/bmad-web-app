// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import { Pagination } from "./Pagination"

const mockPush = vi.fn()

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
  useSearchParams: () => ({
    get: () => null,
    getAll: () => [],
    toString: () => "",
  }),
}))

describe("Pagination", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("renders nothing when totalPages is 1", () => {
    const { container } = render(<Pagination currentPage={1} totalPages={1} />)
    expect(container.innerHTML).toBe("")
  })

  it("renders pagination nav with aria-label", () => {
    render(<Pagination currentPage={1} totalPages={3} />)
    expect(screen.getByRole("navigation", { name: "Pagination" })).toBeDefined()
  })

  it("renders Previous and Next buttons", () => {
    render(<Pagination currentPage={2} totalPages={3} />)
    expect(screen.getByText("Previous")).toBeDefined()
    expect(screen.getByText("Next")).toBeDefined()
  })

  it("disables Previous button on first page", () => {
    render(<Pagination currentPage={1} totalPages={3} />)
    const prevBtn = screen.getByLabelText("Previous page")
    expect(prevBtn).toHaveProperty("disabled", true)
  })

  it("disables Next button on last page", () => {
    render(<Pagination currentPage={3} totalPages={3} />)
    const nextBtn = screen.getByLabelText("Next page")
    expect(nextBtn).toHaveProperty("disabled", true)
  })

  it("renders page number buttons", () => {
    render(<Pagination currentPage={1} totalPages={3} />)
    expect(screen.getByLabelText("Page 1")).toBeDefined()
    expect(screen.getByLabelText("Page 2")).toBeDefined()
    expect(screen.getByLabelText("Page 3")).toBeDefined()
  })

  it("marks current page with aria-current", () => {
    render(<Pagination currentPage={2} totalPages={3} />)
    const page2 = screen.getByLabelText("Page 2")
    expect(page2.getAttribute("aria-current")).toBe("page")
  })

  it("navigates to next page on click", () => {
    render(<Pagination currentPage={1} totalPages={3} />)
    fireEvent.click(screen.getByText("Next"))
    expect(mockPush).toHaveBeenCalledWith("?page=2")
  })

  it("navigates to previous page on click", () => {
    render(<Pagination currentPage={2} totalPages={3} />)
    fireEvent.click(screen.getByText("Previous"))
    expect(mockPush).toHaveBeenCalledWith("?")
  })

  it("navigates to specific page on click", () => {
    render(<Pagination currentPage={1} totalPages={3} />)
    fireEvent.click(screen.getByLabelText("Page 3"))
    expect(mockPush).toHaveBeenCalledWith("?page=3")
  })

  it("renders nothing when totalPages is 0", () => {
    const { container } = render(<Pagination currentPage={1} totalPages={0} />)
    expect(container.innerHTML).toBe("")
  })

  it("renders all pages when totalPages <= 7", () => {
    render(<Pagination currentPage={1} totalPages={5} />)
    for (let i = 1; i <= 5; i++) {
      expect(screen.getByLabelText(`Page ${i}`)).toBeDefined()
    }
  })

  it("shows ellipsis for many pages when on page 1", () => {
    render(<Pagination currentPage={1} totalPages={10} />)
    expect(screen.getByLabelText("Page 1")).toBeDefined()
    expect(screen.getByLabelText("Page 2")).toBeDefined()
    expect(screen.getByLabelText("Page 10")).toBeDefined()
    expect(screen.getByText("...")).toBeDefined()
  })

  it("shows ellipsis on both sides for middle page with many pages", () => {
    render(<Pagination currentPage={5} totalPages={10} />)
    expect(screen.getByLabelText("Page 1")).toBeDefined()
    expect(screen.getByLabelText("Page 4")).toBeDefined()
    expect(screen.getByLabelText("Page 5")).toBeDefined()
    expect(screen.getByLabelText("Page 6")).toBeDefined()
    expect(screen.getByLabelText("Page 10")).toBeDefined()
    const ellipses = screen.getAllByText("...")
    expect(ellipses).toHaveLength(2)
  })

  it("shows ellipsis only before when on last page with many pages", () => {
    render(<Pagination currentPage={10} totalPages={10} />)
    expect(screen.getByLabelText("Page 1")).toBeDefined()
    expect(screen.getByLabelText("Page 9")).toBeDefined()
    expect(screen.getByLabelText("Page 10")).toBeDefined()
    const ellipses = screen.getAllByText("...")
    expect(ellipses).toHaveLength(1)
  })

  it("enables both Previous and Next on middle page", () => {
    render(<Pagination currentPage={2} totalPages={3} />)
    const prevBtn = screen.getByLabelText("Previous page")
    const nextBtn = screen.getByLabelText("Next page")
    expect(prevBtn).toHaveProperty("disabled", false)
    expect(nextBtn).toHaveProperty("disabled", false)
  })

  it("removes page param when navigating to page 1", () => {
    render(<Pagination currentPage={2} totalPages={5} />)
    fireEvent.click(screen.getByLabelText("Page 1"))
    expect(mockPush).toHaveBeenCalledWith("?")
  })
})
