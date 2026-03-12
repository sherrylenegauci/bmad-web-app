---
stepsCompleted: ['step-01-validate-prerequisites', 'step-02-design-epics', 'step-03-create-stories', 'step-04-final-validation']
inputDocuments: ['prd.md', 'architecture.md', 'ux-design-specification.md']
---

# sherrylenegauci - Epic Breakdown (UX Improvements & Integration Testing)

## Overview

This document provides the epic and story breakdown for UX improvements and integration testing, building on the completed MVP (Epics 1-7). Requirements are drawn from the PRD, UX Design spec, Architecture doc, and a QA audit of the existing test suite.

## Requirements Inventory

### Functional Requirements

- FR17: Users can add coffee and vinyl products to a unified cart
- FR18: Users can view, update quantities, and remove items from their cart
- FR19: Users can proceed through checkout with mocked payment integration
- FR20: Users can receive order confirmation after successful checkout
- FR24: Users can manage their subscription (pause, cancel, change plan)
- FR8: Users can view near-real-time stock availability for all products
- FR9: Users can search and filter products by category, price, and attributes

### NonFunctional Requirements

- NFR1: Initial page load completes within 2 seconds on standard UK broadband (50Mbps+)
- NFR5: Product images lazy-loaded and optimised to under 200KB per image
- NFR17: WCAG 2.1 AA compliance across all user-facing pages
- NFR18: Full keyboard navigation support for all interactive elements
- NFR19: Screen reader compatible with semantic HTML and ARIA labels
- NFR25: Graceful error handling — users see friendly error messages, never stack traces

### Additional Requirements

- UX-FR1: Toast notifications for successful user actions (add to cart, profile save, subscription changes)
- UX-FR2: Toast error/warning variants for failed operations (red/yellow styling)
- UX-FR3: Site metadata — correct brand title "Brew & Bass" in browser tab + proper favicon
- UX-FR4: Skip-to-content accessibility link for keyboard navigation
- UX-FR5: Breadcrumbs on product detail pages and mood detail pages
- UX-FR6: Custom 404 and 500 error pages with brand styling and navigation
- UX-FR7: Image blur placeholders for improved perceived loading performance
- UX-FR8: Search loading indicator during results fetch
- UX-FR9: Product card hover animations (scale, shadow transitions)
- QA-FR1: Integration tests for checkout flow (stock validation → payment → stock decrement with real DB)
- QA-FR2: Integration tests for stock concurrency (race conditions on last-item checkout)
- QA-FR3: Integration tests for subscription transaction atomicity (TOCTOU prevention)
- QA-FR4: Integration tests for auth full flow (register → hash → login → session with real DB)
- QA-FR5: Integration tests for database query filters (real SQL WHERE/JOIN logic)

### FR Coverage Map

| Requirement | Epic | Description |
|-------------|------|-------------|
| UX-FR1 | Epic 8 | Toast notifications for successful actions |
| UX-FR2 | Epic 8 | Toast error/warning variants |
| UX-FR3 | Epic 8 | Site title "Brew & Bass" + favicon |
| UX-FR4 | Epic 8 | Skip-to-content link |
| UX-FR5 | Epic 8 | Breadcrumbs on detail pages |
| UX-FR6 | Epic 8 | Custom 404 & 500 error pages |
| UX-FR7 | Epic 8 | Image blur placeholders |
| UX-FR8 | Epic 8 | Search loading indicator |
| UX-FR9 | Epic 8 | Product card hover animations |
| QA-FR1 | Epic 9 | Checkout flow integration tests |
| QA-FR2 | Epic 9 | Stock concurrency tests |
| QA-FR3 | Epic 9 | Subscription atomicity tests |
| QA-FR4 | Epic 9 | Auth flow integration tests |
| QA-FR5 | Epic 9 | Query filter integration tests |

## Epic List

### Epic 8: UX Polish & Accessibility
Users experience a polished, accessible interface with clear feedback on actions, proper branding, intuitive navigation aids, and smooth visual interactions.
**FRs covered:** UX-FR1, UX-FR2, UX-FR3, UX-FR4, UX-FR5, UX-FR6, UX-FR7, UX-FR8, UX-FR9
**NFRs addressed:** NFR1, NFR5, NFR17, NFR18, NFR19, NFR25

### Epic 9: Integration Test Coverage
Developers have confidence in critical business flows through integration tests that verify real database interactions, transaction atomicity, and concurrency handling.
**FRs covered:** QA-FR1, QA-FR2, QA-FR3, QA-FR4, QA-FR5
**NFRs addressed:** NFR25

## Epic 8: UX Polish & Accessibility

Users experience a polished, accessible interface with clear feedback on actions, proper branding, intuitive navigation aids, and smooth visual interactions.

### Story 8.1: Toast Notification System with Variants

As a user,
I want to see clear feedback messages when I perform actions like adding to cart, saving my profile, or encountering errors,
So that I always know whether my action succeeded or failed.

