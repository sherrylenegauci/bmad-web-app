# Story 9.4: Auth Flow & Query Filter Integration Tests

Status: done

## Story

As a developer,
I want integration tests that verify the full auth flow and database query logic against real data,
So that password hashing, session creation, and search filters work correctly end-to-end.

## Acceptance Criteria

1. **Given** a new user registers with email and password, **When** the registration completes, **Then** the user record exists in the database with a valid argon2 hash (not plaintext) **And** the original password can be verified against the stored hash
2. **Given** a registered user, **When** they call the authorize callback with correct credentials, **Then** authentication succeeds and returns the user object with correct id, email, and role
3. **Given** a registered user, **When** they call authorize with an incorrect password, **Then** authentication fails and no session is created
4. **Given** 10 coffee products seeded with varying origins, roast profiles, and prices, **When** `searchCoffee` is called with `origin: "Ethiopia"`, **Then** only Ethiopian coffees are returned
5. **Given** the same seeded products, **When** `searchCoffee` is called with `origin: "Ethiopia"` and `roastProfile: "light"`, **Then** only Ethiopian light roast coffees are returned (filters combine with AND)
6. **Given** a search query with special characters (e.g. `%`, `_`), **When** `searchCoffee` is called, **Then** special characters are escaped and do not act as SQL wildcards

## Tasks / Subtasks

