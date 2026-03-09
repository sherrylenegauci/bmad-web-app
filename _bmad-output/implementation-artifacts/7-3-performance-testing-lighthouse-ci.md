# Story 7.3: Performance Testing with Lighthouse CI

Status: ready-for-dev

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a developer,
I want automated performance testing against PRD benchmarks in CI,
so that performance regressions are caught before deployment.

## Acceptance Criteria

1. **Given** Lighthouse CI is installed and configured **When** the CI pipeline runs on push/PR **Then** Lighthouse audits run against key pages: homepage, coffee catalogue, vinyl catalogue, moods page, and a product detail page

2. **Given** Lighthouse CI is configured with performance budgets **When** audits complete **Then** the following thresholds are enforced: Performance score >= 90, Largest Contentful Paint (LCP) <= 2s (NFR1), Time to Interactive (TTI) <= 2s (NFR1), Cumulative Layout Shift (CLS) <= 0.1

3. **Given** a Lighthouse audit fails a budget threshold **When** CI reports the result **Then** the build fails with a clear message identifying which metric exceeded its budget

4. **Given** Lighthouse CI runs successfully **When** the audit completes **Then** a Lighthouse report is uploaded as a CI artifact for review

5. **Given** images are present on audited pages **When** Lighthouse evaluates image optimisation **Then** images are confirmed lazy-loaded and under 200KB (NFR5)

## Tasks / Subtasks

