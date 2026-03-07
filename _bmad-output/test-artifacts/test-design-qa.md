---
stepsCompleted: ['step-01-detect-mode', 'step-02-load-context', 'step-03-risk-and-testability', 'step-04-coverage-plan', 'step-05-generate-output']
lastStep: 'step-05-generate-output'
lastSaved: '2026-03-07'
workflowType: 'testarch-test-design'
inputDocuments: ['prd.md', 'architecture.md', 'epics.md', 'ux-design-specification.md']
---

# Test Design for QA: sherrylenegauci

**Purpose:** Test execution recipe for QA team. Defines what to test, how to test it, and what QA needs from other teams.

**Date:** 2026-03-07
**Author:** Murat (TEA Master Test Architect)
**Status:** Draft
**Project:** sherrylenegauci

**Related:** See Architecture doc (`test-design-architecture.md`) for testability concerns and architectural blockers.

---

## Executive Summary

**Scope:** System-level test coverage for a mood-based coffee + vinyl lifestyle commerce platform. 6 epics, 41 FRs, 28 NFRs. Full-stack Next.js 16 with Vitest + Playwright.

**Risk Summary:**

- Total Risks: 12 (6 high-priority score >=6, 3 medium, 3 low)
- Critical Categories: SEC (4 risks), DATA (2 risks)

**Coverage Summary:**

- P0 tests: ~18 (critical paths, security, data integrity)
- P1 tests: ~28 (important features, integration, common workflows)
- P2 tests: ~22 (edge cases, empty states, validation)
- P3 tests: ~7 (accessibility audit, SEO, performance benchmarks)
- **Total**: ~75 tests (~3-5 weeks with 1 QA)

---

## Not in Scope

| Item | Reasoning | Mitigation |
|---|---|---|
| **Admin CRUD (FR26-FR35)** | Deferred to post-MVP per epics document | Standard CRUD patterns; manual testing sufficient until prioritised |
| **Support system (FR36-FR38)** | Deferred to post-MVP per epics document | Contact form is basic; manual validation |
| **SEO crawlability (FR39)** | Next.js App Router handles SSR by default | Verified via Lighthouse audit (P3) |
| **GA integration (FR41)** | Third-party service; validated via event firing, not end-to-end GA verification | P3 smoke test for dataLayer push |
| **Real payment provider** | MVP uses mocked payments (NFR26) | Mock contract tested; real provider tested in Phase 2 |
| **Load/stress testing** | No k6 infrastructure for MVP | Monitor via Vercel Analytics; revisit for Phase 2 at 500 concurrent users |

---

## Dependencies & Test Blockers

### Backend/Architecture Dependencies (Pre-Implementation)

**Source:** See Architecture doc "Quick Guide" for detailed mitigation plans

1. **Test data seeding infrastructure** - Dev - Pre-implementation
   - QA needs: Faker-based factories for users, products, moods, pairings, orders, subscriptions with auto-cleanup
   - Blocks: All API and E2E test development

2. **Mock payment behaviour contract** - Dev - Pre-implementation
   - QA needs: Deterministic mock outcomes (success, declined, timeout) triggered by specific test inputs
   - Blocks: Checkout and subscription test development

3. **Email intercept** - Dev - Pre-implementation
   - QA needs: Test mail trap or in-memory email capture for password reset and order confirmation
   - Blocks: Password reset and order confirmation test development

### QA Infrastructure Setup (Pre-Implementation)

1. **Test Data Factories** - QA
   - User factory (with roles: user/admin, subscription states)
   - Product factory (coffee + vinyl, stock levels)
   - Mood + pairing factory
   - Order factory (with items, statuses)
   - Auto-cleanup fixtures for parallel safety

2. **Test Environments** - QA
   - Local: `npm run dev` + test PostgreSQL + test Redis (namespaced)
   - CI/CD: GitHub Actions with Playwright shards
   - Staging: Vercel preview deploys

