# Story 8.4: Breadcrumbs on Product & Mood Detail Pages

Status: done

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a user,
I want breadcrumb navigation on product and mood detail pages,
so that I can easily navigate back to the parent category and always know where I am in the site hierarchy.

## Acceptance Criteria

1. **Given** a user is on a coffee product detail page (e.g. `/products/coffee/ethiopian-yirgacheffe`) **When** the page renders **Then** breadcrumbs show: Home > Coffee > Ethiopian Yirgacheffe **And** each segment is a clickable link except the current page

2. **Given** a user is on a vinyl product detail page (e.g. `/products/vinyl/blue-train`) **When** the page renders **Then** breadcrumbs show: Home > Vinyl > [Album Title]

3. **Given** a user is on a mood detail page (e.g. `/moods/slow-morning`) **When** the page renders **Then** breadcrumbs show: Home > Moods > Slow Morning

4. **Given** a user is on a pairing detail page (e.g. `/moods/slow-morning/pairings/1`) **When** the page renders **Then** breadcrumbs show: Home > Moods > Slow Morning > Pairing

5. **Given** the breadcrumb component **When** rendered **Then** it uses semantic `<nav aria-label="Breadcrumb">` with `<ol>` and `<li>` structure **And** the current (last) segment has `aria-current="page"`

6. **Given** any page with breadcrumbs **When** the page is viewed on a mobile viewport (<640px) **Then** breadcrumbs are truncated to show only the immediate parent and current page (e.g. "Coffee > Ethiopian Yirgacheffe")

7. **Given** any page with breadcrumbs **When** the page source is inspected **Then** a `<script type="application/ld+json">` block contains valid Schema.org BreadcrumbList structured data matching the visible breadcrumb trail

## Tasks / Subtasks

