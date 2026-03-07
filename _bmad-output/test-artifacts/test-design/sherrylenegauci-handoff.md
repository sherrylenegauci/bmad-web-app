---
title: 'TEA Test Design -> BMAD Handoff Document'
version: '1.0'
workflowType: 'testarch-test-design-handoff'
inputDocuments: ['test-design-architecture.md', 'test-design-qa.md']
sourceWorkflow: 'testarch-test-design'
generatedBy: 'TEA Master Test Architect'
generatedAt: '2026-03-07'
projectName: 'sherrylenegauci'
---

# TEA -> BMAD Integration Handoff

## Purpose

This document bridges TEA's test design outputs with BMAD's epic/story decomposition workflow (`create-epics-and-stories`). It provides structured integration guidance so that quality requirements, risk assessments, and test strategies flow into implementation planning.

## TEA Artifacts Inventory

| Artifact | Path | BMAD Integration Point |
|---|---|---|
| Test Design Architecture | `_bmad-output/test-artifacts/test-design-architecture.md` | Epic quality requirements, pre-implementation blockers |
| Test Design QA | `_bmad-output/test-artifacts/test-design-qa.md` | Story acceptance criteria, test scenario references |
| Risk Assessment | (embedded in both documents) | Epic risk classification, story priority |
| Coverage Strategy | (embedded in QA document) | Story test requirements, P0-P3 mapping |

## Epic-Level Integration Guidance

### Risk References

The following high-priority risks (score >=6) should appear as epic-level quality gates:

| Risk ID | Score | Relevant Epic | Quality Gate |
|---|---|---|---|
| R-003 | 9 | Epic 4 (Cart & Checkout) | Stock race condition must be mitigated with row locking before checkout stories begin |
| R-001 | 6 | Epic 1 (Foundation & Accounts) | RBAC middleware must pass boundary tests for all admin routes |
| R-002 | 6 | All Epics (cross-cutting) | Zod input sanitisation + CSP headers must be in place |
| R-004 | 6 | Epic 1 (Foundation & Accounts) | JWT blocklist validation on all protected routes |
| R-007 | 6 | Epic 6 (Privacy & Data Rights) | Cascade deletion must cover all tables with user_id FK |
| R-011 | 6 | Epic 1 (Foundation & Accounts) | Password reset tokens: POST-based, time-limited, single-use |

### Quality Gates

| Epic | Gate Criteria |
|---|---|
| Epic 1: Foundation & Accounts | Auth boundary tests pass (R-001), JWT invalidation works (R-004), password reset secure (R-011) |
| Epic 2: Product Catalogue | Product pages load within 2s (NFR1), images under 200KB (NFR5), accessibility checks pass |
| Epic 3: Mood Pairing Discovery | Pairing discovery flow completes end-to-end, cross-reference suggestions render correctly |
| Epic 4: Cart & Checkout | Stock concurrency test passes (R-003), checkout flow completes, stock validation at checkout works |
| Epic 5: Coffee Subscriptions | All subscription state transitions valid (R-008), no invalid transitions allowed |
| Epic 6: Privacy & Data Rights | GDPR deletion cascades to all tables (R-007), cookie consent functional |

## Story-Level Integration Guidance

### P0/P1 Test Scenarios -> Story Acceptance Criteria

The following critical test scenarios MUST be included as acceptance criteria in their respective stories:

**Epic 1 Stories:**
- Story 1.1 (Scaffold): CI pipeline runs lint, type-check, tests. Sentry captures errors. Test data factories available.
- Story 1.2 (Registration): P0-011 - Registration creates account with Argon2id hashing. P0-005 - XSS payloads rejected.
- Story 1.3 (Login/Logout): P0-007 - JWT invalidated on logout. P0-018 - Session expires after inactivity.
- Story 1.4 (Password Reset): P0-009 - Expired token rejected. P0-010 - Reused token rejected.
- Story 1.5 (Profile): P1-020 - Profile update with validation.

**Epic 2 Stories:**
- Story 2.1 (Coffee Catalogue): P1-001 - Products display with images, prices. NFR5 images under 200KB.
- Story 2.2 (Vinyl Catalogue): P1-002 - Products display with images, prices.
- Story 2.3 (Search & Filter): P1-007 through P1-010 - Search and filter results within 1s.
- Story 2.4 (Stock): P1-013 - Stock indicator shows correct status. P2-015 - Polling refreshes.

