# Story 2.3: Product Search & Filtering

Status: done

## Story

As a visitor,
I want to search and filter products by category, price, and attributes,
so that I can quickly find products that match my preferences.

## Acceptance Criteria

1. **Given** I am on a product catalogue page (coffee or vinyl) **When** I type a search term into the SearchBar **Then** results update to show matching products **And** results return within 1 second (NFR3)

2. **Given** I am on the coffee catalogue page **When** I apply filters (roast profile, origin, price range) **Then** the product list updates to show only matching products

3. **Given** I am on the vinyl catalogue page **When** I apply filters (genre, artist, price range) **Then** the product list updates to show only matching products

4. **Given** I have applied search and filter criteria **When** no products match **Then** I see a clear empty state with a message and a CTA to clear filters

5. **Given** I am using keyboard navigation **When** I interact with search and filter controls **Then** all controls are fully accessible and focusable (NFR18)

6. **Given** the catalogue contains many products **When** results exceed a single page **Then** pagination is displayed using a shared Pagination component

## Tasks / Subtasks

- [ ] Task 1: Add database indexes on filterable columns (AC: #1, #2, #3)
  - [ ] Add migration: index on `coffee_products.origin`
  - [ ] Add migration: index on `coffee_products.roast_profile`
  - [ ] Add migration: index on `vinyl_records.genre`
  - [ ] Add migration: index on `vinyl_records.artist`
  - [ ] Run `npm run db:migrate` to apply

- [ ] Task 2: Create product query utilities (AC: #1, #2, #3, #6)
  - [ ] Create `src/lib/queries/products.ts` with typed query functions
  - [ ] `searchCoffee({ query?, origin?, roast?, minPrice?, maxPrice?, page?, perPage? })` — returns `{ products, total, page, perPage }`
  - [ ] `searchVinyl({ query?, genre?, artist?, minPrice?, maxPrice?, page?, perPage? })` — returns `{ products, total, page, perPage }`
  - [ ] Search by `query` uses SQL `ilike` on name/title, description, tasting_notes/artist
  - [ ] Filters are cumulative (AND logic)
  - [ ] Default perPage: 12, page: 1
  - [ ] Unit tests for query functions

- [ ] Task 3: SearchBar component (AC: #1, #5)
  - [ ] Create `src/components/shared/SearchBar.tsx` (Client Component)
  - [ ] Text input with search icon (Lucide `Search`)
  - [ ] Debounced input (300ms) to avoid excessive requests
  - [ ] Updates URL search params (`?q=`) via `useRouter().replace()` with `useSearchParams()`
  - [ ] Clear button when query is non-empty
  - [ ] Accessible: `role="search"`, `aria-label`, keyboard operable
  - [ ] Unit test: `src/components/shared/SearchBar.test.tsx`

- [ ] Task 4: FilterPanel component for Coffee (AC: #2, #5)
  - [ ] Create `src/components/products/CoffeeFilters.tsx` (Client Component)
  - [ ] Origin filter: multi-select checkboxes (Ethiopia, Colombia, Indonesia, Kenya, Guatemala, Brazil, Costa Rica, Rwanda)
  - [ ] Roast profile filter: multi-select checkboxes (Light, Medium-Light, Medium, Medium-Dark, Dark, Light-Medium)
  - [ ] Price range filter: min/max number inputs in £
  - [ ] Updates URL search params (`?origin=Ethiopia,Kenya&roast=Light&minPrice=10&maxPrice=20`)
  - [ ] Collapsible on mobile (disclosure pattern)
  - [ ] Accessible: fieldset/legend, keyboard operable
  - [ ] Unit test

- [ ] Task 5: FilterPanel component for Vinyl (AC: #3, #5)
  - [ ] Create `src/components/products/VinylFilters.tsx` (Client Component)
  - [ ] Genre filter: multi-select checkboxes (Jazz, Alternative, R&B, Rock, Folk, Electronic)
  - [ ] Artist filter: multi-select checkboxes (populated from available data)
  - [ ] Price range filter: min/max number inputs in £
  - [ ] Updates URL search params (`?genre=Jazz,Rock&artist=Miles+Davis&minPrice=20&maxPrice=40`)
  - [ ] Collapsible on mobile
  - [ ] Accessible: fieldset/legend, keyboard operable
  - [ ] Unit test

- [ ] Task 6: Pagination component (AC: #6, #5)
  - [ ] Create `src/components/shared/Pagination.tsx`
  - [ ] Props: `currentPage`, `totalPages`, `basePath`, `searchParams`
  - [ ] Previous/Next buttons with page numbers
  - [ ] Updates URL search params (`?page=2`)
  - [ ] Accessible: `nav` with `aria-label="Pagination"`, current page indicated
  - [ ] Unit test

- [ ] Task 7: Empty state with clear filters CTA (AC: #4)
  - [ ] Create `src/components/shared/EmptyFilterState.tsx`
  - [ ] Message: "No products match your filters"
  - [ ] "Clear all filters" button that resets URL search params
  - [ ] Unit test

- [ ] Task 8: Update Coffee Catalogue page (AC: #1, #2, #4, #6)
  - [ ] Update `src/app/products/coffee/page.tsx` to read URL search params
  - [ ] Integrate SearchBar, CoffeeFilters, Pagination
  - [ ] Use `searchCoffee()` query utility instead of bare `db.select()`
  - [ ] Show EmptyFilterState when filters yield no results
  - [ ] Preserve existing empty state for when DB has no products at all

- [ ] Task 9: Update Vinyl Catalogue page (AC: #1, #3, #4, #6)
  - [ ] Update `src/app/products/vinyl/page.tsx` to read URL search params
  - [ ] Integrate SearchBar, VinylFilters, Pagination
  - [ ] Use `searchVinyl()` query utility instead of bare `db.select()`
  - [ ] Show EmptyFilterState when filters yield no results

- [ ] Task 10: E2E Tests (AC: #1–#6)
  - [ ] `e2e/products-coffee-search.spec.ts`
    - [ ] Search by product name filters results
    - [ ] Filter by origin shows matching products
    - [ ] Filter by roast profile shows matching products
    - [ ] Combined search + filters work
    - [ ] Empty state shows when no results match
    - [ ] Clear filters CTA works
    - [ ] Pagination navigates between pages (if enough products)
    - [ ] Search and filter controls are keyboard accessible
  - [ ] `e2e/products-vinyl-search.spec.ts`
    - [ ] Search by album title/artist filters results
    - [ ] Filter by genre shows matching products
    - [ ] Empty state shows when no results match
    - [ ] Clear filters CTA works

## Dev Notes

### URL-Based State — Server-Side Filtering

All search/filter state lives in URL search params. This means:
- Filters are shareable and bookmarkable
- Back/forward navigation preserves filter state
- Server Components can read params and query DB directly
- No client-side state management needed for filter results

```typescript
// Coffee catalogue page reads search params
export default async function CoffeeCataloguePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams
  const results = await searchCoffee({
    query: typeof params.q === "string" ? params.q : undefined,
    origin: typeof params.origin === "string" ? params.origin.split(",") : undefined,
    roast: typeof params.roast === "string" ? params.roast.split(",") : undefined,
    minPrice: typeof params.minPrice === "string" ? parseInt(params.minPrice) * 100 : undefined,
    maxPrice: typeof params.maxPrice === "string" ? parseInt(params.maxPrice) * 100 : undefined,
    page: typeof params.page === "string" ? parseInt(params.page) : 1,
  })
  // render...
}
```

**Important — Next.js 16 searchParams:** The `searchParams` prop is a `Promise` in Next.js 16 App Router. Must `await searchParams`.

### Search Implementation — SQL ILIKE

Use PostgreSQL `ilike` for case-insensitive search. For coffee, search across `name`, `description`, `tasting_notes`. For vinyl, search across `title`, `artist`, `description`.

```typescript
import { ilike, and, or, gte, lte, inArray, sql } from "drizzle-orm"

// Example: searchCoffee query builder
const conditions = []
if (query) {
  conditions.push(
    or(
      ilike(coffee_products.name, `%${query}%`),
      ilike(coffee_products.description, `%${query}%`),
      ilike(coffee_products.tasting_notes, `%${query}%`)
    )
  )
}
if (origins?.length) {
  conditions.push(inArray(coffee_products.origin, origins))
}
if (roasts?.length) {
  conditions.push(inArray(coffee_products.roast_profile, roasts))
}
if (minPrice !== undefined) {
  conditions.push(gte(coffee_products.price, minPrice))
}
if (maxPrice !== undefined) {
  conditions.push(lte(coffee_products.price, maxPrice))
}

const whereClause = conditions.length > 0 ? and(...conditions) : undefined
```

### Price Inputs — Pounds in UI, Pence in DB

Users enter/see prices in pounds (£10, £20). Convert to pence for DB queries:
- UI: `minPrice=10` → Query: `gte(price, 1000)`
- Display price range labels in pounds using `formatPenceToPounds`

### Client Components for Interactivity

SearchBar and filter panels must be Client Components (`"use client"`) because they use:
- `useRouter()` for URL updates
- `useSearchParams()` for reading current params
- `useState()` for debounce and local input state

The catalogue page remains a Server Component — it reads `searchParams` from the page props.

### Debounced Search

Use a simple debounce to avoid hammering the server on every keystroke:

```typescript
const [value, setValue] = useState(initialQuery)
const router = useRouter()
const pathname = usePathname()
const searchParams = useSearchParams()

useEffect(() => {
  const timer = setTimeout(() => {
    const params = new URLSearchParams(searchParams.toString())
    if (value) params.set("q", value)
    else params.delete("q")
    params.delete("page") // Reset to page 1 on new search
    router.replace(`${pathname}?${params.toString()}`)
  }, 300)
  return () => clearTimeout(timer)
}, [value])
```

### Filter Collapsibility on Mobile

Use HTML `<details>/<summary>` or a simple disclosure pattern for mobile. Filters should be visible by default on desktop (lg+) and collapsible on mobile.

### Database Indexes Needed

Current schema only indexes `slug`. For search/filter performance, add indexes:

```typescript
// In products.ts schema or a new migration
index("idx_coffee_products_origin").on(table.origin),
index("idx_coffee_products_roast_profile").on(table.roast_profile),
index("idx_vinyl_records_genre").on(table.genre),
index("idx_vinyl_records_artist").on(table.artist),
```

With only 8 products per table, indexes aren't strictly necessary for performance now, but the architecture specifies optimisation for up to 10,000 SKUs (NFR16).

### Pagination Strategy

With 8 seeded products per table and perPage=12, pagination won't activate in the seed dataset. But the component and logic should be implemented correctly for when the catalogue grows. E2E tests should verify the component renders when needed.

### Existing Components to Reuse

- `ProductCard` — `src/components/shared/ProductCard.tsx`
- `ProductCardSkeleton` — `src/components/shared/ProductCardSkeleton.tsx`
- `PriceDisplay` — `src/components/shared/PriceDisplay.tsx`
- `StockIndicator` — `src/components/shared/StockIndicator.tsx`
- `formatPenceToPounds` — `src/lib/utils/currency.ts`
- `cn()` — `src/lib/utils.ts`
- Lucide icons — `lucide-react`
- shadcn `Input` — `src/components/ui/input.tsx`
- shadcn `Button` — `src/components/ui/button.tsx`
- shadcn `Checkbox` — may need to install: `npx shadcn@latest add checkbox`

### CI-Compatible E2E Patterns (from Stories 2.1/2.2)

- Use `{ exact: true }` for text that could match multiple elements
- Test 404 by asserting `getByText("404")` on page content, not HTTP status
- Keyboard nav: use `element.focus()` + `toBeFocused()` or click-based verification
- All pages need `export const dynamic = "force-dynamic"` for CI (no DB at build time)

### What This Story Does NOT Include

- Real-time stock updates (Story 2.4)
- Add to cart functionality (Story 4.1)
- Cross-product pairing suggestions (Story 3.3)
- Full-text search (PostgreSQL `tsvector`) — ILIKE is sufficient for MVP scale
- Facet counts on filters
- URL-based sort options (sort by price, name) — could add later

### Project Structure Notes

New files:
```
src/
├── lib/
│   └── queries/
│       └── products.ts              (new — search/filter query utilities)
├── components/
│   ├── shared/
│   │   ├── SearchBar.tsx            (new — debounced search input)
│   │   ├── SearchBar.test.tsx       (new — unit test)
│   │   ├── Pagination.tsx           (new — page navigation)
│   │   ├── Pagination.test.tsx      (new — unit test)
│   │   ├── EmptyFilterState.tsx     (new — no results + clear CTA)
│   │   └── EmptyFilterState.test.tsx (new — unit test)
│   └── products/
│       ├── CoffeeFilters.tsx        (new — coffee filter panel)
│       ├── CoffeeFilters.test.tsx   (new — unit test)
│       ├── VinylFilters.tsx         (new — vinyl filter panel)
│       └── VinylFilters.test.tsx    (new — unit test)
├── app/
│   └── products/
│       ├── coffee/
│       │   └── page.tsx             (modified — add search/filter/pagination)
│       └── vinyl/
│           └── page.tsx             (modified — add search/filter/pagination)
e2e/
├── products-coffee-search.spec.ts   (new — search/filter E2E tests)
└── products-vinyl-search.spec.ts    (new — search/filter E2E tests)
drizzle/
└── XXXX_add_filter_indexes.sql      (new — migration for filter indexes)
```

### References

- [Source: epics.md#Epic 2, Story 2.3] — acceptance criteria, user story
- [Source: architecture.md#Implementation Patterns] — Server Components direct DB access, URL-based state
- [Source: architecture.md#Database] — Drizzle ORM patterns, index strategy
- [Source: ux-design-specification.md#Search] — SearchBar anatomy, filter UI patterns
- [Source: prd.md#FR9] — Search and filter by category, price, attributes
- [Source: prd.md#NFR3] — Search results within 1 second
- [Source: prd.md#NFR16] — Optimised for up to 10,000 SKUs
- [Source: prd.md#NFR17-18] — WCAG 2.1 AA, keyboard navigation

## Dev Agent Record

### Agent Model Used

{{agent_model_name_version}}

### Debug Log References

### Completion Notes List

### File List

## Verification Checklist

| AC# | Description | Key Components | Tests |
|-----|-------------|----------------|-------|
| 1 | Search within 1s (NFR3) | `src/components/shared/SearchBar.tsx`, `src/lib/queries/products.ts` | `src/components/shared/SearchBar.test.tsx`, `src/lib/queries/products.test.ts`, `e2e/products-coffee-search.spec.ts`, `e2e/products-vinyl-search.spec.ts` |
| 2 | Coffee filters (roast, origin, price) | `src/components/products/CoffeeFilters.tsx` | `src/components/products/CoffeeFilters.test.tsx`, `e2e/products-coffee-search.spec.ts` |
| 3 | Vinyl filters (genre, artist, price) | `src/components/products/VinylFilters.tsx` | `src/components/products/VinylFilters.test.tsx`, `e2e/products-vinyl-search.spec.ts` |
| 4 | Empty state + clear filters CTA | `src/components/shared/EmptyFilterState.tsx` | `src/components/shared/EmptyFilterState.test.tsx`, `e2e/products-coffee-search.spec.ts` |
| 5 | Keyboard accessibility | `src/components/shared/SearchBar.tsx` | `src/components/shared/SearchBar.test.tsx` |
| 6 | Pagination | `src/components/shared/Pagination.tsx` | `src/components/shared/Pagination.test.tsx`, `e2e/products-coffee-search.spec.ts` |