**Example factory pattern:**

```typescript
import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

// Factory helper
function createUser(overrides = {}) {
  return {
    email: faker.internet.email(),
    name: faker.person.fullName(),
    password: 'TestPassword123!',
    ...overrides,
  };
}

function createProduct(overrides = {}) {
  return {
    name: faker.commerce.productName(),
    price: faker.number.int({ min: 500, max: 5000 }), // pence
    stock: faker.number.int({ min: 1, max: 100 }),
    ...overrides,
  };
}

test('@P0 @API checkout completes with valid cart', async ({ request }) => {
  const user = createUser();
  const product = createProduct({ stock: 10 });

  // Seed via API
  await request.post('/api/test-data/users', { data: user });
  await request.post('/api/test-data/products', { data: product });

  // Add to cart + checkout
  const cartRes = await request.post('/api/cart', {
    data: { productId: product.id, quantity: 1 },
  });
  expect(cartRes.status()).toBe(200);

  const orderRes = await request.post('/api/orders', {
    data: { paymentMethod: 'test-success' },
  });
  expect(orderRes.status()).toBe(201);

  const order = await orderRes.json();
  expect(order.success).toBe(true);
  expect(order.data.status).toBe('confirmed');
});
```

---

## Risk Assessment

**Full risk details in Architecture doc. This section summarises risks relevant to QA test planning.**

### High-Priority Risks (Score >=6)

| Risk ID | Category | Description | Score | QA Test Coverage |
|---|---|---|---|---|
| **R-003** | DATA | Stock race condition at checkout | **9** | Concurrency test: 10 parallel checkouts for last item. Verify exactly 1 succeeds, rest get CONFLICT |
| **R-001** | SEC | RBAC bypass on admin routes | **6** | API test hitting every admin route with non-admin JWT. Expect 403 on all |
| **R-002** | SEC | XSS via user-submitted data | **6** | Automated XSS payload tests on all input endpoints (registration, support, profile update) |
| **R-004** | SEC | JWT token replay after logout | **6** | API test: login, get token, logout, replay token. Expect 401 |
| **R-007** | DATA | GDPR deletion doesn't cascade | **6** | API test: create user with orders/subscriptions, delete account, query all related tables. Expect zero rows |
| **R-011** | SEC | Password reset token leakage | **6** | API test: expired token rejected, reused token rejected, token not in response body |

### Medium/Low-Priority Risks

| Risk ID | Category | Description | Score | QA Test Coverage |
|---|---|---|---|---|
| R-005 | PERF | Initial load exceeds 2s budget | 4 | Lighthouse CI gate in GitHub Actions |
| R-008 | TECH | Subscription state machine bugs | 4 | Unit tests for all valid/invalid state transitions |
| R-012 | TECH | Cart state loss on refresh | 4 | E2E test: add items, refresh page, verify cart persists |
| R-009 | OPS | DB migration failures in CI | 2 | CI pipeline validates migrations against clean DB |
| R-010 | PERF | Redis connection exhaustion | 2 | Deferred to Phase 2 load testing |

---

## Entry Criteria

- [ ] All requirements and assumptions agreed upon by QA, Dev, PM
- [ ] Test environments provisioned (local PostgreSQL + Redis, CI pipeline)
- [ ] Test data factories ready (user, product, mood, pairing, order)
- [ ] Pre-implementation blockers resolved (seeding APIs, mock payment contract, email intercept)
- [ ] Feature deployed to test environment (Vercel preview)
- [ ] Auth.js v5 configured with test user credentials

## Exit Criteria

- [ ] All P0 tests passing (100%)
- [ ] All P1 tests passing or failures triaged (>=95%)
- [ ] No open high-priority / high-severity bugs
- [ ] Test coverage agreed as sufficient by QA Lead and Dev Lead
- [ ] All high-risk mitigations (score >=6) verified via tests
- [ ] WCAG 2.1 AA automated accessibility checks passing

