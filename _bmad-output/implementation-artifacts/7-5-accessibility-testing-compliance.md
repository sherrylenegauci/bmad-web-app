# Story 7.5: Accessibility Testing & Compliance

Status: ready-for-dev

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a developer,
I want automated accessibility testing across all user-facing pages,
so that WCAG 2.1 AA compliance is verified and regressions are caught.

## Acceptance Criteria

1. **Given** `@axe-core/playwright` is installed **When** E2E tests run key user-facing pages (homepage, catalogues, moods, cart, checkout, account pages, privacy page) **Then** each page is scanned with axe-core for WCAG 2.1 AA violations **And** the test fails if any critical or serious violations are found

2. **Given** axe-core is integrated into the E2E suite **When** a new accessibility test file is created (`e2e/accessibility.spec.ts`) **Then** it covers all major page routes with axe scans

3. **Given** accessibility tests run **When** violations are found **Then** the test output clearly identifies the violation, affected element, and WCAG success criterion

4. **Given** all accessibility tests pass **When** the CI pipeline completes **Then** keyboard navigation (NFR18), screen reader compatibility (NFR19), colour contrast (NFR20), and alt text (NFR21) are all verified automatically where possible

5. **Given** existing E2E test specs already cover key user flows **When** axe accessibility checks are added to select existing specs **Then** accessibility is validated within the context of interactive flows (e.g. after login, after adding to cart) without duplicating page navigation

6. **Given** the CI E2E job runs `npm run test:e2e` **When** accessibility tests are included in the `e2e/` directory **Then** they run automatically as part of the existing E2E pipeline and fail the build on critical or serious violations

## Tasks / Subtasks

