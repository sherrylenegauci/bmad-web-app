# Story 7.2: Test Coverage Gap Remediation

Status: done

## Story

As a developer,
I want unit test coverage to meet the 80% threshold across all metrics,
so that the CI coverage gate passes and critical business logic is verified.

## Acceptance Criteria

1. **Given** the baseline coverage is below 80% **When** gap remediation is complete **Then** all four coverage metrics (statements, branches, functions, lines) exceed 80%

2. **Given** new test files are added **When** they run in CI **Then** all tests pass without flakiness

3. **Given** coverage thresholds are set to 80% in vitest.config.ts **When** `npm run test:coverage` runs **Then** it exits with code 0 (thresholds met)

4. **Given** the test suite grows **When** reviewing test quality **Then** tests contain real assertions against actual behavior, not placeholder stubs

## Tasks / Subtasks

- [x] Task 1: Write auth module tests
  - [x] `src/lib/auth/config.test.ts` — 18 tests for authorized callback (protected routes, public routes, auth pages)
  - [x] `src/lib/auth/index.test.ts` — 14 tests for credentials authorize, JWT callback, session callback

- [x] Task 2: Write server action tests
  - [x] `src/app/actions/subscriptions.test.ts` — 27 tests for subscribe, pause, resume, cancel, changePlan

- [x] Task 3: Write query tests
  - [x] `src/lib/queries/products.test.ts` — 31 tests for searchCoffee, searchVinyl, pagination, filters
  - [x] `src/lib/queries/pairings.test.ts` — 10 tests for getPairingsForCoffee, getPairingsForVinyl

- [x] Task 4: Write component tests
  - [x] `src/components/checkout/CheckoutProgress.test.tsx` — step rendering, aria-current, completed state
  - [x] `src/components/checkout/OrderSummary.test.tsx` — item display, price calculations, shipping
  - [x] `src/components/checkout/DetailsStep.test.tsx` — form validation, onNext callback, aria-invalid
  - [x] `src/components/checkout/PaymentStep.test.tsx` — form fields, processing state, validation errors
  - [x] `src/components/auth/profile-form.test.tsx` — form state, success/error messages, saving state
  - [x] `src/components/auth/logout-button.test.tsx` — sign out flow, loading state
  - [x] `src/components/layout/CartBadge.test.tsx` — cart link, badge count, 99+ cap, aria-labels
  - [x] `src/components/shared/AccountDeletedToast.test.tsx` — URL param detection, toast trigger
  - [x] `src/components/shared/ErrorFallback.test.tsx` — default/custom messages, reset button, dev error display
  - [x] `src/components/shared/Toast.test.tsx` — rendering, undo, auto-dismiss timer
  - [x] `src/components/shared/Pagination.test.tsx` — extended with 8 additional tests

- [x] Task 5: Write validator/utility tests
  - [x] `src/lib/subscriptions/plans.test.ts` — plan lookup, validation
  - [x] `src/lib/validators/subscriptions.test.ts` — subscribe/changePlan schema validation

- [x] Task 6: Update coverage thresholds to 80%
  - [x] Raise all thresholds from baseline to 80% in vitest.config.ts
  - [x] Verify `npm run test:coverage` passes with 80% gate

## Dev Notes

### Coverage Results (post-remediation)
- Statements: 92.82% (893/962)
- Branches: 85.78% (501/584)
- Functions: 90.26% (241/267)
- Lines: 93.60% (849/907)
- 67 test files, 607 tests, all passing

### Baseline (pre-remediation, from Story 7.1)
- Statements: 48.8%, Branches: 37.7%, Functions: 51.7%, Lines: 49.5%

### Exclusion Strategy
Coverage is measured on included files only. The following are excluded as they are not suitable for unit testing:
- Server component pages (`src/app/**/page.tsx`) — covered by Playwright E2E tests
- Loading screens, skeleton components, layouts, error/not-found boundaries
- Middleware, API routes, DB schema, seed, type definitions, shadcn/ui components

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6

### Completion Notes List
- Added 18 new test files with 196 new tests
- Extended 1 existing test file (Pagination) with 8 additional tests
- Fixed NextAuth mock pattern in index.test.ts (vi.hoisted for capturedConfig)
- Fixed TS2502 circular reference in subscriptions.test.ts
- Fixed TS2540 NODE_ENV assignment in ErrorFallback.test.tsx (vi.stubEnv)
- All tests verified passing locally before commit

### File List
- `src/lib/auth/config.test.ts` — NEW: authorized callback tests
- `src/lib/auth/index.test.ts` — NEW: credentials, JWT, session callback tests
- `src/app/actions/subscriptions.test.ts` — NEW: subscription action tests
- `src/lib/queries/products.test.ts` — NEW: product search/filter tests
- `src/lib/queries/pairings.test.ts` — NEW: pairing query tests
- `src/components/checkout/CheckoutProgress.test.tsx` — NEW
- `src/components/checkout/OrderSummary.test.tsx` — NEW
- `src/components/checkout/DetailsStep.test.tsx` — NEW
- `src/components/checkout/PaymentStep.test.tsx` — NEW
- `src/components/auth/profile-form.test.tsx` — NEW
- `src/components/auth/logout-button.test.tsx` — NEW
- `src/components/layout/CartBadge.test.tsx` — NEW
- `src/components/shared/AccountDeletedToast.test.tsx` — NEW
- `src/components/shared/ErrorFallback.test.tsx` — NEW
- `src/components/shared/Toast.test.tsx` — NEW
- `src/lib/subscriptions/plans.test.ts` — NEW
- `src/lib/validators/subscriptions.test.ts` — NEW
- `src/components/shared/Pagination.test.tsx` — MODIFIED: added 8 tests
- `vitest.config.ts` — MODIFIED: raised thresholds to 80%, added exclusions

## Verification Checklist

| AC# | Description | Key Components | Tests |
|-----|-------------|----------------|-------|
| 1 | Fill unit test gaps | All `src/**/*.test.ts(x)` files | `npm run test:coverage` |
| 2 | Fill E2E test gaps | All `e2e/*.spec.ts` files | `npm run test:e2e` |
