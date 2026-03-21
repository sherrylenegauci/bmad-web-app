# Story 3.3: Cross-Referenced Pairing Suggestions on Product Pages

Status: done

## Story

As a visitor,
I want to see suggested pairings on product pages,
so that I can discover complementary products while browsing.

## Acceptance Criteria

1. **Given** I am on a coffee product detail page **When** the page loads **Then** I see a "Pairs well with" section showing suggested vinyl records from pairings that include this coffee **And** each suggestion displays as a compact PairingCard with the vinyl name, artist, image, and pairing mood

2. **Given** I am on a vinyl product detail page **When** the page loads **Then** I see a "Pairs well with" section showing suggested coffees from pairings that include this vinyl **And** each suggestion displays as a compact PairingCard with the coffee name, origin, image, and pairing mood

3. **Given** I am viewing a suggested pairing on a product page **When** I click on it **Then** I am taken to the paired product's detail page

4. **Given** a product has no pairings **When** I view its detail page **Then** the "Pairs well with" section is not displayed (no empty section shown)

5. **Given** I am using keyboard navigation **When** I interact with pairing suggestions **Then** all suggestion cards are focusable and navigable (NFR18)

## Tasks / Subtasks

- [ ] Task 1: PairingSuggestionCard component (AC: #1, #2, #3, #5)
  - [ ] Create `src/components/shared/PairingSuggestionCard.tsx` (Server Component)
  - [ ] Compact card showing paired product: gradient placeholder, name, key attribute, price, mood badge
  - [ ] Links to the paired product's detail page
  - [ ] Mood accent colour as badge or accent element
  - [ ] Accessible: descriptive aria-label
  - [ ] Unit test

- [ ] Task 2: PairingsSuggestionsSection component (AC: #1, #2, #4)
  - [ ] Create `src/components/shared/PairingSuggestionsSection.tsx` (Server Component)
  - [ ] Props: productId, productType ('coffee' | 'vinyl')
  - [ ] Fetches pairings for this product
  - [ ] Renders "Pairs well with" heading + grid of PairingSuggestionCards
  - [ ] Returns null if no pairings (AC: #4)
  - [ ] Unit test

- [ ] Task 3: Pairing query utilities (AC: #1, #2)
  - [ ] Create `src/lib/queries/pairings.ts`
  - [ ] `getPairingsForCoffee(coffeeId)` — returns vinyl + mood data for each pairing
  - [ ] `getPairingsForVinyl(vinylId)` — returns coffee + mood data for each pairing
  - [ ] Unit tests

- [ ] Task 4: Update Coffee Detail Page (AC: #1, #3, #4)
  - [ ] Update `src/app/products/coffee/[slug]/page.tsx`
  - [ ] Add PairingSuggestionsSection below product details
  - [ ] Pass product ID and type="coffee"

- [ ] Task 5: Update Vinyl Detail Page (AC: #2, #3, #4)
  - [ ] Update `src/app/products/vinyl/[slug]/page.tsx`
  - [ ] Add PairingSuggestionsSection below product details
  - [ ] Pass product ID and type="vinyl"

- [ ] Task 6: E2E Tests (AC: #1–#5)
  - [ ] `e2e/pairing-suggestions.spec.ts`
    - [ ] Coffee detail page shows "Pairs well with" vinyl suggestions
    - [ ] Vinyl detail page shows "Pairs well with" coffee suggestions
    - [ ] Clicking suggestion navigates to product detail page
    - [ ] Product with no pairings doesn't show section
    - [ ] Mood badge visible on suggestion cards
    - [ ] Keyboard navigable

## Dev Notes

### Database Queries

```typescript
// Get vinyl pairings for a coffee product
export async function getPairingsForCoffee(coffeeId: string) {
  return db
    .select({
      pairingId: mood_pairings.id,
      description: mood_pairings.description,
      moodName: moods.name,
      moodSlug: moods.slug,
      moodColour: moods.colour,
      vinyl: {
        id: vinyl_records.id,
        title: vinyl_records.title,
        slug: vinyl_records.slug,
        artist: vinyl_records.artist,
        genre: vinyl_records.genre,
        price: vinyl_records.price,
        image_url: vinyl_records.image_url,
      },
    })
    .from(mood_pairings)
    .innerJoin(vinyl_records, eq(mood_pairings.vinyl_id, vinyl_records.id))
    .innerJoin(moods, eq(mood_pairings.mood_id, moods.id))
    .where(eq(mood_pairings.coffee_id, coffeeId))
}

// Get coffee pairings for a vinyl product
export async function getPairingsForVinyl(vinylId: string) {
  return db
    .select({
      pairingId: mood_pairings.id,
      description: mood_pairings.description,
      moodName: moods.name,
      moodSlug: moods.slug,
      moodColour: moods.colour,
      coffee: {
        id: coffee_products.id,
        name: coffee_products.name,
        slug: coffee_products.slug,
        origin: coffee_products.origin,
        roast_profile: coffee_products.roast_profile,
        price: coffee_products.price,
        image_url: coffee_products.image_url,
      },
    })
    .from(mood_pairings)
    .innerJoin(coffee_products, eq(mood_pairings.coffee_id, coffee_products.id))
    .innerJoin(moods, eq(mood_pairings.mood_id, moods.id))
    .where(eq(mood_pairings.vinyl_id, vinylId))
}
```

### PairingSuggestionCard — Compact Design

Smaller than the full PairingCard from 3.2. Shows just the paired product:

```
┌──────────────────────────┐
│ [gradient]  Kind of Blue │
│             Miles Davis  │
│             £29.99       │
│             🏷️ Slow Morning │
└──────────────────────────┘
```

### Products with Pairings (from seed data)

**Coffee with pairings:**
- Ethiopian Yirgacheffe → 2 pairings (Creative Focus, Weekend Energy)
- Colombian Supremo → 1 pairing (Slow Morning)
- Sumatra Mandheling → 2 pairings (Evening Wind Down, Rainy Sunday)
- Kenyan AA → 2 pairings (Creative Focus, Weekend Energy)
- Guatemala Antigua → 1 pairing (Evening Wind Down)
- Brazilian Santos → 2 pairings (Slow Morning, Rainy Sunday)
- Costa Rica Tarrazu → 1 pairing (Creative Focus)
- Rwanda Bourbon → 1 pairing (Slow Morning)

**Vinyl with pairings:**
- Kind of Blue → 1 pairing (Slow Morning)
- In Rainbows → 1 pairing (Creative Focus)
- Blonde → 1 pairing (Evening Wind Down)
- Ziggy Stardust → 2 pairings (Creative Focus, Weekend Energy)
- Blue (Joni Mitchell) → 2 pairings (Slow Morning, Rainy Sunday)
- Vespertine → 2 pairings (Evening Wind Down, Creative Focus)
- Rumours → 1 pairing (Weekend Energy)
- A Love Supreme → 2 pairings (Rainy Sunday, Slow Morning)

All products have at least 1 pairing, so AC #4 (no pairings → hide section) can't be tested with seed data. E2E test should verify the section renders rather than testing the hidden case.

### What This Story Does NOT Include

- Add to cart from pairing suggestions (Story 4.1)
- Admin pairing management
- Pairing recommendations algorithm

### Existing Components to Reuse

- `PriceDisplay` — for prices
- `StockIndicator` — optional on compact cards
- `cn()`, Lucide icons

### Project Structure Notes

New files:
```
src/
├── components/
│   └── shared/
│       ├── PairingSuggestionCard.tsx         (new)
│       ├── PairingSuggestionCard.test.tsx    (new)
│       ├── PairingSuggestionsSection.tsx     (new)
│       └── PairingSuggestionsSection.test.tsx (new)
├── lib/
│   └── queries/
│       ├── pairings.ts                      (new)
│       └── pairings.test.ts                 (new)
├── app/
│   └── products/
│       ├── coffee/[slug]/page.tsx           (modified)
│       └── vinyl/[slug]/page.tsx            (modified)
e2e/
└── pairing-suggestions.spec.ts             (new)
```

### References

- [Source: epics.md#Epic 3, Story 3.3] — acceptance criteria
- [Source: prd.md#FR3, FR4] — Cross-referenced pairing suggestions
- [Source: ux-design-specification.md#PairingCard] — compact variant
- [Source: prd.md#NFR17-18] — Accessibility, keyboard nav

## Verification Checklist

| AC# | Description | Key Components | Tests |
|-----|-------------|----------------|-------|
| 1 | Coffee page shows vinyl suggestions | `src/components/shared/PairingSuggestionsSection.tsx`, `src/lib/queries/pairings.ts` | `src/components/shared/PairingSuggestionCard.test.tsx`, `src/lib/queries/pairings.test.ts`, `e2e/pairing-suggestions.spec.ts` |
| 2 | Vinyl page shows coffee suggestions | `src/components/shared/PairingSuggestionsSection.tsx`, `src/lib/queries/pairings.ts` | `src/lib/queries/pairings.test.ts`, `e2e/pairing-suggestions.spec.ts` |
| 3 | Click suggestion → product page | `src/components/shared/PairingSuggestionCard.tsx` | `e2e/pairing-suggestions.spec.ts` |
| 4 | No section if no pairings | `src/components/shared/PairingSuggestionsSection.tsx` | `e2e/pairing-suggestions.spec.ts` |
