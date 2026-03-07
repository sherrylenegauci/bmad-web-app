---
stepsCompleted: ['step-01-detect-mode', 'step-02-load-context', 'step-03-risk-and-testability', 'step-04-coverage-plan', 'step-05-generate-output']
lastStep: 'step-05-generate-output'
lastSaved: '2026-03-07'
workflowType: 'testarch-test-design'
inputDocuments: ['prd.md', 'architecture.md', 'epics.md', 'ux-design-specification.md']
---

# Test Design for Architecture: sherrylenegauci

**Purpose:** Architectural concerns, testability gaps, and NFR requirements for review by Architecture/Dev teams. Serves as a contract between QA and Engineering on what must be addressed before test development begins.

**Date:** 2026-03-07
**Author:** Murat (TEA Master Test Architect)
**Status:** Architecture Review Pending
**Project:** sherrylenegauci
**PRD Reference:** `_bmad-output/planning-artifacts/prd.md`
**ADR Reference:** `_bmad-output/planning-artifacts/architecture.md`

---

## Executive Summary

**Scope:** System-level test design for a mood-based coffee + vinyl lifestyle commerce platform (UK market). Full-stack Next.js 16 web application with PostgreSQL, Redis caching, JWT auth, and mocked payment integration.

**Business Context** (from PRD):

- **Revenue/Impact:** Primary KPI is total purchases (one-off + subscription). Platform monetises through coffee subscriptions and vinyl record sales.
- **Problem:** No existing platform unifies coffee and vinyl as a mood-driven lifestyle experience.
- **GA Launch:** MVP (Phase 1) - timeline TBD

**Architecture** (from ADR):

- **Key Decision 1:** Next.js 16 with App Router, Server Actions for mutations, Route Handlers for REST
- **Key Decision 2:** Auth.js v5 with JWT (15-min access, 7-day refresh), Argon2id, middleware RBAC
- **Key Decision 3:** Drizzle ORM + PostgreSQL (Neon/Supabase), Upstash Redis for caching/rate limiting

**Expected Scale** (from ADR):

- 500 concurrent users, up to 10,000 SKUs, 99.9% uptime during UK business hours

**Risk Summary:**

- **Total risks**: 12
- **High-priority (>=6)**: 6 risks requiring immediate mitigation (1 critical blocker at score 9)
- **Test effort**: ~65-120 tests (~3-5 weeks for 1 QA)

---

## Quick Guide

### BLOCKERS - Team Must Decide (Can't Proceed Without)

**Pre-Implementation Critical Path** - These MUST be completed before QA can write integration tests:

1. **ASR-1: Test data seeding infrastructure** - Implement programmatic test data factories with Faker + auto-cleanup. Tests need deterministic state injection ("user with active subscription", "product with zero stock") without relying on UI. (recommended owner: Dev)
2. **ASR-2: Mock payment behaviour contract** - Define explicit mock payment outcomes: success, card declined, timeout, network error. Map specific test card numbers to specific outcomes. (recommended owner: Dev)
3. **ASR-3: Email intercept strategy** - Implement a test mail trap (Mailhog or Ethereal) for test environments, or mock email service with in-memory capture for password reset and order confirmation flows. (recommended owner: Dev)

**What we need from team:** Complete these 3 items pre-implementation or test development is blocked.

---

### HIGH PRIORITY - Team Should Validate (We Provide Recommendation, You Approve)

1. **R-003: Stock race condition (Score 9)** - Implement database-level row locking (SELECT FOR UPDATE) on stock decrement at checkout. This is the only critical blocker. (implementation phase)
2. **ASR-4: Redis test isolation** - Use per-test key namespacing or a separate Redis namespace for test runs. Disable rate limiting in test environments. (implementation phase)
3. **ASR-5: Session timeout configurability** - Make JWT expiry configurable via environment variable (short timeout in tests, 30-min in production). (implementation phase)

**What we need from team:** Review recommendations and approve (or suggest changes).

---

### INFO ONLY - Solutions Provided (Review, No Decisions Needed)

1. **Test strategy**: ~70% API tests, ~20% E2E tests, ~10% Unit tests (API-heavy due to Server Actions pattern)
2. **Tooling**: Vitest (unit) + Playwright (API + E2E), as specified in architecture
3. **CI/CD**: All functional tests run in every PR (<15 min with Playwright parallelisation)
4. **Coverage**: ~65-120 test scenarios prioritised P0-P3 with risk-based classification
5. **Quality gates**: P0 = 100% pass, P1 >= 95% pass, no unmitigated high-risk items

**What we need from team:** Just review and acknowledge.

---

## For Architects and Devs - Open Topics

### Risk Assessment

**Total risks identified**: 12 (6 high-priority score >=6, 3 medium, 3 low)

#### High-Priority Risks (Score >=6) - IMMEDIATE ATTENTION

