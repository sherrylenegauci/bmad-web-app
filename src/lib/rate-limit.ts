import { Ratelimit } from "@upstash/ratelimit"
import { Redis } from "@upstash/redis"

type RateLimitScope = "login" | "register" | "password_reset" | "account_delete"

const ratelimitByScope = new Map<RateLimitScope, Ratelimit>()

function getRateLimiter(scope: RateLimitScope) {
  const existingLimiter = ratelimitByScope.get(scope)
  if (existingLimiter) return existingLimiter
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
    return null
  }
  const maxRequests = scope === "password_reset" ? 3 : 5
  const ratelimit = new Ratelimit({
    redis: Redis.fromEnv(),
    limiter: Ratelimit.slidingWindow(maxRequests, "15 m"),
    prefix: `ratelimit:${scope}`,
  })
  ratelimitByScope.set(scope, ratelimit)
  return ratelimit
}

export async function checkRateLimit(
  identifier: string,
  scope: RateLimitScope = "login",
): Promise<{ success: boolean }> {
  const limiter = getRateLimiter(scope)
  if (!limiter) return { success: true }
  const result = await limiter.limit(identifier)
  return { success: result.success }
}
