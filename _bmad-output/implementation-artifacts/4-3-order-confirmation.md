# Story 4.3: Order Confirmation

## Story
As a buyer, I want to receive confirmation after a successful purchase, so I know my order was placed and what to expect.

## Status: ready-for-dev

## Acceptance Criteria

1. **Confirmation page** — Redirected to `/checkout/confirmation?orderId=[id]` after successful payment
2. **Order details display** — Order number, items (name, qty, price, line total), delivery address, order total in GBP, expected delivery timeframe ("3-5 business days")
3. **Thank you message** — "Thank you! Your order is on the way." with warm, celebratory tone
4. **Guest account creation prompt** — Guest users see: "Save your order history — create a free account" with registration form; email pre-filled; order linked on account creation
5. **Logged-in user** — Order already linked; shows "View all orders" link to order history
6. **Continue shopping CTA** — "Continue Shopping" button linking to /moods
7. **Invalid order context** — If no valid orderId, redirect to homepage with error toast
8. **Accessibility** — Confirmation message announced prominently; order details in semantic HTML; all prices announced as currency

## Dev Notes

### Existing Infrastructure
- **Order tables** — orders + order_items already in DB schema
- **Auth system** — `getCurrentUser()` for detecting logged-in state
- **Registration action** — existing `register` action in auth system
- **PriceDisplay** — existing component for currency formatting

### Implementation Tasks

#### Task 1: Confirmation Page
- `src/app/checkout/confirmation/page.tsx` — Server Component
- Reads `orderId` from searchParams
- Fetches order from DB with items
- If no order found, redirect to `/` with error
- Displays order summary, delivery info, thank you message

#### Task 2: Guest Account Creation
- `src/components/checkout/PostCheckoutRegistration.tsx` — Client Component
- Form: email (pre-filled, readonly), name, password
- Server Action `registerPostCheckout(formData)` — creates account, links order, logs in
- On success: redirect to `/account/orders`

#### Task 3: Order Confirmation Email
- Extend email service with `sendOrderConfirmation(to, orderDetails)`
- Uses ConsoleEmailService in dev (logs to console)
- Triggered in createOrder action after successful order creation

#### Task 4: Unit Tests
- Confirmation page renders order details
- Guest registration form works
- Invalid orderId redirects

#### Task 5: E2E Tests
- Complete checkout → confirmation page shows order details
- Order number, items, total visible
- Continue Shopping CTA works

### Database
No schema changes — reads from existing orders + order_items.

### Dependencies
- Story 4.2 (Checkout) — creates orders that this page displays
- Existing auth system — for post-checkout registration

## Verification Checklist

| AC# | Description | Key Components | Tests |
|-----|-------------|----------------|-------|
| 1 | Confirmation page after payment | `src/app/checkout/confirmation/page.tsx` | `src/app/checkout/confirmation/page.test.tsx`, `e2e/checkout-confirmation.spec.ts` |
| 2 | Order details display | `src/components/checkout/OrderSummary.tsx` | `src/components/checkout/OrderSummary.test.tsx`, `e2e/checkout-confirmation.spec.ts` |
| 3 | Guest registration prompt | `src/components/checkout/PostCheckoutRegistration.tsx` | `src/components/checkout/PostCheckoutRegistration.test.tsx`, `e2e/checkout-confirmation.spec.ts` |
| 4 | Continue shopping CTA | `src/app/checkout/confirmation/page.tsx` | `e2e/checkout-confirmation.spec.ts` |
