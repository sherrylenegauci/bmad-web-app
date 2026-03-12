# AI Agent Audit

**Project:** Brew Mood & Discs (BMAD) Web App
**Date:** 2026-03-09
**Agent:** Claude Code (Claude Opus 4.6)
**Methodology:** BMAD (Business Method for AI Development) workflow system

---

## 1. Agent Usage

### Scope of AI Assistance

The entire project was built with Claude Code (Claude Opus 4.6). No human-written code was committed independently. The agent handled:

- **All 9 epics implemented end-to-end:**
  - Epic 1: Authentication (registration, login/logout, password reset, profile management, show/hide password) -- 6 stories
  - Epic 2: Product Catalogue (coffee products, vinyl records, search/filtering, stock display) -- 4 stories
  - Epic 3: Mood Pairings (navigation shell, mood collections, pairings view, cross-referenced suggestions) -- 4 stories
  - Epic 4: Cart & Checkout (cart management, checkout with mocked payment, order confirmation, order history) -- 4 stories
  - Epic 5: Subscriptions (plans, management, status/delivery details) -- 3 stories
  - Epic 6: Privacy & GDPR (cookie consent/privacy policy, account deletion) -- 2 stories
  - Epic 7: QA Enhancements (coverage infrastructure, gap remediation, Lighthouse CI, security scanning, accessibility testing) -- 5 stories
  - Epic 8: UX Improvements (toast notifications, branding, accessibility skip link, breadcrumbs, error pages, image placeholders, search loading, card hover animations) -- 8 stories
  - Epic 9: Integration Testing (test infrastructure, checkout flow, stock concurrency, auth/query filters) -- 4 stories

- **40 story specifications** created and implemented across `_bmad-output/implementation-artifacts/`
- **9 retrospectives** completed (all epics have retrospective files or status tracked)
- **1 quick-spec** created using the BMAD quick-spec workflow (`/bmad-bmm-quick-spec`) for the show/hide password feature (Story 1.6)
- **CI/CD pipeline** setup and iterative debugging (`.github/workflows/ci.yml` -- 6 jobs: security, lint, type-check, test, e2e, lighthouse)
- **Database schema design** with Drizzle ORM, migrations, and seed data
- **React/Next.js component development** across `src/components/`, `src/app/`, `src/stores/`, `src/lib/`
- **72 unit/integration test files** in `src/` and **24 E2E spec files** in `e2e/`

### Prompts and Workflows That Worked Best

1. **BMAD story specifications with `/bmad-bmm-create-story`** -- Structured story files containing acceptance criteria, task lists, and dev notes gave the agent clear, verifiable objectives. Each story file lives at `_bmad-output/implementation-artifacts/{story-id}.md`.

2. **`/bmad-bmm-dev-story` for implementation** -- Feeding the agent a complete story spec with acceptance criteria and tasks produced focused, scoped implementations. The agent could self-verify against the AC before pushing.

3. **Specific file paths and error messages when debugging** -- Rather than vague "fix the CI," providing the exact failing log output and file paths (e.g., "Lighthouse CI upload fails in `.github/workflows/ci.yml` line 123, error: no artifacts found") led to faster resolution.

4. **Retrospective-driven iteration** -- Each epic's retrospective surfaced action items that informed the next epic. For example, Epic 5's retro flagged the missing Playwright auth fixture, which was tracked across Epics 6 and 7.

5. **`/bmad-bmm-quick-spec` for small features** -- The 4-step quick-spec workflow (Understand → Investigate → Generate → Review) produced a focused, implementation-ready tech spec for the show/hide password toggle in minutes. The structured approach ensured scope was defined, codebase patterns were documented, and acceptance criteria were testable before any code was written.

---

## 1b. How BMAD Guided the Implementation

The **BMAD (Business Method for AI Development)** workflow system provided a structured, repeatable process that kept the AI agent focused and the human in control at every decision point.

