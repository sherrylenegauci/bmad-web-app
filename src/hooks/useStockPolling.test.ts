// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useStockPolling } from "./useStockPolling";

describe("useStockPolling", () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    global.fetch = vi.fn();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  function mockFetchSuccess(stockLevel: number) {
    (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({ success: true, data: { stock_level: stockLevel } }),
    });
  }

  function mockFetchError() {
    (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValue({
      ok: false,
      status: 500,
      json: () =>
        Promise.resolve({
          success: false,
          error: { code: "INTERNAL_ERROR", message: "fail" },
        }),
    });
  }

  it("returns initialStockLevel before first poll completes", () => {
    // Use a fetch that never resolves
    (global.fetch as ReturnType<typeof vi.fn>).mockReturnValue(
      new Promise(() => {})
    );
    const { result } = renderHook(() =>
      useStockPolling({
        type: "coffee",
        slug: "test",
        initialStockLevel: 10,
      })
    );
    expect(result.current.stockLevel).toBe(10);
  });

  it("fetches stock on mount", async () => {
    mockFetchSuccess(25);
    const { result } = renderHook(() =>
      useStockPolling({ type: "coffee", slug: "ethiopian-yirgacheffe" })
    );

    // Flush the microtask queue so the fetch promise resolves
    await act(async () => {
      await vi.advanceTimersByTimeAsync(0);
    });

    expect(result.current.stockLevel).toBe(25);
    expect(global.fetch).toHaveBeenCalledWith(
      "/api/stock/coffee/ethiopian-yirgacheffe"
    );
  });

  it("sets error on fetch failure", async () => {
    mockFetchError();
    const { result } = renderHook(() =>
      useStockPolling({ type: "vinyl", slug: "test" })
    );

    await act(async () => {
      await vi.advanceTimersByTimeAsync(0);
    });

    expect(result.current.error).toBe("HTTP 500");
  });

  it("polls on interval", async () => {
    mockFetchSuccess(10);
    renderHook(() => useStockPolling({ type: "coffee", slug: "test" }));

    // Flush initial fetch
    await act(async () => {
      await vi.advanceTimersByTimeAsync(0);
    });

    expect(global.fetch).toHaveBeenCalledTimes(1);

    // Advance timer by 30 seconds for the next poll
    await act(async () => {
      await vi.advanceTimersByTimeAsync(30_000);
    });

    expect(global.fetch).toHaveBeenCalledTimes(2);
  });

  it("cleans up on unmount", async () => {
    mockFetchSuccess(10);
    const { unmount } = renderHook(() =>
      useStockPolling({ type: "coffee", slug: "test" })
    );

    // Flush initial fetch
    await act(async () => {
      await vi.advanceTimersByTimeAsync(0);
    });

    expect(global.fetch).toHaveBeenCalledTimes(1);

    unmount();

    // Advance timer — should not trigger more fetches
    await act(async () => {
      await vi.advanceTimersByTimeAsync(60_000);
    });

    expect(global.fetch).toHaveBeenCalledTimes(1);
  });
});
