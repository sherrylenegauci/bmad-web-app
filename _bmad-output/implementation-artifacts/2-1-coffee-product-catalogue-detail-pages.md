# Story 2.1: Coffee Product Catalogue & Detail Pages

Status: done

## Story

As a visitor,
I want to browse coffee products and view their full details,
so that I can discover coffees I'd like to buy.

## Acceptance Criteria

1. **Given** I navigate to the coffee catalogue page **When** the page loads **Then** I see a responsive grid of coffee ProductCards showing name, image placeholder, roast profile, origin, and price formatted in GBP **And** skeleton placeholders display while content loads

2. **Given** I am on the coffee catalogue page **When** I click on a coffee ProductCard **Then** I am taken to the coffee detail page via slug-based URL (`/products/coffee/[slug]`)

3. **Given** I am on a coffee detail page **When** the page loads **Then** I see the full product details: name, origin, roast profile, tasting notes, description, price in GBP, stock status, and product image placeholder

4. **Given** I am browsing on a mobile device **When** I view the catalogue or detail page **Then** the layout is responsive and mobile-first with proper spacing and readable typography

5. **Given** I am using a screen reader **When** I browse coffee products **Then** all product images have descriptive alt text and all interactive elements are keyboard navigable

6. **Given** a coffee product is out of stock **When** I view the catalogue or detail page **Then** I see a clear "Out of Stock" indicator (text + icon, not colour alone)

## Tasks / Subtasks

