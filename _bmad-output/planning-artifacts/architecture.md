---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8]
lastStep: 8
status: 'complete'
completedAt: '2026-03-07'
inputDocuments: ['prd.md', 'prd-validation-report.md', 'product-brief-sherrylenegauci-2026-03-07.md']
workflowType: 'architecture'
project_name: 'sherrylenegauci'
user_name: 'Sherrylenegauci'
date: '2026-03-07'
---

# Architecture Decision Document

_This document builds collaboratively through step-by-step discovery. Sections are appended as we work through each architectural decision together._

## Project Context Analysis

### Requirements Overview

**Functional Requirements:**
41 FRs across 10 capability areas. The architectural weight concentrates in three areas: (1) the pairing discovery model — a many-to-many relationship between coffees, vinyls, and moods with descriptive metadata, (2) the dual commerce flow — one-off purchases and recurring subscriptions unified in a single cart/checkout, and (3) the admin surface — CRUD operations across products, pairings, moods, and orders. The remaining FRs (accounts, support, SEO/analytics) are standard patterns with well-understood implementations.

**Non-Functional Requirements:**
28 NFRs shaping architecture. The primary drivers are: SSR/SSG for SEO crawlability (constrains frontend framework choice), 2s initial page load with 500ms SPA transitions (demands optimised bundling and asset strategy), 500 concurrent users with headroom for horizontal scaling (influences hosting and database choices), WCAG 2.1 AA (requires semantic HTML and accessibility-first component design), GDPR compliance (encrypted PII at rest, data export/deletion APIs), and role-based access control separating user and admin surfaces.

**Scale & Complexity:**

- Primary domain: Full-stack web — SPA with SSR, REST or GraphQL API, relational database, admin interface
- Complexity level: Low — well-understood patterns, no real-time collaboration, no ML/AI, no regulated domain beyond GDPR
- Estimated architectural components: Frontend (public SPA + admin), API layer, database, authentication service, payment abstraction, image/asset storage, analytics integration

### Technical Constraints & Dependencies

- **Mocked payments for MVP** — payment integration abstracted behind interface (NFR26) to swap mocked provider for Stripe or equivalent in Phase 2
- **SEO-critical pages require server rendering** — product pages, pairing pages, mood collections must be crawlable with structured data (schema.org)
- **Dual inventory model** — vinyl records have finite stock requiring real-time validation; coffee subscriptions use replenishing stock model
- **UK market focus** — GBP currency, UK broadband performance baseline (50Mbps+), UK business hours uptime SLA (99.9% 8am-10pm GMT)
- **Browser support** — Chrome and Safari, latest two major versions only for MVP
- **Mobile-first responsive design** — users discover pairings on mobile as well as desktop

### Cross-Cutting Concerns Identified

- **Authentication & Authorization** — user registration/login flows plus admin role-based access control. Spans all API routes and both frontend surfaces.
- **GDPR Data Handling** — cookie consent, privacy policy, PII encryption at rest, data export and account deletion. Touches user accounts, order history, subscriptions, and support.
- **Stock Validation** — near-real-time checks on page load, add-to-cart, and checkout. Spans product catalogue, cart, and checkout flows.
- **Error Handling & Graceful Degradation** — external service failures (payment, analytics) must not break core UX. Friendly error messages, never stack traces (NFR25).
- **SEO & Structured Data** — server rendering and schema.org markup across product, pairing, and mood pages. Influences routing and rendering architecture.
- **Accessibility** — WCAG 2.1 AA compliance across all user-facing pages. Keyboard navigation, screen reader support, colour contrast, alt text. Must be considered in every frontend component.
- **Performance Budget** — 2s initial load, 500ms navigation, 200KB max per image, 1s search results. Enforced through asset optimisation, lazy loading, and query optimisation.

## Starter Template Evaluation

### Primary Technology Domain

Full-stack web application based on project requirements analysis — SPA with SSR/SSG, REST API, relational database, admin interface.

### Starter Options Considered

| Option | Includes | Verdict |
|---|---|---|
| `create-next-app` (Next.js 16) | TypeScript, Tailwind, ESLint, App Router, Turbopack | Selected — always current, maximum flexibility |
| `create-t3-app` (T3 Stack v7.40) | Next.js, TypeScript, Tailwind, Prisma, tRPC, NextAuth | Rejected — tRPC adds unnecessary complexity for this project, lags Next.js 16 |

### Selected Starter: create-next-app (Next.js 16)

**Rationale for Selection:**
Vanilla Next.js 16 provides the strongest foundation for a commerce platform. It ships with stable Turbopack, React Compiler, and mature App Router. Choosing individual tools for ORM, auth, and database gives us the best fit for each concern rather than accepting a bundled opinion.

**Initialization Command:**

```bash
npx create-next-app@latest sherrylenegauci --typescript --tailwind --eslint --app --src-dir --turbopack
```

**Architectural Decisions Provided by Starter:**

**Language & Runtime:**
TypeScript with strict mode, React 19.2 via Next.js 16, React Compiler (automatic memoisation)

**Styling Solution:**
Tailwind CSS (utility-first, mobile-first responsive design)

**Build Tooling:**
Turbopack (stable) for dev and build, automatic code splitting, image optimisation via next/image

**Code Organization:**
App Router with `src/` directory, file-based routing, React Server Components by default

**Development Experience:**
Hot module replacement via Turbopack, TypeScript type checking, ESLint for code quality

**Additional Stack Selections (added post-scaffold):**

