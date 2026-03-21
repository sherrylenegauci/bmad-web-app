# Story 8.3: Skip-to-Content Accessibility Link

Status: done

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a keyboard user,
I want a "Skip to main content" link that appears on Tab focus,
so that I can bypass the header navigation on every page.

## Acceptance Criteria

1. **Given** a user navigates the site using the keyboard **When** they press Tab on page load **Then** a "Skip to main content" link becomes visible at the top of the page

2. **Given** the skip link is focused **When** the user presses Enter **Then** focus moves to the main content area, bypassing the header and navigation

3. **Given** the skip link **When** not focused **Then** it is visually hidden but available to screen readers

## Tasks / Subtasks

- [ ] Task 1: Create SkipToContent component (AC: #1, #3)
  - [ ] Create `src/components/layout/SkipToContent.tsx` as a client component (`"use client"`)
  - [ ] Render an `<a>` element with `href="#main-content"` and text "Skip to main content"
  - [ ] Style with Tailwind: visually hidden by default using `sr-only`, visible on focus using `focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-background focus:text-foreground focus:ring-2 focus:ring-ring focus:rounded-md focus:shadow-md focus:outline-none`
  - [ ] Ensure the link sits above the sticky header (`z-[100]` vs header's `z-50`)

- [ ] Task 2: Add `id="main-content"` to `<main>` and render SkipToContent in root layout (AC: #2)
  - [ ] In `src/app/layout.tsx`, add `id="main-content"` and `tabIndex={-1}` to the existing `<main>` element (tabIndex allows programmatic focus on a non-interactive element)
  - [ ] Import and render `<SkipToContent />` as the first child inside `<body>`, before `<Header />`
  - [ ] Add `scroll-mt-16` to the `<main>` element so the content is not hidden behind the sticky header after skip

- [ ] Task 3: Unit test for SkipToContent component (AC: #1, #3)
  - [ ] Create `src/components/layout/SkipToContent.test.tsx`
  - [ ] Test: renders an anchor with `href="#main-content"` and text "Skip to main content"
  - [ ] Test: has `sr-only` class by default (visually hidden)
  - [ ] Test: has focus-related classes that override `sr-only` visibility (`focus:not-sr-only`)

- [ ] Task 4: Playwright E2E test for keyboard navigation (AC: #1, #2, #3)
  - [ ] Create `e2e/skip-to-content.spec.ts`
  - [ ] Test: on page load, the skip link is not visible (hidden via sr-only)
  - [ ] Test: pressing Tab makes the "Skip to main content" link visible
  - [ ] Test: pressing Enter on the focused skip link moves focus to the `#main-content` element
  - [ ] Test: verify the skip link works on at least one other page (e.g. `/products/coffee`) to confirm it is site-wide

## Dev Notes

### Current State Analysis

**Root layout (`src/app/layout.tsx`):**
- The `<main>` element exists but has no `id` attribute: `<main className="min-h-[calc(100vh-4rem)]">{children}</main>`
- No skip-to-content link exists anywhere in the app
- The `<Header />` is a server component rendered before `<main>`
- Header uses `className="sticky top-0 z-50"` -- the skip link must use `z-[100]` or higher to appear above it

**Existing accessibility patterns:**
- `sr-only` utility is used in `src/components/ui/sheet.tsx` and `src/components/ui/dialog.tsx` (Tailwind's built-in screen-reader-only class)
- `e2e/accessibility.spec.ts` runs axe-core accessibility scans on all pages -- adding a skip link will improve compliance
- The UX spec explicitly requires: "Verify skip link works on every page" in the keyboard testing section

**Tailwind `sr-only` utility:**
- `sr-only` applies: `position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border-width: 0`
- `not-sr-only` resets all of those properties to their defaults
- Using `focus:not-sr-only` makes the element visible only when focused -- this is the standard Tailwind pattern for skip links

### Architecture Compliance

- **Component library:** Tailwind utility classes for styling (no Radix/shadcn needed -- this is a simple anchor element)
- **Component location:** `src/components/layout/` -- aligns with Header, Footer, MobileNav, CartBadge, nav-links in the same directory
- **Testing:** Vitest for unit tests, Playwright for E2E (matches project conventions)
- **Accessibility:** WCAG 2.1 AA requires a mechanism to bypass repeated blocks of content (Success Criterion 2.4.1). A skip navigation link is the standard solution.
- **WCAG 2.4.1 (Bypass Blocks):** "A mechanism is available to bypass blocks of content that are repeated on multiple Web pages" -- this story directly addresses this requirement
- **NFR17:** WCAG 2.1 AA compliance across all user-facing pages
- **NFR18:** Full keyboard navigation support for all interactive elements

### Library & Framework Requirements

- No new libraries needed -- uses only Tailwind CSS utilities and native HTML anchor behaviour
- `tabIndex={-1}` on the `<main>` target is required for browsers to move focus to non-interactive elements via anchor hash navigation
- The `scroll-margin-top` (Tailwind `scroll-mt-16`) ensures the main content scrolls into view below the sticky header (64px / 4rem header height)

### UX Design Spec Requirements

From the UX design specification:
- "Landmark regions: `<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>` on every page" -- `<main>` already exists
- "Verify skip link works on every page" -- listed under keyboard testing requirements
- "Focus states: Visible focus ring using primary accent colour (2px solid) on all interactive elements for keyboard navigation" -- the skip link should use `ring-2 ring-ring` for a consistent focus ring

### File Structure Requirements

**Files to create:**
- `src/components/layout/SkipToContent.tsx` -- the skip-to-content link component
- `src/components/layout/SkipToContent.test.tsx` -- unit tests
- `e2e/skip-to-content.spec.ts` -- Playwright E2E tests

**Files to modify:**
- `src/app/layout.tsx` -- import SkipToContent, add `id="main-content"` and `tabIndex={-1}` to `<main>`, add `scroll-mt-16` class

### Testing Requirements

- **Unit tests (Vitest):** Verify the component renders the correct anchor element with proper href, text, and Tailwind classes for sr-only / focus:not-sr-only behaviour
- **E2E tests (Playwright):** Verify keyboard Tab reveals the link, Enter navigates focus to main content, and the link is hidden when not focused. Test on multiple pages.
- **Regression:** Existing `e2e/accessibility.spec.ts` axe scans should continue to pass (adding a skip link improves compliance, should not cause regressions)
- **No visual regression risk:** The link is invisible unless focused via keyboard, so it does not affect visual layout for mouse users

### Previous Story Intelligence

From Story 8.2 (Site Branding & Metadata):
- `src/app/layout.tsx` was recently modified to update metadata title template to `"%s | Brew & Bass"` and add a favicon
- The `<main>` tag in layout.tsx currently has no `id` attribute -- needs adding
- Story 8.1 added Sonner `<Toaster />` to layout.tsx as the last child in `<body>`
- Pattern established: layout components live in `src/components/layout/`

From Story 8.1 (Toast Notifications):
- Vitest mocking patterns for layout-level components are established
- E2E tests use `page.locator("main")` to check for main content visibility -- adding an `id` to `<main>` will not break these selectors

### Git Intelligence

Recent commits show:
- `67bde4f` fix: update E2E tests for new site title and toast overlay
- `1c11f02` feat: site branding & metadata with Brew & Bass title template (Story 8.2)
- `77df1c4` feat: toast notification system with Sonner variants (Story 8.1)
- Story 8.2 is currently in-progress on the `main` branch -- the layout.tsx file may have pending changes
- Pattern: feature commits use `feat:` prefix, Story 8.3 should follow the same convention

### Project Structure Notes

- Alignment with project structure: component goes in `src/components/layout/` alongside existing layout components (Header, Footer, MobileNav, CartBadge)
- No conflicts with existing patterns -- this is a new component that plugs into the root layout
- The component is simple enough that it does not need Zustand state, context providers, or server-side data fetching

### References

- [Source: _bmad-output/planning-artifacts/epics-ux-improvements.md -- Story 8.3 acceptance criteria, UX-FR4]
- [Source: _bmad-output/planning-artifacts/ux-design-specification.md -- Accessibility section: landmark regions, skip link testing, focus states]
- [Source: src/app/layout.tsx -- Current root layout with Header, main, Footer structure]
- [Source: src/components/layout/Header.tsx -- Sticky header with z-50]
- [Source: e2e/accessibility.spec.ts -- Existing axe-core accessibility tests]
- [WCAG 2.1 Success Criterion 2.4.1: Bypass Blocks](https://www.w3.org/WAI/WCAG21/Understanding/bypass-blocks.html)
- [Tailwind CSS sr-only utility](https://tailwindcss.com/docs/screen-readers)

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List

## Verification Checklist

| AC# | Description | Key Components | Tests |
|-----|-------------|----------------|-------|
| 1 | Skip link to main content | `src/components/layout/SkipToContent.tsx` | `src/components/layout/SkipToContent.test.tsx`, `e2e/skip-to-content.spec.ts` |
| 2 | Visually hidden until focused | `src/components/layout/SkipToContent.tsx` | `src/components/layout/SkipToContent.test.tsx` |
