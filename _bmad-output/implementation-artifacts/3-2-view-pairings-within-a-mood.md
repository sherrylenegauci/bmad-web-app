# Story 3.2: View Pairings Within a Mood

Status: done

## Story

As a visitor,
I want to view curated coffee and vinyl pairings within a mood collection,
so that I can discover complementary products that suit my current mood.

## Acceptance Criteria

1. **Given** I am on a mood collection page (e.g. "Slow Morning") **When** the page loads **Then** I see a list of PairingCards, each showing the paired coffee and vinyl record with images, names, prices, and a pairing description explaining why they complement each other **And** the page reflects the mood's accent colour scheme

2. **Given** I am viewing a PairingCard **When** I click on it **Then** I am taken to a PairingDetailView showing the full pairing with both products, the description, and links to each product's detail page

3. **Given** I am on a mood collection page **When** the mood has no pairings **Then** I see an empty state with a descriptive message

4. **Given** I am on a mood collection page **When** navigating between moods via the MoodTabBar **Then** the page transitions within 500ms (NFR2) and the accent colour shifts to match the selected mood

5. **Given** I am using a screen reader **When** I view pairings **Then** pairing descriptions, product names, and prices are all announced clearly (NFR19) **And** all product images have descriptive alt text (NFR21)

## Tasks / Subtasks

