# Story 3.0: Site Navigation Shell

Status: done

## Story

As a visitor,
I want a persistent site-wide navigation header and footer,
so that I can easily navigate between sections of the site from any page.

## Acceptance Criteria

1. **Given** I am on any page **When** the page loads **Then** I see a sticky header with the site logo/name, navigation links (Coffee, Vinyl, Moods), and user actions (Sign in / My Account, Cart icon placeholder) **And** the header has a subtle shadow on scroll

2. **Given** I am on any page **When** I scroll down **Then** the header remains fixed at the top of the viewport

3. **Given** I am viewing on mobile **When** the page loads **Then** navigation links collapse into a hamburger menu **And** tapping the hamburger opens a slide-out drawer with all navigation links

4. **Given** I am on any page **When** I scroll to the bottom **Then** I see a footer with links: About, Privacy Policy, and site branding

5. **Given** I am using keyboard navigation **When** I interact with the header and footer **Then** all links and buttons are focusable and operable (NFR18)

6. **Given** I am logged in **When** I view the header **Then** I see "My Account" link instead of "Sign in" **And** a logout option is available

## Tasks / Subtasks

- [ ] Task 1: Header component (AC: #1, #2, #3, #5, #6)
  - [ ] Create `src/components/layout/Header.tsx` (Server Component wrapper + Client interactive parts)
  - [ ] Logo/site name linking to homepage
  - [ ] Desktop nav: Coffee, Vinyl, Moods links
  - [ ] Auth-aware: Sign in / My Account + Logout
  - [ ] Cart icon placeholder (no functionality yet — Story 4.1)
  - [ ] Sticky positioning with shadow on scroll
  - [ ] Responsive: hamburger menu on mobile (< lg breakpoint)
  - [ ] Unit test

- [ ] Task 2: MobileNav component (AC: #3, #5)
  - [ ] Create `src/components/layout/MobileNav.tsx` ("use client")
  - [ ] Hamburger button triggers slide-out drawer/sheet
  - [ ] All navigation links + auth actions
  - [ ] Close on link click or outside click
  - [ ] Accessible: focus trap, aria-expanded, esc to close
  - [ ] Unit test

- [ ] Task 3: Footer component (AC: #4, #5)
  - [ ] Create `src/components/layout/Footer.tsx` (Server Component)
  - [ ] Links: About, Privacy Policy
  - [ ] Site branding: "Brew & Bass" with tagline
  - [ ] Warm styling matching brand palette
  - [ ] Unit test

- [ ] Task 4: Update Root Layout (AC: #1, #4)
  - [ ] Update `src/app/layout.tsx` to include Header and Footer
  - [ ] Ensure proper page structure: Header → main content → Footer
  - [ ] Content area has proper min-height for footer push-down

- [ ] Task 5: Update Homepage (AC: #1)
  - [ ] Simplify `src/app/page.tsx` — remove inline nav links that are now in the header
  - [ ] Add hero section / featured content area appropriate for landing page
  - [ ] Keep auth-aware content but rely on header for navigation

- [ ] Task 6: E2E Tests (AC: #1–#6)
  - [ ] `e2e/navigation.spec.ts`
    - [ ] Header visible on homepage
    - [ ] Header visible on product pages
    - [ ] Navigation links work (Coffee, Vinyl, Moods)
    - [ ] Mobile hamburger menu opens and closes
    - [ ] Footer visible with correct links
    - [ ] Auth state reflected in header (signed in vs out)
    - [ ] Keyboard navigation through header links

## Dev Notes

### UX Spec — Header Layout

**Desktop:** Logo (left) | Coffee, Vinyl, Moods (centre) | Cart icon, Sign in/Account (right)
**Mobile:** Logo (left) | Cart icon (right) | Hamburger menu

The header should use the brand palette:
- Background: `var(--color-background)` (#FFF8F0)
- Text: foreground colour
- Active link: `var(--color-brand-primary)` (#D4722A)
- Shadow on scroll: `var(--shadow-subtle)`

### UX Spec — Footer

- Background: espresso brown (dark)
- Text: cream/light
- Simple layout: branding left, links right on desktop; stacked on mobile

### Sticky Header Implementation

```typescript
// Use CSS for sticky + shadow on scroll
<header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
```

Shadow on scroll can be done with a simple intersection observer or CSS-only approach using `border-b` that's always visible.

### Mobile Navigation — shadcn Sheet

Use shadcn `Sheet` component for the mobile slide-out drawer:
```bash
npx shadcn@latest add sheet
```

### Auth-Aware Header

Use `getCurrentUser()` from `src/lib/auth/session` (same pattern as homepage):

```typescript
import { getCurrentUser } from "@/lib/auth/session"

export default async function Header() {
  const user = await getCurrentUser()
  return (
    <header>
      {/* ... */}
      {user ? <AccountMenu user={user} /> : <SignInLink />}
    </header>
  )
}
```

### Typography

- Logo/brand: `font-editorial` (DM Serif Display)
- Nav links: `font-sans` (Plus Jakarta Sans)
- Footer text: `font-body` (Inter)

### Navigation Links

```typescript
const navLinks = [
  { href: "/products/coffee", label: "Coffee" },
  { href: "/products/vinyl", label: "Vinyl" },
  { href: "/moods", label: "Moods" },
]
```

### What This Story Does NOT Include

- Cart badge with item count (Story 4.1)
- Search in header (search is page-level, Story 2.3)
- MoodTabBar below header (Story 3.1)
- Breadcrumbs (Story 3.1/3.2)
- Subscriptions nav link (Epic 5)

### Existing Components to Reuse

- `LogoutButton` — `src/components/auth/logout-button.tsx`
- `getCurrentUser()` — `src/lib/auth/session`
- `cn()` — `src/lib/utils.ts`
- shadcn Button, Sheet (install Sheet)
- Lucide icons: `Menu`, `X`, `ShoppingCart`, `User`

### Project Structure Notes

New files:
```
src/components/layout/
├── Header.tsx              (new)
├── Header.test.tsx         (new)
├── MobileNav.tsx           (new — "use client")
├── MobileNav.test.tsx      (new)
├── Footer.tsx              (new)
└── Footer.test.tsx         (new)
src/app/layout.tsx          (modified — add Header + Footer)
src/app/page.tsx            (modified — simplify, remove inline nav)
e2e/navigation.spec.ts     (new)
```

### References

- [Source: ux-design-specification.md#Header] — header layout, responsive behaviour
- [Source: ux-design-specification.md#Footer] — footer layout and content
- [Source: architecture.md#Project Structure] — component locations, layout patterns
- [Source: prd.md#NFR17-18] — WCAG 2.1 AA, keyboard navigation

## Verification Checklist

| AC# | Description | Key Components | Tests |
|-----|-------------|----------------|-------|
| 1 | Sticky header with nav links | `src/components/layout/Header.tsx` | `src/components/layout/__tests__/Header.test.tsx`, `e2e/navigation.spec.ts` |
| 2 | Mobile hamburger menu | `src/components/layout/MobileNav.tsx` | `src/components/layout/__tests__/MobileNav.test.tsx`, `e2e/navigation.spec.ts` |
| 3 | Footer with links | `src/components/layout/Footer.tsx` | `src/components/layout/__tests__/Footer.test.tsx`, `e2e/navigation.spec.ts` |
| 4 | Auth-aware header state | `src/components/layout/Header.tsx` | `src/components/layout/__tests__/Header.test.tsx`, `e2e/navigation.spec.ts` |
| 5 | Keyboard navigation | `src/components/layout/Header.tsx` | `src/components/layout/__tests__/Header.test.tsx`, `e2e/navigation.spec.ts` |