**Acceptance Criteria:**

**Given** a user adds an item to the cart
**When** the add-to-cart action completes successfully
**Then** a success toast appears with the product name and a green/neutral style
**And** the toast auto-dismisses after 4 seconds

**Given** a user performs an action that fails (e.g. network error, validation failure)
**When** the error response is received
**Then** an error toast appears with red styling and a descriptive message
**And** the toast auto-dismisses after 6 seconds (longer for errors)

**Given** a user saves their profile successfully
**When** the save completes
**Then** a success toast confirms "Profile updated"

**Given** a user manages their subscription (pause, resume, cancel, change plan)
**When** the action completes
**Then** an appropriate success or error toast is shown

**Given** the toast system renders
**When** a screen reader is active
**Then** the toast uses `role="status"` and `aria-live="polite"` for announcements

### Story 8.2: Site Branding & Metadata

As a user,
I want to see "Brew & Bass" as the site name in my browser tab and a recognisable favicon,
So that I can identify the site among my open tabs.

**Acceptance Criteria:**

**Given** a user opens any page on the site
**When** the page loads
**Then** the browser tab displays "Brew & Bass" (or "Page Title | Brew & Bass" for subpages)
**And** a branded favicon is displayed in the tab

**Given** the root layout metadata
**When** inspected
**Then** the `<title>` default is "Brew & Bass" and the description mentions coffee and vinyl pairings

### Story 8.3: Skip-to-Content Accessibility Link

As a keyboard user,
I want a "Skip to main content" link that appears on Tab focus,
So that I can bypass the header navigation on every page.

**Acceptance Criteria:**

**Given** a user navigates the site using the keyboard
**When** they press Tab on page load
**Then** a "Skip to main content" link becomes visible at the top of the page

**Given** the skip link is focused
**When** the user presses Enter
**Then** focus moves to the main content area, bypassing the header and navigation

**Given** the skip link
**When** not focused
**Then** it is visually hidden but available to screen readers

### Story 8.4: Breadcrumbs on Product & Mood Detail Pages

As a user,
I want breadcrumb navigation on product and mood detail pages,
So that I can easily navigate back to the parent category.

**Acceptance Criteria:**

**Given** a user is on a coffee product detail page (e.g. `/products/coffee/ethiopian-yirgacheffe`)
**When** the page renders
**Then** breadcrumbs show: Home > Coffee > Ethiopian Yirgacheffe
**And** each segment is a clickable link except the current page

**Given** a user is on a vinyl product detail page
**When** the page renders
**Then** breadcrumbs show: Home > Vinyl > [Album Name]

**Given** a user is on a mood detail page (e.g. `/moods/slow-morning`)
**When** the page renders
**Then** breadcrumbs show: Home > Moods > Slow Morning

**Given** a user is on a pairing detail page (e.g. `/moods/slow-morning/pairings/1`)
**When** the page renders
**Then** breadcrumbs show: Home > Moods > Slow Morning > Pairing

**Given** the breadcrumb component
**When** rendered
**Then** it uses semantic `<nav aria-label="Breadcrumb">` with `<ol>` and `aria-current="page"` on the current segment

### Story 8.5: Custom 404 & 500 Error Pages

As a user,
I want branded, helpful error pages when I hit a missing page or server error,
So that I can navigate back to useful content instead of seeing a generic error.

**Acceptance Criteria:**

**Given** a user navigates to a URL that doesn't exist
**When** the 404 page renders
**Then** it displays a branded page with a clear "Page not found" message
**And** includes navigation links (Home, browse coffee, browse vinyl, browse moods)

**Given** a server error occurs
**When** the 500 error page renders
**Then** it displays a branded page with "Something went wrong"
**And** includes a "Try again" button and navigation links

**Given** either error page
**When** rendered
**Then** the header and footer remain consistent with the rest of the site

### Story 8.6: Image Blur Placeholders

As a user,
I want to see blurred placeholder images while product images load,
So that the page feels fast and doesn't show empty spaces or layout shifts.

**Acceptance Criteria:**

**Given** a product card or detail page with an image
**When** the page loads and the image hasn't finished downloading
**Then** a blurred low-resolution placeholder is shown in the image space

**Given** the image finishes loading
**When** it replaces the placeholder
**Then** the transition is smooth (no layout shift, CLS maintained)

**Given** the Next.js Image component is used
**When** configured
**Then** it uses `placeholder="blur"` with a generated `blurDataURL`

### Story 8.7: Search Loading Indicator

As a user,
I want to see a loading indicator when search results are being fetched,
So that I know the app is working and results are on their way.

**Acceptance Criteria:**

**Given** a user types in the search bar on the coffee or vinyl page
**When** the debounce fires and results are being fetched
**Then** a loading spinner or shimmer appears in the results area

**Given** the search results finish loading
**When** results are displayed
**Then** the loading indicator disappears

**Given** a search returns no results
**When** the loading completes
**Then** the empty state message is shown (not the loading indicator)