| Concern | Selection | Rationale |
|---|---|---|
| ORM | Drizzle ORM | Lightweight, SQL-like TypeScript API, excellent PostgreSQL support, small bundle |
| Database | PostgreSQL via Neon or Supabase | Managed serverless PostgreSQL, free tier for MVP, scales with demand |
| Authentication | Auth.js v5 | Free, self-hosted, native Next.js integration, no vendor lock-in |
| Testing | Vitest + Playwright | Fast unit tests + cross-browser E2E with accessibility testing |
| Deployment | Vercel | Zero-config Next.js hosting, preview deploys, CDN edge network |

**Note:** Project initialisation using this command should be the first implementation story.

## Core Architectural Decisions

### Decision Priority Analysis

**Critical Decisions (Block Implementation):**
- Data modelling with Drizzle ORM + PostgreSQL (split by domain)
- Auth.js v5 with JWT + Argon2id password hashing
- Next.js Server Actions + Route Handlers for API layer
- Middleware-based RBAC (user/admin)

**Important Decisions (Shape Architecture):**
- Upstash Redis for caching, rate limiting, and token revocation
- Zustand for client state management
- shadcn/ui component library for accessible UI
- OpenAPI/Swagger documentation for Route Handlers
- GitHub Actions CI/CD pipeline with quality gates

**Deferred Decisions (Post-MVP):**
- Social login providers (Phase 2)
- Redis-based session revocation blocklist (Auth.js v5 JWT has no server-side revocation; implement if instant session invalidation is needed)
- Separate refresh token rotation (Auth.js v5 does not support this natively; current 30-min JWT with sliding expiry is sufficient for MVP)
- Migration from Vercel to Railway (if costs grow)

### Data Architecture

| Decision | Choice | Version | Rationale |
|---|---|---|---|
| Database | PostgreSQL via Neon or Supabase | Managed serverless | Free tier for MVP, scales with demand, serverless-friendly |
| ORM | Drizzle ORM | Latest stable | SQL-like TypeScript API, small bundle, excellent PostgreSQL support |
| Schema organisation | Split by domain | — | `schema/products.ts`, `schema/orders.ts`, `schema/users.ts` etc. Maps to capability areas |
| Data validation | Zod | Latest stable | Shared schemas between API validation and form validation |
| Caching — static content | Next.js cacheLife/cacheTag | Built-in (v16) | Product pages, mood collections, pairing pages |
| Caching — dynamic data | Upstash Redis | Serverless | Stock levels, cart state, rate limiting, token blocklist |
| Migrations | drizzle-kit | Built-in | CI-automated, run before deploy in GitHub Actions |

### Authentication & Security

| Decision | Choice | Rationale |
|---|---|---|
| Auth framework | Auth.js v5 | Free, self-hosted, native Next.js integration |
| Auth providers (MVP) | Email/password only | Social login deferred to Phase 2 |
| Session strategy | JWT (Auth.js v5 built-in) | 30-minute session maxAge; Auth.js v5 does not support separate refresh token rotation — single JWT with sliding expiry |
| Token revocation | Not implemented (MVP) | Auth.js v5 JWT strategy has no server-side revocation; session expires naturally. Redis blocklist deferred to Phase 2 if needed |
| Password hashing | Argon2id | Memory-hard, resists GPU attacks, current best practice |
| Authorization | Middleware-based RBAC | Two roles (user/admin), centralised in Next.js middleware |
| Data encryption | PII encrypted at rest (NFR13) | Handled at database layer |
| Rate limiting | @upstash/ratelimit | Login attempts, contact form, API abuse prevention |

### API & Communication Patterns

| Decision | Choice | Rationale |
|---|---|---|
| API pattern | Next.js Server Actions + Route Handlers | Server Actions for mutations, Route Handlers for REST endpoints. Native, collocated, no separate server |
| API documentation | OpenAPI/Swagger | Clear API surface for development and AI agent consistency |
| Error handling | Standard error shape | `{ success, data?, error?: { code, message } }` — predictable frontend contract |
| Rate limiting | @upstash/ratelimit via Upstash Redis | Per-route limits on sensitive endpoints |

### Frontend Architecture

| Decision | Choice | Rationale |
|---|---|---|
| State management | Zustand | Lightweight (~1KB), clean cart/UI state, avoids prop drilling |
| Component library | shadcn/ui (Radix UI + Tailwind) | Accessible by default (WCAG 2.1 AA), own the code, Tailwind-native |
| Form handling | React Hook Form + Zod | Shared Zod schemas with API validation layer |
| Image handling | next/image | Built-in optimisation, lazy loading, responsive sizing, <200KB enforcement |
| Rendering | React Server Components (default) + Client Components where needed | Server-first for SEO and performance, client for interactivity |

### Infrastructure & Deployment

| Decision | Choice | Rationale |
|---|---|---|
| Hosting | Vercel | Zero-config Next.js, preview deploys, CDN edge network |
| CI/CD | GitHub Actions + Vercel | GitHub Actions for quality gates (lint, test, type-check), Vercel for deploy |
| Environment config | .env.local + Vercel dashboard | Standard pattern, dev/preview/production separation |
| Monitoring | Vercel Analytics + Sentry | Vercel for performance, Sentry for error tracking and alerting (NFR23) |
| Database migrations | drizzle-kit via CI | Automated in GitHub Actions pipeline before deploy |

### Decision Impact Analysis

**Implementation Sequence:**
1. Project scaffold (create-next-app) + repository setup
2. Database setup (Neon/Supabase PostgreSQL) + Drizzle ORM configuration
3. Auth.js v5 + middleware RBAC
4. Upstash Redis setup (caching, rate limiting)
5. shadcn/ui component library initialisation
6. CI/CD pipeline (GitHub Actions)
7. Sentry integration
8. Feature development begins

