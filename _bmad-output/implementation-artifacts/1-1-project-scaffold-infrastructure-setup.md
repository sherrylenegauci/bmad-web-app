# Story 1.1: Project Scaffold & Infrastructure Setup

Status: ready-for-dev

## Story

As a developer,
I want the project scaffolded with the full tech stack and CI/CD pipeline,
so that all future stories have a solid, consistent foundation to build on.

## Acceptance Criteria

1. **Given** the repository is empty **When** the project is initialised with `npx create-next-app@latest sherrylenegauci --typescript --tailwind --eslint --app --src-dir --turbopack` **Then** the project runs locally with `npm run dev` and displays a default page

2. **Given** the project is scaffolded **When** Drizzle ORM is configured with PostgreSQL (Neon or Supabase) **Then** database connection is established and migrations can run via `drizzle-kit` **And** schema files are organised by domain in `src/lib/db/schema/`

3. **Given** database is connected **When** a seed script is created at `src/lib/db/seed.ts` **Then** running the seed populates development data (sample coffee products, vinyl records, moods, and pairings)

4. **Given** the project is scaffolded **When** Upstash Redis is configured **Then** Redis client connects successfully in `src/lib/redis/`

5. **Given** the project is scaffolded **When** shadcn/ui is initialised with the project's design tokens (warm orange palette, Plus Jakarta Sans/Inter typography, 12px border radius) **Then** Tailwind config reflects the UX design specification colours, fonts, and spacing scale **And** base shadcn/ui components (Button, Card, Input, Skeleton) are available

6. **Given** the project is scaffolded **When** GitHub Actions CI pipeline is configured **Then** pipeline runs lint, type-check, and test on push/PR **And** Vercel deployment is triggered on merge to main

7. **Given** the project is scaffolded **When** Sentry is integrated **Then** errors are captured on both client and server **And** `src/app/error.tsx` and `src/components/shared/ErrorFallback.tsx` display friendly error messages

8. **Given** the project is scaffolded **When** the standard API response helpers are created in `src/lib/utils/api-response.ts` **Then** success, error, and paginated response shapes match the architecture specification

## Tasks / Subtasks

