# Story 6.1: Cookie Consent & Privacy Policy

## Status: done

## Story

As a visitor,
I want to be informed about cookie usage and access the privacy policy,
so that I can make an informed choice about my data.

## Acceptance Criteria

1. **Cookie consent banner** — First visit shows banner at bottom explaining cookie usage with accept/reject options
2. **Preference persistence** — Selection stored in localStorage; banner does not reappear on subsequent visits
3. **Privacy policy page** — Route `/privacy` with data collection, usage, and user rights content
4. **Footer link** — Privacy policy accessible from footer (already exists)
5. **Keyboard accessible** — Banner focusable, all buttons operable via keyboard (NFR18)
6. **Screen reader support** — Banner announced, all options labelled clearly (NFR19)

## Dev Notes

### Existing Infrastructure
- Footer already links to `/privacy`
- No existing cookie consent or privacy page code

### Implementation Tasks

#### Task 1: Cookie Consent Banner
- `src/components/shared/CookieConsent.tsx` — Client component
- Shows at bottom of viewport, persists choice to localStorage
- Accept/Reject buttons
- role="dialog" with aria-label

#### Task 2: Privacy Policy Page
- `src/app/privacy/page.tsx` — Static content page
- Sections: data collection, cookies, user rights, contact

#### Task 3: Unit Tests
- Cookie banner: renders, stores preference, hides after choice

#### Task 4: E2E Tests
- Banner appears on first visit
- Banner hidden after accepting
- Privacy page accessible from footer

## Verification Checklist

| AC# | Description | Key Components | Tests |
|-----|-------------|----------------|-------|
| 1 | Cookie consent banner | `src/components/shared/CookieConsent.tsx` | `src/components/shared/CookieConsent.test.tsx`, `e2e/cookie-consent.spec.ts` |
| 2 | Preference persistence (localStorage) | `src/components/shared/CookieConsent.tsx` | `src/components/shared/CookieConsent.test.tsx`, `e2e/cookie-consent.spec.ts` |
| 3 | Privacy policy page | `src/app/privacy/page.tsx` | `e2e/cookie-consent.spec.ts` |
| 4 | Keyboard + screen reader accessible | `src/components/shared/CookieConsent.tsx` | `src/components/shared/CookieConsent.test.tsx`, `e2e/cookie-consent.spec.ts` |