**Cross-Component Dependencies:**
- Auth.js depends on PostgreSQL (user storage) and Drizzle (adapter)
- Rate limiting depends on Upstash Redis
- Token revocation depends on Upstash Redis
- Form validation (React Hook Form + Zod) shares schemas with API validation (Zod)
- OpenAPI docs generated from Route Handler definitions
- CI pipeline runs Vitest + Playwright + ESLint + type-check before Vercel deploy
- Database migrations run in CI before application deploy

## Implementation Patterns & Consistency Rules

### Pattern Categories Defined

**Critical Conflict Points Identified:** 5 categories where AI agents could make different choices — naming, structure, format, communication, and process patterns.

### Naming Patterns

**Database Naming Conventions:**
- Tables: `snake_case`, plural (`users`, `coffee_products`, `vinyl_records`, `mood_pairings`)
- Columns: `snake_case` (`user_id`, `created_at`, `roast_profile`)
- Foreign keys: `{referenced_table_singular}_id` (`user_id`, `mood_id`)
- Indexes: `idx_{table}_{column}` (`idx_users_email`)
- Enums: `snake_case` (`order_status`, `subscription_plan`)

**API Naming Conventions:**
- Route Handlers: `/api/{resource}` plural (`/api/products`, `/api/orders`, `/api/moods`)
- Query parameters: `camelCase` (`?sortBy=price&categoryId=3`)
- JSON response fields: `camelCase` (matches TypeScript conventions)
- HTTP methods: GET for reads, POST for creates, PATCH for updates, DELETE for deletes

**Code Naming Conventions:**
- Components: `PascalCase` files and exports (`ProductCard.tsx`, `MoodCollection.tsx`)
- Non-component files: `kebab-case` (`use-cart.ts`, `stock-validation.ts`)
- Functions/variables: `camelCase` (`getUserOrders`, `cartItems`)
- Constants: `UPPER_SNAKE_CASE` (`MAX_CART_ITEMS`, `SESSION_TIMEOUT_MS`)
- Zod schemas: `camelCase` with `Schema` suffix (`createProductSchema`, `loginSchema`)
- Drizzle schema files: by domain (`src/db/schema/products.ts`, `src/db/schema/orders.ts`)
- Types/interfaces: `PascalCase` (`Product`, `OrderItem`, `MoodPairing`)
- Server Actions: `{verb}{Resource}` (`createProduct`, `updateOrder`, `deletePairing`)

### Structure Patterns

**Project Organisation:**
- Feature-based under App Router — feature-specific components co-located in route directories
- Shared/reusable UI components in `src/components/ui/` (shadcn/ui managed)
- Shared non-UI components in `src/components/shared/`
- Business logic in `src/lib/services/`
- Database config and schemas in `src/lib/db/`
- Auth config in `src/lib/auth/`
- Zod validators in `src/lib/validators/`
- Server Actions in `src/app/actions/` grouped by domain
- Zustand stores in `src/stores/`

**Test Location:**
- Unit/integration tests: co-located (`ProductCard.test.tsx` next to `ProductCard.tsx`)
- E2E tests: `e2e/` at project root
- Test utilities: `src/test/` for shared fixtures, mocks, helpers

**Static Assets:**
- Images: `public/images/` (static), Neon/Supabase storage for user-uploaded product images
- Fonts: `src/app/fonts/` (Next.js font optimisation)

### Format Patterns

**API Response Formats:**

```typescript
// Success response
{ success: true, data: T }

// Error response
{ success: false, error: { code: string, message: string } }

// Paginated response
{ success: true, data: T[], pagination: { page: number, pageSize: number, total: number } }
```

**Standard Error Codes:**
- `VALIDATION_ERROR` — input validation failed
- `NOT_FOUND` — resource does not exist
- `UNAUTHORIZED` — not authenticated
- `FORBIDDEN` — authenticated but insufficient permissions
- `CONFLICT` — resource state conflict (e.g. out of stock)
- `INTERNAL_ERROR` — unexpected server error

**Data Exchange Formats:**
- Dates: ISO 8601 strings in JSON (`"2026-03-07T10:30:00Z"`), formatted for display in UI layer only
- Currency: Integer pence (e.g. `1299` for £12.99), formatted for display in UI layer only
- Null handling: explicit `null` for absent values, never `undefined` in API responses
- IDs: UUIDs as strings

### Communication Patterns

**Zustand Store Patterns:**
- One store per domain: `useCartStore`, `useUIStore`
- Actions named as verbs: `addItem`, `removeItem`, `setFilter`
- Immutable update patterns (Zustand handles this via Immer-free API)
- Selectors for derived state: `useCartStore(state => state.totalItems)`

**Server Action Patterns:**
- Always return `{ success, data?, error? }` — never throw to client
- Validate input with Zod before processing
- Revalidate cache tags after mutations (`revalidateTag`)
- Group by domain in `src/app/actions/` (`products.ts`, `orders.ts`, `auth.ts`)

### Process Patterns

**Error Handling:**
- Server Actions return standard error shape — never throw to client
- React Error Boundaries for unexpected client errors
- `src/components/shared/ErrorFallback.tsx` as standard error UI
- Sentry captures all errors server-side and client-side
- User sees friendly message only, never stack traces (NFR25)

**Loading State Patterns:**
- Route-level: Next.js `loading.tsx` files
- Component-level: React Suspense boundaries
- Content placeholders: shadcn/ui Skeleton components
- No custom spinner patterns — use framework conventions

