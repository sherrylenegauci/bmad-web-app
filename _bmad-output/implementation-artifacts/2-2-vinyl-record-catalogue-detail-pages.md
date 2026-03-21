# Story 2.2: Vinyl Record Catalogue & Detail Pages

Status: done

## Story

As a visitor,
I want to browse vinyl records and view their full details,
so that I can discover music I'd like to buy.

## Acceptance Criteria

1. **Given** I navigate to the vinyl catalogue page **When** the page loads **Then** I see a responsive grid of vinyl ProductCards showing album name, artist, image placeholder, genre, and price formatted in GBP **And** skeleton placeholders display while content loads

2. **Given** I am on the vinyl catalogue page **When** I click on a vinyl ProductCard **Then** I am taken to the vinyl detail page via slug-based URL (`/products/vinyl/[slug]`)

3. **Given** I am on a vinyl detail page **When** the page loads **Then** I see the full product details: album title, artist, genre, description, price in GBP, stock status, and product image placeholder

4. **Given** I am browsing on a mobile device **When** I view the catalogue or detail page **Then** the layout is responsive and mobile-first with proper spacing and readable typography

5. **Given** I am using a screen reader **When** I browse vinyl records **Then** all product images have descriptive alt text and all interactive elements are keyboard navigable

6. **Given** a vinyl record is out of stock **When** I view the catalogue or detail page **Then** I see a clear "Out of Stock" indicator (text + icon, not colour alone)

## Tasks / Subtasks