### Story 8.8: Product Card Hover Animations

As a user,
I want subtle hover effects on product cards,
So that the browsing experience feels polished and interactive elements are clearly discoverable.

**Acceptance Criteria:**

**Given** a user hovers over a product card (coffee or vinyl)
**When** the cursor enters the card
**Then** the card smoothly transitions with a subtle shadow elevation and slight scale (e.g. `scale-[1.02]`)

**Given** the cursor leaves the card
**When** the hover state ends
**Then** the card smoothly transitions back to its default state

**Given** the product card image
**When** hovered
**Then** the image scales slightly (existing `group-hover:scale-105` maintained or enhanced)

**Given** a user navigating with keyboard
**When** a product card link receives focus
**Then** a visible focus ring is shown (no hover animation required on keyboard focus)

## Epic 9: Integration Test Coverage

Developers have confidence in critical business flows through integration tests that verify real database interactions, transaction atomicity, and concurrency handling.

### Story 9.1: Integration Test Infrastructure Setup

As a developer,
I want a dedicated integration test setup with a test database, fixtures, and npm script,
So that integration tests can run against real dependencies without affecting production data.

**Acceptance Criteria:**

**Given** the project repository
**When** `npm run test:integration` is executed
**Then** integration tests run using Vitest against a test database

**Given** the integration test setup
**When** tests start
**Then** a test database is seeded with known fixture data (products, users, subscriptions)
**And** the database is reset between test suites to prevent state leakage

**Given** the CI pipeline
**When** integration tests are added
**Then** they run in a dedicated CI job with a PostgreSQL service container

**Given** the test configuration
**When** integration tests are written
**Then** they import from a shared `test/integration/setup.ts` that provides DB connection, seed helpers, and cleanup utilities

### Story 9.2: Checkout Flow Integration Tests

As a developer,
I want integration tests that verify the full checkout flow against a real database,
So that I can be confident stock validation, order creation, and stock decrement work together correctly.

**Acceptance Criteria:**

**Given** a product with stock_level = 5 in the test database
**When** `createOrder` is called with quantity = 3
**Then** the order is created in the database
**And** stock_level is decremented to 2
**And** order items reference the correct product and quantity

**Given** a product with stock_level = 2
**When** `createOrder` is called with quantity = 5
**Then** the order fails with an `OUT_OF_STOCK` error
**And** stock_level remains 2
**And** no order record is created

**Given** a guest user completes checkout
**When** they call `registerPostCheckout` with the order ID
**Then** a new user is created with a hashed password
**And** the order is linked to the new user
**And** the user can retrieve the order from their order history

### Story 9.3: Stock Concurrency & Subscription Atomicity Tests

As a developer,
I want integration tests that verify race condition handling for stock and subscriptions,
So that concurrent operations don't cause overselling or duplicate subscriptions.

**Acceptance Criteria:**

**Given** a product with stock_level = 5
**When** two concurrent `createOrder` calls each request quantity = 3
**Then** only one order succeeds and the other fails with `OUT_OF_STOCK`
**And** total stock sold is at most 5 (never 6)

**Given** a product with stock_level = 1
**When** three concurrent `createOrder` calls each request quantity = 1
**Then** exactly one succeeds and the other two fail
**And** stock_level is 0

**Given** a user with no subscription
**When** two concurrent `subscribe` calls are made for the same user
**Then** only one subscription is created
**And** the other returns an `ALREADY_SUBSCRIBED` error
**And** the database contains exactly one subscription record for that user

**Given** a user with an active subscription
**When** `pauseSubscription` and `cancelSubscription` are called concurrently
**Then** only one operation succeeds
**And** the subscription state is consistent (paused or cancelled, not both)

### Story 9.4: Auth Flow & Query Filter Integration Tests

As a developer,
I want integration tests that verify the full auth flow and database query logic against real data,
So that password hashing, session creation, and search filters work correctly end-to-end.

**Acceptance Criteria:**

**Given** a new user registers with email and password
**When** the registration completes
**Then** the user record exists in the database with a valid argon2 hash (not plaintext)
**And** the original password can be verified against the stored hash

**Given** a registered user
**When** they call the authorize callback with correct credentials
**Then** authentication succeeds and returns the user object with correct id, email, and role

**Given** a registered user
**When** they call authorize with an incorrect password
**Then** authentication fails and no session is created

**Given** 10 coffee products seeded with varying origins, roast profiles, and prices
**When** `searchCoffee` is called with `origin: "Ethiopia"`
**Then** only Ethiopian coffees are returned

**Given** the same seeded products
**When** `searchCoffee` is called with `origin: "Ethiopia"` and `roastProfile: "light"`
**Then** only Ethiopian light roast coffees are returned (filters combine with AND)

**Given** a search query with special characters (e.g. `%`, `_`)
**When** `searchCoffee` is called
**Then** special characters are escaped and do not act as SQL wildcards