**Logging:**
- Server-side: structured JSON logs (`{ level, message, context, timestamp }`)
- Client-side: Sentry for errors only, no `console.log` in production
- Log levels: `error`, `warn`, `info`, `debug`

### Enforcement Guidelines

**All AI Agents MUST:**
- Follow naming conventions exactly as specified — no variations
- Use the standard API response format for all Route Handlers and Server Actions
- Co-locate tests with source files, E2E tests in `e2e/`
- Use Zod for all input validation at API boundaries
- Return structured errors, never throw unhandled exceptions to the client
- Use `camelCase` in TypeScript/JSON, `snake_case` in database schemas
- Store currency as integer pence, dates as ISO 8601 strings

**Pattern Enforcement:**
- ESLint rules for code naming conventions
- TypeScript strict mode for type safety
- CI pipeline rejects builds that fail linting or type checks
- Drizzle schema validation ensures database naming compliance

### Pattern Examples

**Good Examples:**

```typescript
// Server Action — correct pattern
export async function createProduct(input: unknown) {
  const parsed = createProductSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: { code: "VALIDATION_ERROR", message: parsed.error.message } };
  }
  const product = await db.insert(products).values(parsed.data).returning();
  revalidateTag("products");
  return { success: true, data: product };
}
```

**Anti-Patterns:**

```typescript
// WRONG — throwing to client
export async function createProduct(input: any) {
  throw new Error("Validation failed"); // Never throw to client
}

// WRONG — inconsistent response shape
export async function getProduct(id: string) {
  return await db.query.products.findFirst({ where: eq(products.id, id) }); // Must wrap in { success, data }
}

// WRONG — naming violations
const UserData = getUserdata(); // camelCase function, PascalCase variable
```

## Project Structure & Boundaries

### Complete Project Directory Structure