- [x] Task 1: ProductCard Component (AC: #1, #4, #5)
  - [x]Create `src/components/shared/ProductCard.tsx` (Server Component)
  - [x]Props: `product` object with name, slug, origin, roast_profile, price, stock_level, image_url, type ('coffee' | 'vinyl')
  - [x]Display: image area (gradient placeholder), name, origin + roast_profile, formatted price via `formatPenceToPounds`
  - [x]Stock indicator: "Out of Stock" badge when stock_level === 0, "Only X left" when stock_level <= 5
  - [x]Link wraps entire card → `/products/coffee/${slug}` or `/products/vinyl/${slug}` based on type
  - [x]Hover state: lift + shadow (`shadow-elevated` from design tokens)
  - [x]Responsive: full width on mobile, grid item on desktop
  - [x]Accessibility: descriptive alt text on image, keyboard focusable link
  - [x]Unit test: `src/components/shared/ProductCard.test.tsx`

- [x] Task 2: ProductCardSkeleton Component (AC: #1)
  - [x]Create `src/components/shared/ProductCardSkeleton.tsx`
  - [x]Uses shadcn Skeleton component matching ProductCard dimensions
  - [x]Renders in a grid to match catalogue layout

- [x] Task 3: Coffee Catalogue Page (AC: #1, #4, #5)
  - [x]Create `src/app/products/coffee/page.tsx` (Server Component)
  - [x]Fetch all coffee products from DB via Drizzle: `db.select().from(coffee_products).orderBy(coffee_products.name)`
  - [x]Render responsive grid of ProductCard components
  - [x]Page title: "Coffee Collection" with editorial font
  - [x]Subtitle describing the collection
  - [x]Empty state if no products exist
  - [x]SEO metadata: title, description via `export const metadata`
  - [x]Add `loading.tsx` that renders ProductCardSkeleton grid

- [x] Task 4: Coffee Detail Page (AC: #2, #3, #4, #5, #6)
  - [x]Create `src/app/products/coffee/[slug]/page.tsx` (Server Component)
  - [x]Fetch single coffee by slug: `db.select().from(coffee_products).where(eq(coffee_products.slug, params.slug))`
  - [x]Return `notFound()` if product doesn't exist
  - [x]Display: name (h1, font-sans), origin, roast profile, tasting notes, full description, price via `formatPenceToPounds`
  - [x]Image area with gradient placeholder
  - [x]Stock status: "In Stock" (green), "Only X left" (amber, when <= 5), "Out of Stock" (red badge)
  - [x]Back link to catalogue: "← Back to Coffee Collection"
  - [x]Dynamic SEO metadata via `generateMetadata` function
  - [x]Add `loading.tsx` with skeleton layout matching detail page structure

- [x] Task 5: PriceDisplay Component (AC: #1, #3)
  - [x]Create `src/components/shared/PriceDisplay.tsx`
  - [x]Props: `pence: number`, optional `className`
  - [x]Uses `formatPenceToPounds` from `src/lib/utils/currency.ts`
  - [x]Renders with `font-semibold` styling
  - [x]Unit test: `src/components/shared/PriceDisplay.test.tsx`

- [x] Task 6: StockIndicator Component (AC: #6)
  - [x]Create `src/components/shared/StockIndicator.tsx`
  - [x]Props: `stockLevel: number`
  - [x]States: "In Stock" (green text + icon), "Only X left" (amber text + icon, when 1-5), "Out of Stock" (red text + icon)
  - [x]Uses Lucide icons (e.g. `Check`, `AlertTriangle`, `XCircle`) — already installed
  - [x]Stock communicated via text + icon, not colour alone (accessibility)
  - [x]Unit test: `src/components/shared/StockIndicator.test.tsx`

- [x] Task 7: Homepage Navigation Link (AC: #1)
  - [x]Update `src/app/page.tsx` to add "Browse Coffee" link → `/products/coffee`
  - [x]Consistent with existing homepage link styling

- [x] Task 8: Tests (AC: #1–#6)
  - [x]Unit tests for ProductCard, PriceDisplay, StockIndicator components
  - [x]E2E test: `e2e/products-coffee.spec.ts`
    - [x]Catalogue page loads with product grid
    - [x]Product cards display name, origin, roast, price
    - [x]Clicking a card navigates to detail page (`/products/coffee/[slug]`)
    - [x]Detail page displays full product information
    - [x]Back link returns to catalogue
    - [x]Invalid slug shows 404 page
    - [x]Page is keyboard navigable

## Dev Notes

### Route Structure — From Architecture Doc

```
src/app/products/
├── coffee/
│   ├── page.tsx          # Coffee catalogue (this story)
│   ├── loading.tsx       # Catalogue skeleton
│   └── [slug]/
│       ├── page.tsx      # Coffee detail (this story)
│       └── loading.tsx   # Detail skeleton
```

These are PUBLIC routes — no auth required. Middleware already excludes product pages from auth checks.

### Data Fetching Pattern — Server Components Direct

Architecture mandates: "Public pages (moods, products, pairings) — Server Components fetch data directly via Drizzle, no API layer needed."

```typescript
// Catalogue page — direct Drizzle query in Server Component
import { db } from "@/lib/db"
import { coffee_products } from "@/lib/db/schema/products"

export default async function CoffeeCataloguePage() {
  const products = await db.select().from(coffee_products).orderBy(coffee_products.name)
  // render grid...
}
```

```typescript
// Detail page — fetch by slug
import { eq } from "drizzle-orm"
import { notFound } from "next/navigation"

export default async function CoffeeDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [product] = await db.select().from(coffee_products).where(eq(coffee_products.slug, slug))
  if (!product) notFound()
  // render detail...
}
```

**Important — Next.js 16 params:** The `params` prop is a `Promise` in Next.js 16 App Router. Must `await params` before accessing properties.

### Database Schema — coffee_products Table

```
id           UUID (PK, auto-generated)
name         varchar(255)
slug         varchar(255, unique, indexed)
origin       varchar(255)
roast_profile varchar(100)  — "Light", "Medium", "Dark", "Medium-Light", "Medium-Dark", "Light-Medium"
tasting_notes text
description  text
price        integer (pence — use formatPenceToPounds for display)
stock_level  integer (default 0)
image_url    text (nullable — use gradient placeholder when null)
created_at   timestamp with timezone
updated_at   timestamp with timezone
```

8 products seeded: Ethiopian Yirgacheffe, Colombian Supremo, Sumatra Mandheling, Kenyan AA, Guatemala Antigua, Brazilian Santos, Costa Rica Tarrazu (stock: 0 — out of stock), Rwanda Bourbon.

### Currency — Integer Pence

Price stored as integer pence (e.g. `1499` = £14.99). Use existing utility:
```typescript
import { formatPenceToPounds } from "@/lib/utils/currency"
formatPenceToPounds(1499) // "£14.99"
```

### Image Strategy — Gradient Placeholders for MVP

Per UX spec: "Product image area (gradient placeholder for MVP, real photography when available)" and "Gradient placeholder in the mood accent colour, replaced by image on load."

Use a warm gradient matching the brand palette when `image_url` is null:
```typescript
// Placeholder gradient using brand colours
<div className="aspect-[4/3] rounded-lg bg-gradient-to-br from-[var(--color-accent)] to-[var(--color-brand-primary)]" />
```

When `image_url` exists, use `next/image` with lazy loading and responsive sizing.

### Component Naming — PascalCase

Architecture mandates: "Components: PascalCase files and exports (ProductCard.tsx, MoodCollection.tsx)." Shared components go in `src/components/shared/`.

### Typography — Three-Font System

Per globals.css and UX spec (applied in Epic 1):
- **Headings** (`font-sans`): Plus Jakarta Sans — page titles, card titles
- **Body** (`font-body`): Inter — descriptions, attributes, UI text (applied via base CSS on body)
- **Editorial** (`font-editorial`): DM Serif Display — hero text, collection titles

Page title "Coffee Collection" should use `font-editorial` for the warm, editorial feel.

### Design Token Integration

From `globals.css`:
- Brand primary: `var(--color-brand-primary)` (#D4722A)
- Accent: `var(--color-accent)` (#FFE8D6)
- Background: `var(--color-background)` (#FFF8F0)
- Shadows: `var(--shadow-subtle)`, `var(--shadow-elevated)`, `var(--shadow-deep)`
- Card hover: apply `var(--shadow-elevated)` with transition

### Loading States — Skeleton, Not Spinner

Architecture: "Content placeholders: shadcn/ui Skeleton components" and "No custom spinner patterns — use framework conventions."

Use `loading.tsx` files with Skeleton grids matching the layout. Existing Skeleton component at `src/components/ui/skeleton.tsx`.

### Responsive Grid Layout

Per UX spec — mobile-first:
```typescript
// Catalogue grid
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
```

Touch targets minimum 44x44px. No text smaller than 14px.

### Accessibility Requirements

- WCAG 2.1 AA (NFR17)
- Keyboard navigation on all cards (NFR18) — use `<Link>` wrapping card for native focus
- Descriptive alt text: "Ethiopian Yirgacheffe coffee, light roast" (NFR21)
- Colour contrast 4.5:1 for normal text, 3:1 for large text (NFR20)
- Stock status via text + icon, not colour alone

### What This Story Does NOT Include

- Quick add "+" / "Add to Cart" button (Story 4.1)
- "Pairs with..." vinyl suggestions on detail page (Story 3.3)
- Search and filtering (Story 2.3)
- Stock validation beyond display (Story 2.4)
- Vinyl product pages (Story 2.2)
- Admin product CRUD
- Pagination (8 products don't need it — add in Story 2.3 if needed)

### ProductCard Reusability — Vinyl in Story 2.2

Design ProductCard to accept a `type` prop ('coffee' | 'vinyl') so it can be reused in Story 2.2. Coffee shows origin + roast_profile; vinyl shows artist + genre. The component should accept a generic `attributes` prop or specific fields with conditional rendering.

### SEO Metadata

```typescript
// Catalogue page
export const metadata: Metadata = {
  title: "Coffee Collection | Brew & Bass",
  description: "Browse our curated selection of specialty coffees from around the world.",
}

// Detail page — dynamic
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const [product] = await db.select().from(coffee_products).where(eq(coffee_products.slug, slug))
  if (!product) return { title: "Coffee Not Found" }
  return {
    title: `${product.name} | Coffee | Brew & Bass`,
    description: `${product.origin} ${product.roast_profile} roast. ${product.tasting_notes}.`,
  }
}
```

### Epic 1 Learnings — Apply From Day One

From the Epic 1 retrospective:
1. **Typography from the start** — Apply three-font system in all new components. Don't retrofit.
2. **Code review on every story** — Will catch dead imports, validation gaps, dark mode issues.
3. **Zod trim before min** — Any future validators: `z.string().trim().min(1)`, not `.min(1).trim()`.
4. **CardTitle renders as `<div>`** — In E2E tests, use `getByText()` not `getByRole("heading")` for shadcn CardTitle.
5. **E2E text matching** — Use specific selectors. `getByText("Sign in")` can match multiple elements. Prefer `getByRole` with name.
6. **Dark mode** — Test success/error messages in dark mode. Use explicit dark: variants, not CSS variable opacity.

### Existing Utilities to Reuse

- `formatPenceToPounds()` — `src/lib/utils/currency.ts`
- `cn()` class merger — `src/lib/utils.ts`
- `Skeleton` component — `src/components/ui/skeleton.tsx`
- `Card`, `CardHeader`, `CardTitle`, `CardContent` — `src/components/ui/card.tsx`
- `ErrorFallback` — `src/components/shared/ErrorFallback.tsx`
- Lucide icons — `lucide-react` (already installed)

### Project Structure Notes

New files for this story:
```
src/
├── app/
│   └── products/
│       └── coffee/
│           ├── page.tsx              (new — catalogue page)
│           ├── loading.tsx           (new — catalogue skeleton)
│           └── [slug]/
│               ├── page.tsx          (new — detail page)
│               └── loading.tsx       (new — detail skeleton)
├── components/
│   └── shared/
│       ├── ProductCard.tsx           (new — reusable product card)
│       ├── ProductCard.test.tsx      (new — unit test)
│       ├── ProductCardSkeleton.tsx   (new — skeleton loader)
│       ├── PriceDisplay.tsx          (new — price formatting)
│       ├── PriceDisplay.test.tsx     (new — unit test)
│       ├── StockIndicator.tsx        (new — stock status)
│       └── StockIndicator.test.tsx   (new — unit test)
├── app/
│   └── page.tsx                      (modified — add coffee link)
e2e/
└── products-coffee.spec.ts           (new — E2E tests)
```

### References

- [Source: epics.md#Epic 2, Story 2.1] — acceptance criteria, user story
- [Source: architecture.md#Project Structure & Boundaries] — route structure, component locations
- [Source: architecture.md#Implementation Patterns & Consistency Rules] — naming, data fetching, response shapes
- [Source: ux-design-specification.md#ProductCard] — card anatomy, states, accessibility
- [Source: ux-design-specification.md#Loading states] — skeleton patterns, no spinners
- [Source: prd.md#FR6] — Coffee product browsing with full details
- [Source: prd.md#NFR1] — 2s initial page load
- [Source: prd.md#NFR5] — Images lazy-loaded, under 200KB
- [Source: prd.md#NFR17-21] — WCAG 2.1 AA, keyboard nav, screen reader, contrast, alt text

## Dev Agent Record

### Agent Model Used

Claude Opus 4.6

### Debug Log References

None — clean implementation, all tests passed first run.

### Completion Notes List

- All 8 tasks implemented successfully
- 125 unit tests passing (19 new: 9 ProductCard + 4 PriceDisplay + 6 StockIndicator)
- 9 new E2E tests in products-coffee.spec.ts
- Added @testing-library/react, @testing-library/jest-dom, jsdom as dev dependencies for component testing
- Used @vitest-environment jsdom directive per test file to avoid breaking existing node-based tests
- ProductCard designed with `type` and `attributes` props for vinyl reuse in Story 2.2
- Gradient placeholders for MVP (no product images in seed data)
- Next.js 16 async params pattern used correctly (await params)
- Typography: font-editorial on collection title, font-sans on headings, font-body inherited on body text
- Homepage updated with "Browse Coffee" link for both authenticated and unauthenticated users

### File List

- `src/components/shared/ProductCard.tsx` — new reusable product card component
- `src/components/shared/ProductCard.test.tsx` — new unit tests (9 tests)
- `src/components/shared/ProductCardSkeleton.tsx` — new skeleton loader
- `src/components/shared/PriceDisplay.tsx` — new price formatting component
- `src/components/shared/PriceDisplay.test.tsx` — new unit tests (4 tests)
- `src/components/shared/StockIndicator.tsx` — new stock status component
- `src/components/shared/StockIndicator.test.tsx` — new unit tests (6 tests)
- `src/app/products/coffee/page.tsx` — new coffee catalogue page
- `src/app/products/coffee/loading.tsx` — new catalogue skeleton
- `src/app/products/coffee/[slug]/page.tsx` — new coffee detail page with generateMetadata
- `src/app/products/coffee/[slug]/loading.tsx` — new detail skeleton
- `src/app/page.tsx` — modified: added "Browse Coffee" link
- `e2e/products-coffee.spec.ts` — new E2E tests (9 tests)
- `_bmad-output/implementation-artifacts/sprint-status.yaml` — updated statuses
- `_bmad-output/implementation-artifacts/2-1-coffee-product-catalogue-detail-pages.md` — story file updated
- `package.json` — added @testing-library/react, @testing-library/jest-dom, jsdom

## Verification Checklist

| AC# | Description | Key Components | Tests |
|-----|-------------|----------------|-------|
| 1 | Coffee catalogue with ProductCards | `src/app/products/coffee/page.tsx`, `src/components/shared/ProductCard.tsx` | `src/components/shared/ProductCard.test.tsx`, `e2e/products-coffee.spec.ts` |
| 2 | Click card → detail page | `src/app/products/coffee/[slug]/page.tsx` | `e2e/products-coffee.spec.ts` |
| 3 | Full product info on detail | `src/app/products/coffee/[slug]/page.tsx` | `e2e/products-coffee.spec.ts` |
| 4 | Mobile responsive layout | `src/components/shared/ProductCard.tsx` | `e2e/products-coffee.spec.ts` |
| 5 | Keyboard nav + screen reader | `src/components/shared/ProductCard.tsx` | `src/components/shared/ProductCard.test.tsx`, `e2e/products-coffee.spec.ts` |
| 6 | Out-of-stock indicator | `src/components/shared/StockIndicator.tsx` | `src/components/shared/StockIndicator.test.tsx`, `e2e/products-coffee.spec.ts` |
