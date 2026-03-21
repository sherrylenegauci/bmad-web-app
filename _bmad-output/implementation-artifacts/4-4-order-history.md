# Story 4.4: Order History

## Story
As a registered user, I want to view my past orders, so I can track what I've purchased and check order details.

## Status: ready-for-dev

## Acceptance Criteria

1. **Order history page** — Route `/account/orders` (protected: auth required); lists all user's orders sorted by most recent
2. **Order list display** — Each row: order number, date (formatted), total (GBP), status badge (Pending, Processing, Shipped, Delivered, Cancelled)
3. **Order detail view** — Click order to view full details at `/account/orders/[id]`; shows items, delivery address, status, total
4. **Order detail breadcrumb** — Home > Account > Orders > [Order Number]
5. **Empty state** — "No orders yet. Your first perfect morning is waiting." with CTA "Browse Pairings" linking to /moods
6. **Protected route** — Non-logged-in users redirected to /login
7. **Status badges** — Use colour + text (not colour alone) for status; Pending=amber, Processing=blue, Shipped=purple, Delivered=green, Cancelled=red
8. **Accessibility** — Order list uses semantic HTML; each row focusable via Tab; dates formatted for readability; status includes both colour and text

## Dev Notes

### Existing Infrastructure
- **Orders table** — already has status enum (pending, confirmed, processing, shipped, delivered, cancelled)
- **Auth middleware** — existing redirect-to-login for protected routes
- **Account page** — exists at `/account`
- **PriceDisplay** — existing component for currency formatting
- **Breadcrumbs** — can use simple link-based breadcrumbs

### Implementation Tasks

#### Task 1: Order History Page
- `src/app/account/orders/page.tsx` — Server Component (protected)
- Query orders for current user, ordered by created_at DESC
- Display as list/table with order number, date, total, status
- Empty state with mood CTA

#### Task 2: Order Detail Page
- `src/app/account/orders/[id]/page.tsx` — Server Component (protected)
- Fetch order + items by ID, verify belongs to current user
- Display full order details: items, address, status, totals
- Breadcrumb navigation
- "Browse similar pairings" CTA

#### Task 3: Status Badge Component
- `src/components/shared/OrderStatusBadge.tsx`
- Maps status to colour + label
- Uses icon + text + colour (not colour alone)

#### Task 4: Date Formatting Utility
- `src/lib/utils/dates.ts` — `formatOrderDate(isoString)` returns "7 March 2026"
- Include hidden ISO format span for screen readers

#### Task 5: Add Orders Link to Account Page
- Update `/account` page to include link to "View Order History"
- Or add orders section directly on account page

#### Task 6: Unit Tests
- Order history: renders orders list, empty state
- Order detail: renders full order info, breadcrumbs
- Status badge: correct colours and labels for each status
- Date formatting utility
- Auth protection: redirects unauthenticated users

#### Task 7: E2E Tests
- Authenticated user sees order history
- Click order → detail page
- Empty state for new user
- Unauthenticated redirect to login
- Order detail shows all fields

### Database
No schema changes — reads from existing orders + order_items tables.

### Dependencies
- Story 4.2/4.3 (Checkout/Confirmation) — creates orders
- Existing auth system — for protected routes
- Existing account page — for navigation

## Verification Checklist

| AC# | Description | Key Components | Tests |
|-----|-------------|----------------|-------|
| 1 | Protected order history page | `src/app/account/orders/page.tsx` | `src/app/account/orders/page.test.tsx`, `e2e/order-history.spec.ts` |
| 2 | Order list with status badges | `src/components/shared/OrderStatusBadge.tsx` | `src/components/shared/OrderStatusBadge.test.tsx`, `e2e/order-history.spec.ts` |
| 3 | Click → order detail view | `src/app/account/orders/[id]/page.tsx` | `src/app/account/orders/[id]/page.test.tsx`, `e2e/order-history.spec.ts` |
| 4 | Empty state (no orders) | `src/app/account/orders/page.tsx` | `e2e/order-history.spec.ts` |