```
sherrylenegauci/
├── .github/
│   └── workflows/
│       └── ci.yml                          # GitHub Actions: lint, type-check, test, migrate
├── e2e/
│   ├── auth.spec.ts                        # E2E: registration, login, logout
│   ├── cart-checkout.spec.ts               # E2E: add to cart, checkout flow
│   ├── pairings.spec.ts                    # E2E: mood browsing, pairing discovery
│   ├── products.spec.ts                    # E2E: product catalogue browsing
│   ├── subscriptions.spec.ts               # E2E: subscription management
│   └── admin/
│       ├── products.spec.ts                # E2E: admin product CRUD
│       └── pairings.spec.ts                # E2E: admin pairing management
├── public/
│   └── images/                             # Static assets (logo, icons, placeholders)
├── src/
│   ├── app/
│   │   ├── globals.css                     # Tailwind base styles
│   │   ├── layout.tsx                      # Root layout (fonts, providers, analytics)
│   │   ├── loading.tsx                     # Root loading state
│   │   ├── error.tsx                       # Root error boundary
│   │   ├── not-found.tsx                   # 404 page
│   │   ├── page.tsx                        # Homepage (featured moods, pairings)
│   │   │
│   │   ├── (auth)/                         # Auth route group (no layout nesting)
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   ├── register/
│   │   │   │   └── page.tsx
│   │   │   └── reset-password/
│   │   │       └── page.tsx
│   │   │
│   │   ├── moods/                          # FR1, FR5: Mood collections
│   │   │   ├── page.tsx                    # Browse all moods
│   │   │   └── [slug]/
│   │   │       └── page.tsx                # Mood collection with pairings (FR2)
│   │   │
│   │   ├── pairings/
│   │   │   └── [id]/
│   │   │       └── page.tsx                # Individual pairing detail
│   │   │
│   │   ├── products/
│   │   │   ├── coffee/
│   │   │   │   ├── page.tsx                # FR6: Coffee catalogue
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx            # Coffee detail + vinyl pairings (FR3)
│   │   │   └── vinyl/
│   │   │       ├── page.tsx                # FR7: Vinyl catalogue
│   │   │       └── [slug]/
│   │   │           └── page.tsx            # Vinyl detail + coffee pairings (FR4)
│   │   │
│   │   ├── cart/
│   │   │   └── page.tsx                    # FR17, FR18: Cart view
│   │   │
│   │   ├── checkout/
│   │   │   ├── page.tsx                    # FR19: Checkout flow
│   │   │   └── confirmation/
│   │   │       └── page.tsx                # FR20: Order confirmation
│   │   │
│   │   ├── account/                        # Protected: user auth required
│   │   │   ├── layout.tsx                  # Account layout with sidebar nav
│   │   │   ├── page.tsx                    # FR12: Profile
│   │   │   ├── orders/
│   │   │   │   └── page.tsx                # FR13: Order history
│   │   │   ├── subscriptions/
│   │   │   │   └── page.tsx                # FR22-FR25: Subscription management
│   │   │   ├── privacy/
│   │   │   │   └── page.tsx                # FR15, FR16: Data export, account deletion
│   │   │   └── support/
│   │   │       └── page.tsx                # FR36: Contact form
│   │   │
│   │   ├── admin/                          # Protected: admin role required
│   │   │   ├── layout.tsx                  # Admin layout with nav
│   │   │   ├── page.tsx                    # Admin dashboard overview
│   │   │   ├── products/
│   │   │   │   ├── page.tsx                # FR26-FR29: Product list + CRUD
│   │   │   │   ├── new/
│   │   │   │   │   └── page.tsx            # Create product
│   │   │   │   └── [id]/
│   │   │   │       └── edit/
│   │   │   │           └── page.tsx        # Edit product
│   │   │   ├── pairings/
│   │   │   │   ├── page.tsx                # FR30-FR33: Pairing + mood management
│   │   │   │   ├── new/
│   │   │   │   │   └── page.tsx            # Create pairing
│   │   │   │   └── [id]/
│   │   │   │       └── edit/
│   │   │   │           └── page.tsx        # Edit pairing
│   │   │   ├── moods/
│   │   │   │   └── page.tsx                # FR30: Mood category management
│   │   │   └── orders/
│   │   │       └── page.tsx                # FR34, FR35: Order + subscription viewing
│   │   │
│   │   ├── api/                            # Route Handlers
│   │   │   ├── products/
│   │   │   │   └── route.ts                # GET /api/products (search, filter — FR9)
│   │   │   ├── stock/
│   │   │   │   └── [id]/
│   │   │   │       └── route.ts            # GET /api/stock/:id (FR8, FR21)
│   │   │   └── swagger/
│   │   │       └── route.ts                # OpenAPI/Swagger JSON endpoint
│   │   │
│   │   └── actions/                        # Server Actions
│   │       ├── auth.ts                     # register, login, resetPassword
│   │       ├── products.ts                 # createProduct, updateProduct, deleteProduct
│   │       ├── pairings.ts                 # createPairing, updatePairing, deletePairing
│   │       ├── moods.ts                    # createMood, updateMood, deleteMood
│   │       ├── cart.ts                     # addToCart, removeFromCart, updateQuantity
│   │       ├── orders.ts                   # createOrder, getOrderHistory
│   │       ├── subscriptions.ts            # subscribe, pauseSubscription, cancelSubscription
│   │       ├── support.ts                  # submitSupportRequest
│   │       └── account.ts                  # updateProfile, exportData, deleteAccount
│   │
│   ├── components/
│   │   ├── ui/                             # shadcn/ui managed components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── form.tsx
│   │   │   ├── input.tsx
│   │   │   ├── select.tsx
│   │   │   ├── skeleton.tsx
│   │   │   ├── table.tsx
│   │   │   ├── toast.tsx
│   │   │   └── ...                         # Additional shadcn/ui components as needed
│   │   └── shared/
│   │       ├── ErrorFallback.tsx            # Standard error UI
│   │       ├── ProductCard.tsx              # Reusable product display
│   │       ├── PairingCard.tsx              # Reusable pairing display
│   │       ├── MoodBadge.tsx                # Mood category tag
│   │       ├── PriceDisplay.tsx             # Currency formatting (pence → £)
│   │       ├── StockIndicator.tsx           # Stock availability display
│   │       ├── CartButton.tsx               # Add to cart interaction
│   │       ├── Pagination.tsx               # Shared pagination
│   │       ├── SearchBar.tsx                # Product search (FR9)
│   │       ├── CookieConsent.tsx            # GDPR cookie banner
│   │       └── StructuredData.tsx           # schema.org JSON-LD wrapper (FR40)
│   │
│   ├── stores/
│   │   ├── cart-store.ts                   # Cart state (items, quantities, totals)
│   │   └── ui-store.ts                     # UI state (modals, toasts, filters)
│   │
│   ├── lib/
│   │   ├── db/
│   │   │   ├── index.ts                    # Drizzle client initialisation
│   │   │   ├── schema/
│   │   │   │   ├── users.ts                # users, sessions tables
│   │   │   │   ├── products.ts             # coffee_products, vinyl_records tables
│   │   │   │   ├── moods.ts                # moods, mood_pairings tables
│   │   │   │   ├── orders.ts               # orders, order_items tables
│   │   │   │   ├── subscriptions.ts        # subscriptions table
│   │   │   │   └── support.ts              # support_requests table
│   │   │   └── migrations/                 # drizzle-kit generated migrations
│   │   ├── auth/
│   │   │   ├── index.ts                    # Auth.js configuration
│   │   │   └── adapter.ts                  # Drizzle adapter for Auth.js
│   │   ├── redis/
│   │   │   └── index.ts                    # Upstash Redis client
│   │   ├── validators/
│   │   │   ├── auth.ts                     # loginSchema, registerSchema
│   │   │   ├── products.ts                 # createProductSchema, updateProductSchema
│   │   │   ├── pairings.ts                 # createPairingSchema
│   │   │   ├── orders.ts                   # createOrderSchema
│   │   │   └── subscriptions.ts            # subscribeSchema
│   │   ├── services/
│   │   │   ├── payment.ts                  # Payment interface + mock implementation (NFR26)
│   │   │   ├── stock.ts                    # Stock validation logic
│   │   │   └── email.ts                    # Email service interface
│   │   └── utils/
│   │       ├── api-response.ts             # Standard { success, data, error } helpers
│   │       ├── currency.ts                 # Pence <-> display formatting
│   │       └── dates.ts                    # ISO 8601 formatting helpers
│   │
│   ├── test/
│   │   ├── fixtures/                       # Shared test data
│   │   ├── mocks/                          # Service mocks (payment, email)
│   │   └── helpers.ts                      # Test utilities
│   │
│   └── middleware.ts                       # Auth + RBAC middleware (user/admin routes)
│
├── drizzle.config.ts                       # Drizzle Kit configuration
├── next.config.ts                          # Next.js configuration
├── tailwind.config.ts                      # Tailwind configuration
├── tsconfig.json                           # TypeScript configuration
├── vitest.config.ts                        # Vitest configuration
├── playwright.config.ts                    # Playwright configuration
├── components.json                         # shadcn/ui configuration
├── .env.local                              # Local environment variables
├── .env.example                            # Environment variable template
├── .gitignore
├── package.json
└── README.md
```

