# Story 2.4: Stock Availability Display

Status: done

## Story

As a visitor,
I want to see real-time stock availability on products,
so that I know what's available before I try to buy.

## Acceptance Criteria

1. **Given** I am viewing a product listing or detail page **When** the page loads **Then** stock availability is displayed via the StockIndicator component **And** stock check completes within 1 second (NFR6)

2. **Given** a product is in stock **When** I view it **Then** I see an "In Stock" indicator

3. **Given** a product is low in stock **When** I view it **Then** I see a "Low Stock" indicator

4. **Given** a product is out of stock **When** I view it **Then** I see an "Out of Stock" indicator **And** the add-to-cart action is disabled

5. **Given** I am on a product page **When** stock levels change while I am viewing (polling interval 30-60 seconds) **Then** the StockIndicator refreshes to reflect current availability

6. **Given** stock data is cached in Redis **When** a stock check is requested **Then** cached data is returned if fresh, otherwise the database is queried as fallback

## Tasks / Subtasks

- [ ] Task 1: Stock API Route Handler (AC: #1, #5, #6)
  - [ ] Create `src/app/api/stock/[type]/[slug]/route.ts` — GET endpoint
  - [ ] Returns `{ stock_level: number, updated_at: string }`
  - [ ] Checks Redis cache first (key: `stock:{type}:{slug}`)
  - [ ] Falls back to DB query if cache miss
  - [ ] Writes to Redis cache with TTL (30 seconds)
  - [ ] Returns within 1 second (NFR6)
  - [ ] Standard API response shape: `{ success, data }`

- [ ] Task 2: Stock cache utilities (AC: #6)
  - [ ] Create `src/lib/cache/stock.ts`
  - [ ] `getStockLevel(type, slug)` — reads from Redis, falls back to DB
  - [ ] `invalidateStockCache(type, slug)` — deletes Redis key (for future order/admin use)
  - [ ] Uses existing Upstash Redis client from `src/lib/redis/`
  - [ ] Unit tests

- [ ] Task 3: useStockPolling hook (AC: #5)
  - [ ] Create `src/hooks/useStockPolling.ts` (Client Component hook)
  - [ ] Polls `/api/stock/[type]/[slug]` every 30 seconds
  - [ ] Returns `{ stockLevel, isLoading, error }`
  - [ ] Pauses polling when tab is not visible (`document.visibilityState`)
  - [ ] Cleanup on unmount
  - [ ] Unit test

- [ ] Task 4: LiveStockIndicator client component (AC: #1, #2, #3, #4, #5)
  - [ ] Create `src/components/shared/LiveStockIndicator.tsx` ("use client")
  - [ ] Props: `initialStockLevel`, `type`, `slug`
  - [ ] On mount, uses `useStockPolling` to get live updates
  - [ ] Renders existing `StockIndicator` component with latest stock level
  - [ ] Shows subtle loading state during polling (not full skeleton)
  - [ ] Unit test

- [ ] Task 5: Update detail pages to use LiveStockIndicator (AC: #1, #5)
  - [ ] Update `src/app/products/coffee/[slug]/page.tsx` — replace static StockIndicator with LiveStockIndicator
  - [ ] Update `src/app/products/vinyl/[slug]/page.tsx` — same change
  - [ ] Pass initial stock level from server render, then poll for updates

- [ ] Task 6: Catalogue cards keep static StockIndicator (AC: #1, #2, #3, #4)
  - [ ] Catalogue pages already show StockIndicator via ProductCard — no change needed
  - [ ] Stock on catalogue is from server render (fresh on each page load)
  - [ ] Only detail pages get live polling (to avoid N polling requests on catalogue)

- [ ] Task 7: E2E Tests (AC: #1–#5)
  - [ ] `e2e/stock-availability.spec.ts`
    - [ ] In-stock product shows "In Stock" indicator
    - [ ] Out-of-stock product shows "Out of Stock" indicator
    - [ ] Low-stock product shows "Only X left" indicator
    - [ ] Stock API endpoint returns valid response
    - [ ] Detail page renders stock indicator on load

## Dev Notes

### Architecture — Redis Cache Layer

The architecture specifies Upstash Redis for stock level caching. The pattern:

```
Client Request → API Route → Redis Cache → (miss) → PostgreSQL → Cache Write → Response
```

Redis key format: `stock:coffee:ethiopian-yirgacheffe` or `stock:vinyl:kind-of-blue`
TTL: 30 seconds (balances freshness vs DB load)

### Existing StockIndicator Component

`StockIndicator` already exists at `src/components/shared/StockIndicator.tsx` from Story 2.1:
- `stockLevel === 0` → "Out of Stock" (red + XCircle icon)
- `stockLevel <= 5` → "Only X left" (amber + AlertTriangle icon)
- `stockLevel > 5` → "In Stock" (green + Check icon)

This story adds a **live wrapper** (`LiveStockIndicator`) that polls for updates and feeds the latest stock level to the existing component.

### Polling Strategy — Detail Pages Only

- **Catalogue pages**: Static stock from server render. Fresh on each page navigation. No polling (8+ products × 30s polling = too many requests).
- **Detail pages**: Live polling via `useStockPolling` hook. User is viewing one product, so one polling request every 30 seconds is acceptable.

### Visibility API — Pause When Hidden

```typescript
useEffect(() => {
  const handleVisibility = () => {
    if (document.visibilityState === "hidden") {
      clearInterval(intervalRef.current)
    } else {
      // Resume polling
      fetchStock()
      intervalRef.current = setInterval(fetchStock, 30000)
    }
  }
  document.addEventListener("visibilitychange", handleVisibility)
  return () => document.removeEventListener("visibilitychange", handleVisibility)
}, [])
```

### Redis Client — Upstash Already Configured

From Story 1.1, Redis client is at `src/lib/redis/`. Use the existing client:

```typescript
import { redis } from "@/lib/redis"

export async function getStockLevel(type: "coffee" | "vinyl", slug: string): Promise<number> {
  const cacheKey = `stock:${type}:${slug}`
  const cached = await redis.get<number>(cacheKey)
  if (cached !== null) return cached

  // Fallback to DB
  const table = type === "coffee" ? coffee_products : vinyl_records
  const slugCol = type === "coffee" ? coffee_products.slug : vinyl_records.slug
  const [product] = await db.select({ stock_level: table.stock_level }).from(table).where(eq(slugCol, slug))
  const level = product?.stock_level ?? 0

  await redis.set(cacheKey, level, { ex: 30 })
  return level
}
```

### API Route — Standard Response Shape

```typescript
// src/app/api/stock/[type]/[slug]/route.ts
import { NextResponse } from "next/server"
import { getStockLevel } from "@/lib/cache/stock"

export async function GET(
  request: Request,
  { params }: { params: Promise<{ type: string; slug: string }> }
) {
  const { type, slug } = await params
  if (type !== "coffee" && type !== "vinyl") {
    return NextResponse.json({ success: false, error: { code: "INVALID_TYPE", message: "Type must be coffee or vinyl" } }, { status: 400 })
  }

  const stock_level = await getStockLevel(type, slug)
  return NextResponse.json({ success: true, data: { stock_level } })
}
```

### Add-to-Cart Disabled State

AC #4 says "the add-to-cart action is disabled" for out-of-stock. The actual add-to-cart button is Story 4.1. For now, ensure:
- `LiveStockIndicator` exposes stock level so parent can check
- Detail pages can conditionally disable future cart button based on stock

### CI-Compatible E2E Patterns

- Redis won't be available in CI by default. The stock API should gracefully fall back to DB when Redis is unavailable.
- E2E tests should test the page rendering, not the caching layer directly.
- Use seed data stock levels: Costa Rica Tarrazu (0 stock), Blonde vinyl (5 stock — low), Rumours vinyl (0 stock).

### What This Story Does NOT Include

- Cart functionality / disabled cart button UI (Story 4.1)
- Stock validation at checkout (Story 4.2)
- Stock decrement on purchase (Story 4.2)
- Admin stock management
- WebSocket-based real-time updates (polling is sufficient for MVP)

### Project Structure Notes

New files:
```
src/
├── app/
│   └── api/
│       └── stock/
│           └── [type]/
│               └── [slug]/
│                   └── route.ts         (new — stock API endpoint)
├── lib/
│   └── cache/
│       └── stock.ts                     (new — Redis cache utilities)
├── hooks/
│   └── useStockPolling.ts               (new — polling hook)
├── components/
│   └── shared/
│       ├── LiveStockIndicator.tsx        (new — client wrapper)
│       └── LiveStockIndicator.test.tsx   (new — unit test)
├── app/
│   └── products/
│       ├── coffee/[slug]/page.tsx        (modified — use LiveStockIndicator)
│       └── vinyl/[slug]/page.tsx         (modified — use LiveStockIndicator)
e2e/
└── stock-availability.spec.ts           (new — E2E tests)
```

### References

- [Source: epics.md#Epic 2, Story 2.4] — acceptance criteria, user story
- [Source: architecture.md#Caching Strategy] — Upstash Redis, stock caching pattern
- [Source: architecture.md#API Design] — Route Handlers for REST, standard response shape
- [Source: prd.md#FR8] — Near-real-time stock availability
- [Source: prd.md#NFR6] — Stock checks within 1 second
- [Source: ux-design-specification.md#StockIndicator] — component states and accessibility

## Dev Agent Record

### Agent Model Used

{{agent_model_name_version}}

### Debug Log References

### Completion Notes List

### File List

## Verification Checklist

| AC# | Description | Key Components | Tests |
|-----|-------------|----------------|-------|
| 1 | Stock display within 1s (NFR6) | `src/components/shared/LiveStockIndicator.tsx`, `src/app/api/stock/[type]/[slug]/route.ts` | `src/components/shared/LiveStockIndicator.test.tsx`, `src/hooks/useStockPolling.test.ts` |
| 2 | "In Stock" indicator | `src/components/shared/StockIndicator.tsx` | `src/components/shared/StockIndicator.test.tsx` |
| 3 | "Low Stock" indicator (≤5) | `src/components/shared/StockIndicator.tsx` | `src/components/shared/StockIndicator.test.tsx` |
| 4 | "Out of Stock" + disabled cart | `src/components/shared/StockIndicator.tsx` | `src/components/shared/StockIndicator.test.tsx` |
| 5 | Live polling (30-60s) | `src/hooks/useStockPolling.ts` | `src/hooks/useStockPolling.test.ts`, `src/components/shared/LiveStockIndicator.test.tsx` |
| 6 | Cache with DB fallback | `src/lib/cache/stock.ts` | `src/lib/cache/stock.test.ts` |
