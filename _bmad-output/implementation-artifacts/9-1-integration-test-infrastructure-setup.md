# Story 9.1: Integration Test Infrastructure Setup

Status: done

## Story

As a developer,
I want a dedicated integration test setup with a test database, fixtures, and npm script,
So that integration tests can run against real dependencies without affecting production data.

## Acceptance Criteria

1. **Given** the project repository, **When** `npm run test:integration` is executed, **Then** integration tests run using Vitest against a real test database
2. **Given** the integration test setup, **When** tests start, **Then** a test database is seeded with known fixture data (products, users, subscriptions) **And** the database is reset between test suites to prevent state leakage
3. **Given** the CI pipeline, **When** integration tests are added, **Then** they run in a dedicated CI job with a PostgreSQL service container
4. **Given** the test configuration, **When** integration tests are written, **Then** they import from a shared `test/integration/setup.ts` that provides DB connection, seed helpers, and cleanup utilities

## Tasks / Subtasks

- [ ] Task 1: Create integration test Vitest config (AC: #1)
  - [ ] Create `vitest.config.integration.ts` extending base config but with different include pattern (`src/test/integration/**/*.test.ts`)
  - [ ] Set environment to `node` (not jsdom — these are server-side DB tests)
  - [ ] Set `testTimeout` higher (30s) since DB operations are slower than unit tests
  - [ ] Configure `pool: 'forks'` with `singleFork: true` to prevent parallel DB writes conflicting
  - [ ] Add `npm run test:integration` script to package.json: `vitest run --config vitest.config.integration.ts`

- [ ] Task 2: Create integration test setup module (AC: #4)
  - [ ] Create `src/test/integration/setup.ts` with:
    - Real DB connection using `DATABASE_URL` env var (same drizzle setup as `src/lib/db/index.ts`)
    - `seedTestData()` function that inserts known fixture data (subset of seed.ts — 2 users, 4 coffee, 4 vinyl, 2 moods, 4 pairings, 1 subscription)
    - `cleanupTestData()` function that truncates all tables in correct FK order (order_items → orders → mood_pairings → moods → subscriptions → password_reset_tokens → sessions → users → coffee_products → vinyl_records)
    - `getTestDb()` function that returns the drizzle db instance
    - Export typed fixture constants (e.g., `TEST_USER`, `TEST_COFFEE_PRODUCT`) for assertions
  - [ ] Create `src/test/integration/fixtures.ts` with typed test data constants
    - Use deterministic UUIDs for predictable assertions (e.g., `00000000-0000-0000-0000-000000000001`)
    - Include at least: 2 users (with real argon2 hashed passwords), 4 coffee products (varying origin/roast/stock), 4 vinyl records, 2 moods, 4 pairings
    - One product with `stock_level: 0` for out-of-stock tests
    - One product with `stock_level: 1` for last-item concurrency tests

- [ ] Task 3: Create globalSetup/globalTeardown for test DB (AC: #2)
  - [ ] In `vitest.config.integration.ts`, add `globalSetup` pointing to `src/test/integration/global-setup.ts`
  - [ ] `global-setup.ts`: verify DB connection, run `cleanupTestData()` as safety net
  - [ ] Use Vitest `beforeEach`/`afterEach` hooks in setup.ts for per-suite seed/cleanup

- [ ] Task 4: Add CI job for integration tests (AC: #3)
  - [ ] Add `integration` job to `.github/workflows/ci.yml`
  - [ ] Use same PostgreSQL service container pattern as existing `e2e` job
  - [ ] Run `npm run db:migrate` before tests
  - [ ] Run `npm run test:integration`
  - [ ] Set env vars: `DATABASE_URL`, `AUTH_SECRET`, `AUTH_TRUST_HOST`

- [ ] Task 5: Create a smoke integration test (AC: #1, #2, #4)
  - [ ] Create `src/test/integration/smoke.test.ts`
  - [ ] Test: seed data, query a product, verify it exists, cleanup
  - [ ] This validates the entire infrastructure works end-to-end

## Dev Notes

### Architecture Constraints
- **Database**: PostgreSQL via Drizzle ORM (`drizzle-orm` v0.45.1, `pg` v8.20.0)
- **Test framework**: Vitest v4.0.18 — use `vitest run --config` for separate integration config
- **Schema location**: `src/lib/db/schema/*` — 7 schema files (users, orders, products, subscriptions, moods, password-reset-tokens, support)
- **Existing DB connection**: `src/lib/db/index.ts` uses `DATABASE_URL` env var with `drizzle(new Pool(...))`
- **Migrations**: `src/lib/db/migrations/` — 5 migration files (0000-0004), run via `drizzle-kit migrate`

### Critical Implementation Details
- **DB scripts use `test -f .env.local` guard** — CI sets `DATABASE_URL` directly, local dev uses `.env.local`. Integration tests should follow same pattern.
- **Seed file pattern**: See `src/lib/db/seed.ts` for insert patterns. Uses `drizzle-orm` insert API with `.values()` and conflict handling via `.onConflictDoNothing()`.
- **FK cascade order matters** for cleanup — orders depend on users, order_items on orders, mood_pairings on moods+products, subscriptions on users, sessions on users.
- **Argon2 hashing**: Use `@node-rs/argon2` (v2.0.2) for test user password hashes. The seed already has a hash for "Password1!".
- **DO NOT use `db:push`** for integration test DB setup — use `db:migrate` to ensure migration journal consistency (lesson from Epic 8 retro).

### CI Job Pattern (copy from existing e2e job)
```yaml
integration:
  runs-on: ubuntu-latest
  env:
    AUTH_SECRET: ci-test-secret-not-for-production
    AUTH_TRUST_HOST: "true"
    DATABASE_URL: postgresql://postgres:postgres@localhost:5432/test
  services:
    postgres:
      image: postgres:16
      env:
        POSTGRES_USER: postgres
        POSTGRES_PASSWORD: postgres
        POSTGRES_DB: test
      ports:
        - 5432:5432
      options: >-
        --health-cmd="pg_isready -U postgres"
        --health-interval=10s
        --health-timeout=5s
        --health-retries=5
  steps:
    - uses: actions/checkout@v6
    - uses: actions/setup-node@v4
      with:
        node-version: 20
        cache: npm
    - run: npm ci
    - run: npm run db:migrate
    - run: npm run test:integration
```

### Project Structure Notes
- Integration tests go in `src/test/integration/` (new directory)
- Fixtures in `src/test/integration/fixtures.ts`
- Setup utilities in `src/test/integration/setup.ts`
- Existing test helpers at `src/test/helpers.ts` — DO NOT modify, those are for unit tests
- Config at project root: `vitest.config.integration.ts`

### References
- [Source: _bmad-output/planning-artifacts/architecture.md — Testing Standards section]
- [Source: _bmad-output/planning-artifacts/epics-ux-improvements.md — Epic 9, Story 9.1]
- [Source: src/lib/db/seed.ts — Seed data patterns]
- [Source: .github/workflows/ci.yml — CI job patterns]
- [Source: vitest.config.ts — Base Vitest configuration]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List

## Verification Checklist

| AC# | Description | Key Components | Tests |
|-----|-------------|----------------|-------|
| 1 | Integration test framework | `src/test/integration/setup.ts` | `src/test/integration/smoke.test.ts` |
| 2 | Database test utilities | `src/test/integration/helpers.ts` | `src/test/integration/smoke.test.ts` |
| 3 | CI integration | `.github/workflows/ci.yml` | CI integration test step |