---

## Test Coverage Plan

**IMPORTANT:** P0/P1/P2/P3 = **priority and risk level** (what to focus on if time-constrained), NOT execution timing. See "Execution Strategy" for when tests run.

### P0 (Critical)

**Criteria:** Blocks core functionality + High risk (>=6) + No workaround + Affects majority of users

| Test ID | Requirement | Test Level | Risk Link | Notes |
|---|---|---|---|---|
| **P0-001** | FR19+FR21: Checkout completes with stock validation | E2E | R-003 | Full checkout flow with mocked payment |
| **P0-002** | FR21: Concurrent checkout prevents overselling | API | R-003 | 10 parallel requests for last item |
| **P0-003** | NFR10: Admin routes reject non-admin users | API | R-001 | Hit every admin route with user JWT |
| **P0-004** | NFR10: Admin routes reject unauthenticated requests | API | R-001 | Hit every admin route without JWT |
| **P0-005** | NFR11: XSS payloads rejected on registration | API | R-002 | Script tags in name/email fields |
| **P0-006** | NFR11: XSS payloads rejected on support form | API | R-002 | Script tags in all text fields |
| **P0-007** | FR11: JWT invalidated on logout | API | R-004 | Logout then replay old token |
| **P0-008** | FR16: Account deletion cascades to all PII | API | R-007 | Delete user, verify orders/subs/support cleared |
| **P0-009** | FR14: Expired reset token rejected | API | R-011 | Submit expired token |
| **P0-010** | FR14: Reused reset token rejected | API | R-011 | Use token twice |
| **P0-011** | FR10+FR11: Registration and login happy path | E2E | - | Full flow: register, verify login, access protected route |
| **P0-012** | FR17-FR20: Add to cart and complete purchase | E2E | - | Maya's journey: browse, add, checkout, confirm |
| **P0-013** | FR1+FR2: Discover mood pairing and purchase | E2E | R-006 | Mood selection -> pairing view -> add to cart -> purchase |
| **P0-014** | FR23: Subscribe to coffee plan | API | - | Create subscription via Server Action |
| **P0-015** | NFR8: Password hashed with Argon2id | API | - | Register user, verify password is not stored in plaintext |
| **P0-016** | NFR7: All endpoints enforce HTTPS | API | - | Verify TLS on all routes |
| **P0-017** | NFR13: PII encrypted at rest | API | R-007 | Verify email/name not stored as plaintext in DB |
| **P0-018** | FR11: Session expires after 30 min inactivity | API | - | Configurable timeout test |

**Total P0:** ~18 tests

---

### P1 (High)

**Criteria:** Important features + Medium risk (3-4) + Common workflows + Workaround exists but difficult