### Workflow Stages Used

| BMAD Workflow | When Used | What It Produced |
|---------------|-----------|-----------------|
| **Product Brief** (`/bmad-bmm-create-product-brief`) | Project inception | High-level vision, target users, value proposition for BMAD web app |
| **PRD** (`/bmad-bmm-create-prd`) | After product brief | Detailed requirements, user stories summary, NFRs, success metrics |
| **Architecture** (`/bmad-bmm-create-architecture`) | After PRD | Tech stack decisions (Next.js, Drizzle, Auth.js), database schema, component patterns |
| **UX Design** (`/bmad-bmm-create-ux-design`) | After architecture | Page layouts, navigation flow, responsive design patterns |
| **Epics & Stories** (`/bmad-bmm-create-epics-and-stories`) | After UX design | 9 epics broken into 40 stories with dependencies and priority order |
| **Sprint Planning** (`/bmad-bmm-sprint-planning`) | Before each epic | `sprint-status.yaml` tracking all story statuses |
| **Create Story** (`/bmad-bmm-create-story`) | Before each story | Detailed story spec with acceptance criteria, tasks, dev notes |
| **Dev Story** (`/bmad-bmm-dev-story`) | Implementation | Story-by-story implementation following the spec exactly |
| **Retrospective** (`/bmad-bmm-retrospective`) | After each epic | Lessons learned, action items for next epic |
| **Quick Spec** (`/bmad-bmm-quick-spec`) | Small features (Story 1.6) | 4-step tech spec: Understand → Investigate → Generate → Review |
| **Code Review** (`/bmad-bmm-code-review`) | After implementation | Adversarial review finding High/Medium/Low issues per story |
| **E2E Test Generation** (`/bmad-bmm-qa-generate-e2e-tests`) | After features complete | Automated E2E test specs for auth, products, cart, subscriptions, accessibility |
| **Sprint Status** (`/bmad-bmm-sprint-status`) | During sprints | Status checks surfacing risks, blockers, and progress |

### How BMAD Prevented Common AI Pitfalls

1. **Scope creep prevention** — Each story spec had explicit "In Scope" and "Out of Scope" sections. The agent could not add features beyond the spec without human approval. For example, when implementing the show/hide password toggle, the spec explicitly excluded the post-checkout registration form.

2. **Consistent architecture** — The architecture doc established patterns (server actions for mutations, Zustand for client state, react-hook-form + Zod for forms) that the agent followed across all 40 stories. Without this, each story might have introduced different patterns.

3. **Verifiable acceptance criteria** — Every story had Given/When/Then acceptance criteria. The agent self-verified against these before marking stories done, catching issues like incorrect redirect destinations and missing form fields.

4. **Knowledge transfer between epics** — Retrospectives captured lessons (e.g., "Vitest mocks need `vi.hoisted()` for NextAuth v5") that informed subsequent epics. Without this, the agent would have repeated the same mistakes.

5. **Human decision points** — BMAD workflows include explicit checkpoints where the agent presents options and waits for human input. This ensured the human made all trade-off decisions (Lighthouse thresholds, coverage exclusions, colour choices) rather than the agent guessing.

6. **Sprint status tracking** — `sprint-status.yaml` provided a single source of truth for what was done, in progress, and backlogged. This prevented the agent from working on stories out of order or missing dependencies.

### BMAD Artifact Chain

```
Product Brief → PRD → Architecture → UX Design → Epics/Stories
    → Sprint Plan → Story Specs → Implementation → Code Review → E2E Tests → Retrospective
                                                                                    ↓
                                                                        Next Epic (informed by retro)
```

Each artifact built on the previous one. The agent never implemented code without a story spec, and never created a story spec without an epic that traced back to the PRD.

---

## 2. MCP Server Usage

### Claude-in-Chrome MCP (added in Epic 9)

Starting in Epic 9, the **Claude-in-Chrome MCP** server was used for browser-based performance testing:

- **Tools used:** `tabs_context_mcp`, `tabs_create_mcp`, `navigate`, `javascript_tool`, `read_page`
- **Purpose:** Collected Chrome Performance API metrics (TTFB, FCP, CLS, TBT, resource sizes, JS heap) across 5 key pages
- **Output:** `docs/performance-report-2026-03-11.md` — automated Core Web Vitals report

### Built-in Tools

Standard Claude Code tools used throughout the project:

- **File read/write/edit** -- Reading source files, writing new components, editing existing code
- **Bash** -- Running build commands, git operations, npm scripts
- **Glob** -- Finding files by pattern (e.g., `src/**/*.test.*`)
- **Grep** -- Searching code for patterns, finding usages, tracing imports
- **LSP** -- Code intelligence via VS Code diagnostics for type checking

---

## 3. Test Generation

### How AI Assisted

- **72 unit/integration test files** generated across `src/` covering:
  - Server actions: `src/app/actions/auth.test.ts`, `src/app/actions/checkout.test.ts`, `src/app/actions/orders.test.ts`, `src/app/actions/account.test.ts`, `src/app/actions/subscriptions.test.ts`
  - Components: `src/components/checkout/PaymentStep.test.tsx`, `src/components/checkout/DetailsStep.test.tsx`, `src/components/auth/profile-form.test.tsx`, `src/components/subscriptions/SubscriptionManagement.test.tsx`, and 50+ more
  - Stores: `src/stores/cart-store.test.ts`, `src/stores/ui-store.test.ts`
  - Libraries: `src/lib/auth/config.test.ts`, `src/lib/rate-limit.test.ts`, `src/lib/services/payment.test.ts`, `src/lib/validators/auth.test.ts`
  - Queries: `src/lib/queries/pairings.test.ts`, `src/lib/queries/products.test.ts`

- **24 E2E spec files** generated in `e2e/` covering:
  - Auth flows: `e2e/login.spec.ts`, `e2e/register.spec.ts`, `e2e/reset-password.spec.ts`
  - Product browsing: `e2e/products-coffee.spec.ts`, `e2e/products-vinyl.spec.ts`, `e2e/products-coffee-search.spec.ts`, `e2e/products-vinyl-search.spec.ts`
  - Cart/checkout: `e2e/cart.spec.ts`, `e2e/checkout.spec.ts`, `e2e/checkout-confirmation.spec.ts`
  - Features: `e2e/moods.spec.ts`, `e2e/pairings.spec.ts`, `e2e/subscriptions.spec.ts`, `e2e/navigation.spec.ts`
  - QA: `e2e/accessibility.spec.ts` (axe-core on 13 pages), `e2e/security.spec.ts` (8 security tests)

- **Coverage improvement:** 48.8% to 94% statements (Epic 7, Story 7.2)
- **~220 unit tests and 21 E2E tests** added in Epic 7 alone (625+ total unit tests at completion)

### What the Agent Missed Initially

| Issue | What Happened | Fix |
|-------|---------------|-----|
| Zustand persist middleware requires jsdom | Tests failed because `localStorage` is unavailable in default Node environment | Added `@vitest-environment jsdom` directive to `cart-store.test.ts` |
| NextAuth v5 mock timing | `NextAuth()` is called at module import time, before `vi.mock()` factories run | Used `vi.hoisted()` pattern to capture mock config ref before module loads |
| Login redirect destination | Agent assumed login redirects to `/account` | Actual redirect is `/` -- traced by running the app and following the redirect chain |
| Registration form field names | Agent assumed a "Confirm password" field existed | The registration form does not have a confirm password field |
| Zod validation error messages | Agent guessed incorrect wording for validation errors | Had to inspect actual Zod schema output to match exact message text |
| Zod v4 strict UUID validation | Used `00000000-0000-0000-0000-...` format UUIDs which fail RFC 4122 validation in Zod v4 | Switched to `a0000000-0000-4000-a000-...` format with valid version (4) and variant (a) nibbles |
| Vitest fork isolation | Tests with `vi.mock` contaminated other test files when sharing a fork process | Added `isolate: true` and `fileParallelism: false` to integration test config |
| `buttonVariants()` in server component | Called a client function directly in a server component, causing runtime error | Replaced with `<Button render={<Link>}>` pattern |
| Playwright `getByLabel` collision | `PasswordInput` toggle button's `aria-label="Show password"` caused `getByLabel('Password')` to match 2 elements | Renamed aria-labels to "Show input"/"Hide input" |
| Integration tests wiped dev DB | Tests used same `DATABASE_URL` as development, `DELETE FROM` wiped seed data | Added `_test` suffix to `DATABASE_URL` in `test:integration` script; separate test database |