- [ ] Task 1: Create the reusable Breadcrumbs component (AC: #5, #6)
  - [ ] Create `src/components/shared/Breadcrumbs.tsx` as a React Server Component
  - [ ] Accept a `items` prop: array of `{ label: string; href?: string }` where the last item has no `href` (current page)
  - [ ] Render `<nav aria-label="Breadcrumb">` wrapping an `<ol>` with `<li>` children
  - [ ] Each non-current item renders a `<Link>` (Next.js `next/link`); the current item renders a `<span aria-current="page">`
  - [ ] Use a separator between items via a `<span aria-hidden="true">` using ChevronRight icon from lucide-react (already installed)
  - [ ] Style with Tailwind: `text-sm text-muted-foreground`, links get `hover:text-foreground transition-colors`, current item is `text-foreground font-medium`
  - [ ] On mobile (`sm:` breakpoint), hide all items except the immediate parent and current page using `hidden sm:inline` on earlier items
  - [ ] When truncated on mobile, show an ellipsis indicator before the parent item

- [ ] Task 2: Create the BreadcrumbJsonLd component (AC: #7)
  - [ ] Create `src/components/shared/BreadcrumbJsonLd.tsx` as a React Server Component
  - [ ] Accept the same `items` array as the Breadcrumbs component
  - [ ] Render a `<script type="application/ld+json">` block with Schema.org `BreadcrumbList` format
  - [ ] Each item maps to a `ListItem` with `position`, `name`, and `item` (URL) fields
  - [ ] Use the site's base URL from `process.env.NEXT_PUBLIC_BASE_URL` or default to `https://brewandbass.com` for `item` URLs
  - [ ] The last item (current page) should still have the `item` URL set to the canonical page URL

- [ ] Task 3: Add breadcrumbs to the coffee detail page (AC: #1)
  - [ ] In `src/app/products/coffee/[slug]/page.tsx`:
    - [ ] Import `Breadcrumbs` and `BreadcrumbJsonLd`
    - [ ] Add breadcrumb items: `[{ label: "Home", href: "/" }, { label: "Coffee", href: "/products/coffee" }, { label: product.name }]`
    - [ ] Place `<Breadcrumbs>` above the existing "Back to Coffee Collection" link
    - [ ] Remove the existing "Back to Coffee Collection" `<Link>` with `<ArrowLeft>` icon (breadcrumbs replace this navigation)
    - [ ] Remove the `ArrowLeft` import from lucide-react if no longer used
    - [ ] Place `<BreadcrumbJsonLd>` alongside the breadcrumbs
  - [ ] Verify the page still renders correctly with no layout regressions

- [ ] Task 4: Add breadcrumbs to the vinyl detail page (AC: #2)
  - [ ] In `src/app/products/vinyl/[slug]/page.tsx`:
    - [ ] Import `Breadcrumbs` and `BreadcrumbJsonLd`
    - [ ] Add breadcrumb items: `[{ label: "Home", href: "/" }, { label: "Vinyl", href: "/products/vinyl" }, { label: product.title }]`
    - [ ] Place `<Breadcrumbs>` above the product content, removing the existing "Back to Vinyl Collection" link
    - [ ] Remove the `ArrowLeft` import from lucide-react if no longer used
    - [ ] Place `<BreadcrumbJsonLd>` alongside the breadcrumbs

- [ ] Task 5: Add breadcrumbs to the mood detail page (AC: #3)
  - [ ] In `src/app/moods/[slug]/page.tsx`:
    - [ ] Import `Breadcrumbs` and `BreadcrumbJsonLd`
    - [ ] Add breadcrumb items: `[{ label: "Home", href: "/" }, { label: "Moods", href: "/moods" }, { label: mood.name }]`
    - [ ] Place `<Breadcrumbs>` below the mood accent banner, removing the existing "Back to Moods" link
    - [ ] Remove the `ArrowLeft` import from lucide-react if no longer used
    - [ ] Place `<BreadcrumbJsonLd>` alongside the breadcrumbs

- [ ] Task 6: Add breadcrumbs to the pairing detail page (AC: #4)
  - [ ] In `src/app/moods/[slug]/pairings/[id]/page.tsx`:
    - [ ] Import `Breadcrumbs` and `BreadcrumbJsonLd`
    - [ ] Add breadcrumb items: `[{ label: "Home", href: "/" }, { label: "Moods", href: "/moods" }, { label: pairing.mood_name, href: "/moods/" + pairing.mood_slug }, { label: "Pairing" }]`
    - [ ] Place `<Breadcrumbs>` below the mood accent banner, removing the existing "Back to {mood_name}" link
    - [ ] Remove the `ArrowLeft` import from lucide-react if no longer used
    - [ ] Place `<BreadcrumbJsonLd>` alongside the breadcrumbs

- [ ] Task 7: Unit tests for Breadcrumbs component (AC: #5, #6)
  - [ ] Create `src/components/shared/Breadcrumbs.test.tsx`
  - [ ] Test: renders nav element with `aria-label="Breadcrumb"`
  - [ ] Test: renders ol with li children for each item
  - [ ] Test: non-current items render as links with correct href
  - [ ] Test: current (last) item renders as span with `aria-current="page"`
  - [ ] Test: separators have `aria-hidden="true"`
  - [ ] Test: single-item breadcrumb renders correctly (edge case)
  - [ ] Test: mobile truncation hides early items (verify CSS classes)

- [ ] Task 8: Unit tests for BreadcrumbJsonLd component (AC: #7)
  - [ ] Create `src/components/shared/BreadcrumbJsonLd.test.tsx`
  - [ ] Test: renders a script tag with `type="application/ld+json"`
  - [ ] Test: JSON-LD output has `@type: "BreadcrumbList"` and correct `itemListElement` array
  - [ ] Test: each ListItem has correct `position`, `name`, and `item` values
  - [ ] Test: positions are 1-indexed and sequential

- [ ] Task 9: Playwright E2E tests for breadcrumb navigation (AC: #1-#5, #7)
  - [ ] Create `e2e/breadcrumbs.spec.ts`
  - [ ] Test: coffee detail page shows breadcrumbs "Home > Coffee > [Product Name]"
  - [ ] Test: vinyl detail page shows breadcrumbs "Home > Vinyl > [Album Title]"
  - [ ] Test: mood detail page shows breadcrumbs "Home > Moods > [Mood Name]"
  - [ ] Test: pairing detail page shows breadcrumbs "Home > Moods > [Mood Name] > Pairing"
  - [ ] Test: clicking "Coffee" breadcrumb link navigates to `/products/coffee`
  - [ ] Test: clicking "Home" breadcrumb link navigates to `/`
  - [ ] Test: clicking "Moods" breadcrumb link on pairing page navigates to `/moods`
  - [ ] Test: current page item is not a link (no `<a>` tag)
  - [ ] Test: nav element has `aria-label="Breadcrumb"` (accessibility check)
  - [ ] Test: JSON-LD script block is present with `BreadcrumbList` type on a detail page

## Dev Notes

### Current State Analysis

**Existing "back" navigation on detail pages:**
- Coffee detail page (`src/app/products/coffee/[slug]/page.tsx`): Has a `<Link href="/products/coffee">` with `<ArrowLeft>` icon and text "Back to Coffee Collection" — styled as `mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground`
- Vinyl detail page (`src/app/products/vinyl/[slug]/page.tsx`): Has a `<Link href="/products/vinyl">` with `<ArrowLeft>` icon and text "Back to Vinyl Collection" — same styling
- Mood detail page (`src/app/moods/[slug]/page.tsx`): Has a `<Link href="/moods">` with `<ArrowLeft>` icon and text "Back to Moods" — same styling, placed below the mood accent banner
- Pairing detail page (`src/app/moods/[slug]/pairings/[id]/page.tsx`): Has a `<Link href={/moods/${pairing.mood_slug}}>` with `<ArrowLeft>` icon and text "Back to {mood_name}" — placed below the mood accent banner

These "Back to..." links will be **replaced** by the breadcrumb component, which provides richer navigation context (multiple levels, not just parent).

**No existing breadcrumb component:**
- No `src/components/ui/breadcrumb.tsx` exists (not installed from shadcn/ui)
- No breadcrumb component in `src/components/shared/`
- Decision: Create a custom lightweight server component rather than installing shadcn/ui breadcrumb, because the requirements are simple (static server-rendered list) and adding a client-side component is unnecessary overhead

**Pages that will NOT get breadcrumbs (per UX spec):**
- Homepage (`/`)
- Coffee collection page (`/products/coffee`)
- Vinyl collection page (`/products/vinyl`)
- Moods collection page (`/moods`)
- Account pages (out of scope for this story)

### Architecture Compliance

- **Component library:** shadcn/ui (Radix UI + Tailwind) — custom Breadcrumbs component will follow shadcn/ui styling conventions (Tailwind classes, CSS custom properties)
- **Rendering:** Server Components — breadcrumbs are static based on route data, no client-side interactivity needed. No `"use client"` directive.
- **Routing:** Next.js 16 App Router with `params: Promise<{}>` pattern (already used in all detail pages)
- **Accessibility:** WCAG 2.1 AA — semantic `<nav>`, `<ol>/<li>`, `aria-label`, `aria-current` per WAI-ARIA breadcrumb pattern
- **SEO:** Schema.org BreadcrumbList JSON-LD for search engine rich results
- **Error handling:** Server Actions return `{ success, data?, error? }` — not relevant to breadcrumbs (no server actions involved)
- **Testing:** Vitest for unit tests, Playwright for E2E

### Library & Framework Requirements

- **Next.js 16.1.6** — App Router with Server Components, `next/link` for breadcrumb links
- **React 19.2.4** — Server Component rendering (no useState/useEffect needed)
- **lucide-react v0.577.0** — `ChevronRight` icon for separator (already installed, used elsewhere in the app)
- **Tailwind CSS** — responsive breakpoint classes (`sm:`, `hidden`, `inline-flex`) for mobile truncation
- **No additional packages required** — this is a pure UI component with no external dependencies

### UX Design Spec Requirements

From the UX design specification:

**Breadcrumbs format:** `Home > [Category] > [Item Name]` — using ">" separator, warm secondary text colour (`text-muted-foreground`).

**When shown:** Product detail pages, pairing detail pages. Not on homepage or top-level browse pages.

**Mobile behaviour:** Truncated to show only parent > current. Full breadcrumb on desktop. This means on a pairing page (`Home > Moods > Slow Morning > Pairing`), mobile shows only `Slow Morning > Pairing`.

**Ghost button styling** for breadcrumb links (per UX spec button hierarchy): Tertiary/navigational actions use understated styling — text links without borders.

### File Structure Requirements

**Files to create:**
- `src/components/shared/Breadcrumbs.tsx` — Reusable breadcrumb nav component
- `src/components/shared/BreadcrumbJsonLd.tsx` — Schema.org JSON-LD structured data component
- `src/components/shared/Breadcrumbs.test.tsx` — Unit tests for Breadcrumbs
- `src/components/shared/BreadcrumbJsonLd.test.tsx` — Unit tests for BreadcrumbJsonLd
- `e2e/breadcrumbs.spec.ts` — Playwright E2E tests

**Files to modify:**
- `src/app/products/coffee/[slug]/page.tsx` — Add breadcrumbs, remove "Back to Coffee Collection" link and ArrowLeft import
- `src/app/products/vinyl/[slug]/page.tsx` — Add breadcrumbs, remove "Back to Vinyl Collection" link and ArrowLeft import
- `src/app/moods/[slug]/page.tsx` — Add breadcrumbs, remove "Back to Moods" link and ArrowLeft import
- `src/app/moods/[slug]/pairings/[id]/page.tsx` — Add breadcrumbs, remove "Back to {mood_name}" link and ArrowLeft import

**Files to delete:**
- None

### Testing Requirements

- **Unit tests (Vitest):** Breadcrumbs component — semantic structure, accessibility attributes, link rendering, current page state. BreadcrumbJsonLd — valid JSON-LD output, correct schema structure.
- **E2E tests (Playwright):** Navigate to each detail page type, verify breadcrumb text content, verify link navigation works, verify JSON-LD presence. Use seeded data: "Ethiopian Yirgacheffe" (coffee slug: `ethiopian-yirgacheffe`), "Slow Morning" (mood slug: `slow-morning`) are known seed values from existing E2E tests.
- **Accessibility:** Ensure `axe-core` scans (existing `e2e/accessibility.spec.ts`) continue to pass — the semantic breadcrumb pattern should improve, not regress, accessibility scores.
- **No regressions:** Existing E2E tests in `products-coffee.spec.ts`, `products-vinyl.spec.ts`, `moods.spec.ts`, `pairings.spec.ts` must still pass. These tests navigate to detail pages and check content but do NOT assert "Back to..." link text, so removing those links should be safe. The `products-coffee.spec.ts` test "clicking a product card navigates to detail page" navigates to `/products/coffee/ethiopian-yirgacheffe` and checks `h1` text — no breadcrumb assertions exist.

### Previous Story Intelligence

From Story 8.1 (Toast Notification System):
- Sonner Toaster added to root layout — no conflicts with breadcrumbs
- Pattern established: modify page files by importing shared components and integrating into JSX
- Testing approach: unit tests for component logic, E2E for user-visible behaviour
- All 604+ unit tests currently passing

From Story 8.2 (Site Branding & Metadata):
- Title template `"%s | Brew & Bass"` applied to root layout — breadcrumbs don't affect metadata
- Dynamic `generateMetadata` functions exist on all 4 detail pages — no changes needed to metadata
- Pattern: detail pages use `params: Promise<{}>` with `await params` destructuring

### Git Intelligence

Recent commits:
- `67bde4f` fix: update E2E tests for new site title and toast overlay
- `1c11f02` feat: site branding & metadata with Brew & Bass title template (Story 8.2)
- `77df1c4` feat: toast notification system with Sonner variants (Story 8.1)
- `99c18e4` docs: add performance testing section to AI audit document (#48)

Patterns observed:
- Feature commits use `feat:` prefix with story reference
- E2E test fixes in separate commit when needed
- Commit messages reference story number in parentheses

### Project Structure Notes

- Alignment with unified project structure: `src/components/shared/` for reusable components, `e2e/` for Playwright tests
- Breadcrumbs and BreadcrumbJsonLd are separate components following single-responsibility principle
- JSON-LD is a separate component (not embedded in Breadcrumbs) to allow pages to include structured data independently if needed
- No conflicts with existing navigation patterns — the `<ArrowLeft>` back links being replaced are standalone elements, not part of a shared component

### References

- [Source: _bmad-output/planning-artifacts/epics-ux-improvements.md -- Story 8.4 acceptance criteria, UX-FR5]
- [Source: _bmad-output/planning-artifacts/ux-design-specification.md -- Line 1002: Breadcrumbs format, when shown, mobile truncation]
- [Source: _bmad-output/planning-artifacts/ux-design-specification.md -- Line 623: Journey Patterns breadcrumb context]
- [Source: _bmad-output/planning-artifacts/ux-design-specification.md -- Line 887: Ghost button styling for breadcrumb links]
- [Source: src/app/products/coffee/[slug]/page.tsx -- Current "Back to Coffee Collection" link, lines 56-62]
- [Source: src/app/products/vinyl/[slug]/page.tsx -- Current "Back to Vinyl Collection" link, lines 56-62]
- [Source: src/app/moods/[slug]/page.tsx -- Current "Back to Moods" link, lines 133-139]
- [Source: src/app/moods/[slug]/pairings/[id]/page.tsx -- Current "Back to {mood_name}" link, lines 93-99]
- [Source: e2e/products-coffee.spec.ts -- Existing E2E tests to verify no regression]
- [Source: e2e/moods.spec.ts -- Existing E2E tests for mood pages]
- [Source: e2e/pairings.spec.ts -- Existing E2E tests for pairing pages]

## Dev Agent Record

### Agent Model Used

Claude Opus 4.6

### Debug Log References

### Completion Notes List

### File List

## Verification Checklist

| AC# | Description | Key Components | Tests |
|-----|-------------|----------------|-------|
| 1 | Breadcrumbs on product pages | `src/components/shared/Breadcrumbs.tsx` | `src/components/shared/Breadcrumbs.test.tsx`, `e2e/breadcrumbs.spec.ts` |
| 2 | Breadcrumbs on mood pages | `src/components/shared/Breadcrumbs.tsx` | `e2e/breadcrumbs.spec.ts` |
| 3 | JSON-LD structured data | `src/components/shared/BreadcrumbJsonLd.tsx` | `src/components/shared/BreadcrumbJsonLd.test.tsx` |