### Architectural Boundaries

**API Boundaries:**
- Public pages (moods, products, pairings) — Server Components fetch data directly via Drizzle, no API layer needed
- Route Handlers (`/api/*`) — for client-side data needs (stock checks, search/filter, OpenAPI docs)
- Server Actions (`src/app/actions/`) — all mutations go through here, validated with Zod, return standard response shape
- Admin routes — protected by middleware, same Server Actions with admin role check

**Component Boundaries:**
- `src/components/ui/` — shadcn/ui owns this directory, do not manually edit
- `src/components/shared/` — reusable across routes, no route-specific logic
- Route-level components — co-located in route directories, feature-specific

**Data Boundaries:**
- Drizzle schemas in `src/lib/db/schema/` — single source of truth for data model
- Zod validators in `src/lib/validators/` — single source of truth for input validation
- Services in `src/lib/services/` — business logic with interface abstractions (payment, email)
- Redis in `src/lib/redis/` — caching and rate limiting, never accessed directly from components

### Requirements to Structure Mapping

| FR Category | Routes | Actions | Schema | Components |
|---|---|---|---|---|
| Pairing Discovery (FR1-5) | `moods/`, `pairings/` | `pairings.ts`, `moods.ts` | `moods.ts`, `products.ts` | PairingCard, MoodBadge |
| Product Catalogue (FR6-9) | `products/coffee/`, `products/vinyl/` | `products.ts` | `products.ts` | ProductCard, SearchBar, StockIndicator |
| User Accounts (FR10-16) | `(auth)/`, `account/` | `auth.ts`, `account.ts` | `users.ts` | — |
| Shopping & Checkout (FR17-21) | `cart/`, `checkout/` | `cart.ts`, `orders.ts` | `orders.ts` | CartButton, PriceDisplay |
| Subscriptions (FR22-25) | `account/subscriptions/` | `subscriptions.ts` | `subscriptions.ts` | — |
| Admin Products (FR26-29) | `admin/products/` | `products.ts` | `products.ts` | — |
| Admin Pairings (FR30-33) | `admin/pairings/`, `admin/moods/` | `pairings.ts`, `moods.ts` | `moods.ts` | — |
| Admin Orders (FR34-35) | `admin/orders/` | `orders.ts` | `orders.ts` | — |
| Support (FR36-38) | `account/support/` | `support.ts` | `support.ts` | — |
| SEO & Analytics (FR39-41) | All public routes | — | — | StructuredData |

### Cross-Cutting Concerns Mapping

| Concern | Location |
|---|---|
| Authentication | `src/lib/auth/`, `src/middleware.ts`, `src/app/actions/auth.ts` |
| GDPR | `src/components/shared/CookieConsent.tsx`, `src/app/actions/account.ts`, `src/app/account/privacy/` |
| Stock Validation | `src/lib/services/stock.ts`, `src/app/api/stock/`, `src/app/actions/cart.ts` |
| Error Handling | `src/app/error.tsx`, `src/components/shared/ErrorFallback.tsx`, `src/lib/utils/api-response.ts` |
| SEO | `src/components/shared/StructuredData.tsx`, metadata exports in route `page.tsx` files |
| Accessibility | All `src/components/` (shadcn/ui + shared), semantic HTML in all routes |
| Performance | `next.config.ts` (image optimisation), `src/lib/redis/` (caching), Tailwind (minimal CSS) |

### Integration Points

**Internal Communication:**
- Server Components fetch data directly from Drizzle (no API hop for reads)
- Client Components call Server Actions for mutations (validated, returns standard shape)
- Client Components call Route Handlers for dynamic client-side data (stock checks, search)
- Zustand stores manage client-side state (cart, UI) — no server interaction
- Cache invalidation via `revalidateTag` after Server Action mutations

**External Integrations:**
- Payment provider via `src/lib/services/payment.ts` (mocked for MVP, interface for swap)
- Email service via `src/lib/services/email.ts` (order confirmations, support)
- Google Analytics via Next.js Script component in root layout (FR41)
- Sentry SDK for error tracking (client + server)
- Upstash Redis via `@upstash/redis` HTTP client
- Neon/Supabase PostgreSQL via Drizzle connection string

**Data Flow:**
- User request → Next.js middleware (auth/RBAC check) → Server Component/Route Handler
- Server Component → Drizzle query → PostgreSQL → rendered HTML (cached via cacheLife/cacheTag)
- Client mutation → Server Action → Zod validation → Drizzle mutation → revalidateTag → response
- Stock check → Route Handler → Redis cache (or DB fallback) → JSON response
- Cart interaction → Zustand store (client) → Server Action at checkout (server)

## Architecture Validation Results

### Coherence Validation

**Decision Compatibility:**
All technology choices are compatible and well-tested together. Next.js 16 + Drizzle ORM + Auth.js v5 + Upstash Redis + Zustand + shadcn/ui have no version conflicts. Drizzle has an official Auth.js adapter. Upstash works natively with Vercel's edge runtime. shadcn/ui is built for Tailwind + React. No contradictory decisions found.

**Pattern Consistency:**
Naming conventions are consistent across all layers — `snake_case` in database, `camelCase` in TypeScript/JSON, `PascalCase` for components and types. API response shapes standardised. Server Action patterns align with Zod validation and error handling decisions. All patterns support the chosen technology stack.

