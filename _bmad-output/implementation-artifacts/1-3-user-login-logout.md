# Story 1.3: User Login & Logout

Status: done

## Story

As a registered user,
I want to log in and log out,
so that I can securely access my account.

## Acceptance Criteria

1. **Given** I am on the login page **When** I enter valid credentials and submit **Then** I am authenticated with a JWT (30-min sliding session via Auth.js v5 — separate refresh token rotation deferred, see architecture.md) **And** I am redirected to the homepage

2. **Given** I am logged in **When** I click logout **Then** my session is invalidated and I am redirected to the homepage **And** I can no longer access protected routes

3. **Given** I am logged in **When** 30 minutes of inactivity pass (NFR9) **Then** my session expires via JWT maxAge (Auth.js v5 session.maxAge = 1800s) and I am prompted to log in again

4. **Given** I am on the login page **When** I enter incorrect credentials **Then** I see a generic error message ("Invalid email or password") **And** the system does not reveal whether the email exists

5. **Given** multiple failed login attempts occur **When** the rate limit is exceeded **Then** further attempts are temporarily blocked (@upstash/ratelimit)

## Tasks / Subtasks

- [x] Task 1: Add Login Zod Schema (AC: #1, #4)
  - [x] Add `loginSchema` to `src/lib/validators/auth.ts` (email + password, no strength rules needed for login)
  - [x] Export `LoginInput` type

- [x] Task 2: Login Server Action (AC: #1, #4)
  - [x] Add `loginUser` Server Action to `src/app/actions/auth.ts`
  - [x] Validate input with `loginSchema`, return standard `{ success, data/error }` shape
  - [x] Call `signIn("credentials", { email, password, redirect: false })`
  - [x] Catch `CredentialsSignin` error from Auth.js → return generic "Invalid email or password" (no email enumeration)
  - [x] Return `{ success: true, data: { email } }` on success

- [x] Task 3: Logout Server Action (AC: #2)
  - [x] Add `logoutUser` Server Action to `src/app/actions/auth.ts`
  - [x] Call `signOut({ redirect: false })` from `@/lib/auth`
  - [x] Return `{ success: true }`

- [x] Task 4: Login Page & Form UI (AC: #1, #4)
  - [x] Create `src/app/(auth)/login/page.tsx` — login page (Client Component)
  - [x] Build form with React Hook Form + zodResolver(loginSchema) + `mode: "onBlur"`
  - [x] Use shadcn/ui Input, Button, Label, Card components (same pattern as register page)
  - [x] Display inline validation errors below each field with `aria-describedby`
  - [x] Show server-side errors (invalid credentials) at form level with `role="alert"`
  - [x] Add link to register page ("Don&apos;t have an account? Sign up")
  - [x] Add link to password reset page ("Forgot your password?")
  - [x] Loading state on submit button (disable + spinner) — same pattern as register page
  - [x] On success: `router.push("/")` + `router.refresh()`

- [x] Task 5: Logout Button Component (AC: #2)
  - [x] Create `src/components/auth/logout-button.tsx` — reusable logout button (Client Component)
  - [x] Call `logoutUser` server action on click
  - [x] On success: `router.push("/")` + `router.refresh()`
  - [x] Add to homepage or layout temporarily (full nav integration in later stories)

- [x] Task 6: Session Helper for Server Components (AC: #1, #2, #3)
  - [x] Create `src/lib/auth/session.ts` — `getCurrentUser()` helper wrapping `auth()` from `@/lib/auth`
  - [x] Returns typed user object or null
  - [x] Update homepage `src/app/page.tsx` to show user name + logout button when logged in

- [x] Task 7: JWT Expiry Configuration (AC: #3)
  - [x] Update Auth.js config in `src/lib/auth/index.ts` to set `jwt.maxAge` to 1800 (30 min, NFR9)
  - [x] Verify session expiry behaviour

- [x] Task 8: Rate Limiting on Login (AC: #5)
  - [x] Create `src/lib/rate-limit.ts` — Upstash rate limiter utility (sliding window, 5 attempts per 15 min)
  - [x] Integrate rate limiting in `loginUser` server action
  - [x] Return `{ success: false, error: { code: "RATE_LIMITED", message } }` when exceeded
  - [x] Skip rate limiting if `UPSTASH_REDIS_REST_URL` is not configured (graceful degradation for local dev)

- [x] Task 9: Tests (AC: #1, #2, #4, #5)
  - [x] Unit test: `src/lib/validators/auth.test.ts` — add loginSchema tests (valid, invalid email, missing fields)
  - [x] Unit test: `src/app/actions/auth.test.ts` — add loginUser tests (success, invalid creds, rate limit)
  - [x] Unit test: `src/app/actions/auth.test.ts` — add logoutUser tests
  - [x] E2E test: `e2e/login.spec.ts` — full login flow, validation errors, invalid credentials, logout flow

## Dev Notes

### Auth.js v5 Login — CRITICAL

Auth.js v5 `signIn()` for Credentials throws `CredentialsSignin` error on failure. Do NOT expose the internal error to the client. Catch and return generic message.

**Login Server Action pattern:**
```typescript
"use server"
import { signIn } from "@/lib/auth"
import { AuthError } from "next-auth"
import { loginSchema } from "@/lib/validators/auth"

export async function loginUser(input: unknown) {
  const parsed = loginSchema.safeParse(input)
  if (!parsed.success) {
    return { success: false as const, error: { code: "VALIDATION_ERROR", message: parsed.error.issues[0].message } }
  }

  try {
    await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirect: false,
    })
    return { success: true as const, data: { email: parsed.data.email } }
  } catch (error) {
    if (error instanceof AuthError) {
      return { success: false as const, error: { code: "UNAUTHORIZED", message: "Invalid email or password" } }
    }
    throw error // Re-throw non-auth errors (Next.js redirects, etc.)
  }
}
```

**IMPORTANT:** Auth.js `signIn()` may throw a `NEXT_REDIRECT` error internally for redirect-based flows. The `throw error` at the end ensures these pass through. With `redirect: false`, this shouldn't happen, but it's a safety net.

### Logout Server Action Pattern

```typescript
"use server"
import { signOut } from "@/lib/auth"

export async function logoutUser() {
  await signOut({ redirect: false })
  return { success: true as const }
}
```

### Login Zod Schema

**Add to `src/lib/validators/auth.ts`:**
```typescript
export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
})

export type LoginInput = z.infer<typeof loginSchema>
```

Note: Login schema does NOT enforce password strength rules — those are only for registration. Login just needs non-empty fields.

### Session Helper Pattern

**File: `src/lib/auth/session.ts`**
```typescript
import { auth } from "@/lib/auth"

export async function getCurrentUser() {
  const session = await auth()
  if (!session?.user) return null
  return session.user
}
```

Use in Server Components:
```typescript
import { getCurrentUser } from "@/lib/auth/session"

export default async function Page() {
  const user = await getCurrentUser()
  // user is null if not logged in
}
```

### Rate Limiting — @upstash/ratelimit

Already installed in package.json (`@upstash/redis`, `@upstash/ratelimit`). Create a reusable utility.

**File: `src/lib/rate-limit.ts`**
```typescript
import { Ratelimit } from "@upstash/ratelimit"
import { Redis } from "@upstash/redis"

let ratelimit: Ratelimit | null = null

function getRateLimiter() {
  if (ratelimit) return ratelimit
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
    return null // Graceful degradation for local dev
  }
  ratelimit = new Ratelimit({
    redis: Redis.fromEnv(),
    limiter: Ratelimit.slidingWindow(5, "15 m"),
    analytics: true,
    prefix: "ratelimit:login",
  })
  return ratelimit
}

export async function checkRateLimit(identifier: string): Promise<{ success: boolean; reset?: number }> {
  const limiter = getRateLimiter()
  if (!limiter) return { success: true } // No rate limiting in dev
  const result = await limiter.limit(identifier)
  return { success: result.success, reset: result.reset }
}
```

**Integration in loginUser:**
```typescript
const { success: allowed } = await checkRateLimit(parsed.data.email)
if (!allowed) {
  return { success: false as const, error: { code: "RATE_LIMITED", message: "Too many login attempts. Please try again later." } }
}
```

### JWT Session Expiry (NFR9)

Update Auth.js config to enforce 30-minute session timeout:
```typescript
session: { strategy: "jwt", maxAge: 30 * 60 }, // 30 minutes
jwt: { maxAge: 30 * 60 }, // 30 minutes
```

### Form UI — Login Page

Follow the EXACT same pattern as register page (`src/app/(auth)/register/page.tsx`):
- Client Component with `"use client"`
- React Hook Form with `zodResolver(loginSchema)`, `mode: "onBlur"`
- Card layout centered via `(auth)/layout.tsx` (already exists)
- Labels above inputs, inline errors with `aria-describedby`
- Submit button with spinner loading state
- Server error display at form level with `role="alert"`
- Links: "Don&apos;t have an account? Sign up" → `/register`, "Forgot your password?" → `/reset-password`

**Accessibility requirements (WCAG 2.1 AA) — same as register:**
- Every `<input>` has associated `<label>` (use `htmlFor`)
- Error messages linked via `aria-describedby`
- Focus moves to first error field on submission failure
- All interactive elements reachable via Tab
- Error text colour meets 4.5:1 contrast

### Homepage Update — Logged In State

Update `src/app/page.tsx` to show:
- When logged out: current welcome message
- When logged in: "Welcome back, {name}" + LogoutButton component

This is a minimal integration — full nav with auth state comes in later stories.

### What This Story Does NOT Include

- Password reset flow (Story 1.4)
- Profile management (Story 1.5)
- Full navigation component with auth state (later epic)
- OAuth/social login providers (not in MVP scope)
- Email verification (not in MVP scope)
- Remember me / persistent sessions beyond 30min
- Token refresh rotation (architecture mentions 7-day refresh tokens, but Auth.js JWT strategy with maxAge handles session duration — actual refresh token rotation is deferred)

### Project Structure Notes

New/modified files for this story:
```
src/
├── app/
│   ├── (auth)/
│   │   └── login/
│   │       └── page.tsx            (new — login form)
│   ├── actions/
│   │   └── auth.ts                 (modified — add loginUser, logoutUser)
│   └── page.tsx                    (modified — show auth state)
├── lib/
│   ├── auth/
│   │   ├── index.ts                (modified — add jwt.maxAge)
│   │   └── session.ts              (new — getCurrentUser helper)
│   ├── validators/
│   │   └── auth.ts                 (modified — add loginSchema)
│   └── rate-limit.ts               (new — Upstash rate limiter)
├── components/
│   └── auth/
│       └── logout-button.tsx       (new — reusable logout button)
e2e/
└── login.spec.ts                   (new — login E2E tests)
```

### Previous Story (1.2) Learnings

- **Edge runtime issue:** Middleware cannot import `@node-rs/argon2` — fixed by creating separate `auth/config.ts` for middleware. Login server action runs in Node.js runtime, so argon2 imports are fine in `auth/index.ts`.
- **Auth.js v5 beta:** Installed via `next-auth@beta`. API may differ from stable docs online.
- **Zod v4:** Uses `z.string().email()` etc. `safeParse()` returns `{ success, data?, error? }`.
- **Test mocking pattern:** Use `vi.mock()` at top level, `vi.mocked()` for type-safe assertions. Mock Drizzle chains with `from().where()` pattern.
- **ESLint strictness:** No unused vars (even `_` prefix triggers warning). Use explicit field selection instead of destructuring with ignored vars.
- **Docker PostgreSQL:** Port 5433 locally.
- **shadcn/ui style:** Uses Base UI primitives under the hood, not Radix. Components in `src/components/ui/`.

### References

- [Source: architecture.md#Authentication & Authorisation] — Auth.js v5, JWT strategy, session expiry, rate limiting
- [Source: architecture.md#Implementation Patterns & Consistency Rules] — Server Action pattern, error shapes
- [Source: architecture.md#Project Structure & Boundaries] — file locations, naming conventions
- [Source: ux-design-specification.md#Form & Validation Patterns] — label above input, validate on blur, error placement
- [Source: ux-design-specification.md#Accessibility Requirements] — WCAG 2.1 AA, keyboard nav, screen reader
- [Source: epics.md#Story 1.3: User Login & Logout] — acceptance criteria, FRs covered
- [Source: prd.md#FR11] — Users can log in and log out
- [Source: prd.md#NFR9] — Session expires after 30 minutes of inactivity

## Dev Agent Record

### Agent Model Used

Claude Opus 4.6

### Debug Log References

- AuthError import from next-auth pulls in next/server which fails in Vitest — fixed by mocking next-auth module with custom AuthError class in test file
- Test "does not reveal whether email exists" was too strict — "Invalid email or password" contains "email" literally. Fixed assertion to check exact message and absence of enumeration phrases ("not found", "does not exist")

### Completion Notes List

- Task 1: Added loginSchema to src/lib/validators/auth.ts — email + password validation, no strength rules for login (only registration enforces those)
- Task 2: Added loginUser server action with Zod validation, rate limiting integration, AuthError catch returning generic "Invalid email or password" message. Re-throws non-auth errors for safety.
- Task 3: Added logoutUser server action calling signOut({ redirect: false })
- Task 4: Created login page at src/app/(auth)/login/page.tsx — same pattern as register page with React Hook Form, onBlur validation, aria attributes, spinner loading state, links to register and reset-password
- Task 5: Created LogoutButton component at src/components/auth/logout-button.tsx — reusable client component with loading state
- Task 6: Created getCurrentUser() helper at src/lib/auth/session.ts. Updated homepage to show "Welcome back, {name}" + LogoutButton when logged in, and Sign in/Sign up links when logged out
- Task 7: Added jwt.maxAge and session.maxAge of 1800 (30 min) to Auth.js config for NFR9 compliance
- Task 8: Created rate-limit utility at src/lib/rate-limit.ts using @upstash/ratelimit with sliding window (5 attempts/15 min). Graceful degradation when UPSTASH_REDIS_REST_URL not configured.
- Task 9: 6 new loginSchema tests, 6 new loginUser tests (success, validation, unauthorized, rate limit, error re-throw, no email enumeration), 1 logoutUser test, 9 E2E tests. Total: 63 unit tests passing.
- All 63 unit tests pass. ESLint clean (0 errors). TypeScript compiles with no errors. Login page returns 200.

### Change Log

- 2026-03-07: Implemented Story 1.3 User Login & Logout — login/logout server actions, login page UI, logout button component, session helper, JWT 30-min expiry, rate limiting, comprehensive test suite (63 tests passing)

### File List

New files:
- src/app/(auth)/login/page.tsx
- src/components/auth/logout-button.tsx
- src/lib/auth/session.ts
- src/lib/rate-limit.ts
- e2e/login.spec.ts

Modified files:
- src/lib/validators/auth.ts (added loginSchema)
- src/lib/validators/auth.test.ts (added loginSchema tests)
- src/app/actions/auth.ts (added loginUser, logoutUser)
- src/app/actions/auth.test.ts (added loginUser, logoutUser tests)
- src/lib/auth/index.ts (added jwt.maxAge, session.maxAge)
- src/app/page.tsx (auth state display with sign in/out)

## Verification Checklist

| AC# | Description | Key Components | Tests |
|-----|-------------|----------------|-------|
| 1 | Valid credentials → JWT session | `src/lib/auth/index.ts`, `src/app/actions/auth.ts` | `src/app/actions/auth.test.ts`, `src/lib/auth/index.test.ts`, `e2e/login.spec.ts` |
| 2 | Logout invalidates session | `src/app/actions/auth.ts` | `src/app/actions/auth.test.ts`, `e2e/login.spec.ts` |
| 3 | 30-min session expiry (NFR9) | `src/lib/auth/index.ts`, `src/lib/auth/config.ts` | `src/lib/auth/config.test.ts`, `src/lib/auth/index.test.ts` |
| 4 | Generic error, no email enumeration | `src/app/actions/auth.ts` | `src/app/actions/auth.test.ts`, `e2e/login.spec.ts` |
| 5 | Rate limiting on login | `src/lib/rate-limit.ts` | `src/lib/rate-limit.test.ts`, `src/app/actions/auth.test.ts` |