| Risk ID | Category | Description | Prob | Impact | Score | Mitigation | Owner | Timeline |
|---|---|---|---|---|---|---|---|---|
| **R-003** | **DATA** | Stock race condition at checkout - concurrent users can oversell last item | 3 | 3 | **9** | Database-level row locking (SELECT FOR UPDATE) on stock decrement | Dev | Pre-implementation |
| **R-001** | **SEC** | RBAC bypass - admin routes accessible to regular users if middleware misconfigured | 2 | 3 | **6** | Auth boundary tests for every admin route. Middleware unit tests | Dev | Implementation |
| **R-002** | **SEC** | XSS via user-submitted data (support forms, pairing descriptions) | 2 | 3 | **6** | Zod sanitisation on all inputs. CSP headers | Dev | Implementation |
| **R-004** | **SEC** | JWT token theft/replay - no blocklist validation on every protected request | 2 | 3 | **6** | Validate against Redis blocklist on all protected routes | Dev | Implementation |
| **R-007** | **DATA** | GDPR non-compliance - account deletion doesn't cascade to all PII across tables | 2 | 3 | **6** | Cascade deletion covering all tables with user_id FK | Dev | Implementation |
| **R-011** | **SEC** | Password reset token leakage via URL, logs, or referrer headers | 2 | 3 | **6** | Use POST for token validation. Ensure tokens expire. No token logging | Dev | Implementation |

#### Medium-Priority Risks (Score 3-5)

| Risk ID | Category | Description | Prob | Impact | Score | Mitigation | Owner |
|---|---|---|---|---|---|---|---|
| R-005 | PERF | 2-second initial load budget exceeded due to unoptimised images or large JS bundles | 2 | 2 | 4 | Lighthouse CI gate, next/image, bundle analysis | Dev |
| R-008 | TECH | Subscription state machine bugs - invalid transitions (cancelled to paused) | 2 | 2 | 4 | State machine unit tests for all valid/invalid transitions | Dev |
| R-012 | TECH | Cart state loss on page refresh - Zustand client-only state not persisted | 2 | 2 | 4 | Zustand persist middleware to localStorage | Dev |

#### Low-Priority Risks (Score 1-2)

| Risk ID | Category | Description | Prob | Impact | Score | Action |
|---|---|---|---|---|---|---|
| R-006 | BUS | Mood pairing discovery doesn't drive purchases (core hypothesis fails) | 2 | 3 | 6 | Monitor via GA funnel tracking |
| R-009 | OPS | Database migration failures in CI | 1 | 2 | 2 | Monitor |
| R-010 | PERF | Redis connection exhaustion under 500 concurrent users | 1 | 2 | 2 | Monitor |

#### Risk Category Legend

- **TECH**: Technical/Architecture (flaws, integration, scalability)
- **SEC**: Security (access controls, auth, data exposure)
- **PERF**: Performance (SLA violations, degradation, resource limits)
- **DATA**: Data Integrity (loss, corruption, inconsistency)
- **BUS**: Business Impact (UX harm, logic errors, revenue)
- **OPS**: Operations (deployment, config, monitoring)

---

### Testability Concerns and Architectural Gaps

#### 1. Blockers to Fast Feedback (WHAT WE NEED FROM ARCHITECTURE)

| Concern | Impact | What Architecture Must Provide | Owner | Timeline |
|---|---|---|---|---|
| **No test data seeding infrastructure** | Cannot parallelise tests or test edge cases without manual DB setup | Faker-based factories with auto-cleanup in `src/test/fixtures/`. Drizzle-based seeding helpers | Dev | Pre-implementation |
| **No mock payment behaviour contract** | Cannot test payment failure paths deterministically | Explicit mock outcomes (success/declined/timeout) mapped to test card numbers | Dev | Pre-implementation |
| **No email intercept strategy** | Cannot verify password reset or order confirmation flows | Test mail trap (Mailhog/Ethereal) or in-memory email capture | Dev | Pre-implementation |

#### 2. Architectural Improvements Needed

1. **Redis test isolation**
   - **Current problem**: Parallel tests share Redis state; rate limiting blocks test execution
   - **Required change**: Per-test key namespacing or separate Redis namespace; disable rate limiting in test env
   - **Impact if not fixed**: Flaky tests, blocked test execution
   - **Owner**: Dev
   - **Timeline**: Implementation phase

2. **Session timeout configurability**
   - **Current problem**: 30-minute session timeout cannot be tested without real-time wait
   - **Required change**: JWT expiry configurable via environment variable
   - **Impact if not fixed**: Cannot validate session expiry (NFR9)
   - **Owner**: Dev
   - **Timeline**: Implementation phase

3. **Stock polling determinism**
   - **Current problem**: 30-60 second stock polling interval makes UI assertions non-deterministic
   - **Required change**: Expose polling trigger via test hook or ensure tests use network interception
   - **Impact if not fixed**: Flaky E2E stock display tests
   - **Owner**: Dev
   - **Timeline**: Implementation phase

---