- [ ] Task 1: Install Lighthouse CI tooling (AC: #1)
  - [ ] Run `npm install -D @lhci/cli`
  - [ ] Verify installation in package.json devDependencies

- [ ] Task 2: Create Lighthouse CI configuration file (AC: #1, #2, #3)
  - [ ] Create `lighthouserc.js` at project root
  - [ ] Configure `ci.collect` section:
    - [ ] Set `startServerCommand` to `npm start`
    - [ ] Set `startServerReadyPattern` to `Ready`
    - [ ] Set `url` array with pages to audit: `http://localhost:3000` (homepage), `http://localhost:3000/products/coffee` (coffee catalogue), `http://localhost:3000/products/vinyl` (vinyl catalogue), `http://localhost:3000/moods` (moods page), `http://localhost:3000/products/coffee/[first-seeded-slug]` (product detail — use a known seeded slug)
    - [ ] Set `numberOfRuns` to 1 (CI speed; increase later if needed for stability)
    - [ ] Set `settings.preset` to `desktop` (matches NFR1 baseline of 50Mbps+)
    - [ ] Set `settings.chromeFlags` to `["--no-sandbox", "--headless"]` for CI
  - [ ] Configure `ci.assert` section with performance budgets:
    - [ ] `categories.performance` >= 0.9 (90)
    - [ ] `categories.accessibility` >= 0.9 (90)
    - [ ] `categories['best-practices']` >= 0.8 (80)
    - [ ] `categories.seo` >= 0.8 (80)
  - [ ] Configure `ci.assert.audits` for specific metrics:
    - [ ] `largest-contentful-paint` maxNumericValue <= 2000 (2s, NFR1)
    - [ ] `interactive` maxNumericValue <= 2000 (2s, NFR1)
    - [ ] `cumulative-layout-shift` maxNumericValue <= 0.1
  - [ ] Configure `ci.upload` section:
    - [ ] Set `target` to `filesystem`
    - [ ] Set `outputDir` to `.lighthouseci`

- [ ] Task 3: Add npm scripts (AC: #1)
  - [ ] Add `"lighthouse"` script: `"lhci autorun"` to package.json
  - [ ] Add `"lighthouse:collect"` script: `"lhci collect"` for local debugging

- [ ] Task 4: Add Lighthouse CI job to GitHub Actions pipeline (AC: #1, #3, #4)
  - [ ] Add new `lighthouse` job to `.github/workflows/ci.yml`
  - [ ] Job needs PostgreSQL service (same as e2e job) for seeded data on product pages
  - [ ] Set environment variables: `AUTH_SECRET`, `AUTH_TRUST_HOST`, `DATABASE_URL` (same as e2e job)
  - [ ] Steps:
    - [ ] Checkout code
    - [ ] Setup Node.js 20 with npm cache
    - [ ] Run `npm ci`
    - [ ] Run `npm run db:migrate` (seed the database so product pages render)
    - [ ] Run `npm run seed`
    - [ ] Run `npm run build` (build the production Next.js app)
    - [ ] Install Chrome dependencies: `npx playwright install-deps chromium` (for headless Chrome)
    - [ ] Run `npx lhci autorun` (collects, asserts, and uploads)
  - [ ] Upload `.lighthouseci/` directory as a GitHub Actions artifact using `actions/upload-artifact@v4`
    - [ ] Set `name` to `lighthouse-report`
    - [ ] Set `retention-days` to 14
    - [ ] Set `if: always()` so reports upload even on failure

- [ ] Task 5: Add Lighthouse CI output directory to .gitignore (AC: #4)
  - [ ] Add `.lighthouseci/` to `.gitignore`

- [ ] Task 6: Validate locally (AC: #1, #2, #3, #5)
  - [ ] Run `npm run build` locally
  - [ ] Run `npm run lighthouse` and verify audits pass thresholds
  - [ ] Inspect the generated report in `.lighthouseci/`
  - [ ] If any threshold fails, investigate and either fix the page or adjust the threshold with a documented justification

## Dev Notes

### Current State Analysis

- **CI pipeline** has 4 jobs: `lint`, `type-check`, `test`, `e2e` — no performance testing exists
- **E2E job** already builds the production app (`npm run build` + `npm start`) with PostgreSQL service, DB migrations, and seed data — the Lighthouse job will follow a similar pattern
- **No `@lhci/cli`** installed — must be added as a devDependency
- **No `lighthouserc.js`** or equivalent config exists
- **No performance budgets** are currently enforced anywhere
- **Next.js 16.1.6** with Turbopack — production build uses standard Next.js optimisations (code splitting, image optimisation, server components)
- **Key pages to test:** Homepage (`/`), coffee catalogue (`/products/coffee`), vinyl catalogue (`/products/vinyl`), moods listing (`/moods`), and a product detail page (`/products/coffee/[slug]`) — these are the SEO-critical, user-facing pages per the architecture doc
- **Seeded data required** — product detail and catalogue pages need database content to render meaningful results; the `npm run seed` script (from `src/lib/db/seed.ts`) handles this
- **Product detail slug** — check the seed script to find a reliable slug to use in the Lighthouse URL config (e.g., the first coffee product slug)

### Architecture Compliance

- **Testing stack:** Vitest + Playwright (Architecture doc) — Lighthouse CI is an addition for performance validation, not a replacement
- **CI pipeline:** GitHub Actions with quality gates — Lighthouse CI adds a new gate for performance budgets (QA-FR2)
- **NFR coverage:** NFR1 (2s page load), NFR5 (images lazy-loaded, under 200KB), NFR2 (500ms SPA navigation — not directly testable via Lighthouse but LCP/TTI cover initial load)
- **Deployment:** Vercel with Vercel Analytics for production monitoring — Lighthouse CI is the pre-deploy gate

### Key Technical Details

- **`@lhci/cli`** is the official Lighthouse CI CLI tool; `lhci autorun` runs collect + assert + upload in one command
- **`lighthouserc.js`** is the standard config file name; LHCI automatically discovers it at the project root
- **`startServerCommand`** tells LHCI to start the production server itself and wait for it to be ready before running audits
- **`numberOfRuns: 1`** is sufficient for CI (speed over statistical accuracy); increase to 3 if flakiness is observed
- **`desktop` preset** uses a desktop-class throttling profile (no CPU/network throttling) which matches the NFR1 baseline of 50Mbps+ broadband; the default Lighthouse mobile preset applies heavy throttling that would make 2s LCP difficult to achieve
- **`filesystem` upload target** stores reports locally (no external LHCI server needed); they are then uploaded as CI artifacts
- **Chrome headless** is required in CI; `--no-sandbox` is needed because the CI runner runs as root
- **Assert failures** cause `lhci autorun` to exit with a non-zero code, which fails the CI job automatically
- **Category scores** in LHCI assert config use 0-1 scale (0.9 = 90), not 0-100
- **Specific metric assertions** use `maxNumericValue` in milliseconds for timing metrics and raw values for CLS

### Important: Threshold Strategy

The thresholds from the epics file specify Performance >= 90, LCP <= 2s, TTI <= 2s, CLS <= 0.1. These are aligned with PRD NFR1-6. However, in CI (headless Chrome on GitHub Actions runners), scores may vary from local results due to:
- Shared CI runner resources (CPU/memory contention)
- No GPU acceleration in headless mode
- Cold server start for each audit

If initial runs show consistent failures despite good local results:
1. First try increasing `numberOfRuns` to 3 (median is used)
2. If still failing, document the delta and adjust thresholds with a comment explaining the CI vs. production gap
3. Keep thresholds as close to PRD requirements as possible

### Project Structure Notes

Files to create:
- `lighthouserc.js` — Lighthouse CI configuration at project root

Files to modify:
- `package.json` — add `@lhci/cli` devDependency, add `lighthouse` and `lighthouse:collect` scripts
- `.github/workflows/ci.yml` — add `lighthouse` job
- `.gitignore` — add `.lighthouseci/`

No source files modified. No conflicts with existing structure.

### References

- [Source: _bmad-output/planning-artifacts/epics.md — Story 7.3 acceptance criteria, QA-FR2]
- [Source: _bmad-output/planning-artifacts/epics.md — NFR1-6 performance requirements]
- [Source: _bmad-output/planning-artifacts/architecture.md — CI/CD: GitHub Actions pipeline]
- [Source: _bmad-output/planning-artifacts/architecture.md — Performance: 2s initial load, NFR1-6]
- [Source: .github/workflows/ci.yml — current CI configuration with e2e job pattern]
- [Source: package.json — current dependencies and scripts]

## Dev Agent Record

### Agent Model Used
(not yet started)

### Completion Notes List
(none)

### File List
(none)