**Structure Alignment:**
Project structure directly maps to Next.js App Router conventions. Every FR category has a clear home in the directory tree. Boundaries between UI, data access, and business logic are clean and enforceable. Integration points are properly structured.

### Requirements Coverage Validation

**Functional Requirements Coverage (41/41):**

| FR Range | Status | Architectural Support |
|---|---|---|
| FR1-FR5 (Pairing Discovery) | Covered | `moods/`, `pairings/` routes, Drizzle many-to-many schema |
| FR6-FR9 (Product Catalogue) | Covered | `products/` routes, Route Handler for search, Redis stock caching |
| FR10-FR16 (User Accounts) | Covered | Auth.js v5, `(auth)/` and `account/` routes, GDPR in `account/privacy/` |
| FR17-FR21 (Shopping & Checkout) | Covered | `cart/`, `checkout/` routes, Zustand cart store, stock validation |
| FR22-FR25 (Subscriptions) | Covered | `account/subscriptions/` route, dedicated actions and schema |
| FR26-FR29 (Admin Products) | Covered | `admin/products/` CRUD routes, middleware RBAC |
| FR30-FR33 (Admin Pairings) | Covered | `admin/pairings/`, `admin/moods/` routes |
| FR34-FR35 (Admin Orders) | Covered | `admin/orders/` route |
| FR36-FR38 (Support) | Covered | `account/support/` contact form, email service interface |
| FR39-FR41 (SEO & Analytics) | Covered | SSR via App Router, StructuredData component, GA via Script |

**Non-Functional Requirements Coverage (28/28):**

| NFR Range | Status | Architectural Support |
|---|---|---|
| NFR1-NFR6 (Performance) | Covered | Turbopack, cacheLife/cacheTag, next/image, Redis caching, Tailwind |
| NFR7-NFR13 (Security) | Covered | HTTPS (Vercel), Argon2id, JWT 30-min sessions, middleware RBAC, Zod validation, GDPR, cookie consent |
| NFR14-NFR16 (Scalability) | Covered | Vercel auto-scaling, serverless PostgreSQL, Redis, optimised queries |
| NFR17-NFR21 (Accessibility) | Covered | shadcn/ui (Radix primitives), semantic HTML, WCAG 2.1 AA enforcement |
| NFR22-NFR25 (Reliability) | Covered | Vercel uptime, Sentry alerting, managed DB backups, ErrorFallback |
| NFR26-NFR28 (Integration) | Covered | Payment interface abstraction, async GA, graceful degradation |

### Implementation Readiness Validation

**Decision Completeness:**
All critical and important decisions documented with rationale. Technology stack fully specified. Versions to be pinned at scaffold time (latest stable). No ambiguous or missing decisions that would block implementation.

**Structure Completeness:**
Full directory tree with FR annotations. Every file has a stated purpose. No placeholder directories. Integration points mapped between all layers.

**Pattern Completeness:**
All 5 pattern categories (naming, structure, format, communication, process) specified with concrete examples and anti-patterns. Enforcement guidelines documented. AI agents have clear rules to follow.

### Gap Analysis Results

**Critical Gaps:** None

**Important Gaps (non-blocking):**
1. **Database seed data** — add `src/lib/db/seed.ts` for development data (products, moods, pairings). To be created during project scaffold story.
2. **Image upload storage** — product images referenced as "Neon/Supabase storage" but specific provider not finalised. Decide during implementation based on which PostgreSQL provider is chosen.

**Nice-to-Have:**
- OpenAPI schema generation tooling (e.g. `next-swagger-doc` or `zod-to-openapi`) — decide during implementation.

### Architecture Completeness Checklist

**Requirements Analysis**

- [x] Project context thoroughly analysed
- [x] Scale and complexity assessed
- [x] Technical constraints identified
- [x] Cross-cutting concerns mapped

**Architectural Decisions**

- [x] Critical decisions documented with rationale
- [x] Technology stack fully specified
- [x] Integration patterns defined
- [x] Performance considerations addressed

**Implementation Patterns**

- [x] Naming conventions established
- [x] Structure patterns defined
- [x] Communication patterns specified
- [x] Process patterns documented
- [x] Examples and anti-patterns provided

**Project Structure**

- [x] Complete directory structure defined
- [x] Component boundaries established
- [x] Integration points mapped
- [x] Requirements to structure mapping complete

### Architecture Readiness Assessment

**Overall Status:** READY FOR IMPLEMENTATION

**Confidence Level:** High — all 41 FRs and 28 NFRs have clear architectural support, no critical gaps, technology choices are proven and compatible.

**Key Strengths:**
- Clean separation of concerns with clear boundaries
- Every FR mapped to specific files and directories
- Consistent patterns that prevent AI agent implementation conflicts
- Well-understood technology stack with strong community support
- Payment abstraction enables seamless MVP-to-production transition
- Dual caching strategy (Next.js + Redis) covers both static and dynamic needs

**Areas for Future Enhancement:**
- Database seed script (implementation story 1)
- Image storage provider finalisation (implementation story 1)
- OpenAPI tooling selection (during API development)
- Social login providers (Phase 2)
- Redis session blocklist for instant revocation (if needed)

### Architecture-to-Story Traceability