### Known Debt Discovered by Integration Tests (Epic 9)

| Issue | Detail | Recommended Fix |
|-------|--------|-----------------|
| **Stock overselling race condition** | `decrementStock()` uses `SET stock_level = stock_level - quantity` without a `WHERE stock_level >= quantity` guard. Concurrent orders can cause negative stock. | Add atomic WHERE guard to `src/lib/services/stock.ts` |
| **Duplicate subscription race condition** | No DB-level unique constraint on `(user_id) WHERE status IN ('active','paused')`. Application-level check in transaction can be bypassed by concurrent requests. | Add partial unique index on subscriptions table |
| **Non-transactional order creation** | `createOrder` inserts order, then order_items, then decrements stock as separate operations (not in a DB transaction). | Wrap all three operations in a single `db.transaction()` |

---

## 4. Debugging with AI

### Key Debugging Cases

**1. Lighthouse CI Artifact Upload (Story 7.3)**
- **Problem:** `upload-artifact@v4` silently skipped the `.lighthouseci/` directory, producing no error but uploading zero files.
- **Root cause:** `upload-artifact@v4` defaults `include-hidden-files` to `false`, and directories prefixed with `.` are considered hidden.
- **Fix:** Added `include-hidden-files: true` to the upload step at `.github/workflows/ci.yml` line 128.
- **CI iterations:** 4-5 push-and-check cycles to isolate this.

**2. LHCI Phase Ordering (Story 7.3)**
- **Problem:** `lhci autorun` runs phases in order: collect, assert, upload. If assertion failed, upload never ran, so no reports were available for debugging.
- **Fix:** Split into three separate commands (`npx lhci collect`, `npx lhci upload`, `npx lhci assert`) so reports are always uploaded regardless of assertion outcome.

**3. WCAG Colour Contrast (Story 7.5)**
- **Problem:** 6 mood badge colours failed WCAG AA 4.5:1 contrast ratio requirements.
- **Approach:** Programmatically calculated contrast ratios for each badge colour against its background. Determined minimum darkening percentages.
- **Fix:** Applied `color-mix(in srgb, colour 70%, black)` CSS function for badge text colours. Semi-transparent background blending required accounting for the actual rendered background, not just the badge colour.

**4. E2E Login Flow (Story 7.2)**
- **Problem:** E2E tests expected login to redirect to `/account`, but the test kept failing.
- **Fix:** Traced the actual redirect chain and discovered login redirects to `/`. Updated test assertions accordingly.

**5. Vitest Mock Timing for NextAuth v5 (Story 7.2)**
- **Problem:** NextAuth v5 calls `NextAuth()` at module import time. Standard `vi.mock()` factories run after imports, so the mock wasn't ready.
- **Fix:** Used `vi.hoisted()` to define mock return values before any module imports execute. This pattern is now documented in `CLAUDE.md` (memory note) for reuse.

