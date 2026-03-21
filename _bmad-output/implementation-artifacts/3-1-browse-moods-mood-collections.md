# Story 3.1: Browse Moods & Mood Collections

Status: done

## Story

As a visitor,
I want to browse all available moods and mood collections,
so that I can discover pairings that match how I'm feeling.

## Acceptance Criteria

1. **Given** I navigate to the moods page **When** the page loads **Then** I see all available mood collections displayed as MoodCollectionCards (e.g. "Slow Morning", "Creative Focus", "Evening Wind Down") **And** each card shows the mood name, a brief description, and the mood's accent colour **And** skeleton placeholders display while loading

2. **Given** I am on the moods page **When** I click on a MoodCollectionCard **Then** I am taken to that mood's collection page

3. **Given** I am on the homepage **When** the page loads **Then** I see featured moods highlighted via FeaturedPairingBlock components

4. **Given** I am browsing on mobile **When** I view the moods page **Then** mood collections are displayed in a responsive layout with proper spacing

5. **Given** I am using keyboard navigation or a screen reader **When** I browse moods **Then** all MoodCollectionCards are focusable, have descriptive labels, and announce mood names (NFR18, NFR19)

## Tasks / Subtasks

- [ ] Task 1: MoodCollectionCard component (AC: #1, #4, #5)
  - [ ] Create `src/components/shared/MoodCollectionCard.tsx` (Server Component)
  - [ ] Props: mood object with name, slug, description, colour, pairing count
  - [ ] Display: mood accent colour as background/gradient, name, description, pairing count badge
  - [ ] Link wraps entire card → `/moods/${slug}`
  - [ ] Hover state: subtle lift + accent glow
  - [ ] Responsive: full width on mobile, grid item on desktop
  - [ ] Accessible: descriptive aria-label, keyboard focusable
  - [ ] Unit test

- [ ] Task 2: MoodCollectionCardSkeleton component (AC: #1)
  - [ ] Create `src/components/shared/MoodCollectionCardSkeleton.tsx`
  - [ ] Matches MoodCollectionCard dimensions with shadcn Skeleton

- [ ] Task 3: Moods Browse Page (AC: #1, #2, #4, #5)
  - [ ] Create `src/app/moods/page.tsx` (Server Component)
  - [ ] Fetch all moods with pairing counts via Drizzle
  - [ ] Render responsive grid of MoodCollectionCards
  - [ ] Page title: "Discover Your Mood" with editorial font
  - [ ] Empty state if no moods exist
  - [ ] SEO metadata
  - [ ] Add `loading.tsx` with MoodCollectionCardSkeleton grid

- [ ] Task 4: Mood Collection Page — Placeholder (AC: #2)
  - [ ] Create `src/app/moods/[slug]/page.tsx` (Server Component)
  - [ ] Fetch mood by slug, return notFound() if missing
  - [ ] Display mood name, description, and accent colour header
  - [ ] Placeholder for pairings list (Story 3.2 fills this in)
  - [ ] SEO metadata via generateMetadata
  - [ ] Add `loading.tsx`

- [ ] Task 5: FeaturedPairingBlock component (AC: #3)
  - [ ] Create `src/components/shared/FeaturedPairingBlock.tsx` (Server Component)
  - [ ] Shows 2-3 featured mood cards on homepage
  - [ ] Editorial layout: large imagery area (gradient), mood name, tagline
  - [ ] Links to mood collection pages

- [ ] Task 6: Update Homepage (AC: #3)
  - [ ] Update `src/app/page.tsx` to include FeaturedPairingBlock section
  - [ ] Add "Discover by Mood" section with featured moods
  - [ ] Keep hero area, integrate naturally below it

- [ ] Task 7: E2E Tests (AC: #1–#5)
  - [ ] `e2e/moods.spec.ts`
    - [ ] Moods page loads with mood collection cards
    - [ ] Each card shows mood name, description, colour
    - [ ] Clicking a card navigates to mood collection page
    - [ ] Mood collection page shows mood details
    - [ ] Invalid mood slug shows 404
    - [ ] Page is keyboard navigable
    - [ ] Homepage shows featured moods section

## Dev Notes

### Route Structure

```
src/app/moods/
├── page.tsx          (new — moods browse page)
├── loading.tsx       (new — skeleton)
└── [slug]/
    ├── page.tsx      (new — mood collection page, pairings placeholder)
    └── loading.tsx   (new — skeleton)
```

### Database Queries

```typescript
// Moods with pairing counts
import { db } from "@/lib/db"
import { moods, mood_pairings } from "@/lib/db/schema/moods"
import { sql, eq } from "drizzle-orm"

const moodsWithCounts = await db
  .select({
    id: moods.id,
    name: moods.name,
    slug: moods.slug,
    description: moods.description,
    colour: moods.colour,
    pairingCount: sql<number>`count(${mood_pairings.id})::int`,
  })
  .from(moods)
  .leftJoin(mood_pairings, eq(moods.id, mood_pairings.mood_id))
  .groupBy(moods.id)
  .orderBy(moods.name)
```

### Mood Accent Colours (from seed data)

| Mood | Colour | Usage |
|------|--------|-------|
| Slow Morning | #E8A849 | Warm amber |
| Creative Focus | #C75D3A | Burnt orange |
| Evening Wind Down | #B54D2E | Deep copper |
| Rainy Sunday | #A68B6B | Muted brown |
| Weekend Energy | #E07452 | Vibrant coral |

Apply as card background gradient or accent stripe:
```typescript
<div style={{ backgroundColor: mood.colour }} className="..." />
// Or use as gradient:
<div className="bg-gradient-to-br" style={{ '--tw-gradient-from': mood.colour } as React.CSSProperties} />
```

### MoodCollectionCard Design

Per UX spec, each card should feel like an invitation:
- Mood accent colour as a prominent visual element (gradient or background)
- Mood name in `font-editorial` (DM Serif Display)
- Short description in `font-body` (Inter)
- Pairing count badge: "X pairings"
- Entire card is a link to `/moods/${slug}`

### FeaturedPairingBlock on Homepage

Show 2-3 mood cards in a hero-style layout. Use the first 3 moods from the database or pick specific ones. Editorial feel — large, visual, inviting.

### 5 Moods and 12 Pairings in Seed Data

- Slow Morning: 3 pairings
- Creative Focus: 3 pairings
- Evening Wind Down: 2 pairings
- Rainy Sunday: 2 pairings
- Weekend Energy: 2 pairings

### Next.js 16 Patterns

- `params` is a Promise — must `await params`
- `searchParams` is a Promise — must `await searchParams`
- Use `export const dynamic = "force-dynamic"` for CI compatibility

### What This Story Does NOT Include

- Pairing cards within mood collection page (Story 3.2)
- MoodTabBar for switching between moods (Story 3.2)
- Cross-referenced pairings on product pages (Story 3.3)
- Admin mood management

### Existing Components to Reuse

- `ProductCard` pattern — MoodCollectionCard follows same structure
- `ProductCardSkeleton` pattern — for MoodCollectionCardSkeleton
- `cn()` — `src/lib/utils.ts`
- `formatPenceToPounds` — if showing prices in featured block
- Lucide icons

### Project Structure Notes

New files:
```
src/
├── components/
│   └── shared/
│       ├── MoodCollectionCard.tsx          (new)
│       ├── MoodCollectionCard.test.tsx     (new)
│       ├── MoodCollectionCardSkeleton.tsx  (new)
│       ├── FeaturedPairingBlock.tsx        (new)
│       └── FeaturedPairingBlock.test.tsx   (new)
├── app/
│   ├── moods/
│   │   ├── page.tsx                       (new)
│   │   ├── loading.tsx                    (new)
│   │   └── [slug]/
│   │       ├── page.tsx                   (new — placeholder for 3.2)
│   │       └── loading.tsx                (new)
│   └── page.tsx                           (modified — add featured moods)
e2e/
└── moods.spec.ts                          (new)
```

### References

- [Source: epics.md#Epic 3, Story 3.1] — acceptance criteria
- [Source: ux-design-specification.md#MoodCollectionCard] — card design
- [Source: ux-design-specification.md#FeaturedPairingBlock] — homepage featured section
- [Source: prd.md#FR1, FR5] — Browse mood collections
- [Source: prd.md#NFR17-19] — Accessibility requirements

## Verification Checklist

| AC# | Description | Key Components | Tests |
|-----|-------------|----------------|-------|
| 1 | Mood collection cards grid | `src/components/shared/MoodCollectionCard.tsx`, `src/app/moods/page.tsx` | `src/components/shared/MoodCollectionCard.test.tsx`, `e2e/moods.spec.ts` |
| 2 | Click card → mood page | `src/app/moods/[slug]/page.tsx` | `e2e/moods.spec.ts` |
| 3 | Featured moods on homepage | `src/app/page.tsx` | `e2e/home.spec.ts` |
| 4 | Mobile responsive layout | `src/components/shared/MoodCollectionCard.tsx` | `e2e/moods.spec.ts` |
| 5 | Keyboard + screen reader support | `src/components/shared/MoodCollectionCard.tsx` | `src/components/shared/MoodCollectionCard.test.tsx`, `e2e/moods.spec.ts` |