- [x] Task 1: Vinyl Catalogue Page (AC: #1, #4, #5)
  - [x] Create `src/app/products/vinyl/page.tsx` (Server Component)
  - [x] Fetch all vinyl records from DB: `db.select().from(vinyl_records).orderBy(vinyl_records.title)`
  - [x] Render responsive grid of ProductCard components with `type="vinyl"`
  - [x] Pass `attributes={`${product.artist} · ${product.genre}`}` to each card
  - [x] Page title: "Vinyl Collection" with editorial font
  - [x] Empty state if no records exist
  - [x] SEO metadata: title "Vinyl Collection | Brew & Bass", description
  - [x] Add `loading.tsx` that renders ProductCardSkeleton grid

- [x] Task 2: Vinyl Detail Page (AC: #2, #3, #4, #5, #6)
  - [x] Create `src/app/products/vinyl/[slug]/page.tsx` (Server Component)
  - [x] Use `React.cache()` to deduplicate query between `generateMetadata` and render (learned from Story 2.1 review)
  - [x] Fetch single vinyl by slug: `db.select().from(vinyl_records).where(eq(vinyl_records.slug, params.slug))`
  - [x] Return `notFound()` if record doesn't exist
  - [x] Display: title (h1), artist badge, genre badge, full description, price via `formatPenceToPounds`
  - [x] Image area with gradient placeholder (same pattern as coffee)
  - [x] Stock status via StockIndicator component
  - [x] Back link: "← Back to Vinyl Collection"
  - [x] Dynamic SEO metadata via `generateMetadata`
  - [x] Add `loading.tsx` with skeleton layout

- [x] Task 3: Homepage Navigation Link (AC: #1)
  - [x] Update `src/app/page.tsx` to add "Browse Vinyl" link → `/products/vinyl`
  - [x] Consistent with existing "Browse Coffee" link styling

- [x] Task 4: Tests (AC: #1–#6)
  - [x] E2E test: `e2e/products-vinyl.spec.ts`
    - [x] Catalogue page loads with product grid
    - [x] Product cards display title, artist, genre, price
    - [x] Clicking a card navigates to detail page (`/products/vinyl/[slug]`)
    - [x] Detail page displays full product information
    - [x] Back link returns to catalogue
    - [x] Invalid slug shows 404 page
    - [x] Page is keyboard navigable
    - [x] Out of stock product shows indicator (Rumours, stock: 0)
    - [x] Correct SEO metadata

## Dev Notes

### This Story Is a Mirror of Story 2.1

Story 2.1 established all reusable components and patterns. This story replicates the same structure for vinyl records with minimal new code. The following components from 2.1 are reused directly — DO NOT recreate them:

- `src/components/shared/ProductCard.tsx` — already supports `type="vinyl"`
- `src/components/shared/ProductCardSkeleton.tsx`
- `src/components/shared/PriceDisplay.tsx`
- `src/components/shared/StockIndicator.tsx`

### Route Structure

```
src/app/products/
├── coffee/           (Story 2.1 — already exists)
└── vinyl/
    ├── page.tsx      (new — vinyl catalogue)
    ├── loading.tsx   (new — catalogue skeleton)
    └── [slug]/
        ├── page.tsx  (new — vinyl detail)
        └── loading.tsx (new — detail skeleton)
```

### Database Schema — vinyl_records Table

```
id           UUID (PK, auto-generated)
title        varchar(255)         ← NOTE: "title" not "name" (differs from coffee)
slug         varchar(255, unique, indexed)
artist       varchar(255)
genre        varchar(100)
description  text
price        integer (pence)
stock_level  integer (default 0)
image_url    text (nullable)
created_at   timestamp with timezone
updated_at   timestamp with timezone
```

**Key difference from coffee:** The column is `title` not `name`. The ProductCard expects `product.name` in its interface. You must pass `{ ...product, name: product.title }` or map the field when constructing the product prop.

### 8 Vinyl Records Seeded

| Title | Artist | Genre | Price | Stock |
|-------|--------|-------|-------|-------|
| Kind of Blue | Miles Davis | Jazz | £29.99 | 15 |
| In Rainbows | Radiohead | Alternative | £34.99 | 10 |
| Blonde | Frank Ocean | R&B | £44.99 | 5 |
| Ziggy Stardust | David Bowie | Rock | £27.99 | 20 |
| Blue | Joni Mitchell | Folk | £24.99 | 18 |
| Vespertine | Bjork | Electronic | £32.99 | 7 |
| Rumours | Fleetwood Mac | Rock | £26.99 | **0** |
| A Love Supreme | John Coltrane | Jazz | £31.99 | 12 |

Rumours (stock: 0) tests the out-of-stock indicator.

### Data Fetching Pattern — Copy from Coffee

```typescript
import { cache } from "react"
import { db } from "@/lib/db"
import { vinyl_records } from "@/lib/db/schema/products"
import { eq } from "drizzle-orm"

// Detail page — cache to deduplicate generateMetadata + render
const getVinylBySlug = cache(async (slug: string) => {
  const [product] = await db
    .select()
    .from(vinyl_records)
    .where(eq(vinyl_records.slug, slug))
  return product ?? null
})
```

### ProductCard Field Mapping

The ProductCard interface expects `product.name` but vinyl schema uses `title`. Map it:

```typescript
// In catalogue page
{products.map((product) => (
  <ProductCard
    key={product.id}
    product={{ ...product, name: product.title }}
    type="vinyl"
    attributes={`${product.artist} · ${product.genre}`}
  />
))}
```

### Detail Page — Vinyl-Specific Content

Coffee shows: origin badge, roast badge, tasting notes section.
Vinyl shows: artist badge, genre badge. No tasting notes equivalent — the description covers everything.

```typescript
// Badges
<span className="...">{product.artist}</span>
<span className="...">{product.genre}</span>

// No tasting notes section — just description
<p className="mt-4 text-muted-foreground leading-relaxed">
  {product.description}
</p>
```

### Alt Text Pattern

Coffee: `"Ethiopian Yirgacheffe coffee"`
Vinyl: `"Kind of Blue vinyl record by Miles Davis"`

```typescript
const altText = `${product.title} vinyl record by ${product.artist}`
```

### SEO Metadata

```typescript
// Catalogue
export const metadata: Metadata = {
  title: "Vinyl Collection | Brew & Bass",
  description: "Browse our curated selection of vinyl records across jazz, rock, folk, and more.",
}

// Detail — dynamic
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const product = await getVinylBySlug(slug)
  if (!product) return { title: "Vinyl Not Found" }
  return {
    title: `${product.title} by ${product.artist} | Vinyl | Brew & Bass`,
    description: `${product.genre}. ${product.description.slice(0, 155)}`,
  }
}
```

### Story 2.1 Learnings — Apply Directly

1. **React `cache()`** — use on detail page to avoid duplicate DB query (review finding #1)
2. **Dark mode colours** — use Tailwind dark: variants not CSS variables for status colours (already fixed in StockIndicator)
3. **`next/image` remote patterns** — already configured in next.config.ts
4. **Next.js 16 `params`** — must `await params` before accessing slug
5. **Typography** — font-editorial on collection title, font-sans on headings
6. **Loading skeletons** — reuse ProductCardSkeleton, same grid layout

### What This Story Does NOT Include

- Search and filtering (Story 2.3)
- Stock validation beyond display (Story 2.4)
- "Pairs with..." coffee suggestions on detail page (Story 3.3)
- Add to cart (Story 4.1)

### Project Structure Notes

New files for this story:
```
src/app/products/vinyl/
├── page.tsx              (new — vinyl catalogue)
├── loading.tsx           (new — catalogue skeleton)
└── [slug]/
    ├── page.tsx          (new — vinyl detail)
    └── loading.tsx       (new — detail skeleton)
src/app/page.tsx          (modified — add "Browse Vinyl" link)
e2e/products-vinyl.spec.ts (new — E2E tests)
```

### References

- [Source: epics.md#Epic 2, Story 2.2] — acceptance criteria, user story
- [Source: architecture.md#Project Structure & Boundaries] — route structure `/products/vinyl/`
- [Source: architecture.md#Implementation Patterns] — naming, data fetching, response shapes
- [Source: ux-design-specification.md#ProductCard] — vinyl variant: artist, album, genre
- [Source: prd.md#FR7] — Vinyl browsing with full details
- [Source: prd.md#NFR1-2] — Performance: 2s load, 500ms navigation
- [Source: prd.md#NFR17-21] — Accessibility requirements

## Dev Agent Record

### Agent Model Used

Claude Opus 4.6

### Debug Log References

None — clean implementation mirroring Story 2.1 patterns.

### Completion Notes List

- All 4 vinyl route files created following coffee catalogue patterns exactly
- Reused all shared components (ProductCard, PriceDisplay, StockIndicator, ProductCardSkeleton) — no new shared components needed
- Applied all Story 2.1 code review learnings: React.cache() for query dedup, force-dynamic for CI compatibility, await params for Next.js 16
- Mapped vinyl `title` field to ProductCard `name` prop via spread: `{ ...product, name: product.title }`
- Homepage updated with "Browse Vinyl" link for both authenticated and unauthenticated users
- 10 E2E tests written covering all acceptance criteria
- All 125 unit tests pass, TypeScript type-check clean

### Code Review Fixes (2026-03-08)

- Fixed contradictory `mt-auto mt-6` on detail page price/stock row — removed `mt-6`, kept `mt-auto` (`vinyl/[slug]/page.tsx:102`)
- Added description assertion to E2E detail page test — verifies AC #3 "full product details" (`e2e/products-vinyl.spec.ts`)
- Keyboard nav test fragility noted but deferred — consistent with coffee pattern, requires skip-to-content link (out of scope)

### File List

- `src/app/products/vinyl/page.tsx` (new) — Vinyl catalogue Server Component
- `src/app/products/vinyl/loading.tsx` (new) — Catalogue skeleton
- `src/app/products/vinyl/[slug]/page.tsx` (new) — Vinyl detail Server Component
- `src/app/products/vinyl/[slug]/loading.tsx` (new) — Detail skeleton
- `src/app/page.tsx` (modified) — Added "Browse Vinyl" link
- `e2e/products-vinyl.spec.ts` (new) — 10 E2E tests

## Verification Checklist

| AC# | Description | Key Components | Tests |
|-----|-------------|----------------|-------|
| 1 | Vinyl catalogue with ProductCards | `src/app/products/vinyl/page.tsx`, `src/components/shared/ProductCard.tsx` | `src/components/shared/ProductCard.test.tsx`, `e2e/products-vinyl.spec.ts` |
| 2 | Click card → detail page | `src/app/products/vinyl/[slug]/page.tsx` | `e2e/products-vinyl.spec.ts` |
| 3 | Full product info on detail | `src/app/products/vinyl/[slug]/page.tsx` | `e2e/products-vinyl.spec.ts` |
| 4 | Mobile responsive layout | `src/components/shared/ProductCard.tsx` | `e2e/products-vinyl.spec.ts` |
| 5 | Keyboard nav + screen reader | `src/components/shared/ProductCard.tsx` | `e2e/products-vinyl.spec.ts` |
| 6 | Out-of-stock indicator | `src/components/shared/StockIndicator.tsx` | `src/components/shared/StockIndicator.test.tsx`, `e2e/products-vinyl.spec.ts` |
