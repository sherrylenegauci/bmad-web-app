# Story 9.3: Stock Concurrency & Subscription Atomicity Tests

Status: done

## Story

As a developer,
I want integration tests that verify race condition handling for stock and subscriptions,
So that concurrent operations don't cause overselling or duplicate subscriptions.

## Acceptance Criteria

1. **Given** a product with stock_level = 5, **When** two concurrent `createOrder` calls each request quantity = 3, **Then** only one order succeeds and the other fails with `OUT_OF_STOCK` **And** total stock sold is at most 5 (never 6)
2. **Given** a product with stock_level = 1, **When** three concurrent `createOrder` calls each request quantity = 1, **Then** exactly one succeeds and the other two fail **And** stock_level is 0
3. **Given** a user with no subscription, **When** two concurrent `subscribe` calls are made for the same user, **Then** only one subscription is created **And** the other returns an `ALREADY_SUBSCRIBED` error **And** the database contains exactly one subscription record for that user
4. **Given** a user with an active subscription, **When** `pauseSubscription` and `cancelSubscription` are called concurrently, **Then** only one operation succeeds **And** the subscription state is consistent (paused or cancelled, not both)

## Tasks / Subtasks

- [ ] Task 1: Create concurrency test file (AC: #1, #2, #3, #4)
  - [ ] Create `src/test/integration/concurrency.test.ts`
  - [ ] Import setup utilities from `./setup.ts`
  - [ ] Use `beforeEach` to seed, `afterEach` to cleanup

- [ ] Task 2: Test concurrent stock decrement — race with remaining stock (AC: #1)
  - [ ] Seed product with stock_level = 5
  - [ ] Use `Promise.allSettled()` to fire two `createOrder` calls simultaneously (quantity 3 each)
  - [ ] Count successes and failures
  - [ ] Assert: exactly 1 success, exactly 1 failure
  - [ ] Query DB: stock_level should be 2 (not negative)
  - [ ] Query DB: exactly 1 order record exists
  - [ ] The failure should have error code `OUT_OF_STOCK`

- [ ] Task 3: Test concurrent stock decrement — last item race (AC: #2)
  - [ ] Seed product with stock_level = 1
  - [ ] Fire 3 concurrent `createOrder` calls (quantity 1 each) via `Promise.allSettled()`
  - [ ] Assert: exactly 1 success, exactly 2 failures
  - [ ] Query DB: stock_level = 0
  - [ ] Query DB: exactly 1 order record

- [ ] Task 4: Test concurrent subscription creation (AC: #3)
  - [ ] Seed user with no subscription
  - [ ] Fire 2 concurrent `subscribe` calls for same user via `Promise.allSettled()`
  - [ ] Assert: exactly 1 success, exactly 1 `ALREADY_SUBSCRIBED` error
  - [ ] Query DB: exactly 1 subscription record for the user
  - [ ] Verify subscription has correct plan and status

- [ ] Task 5: Test concurrent subscription state transitions (AC: #4)
  - [ ] Seed user with active subscription
  - [ ] Fire `pauseSubscription` and `cancelSubscription` concurrently via `Promise.allSettled()`
  - [ ] Assert: exactly 1 success, exactly 1 failure (or both succeed but state is consistent)
  - [ ] Query DB: subscription status is either 'paused' OR 'cancelled' (not 'active', not both)
  - [ ] Verify only 1 subscription record exists (no duplicates)

- [ ] Task 6: Test idempotency edge cases (AC: #1, #2)
  - [ ] Test: order with quantity exactly equal to stock_level succeeds
  - [ ] Test: order after stock depleted fails gracefully
  - [ ] Test: multiple sequential orders that gradually deplete stock

## Dev Notes

### Concurrency Pattern
The key technique is `Promise.allSettled()` to fire multiple async calls simultaneously:
```typescript
const results = await Promise.allSettled([
  createOrder(orderInput1),
  createOrder(orderInput2),
  createOrder(orderInput3),
])
const successes = results.filter(r => r.status === 'fulfilled' && r.value.success)
const failures = results.filter(r => r.status === 'fulfilled' && !r.value.success)
```

### How Stock Decrement Works (src/app/actions/orders.ts)
The `createOrder` action:
1. Validates stock exists with `validateStock()`
2. Calls `decrementStock()` which does `UPDATE ... SET stock_level = stock_level - quantity WHERE stock_level >= quantity`
3. The `WHERE stock_level >= quantity` clause is the atomicity guard — if another transaction already decremented, this returns 0 affected rows and fails

### How Subscription Atomicity Works (src/app/actions/subscriptions.ts)
The `subscribe` action:
1. Checks for existing active/paused subscription with a SELECT
2. Creates new subscription with INSERT
3. Uses a database transaction wrapping both operations
4. The `orders_order_number_unique` and similar constraints provide DB-level protection
5. **NOTE**: There is NO partial unique index on subscriptions (flagged in Epic 6 retro as unaddressed debt). The check is application-level, so race conditions are theoretically possible. The test should verify whether the current implementation handles this correctly or if it's a gap.

### What to Mock vs. What's Real
- **REAL**: Database, stock validation, stock decrement, subscription queries
- **MOCK**: `next/headers` (for rate limiting), `@/lib/auth` (signIn/signOut), `@/lib/auth/session` (getCurrentUser — return test user), `@/lib/services/payment` (always succeeds), `next/cache` (revalidatePath)

### Important: `getCurrentUser()` Mock for Subscription Tests
Subscription actions call `getCurrentUser()` to get the authenticated user. Mock this to return the test user:
```typescript
vi.mock("@/lib/auth/session", () => ({
  getCurrentUser: vi.fn().mockResolvedValue({ id: TEST_USER_ID, email: "test@example.com", name: "Test", role: "customer" })
}))
```

### Potential Test Flakiness
Concurrency tests can be non-deterministic. Mitigations:
- Run each concurrency test 3 times in a loop and verify all runs are consistent
- Use `singleFork: true` in vitest config so tests don't interfere with each other
- Reset DB between each test case, not just each suite

### Project Structure Notes
- Test file: `src/test/integration/concurrency.test.ts`
- Depends on Story 9.1 infrastructure and Story 9.2 patterns
- May reveal gaps in subscription atomicity (no DB-level unique constraint)

### References
- [Source: src/app/actions/orders.ts — createOrder with stock decrement]
- [Source: src/app/actions/subscriptions.ts — subscribe, pauseSubscription, cancelSubscription]
- [Source: src/lib/services/stock.ts — validateStock, decrementStock with WHERE guard]
- [Source: _bmad-output/implementation-artifacts/epic-6-retrospective — partial unique index unaddressed]
- [Source: _bmad-output/planning-artifacts/epics-ux-improvements.md — Epic 9, Story 9.3]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List

## Verification Checklist

| AC# | Description | Key Components | Tests |
|-----|-------------|----------------|-------|
| 1 | Concurrent stock operations | `src/lib/services/stock.ts` | `src/test/integration/stock-concurrency.test.ts` |
| 2 | Subscription atomicity | `src/app/actions/subscriptions.ts` | `src/test/integration/subscription-atomicity.test.ts` |
