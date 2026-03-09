# Epic 6 Retrospective: Privacy & Data Rights

**Date:** 2026-03-09
**Epic:** 6 — Privacy & Data Rights
**Stories Completed:** 6.1 (Cookie Consent & Privacy Policy), 6.2 (Account Deletion)
**PR:** #34

---

## What Went Well

1. **Cascade deletes made account deletion simple** — All FK relationships already had `onDelete: "cascade"` from the initial schema. Deleting the user row automatically cleans up sessions, orders, order_items, subscriptions, and password_reset_tokens. No manual cascade logic needed.

2. **`useSyncExternalStore` solved a lint issue elegantly** — Initial `useEffect` + `setState` approach for CookieConsent triggered React's strict mode lint rule about synchronous state updates in effects. Switching to `useSyncExternalStore` for localStorage was a cleaner pattern that avoids the issue and removes the need for async test wrappers.

3. **Code review caught meaningful issues** — 4 findings (1 High, 3 Medium) were all valid and fixed before merge:
   - H1: Missing Privacy Settings link on account dashboard (discoverability gap)
   - M1: Auth checked after confirmation (information leak to unauthenticated callers)
   - M2: No rate limiting on deleteAccount (inconsistent with other sensitive actions)
   - M3: `?deleted=1` query param not handled on homepage (missing confirmation toast)

4. **Small, focused epic** — 2 stories with clear scope meant fast delivery. 13 files changed, 884 lines added. All unit tests (411) and type-check passed on first push.

5. **Previous retro action items partially addressed** — Epic 5's retro flagged the need for rate limiting consistency. Epic 6's code review caught the same pattern (M2), showing the review process is catching what dev misses.

## What Could Be Improved

1. **Authenticated E2E tests still skipped** — Epic 5's retro action item #2 (Playwright auth fixture) remains unaddressed. Epic 6 added 3 more skipped auth-dependent E2E tests. This gap is growing with each epic.

2. **Privacy policy page has heavy inline Tailwind** — The prose styling uses 7 `[&_tag]` overrides in a single className. If another prose page is needed, this pattern should be extracted to a shared utility or component.

3. **No subscription cancellation before account deletion** — Story 6.2 AC says "any active subscription is cancelled before deletion." The implementation relies on cascade deletes, which permanently remove the subscription row rather than cancelling it first. If a payment provider integration exists in the future, the subscription should be explicitly cancelled before deletion.

4. **Cookie consent doesn't dispatch storage event for same-tab** — The `useSyncExternalStore` subscribe function listens to the `storage` event, which only fires for cross-tab changes. Same-tab dismissal works via the `dismissed` state, but the pattern is slightly misleading.

## Previous Retro Follow-Through (Epic 5)

| # | Action Item | Status |
|---|-------------|--------|
| 1 | Add partial unique index migration for subscriptions | Not addressed |
| 2 | Set up Playwright auth fixture | Not addressed |
| 3 | Add per-action loading state to SubscriptionManagement | Not addressed |
| 4 | Add demo subscription to seed data | Not addressed |

**Assessment:** None of Epic 5's action items were addressed during Epic 6. The auth fixture gap (item #2) continues to compound — now affecting E2E tests across order history, subscriptions, and account deletion.

## Action Items

| # | Action | Owner | Priority |
|---|--------|-------|----------|
| 1 | Set up Playwright auth fixture (carried from Epic 5) | Dev | High |
| 2 | Add partial unique index migration for subscriptions (carried from Epic 5) | Dev | High |
| 3 | Add explicit subscription cancellation before account deletion (for future payment integration) | Dev | Medium |
| 4 | Extract prose styling to shared utility if another content page is needed | Dev | Low |

## Metrics

- **Files created:** 11
- **Files modified:** 6
- **Lines of code:** ~884
- **Unit tests added:** 22 (CookieConsent: 7, DeleteAccountSection: 7, deleteAccount action: 8)
- **E2E tests added:** 10 (7 active, 3 skipped pending auth fixture)
- **Code review findings:** 4 (1 High, 3 Medium) — all fixed
- **CI runs to merge:** 3 (initial + review fixes + cookie text simplification)
