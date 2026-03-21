# Story 5.2: Manage Subscription

## Status: ready-for-dev

## Story

As a subscribed user,
I want to pause, cancel, or change my subscription plan,
so that I have full control over my coffee deliveries.

## Acceptance Criteria

1. **Management page** — Logged-in user with subscription sees current plan details and management options: pause, cancel, change plan at `/account/subscriptions`
2. **Pause** — Active subscription can be paused; confirmation shown with paused status
3. **Resume** — Paused subscription can be resumed; confirmation shown with reactivated status
4. **Cancel** — Active or paused subscription can be cancelled with confirmation dialog; upon confirmation, subscription cancelled with confirmation message
5. **Change plan** — Active subscription user can select a different plan; subscription updated with confirmation of new plan details
6. **Auth protection** — Non-logged-in users redirected to login page
7. **Error handling** — Server Action failures show friendly inline error messages (NFR25)

## Tasks / Subtasks

- [ ] Task 1: Subscription Management UI (AC: #1)
  - [ ] Update `src/app/account/subscriptions/page.tsx` to show management view for existing subscribers
  - [ ] Display current plan name, status badge, price, frequency, next delivery
  - [ ] Show action buttons: Pause/Resume, Change Plan, Cancel

- [ ] Task 2: Pause/Resume Server Actions (AC: #2, #3)
  - [ ] Add `pauseSubscription` action to `src/app/actions/subscriptions.ts`
  - [ ] Add `resumeSubscription` action — sets status back to active, calculates new next_delivery_at
  - [ ] Update `updated_at` timestamp on status change

- [ ] Task 3: Cancel Server Action (AC: #4)
  - [ ] Add `cancelSubscription` action with confirmation step
  - [ ] Create `ConfirmCancelDialog` client component with accessible dialog pattern
  - [ ] Set status to cancelled, clear next_delivery_at

- [ ] Task 4: Change Plan (AC: #5)
  - [ ] Create `ChangePlanModal` or inline plan selector
  - [ ] Add `changePlan` action — updates plan + price, keeps status active
  - [ ] Show confirmation with updated plan details

- [ ] Task 5: Status Badge Component (AC: #1)
  - [ ] Create `src/components/shared/SubscriptionStatusBadge.tsx`
  - [ ] Maps status to colour + label: Active=green, Paused=amber, Cancelled=red

- [ ] Task 6: Unit Tests (AC: all)
  - [ ] Management view: renders current plan, action buttons
  - [ ] Pause/Resume actions: correct status transitions
  - [ ] Cancel action: confirmation flow, status update
  - [ ] Change plan: updates plan and price
  - [ ] Status badge: correct colours for each status
  - [ ] Error handling: shows inline errors

- [ ] Task 7: E2E Tests (AC: all)
  - [ ] Pause and resume subscription
  - [ ] Cancel subscription with confirmation
  - [ ] Change subscription plan
  - [ ] Unauthenticated redirect

## Dev Notes

### Existing Infrastructure
- **Subscriptions schema** — status enum: active, paused, cancelled; plan enum: explorer, enthusiast, connoisseur
- **Subscribe action** — created in Story 5.1
- **Auth middleware** — existing redirect-to-login for protected routes
- **Toast store** — `useToastStore` for success/error feedback

### Project Structure Notes
- Server Actions: `src/app/actions/subscriptions.ts` (extend from 5.1) [Source: architecture.md#Source Tree]
- Components: `src/components/shared/SubscriptionStatusBadge.tsx`
- All management actions update `updated_at` column

### References
- [Source: _bmad-output/planning-artifacts/epics.md#Epic 5, Story 5.2]
- [Source: _bmad-output/planning-artifacts/architecture.md#FR24]
- [Source: src/lib/db/schema/subscriptions.ts]

### Dependencies
- Story 5.1 (View Plans & Subscribe) — subscription must exist to manage

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List

## Verification Checklist

| AC# | Description | Key Components | Tests |
|-----|-------------|----------------|-------|
| 1 | Management UI with current plan | `src/components/subscriptions/SubscriptionManagement.tsx` | `src/components/subscriptions/SubscriptionManagement.test.tsx`, `e2e/subscriptions.spec.ts` |
| 2 | Pause/resume functionality | `src/app/actions/subscriptions.ts` | `src/app/actions/subscriptions.test.ts`, `e2e/subscriptions.spec.ts` |
| 3 | Cancel with confirmation | `src/app/actions/subscriptions.ts` | `src/app/actions/subscriptions.test.ts`, `e2e/subscriptions.spec.ts` |
| 4 | Change plan | `src/app/actions/subscriptions.ts` | `src/app/actions/subscriptions.test.ts`, `e2e/subscriptions.spec.ts` |
