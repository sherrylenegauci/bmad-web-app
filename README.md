# Brew Mood & Discs (BMAD)

A curated e-commerce web app pairing specialty coffee with vinyl records, organised by mood. Built with Next.js 16, PostgreSQL, and Drizzle ORM.

## Features

- **Coffee & Vinyl Catalogue** — Browse, search, and filter specialty coffee and vinyl records with stock availability
- **Mood Pairings** — Curated coffee + vinyl pairings organised by mood (Slow Morning, Creative Focus, Evening Wind Down, etc.)
- **Cart & Checkout** — Full shopping cart with guest checkout and mocked payment processing
- **Order History** — View past orders with details
- **Subscriptions** — Subscribe to coffee plans, manage/pause/cancel subscriptions
- **Authentication** — Registration, login/logout, password reset via Auth.js v5
- **Privacy & GDPR** — Cookie consent banner, privacy policy, account deletion
- **Accessibility** — Skip-to-content link, breadcrumbs, WCAG AA colour contrast, axe-core tested

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript |
| Database | PostgreSQL 16 + Drizzle ORM |
| Auth | Auth.js v5 (next-auth) |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui + Base UI |
| Forms | react-hook-form + Zod |
| State | Zustand (cart store) |
| Testing | Vitest (unit/integration) + Playwright (E2E) |
| CI/CD | GitHub Actions (6 jobs: security, lint, type-check, test, e2e, lighthouse) |
| Monitoring | Sentry |

## Getting Started

### Prerequisites

- Node.js 20+
- Docker (for PostgreSQL)

### Setup

```bash
# Install dependencies
npm install

# Start the database
docker compose up -d

# Copy environment template and configure
cp .env.example .env.local
# Edit .env.local with your DATABASE_URL, AUTH_SECRET, etc.

# Run migrations
npm run db:migrate

# Seed demo data
export $(grep -v '^#' .env.local | xargs) && npx tsx src/lib/db/seed.ts

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Database Setup

The app uses PostgreSQL 16. The quickest way to get a local database running:

```bash
# Start PostgreSQL via Docker
docker compose up -d

# Default connection string (update in .env.local):
# DATABASE_URL=postgresql://postgres:postgres@localhost:5432/sherrylenegauci
```

**Environment variables** (`.env.local`):

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `AUTH_SECRET` | Random secret for Auth.js session encryption |
| `AUTH_TRUST_HOST` | Set to `true` for local development |

**Migrations**: Always use `npm run db:generate` to create migration files from schema changes, then `npm run db:migrate` to apply. Never create migration SQL files manually.

**Seeding**: The seed script doesn't auto-load `.env.local`, so run it with:
```bash
export $(grep -v '^#' .env.local | xargs) && npx tsx src/lib/db/seed.ts
```

### Integration Test Database

Integration tests use a **separate database** to avoid wiping development data. The `test:integration` script automatically appends `_test` to your `DATABASE_URL`.

```bash
# Create the test database (one-time setup)
createdb sherrylenegauci_test
# Or via psql:
# psql -c "CREATE DATABASE sherrylenegauci_test;"

# Run migrations on the test database
export $(grep -v '^#' .env.local | xargs) && export DATABASE_URL="${DATABASE_URL}_test" && npm run db:migrate

# Run integration tests
npm run test:integration
```

In CI, the integration job provisions its own PostgreSQL service container — no manual setup needed.

### Demo Accounts

| Email | Password |
|-------|----------|
| `demo@example.com` | `Password1!` |
| `customer@example.com` | `Password1!` |

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run type-check` | TypeScript type checking |
| `npm run test` | Run unit tests |
| `npm run test:coverage` | Unit tests with coverage report |
| `npm run test:integration` | Integration tests (uses separate test DB) |
| `npm run test:e2e` | Playwright E2E tests |
| `npm run seed` | Seed database with demo data |
| `npm run db:migrate` | Run database migrations |
| `npm run db:generate` | Generate migration files |

## Project Structure

```
src/
├── app/              # Next.js App Router pages and API routes
│   ├── (auth)/       # Login, register, password reset
│   ├── account/      # User profile and order history
│   ├── cart/         # Shopping cart
│   ├── checkout/     # Checkout flow and confirmation
│   ├── moods/        # Mood collections and pairings
│   ├── products/     # Coffee and vinyl catalogues
│   └── actions/      # Server actions (auth, orders, subscriptions)
├── components/       # React components
│   ├── ui/           # shadcn/ui primitives
│   ├── shared/       # Shared components (navigation, footer, etc.)
│   └── ...           # Feature-specific components
├── lib/              # Utilities, DB, auth, queries, validators
├── stores/           # Zustand stores
└── test/             # Integration test suites
e2e/                  # Playwright E2E specs
```

## Testing

- **607+ unit tests** across 66 test files (94% statement coverage)
- **47 integration tests** against real PostgreSQL (checkout, auth, concurrency, queries)
- **220+ E2E tests** across 24 spec files (auth flows, products, cart, checkout, accessibility, security)
- **Lighthouse CI** for performance, accessibility, best practices, and SEO

## Methodology

Built entirely using the **BMAD (Business Method for AI Development)** workflow system with Claude Code (Claude Opus 4.6). See `_bmad-output/implementation-artifacts/ai-agent-audit.md` for the full audit.
