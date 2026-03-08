// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { LiveStockIndicator } from "./LiveStockIndicator";

// Mock the polling hook
vi.mock("@/hooks/useStockPolling", () => ({
  useStockPolling: vi.fn(),
}));

import { useStockPolling } from "@/hooks/useStockPolling";

const mockUseStockPolling = useStockPolling as ReturnType<typeof vi.fn>;

describe("LiveStockIndicator", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders with initial stock level before poll completes", () => {
    mockUseStockPolling.mockReturnValue({
      stockLevel: null,
      isLoading: true,
      error: null,
    });

    render(
      <LiveStockIndicator
        initialStockLevel={25}
        type="coffee"
        slug="test"
      />
    );

    expect(screen.getByText("In Stock")).toBeDefined();
  });

  it("renders with polled stock level when available", () => {
    mockUseStockPolling.mockReturnValue({
      stockLevel: 3,
      isLoading: false,
      error: null,
    });

    render(
      <LiveStockIndicator
        initialStockLevel={25}
        type="coffee"
        slug="test"
      />
    );

    expect(screen.getByText("Only 3 left")).toBeDefined();
  });

  it("renders out of stock when polled level is 0", () => {
    mockUseStockPolling.mockReturnValue({
      stockLevel: 0,
      isLoading: false,
      error: null,
    });

    render(
      <LiveStockIndicator
        initialStockLevel={25}
        type="vinyl"
        slug="test"
      />
    );

    expect(screen.getByText("Out of Stock")).toBeDefined();
  });

  it("passes type and slug to useStockPolling", () => {
    mockUseStockPolling.mockReturnValue({
      stockLevel: 10,
      isLoading: false,
      error: null,
    });

    render(
      <LiveStockIndicator
        initialStockLevel={10}
        type="vinyl"
        slug="kind-of-blue"
      />
    );

    expect(mockUseStockPolling).toHaveBeenCalledWith({
      type: "vinyl",
      slug: "kind-of-blue",
      initialStockLevel: 10,
    });
  });
});