- [ ] Task 1: PairingCard component (AC: #1, #5)
  - [ ] Create `src/components/shared/PairingCard.tsx` (Server Component)
  - [ ] Props: pairing object with coffee, vinyl, description, mood colour
  - [ ] Two-column layout: coffee (left) with gradient placeholder, vinyl (right) with gradient placeholder
  - [ ] Shows product names, prices via PriceDisplay, pairing description snippet
  - [ ] Mood accent colour as border or accent element
  - [ ] Link wraps card → `/moods/${moodSlug}/pairings/${pairingId}`
  - [ ] Accessible: descriptive aria-label
  - [ ] Unit test

- [ ] Task 2: PairingCardSkeleton component (AC: #1)
  - [ ] Create `src/components/shared/PairingCardSkeleton.tsx`
  - [ ] Matches PairingCard dimensions with shadcn Skeleton

- [ ] Task 3: MoodTabBar component (AC: #4, #5)
  - [ ] Create `src/components/shared/MoodTabBar.tsx` ("use client")
  - [ ] Horizontal scrollable list of all mood names
  - [ ] Active mood highlighted with its accent colour
  - [ ] Clicking a mood navigates to `/moods/${slug}`
  - [ ] Horizontal scroll on mobile with fade indicators
  - [ ] Accessible: role="tablist", aria-selected
  - [ ] Unit test

- [ ] Task 4: Update Mood Collection Page (AC: #1, #3, #4, #5)
  - [ ] Update `src/app/moods/[slug]/page.tsx` from Story 3.1 placeholder
  - [ ] Fetch pairings with joined coffee + vinyl data for this mood
  - [ ] Render MoodTabBar at top (all moods, current highlighted)
  - [ ] Render PairingCard grid below
  - [ ] Apply mood accent colour to page header/banner
  - [ ] Empty state if mood has no pairings
  - [ ] Loading state with PairingCardSkeleton

- [ ] Task 5: Pairing Detail Page (AC: #2, #5)
  - [ ] Create `src/app/moods/[slug]/pairings/[id]/page.tsx` (Server Component)
  - [ ] Fetch pairing by ID with joined coffee, vinyl, mood data
  - [ ] Display: full pairing description, coffee details (name, origin, roast, price), vinyl details (title, artist, genre, price)
  - [ ] Gradient placeholders for product images
  - [ ] Links to individual product detail pages
  - [ ] Stock indicators for both products
  - [ ] Mood accent colour theming
  - [ ] Back link to mood collection
  - [ ] SEO metadata via generateMetadata
  - [ ] Add `loading.tsx`

- [ ] Task 6: E2E Tests (AC: #1–#5)
  - [ ] `e2e/pairings.spec.ts`
    - [ ] Mood collection page shows pairing cards
    - [ ] Pairing cards show coffee name, vinyl name, prices, description
    - [ ] Clicking pairing card navigates to detail page
    - [ ] Pairing detail shows full info with product links
    - [ ] Product links navigate to correct detail pages
    - [ ] MoodTabBar shows all moods
    - [ ] Clicking different mood in tab bar navigates
    - [ ] Empty mood shows appropriate message
    - [ ] Keyboard navigable

## Dev Notes

### Route Structure

```
src/app/moods/
├── page.tsx                    (Story 3.1 — moods browse)
├── loading.tsx
└── [slug]/
    ├── page.tsx                (modify — add pairings list)
    ├── loading.tsx
    └── pairings/
        └── [id]/
            ├── page.tsx        (new — pairing detail)
            └── loading.tsx     (new)
```

### Database Queries — Pairings with Joined Products

```typescript
import { db } from "@/lib/db"
import { moods, mood_pairings } from "@/lib/db/schema/moods"
import { coffee_products, vinyl_records } from "@/lib/db/schema/products"
import { eq } from "drizzle-orm"

// Fetch pairings for a mood with product details
const pairings = await db
  .select({
    id: mood_pairings.id,
    description: mood_pairings.description,
    coffee: {
      id: coffee_products.id,
      name: coffee_products.name,
      slug: coffee_products.slug,
      origin: coffee_products.origin,
      roast_profile: coffee_products.roast_profile,
      price: coffee_products.price,
      stock_level: coffee_products.stock_level,
      image_url: coffee_products.image_url,
    },
    vinyl: {
      id: vinyl_records.id,
      title: vinyl_records.title,
      slug: vinyl_records.slug,
      artist: vinyl_records.artist,
      genre: vinyl_records.genre,
      price: vinyl_records.price,
      stock_level: vinyl_records.stock_level,
      image_url: vinyl_records.image_url,
    },
  })
  .from(mood_pairings)
  .innerJoin(coffee_products, eq(mood_pairings.coffee_id, coffee_products.id))
  .innerJoin(vinyl_records, eq(mood_pairings.vinyl_id, vinyl_records.id))
  .where(eq(mood_pairings.mood_id, mood.id))
```

### PairingCard Design

Per UX spec — two-column layout:
```
┌─────────────────────────────────┐
│  ☕ Coffee        │  🎵 Vinyl    │
│  [gradient]       │  [gradient]  │
│  Ethiopian Yirg.  │  In Rainbows │
│  £14.99           │  £34.99      │
├─────────────────────────────────┤
│  "A bright morning pairing..."  │
└─────────────────────────────────┘
```

Mood accent colour as left border or top accent stripe.

### MoodTabBar Design

Horizontal scrollable tabs:
```
| Slow Morning | Creative Focus | Evening Wind Down | Rainy Sunday | Weekend Energy |
     active ↑ (accent colour underline)
```

On mobile, horizontal scroll with overflow-x-auto. Active tab scrolled into view.

### Pairing Detail Page

Full-page view:
- Mood banner with accent colour
- Pairing description in editorial font
- Two product sections side by side (responsive: stacked on mobile)
- Each product: gradient placeholder, name, attributes, price, stock, "View Product →" link
- Back link: "← Back to {mood.name}"

### Seed Data — Pairing Descriptions

12 pairings exist with narrative descriptions like:
- "The bright citrus notes of Ethiopian Yirgacheffe dance perfectly alongside Radiohead's layered, experimental soundscapes..."
- "Colombian Supremo's smooth, balanced profile creates the perfect soundtrack companion to Joni Mitchell's intimate folk poetry..."

### What This Story Does NOT Include

- Cross-referenced pairings on product detail pages (Story 3.3)
- Add to cart from pairing page (Story 4.1)
- Admin pairing management

### Existing Components to Reuse

- `PriceDisplay` — `src/components/shared/PriceDisplay.tsx`
- `StockIndicator` — `src/components/shared/StockIndicator.tsx`
- `ProductCardSkeleton` pattern
- `cn()`, Lucide icons

### Project Structure Notes

New files:
```
src/
├── components/
│   └── shared/
│       ├── PairingCard.tsx              (new)
│       ├── PairingCard.test.tsx         (new)
│       ├── PairingCardSkeleton.tsx      (new)
│       ├── MoodTabBar.tsx              (new — "use client")
│       └── MoodTabBar.test.tsx         (new)
├── app/
│   └── moods/
│       └── [slug]/
│           ├── page.tsx                (modified — add pairings)
│           └── pairings/
│               └── [id]/
│                   ├── page.tsx        (new)
│                   └── loading.tsx     (new)
e2e/
└── pairings.spec.ts                   (new)
```

### References

- [Source: epics.md#Epic 3, Story 3.2] — acceptance criteria
- [Source: ux-design-specification.md#PairingCard] — card layout
- [Source: ux-design-specification.md#MoodTabBar] — tab bar design
- [Source: ux-design-specification.md#PairingDetailView] — detail page
- [Source: prd.md#FR2] — View pairings within a mood
- [Source: prd.md#NFR2] — 500ms navigation
- [Source: prd.md#NFR17-21] — Accessibility

## Verification Checklist

| AC# | Description | Key Components | Tests |
|-----|-------------|----------------|-------|
| 1 | Pairing cards with coffee + vinyl | `src/components/shared/PairingCard.tsx` | `src/components/shared/PairingCard.test.tsx`, `e2e/pairings.spec.ts` |
| 2 | Click → pairing detail view | `src/app/moods/[slug]/pairings/[id]/page.tsx` | `e2e/pairings.spec.ts` |
| 3 | MoodTabBar for cross-mood nav | `src/components/shared/MoodTabBar.tsx` | `src/components/shared/MoodTabBar.test.tsx`, `e2e/pairings.spec.ts` |
| 4 | Screen reader + keyboard support | `src/components/shared/PairingCard.tsx`, `src/components/shared/MoodTabBar.tsx` | `src/components/shared/PairingCard.test.tsx`, `src/components/shared/MoodTabBar.test.tsx` |