**Epic 3 Stories:**
- Story 3.1 (Browse Moods): P1-005 - All moods displayed as MoodCollectionCards.
- Story 3.2 (View Pairings): P1-006 - PairingCards with descriptions. P2-006 - Empty state for mood with no pairings.
- Story 3.3 (Cross-References): P1-003, P1-004 - Suggested pairings on product pages. P2-007 - Section hidden when no pairings.

**Epic 4 Stories:**
- Story 4.1 (Cart): P1-011, P1-012 - Cart CRUD within 500ms. P2-001 - OOS product cannot be added. P2-014 - Cart persists on refresh.
- Story 4.2 (Checkout): P0-001 - Checkout completes. P0-002 - Concurrent checkout prevents overselling. P2-002 - OOS detected at checkout.
- Story 4.3 (Confirmation): P1-026 - Confirmation shows details. P2-022 - Guest prompted to create account.
- Story 4.4 (Order History): P1-021 - Orders sorted by most recent. P2-004 - Empty state.

**Epic 5 Stories:**
- Story 5.1 (Subscribe): P0-014 - Subscription created. P1-014 - Plans displayed. P2-021 - Non-logged-in redirected.
- Story 5.2 (Manage): P1-015 through P1-019 - Pause/cancel/resume/change plan + invalid transitions rejected.
- Story 5.3 (Status): P1-028 - Subscription status and delivery details displayed.

**Epic 6 Stories:**
- Story 6.1 (Cookie Consent): P2-019, P2-020 - Banner appears, preference persists.
- Story 6.2 (Account Deletion): P0-008 - Deletion cascades to all PII tables.

### Data-TestId Requirements

For E2E test stability, the following `data-testid` attributes should be included in component implementations:

- `data-testid="login-email"`, `data-testid="login-password"`, `data-testid="login-submit"`
- `data-testid="register-email"`, `data-testid="register-password"`, `data-testid="register-name"`
- `data-testid="add-to-cart"`, `data-testid="cart-item-quantity"`, `data-testid="cart-item-remove"`
- `data-testid="checkout-submit"`, `data-testid="order-confirmation"`
- `data-testid="mood-card"`, `data-testid="pairing-card"`, `data-testid="product-card"`
- `data-testid="stock-indicator"`, `data-testid="price-display"`
- `data-testid="subscription-plan-selector"`, `data-testid="subscription-status"`
- `data-testid="cookie-consent-banner"`, `data-testid="cookie-accept"`, `data-testid="cookie-reject"`

## Risk-to-Story Mapping

| Risk ID | Category | PxI | Recommended Story/Epic | Test Level |
|---|---|---|---|---|
| R-003 | DATA | 9 | Epic 4 / Story 4.2 (Checkout) | API (concurrency) |
| R-001 | SEC | 6 | Epic 1 / Story 1.1 (Scaffold - middleware) | API |
| R-002 | SEC | 6 | Cross-cutting (all input forms) | API |
| R-004 | SEC | 6 | Epic 1 / Story 1.3 (Login/Logout) | API |
| R-007 | DATA | 6 | Epic 6 / Story 6.2 (Account Deletion) | API |
| R-011 | SEC | 6 | Epic 1 / Story 1.4 (Password Reset) | API |
| R-005 | PERF | 4 | Epic 2 / Story 2.1-2.2 (Catalogues) | CI (Lighthouse) |
| R-008 | TECH | 4 | Epic 5 / Story 5.2 (Manage Subscription) | Unit |
| R-012 | TECH | 4 | Epic 4 / Story 4.1 (Cart) | E2E |

## Recommended BMAD -> TEA Workflow Sequence

1. **TEA Test Design** (`TD`) -> produces this handoff document (COMPLETE)
2. **BMAD Create Epics & Stories** -> consumes this handoff, embeds quality requirements
3. **TEA ATDD** (`AT`) -> generates acceptance tests per story (P0 scenarios first)
4. **BMAD Implementation** -> developers implement with test-first guidance
5. **TEA Automate** (`TA`) -> generates full test suite per story
6. **TEA Trace** (`TR`) -> validates coverage completeness

## Phase Transition Quality Gates

| From Phase | To Phase | Gate Criteria |
|---|---|---|
| Test Design | Epic/Story Creation | All P0 risks have mitigation strategy (COMPLETE) |
| Epic/Story Creation | ATDD | Stories have acceptance criteria from test design |
| ATDD | Implementation | Failing acceptance tests exist for all P0/P1 scenarios |
| Implementation | Test Automation | All acceptance tests pass |
| Test Automation | Release | Trace matrix shows >=80% coverage of P0/P1 requirements |
