# Story 6.2: Account Deletion

## Status: done

## Story

As a registered user,
I want to delete my account and all personal data,
so that I can exercise my right to be forgotten under GDPR.

## Acceptance Criteria

1. **Delete option** — Logged-in user sees "Delete Account" on account privacy page
2. **Confirmation** — Must type "DELETE" to confirm; action described as permanent
3. **Data deletion** — All personal data permanently deleted (cascade: profile, orders, subscriptions, sessions)
4. **Session invalidation** — Active sessions invalidated on deletion
5. **Subscription cancellation** — Any active subscription cancelled before deletion
6. **Redirect** — Logged out and redirected to homepage with confirmation message
7. **Auth guard** — Non-logged-in users redirected to login
8. **Error handling** — Friendly error message on failure, account remains intact (NFR25)

## Dev Notes

### Existing Infrastructure
- All FK relationships have `onDelete: "cascade"` — deleting user row cascades to all related data
- Session deletion pattern exists in auth.ts (password reset)
- Account layout already handles auth guard

### Implementation Tasks

#### Task 1: Account Deletion Server Action
- `src/app/actions/account.ts` — `deleteAccount` action
- Verify auth, delete user row (cascades handle rest), invalidate session

#### Task 2: Account Privacy Page
- `src/app/account/privacy/page.tsx` — with delete account section
- Confirmation input (type "DELETE")

#### Task 3: Unit + E2E Tests
- Delete action: deletes user, handles errors
- Privacy page: shows delete option, confirmation flow
- Auth redirect for unauthenticated users

## Verification Checklist

| AC# | Description | Key Components | Tests |
|-----|-------------|----------------|-------|
| 1 | Delete option on privacy page | `src/components/account/DeleteAccountSection.tsx` | `src/components/account/DeleteAccountSection.test.tsx`, `e2e/account.spec.ts` |
| 2 | Type "DELETE" confirmation | `src/components/account/DeleteAccountSection.tsx` | `src/components/account/DeleteAccountSection.test.tsx`, `e2e/account.spec.ts` |
| 3 | Cascade data deletion | `src/app/actions/account.ts` | `src/app/actions/account.test.ts`, `src/test/integration/auth.test.ts` |
| 4 | Session invalidation + redirect | `src/app/actions/account.ts` | `src/app/actions/account.test.ts`, `e2e/account.spec.ts` |
