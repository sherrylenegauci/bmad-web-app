# Story 7.1: Test Coverage Infrastructure & CI Gate

Status: ready-for-dev

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a developer,
I want code coverage measured and enforced at 80% minimum in CI,
so that regressions in test coverage are caught before code is merged.

## Acceptance Criteria

1. **Given** the project uses Vitest for unit/integration tests **When** Vitest coverage is configured with `@vitest/coverage-v8` **Then** running `npm test -- --coverage` produces a coverage report showing statements, branches, functions, and lines

2. **Given** coverage reporting is configured **When** the CI pipeline runs on push/PR **Then** the build fails if any coverage metric (statements, branches, functions, lines) falls below 80%

3. **Given** a PR is opened **When** CI completes **Then** a coverage summary is visible in the GitHub Actions output

4. **Given** the coverage configuration exists **When** a developer runs tests locally with `--coverage` **Then** they see a local coverage report they can inspect before pushing

5. **Given** existing tests already exist in the codebase **When** the coverage gate is first enabled **Then** the current coverage baseline is documented so Story 7.2 knows the gap to fill

## Tasks / Subtasks

- [ ] Task 1: Install coverage provider (AC: #1, #4)
  - [ ] Run `npm install -D @vitest/coverage-v8`
  - [ ] Verify installation in package.json devDependencies

- [ ] Task 2: Configure Vitest coverage in vitest.config.ts (AC: #1, #4)
  - [ ] Add `coverage` object to vitest config
  - [ ] Set provider to `"v8"`
  - [ ] Set reporter to `["text", "text-summary", "html", "lcov"]`
  - [ ] Set include to `["src/**/*.{ts,tsx}"]`
  - [ ] Set exclude to `["src/**/*.test.{ts,tsx}", "src/**/*.spec.{ts,tsx}", "src/test/**", "src/components/ui/**"]`
  - [ ] Set thresholds: statements 80, branches 80, functions 80, lines 80

- [ ] Task 3: Add npm scripts (AC: #1, #4)
  - [ ] Add `"test:coverage": "vitest run --coverage"` to package.json scripts

- [ ] Task 4: Update CI pipeline (AC: #2, #3)
  - [ ] Update `.github/workflows/ci.yml` test job to run `npm run test:coverage` instead of `npm test`
  - [ ] Coverage thresholds in vitest config will fail the build automatically if below 80%

- [ ] Task 5: Document baseline (AC: #5)
  - [ ] Run coverage locally and record baseline metrics
  - [ ] If any metric is below 80%, set thresholds to current baseline temporarily so CI passes
  - [ ] Add a comment in vitest.config.ts noting the baseline and target for Story 7.2

- [ ] Task 6: Add coverage output to .gitignore
  - [ ] Add `coverage/` to .gitignore if not already present

## Dev Notes

### Current State Analysis

- **50 test files** with **411 tests** all passing
- **Vitest 4.0.18** installed, configured in `vitest.config.ts`
- **`@vitest/coverage-v8` is NOT installed** — must be added
- **No coverage configuration** exists in vitest.config.ts
- **CI runs `npm test`** (vitest run) without coverage — needs updating
- **No `test:coverage` script** in package.json
- Tests use `vi.mock()` pattern, `@testing-library/react` for components, `// @vitest-environment jsdom` pragma for browser tests

### Architecture Compliance

- **Testing stack:** Vitest + Playwright (Architecture doc)
- **Test location:** Co-located unit tests (`*.test.tsx` next to source), E2E in `e2e/`
- **CI pipeline:** GitHub Actions with lint, type-check, test, e2e jobs
- **shadcn/ui components** (`src/components/ui/`) should be excluded from coverage — they are managed by shadcn and not manually edited

### Key Technical Details

- Vitest v4 coverage config uses `test.coverage` in vitest.config.ts
- `@vitest/coverage-v8` uses V8's built-in code coverage (fast, no instrumentation overhead)
- Threshold configuration: `coverage.thresholds` with `statements`, `branches`, `functions`, `lines`
- When thresholds are set and `--coverage` flag is used, Vitest exits with non-zero code if below threshold
- HTML reporter generates browsable report in `coverage/` directory
- `lcov` reporter enables integration with coverage tools if needed later

### Important: Baseline Strategy

The 80% threshold may not be met initially. The approach is:
1. Run coverage, record actual baseline
2. If below 80%, temporarily set thresholds to current baseline (rounded down to nearest 5%)
3. CI gate passes with current baseline
4. Story 7.2 will fill gaps to reach 80%
5. After 7.2, thresholds updated to 80%

### Project Structure Notes

Files to modify:
- `vitest.config.ts` — add coverage configuration
- `package.json` — add test:coverage script
- `.github/workflows/ci.yml` — update test job command
- `.gitignore` — add coverage/ directory

No new source files created. No conflicts with existing structure.

### References

- [Source: _bmad-output/planning-artifacts/architecture.md — Testing: Vitest + Playwright]
- [Source: _bmad-output/planning-artifacts/architecture.md — CI/CD: GitHub Actions pipeline]
- [Source: _bmad-output/planning-artifacts/epics.md — Story 7.1 acceptance criteria]
- [Source: .github/workflows/ci.yml — current CI configuration]
- [Source: vitest.config.ts — current test configuration]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