- [ ] Task 1: Project Scaffold (AC: #1)
  - [ ] Run `npx create-next-app@latest sherrylenegauci --typescript --tailwind --eslint --app --src-dir --turbopack`
  - [ ] Verify `npm run dev` runs and displays default page
  - [ ] Remove default Next.js boilerplate content from `src/app/page.tsx`

- [ ] Task 2: Database Setup - Drizzle ORM + PostgreSQL (AC: #2)
  - [ ] Install `drizzle-orm`, `drizzle-kit`, `pg`, `@types/pg`
  - [ ] Create `drizzle.config.ts` at project root
  - [ ] Create `src/lib/db/index.ts` — Drizzle client initialisation
  - [ ] Create domain schema files in `src/lib/db/schema/`:
    - [ ] `users.ts` — `users`, `sessions` tables
    - [ ] `products.ts` — `coffee_products`, `vinyl_records` tables
    - [ ] `moods.ts` — `moods`, `mood_pairings` tables
    - [ ] `orders.ts` — `orders`, `order_items` tables
    - [ ] `subscriptions.ts` — `subscriptions` table
    - [ ] `support.ts` — `support_requests` table
  - [ ] Add `.env.local` and `.env.example` with DATABASE_URL
  - [ ] Run initial migration with `drizzle-kit generate` and `drizzle-kit migrate`

- [ ] Task 3: Seed Script (AC: #3)
  - [ ] Create `src/lib/db/seed.ts` with sample data for all entity types
  - [ ] Include sample coffee products (varied origins, roast profiles, prices in pence)
  - [ ] Include sample vinyl records (varied artists, genres, prices in pence)
  - [ ] Include mood categories ("Slow Morning", "Creative Focus", "Evening Wind Down", "Rainy Sunday", "Weekend Energy")
  - [ ] Include sample pairings linking coffees to vinyls with mood and description
  - [ ] Add `seed` script to `package.json`

- [ ] Task 4: Upstash Redis Setup (AC: #4)
  - [ ] Install `@upstash/redis` and `@upstash/ratelimit`
  - [ ] Create `src/lib/redis/index.ts` — Redis client initialisation
  - [ ] Add UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN to `.env.example`
  - [ ] Verify Redis client connects successfully

- [ ] Task 5: Design System - Tailwind + shadcn/ui (AC: #5)
  - [ ] Configure `tailwind.config.ts` with full UX design tokens (see Design Token Reference below)
  - [ ] Install and configure Google Fonts: Plus Jakarta Sans, Inter, DM Serif Display
  - [ ] Configure fonts in `src/app/layout.tsx` using `next/font`
  - [ ] Initialise shadcn/ui (`npx shadcn@latest init`)
  - [ ] Install base components: Button, Card, Input, Skeleton, Dialog, Form, Select, Toast, Table
  - [ ] Create `src/components/shared/ErrorFallback.tsx`

- [ ] Task 6: CI/CD Pipeline (AC: #6)
  - [ ] Create `.github/workflows/ci.yml`
  - [ ] Configure jobs: lint, type-check, test (Vitest), migrate
  - [ ] Configure Vercel deployment trigger on merge to main
  - [ ] Install and configure Vitest (`vitest.config.ts`)
  - [ ] Install and configure Playwright (`playwright.config.ts`)
  - [ ] Create `e2e/` directory and placeholder test
  - [ ] Create `src/test/` directory with helpers.ts, fixtures/, mocks/

- [ ] Task 7: Sentry Integration (AC: #7)
  - [ ] Install `@sentry/nextjs`
  - [ ] Configure Sentry for client and server
  - [ ] Create `src/app/error.tsx` — root error boundary with friendly message
  - [ ] Create `src/components/shared/ErrorFallback.tsx` — reusable error UI
  - [ ] Add SENTRY_DSN to `.env.example`

- [ ] Task 8: API Response Helpers & Utilities (AC: #8)
  - [ ] Install `zod`
  - [ ] Create `src/lib/utils/api-response.ts` with standard shapes
  - [ ] Create `src/lib/utils/currency.ts` — pence to GBP formatting
  - [ ] Create `src/lib/utils/dates.ts` — ISO 8601 helpers

- [ ] Task 9: Additional Infrastructure
  - [ ] Install `zustand` — create placeholder stores in `src/stores/cart-store.ts` and `src/stores/ui-store.ts`
  - [ ] Create `src/middleware.ts` — placeholder for auth + RBAC middleware
  - [ ] Create `src/app/not-found.tsx` — 404 page
  - [ ] Create `src/app/loading.tsx` — root loading state with Skeleton
  - [ ] Create `.env.example` with all required environment variables

## Dev Notes

### Architecture Compliance — MANDATORY

**Tech Stack (exact versions):**
- Next.js 16 (latest stable), React 19.2, TypeScript strict mode
- Drizzle ORM (latest stable) + PostgreSQL via Neon or Supabase
- Auth.js v5 (NOT installed in this story — Story 1.2)
- Upstash Redis via `@upstash/redis`
- Zustand for client state
- shadcn/ui (Radix UI + Tailwind)
- Vitest + Playwright for testing
- Sentry for error tracking

**Scaffold Command (EXACT — do not modify):**
```bash
npx create-next-app@latest sherrylenegauci --typescript --tailwind --eslint --app --src-dir --turbopack
```

### Naming Conventions — STRICT ENFORCEMENT

**Database:**
- Tables: `snake_case`, plural (`users`, `coffee_products`, `vinyl_records`, `mood_pairings`)
- Columns: `snake_case` (`user_id`, `created_at`, `roast_profile`)
- Foreign keys: `{referenced_table_singular}_id` (`user_id`, `mood_id`)
- Indexes: `idx_{table}_{column}` (`idx_users_email`)
- Enums: `snake_case` (`order_status`, `subscription_plan`)

**TypeScript:**
- Components: `PascalCase` files and exports (`ProductCard.tsx`)
- Non-component files: `kebab-case` (`use-cart.ts`, `stock-validation.ts`)
- Functions/variables: `camelCase` (`getUserOrders`, `cartItems`)
- Constants: `UPPER_SNAKE_CASE` (`MAX_CART_ITEMS`, `SESSION_TIMEOUT_MS`)
- Zod schemas: `camelCase` + `Schema` suffix (`createProductSchema`, `loginSchema`)
- Types/interfaces: `PascalCase` (`Product`, `OrderItem`, `MoodPairing`)
- Server Actions: `{verb}{Resource}` (`createProduct`, `updateOrder`)

**API:**
- Route Handlers: `/api/{resource}` plural (`/api/products`, `/api/orders`)
- Query params: `camelCase` (`?sortBy=price&categoryId=3`)
- JSON fields: `camelCase`
- HTTP methods: GET reads, POST creates, PATCH updates, DELETE deletes

### Data Format Rules

- **Currency:** Integer pence (e.g. `1299` for GBP12.99). Format only in UI layer.
- **Dates:** ISO 8601 strings (`"2026-03-07T10:30:00Z"`). Format only in UI layer.
- **IDs:** UUIDs as strings
- **Null:** Explicit `null` for absent values, never `undefined` in API responses

### API Response Shape — ALL endpoints MUST use

```typescript
// Success
{ success: true, data: T }

// Error
{ success: false, error: { code: string, message: string } }

// Paginated
{ success: true, data: T[], pagination: { page: number, pageSize: number, total: number } }
```

**Standard Error Codes:**
- `VALIDATION_ERROR`, `NOT_FOUND`, `UNAUTHORIZED`, `FORBIDDEN`, `CONFLICT`, `INTERNAL_ERROR`

### Server Action Pattern — EXACT

```typescript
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

**ANTI-PATTERNS — NEVER DO:**
- Never `throw` to client from Server Actions
- Never return raw data without `{ success, data }` wrapper
- Never use `any` type — always validate with Zod

### Design Token Reference — COMPLETE TAILWIND CONFIG

**Colours:**
```
Base:         cream-bg: #FFF8F0, cream-surface: #FFF3E6
Text:         primary: #3D2C1E, secondary: #8B7355
Brand:        accent: #D4722A, accent-hover: #B85E1F, accent-light: #FFE8D6, accent-secondary: #4A2C17
Mood:         morning: #E8A849, focus: #C75D3A, evening: #B54D2E, rainy: #A68B6B, energy: #E07452
Semantic:     success: #6B9E6B, warning: #D4972A, error: #C44D3F, info: #6B7B8D
```

**Typography:**
```
Headings:     Plus Jakarta Sans (600 for h1/h2, 500 for h3/h4)
Body:         Inter or DM Sans (400 body, 500 emphasis)
Editorial:    DM Serif Display (hero moments, mood names, pairing descriptions)
```

**Type Scale:**
```
h1: 2rem/32px weight 600, line-height 1.2-1.3
h2: 1.5rem/24px weight 600, line-height 1.2-1.3
h3: 1.25rem/20px weight 500, line-height 1.2-1.3
body: 1rem/16px weight 400, line-height 1.6
small: 0.875rem/14px weight 400, line-height 1.4
caption: 0.75rem/12px weight 500, line-height 1.4
```

**Spacing (8px base):**
```
xs: 4px, sm: 8px, md: 16px, lg: 24px, xl: 32px, 2xl: 48px, 3xl: 64px
```

**Border Radius:**
```
Cards/containers: 12px, Buttons: 8px, Inputs: 8px, Avatars: full circle
NO sharp corners anywhere in user-facing UI
```

**Shadows (warm-toned, using rgba(61,44,30,...)):**
```
subtle: 0 1px 3px rgba(61, 44, 30, 0.1)
elevated: 0 4px 12px rgba(61, 44, 30, 0.15)
deep: 0 8px 24px rgba(61, 44, 30, 0.2)
```

**Breakpoints (Tailwind standard, mobile-first):**
```
sm: 640px, md: 768px, lg: 1024px, xl: 1280px
```

**Layout:**
```
Max content width: 1200px centred
Grid: 12 columns, 24px gutters
Container padding: mobile 16px, tablet 24px, desktop 32px
Card gap: min 24px
Product grids: 1 col mobile, 2 col md, 3 col lg
```

**Animations (respect prefers-reduced-motion):**
```
Transitions: 200ms (fast), 300ms (default)
Card hover: translateY(-4px) + shadow deepen
Button: 0.2s ease on hover/active
Modal: slide-in-right (cart), fade-in (confirmations)
Toast: slide-in top-right (desktop), bottom (mobile)
```

### Project Structure — EXACT

```
sherrylenegauci/
+-- .github/workflows/ci.yml
+-- e2e/                              (Playwright E2E tests)
+-- public/images/                    (static assets)
+-- src/
|   +-- app/
|   |   +-- globals.css               (Tailwind base styles)
|   |   +-- layout.tsx                (root layout: fonts, providers)
|   |   +-- loading.tsx               (root loading state)
|   |   +-- error.tsx                 (root error boundary)
|   |   +-- not-found.tsx             (404 page)
|   |   +-- page.tsx                  (homepage placeholder)
|   +-- components/
|   |   +-- ui/                       (shadcn/ui managed - DO NOT manually edit)
|   |   +-- shared/
|   |       +-- ErrorFallback.tsx     (reusable error UI)
|   +-- stores/
|   |   +-- cart-store.ts            (placeholder)
|   |   +-- ui-store.ts             (placeholder)
|   +-- lib/
|   |   +-- db/
|   |   |   +-- index.ts             (Drizzle client)
|   |   |   +-- seed.ts              (dev seed data)
|   |   |   +-- schema/
|   |   |   |   +-- users.ts
|   |   |   |   +-- products.ts
|   |   |   |   +-- moods.ts
|   |   |   |   +-- orders.ts
|   |   |   |   +-- subscriptions.ts
|   |   |   |   +-- support.ts
|   |   |   +-- migrations/
|   |   +-- redis/
|   |   |   +-- index.ts             (Upstash Redis client)
|   |   +-- validators/              (Zod schemas - created as needed)
|   |   +-- services/                (business logic - created as needed)
|   |   +-- utils/
|   |       +-- api-response.ts      (standard response helpers)
|   |       +-- currency.ts          (pence to GBP formatting)
|   |       +-- dates.ts             (ISO 8601 helpers)
|   +-- test/
|   |   +-- fixtures/
|   |   +-- mocks/
|   |   +-- helpers.ts
|   +-- middleware.ts                 (placeholder for auth + RBAC)
+-- drizzle.config.ts
+-- next.config.ts
+-- tailwind.config.ts
+-- tsconfig.json
+-- vitest.config.ts
+-- playwright.config.ts
+-- components.json                   (shadcn/ui config)
+-- .env.local
+-- .env.example
```

### Environment Variables (.env.example)

```
# Database
DATABASE_URL=

# Upstash Redis
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=

# Auth.js (Story 1.2 - placeholder)
AUTH_SECRET=

# Sentry
SENTRY_DSN=
NEXT_PUBLIC_SENTRY_DSN=

# Google Analytics (future)
NEXT_PUBLIC_GA_MEASUREMENT_ID=
```

### Database Schema Design Notes

**Key relationships:**
- `mood_pairings` is a many-to-many join table linking `coffee_products`, `vinyl_records`, and `moods`
- Each pairing has a `description` field (the sensory storytelling text)
- `orders` -> `order_items` is one-to-many
- `subscriptions` references `users` and a coffee product/plan
- All tables have `id` (UUID), `created_at`, `updated_at`

**Seed data guidelines:**
- 5-8 coffee products with varied origins, roast profiles, tasting notes
- 5-8 vinyl records with varied artists, genres
- 5 mood categories (Slow Morning, Creative Focus, Evening Wind Down, Rainy Sunday, Weekend Energy)
- 8-12 pairings across moods with evocative descriptions
- Prices in pence (e.g. `1299` for GBP12.99)
- Stock levels: mix of in-stock, low-stock, and out-of-stock for testing

### Testing Requirements

- **Unit tests:** Co-located with source files (e.g. `api-response.test.ts` next to `api-response.ts`)
- **E2E tests:** In `e2e/` directory at project root
- **Test utilities:** In `src/test/` for shared fixtures, mocks, helpers
- **For this story:** Verify scaffold runs, DB connects, seed populates, Redis connects, CI passes
- **Framework:** Vitest for unit/integration, Playwright for E2E

### What This Story Does NOT Include

- Auth.js setup (Story 1.2)
- Any user-facing pages beyond placeholder homepage
- Any API routes or Server Actions beyond the utility helpers
- React Hook Form setup (created per-story as needed)
- OpenAPI/Swagger setup (created when Route Handlers are built)
- Image upload storage (decided during implementation)

### References

- [Source: architecture.md#Starter Template Evaluation]
- [Source: architecture.md#Core Architectural Decisions]
- [Source: architecture.md#Implementation Patterns & Consistency Rules]
- [Source: architecture.md#Project Structure & Boundaries]
- [Source: ux-design-specification.md#Design System Foundation]
- [Source: ux-design-specification.md#Visual Design Foundation]
- [Source: epics.md#Epic 1: Project Foundation & User Accounts]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
