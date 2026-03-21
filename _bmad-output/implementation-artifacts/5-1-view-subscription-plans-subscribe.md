# Story 5.1: View Subscription Plans & Subscribe

## Status: ready-for-dev

## Story

As a visitor,
I want to view available coffee subscription plans and subscribe to one,
so that I can receive regular coffee deliveries without reordering each time.

## Acceptance Criteria

1. **Subscriptions page** — Route `/account/subscriptions`; displays three plans: Explorer, Enthusiast, Connoisseur with name, frequency, price (GBP), and description
2. **Plan selection** — Clicking a plan visually highlights it; user can proceed to subscribe
3. **Authenticated subscribe** — Logged-in user confirms subscription; Server Action creates subscription with mocked payment (NFR26); success confirmation shows plan details and expected first delivery
4. **Unauthenticated prompt** — Non-logged-in user attempting to subscribe is prompted to log in or register first
5. **Duplicate prevention** — User with active subscription sees current plan and is directed to manage it instead of creating a duplicate
6. **Keyboard accessibility** — All plan options and subscribe action focusable and operable via keyboard (NFR18)
7. **Error handling** — Server Action failure shows friendly inline error message (NFR25)

## Tasks / Subtasks

- [ ] Task 1: Subscription Plans Page (AC: #1, #2)
  - [ ] Create `src/app/account/subscriptions/page.tsx` — Server Component
  - [ ] Create `src/components/shared/SubscriptionPlanSelector.tsx` — Client Component
  - [ ] Display three plan cards with name, description, frequency, price
  - [ ] Selected plan highlighted with visual indicator + aria-pressed

- [ ] Task 2: Subscribe Server Action (AC: #3, #7)
  - [ ] Create `src/app/actions/subscriptions.ts` — `subscribe` action
  - [ ] Create `src/lib/validators/subscriptions.ts` — Zod `subscribeSchema`
  - [ ] Mock payment via `src/lib/services/payment.ts` interface
  - [ ] Insert into subscriptions table with plan, price, next_delivery_at (14 days from now)
  - [ ] Return success with plan details and first delivery date

- [ ] Task 3: Auth Guard & Duplicate Prevention (AC: #4, #5)
  - [ ] Check auth status on page load; show login prompt if unauthenticated
  - [ ] Query existing active subscription for current user
  - [ ] If active subscription exists, show current plan info + link to manage

- [ ] Task 4: Success Confirmation UI (AC: #3)
  - [ ] Show success state after subscribe: plan name, price, first delivery date
  - [ ] Link to subscription management page

- [ ] Task 5: Unit Tests (AC: all)
  - [ ] SubscriptionPlanSelector: renders 3 plans, selection highlighting, keyboard nav
  - [ ] Subscribe action: creates subscription, validates input, handles errors
  - [ ] Duplicate prevention: shows manage link for existing subscribers
  - [ ] Auth guard: shows login prompt for unauthenticated users

- [ ] Task 6: E2E Tests (AC: all)
  - [ ] View subscription plans page
  - [ ] Select plan and subscribe (authenticated)
  - [ ] Unauthenticated user prompted to log in
  - [ ] Existing subscriber sees manage link

## Dev Notes

### Existing Infrastructure
- **Subscriptions schema** — `src/lib/db/schema/subscriptions.ts` with plan enum (explorer, enthusiast, connoisseur), status enum (active, paused, cancelled), price, next_delivery_at
- **Auth system** — existing session/auth middleware for protected routes
- **Account section** — `/account` route exists
- **PriceDisplay** — existing component for GBP formatting
- **Payment service** — architecture specifies `src/lib/services/payment.ts` with mock implementation

### Plan Details (Suggested)
| Plan | Frequency | Price |
|------|-----------|-------|
| Explorer | Monthly (1 bag) | £9.99 (999) |
| Enthusiast | Bi-weekly (2 bags/month) | £17.99 (1799) |
| Connoisseur | Weekly (4 bags/month) | £29.99 (2999) |

### Project Structure Notes
- Route: `src/app/account/subscriptions/page.tsx` [Source: architecture.md#Source Tree]
- Server Action: `src/app/actions/subscriptions.ts` [Source: architecture.md#Source Tree]
- Validator: `src/lib/validators/subscriptions.ts` [Source: architecture.md#Source Tree]
- Payment service: `src/lib/services/payment.ts` [Source: architecture.md#Source Tree]

### References
- [Source: _bmad-output/planning-artifacts/epics.md#Epic 5, Story 5.1]
- [Source: _bmad-output/planning-artifacts/architecture.md#FR22-FR25]
- [Source: src/lib/db/schema/subscriptions.ts]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List

## Verification Checklist

| AC# | Description | Key Components | Tests |
|-----|-------------|----------------|-------|
| 1 | Three subscription plans displayed | `src/components/subscriptions/SubscriptionPlanSelector.tsx` | `src/components/subscriptions/SubscriptionPlanSelector.test.tsx`, `e2e/subscriptions.spec.ts` |
| 2 | Plan selection + subscribe | `src/app/actions/subscriptions.ts` | `src/app/actions/subscriptions.test.ts`, `e2e/subscriptions.spec.ts` |
| 3 | Auth required to subscribe | `src/middleware.ts` | `e2e/subscriptions.spec.ts` |
| 4 | Duplicate prevention | `src/app/actions/subscriptions.ts` | `src/app/actions/subscriptions.test.ts` |
