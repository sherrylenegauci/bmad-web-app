# Story 8.2: Site Branding & Metadata

Status: done

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a user,
I want to see "Brew & Bass" as the site name in my browser tab and a recognisable favicon,
So that I can identify the site among my open tabs.

## Acceptance Criteria

1. **Given** a user opens any page on the site **When** the page loads **Then** the browser tab displays "Brew & Bass" (or "Page Title | Brew & Bass" for subpages) **And** a branded favicon is displayed in the tab

2. **Given** the root layout metadata **When** inspected **Then** the `<title>` default is "Brew & Bass" and the description mentions coffee and vinyl pairings

## Tasks / Subtasks

- [ ] Task 1: Update root layout metadata with title template (AC: #1, #2)
  - [ ] Change `metadata.title` from `"Sherrylenegauci"` to a `title` object with `template: "%s | Brew & Bass"` and `default: "Brew & Bass"`
  - [ ] Update `metadata.description` to explicitly mention coffee and vinyl pairings (current value: "Coffee & Vinyl - curated pairings for every mood" -- confirm this satisfies AC #2 or improve it)
  - [ ] Verify the title template pattern renders "Brew & Bass" on the homepage and "Page Title | Brew & Bass" on subpages

- [ ] Task 2: Create or update favicon in `public/` (AC: #1)
  - [ ] No branded favicon currently exists -- only default Next.js SVGs (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`)
  - [ ] Create a simple branded `favicon.ico` (or `icon.svg`) in `public/` that represents Brew & Bass (coffee cup + vinyl record motif or simple "B&B" text mark)
  - [ ] Optionally add `apple-touch-icon.png` (180x180) and `icon-192.png` / `icon-512.png` for PWA/mobile bookmarks
  - [ ] Add `icons` metadata to root layout if using the Next.js metadata API approach, or place `favicon.ico` in `src/app/` for automatic detection

- [ ] Task 3: Update subpage metadata to use title template (AC: #1)
  - [ ] **Static metadata pages** -- remove the hardcoded `| Brew & Bass` suffix since the root template will append it automatically:
    - [ ] `src/app/privacy/page.tsx` -- change `"Privacy Policy | Brew & Bass"` to `"Privacy Policy"`
    - [ ] `src/app/account/privacy/page.tsx` -- change `"Privacy Settings | Brew & Bass"` to `"Privacy Settings"`
    - [ ] `src/app/products/vinyl/page.tsx` -- change `"Vinyl Collection | Brew & Bass"` to `"Vinyl Collection"`
    - [ ] `src/app/products/coffee/page.tsx` -- change `"Coffee Collection | Brew & Bass"` to `"Coffee Collection"`
    - [ ] `src/app/moods/page.tsx` -- change `"Discover Your Mood | Brew & Bass"` to `"Discover Your Mood"`
  - [ ] **Dynamic metadata pages** -- remove the `| Brew & Bass` suffix from generated titles:
    - [ ] `src/app/products/vinyl/[slug]/page.tsx` -- change `` `${product.title} by ${product.artist} | Vinyl | Brew & Bass` `` to `` `${product.title} by ${product.artist} | Vinyl` ``
    - [ ] `src/app/products/coffee/[slug]/page.tsx` -- change `` `${product.name} | Coffee | Brew & Bass` `` to `` `${product.name} | Coffee` ``
    - [ ] `src/app/moods/[slug]/page.tsx` -- change `` `${mood.name} | Moods | Brew & Bass` `` to `` `${mood.name} | Moods` ``
    - [ ] `src/app/moods/[slug]/pairings/[id]/page.tsx` -- change `` `${pairing.coffee_name} × ${pairing.vinyl_title} | ${pairing.mood_name} | Brew & Bass` `` to `` `${pairing.coffee_name} × ${pairing.vinyl_title} | ${pairing.mood_name}` ``
  - [ ] **Not-found fallback titles** -- keep simple titles like `"Vinyl Not Found"`, `"Coffee Not Found"`, `"Mood Not Found"`, `"Pairing Not Found"` as-is (the template will append `| Brew & Bass` automatically)

- [ ] Task 4: Add unit tests for metadata (AC: #1, #2)
  - [ ] Create `src/app/layout.test.ts` (or add to existing test file) to verify:
    - [ ] Root metadata `title.default` equals `"Brew & Bass"`
    - [ ] Root metadata `title.template` equals `"%s | Brew & Bass"`
    - [ ] Root metadata `description` contains "coffee" and "vinyl" and "pairings"
  - [ ] Add tests for subpage metadata exports to confirm they no longer contain `| Brew & Bass` suffix (the template handles it)

- [ ] Task 5: Verify E2E that title renders correctly (AC: #1)
  - [ ] Add an E2E test (or extend existing) that navigates to the homepage and asserts `page.title()` equals `"Brew & Bass"`
  - [ ] Add an E2E assertion for a subpage (e.g. `/products/coffee`) that `page.title()` equals `"Coffee Collection | Brew & Bass"`
  - [ ] Verify favicon is served by checking the `<link rel="icon">` element in the rendered HTML

## Dev Notes

### Current State Analysis

**Root layout metadata (`src/app/layout.tsx`):**
- `title: "Sherrylenegauci"` -- not branded, needs to change to "Brew & Bass"
- `description: "Coffee & Vinyl - curated pairings for every mood"` -- already mentions coffee and vinyl pairings, may satisfy AC #2 as-is or could be improved

**Favicon status (`public/`):**
- No `favicon.ico` or branded icon exists
- Only default Next.js placeholder SVGs: `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`
- Next.js auto-detects `favicon.ico` in `src/app/` or `public/` -- placing one there is sufficient

**Existing page metadata (10 pages export metadata):**
- All subpages already use the `"Page Title | Brew & Bass"` pattern manually
- Once the root template is set to `"%s | Brew & Bass"`, all subpage titles must drop the `| Brew & Bass` suffix to avoid duplication like `"Coffee Collection | Brew & Bass | Brew & Bass"`
- Static metadata pages (5): `privacy`, `account/privacy`, `products/vinyl`, `products/coffee`, `moods`
- Dynamic metadata pages (4): `products/vinyl/[slug]`, `products/coffee/[slug]`, `moods/[slug]`, `moods/[slug]/pairings/[id]`
- Not-found fallback titles (4): `"Vinyl Not Found"`, `"Coffee Not Found"`, `"Mood Not Found"`, `"Pairing Not Found"` -- these are fine as-is since the template appends the suffix

### Architecture Compliance

- **Next.js Metadata API:** Using the `title: { template, default }` pattern is the idiomatic Next.js approach for consistent title formatting
- **Favicon:** Next.js App Router auto-resolves `favicon.ico` from `src/app/` or `public/` -- no manual `<link>` tag needed in layout
- **Testing:** Vitest for unit tests (metadata exports are plain objects, easy to test), Playwright for E2E title assertions

### File Structure

**Files to modify:**
- `src/app/layout.tsx` -- update metadata title to `{ template, default }` format, update description, optionally add `icons` metadata
- `src/app/privacy/page.tsx` -- remove `| Brew & Bass` from title
- `src/app/account/privacy/page.tsx` -- remove `| Brew & Bass` from title
- `src/app/products/vinyl/page.tsx` -- remove `| Brew & Bass` from title
- `src/app/products/vinyl/[slug]/page.tsx` -- remove `| Brew & Bass` from generated title
- `src/app/products/coffee/page.tsx` -- remove `| Brew & Bass` from title
- `src/app/products/coffee/[slug]/page.tsx` -- remove `| Brew & Bass` from generated title
- `src/app/moods/page.tsx` -- remove `| Brew & Bass` from title
- `src/app/moods/[slug]/page.tsx` -- remove `| Brew & Bass` from generated title
- `src/app/moods/[slug]/pairings/[id]/page.tsx` -- remove `| Brew & Bass` from generated title

**Files to create:**
- `public/favicon.ico` (or `src/app/favicon.ico`) -- branded favicon
- Optionally: `public/apple-touch-icon.png`, `public/icon-192.png`, `public/icon-512.png`
- `src/app/layout.test.ts` -- unit tests for root metadata
- E2E test file or additions to existing E2E spec for title verification

### Testing Requirements

- **Unit tests:** Verify metadata exports are correct (title template, default, description content)
- **E2E tests:** Verify rendered `<title>` tag on homepage and at least one subpage
- **Regression:** Ensure no subpage title has double `| Brew & Bass` suffix after migration
- **Favicon:** Verify favicon is served (E2E can check for `<link rel="icon">` in DOM)

### References

- [Source: _bmad-output/planning-artifacts/epics-ux-improvements.md -- Story 8.2 acceptance criteria]
- [Source: src/app/layout.tsx -- Current root metadata: title "Sherrylenegauci", description about coffee & vinyl]
- [Source: src/app/products/vinyl/page.tsx, coffee/page.tsx, moods/page.tsx, privacy/page.tsx, account/privacy/page.tsx -- Static metadata with hardcoded "| Brew & Bass" suffix]
- [Source: src/app/products/vinyl/[slug]/page.tsx, coffee/[slug]/page.tsx, moods/[slug]/page.tsx, moods/[slug]/pairings/[id]/page.tsx -- Dynamic metadata with hardcoded "| Brew & Bass" suffix]
- [Next.js Metadata API: title.template documentation](https://nextjs.org/docs/app/api-reference/functions/generate-metadata#title)

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List

## Verification Checklist

| AC# | Description | Key Components | Tests |
|-----|-------------|----------------|-------|
| 1 | Site metadata + Open Graph | `src/app/layout.tsx` | `src/app/layout.test.ts` |
| 2 | Favicon and brand assets | `src/app/icon.tsx` | Visual verification |