| Architecture Decision | Stories Implementing It |
|---|---|
| **Auth.js v5 + JWT + Argon2id** | 1.1 (scaffold), 1.2 (registration), 1.3 (login/logout), 1.4 (password reset), 1.5 (profile), 1.6 (show/hide password) |
| **Drizzle ORM + PostgreSQL schema** | 1.1 (scaffold + schema), 2.1–2.4 (products), 3.1–3.3 (moods/pairings), 4.1–4.4 (orders), 5.1–5.3 (subscriptions) |
| **Next.js Server Actions for mutations** | 1.2–1.5 (auth actions), 4.1 (cart), 4.2 (checkout), 5.1–5.2 (subscriptions), 6.2 (account deletion) |
| **Zustand client state** | 4.1 (cart store), 8.1 (toast notification store) |
| **shadcn/ui + Tailwind** | All UI stories; 7.5 (accessibility compliance), 8.1–8.8 (UX improvements) |
| **Next.js App Router + SSR** | 2.1–2.4 (product pages), 3.1–3.3 (mood/pairing pages), 8.2 (SEO metadata) |
| **Middleware RBAC** | 1.1 (scaffold), 1.3 (auth middleware), 6.1 (cookie consent) |
| **React Hook Form + Zod validation** | 1.2 (registration), 1.3 (login), 1.4 (password reset), 1.5 (profile), 4.2 (checkout) |
| **GitHub Actions CI/CD** | 7.1 (coverage gate), 7.3 (Lighthouse CI), 7.4 (security scanning), 7.5 (accessibility), 9.1 (integration test CI) |
| **Vitest + Playwright testing** | 7.1–7.2 (coverage), 7.5 (accessibility E2E), 9.1–9.4 (integration tests) |
| **Rate limiting (IP-based, in-memory MVP)** | 1.3 (login), 7.4 (security testing) |
| **GDPR / Privacy** | 6.1 (cookie consent + privacy policy), 6.2 (account deletion) |
| **Stock validation** | 2.4 (stock display), 4.1 (cart add validation), 4.2 (checkout stock check), 9.3 (concurrency tests) |
| **Subscription commerce** | 5.1 (plans + subscribe), 5.2 (manage), 5.3 (status/delivery), 9.3 (atomicity tests) |

### Story-to-Domain-Model Traceability

| Domain Entity | Schema File | Stories Creating/Modifying | Key Relationships |
|---|---|---|---|
| **Users** | `schema/users.ts` | 1.1 (scaffold), 1.2 (registration), 1.4 (password reset), 1.5 (profile), 6.2 (account deletion) | → Orders, Subscriptions, Sessions |
| **Sessions** | `schema/users.ts` | 1.3 (login/logout), 1.4 (password reset invalidation) | → Users |
| **Coffee Products** | `schema/products.ts` | 1.1 (schema), 2.1 (catalogue pages), 2.3 (search/filter), 2.4 (stock display) | → Order Items, Mood Pairings |
| **Vinyl Records** | `schema/products.ts` | 1.1 (schema), 2.2 (catalogue pages), 2.3 (search/filter), 2.4 (stock display) | → Order Items, Mood Pairings |
| **Moods** | `schema/moods.ts` | 3.1 (browse moods), 3.2 (view pairings) | → Mood Pairings |
| **Mood Pairings** | `schema/moods.ts` | 3.1 (mood collections), 3.2 (pairing detail), 3.3 (cross-references) | → Moods, Coffee Products, Vinyl Records |
| **Orders** | `schema/orders.ts` | 4.1 (cart→order), 4.2 (checkout), 4.3 (confirmation), 4.4 (history) | → Users, Order Items |
| **Order Items** | `schema/orders.ts` | 4.1 (add to cart), 4.2 (checkout validation) | → Orders, Coffee Products, Vinyl Records |
| **Subscriptions** | `schema/subscriptions.ts` | 5.1 (subscribe), 5.2 (manage), 5.3 (status/delivery) | → Users |
| **Password Reset Tokens** | `schema/users.ts` | 1.4 (password reset flow) | → Users |

**Decisions spec'd but deferred or adapted during implementation:**

| Spec Decision | Actual Implementation | Reason |
|---|---|---|
| JWT 15-min access + 7-day refresh tokens | Auth.js v5 JWT with 30-min sliding session | Auth.js v5 does not support separate refresh token rotation |
| Upstash Redis for caching/rate limiting | In-memory rate limiter, no Redis | MVP scope; graceful degradation when Redis unavailable |
| Token revocation via Redis blocklist | Not implemented | Auth.js JWT has no server-side revocation mechanism |
| PII encrypted at rest (NFR13) | Standard PostgreSQL storage | Encryption at rest handled by managed DB provider (Neon), not application-level |
| OpenAPI/Swagger documentation | Not implemented | Server Actions don't expose REST endpoints; deferred |
| Admin CRUD routes (FR26-FR35) | Not implemented | Admin surface deferred to Phase 2 |
| Support/contact form (FR36-FR38) | Not implemented | Deferred to Phase 2 |
| Google Analytics (FR41) | Not implemented | Deferred to Phase 2 |

### Implementation Handoff

**AI Agent Guidelines:**
- Follow all architectural decisions exactly as documented
- Use implementation patterns consistently across all components
- Respect project structure and boundaries
- Refer to this document for all architectural questions
- When in doubt, check the naming conventions and pattern examples

**First Implementation Priority:**

```bash
npx create-next-app@latest sherrylenegauci --typescript --tailwind --eslint --app --src-dir --turbopack
```

Then follow the Implementation Sequence defined in Core Architectural Decisions:
1. Project scaffold + repository setup
2. Database setup (Neon/Supabase PostgreSQL) + Drizzle ORM + seed script
3. Auth.js v5 + middleware RBAC
4. Upstash Redis setup
5. shadcn/ui initialisation
6. CI/CD pipeline (GitHub Actions)
7. Sentry integration
8. Feature development begins
