import { describe, it, expect, vi, beforeEach } from "vitest"

const mockLimit = vi.fn().mockResolvedValue({ success: true })

vi.mock("@upstash/ratelimit", () => {
  class MockRatelimit {
    limit = mockLimit
    static slidingWindow = vi.fn().mockReturnValue("sliding-window-config")
  }
  return { Ratelimit: MockRatelimit }
})

vi.mock("@upstash/redis", () => ({
  Redis: {
    fromEnv: vi.fn().mockReturnValue({}),
  },
}))

describe("checkRateLimit", () => {
  beforeEach(() => {
    vi.resetModules()
    vi.unstubAllEnvs()
    mockLimit.mockResolvedValue({ success: true })
  })

  it("returns success when no Redis env vars configured", async () => {
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "")
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "")

    const { checkRateLimit } = await import("./rate-limit")
    const result = await checkRateLimit("127.0.0.1")
    expect(result).toEqual({ success: true })
  })

  it("returns success when UPSTASH_REDIS_REST_URL is undefined", async () => {
    delete process.env.UPSTASH_REDIS_REST_URL
    delete process.env.UPSTASH_REDIS_REST_TOKEN

    const { checkRateLimit } = await import("./rate-limit")
    const result = await checkRateLimit("127.0.0.1")
    expect(result).toEqual({ success: true })
  })

  it("delegates to Ratelimit when env vars are configured", async () => {
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://fake-redis.upstash.io")
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "fake-token")

    const { checkRateLimit } = await import("./rate-limit")
    const result = await checkRateLimit("192.168.1.1")
    expect(result).toEqual({ success: true })
    expect(mockLimit).toHaveBeenCalledWith("192.168.1.1")
  })

  it("returns failure when rate limiter denies request", async () => {
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://fake-redis.upstash.io")
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "fake-token")

    mockLimit.mockResolvedValueOnce({ success: false, reset: Date.now() + 60000 })

    const { checkRateLimit } = await import("./rate-limit")
    const result = await checkRateLimit("192.168.1.1")
    expect(result).toEqual({ success: false })
  })
})
