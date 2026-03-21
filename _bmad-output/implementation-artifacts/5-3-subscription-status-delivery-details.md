# Story 5.3: Subscription Status & Delivery Details

## Status: ready-for-dev

## Story

As a subscribed user,
I want to view my subscription status and next delivery details,
so that I know what's coming and when.

## Acceptance Criteria

1. **Status display** — Logged-in user with subscription sees current plan name, status (active/paused/cancelled), price, and frequency
2. **Delivery details** — Active subscription shows next delivery date and the coffee product included
3. **Paused state** — Paused subscription clearly shows paused status with no upcoming delivery shown
4. **Cancelled state** — Cancelled subscription shows cancelled status, cancellation date, and option to resubscribe
5. **Empty state** — User with no subscription sees empty state with CTA to browse subscription plans
6. **Screen reader support** — All status information and dates announced clearly (NFR19)

## Tasks / Subtasks

- [ ] Task 1: Subscription Status Section (AC: #1, #2)
  - [ ] Add status overview section to `/account/subscriptions` page
  - [ ] Show plan name, status badge, price, frequency
  - [ ] Show next delivery date (formatted) and included coffee product for active subscriptions
  - [ ] Use `formatOrderDate` utility from Story 4.4 for date formatting

- [ ] Task 2: Paused & Cancelled States (AC: #3, #4)
  - [ ] Paused: show status badge, hide delivery info, show "Resume" CTA
  - [ ] Cancelled: show cancelled status + cancellation date (from `updated_at`), show "Resubscribe" CTA linking to plan selector

- [ ] Task 3: Empty State (AC: #5)
  - [ ] No subscription: "No active subscription" message
  - [ ] CTA: "Explore Subscription Plans" linking to plan selector section

- [ ] Task 4: Delivery Coffee Assignment
  - [ ] When subscription is created or renewed, assign a coffee product to next delivery
  - [ ] For MVP: rotate through available coffee products or pick a featured one
  - [ ] Display assigned coffee name, origin, and image on status page

- [ ] Task 5: Accessibility (AC: #6)
  - [ ] Semantic HTML for status information
  - [ ] Dates include hidden ISO format for screen readers
  - [ ] Status badges use colour + text (not colour alone)
  - [ ] All interactive elements keyboard accessible

- [ ] Task 6: Unit Tests (AC: all)
  - [ ] Active subscription: shows status, delivery date, coffee product
  - [ ] Paused subscription: shows paused, no delivery
  - [ ] Cancelled subscription: shows cancelled date, resubscribe CTA
  - [ ] Empty state: shows CTA to browse plans
  - [ ] Date formatting and accessibility

- [ ] Task 7: E2E Tests (AC: all)
  - [ ] Active subscription status and delivery details
  - [ ] Paused subscription display
  - [ ] Cancelled subscription with resubscribe option
  - [ ] Empty state for non-subscriber

## Dev Notes

### Existing Infrastructure
- **Subscriptions schema** — has `next_delivery_at`, `status`, `plan`, `price`, `created_at`, `updated_at`
- **SubscriptionStatusBadge** — created in Story 5.2
- **Date formatting** — `formatOrderDate` from Story 4.4 (`src/lib/utils/dates.ts`)
- **PriceDisplay** — existing component for GBP formatting
- **Coffee products table** — available for delivery assignment

### Project Structure Notes
- Extends `src/app/account/subscriptions/page.tsx` (built in 5.1/5.2)
- May need delivery assignment logic in `src/app/actions/subscriptions.ts`
- Coffee product query for delivery display

### References
- [Source: _bmad-output/planning-artifacts/epics.md#Epic 5, Story 5.3]
- [Source: _bmad-output/planning-artifacts/architecture.md#FR25]
- [Source: src/lib/db/schema/subscriptions.ts]

### Dependencies
- Story 5.1 (View Plans & Subscribe) — subscription creation
- Story 5.2 (Manage Subscription) — status badge, management actions

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List

## Verification Checklist

| AC# | Description | Key Components | Tests |
|-----|-------------|----------------|-------|
| 1 | Status display (plan, price, frequency) | `src/components/subscriptions/SubscriptionManagement.tsx` | `src/components/subscriptions/SubscriptionManagement.test.tsx`, `e2e/subscriptions.spec.ts` |
| 2 | Delivery details (next date, product) | `src/components/subscriptions/SubscriptionManagement.tsx` | `e2e/subscriptions.spec.ts` |
| 3 | Status badges (active, paused, cancelled) | `src/components/shared/SubscriptionStatusBadge.tsx` | `src/components/shared/SubscriptionStatusBadge.test.tsx`, `e2e/subscriptions.spec.ts` |
| 4 | Empty state (no subscription) | `src/app/account/subscriptions/page.tsx` | `e2e/subscriptions.spec.ts` |