**6. buttonVariants Server Component Error (Story 1.6)**
- **Problem:** `buttonVariants()` was called directly in the server component `ConfirmationPage`, causing a runtime error: "Attempted to call buttonVariants() from the server but buttonVariants is on the client."
- **Root cause:** `buttonVariants` is exported from a `"use client"` module. Calling it as a function in a server component is not allowed — only rendering client components is permitted.
- **Fix:** Replaced `<Link className={buttonVariants(...)}>` with `<Button nativeButton={false} render={<Link>}>` which renders the client component properly from the server.

**7. Playwright getByLabel Collision (Story 1.6)**
- **Problem:** After adding the `PasswordInput` component with `aria-label="Show password"`, Playwright's `getByLabel('Password')` in E2E auth setup resolved to 2 elements (the input + the toggle button), causing strict mode violations.
- **Root cause:** Playwright's `getByLabel` fuzzy-matches against both `<label>` associations and `aria-label` attributes. The toggle button's aria-label contained "password".
- **Fix:** Changed toggle button aria-labels from "Show password"/"Hide password" to "Show input"/"Hide input" to avoid the collision while remaining descriptive.

**8. CI Iteration Cycles (Stories 7.3, 7.5)**
- **Problem:** Could not fully predict CI behaviour locally. Headless Chrome on Ubuntu runners produces different Lighthouse scores and CLS values than local macOS.
- **Outcome:** Required 4-5 CI iterations per story. CLS threshold relaxed from 0.1 to 0.25. Performance threshold set to "warn" not "error" because external Unsplash images cause score variance (0.72 vs 0.9 target).

---

## 5. Limitations Encountered

### What the AI Could Not Do Well

| Limitation | Detail |
|------------|--------|
| **CI environment prediction** | Could not accurately predict Lighthouse scores in CI. External Unsplash images, headless Chrome variance, and Ubuntu runner differences from macOS meant multiple push-and-check cycles were required for Stories 7.3 and 7.5. |
| **Visual verification** | Could not visually verify colour contrast changes without running the app. Had to calculate contrast ratios programmatically and trust the math. Brand consistency required human review. |
| **Rate limiting E2E testing** | No Redis service container in the E2E CI job meant rate limiting gracefully degrades (allows all requests). The agent could only test graceful degradation, not actual rate limit enforcement. |
| **Font/layout shift prediction** | CLS threshold had to be relaxed to 0.25 because headless Chrome in CI has variance that cannot be predicted or controlled from code alone. The PRD target of 0.1 is achievable locally but not reliably in CI. |
| **Recurring action items** | The Playwright auth fixture was flagged as a needed improvement in Epic 5, Epic 6, and Epic 7 retrospectives but was never implemented due to scope creep concerns. The agent deferred to the human each time rather than proactively building it. |

### Where Human Expertise Was Critical

1. **Reviewing colour changes for brand consistency** -- The agent could calculate that `color-mix(in srgb, #F59E0B 70%, black)` meets 4.5:1 contrast, but only a human could confirm the darkened amber still fits the brand aesthetic.

2. **Deciding on threshold trade-offs** -- Setting Lighthouse performance to "warn" vs "error," relaxing CLS to 0.25, and choosing `--omit=dev` for `npm audit` were all judgment calls the agent presented options for but the human decided.

3. **Approving CI configuration changes** -- Each change to `.github/workflows/ci.yml` (adding jobs, changing thresholds, split-phase Lighthouse) was reviewed before merge.

4. **Making scope decisions** -- What to include/exclude from coverage (server component pages, loading screens, layouts, middleware were excluded). Whether to batch stories into one PR (Epic 5) or split them.

5. **Final review of security header values** -- The 5 security headers (X-Frame-Options, X-Content-Type-Options, Strict-Transport-Security, Referrer-Policy, Permissions-Policy) had values the agent proposed, but the human verified they matched the security policy requirements.

---

## 6. Performance Testing

### Methodology