| Test ID | Requirement | Test Level | Risk Link | Notes |
|---|---|---|---|---|
| **P1-001** | FR6: Coffee catalogue displays products | E2E | - | Grid layout, images, prices |
| **P1-002** | FR7: Vinyl catalogue displays products | E2E | - | Grid layout, images, prices |
| **P1-003** | FR3: Coffee page shows vinyl pairing suggestions | E2E | - | "Pairs well with" section |
| **P1-004** | FR4: Vinyl page shows coffee pairing suggestions | E2E | - | "Pairs well with" section |
| **P1-005** | FR5: Browse all moods page | E2E | - | MoodCollectionCards displayed |
| **P1-006** | FR2: View pairings within a mood | E2E | - | PairingCards with descriptions |
| **P1-007** | FR9: Search products by name | API | - | Query returns matching products within 1s (NFR3) |
| **P1-008** | FR9: Filter products by price range | API | - | Filters apply correctly |
| **P1-009** | FR9: Filter coffee by roast profile | API | - | Coffee-specific filter |
| **P1-010** | FR9: Filter vinyl by genre | API | - | Vinyl-specific filter |
| **P1-011** | FR18: Update cart quantities | API | - | Quantity increase/decrease updates totals |
| **P1-012** | FR18: Remove item from cart | API | - | Item removed, totals recalculated |
| **P1-013** | FR8: Stock indicator shows correct status | API | R-005 | In stock / Low stock / Out of stock |
| **P1-014** | FR22: View subscription plans | E2E | - | SubscriptionPlanSelector displays plans |
| **P1-015** | FR24: Pause subscription | API | R-008 | Active -> Paused transition |
| **P1-016** | FR24: Cancel subscription | API | R-008 | Active -> Cancelled transition |
| **P1-017** | FR24: Resume paused subscription | API | R-008 | Paused -> Active transition |
| **P1-018** | FR24: Change subscription plan | API | R-008 | Plan swap via Server Action |
| **P1-019** | FR24: Invalid transition rejected (cancelled -> paused) | Unit | R-008 | State machine rejects invalid transitions |
| **P1-020** | FR12: View and edit profile | API | - | Update name, verify change |
| **P1-021** | FR13: View order history | API | - | Sorted by most recent first |
| **P1-022** | FR14: Password reset full flow | E2E | R-011 | Request, receive email, reset, login with new password |
| **P1-023** | FR10: Duplicate email registration rejected | API | - | Returns CONFLICT error |
| **P1-024** | FR11: Invalid credentials return generic error | API | - | "Invalid email or password" (no email enumeration) |
| **P1-025** | FR19: Guest checkout flow | E2E | - | Complete purchase without account |
| **P1-026** | FR20: Order confirmation shows details | E2E | - | Order number, items, total, address |
| **P1-027** | NFR25: Server errors show friendly message | E2E | - | Trigger error, verify no stack trace |
| **P1-028** | FR25: Subscription status and delivery details | API | - | Active/paused/cancelled states displayed |

**Total P1:** ~28 tests

---

### P2 (Medium)

**Criteria:** Secondary features + Low risk (1-2) + Edge cases + Regression prevention

| Test ID | Requirement | Test Level | Risk Link | Notes |
|---|---|---|---|---|
| **P2-001** | FR17: Out-of-stock product cannot be added to cart | E2E | - | CartButton disabled |
| **P2-002** | FR21: Out-of-stock detected at checkout | API | R-003 | Item goes OOS between cart and checkout |
| **P2-003** | FR9: No results shows empty state with clear filters CTA | E2E | - | Empty state component |
| **P2-004** | FR13: No orders shows empty state | E2E | - | CTA to browse products |
| **P2-005** | FR18: Empty cart shows empty state | E2E | - | CTA to browse products |
| **P2-006** | FR2: Mood with no pairings shows empty state | E2E | - | Descriptive message |
| **P2-007** | FR3: Product with no pairings hides "Pairs well with" section | E2E | - | Section not rendered |
| **P2-008** | FR10: Registration form validation (invalid email, weak password) | E2E | - | Inline Zod errors |
| **P2-009** | FR12: Profile form validation (empty name) | API | - | Returns VALIDATION_ERROR |
| **P2-010** | FR19: Checkout form validation (invalid address) | E2E | - | Inline errors |
| **P2-011** | NFR4: Add to cart completes within 500ms | API | - | Response time assertion |
| **P2-012** | NFR2: SPA navigation within 500ms | E2E | - | Route transition timing |
| **P2-013** | NFR5: Product images under 200KB | Unit | - | Image size validation |
| **P2-014** | Cart persists across page refresh | E2E | R-012 | Zustand persist to localStorage |
| **P2-015** | FR8: Stock polling refreshes availability | E2E | - | Network intercept mock for stock change |
| **P2-016** | NFR9: Rate limiting blocks excess login attempts | API | - | Exceed limit, expect 429 |
| **P2-017** | FR9: Pagination on large catalogues | E2E | - | Next/prev page navigation |
| **P2-018** | FR5: Homepage shows featured moods | E2E | - | FeaturedPairingBlock components |
| **P2-019** | NFR12: Cookie consent banner appears on first visit | E2E | - | Banner visible, preference stored |
| **P2-020** | NFR12: Cookie preference persists | E2E | - | Banner does not reappear |
| **P2-021** | FR23: Non-logged-in user prompted to login for subscription | E2E | - | Redirect to login |
| **P2-022** | FR20: Guest prompted to create account after purchase | E2E | - | Post-purchase account creation prompt |

