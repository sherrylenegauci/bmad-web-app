# Story 9.2: Checkout Flow Integration Tests

Status: done

## Story

As a developer,
I want integration tests that verify the full checkout flow against a real database,
So that I can be confident stock validation, order creation, and stock decrement work together correctly.

## Acceptance Criteria

1. **Given** a product with stock_level = 5 in the test database, **When** `createOrder` is called with quantity = 3, **Then** the order is created in the database **And** stock_level is decremented to 2 **And** order items reference the correct product and quantity
2. **Given** a product with stock_level = 2, **When** `createOrder` is called with quantity = 5, **Then** the order fails with an `OUT_OF_STOCK` error **And** stock_level remains 2 **And** no order record is created
3. **Given** a guest user completes checkout, **When** they call `registerPostCheckout` with the order ID, **Then** a new user is created with a hashed password **And** the order is linked to the new user **And** the user can retrieve the order from their order history

## Tasks / Subtasks

- [ ] Task 1: Create checkout integration test file (AC: #1, #2)
  - [ ] Create `src/test/integration/checkout.test.ts`
  - [ ] Import setup utilities from `./setup.ts` (from Story 9.1)
  - [ ] Use `beforeEach` to seed test data, `afterEach` to cleanup

- [ ] Task 2: Test successful order creation with stock decrement (AC: #1)
  - [ ] Call `createOrder` server action with valid items (quantity 3, product with stock 5)
  - [ ] Verify order record exists in DB with correct total and order_number format (`BB-{date}-{random}`)
  - [ ] Verify order_items records exist with correct product_id, product_name, quantity, unit_price
  - [ ] Verify product stock_level decremented from 5 to 2
  - [ ] Verify order status is 'pending'
  - [ ] **IMPORTANT**: The `createOrder` action uses `headers()` from `next/headers` — you MUST mock this to return valid headers (including `x-forwarded-for` for rate limiting). Only mock `next/headers`, NOT the database.

- [ ] Task 3: Test order failure on insufficient stock (AC: #2)
  - [ ] Call `createOrder` with quantity exceeding stock_level
  - [ ] Verify response is `{ success: false, error: { code: "OUT_OF_STOCK" } }`
  - [ ] Query DB to verify no order was created
  - [ ] Query DB to verify stock_level unchanged
  - [ ] Test edge case: stock_level = 0

- [ ] Task 4: Test multi-item order (AC: #1)
  - [ ] Create order with 2+ different products
  - [ ] Verify all order_items created correctly
  - [ ] Verify all products' stock decremented correctly
  - [ ] Verify order total = sum of (unit_price × quantity) for all items

- [ ] Task 5: Test guest checkout with post-checkout registration (AC: #3)
  - [ ] Create order as guest (no user_id, provide guest_email in details)
  - [ ] Call `registerPostCheckout` with order ID, email, name, password
  - [ ] Verify new user exists in DB with argon2 hashed password (NOT plaintext)
  - [ ] Verify order.user_id updated to new user's ID
  - [ ] Verify user can be found by email
  - [ ] **NOTE**: `registerPostCheckout` is in `src/app/actions/checkout.ts`, calls `signIn` — mock `@/lib/auth` signIn but NOT the DB

- [ ] Task 6: Test order_number generation (AC: #1)
  - [ ] Create multiple orders
  - [ ] Verify each has unique order_number
  - [ ] Verify format matches `BB-YYYYMMDD-XXXX` pattern

## Dev Notes

### Key Server Action: `createOrder` (src/app/actions/orders.ts)
```
Input: { details: DetailsInput, payment: PaymentInput, items: OrderItem[] }
Flow:
1. Validate input with Zod
2. Check rate limit (IP-based via x-forwarded-for)
3. For each item: validate stock exists and quantity available
4. Process payment (mocked — always succeeds)
5. Decrement stock for each item
6. Generate order_number: `BB-${date}-${random}`
7. Insert order record (with user_id if authenticated, guest_email if not)
8. Insert order_items
9. Return { success: true, data: { orderId, orderNumber } }
```

### Key Server Action: `registerPostCheckout` (src/app/actions/checkout.ts)
```
Input: { orderId, email, name, password }
Flow:
1. Validate input
2. Verify order exists
3. Check email not already registered
4. Hash password with argon2
5. Create user
6. Update order.user_id
7. Sign in user
```

### What to Mock vs. What's Real
- **REAL**: Database (Drizzle + PostgreSQL) — this is the whole point of integration tests
- **MOCK**: `next/headers` (headers() for rate limiting IP), `@/lib/auth` (signIn/signOut — these touch NextAuth internals), `@/lib/services/payment` (getPaymentProvider — always returns success)
- **MOCK**: `next/cache` (revalidatePath — not relevant in test context)
- **DO NOT MOCK**: `@/lib/db`, `@/lib/services/stock` (validateStock, decrementStock), Zod validators

### Validation Schemas (src/lib/validations/checkout.ts)
- `DetailsInput`: firstName, lastName, email, address, city, postcode, country
- `PaymentInput`: cardNumber, expiryMonth, expiryYear, cvv, nameOnCard

### Error Codes to Test
- `VALIDATION_ERROR` — invalid input
- `OUT_OF_STOCK` — insufficient stock
- `ORDER_CREATION_FAILED` — DB error (e.g., missing column)

### Project Structure Notes
- Test file: `src/test/integration/checkout.test.ts`
- Depends on Story 9.1 infrastructure (setup.ts, fixtures.ts)
- Fixtures need: products with known stock levels, valid checkout input data

### References
- [Source: src/app/actions/orders.ts — createOrder implementation]
- [Source: src/app/actions/checkout.ts — registerPostCheckout implementation]
- [Source: src/lib/validations/checkout.ts — DetailsInput, PaymentInput schemas]
- [Source: src/lib/services/stock.ts — validateStock, decrementStock]
- [Source: _bmad-output/planning-artifacts/epics-ux-improvements.md — Epic 9, Story 9.2]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List

## Verification Checklist

| AC# | Description | Key Components | Tests |
|-----|-------------|----------------|-------|
| 1 | Full checkout integration | `src/app/actions/orders.ts` | `src/test/integration/checkout.test.ts` |
| 2 | Stock validation during checkout | `src/lib/services/stock.ts` | `src/test/integration/checkout.test.ts` |
| 3 | Order creation verification | `src/app/actions/orders.ts` | `src/test/integration/checkout.test.ts` |