Performance audit conducted using Claude Code's built-in tools (no Chrome DevTools MCP was available). Analysis combined:
- `next build` output analysis for bundle sizes and route types
- Code-level review of 10 performance categories across the full codebase
- Lighthouse CI historical results from CI pipeline

### Build Profile

- **Framework:** Next.js 16.1.6 with Turbopack
- **Build time:** ~10 seconds
- **All routes:** Dynamic (server-rendered on demand)
- **Output mode:** Standalone (Docker-optimised)

### Findings

| Category | Status | Detail |
|----------|--------|--------|
| Client Components | Good | 1-2 unnecessary `"use client"` directives (OrderSummary.tsx, ErrorFallback.tsx are pure presentational) |
| Imports | Excellent | No barrel imports, no heavy libraries |
| Image Optimization | Excellent | All use `next/image` with proper `sizes`, `priority`, `loading` attributes |
| Dynamic Imports | Opportunity | CookieConsent and modal components could be lazy-loaded to reduce initial bundle |
| Fonts | Excellent | `next/font/google` with specific weights, zero layout shift |
| Third-Party Scripts | Good | Sentry properly configured with 0.1 production sample rate |
| Database Queries | Excellent | No N+1 patterns, parallel queries with `Promise.all()`, proper pagination |
| Caching | Room for improvement | Product detail pages use `force-dynamic` — could use ISR with `revalidate = 60` |
| Middleware | Excellent | Minimal matcher, efficient exclusion of static files |
| Dependencies | Excellent | No heavy libs (no moment.js, no lodash), lean package set |

### Recommendations

1. **Quick wins:** Remove `"use client"` from `src/components/shared/OrderSummary.tsx` (pure presentational component)
2. **Medium priority:** Dynamic import `CookieConsent` component (not needed on initial load)
3. **Medium priority:** Switch product detail pages from `force-dynamic` to `revalidate = 60` for ISR
4. **Low priority:** Add database indexes on slug columns for faster lookups

### Chrome DevTools MCP Runtime Profiling (Epic 9)

With the Claude-in-Chrome MCP, runtime Core Web Vitals were captured from the dev server:

| Page | TTFB | FCP | DOM Complete | CLS | Long Tasks | TBT | JS Heap |
|------|------|-----|-------------|-----|------------|-----|---------|
| `/` (home) | 235ms | 348ms | 546ms | 0.0000 | 0 | 0ms | 24 MB |
| `/coffee` | 320ms | 440ms | 596ms | 0.0000 | 0 | 0ms | 31 MB |
| `/vinyl` | 132ms | 224ms | 312ms | 0.0000 | 0 | 0ms | 24 MB |
| `/moods` | 551ms | 656ms | 823ms | 0.0000 | 0 | 0ms | 25 MB |
| `/login` | 190ms | 316ms | 471ms | 0.0000 | 0 | 0ms | 33 MB |

**Key findings:** Zero CLS and zero TBT across all pages. `/moods` page has highest TTFB (551ms) due to heavier DB joins.

### Limitations

- Lighthouse CI scores in CI runners are unreliable for performance (external Unsplash images, headless Chrome variance)
- Chrome MCP metrics are from dev server (production build will show better numbers due to minification and SSR)
- LCP was not captured (requires PerformanceObserver registration before page load)

---

## Summary Statistics

| Metric | Value |
|--------|-------|
| Epics completed | 9 |
| Stories delivered | 40 |
| Retrospectives completed | 9 |
| Unit test files | 72 |
| Integration test files | 5 (47 tests against real PostgreSQL) |
| E2E spec files | 24 |
| Final statement coverage | 94% |
| CI jobs | 7 (security, lint, type-check, test, integration, e2e, lighthouse) |
| PRs merged | 60+ |
| MCP servers used | 1 (Claude-in-Chrome for performance testing) |
| Known debt items found | 3 (stock overselling, subscription race, non-transactional orders) |
| Agent model | Claude Opus 4.6 via Claude Code |
