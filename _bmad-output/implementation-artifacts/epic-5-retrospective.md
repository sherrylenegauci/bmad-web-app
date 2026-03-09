# Epic 5 Retrospective: Coffee Subscriptions

**Date:** 2026-03-09
**Epic:** 5 — Coffee Subscriptions
**Stories Completed:** 5.1, 5.2, 5.3
**PRs:** #30 (all 3 stories combined)

---

## What Went Well

1. **Existing schema was ready** — The `subscriptions` table with plan/status enums, indexes, and user FK was already in place from the database migration in Epic 1. No schema changes needed.

2. **Established patterns accelerated development** — Server actions, Zod validators, status badge components, and the account page layout all followed patterns set in Epics 1-4. Copy-adapt was fast and consistent.

3. **All 3 stories shipped in a single PR** — Because the subscription feature is cohesive (plans → management → status display share the same page and actions), batching them was more efficient than 3 separate PRs.

4. **Code review caught real issues** — Two High-severity findings (TOCTOU race condition and incomplete duplicate guard) were caught and fixed before merge. Transactions now wrap all mutation actions.

5. **CI green on first push** — 389 unit tests, 168 E2E tests, lint, and type-check all passed on initial push. Review fixes also passed CI first time.

## What Could Be Improved

1. **No database-level uniqueness constraint** — The TOCTOU fix uses transactions, but a partial unique index on `(user_id) WHERE status IN ('active', 'paused')` would provide a hard guarantee at the DB level. Should be added as a migration.

2. **Authenticated E2E tests still skipped** — The project doesn't have an auth fixture for E2E testing. All subscription management E2E tests are `test.skip()`. This gap has accumulated since Epic 4 (order history has the same problem). Setting up a Playwright auth fixture should be prioritised.

3. **Single `useTransition` for all actions** — The management component shares one `isPending` state across pause/resume/cancel/change-plan. Users can't tell which action is processing. Should track per-action loading state.

4. **No subscription seed data** — The seed script doesn't create any subscriptions, so the management UI can't be tested without manually subscribing first. Adding a demo subscription to the seed would help.

## Action Items

| # | Action | Owner | Priority |
|---|--------|-------|----------|
| 1 | Add partial unique index migration for subscriptions (user_id + active/paused) | Dev | High |
| 2 | Set up Playwright auth fixture for authenticated E2E tests | Dev | High |
| 3 | Add per-action loading state to SubscriptionManagement | Dev | Medium |
| 4 | Add demo subscription to seed data | Dev | Low |

## Metrics

- **Files created:** 12
- **Lines of code:** ~1,148
- **Unit tests added:** 32 (across 3 test files)
- **E2E tests added:** 11 (1 active, 10 skipped pending auth fixture)
- **Code review findings:** 5 (2 High, 2 Medium, 1 Low) — 3 fixed
- **CI runs to merge:** 2 (initial + review fixes)
