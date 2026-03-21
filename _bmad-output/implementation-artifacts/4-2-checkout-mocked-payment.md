# Story 4.2: Checkout & Mocked Payment

## Story
As a visitor, I want to proceed through checkout and complete a purchase, so I can buy the products in my cart.

## Status: ready-for-dev

## Acceptance Criteria

1. **Checkout page** — Accessible from cart via "Proceed to Checkout" button; shows order summary sidebar
2. **Stepped form** — Progress indicator: Details → Payment → Confirmation; one step visible at a time
3. **Details step** — Email field for guest checkout; name and shipping address fields; Zod validation on blur
4. **Payment step** — Mocked card input (card number, expiry, CVC); pre-expanded as default method
5. **Stock validation** — Stock re-validated before payment; if items out of stock, show error with option to update cart
6. **Payment processing** — Full-page overlay with "Processing your order..." message; no back-navigation during processing
7. **Order creation** — On success: order created in DB (status "pending"), stock levels decremented, cart cleared
8. **Error handling** — Payment failures show friendly message, cart preserved; out-of-stock shows specific items; system errors show helpful toast
9. **Accessibility** — All form fields announced by screen readers; error messages linked via aria-describedby; keyboard Tab through fields; Enter submits step

## Dev Notes

### Existing Infrastructure
- **Orders table** exists in schema at `src/lib/db/schema/orders.ts` — has orders + order_items tables
- **Cart store** — provides items for order summary
- **Email service** at `src/lib/services/email.ts` — ConsoleEmailService for dev
- **Auth/session** — `getCurrentUser()` for linking orders to logged-in users

### Implementation Tasks

#### Task 1: Payment Service
- `src/lib/services/payment.ts`
- Interface: `PaymentProvider.process(amount: number, cardDetails: CardDetails): Promise<PaymentResult>`
- Mock implementation: always succeeds after 1.5s delay
- PaymentResult: `{ success: boolean, transactionId: string, error?: string }`

#### Task 2: Stock Validation Service
- `src/lib/services/stock.ts`
- `validateStock(items: CartItem[]): Promise<StockValidationResult>`
- Queries DB for current stock levels of all items
- Returns `{ valid: boolean, unavailableItems: Array<{ productId, productName, requested, available }> }`

#### Task 3: Create Order Server Action
- `src/app/actions/orders.ts`
- `createOrder(formData: CheckoutFormData)` Server Action
- Steps: validate form (Zod) → validate stock → process payment → create order + order items → decrement stock → revalidate cache
- Uses database transaction for order creation + stock decrement
- Returns `{ success: true, data: { orderId, orderNumber } }` or `{ success: false, error: { code, message } }`
- Order number format: `BB-YYYYMMDD-XXXXX` (BB prefix + date + random 5 digits)

#### Task 4: Checkout Page
- `src/app/checkout/page.tsx` — Client Component (reads cart from Zustand)
- Redirects to `/cart` if cart is empty
- Left side: stepped form; Right side: order summary (on desktop)
- Mobile: form full-width, summary collapsible at top

#### Task 5: Checkout Form Steps
- `src/components/checkout/DetailsStep.tsx` — email, name, address fields
- `src/components/checkout/PaymentStep.tsx` — mocked card inputs
- `src/components/checkout/CheckoutProgress.tsx` — step indicator
- `src/components/checkout/OrderSummary.tsx` — items, subtotal, shipping, total
- Zod schemas for each step in `src/lib/validations/checkout.ts`

#### Task 6: Payment Processing Overlay
- `src/components/checkout/PaymentProcessing.tsx`
- Full-page overlay, semi-transparent background
- Branded spinner with "Processing your order..." text
- Prevents all interaction and navigation

#### Task 7: Zod Validation Schemas
```typescript
// src/lib/validations/checkout.ts
detailsSchema: { email, name, addressLine1, addressLine2?, city, postcode, country (default: GB) }
paymentSchema: { cardNumber, expiryMonth, expiryYear, cvc, nameOnCard }
```

#### Task 8: Unit Tests
- Payment service: mock returns success/failure
- Stock validation: returns valid/invalid with specific items
- createOrder action: happy path, out-of-stock, payment failure
- Checkout form validation: Zod schema tests
- OrderSummary: renders items and totals correctly

#### Task 9: E2E Tests
- Navigate from cart to checkout
- Fill details → proceed to payment
- Complete payment → redirected to confirmation
- Out-of-stock handling (would need test setup)
- Empty cart redirects to cart page

### Database
- Uses existing `orders` and `order_items` tables
- Need migration to add `guest_email` column to orders table (nullable varchar)
- Need migration to add `order_number` column to orders table (varchar, unique)

### Dependencies
- Story 4.1 (Cart) — cart store provides items
- Existing auth system — for linking orders to users
- Existing order schema — orders + order_items tables

## Verification Checklist

| AC# | Description | Key Components | Tests |
|-----|-------------|----------------|-------|
| 1 | Stepped checkout form | `src/components/checkout/DetailsStep.tsx`, `src/components/checkout/PaymentStep.tsx` | `src/components/checkout/DetailsStep.test.tsx`, `src/components/checkout/PaymentStep.test.tsx`, `e2e/checkout.spec.ts` |
| 2 | Details step with validation | `src/lib/validations/checkout.ts` | `src/lib/validations/checkout.test.ts`, `e2e/checkout.spec.ts` |
| 3 | Mocked payment processing | `src/lib/services/payment.ts` | `src/lib/services/payment.test.ts`, `e2e/checkout.spec.ts` |
| 4 | Stock validation before payment | `src/lib/services/stock.ts` | `src/lib/services/stock.test.ts`, `src/test/integration/checkout.test.ts` |
| 5 | Order creation + stock decrement | `src/app/actions/orders.ts` | `src/app/actions/orders.test.ts`, `src/test/integration/checkout.test.ts` |