**Total P2:** ~22 tests

---

### P3 (Low)

**Criteria:** Nice-to-have + Exploratory + Performance benchmarks + Documentation validation

| Test ID | Requirement | Test Level | Notes |
|---|---|---|---|
| **P3-001** | NFR17-NFR21: WCAG 2.1 AA automated audit | E2E | Playwright axe integration on key pages |
| **P3-002** | NFR1: Lighthouse performance score >= 90 | CI | Lighthouse CI in GitHub Actions |
| **P3-003** | FR40: Structured data markup (schema.org) | Unit | Validate JSON-LD output for product pages |
| **P3-004** | NFR20: Colour contrast meets AA minimums | E2E | Automated contrast check via axe |
| **P3-005** | NFR21: All product images have alt text | E2E | Automated alt text check |
| **P3-006** | NFR18: Full keyboard navigation | E2E | Tab through key flows (checkout, cart, moods) |
| **P3-007** | FR41: GA dataLayer events fire | E2E | Verify dataLayer push on key actions |

**Total P3:** ~7 tests

---

## Execution Strategy

**Philosophy:** Run everything in PRs unless there's significant infrastructure overhead. Playwright with parallelisation handles 75+ tests in ~10-15 min.

### Every PR: Playwright + Vitest Tests (~10-15 min)

**All functional tests** (from all priority levels):

- All E2E, API, and unit tests using Playwright + Vitest
- Parallelised across 4 shards (Playwright)
- Total: ~75 tests (includes P0, P1, P2, P3)
- Lighthouse audit runs as part of CI

**Why run in PRs:** Fast feedback, no expensive infrastructure, Playwright parallelisation keeps runtime under 15 min

### Not Applicable for MVP

- **Nightly k6 performance tests:** Deferred to Phase 2 (no k6 infrastructure for MVP)
- **Weekly chaos/long-running tests:** Not applicable (monolithic Next.js on Vercel, no multi-region)

---

## QA Effort Estimate

| Priority | Count | Effort Range | Notes |
|---|---|---|---|
| P0 | ~18 | ~1.5-2.5 weeks | Complex setup (concurrency, security, auth flows) |
| P1 | ~28 | ~1-2 weeks | Standard coverage (catalogue, subscriptions, search) |
| P2 | ~22 | ~3-5 days | Edge cases, empty states, validation |
| P3 | ~7 | ~1-2 days | Accessibility audit, Lighthouse, SEO checks |
| **Total** | **~75** | **~3-5 weeks** | **1 QA engineer, full-time** |

**Assumptions:**

- Includes test design, implementation, debugging, CI integration
- Excludes ongoing maintenance (~10% effort)
- Assumes test infrastructure (factories, fixtures) ready before QA starts
- Effort front-loaded on P0 (security and concurrency tests are most complex)

---

## Implementation Planning Handoff

| Work Item | Owner | Target Milestone | Dependencies/Notes |
|---|---|---|---|
| Test data factories (user, product, mood, pairing, order, subscription) | QA + Dev | Before Epic 1 testing | Requires Drizzle schema finalised |
| Mock payment contract definition | Dev | Before Epic 4 | Document success/declined/timeout triggers |
| Email intercept setup (Mailhog or Ethereal) | Dev | Before Epic 1 Story 1.4 | Password reset flow blocked |
| Redis test namespace configuration | Dev | Before Epic 1 | Parallel test safety |
| Playwright + Vitest CI configuration | QA | Epic 1 Story 1.1 | GitHub Actions pipeline |
| Accessibility testing setup (axe integration) | QA | Before Epic 2 | Playwright axe plugin |

