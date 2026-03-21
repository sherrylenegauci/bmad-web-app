# Story 1.4: Password Reset

Status: done

## Story

As a registered user,
I want to reset my password via email,
so that I can regain access if I forget my credentials.

## Acceptance Criteria

1. **Given** I am on the password reset request page **When** I enter my registered email and submit **Then** a password reset email is sent with a secure, time-limited token

2. **Given** I am on the password reset request page **When** I enter an unregistered email **Then** I see the same success message (no email enumeration)

3. **Given** I have received a reset email **When** I click the link and enter a new valid password **Then** my password is updated (hashed with Argon2id) **And** I am redirected to the login page with a success message **And** any existing sessions are invalidated

4. **Given** I have a reset link **When** the token has expired **Then** I see a clear message that the link has expired and am offered to request a new one

## Tasks / Subtasks

- [x] Task 1: Password Reset Zod Schemas (AC: #1, #3)
  - [x] Add `resetPasswordRequestSchema` to `src/lib/validators/auth.ts` (email only, same validation as login)
  - [x] Add `resetPasswordSchema` to `src/lib/validators/auth.ts` (token + newPassword with same strength rules as registerSchema)
  - [x] Export `ResetPasswordRequestInput` and `ResetPasswordInput` types
  - [x] Add unit tests for both schemas

- [x] Task 2: Password Reset Tokens Table (AC: #1, #4)
  - [x] Create `src/lib/db/schema/password-reset-tokens.ts` with columns: id (UUID), userId (UUID FK→users), tokenHash (text), expiresAt (timestamp), createdAt (timestamp)
  - [x] Add index on tokenHash for fast lookup
  - [x] Export from `src/lib/db/schema/index.ts`
  - [x] Generate and run Drizzle migration

- [x] Task 3: Email Service Interface & Mock (AC: #1)
  - [x] Create `src/lib/services/email.ts` with `EmailService` interface: `sendPasswordResetEmail(to: string, resetUrl: string): Promise<void>`
  - [x] Create mock implementation that logs to console in development
  - [x] Export `getEmailService()` factory function
  - [x] Add unit tests for mock email service

- [x] Task 4: Request Password Reset Server Action (AC: #1, #2)
  - [x] Add `requestPasswordReset` to `src/app/actions/auth.ts`
  - [x] Validate input with `resetPasswordRequestSchema`
  - [x] Rate limit by IP (new scope "password_reset", 3 requests per 15 min)
  - [x] Look up user by email — if not found, still return success (no email enumeration)
  - [x] Generate secure random token with `crypto.randomBytes(32).toString("hex")`
  - [x] Hash token with SHA-256 before storing (do NOT store plaintext token)
  - [x] Delete any existing reset tokens for this user before creating new one
  - [x] Store hashed token in password_reset_tokens table with 1-hour expiry
  - [x] Send unhashed token in email link via email service
  - [x] Return `{ success: true, data: { message: "If an account exists..." } }` always
  - [x] Add unit tests

- [x] Task 5: Reset Password Server Action (AC: #3, #4)
  - [x] Add `resetPassword` to `src/app/actions/auth.ts`
  - [x] Validate input with `resetPasswordSchema`
  - [x] Hash the incoming token with SHA-256, look up in password_reset_tokens table
  - [x] Check token exists and is not expired — return error if invalid/expired
  - [x] Hash new password with Argon2id (`hash()` from `@node-rs/argon2`)
  - [x] Update user's password_hash in users table
  - [x] Delete all reset tokens for this user
  - [x] Delete all sessions for this user (invalidate existing sessions)
  - [x] Return `{ success: true, data: { message: "Password reset successfully" } }`
  - [x] Add unit tests

- [x] Task 6: Password Reset Request Page UI (AC: #1, #2)
  - [x] Create `src/app/(auth)/reset-password/page.tsx` (Client Component)
  - [x] React Hook Form + zodResolver(resetPasswordRequestSchema), mode: "onBlur"
  - [x] Card layout matching login/register pattern (CardHeader with title + description)
  - [x] Single email field with label, inline error, aria-describedby
  - [x] Submit button with Spinner loading state
  - [x] On success: show success message "Check your email for a reset link" (hide form)
  - [x] Link back to login: "Back to sign in" → `/login`
  - [x] Server error display with role="alert"

- [x] Task 7: Password Reset Confirm Page UI (AC: #3, #4)
  - [x] Create `src/app/(auth)/reset-password/confirm/page.tsx` (Client Component)
  - [x] Read token from URL search params (`?token=...`)
  - [x] React Hook Form + zodResolver for password field, mode: "onBlur"
  - [x] Card layout matching auth page pattern
  - [x] Password field with same strength validation display as register page
  - [x] Submit button with Spinner loading state
  - [x] On success: redirect to `/login` with success toast/message
  - [x] On expired/invalid token: show error message with link to request new reset
  - [x] Link back to login: "Back to sign in" → `/login`

- [x] Task 8: Rate Limiting Extension (AC: #1)
  - [x] Add "password_reset" to `RateLimitScope` type in `src/lib/rate-limit.ts`
  - [x] Configure: 3 requests per 15 minutes for password_reset scope

- [x] Task 9: Tests (AC: #1, #2, #3, #4)
  - [x] Unit tests for both Zod schemas in `src/lib/validators/auth.test.ts`
  - [x] Unit tests for `requestPasswordReset` in `src/app/actions/auth.test.ts`
  - [x] Unit tests for `resetPassword` in `src/app/actions/auth.test.ts`
  - [x] E2E test: `e2e/reset-password.spec.ts` — form display, validation errors, success state display, link to login, keyboard accessibility, aria attributes

## Dev Notes

### Token Security — CRITICAL

Do NOT store plaintext reset tokens in the database. The token flow is:
1. Generate random token: `crypto.randomBytes(32).toString("hex")`
2. Hash with SHA-256 for storage: `crypto.createHash("sha256").update(token).digest("hex")`
3. Store the HASH in DB, send the PLAINTEXT in the email link
4. On reset: hash the incoming token, compare against stored hash

This prevents token theft if the database is compromised.

### No Email Enumeration — CRITICAL

Both `requestPasswordReset` (email found and not found) MUST return the same response shape and take similar time. Do NOT reveal whether an email exists in the system. Return: `"If an account with that email exists, we've sent a reset link."`

### Password Reset Token Table

```typescript
// src/lib/db/schema/password-reset-tokens.ts
import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core"
import { users } from "./users"

export const passwordResetTokens = pgTable("password_reset_tokens", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  tokenHash: text("token_hash").notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
})
```

### Server Action Patterns — Follow Existing Code Exactly

All auth server actions are in `src/app/actions/auth.ts`. Follow the established pattern:
```typescript
export async function requestPasswordReset(input: unknown) {
  const parsed = resetPasswordRequestSchema.safeParse(input)
  if (!parsed.success) {
    return { success: false as const, error: { code: "VALIDATION_ERROR", message: parsed.error.issues[0].message } }
  }
  // Rate limit by IP
  const headersList = await headers()
  const ip = headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"
  const { success: allowed } = await checkRateLimit(ip, "password_reset")
  if (!allowed) {
    return { success: false as const, error: { code: "RATE_LIMITED", message: "Too many requests. Please try again later." } }
  }
  // ... token generation and email sending
  return { success: true as const, data: { message: "If an account with that email exists, we've sent a reset link." } }
}
```

### Email Service — Mock for MVP

Create an interface-based email service. For MVP, the mock implementation logs to console. This allows swapping to a real provider (Resend, SendGrid, etc.) later without changing any consuming code.

```typescript
// src/lib/services/email.ts
export interface EmailService {
  sendPasswordResetEmail(to: string, resetUrl: string): Promise<void>
}

class ConsoleEmailService implements EmailService {
  async sendPasswordResetEmail(to: string, resetUrl: string): Promise<void> {
    console.log(`[EMAIL] Password reset for ${to}: ${resetUrl}`)
  }
}

export function getEmailService(): EmailService {
  return new ConsoleEmailService()
}
```

### Reset URL Construction

Build the reset URL using the app's base URL:
```typescript
const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
const resetUrl = `${baseUrl}/reset-password/confirm?token=${token}`
```

Add `NEXT_PUBLIC_APP_URL` to `.env.example` if it doesn't exist.

### Form UI — Follow Login/Register Pattern Exactly

The reset password pages use the same patterns as login and register:
- Client Component with `"use client"`
- React Hook Form with zodResolver, `mode: "onBlur"`
- Card layout centered via `(auth)/layout.tsx` (already exists)
- Labels above inputs, inline errors with `aria-describedby`
- Submit button with Spinner loading state (reuse `src/components/ui/spinner.tsx`)
- Server error display at form level with `role="alert"`
- `aria-invalid="true"` on fields with errors, `aria-describedby="{field}-error"` linking to error message

### Session Invalidation on Password Reset

After updating the password, delete all sessions for the user from the sessions table:
```typescript
await db.delete(sessions).where(eq(sessions.userId, userId))
```

This ensures any active sessions (on other devices) are terminated.

### Rate Limiting — Extend Existing Utility

The rate limiter at `src/lib/rate-limit.ts` already supports scoped limits via `RateLimitScope`. Add `"password_reset"` to the type and configure a stricter limit (3 per 15 min) for the reset request endpoint.

### Zod Schemas

```typescript
// Add to src/lib/validators/auth.ts
export const resetPasswordRequestSchema = z.object({
  email: z.string().email("Please enter a valid email address").max(255).transform((e) => e.toLowerCase().trim()),
})

export const resetPasswordSchema = z.object({
  token: z.string().min(1, "Reset token is required"),
  password: z.string()
    .min(8, "Password must be at least 8 characters")
    .max(128)
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
})

export type ResetPasswordRequestInput = z.infer<typeof resetPasswordRequestSchema>
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>
```

### What This Story Does NOT Include

- Real email provider integration (mock only for MVP)
- Password change while logged in (that's profile management, Story 1.5)
- OAuth/social login password flows
- "Confirm password" field (single password field is sufficient — user just set it)
- Email verification on registration

### Project Structure Notes

New/modified files for this story:
```
src/
├── app/
│   ├── (auth)/
│   │   └── reset-password/
│   │       ├── page.tsx              (new — reset request form)
│   │       └── confirm/
│   │           └── page.tsx          (new — new password form)
│   └── actions/
│       └── auth.ts                   (modified — add requestPasswordReset, resetPassword)
├── lib/
│   ├── db/
│   │   └── schema/
│   │       ├── password-reset-tokens.ts  (new — token table schema)
│   │       └── index.ts              (modified — export new schema)
│   ├── validators/
│   │   └── auth.ts                   (modified — add reset schemas)
│   ├── services/
│   │   └── email.ts                  (new — email service interface + mock)
│   └── rate-limit.ts                 (modified — add password_reset scope)
e2e/
└── reset-password.spec.ts            (new — E2E tests)
```

### Previous Story (1.3) Learnings — MUST Follow

- **Auth.js v5 error handling:** `signIn()` throws `AuthError` subclasses — catch specifically, re-throw unknown errors
- **Edge runtime:** Middleware cannot import `@node-rs/argon2`. Password hashing must only happen in Server Actions (Node.js runtime), never in middleware
- **Zod v4:** `.email()` validation runs BEFORE `.transform()` — emails with whitespace fail validation before trim can run. Only `.transform()` for lowercase normalization works
- **shadcn/ui CardTitle:** Renders as `<div>`, not `<h2>` — E2E tests must use `getByText()` not `getByRole("heading")`
- **Test mocking:** Use `vi.mock()` at top level, `vi.mocked()` for type-safe assertions. Mock Drizzle chains with `from().where()` pattern
- **CI E2E:** Production build with `npm run build` + `npm run start`. Do NOT rely on `networkidle` for page load waits
- **Form ref pattern:** Use `useRef` for each field to enable `.focus()` on first error after submission

### References

- [Source: epics.md#Story 1.4: Password Reset] — acceptance criteria, user story
- [Source: architecture.md#Authentication & Authorisation] — Auth.js v5, JWT, Argon2id, token revocation via Redis
- [Source: architecture.md#Implementation Patterns & Consistency Rules] — Server Action pattern, error shapes, naming conventions
- [Source: architecture.md#Project Structure & Boundaries] — file locations, schema organization
- [Source: architecture.md#Database Schema] — users table, naming conventions (snake_case tables/columns)
- [Source: ux-design-specification.md#Form & Validation Patterns] — validate on blur, error below field, focus first error
- [Source: ux-design-specification.md#Accessibility Requirements] — WCAG 2.1 AA, keyboard nav, screen reader, aria attributes
- [Source: prd.md#FR14] — Users can reset their password
- [Source: prd.md#NFR8] — Passwords hashed with industry-standard algorithm
- [Source: prd.md#NFR11] — Input validation on all user-submitted data

## Dev Agent Record

### Agent Model Used

Claude Opus 4.6

### Debug Log References

- No blocking issues encountered during implementation

### Completion Notes List

- Task 1: Added `resetPasswordRequestSchema` (email-only) and `resetPasswordSchema` (token + password with strength rules) to `src/lib/validators/auth.ts`. 12 new unit tests for both schemas.
- Task 2: Created `password_reset_tokens` table schema with UUID id, user_id FK (cascade delete), token_hash, expires_at, created_at. Index on token_hash. Migration generated at `0001_unusual_quentin_quire.sql`.
- Task 3: Created `src/lib/services/email.ts` with `EmailService` interface and `ConsoleEmailService` mock that logs to console. Factory function `getEmailService()`. 2 unit tests.
- Task 4: Added `requestPasswordReset` server action with Zod validation, rate limiting (password_reset scope, 3/15min), no email enumeration (same success response for existing/non-existing emails), SHA-256 token hashing, 1-hour token expiry, email service integration. 5 unit tests.
- Task 5: Added `resetPassword` server action with token SHA-256 hash lookup, expiry check, Argon2id password hashing, user password update, token cleanup, session invalidation. 4 unit tests.
- Task 6: Created reset password request page at `src/app/(auth)/reset-password/page.tsx` — React Hook Form with onBlur validation, Card layout, success state hides form and shows confirmation message with "Back to sign in" link.
- Task 7: Created reset password confirm page at `src/app/(auth)/reset-password/confirm/page.tsx` — reads token from URL params, shows invalid link state when no token, password form with strength validation, redirects to `/login?reset=success` on success.
- Task 8: Added `"password_reset"` to `RateLimitScope` type, configured 3 requests per 15 minutes (stricter than login/register at 5).
- Task 9: All tests written and passing — 97 unit tests (23 new), 45 E2E tests (13 new), 0 regressions.
- Also added success banner on login page when redirected after password reset (`?reset=success` query param).

### Change Log

- 2026-03-08: Implemented Story 1.4 Password Reset — complete password reset flow with secure token handling, email service abstraction, request/confirm pages, rate limiting, session invalidation, comprehensive test suite (97 unit + 45 E2E tests passing)

### File List

New files:
- src/lib/db/schema/password-reset-tokens.ts
- src/lib/db/migrations/0001_unusual_quentin_quire.sql
- src/lib/services/email.ts
- src/lib/services/email.test.ts
- src/app/(auth)/reset-password/page.tsx
- src/app/(auth)/reset-password/confirm/page.tsx
- e2e/reset-password.spec.ts

Modified files:
- src/lib/validators/auth.ts (added resetPasswordRequestSchema, resetPasswordSchema)
- src/lib/validators/auth.test.ts (added 12 schema tests)
- src/lib/rate-limit.ts (added password_reset scope with 3/15min limit)
- src/lib/db/index.ts (added passwordResetTokens schema import)
- src/app/actions/auth.ts (added requestPasswordReset, resetPassword, hashToken)
- src/app/actions/auth.test.ts (added 9 tests for new actions)
- src/app/(auth)/login/page.tsx (added reset success banner)

## Verification Checklist

| AC# | Description | Key Components | Tests |
|-----|-------------|----------------|-------|
| 1 | Secure time-limited reset token | `src/app/actions/auth.ts`, `src/lib/services/email.ts` | `src/app/actions/auth.test.ts`, `src/lib/services/email.test.ts`, `e2e/reset-password.spec.ts` |
| 2 | Same response for any email | `src/app/actions/auth.ts` | `src/app/actions/auth.test.ts`, `e2e/reset-password.spec.ts` |
| 3 | Password update + session invalidation | `src/app/actions/auth.ts` | `src/app/actions/auth.test.ts`, `e2e/reset-password.spec.ts` |
| 4 | Expired token handling | `src/app/actions/auth.ts` | `src/app/actions/auth.test.ts`, `e2e/reset-password.spec.ts` |