### Testability Assessment Summary

#### What Works Well

- Server Actions + standard response shape `{ success, data?, error? }` enable rich API-level testing without UI
- Drizzle ORM typed schemas support isolated data layer testing
- shadcn/ui (Radix primitives) provides WCAG 2.1 AA by default, supporting automated accessibility assertions
- Middleware-based RBAC centralises auth boundary testing
- Zustand stores are testable in isolation (unit tests for cart logic)
- GitHub Actions CI pipeline already planned for lint, type-check, test gates

#### Accepted Trade-offs (No Action Required)

- **Mocked payment for MVP** - Real payment integration deferred to Phase 2. Mock is sufficient for validating checkout flow structure.
- **No distributed tracing** - Acceptable for a monolithic Next.js app. Sentry covers error tracking. Revisit if microservice extraction happens.

---

### Risk Mitigation Plans (High-Priority Risks >=6)

#### R-003: Stock race condition at checkout (Score: 9) - CRITICAL BLOCKER

**Mitigation Strategy:**

1. Implement database-level stock decrement using `SELECT ... FOR UPDATE` or atomic `UPDATE ... WHERE stock >= requested_quantity`
2. Return explicit `CONFLICT` error when stock insufficient
3. Wrap checkout in database transaction (stock check + decrement + order create)

**Owner:** Dev
**Timeline:** Pre-implementation (must be in place before checkout story)
**Status:** Planned
**Verification:** Concurrency test with 10 parallel checkout requests for last-item stock

#### R-001: RBAC bypass (Score: 6)

**Mitigation Strategy:**

1. Middleware enforces admin role check on all `/admin/*` and `/api/admin/*` routes
2. Server Actions validate role before processing admin mutations

**Owner:** Dev
**Timeline:** Implementation (Epic 1, Story 1.1)
**Status:** Planned
**Verification:** API tests hitting every admin route with non-admin JWT

#### R-002: XSS injection (Score: 6)

**Mitigation Strategy:**

1. Zod schema validation strips/escapes dangerous characters on all user inputs
2. Configure Content-Security-Policy headers in Next.js middleware
3. React's built-in XSS protection for rendered content

**Owner:** Dev
**Timeline:** Implementation phase
**Status:** Planned
**Verification:** Automated XSS payload tests on all input endpoints

#### R-004: JWT token replay (Score: 6)

**Mitigation Strategy:**

1. Validate access tokens against Redis blocklist on every protected route
2. Add token to blocklist on logout and password reset
3. Short-lived access tokens (15-min) limit replay window

**Owner:** Dev
**Timeline:** Implementation (Epic 1, Story 1.3)
**Status:** Planned
**Verification:** API test: logout, then replay old token - expect 401

#### R-007: GDPR deletion cascade (Score: 6)

**Mitigation Strategy:**

1. Account deletion Server Action cascades to: orders, order_items, subscriptions, support_requests, sessions
2. Verify all tables with user_id FK are covered in cascade
3. Active subscription cancelled before deletion

**Owner:** Dev
**Timeline:** Implementation (Epic 6, Story 6.2)
**Status:** Planned
**Verification:** API test: delete account, then query all related tables - expect zero rows

#### R-011: Password reset token security (Score: 6)

**Mitigation Strategy:**

1. Use POST endpoint for token validation (not GET with token in query string)
2. Tokens expire after 1 hour
3. Tokens are single-use (consumed on password change)
4. No token values in server logs

**Owner:** Dev
**Timeline:** Implementation (Epic 1, Story 1.4)
**Status:** Planned
**Verification:** API tests for expired token, reused token, and token format in responses

---

### Assumptions and Dependencies

#### Assumptions

1. Neon or Supabase PostgreSQL supports row-level locking (SELECT FOR UPDATE) needed for R-003 mitigation
2. Auth.js v5 JWT implementation supports custom claims for role-based access
3. Upstash Redis supports key namespacing or database separation for test isolation

#### Dependencies

1. PostgreSQL provider selection (Neon vs Supabase) - Required before database schema implementation
2. Vercel deployment configuration - Required before CI/CD pipeline setup
3. shadcn/ui design token configuration - Required before UI component development

#### Risks to Plan

- **Risk**: Test data factory development takes longer than expected
  - **Impact**: Delays all E2E and API test development
  - **Contingency**: Start with minimal factories (user + product), expand incrementally per epic

---

**End of Architecture Document**

**Next Steps for Architecture Team:**

1. Review Quick Guide and prioritise blockers (3 pre-implementation items)
2. Assign owners and timelines for high-priority risks (>=6)
3. Validate assumptions (PostgreSQL locking, Auth.js claims, Redis namespacing)
4. Provide feedback to QA on testability gaps

**Next Steps for QA Team:**

1. Wait for pre-implementation blockers to be resolved
2. Refer to companion QA doc (`test-design-qa.md`) for test scenarios
3. Begin test infrastructure setup (factories, fixtures, environments)