---

## Tooling & Access

| Tool or Service | Purpose | Access Required | Status |
|---|---|---|---|
| Playwright | E2E + API testing | npm install | Ready |
| Vitest | Unit testing | npm install | Ready |
| @faker-js/faker | Test data generation | npm install | Ready |
| Mailhog or Ethereal | Email intercept for tests | Local Docker / cloud service | Pending |
| Neon/Supabase PostgreSQL | Test database | Separate test database/branch | Pending |
| Upstash Redis | Test cache (namespaced) | Test namespace credentials | Pending |

---

## Interworking & Regression

| Service/Component | Impact | Regression Scope | Validation Steps |
|---|---|---|---|
| **PostgreSQL (Neon/Supabase)** | All data persistence | Schema migrations must not break existing data | CI runs migrations against test DB before deploy |
| **Upstash Redis** | Stock cache, rate limiting, token blocklist | Cache invalidation must not break stock display or auth | Test stock cache miss fallback to DB |
| **Auth.js v5** | Authentication + authorisation | Auth upgrade must not break existing sessions | Login/logout/RBAC tests in every PR |
| **Vercel** | Hosting + CDN | Deploy must not break SSR/SSG rendering | Lighthouse CI + E2E smoke on preview deploy |
| **Mocked Payment Service** | Checkout flow | Mock behaviour must match contract | Checkout tests validate all mock outcomes |

**Regression test strategy:**

- All ~75 tests run on every PR (full regression in <15 min)
- No separate regression suite needed - PR tests ARE the regression suite
- Preview deploy E2E tests validate SSR rendering on Vercel

---

## Appendix A: Code Examples & Tagging

**Playwright Tags for Selective Execution:**

```typescript
import { test, expect } from '@playwright/test';

// P0 critical test
test('@P0 @API @Security admin route rejects non-admin user', async ({ request }) => {
  // Login as regular user
  const loginRes = await request.post('/api/auth/login', {
    data: { email: 'user@test.com', password: 'TestPassword123!' },
  });
  const { data: { token } } = await loginRes.json();

  // Hit admin route with user token
  const adminRes = await request.get('/api/admin/products', {
    headers: { Authorization: `Bearer ${token}` },
  });

  expect(adminRes.status()).toBe(403);
  const body = await adminRes.json();
  expect(body.error.code).toBe('FORBIDDEN');
});

// P1 integration test
test('@P1 @API subscription pause works', async ({ request }) => {
  // Seed active subscription via factory
  const sub = await seedSubscription({ status: 'active' });

  const res = await request.post(`/api/subscriptions/${sub.id}/pause`);

  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body.success).toBe(true);
  expect(body.data.status).toBe('paused');
});
```

**Run specific tags:**

```bash
# Run only P0 tests
npx playwright test --grep @P0

# Run P0 + P1 tests
npx playwright test --grep "@P0|@P1"

# Run only security tests
npx playwright test --grep @Security

# Run all tests (PR default)
npx playwright test
```

---

## Appendix B: Knowledge Base References

- **Risk Governance**: `risk-governance.md` - Risk scoring methodology
- **Probability-Impact**: `probability-impact.md` - 3x3 scoring matrix
- **Test Priorities Matrix**: `test-priorities-matrix.md` - P0-P3 criteria
- **Test Levels Framework**: `test-levels-framework.md` - E2E vs API vs Unit selection
- **Test Quality**: `test-quality.md` - Definition of Done (no hard waits, <300 lines, <1.5 min)
- **ADR Quality Readiness**: `adr-quality-readiness-checklist.md` - 29-criteria testability framework

---

**Generated by:** BMad TEA Agent - Master Test Architect
**Workflow:** `_bmad/tea/testarch/test-design`
**Version:** 5.0 (BMad v6)