- [ ] Task 1: Install `@axe-core/playwright` (AC: #1)
  - [ ] Run `npm install -D @axe-core/playwright`
  - [ ] Verify installation in package.json devDependencies
  - [ ] Verify `axe-core` is pulled in as a transitive dependency

- [ ] Task 2: Create shared axe helper utility (AC: #1, #3)
  - [ ] Create `e2e/helpers/axe-helper.ts` with a reusable function that runs axe analysis on the current page
  - [ ] Configure axe to check against WCAG 2.1 AA standard (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` tags)
  - [ ] Format violation output to include: rule ID, impact level, WCAG criterion, affected HTML element, and failure summary
  - [ ] Helper should accept an options parameter for excluding known/accepted violations or specific rules per page
  - [ ] Helper should filter results so tests fail only on `critical` and `serious` impact violations (log `moderate` and `minor` as warnings)

- [ ] Task 3: Create dedicated accessibility test spec (AC: #2, #3, #4)
  - [ ] Create `e2e/accessibility.spec.ts`
  - [ ] Add axe scan test for homepage (`/`)
  - [ ] Add axe scan test for coffee catalogue (`/products/coffee`)
  - [ ] Add axe scan test for coffee detail page (`/products/coffee/ethiopian-yirgacheffe`)
  - [ ] Add axe scan test for vinyl catalogue (`/products/vinyl`)
  - [ ] Add axe scan test for vinyl detail page (`/products/vinyl/{seeded-slug}`)
  - [ ] Add axe scan test for moods listing (`/moods`)
  - [ ] Add axe scan test for mood detail page (`/moods/{seeded-slug}`)
  - [ ] Add axe scan test for cart page (`/cart`)
  - [ ] Add axe scan test for login page (`/login`)
  - [ ] Add axe scan test for register page (`/register`)
  - [ ] Add axe scan test for reset password page (`/reset-password`)
  - [ ] Add axe scan test for 404 page (`/nonexistent-route`)
  - [ ] Add axe scan tests for authenticated pages (account, orders, subscriptions, privacy) using a logged-in session

- [ ] Task 4: Add axe checks to select existing E2E specs (AC: #5)
  - [ ] Add an axe scan at the end of a representative test in `e2e/checkout.spec.ts` (tests the checkout flow post-interaction)
  - [ ] Add an axe scan at the end of a representative test in `e2e/login.spec.ts` (tests the login form state)
  - [ ] Add an axe scan at the end of a representative test in `e2e/register.spec.ts` (tests the registration form state)
  - [ ] Import and use the shared helper from Task 2 in each modified spec

- [ ] Task 5: Validate violation reporting output (AC: #3)
  - [ ] Run accessibility tests locally and review the output format for any failures
  - [ ] Confirm violation messages include: rule description, impacted WCAG criterion, CSS selector of the offending element, and remediation guidance
  - [ ] Fix any formatting issues in the helper to ensure actionable output

- [ ] Task 6: Fix any critical/serious accessibility violations found (AC: #1, #4)
  - [ ] Triage all critical and serious violations reported by axe scans
  - [ ] Fix violations in application source code (e.g. missing aria labels, colour contrast, form labels, heading hierarchy, alt text)
  - [ ] Re-run accessibility tests to confirm all critical/serious violations are resolved
  - [ ] Document any intentionally excluded rules (with justification) in the axe helper options

- [ ] Task 7: Verify CI integration (AC: #6)
  - [ ] Confirm `e2e/accessibility.spec.ts` is picked up by the existing `npm run test:e2e` command (Playwright config testDir is `./e2e`)
  - [ ] Verify the CI `e2e` job runs accessibility tests without additional configuration
  - [ ] Confirm build fails if a critical or serious violation is introduced (test manually by temporarily adding a known bad element)

## Dev Notes

### Current State Analysis

- **22 E2E test files** exist in `e2e/` covering homepage, products, moods, cart, checkout, auth flows, navigation, cookie consent, subscriptions, and more
- **Playwright 1.58.2** installed and configured in `playwright.config.ts`
- **No accessibility testing library** is currently installed (`@axe-core/playwright` is not in devDependencies)
- **No axe-core scans** exist in any current E2E test file
- **CI E2E job** already runs `npm run test:e2e` which executes all specs in `e2e/` — no CI changes needed to pick up new test files
- **Playwright config** uses Chromium only, HTML reporter, `testDir: "./e2e"`
- **shadcn/ui components** (built on Radix UI) are accessibility-first by default, which should provide a solid baseline, but custom pages, layouts, and compositions may have issues
- **WCAG 2.1 AA** is the target standard per the architecture document (NFR17-NFR21)

### Architecture Compliance

- **Testing stack:** Vitest + Playwright (Architecture doc confirms Playwright for E2E with accessibility testing)
- **E2E test location:** `e2e/` at project root — new `accessibility.spec.ts` goes here
- **Helper location:** `e2e/helpers/` is a reasonable sub-directory for shared E2E utilities
- **CI pipeline:** The existing `e2e` job in `.github/workflows/ci.yml` runs `npm run test:e2e`, which picks up all `*.spec.ts` files in `e2e/` — no workflow changes required
- **NFR coverage:** NFR17 (WCAG 2.1 AA), NFR18 (keyboard navigation), NFR19 (screen reader), NFR20 (colour contrast), NFR21 (alt text)

### Key Technical Details

- `@axe-core/playwright` provides `AxeBuilder` class that integrates directly with Playwright `Page` objects
- Usage pattern:
  ```typescript
  import AxeBuilder from "@axe-core/playwright";

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  ```
- `results.violations` is an array of violation objects each with `id`, `impact`, `description`, `helpUrl`, `nodes[]` (affected elements)
- Impact levels: `critical` > `serious` > `moderate` > `minor` — fail on critical/serious, warn on others
- axe-core can exclude specific elements via `.exclude("selector")` if needed for known third-party widget issues
- Authenticated page tests require a login step before scanning — use the same login flow pattern already present in existing E2E specs (e.g. `account.spec.ts`)
- The Playwright HTML reporter will capture axe violation details in test failure output automatically

### Axe Helper Design

The shared helper should:
1. Accept a Playwright `Page` instance and optional config (excluded rules, excluded selectors)
2. Run `AxeBuilder` with WCAG 2.1 AA tags
3. Separate violations by impact level
4. Assert zero critical/serious violations with descriptive error messages
5. Log moderate/minor violations as warnings (console output) so developers are aware but builds are not blocked

### Project Structure Notes

Files to create:
- `e2e/helpers/axe-helper.ts` — shared axe scan utility
- `e2e/accessibility.spec.ts` — dedicated accessibility test spec

Files to modify:
- `package.json` — `@axe-core/playwright` added to devDependencies (via npm install)
- `e2e/checkout.spec.ts` — add axe scan to a representative test
- `e2e/login.spec.ts` — add axe scan to a representative test
- `e2e/register.spec.ts` — add axe scan to a representative test
- Various `src/` files — fix any critical/serious violations found during testing

No changes needed to:
- `playwright.config.ts` — existing config picks up new test files automatically
- `.github/workflows/ci.yml` — existing E2E job runs all specs

### References

- [Source: _bmad-output/planning-artifacts/epics.md -- Story 7.5 acceptance criteria, QA-FR4]
- [Source: _bmad-output/planning-artifacts/architecture.md -- Testing: Vitest + Playwright with accessibility testing]
- [Source: _bmad-output/planning-artifacts/architecture.md -- NFR17-NFR21: WCAG 2.1 AA, keyboard nav, screen reader, colour contrast, alt text]
- [Source: .github/workflows/ci.yml -- existing E2E CI job configuration]
- [Source: playwright.config.ts -- Playwright test configuration]
- [axe-core/playwright docs: https://github.com/dequelabs/axe-core-npm/tree/develop/packages/playwright]

## Dev Agent Record

### Agent Model Used
<!-- To be filled by dev agent -->

### Completion Notes List
<!-- To be filled by dev agent upon completion -->

### File List
<!-- To be filled by dev agent: list of all files created or modified -->