- [ ] Task 1: Create auth integration test file (AC: #1, #2, #3)
  - [ ] Create `src/test/integration/auth.test.ts`
  - [ ] Import setup utilities from `./setup.ts`

- [ ] Task 2: Test user registration with password hashing (AC: #1)
  - [ ] Call `registerUser` with valid email, name, password
  - [ ] Query DB for the new user record
  - [ ] Verify `password_hash` field is NOT the plaintext password
  - [ ] Verify `password_hash` starts with argon2 prefix (`$argon2`)
  - [ ] Use `@node-rs/argon2` `verify()` to confirm the hash matches the original password
  - [ ] Verify user has `role: "customer"` (default)
  - [ ] **MOCK**: `@/lib/auth` (signIn — called after registration), `next/headers` (rate limiting), `next/cache`
  - [ ] **REAL**: Database, `@node-rs/argon2` hash function

- [ ] Task 3: Test successful authentication (AC: #2)
  - [ ] Seed a user with known password hash
  - [ ] Extract the `authorize` callback from NextAuth config (`src/lib/auth/index.ts`)
  - [ ] **APPROACH**: Rather than calling the full `loginUser` action (which calls signIn internally), directly test the `authorize` function from the NextAuth credentials provider config. This tests the actual DB lookup + password verification logic.
  - [ ] Alternative approach: Call `loginUser` action, mock only `signIn`, verify DB was queried correctly
  - [ ] Verify returned user object has correct `id`, `email`, `role`

- [ ] Task 4: Test failed authentication (AC: #3)
  - [ ] Seed a user with known password
  - [ ] Call authorize/loginUser with wrong password
  - [ ] Verify authentication fails (returns null or error)
  - [ ] Query DB to verify no new session was created
  - [ ] Test with non-existent email — should fail without revealing whether email exists

- [ ] Task 5: Test password reset flow (AC: #1)
  - [ ] Seed a user with known password
  - [ ] Call `requestPasswordReset` — verify token record created in DB
  - [ ] Call `resetPassword` with valid token and new password
  - [ ] Verify user's `password_hash` changed in DB
  - [ ] Verify new password can be verified with argon2
  - [ ] Verify old password no longer verifies
  - [ ] Verify reset token is consumed (deleted or expired)
  - [ ] **MOCK**: `@/lib/services/email` (sendPasswordResetEmail), `@/lib/auth` (signIn/signOut), `next/headers`, `next/cache`

- [ ] Task 6: Create query filter integration test file (AC: #4, #5, #6)
  - [ ] Create `src/test/integration/queries.test.ts`
  - [ ] Seed 8+ coffee products with varying origins and roast profiles (use existing seed data pattern)

- [ ] Task 7: Test single-filter query (AC: #4)
  - [ ] Query coffee products with `origin: "Ethiopia"` filter
  - [ ] Verify only Ethiopian coffees returned
  - [ ] Verify count matches expected (based on seeded data)
  - [ ] Test with `roastProfile: "light"` — verify only light roasts returned
  - [ ] Test with `genre` filter on vinyl records

- [ ] Task 8: Test combined filters (AC: #5)
  - [ ] Query with `origin: "Ethiopia"` AND `roastProfile: "light"`
  - [ ] Verify results match both criteria (AND logic, not OR)
  - [ ] Test with criteria that match 0 products — verify empty array returned

- [ ] Task 9: Test SQL injection prevention (AC: #6)
  - [ ] Query with `origin: "%"` — should NOT return all products (% must be escaped)
  - [ ] Query with `origin: "_"` — should NOT match single-character wildcards
  - [ ] Query with `origin: "'; DROP TABLE coffee_products; --"` — should return empty, not error
  - [ ] Verify Drizzle ORM parameterized queries handle these safely

- [ ] Task 10: Test text search (AC: #4)
  - [ ] If search uses `ILIKE` or `LIKE`, test case-insensitive matching
  - [ ] Test partial matches (e.g., search "ethio" should or shouldn't match "Ethiopian" depending on implementation)
  - [ ] Test empty search query — should return all products

## Dev Notes

### Auth Implementation Details

**registerUser** (src/app/actions/auth.ts):
- Validates with Zod (registerSchema: email, name, password with 8+ chars, uppercase, number)
- Checks rate limit via IP
- Checks email uniqueness via SELECT
- Hashes password with `argon2.hash(password)` from `@node-rs/argon2`
- Inserts user with `db.insert(users).values(...).returning()`
- Calls `signIn("credentials", ...)` to auto-login

**authorize callback** (src/lib/auth/index.ts):
- Part of NextAuth Credentials provider config
- Receives `credentials: { email, password }`
- Queries user by email
- Verifies password with `argon2.verify(hash, password)`
- Returns user object or null

**Password Reset** (src/app/actions/auth.ts):
- `requestPasswordReset`: generates random token, hashes it, stores in `password_reset_tokens` table with 1-hour expiry
- `resetPassword`: verifies token hash, checks expiry, updates password_hash, deletes all user sessions, deletes used token

### Query/Search Implementation
- Product listing pages use Drizzle `where()` with `eq()`, `ilike()`, and `and()` operators
- Search is handled in page server components, not server actions
- Coffee: `/src/app/products/coffee/page.tsx` — filters by origin, roast_profile, search query
- Vinyl: `/src/app/products/vinyl/page.tsx` — filters by genre, artist, search query
- Drizzle ORM uses parameterized queries by default — SQL injection should be prevented automatically
- The `ilike()` operator does case-insensitive matching with `%pattern%`

### What to Mock vs. What's Real
**Auth tests:**
- **REAL**: Database, `@node-rs/argon2` (hash + verify)
- **MOCK**: `@/lib/auth` (signIn, signOut), `next/headers`, `next/cache`, `@/lib/services/email`, `@/lib/rate-limit`

**Query tests:**
- **REAL**: Database, Drizzle query builders
- **MOCK**: Nothing — these are pure DB query tests

### Testing the authorize Callback
The NextAuth config exports `{ handlers, signIn, signOut, auth }`. The `authorize` function is embedded in the Credentials provider. To test it:
1. **Option A**: Import the auth config and extract the authorize function
2. **Option B**: Test `loginUser` action which calls the same DB lookup + argon2 verify logic
3. **Option C**: Test the DB lookup and argon2 verification directly (most isolated)

Recommend Option B — test `loginUser` with real DB but mocked `signIn`.

### Important: Rate Limiting Mock
All auth actions check rate limits using IP from `x-forwarded-for` header. Mock `next/headers`:
```typescript
vi.mock("next/headers", () => ({
  headers: vi.fn().mockResolvedValue(new Map([["x-forwarded-for", "127.0.0.1"]])),
}))
```
Also mock `@/lib/rate-limit` to always allow:
```typescript
vi.mock("@/lib/rate-limit", () => ({
  checkRateLimit: vi.fn().mockResolvedValue({ success: true }),
}))
```

### Project Structure Notes
- Auth tests: `src/test/integration/auth.test.ts`
- Query tests: `src/test/integration/queries.test.ts`
- Depends on Story 9.1 infrastructure
- Seed data should include 8 coffee products with varied origins/roasts for meaningful filter tests

### References
- [Source: src/app/actions/auth.ts — registerUser, loginUser, requestPasswordReset, resetPassword]
- [Source: src/lib/auth/index.ts — NextAuth config with authorize callback]
- [Source: src/app/products/coffee/page.tsx — coffee search/filter implementation]
- [Source: src/app/products/vinyl/page.tsx — vinyl search/filter implementation]
- [Source: src/lib/db/schema/users.ts — users table, password_hash field]
- [Source: src/lib/db/schema/password-reset-tokens.ts — token storage]
- [Source: _bmad-output/planning-artifacts/epics-ux-improvements.md — Epic 9, Story 9.4]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List

## Verification Checklist

| AC# | Description | Key Components | Tests |
|-----|-------------|----------------|-------|
| 1 | Auth flow integration | `src/lib/auth/index.ts` | `src/test/integration/auth.test.ts` |
| 2 | Product query/filter integration | `src/lib/queries/products.ts` | `src/test/integration/product-queries.test.ts` |
