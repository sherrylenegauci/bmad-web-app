---
stepsCompleted: ['step-01-validate-prerequisites', 'step-02-design-epics', 'step-03-create-stories', 'epic-7-step-01-requirements', 'epic-7-step-02-design-epics', 'epic-7-step-03-create-stories', 'epic-7-step-04-final-validation']
inputDocuments: ['prd.md', 'architecture.md', 'ux-design-specification.md']
---

# sherrylenegauci - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for sherrylenegauci, decomposing the requirements from the PRD, UX Design, and Architecture into implementable stories.

## Requirements Inventory

### Functional Requirements

FR1: Users can browse mood-based collections (e.g. "Slow Morning", "Creative Focus", "Evening Wind Down")
FR2: Users can view curated pairings within a mood, each showing a coffee and vinyl record with a pairing description
FR3: Users can view suggested vinyl pairings when browsing a coffee product
FR4: Users can view suggested coffee pairings when browsing a vinyl product
FR5: Users can browse all available moods and mood collections
FR6: Users can browse coffee products with details (origin, roast profile, tasting notes, images, price)
FR7: Users can browse vinyl records with details (artist, album, genre, images, price)
FR8: Users can view near-real-time stock availability for all products
FR9: Users can search and filter products by category, price, and attributes
FR10: Users can register an account with email
FR11: Users can log in and log out
FR12: Users can view and edit their profile
FR13: Users can view their order history
FR14: Users can reset their password
FR16: Users can request deletion of their account and personal data
FR17: Users can add coffee and vinyl products to a unified cart
FR18: Users can view, update quantities, and remove items from their cart
FR19: Users can proceed through checkout with mocked payment integration
FR20: Users can receive order confirmation after successful checkout
FR21: System validates stock availability at checkout to prevent overselling
FR22: Users can view available coffee subscription plans
FR23: Users can subscribe to a coffee subscription plan
FR24: Users can manage their subscription (pause, cancel, change plan)
FR25: Users can view their subscription status and next delivery details

### Deferred Functional Requirements (Post-MVP)

FR15: Users can request export of their personal data
FR26: Admin users can create, read, update, and delete coffee products
FR27: Admin users can create, read, update, and delete vinyl products
FR28: Admin users can manage product stock levels
FR29: Admin users can upload and manage product images
FR30: Admin users can create, edit, and delete mood categories
FR31: Admin users can create pairings by linking a coffee product to a vinyl product with a mood and description
FR32: Admin users can edit and delete existing pairings
FR33: Admin users can assign pairings to mood collections
FR34: Admin users can view all orders and their statuses
FR35: Admin users can view subscription details and renewal schedules
FR36: Users can submit a support request via in-app contact form
FR37: Users can send support enquiries via email
FR38: Support team can view and respond to support requests
FR39: Product pages, pairing pages, and mood collection pages are crawlable by search engines
FR40: Product pages include structured data markup (schema.org)
FR41: System tracks user engagement funnels via Google Analytics (mood selection -> pairing view -> add to cart -> purchase)

### NonFunctional Requirements

NFR1: Initial page load completes within 2 seconds on standard UK broadband (50Mbps+)
NFR2: Subsequent SPA navigation completes within 500ms
NFR3: Product and pairing search results return within 1 second
NFR4: Add-to-cart and cart update operations complete within 500ms
NFR5: Product images lazy-loaded and optimised to under 200KB per image
NFR6: Stock availability checks complete within 1 second on page load and cart actions
NFR7: All data transmitted over HTTPS (TLS 1.2+)
NFR8: User passwords hashed using industry-standard password hashing algorithm
NFR9: User sessions expire after 30 minutes of inactivity
NFR10: Admin routes protected by role-based access control — admin functions inaccessible to regular users
NFR11: Input validation and sanitisation on all user-submitted data to prevent XSS and injection attacks
NFR12: GDPR compliance: cookie consent banner, privacy policy, data export and account deletion capabilities
NFR13: Personal data (email, name, order history) encrypted at rest
NFR14: System supports 500 concurrent users with no degradation in response times
NFR15: Architecture supports horizontal scaling for future growth beyond MVP without re-architecture
NFR16: Database queries optimised for product catalogue of up to 10,000 SKUs
NFR17: WCAG 2.1 AA compliance across all user-facing pages
NFR18: Full keyboard navigation support for all interactive elements
NFR19: Screen reader compatible with semantic HTML and ARIA labels
NFR20: Colour contrast ratios meet AA minimum (4.5:1 for normal text, 3:1 for large text)
NFR21: All product images include descriptive alt text
NFR22: 99.9% uptime during UK business hours (8am-10pm GMT)
NFR23: Automated health checks and alerting for critical service failures
NFR24: Database backups performed daily with point-in-time recovery capability
NFR25: Graceful error handling — users see friendly error messages, never stack traces
NFR26: Third-party payment integration abstracted behind interface for easy swap from mocked to real provider
NFR27: Google Analytics integration must not degrade page performance
NFR28: External service failures (payment, analytics) handled gracefully without breaking core user experience

### Additional Requirements

**From Architecture:**

- Starter template: `npx create-next-app@latest sherrylenegauci --typescript --tailwind --eslint --app --src-dir --turbopack` — this is Epic 1 Story 1
- Tech stack: Next.js 16, TypeScript, Tailwind CSS, Drizzle ORM, PostgreSQL (Neon/Supabase), Auth.js v5, Upstash Redis, Zustand, shadcn/ui, Vitest + Playwright
- Database schema split by domain: `schema/products.ts`, `schema/orders.ts`, `schema/users.ts`, `schema/moods.ts`, `schema/subscriptions.ts`, `schema/support.ts`
- Auth: JWT with 30-min sliding session (Auth.js v5), Argon2id password hashing (separate refresh token rotation deferred — see architecture.md Deferred Decisions)
- Middleware-based RBAC: two roles (user/admin)
- API pattern: Server Actions for mutations, Route Handlers for REST endpoints
- Standard error shape: `{ success, data?, error?: { code, message } }`
- Currency stored as integer pence, formatted in UI layer only
- Dates as ISO 8601 strings, formatted in UI layer only
- IDs as UUIDs
- Upstash Redis for caching (stock levels, rate limiting, token blocklist)
- CI/CD: GitHub Actions (lint, type-check, test, migrate) + Vercel deploy
- Sentry for error tracking and alerting
- Database seed script needed for development data
- Image upload storage provider to be decided during implementation (Neon/Supabase storage)
- OpenAPI/Swagger documentation for Route Handlers

**From UX Design:**

- Mobile-first responsive design: Tailwind standard breakpoints (sm: 640px, md: 768px, lg: 1024px, xl: 1280px)
- No dedicated tablet breakpoint — fluid scaling between mobile and desktop
- Editorial Warmth + Card-Forward Grid hybrid design direction
- Warm orange colour palette: #D4722A primary accent, #FFF8F0 cream background
- Typography: Plus Jakarta Sans (headings), Inter/DM Sans (body), DM Serif Display (editorial accents)
- 8px spacing scale, 12px border radius, soft rounded corners
- Mood accent colour system (per-collection colour shifts)
- Key components: PairingCard, MoodCollectionCard, FeaturedPairingBlock, ProductCard, MoodTabBar, PairingDetailView, SubscriptionPlanSelector, CartItemRow
- Guest checkout with post-purchase account creation prompt
- Screen reader compatibility required
- WCAG 2.1 AA colour contrast enforcement
- Full keyboard navigation for all interactive elements
- Loading states: skeleton placeholders (shadcn/ui Skeleton)
- Error states: friendly inline messages, never modal interruptions for recoverable errors
- Empty states: illustrated or descriptive, with clear CTAs

### FR Coverage Map

FR1: Epic 3 / Story 3.1 - Browse mood-based collections
FR2: Epic 3 / Story 3.2 - View pairings within a mood
FR3: Epic 3 / Story 3.3 - Suggested vinyl pairings on coffee pages
FR4: Epic 3 / Story 3.3 - Suggested coffee pairings on vinyl pages
FR5: Epic 3 / Story 3.1 - Browse all moods and collections
FR6: Epic 2 / Story 2.1 - Browse coffee products with details
FR7: Epic 2 / Story 2.2 - Browse vinyl records with details
FR8: Epic 2 / Story 2.4 - Near-real-time stock availability
FR9: Epic 2 / Story 2.3 - Search and filter products
FR10: Epic 1 / Story 1.2 - Register account with email
FR11: Epic 1 / Story 1.3 - Log in and log out
FR12: Epic 1 / Story 1.5 - View and edit profile
FR13: Epic 4 / Story 4.4 - View order history
FR14: Epic 1 / Story 1.4 - Reset password
FR16: Epic 6 / Story 6.2 - Request account and data deletion
FR17: Epic 4 / Story 4.1 - Add products to unified cart
FR18: Epic 4 / Story 4.1 - View, update, remove cart items
FR19: Epic 4 / Story 4.2 - Checkout with mocked payment
FR20: Epic 4 / Story 4.3 - Order confirmation
FR21: Epic 4 / Story 4.2 - Stock validation at checkout
FR22: Epic 5 / Story 5.1 - View subscription plans
FR23: Epic 5 / Story 5.1 - Subscribe to plan
FR24: Epic 5 / Story 5.2 - Manage subscription (pause, cancel, change)
FR25: Epic 5 / Story 5.3 - View subscription status and delivery details

## Epic List

### Epic 1: Project Foundation & User Accounts
Users can register, log in, manage their profile, and reset their password. The project is scaffolded with the full tech stack, database, authentication, CI/CD pipeline, and design system foundation.
**FRs covered:** FR10, FR11, FR12, FR14

### Epic 2: Product Catalogue & Browsing
Users can browse coffee products and vinyl records with full details, check stock availability, and search/filter the catalogue.
**FRs covered:** FR6, FR7, FR8, FR9

### Epic 3: Mood-Based Pairing Discovery
Users can browse mood collections, view curated coffee + vinyl pairings within each mood, and see cross-referenced pairing suggestions on individual product pages.
**FRs covered:** FR1, FR2, FR3, FR4, FR5

### Epic 4: Shopping Cart & Checkout
Users can add products to a unified cart, manage cart contents, proceed through checkout with mocked payment integration, receive order confirmation, and view their order history. Stock is validated at checkout to prevent overselling.
**FRs covered:** FR17, FR18, FR19, FR20, FR21, FR13

### Epic 5: Coffee Subscriptions
Users can view available subscription plans, subscribe to recurring coffee deliveries, manage their subscription (pause, cancel, change plan), and view subscription status and next delivery details.
**FRs covered:** FR22, FR23, FR24, FR25

### Epic 6: Privacy & Data Rights
Users can request deletion of their account and data, fulfilling GDPR compliance requirements. Cookie consent banner and privacy policy implemented.
**FRs covered:** FR16

## Epic 1: Project Foundation & User Accounts

Users can register, log in, manage their profile, and reset their password. The project is scaffolded with the full tech stack, database, authentication, CI/CD pipeline, and design system foundation.

### Story 1.1: Project Scaffold & Infrastructure Setup

As a developer,
I want the project scaffolded with the full tech stack and CI/CD pipeline,
So that all future stories have a solid, consistent foundation to build on.

**Acceptance Criteria:**

**Given** the repository is empty
**When** the project is initialised with `npx create-next-app@latest sherrylenegauci --typescript --tailwind --eslint --app --src-dir --turbopack`
**Then** the project runs locally with `npm run dev` and displays a default page

**Given** the project is scaffolded
**When** Drizzle ORM is configured with PostgreSQL (Neon or Supabase)
**Then** database connection is established and migrations can run via `drizzle-kit`
**And** schema files are organised by domain in `src/lib/db/schema/`

**Given** database is connected
**When** a seed script is created at `src/lib/db/seed.ts`
**Then** running the seed populates development data (sample coffee products, vinyl records, moods, and pairings)

**Given** the project is scaffolded
**When** Upstash Redis is configured
**Then** Redis client connects successfully in `src/lib/redis/`

**Given** the project is scaffolded
**When** shadcn/ui is initialised with the project's design tokens (warm orange palette, Plus Jakarta Sans/Inter typography, 12px border radius)
**Then** Tailwind config reflects the UX design specification colours, fonts, and spacing scale
**And** base shadcn/ui components (Button, Card, Input, Skeleton) are available

**Given** the project is scaffolded
**When** GitHub Actions CI pipeline is configured
**Then** pipeline runs lint, type-check, and test on push/PR
**And** Vercel deployment is triggered on merge to main

**Given** the project is scaffolded
**When** Sentry is integrated
**Then** errors are captured on both client and server
**And** `src/app/error.tsx` and `src/components/shared/ErrorFallback.tsx` display friendly error messages

**Given** the project is scaffolded
**When** the standard API response helpers are created in `src/lib/utils/api-response.ts`
**Then** success, error, and paginated response shapes match the architecture specification

### Story 1.2: User Registration

As a visitor,
I want to register an account with my email and password,
So that I can access personalised features like order history and subscriptions.

**Acceptance Criteria:**

**Given** I am on the registration page
**When** I enter a valid email, password, and name and submit
**Then** my account is created with password hashed using Argon2id
**And** I am automatically logged in and redirected to the homepage
**And** my personal data is encrypted at rest (NFR13)

**Given** I am on the registration page
**When** I enter an email that is already registered
**Then** I see a clear error message that the email is already in use

**Given** I am on the registration page
**When** I submit with an invalid email format or weak password
**Then** I see inline validation errors (Zod validation)
**And** the form does not submit

**Given** I am on the registration page
**When** I navigate using only the keyboard
**Then** all form fields, buttons, and error messages are accessible (NFR17, NFR18)
**And** screen readers announce form labels and errors (NFR19)

### Story 1.3: User Login & Logout

As a registered user,
I want to log in and log out,
So that I can securely access my account.

**Acceptance Criteria:**

**Given** I am on the login page
**When** I enter valid credentials and submit
**Then** I am authenticated with a JWT (30-min sliding session — see architecture.md for token strategy rationale)
**And** I am redirected to the homepage

**Given** I am logged in
**When** I click logout
**Then** my session is invalidated and I am redirected to the homepage
**And** I can no longer access protected routes

**Given** I am logged in
**When** 30 minutes of inactivity pass (NFR9)
**Then** my session expires and I am prompted to log in again

**Given** I am on the login page
**When** I enter incorrect credentials
**Then** I see a generic error message ("Invalid email or password")
**And** the system does not reveal whether the email exists

**Given** multiple failed login attempts occur
**When** the rate limit is exceeded
**Then** further attempts are temporarily blocked (@upstash/ratelimit)

### Story 1.4: Password Reset

As a registered user,
I want to reset my password via email,
So that I can regain access if I forget my credentials.

**Acceptance Criteria:**

**Given** I am on the password reset request page
**When** I enter my registered email and submit
**Then** a password reset email is sent with a secure, time-limited token

**Given** I am on the password reset request page
**When** I enter an unregistered email
**Then** I see the same success message (no email enumeration)

**Given** I have received a reset email
**When** I click the link and enter a new valid password
**Then** my password is updated (hashed with Argon2id)
**And** I am redirected to the login page with a success message
**And** any existing sessions are invalidated

**Given** I have a reset link
**When** the token has expired
**Then** I see a clear message that the link has expired and am offered to request a new one

### Story 1.5: User Profile Management

As a registered user,
I want to view and edit my profile,
So that I can keep my personal details up to date.

**Acceptance Criteria:**

**Given** I am logged in
**When** I navigate to my account profile page
**Then** I see my current name, email, and account details

**Given** I am on my profile page
**When** I update my name and submit
**Then** my profile is updated and I see a success confirmation

**Given** I am on my profile page
**When** I submit invalid data (e.g. empty name)
**Then** I see inline validation errors and the form does not submit

**Given** I am not logged in
**When** I try to access the profile page
**Then** I am redirected to the login page

## Epic 2: Product Catalogue & Browsing

Users can browse coffee products and vinyl records with full details, check stock availability, and search/filter the catalogue.

### Story 2.1: Coffee Product Catalogue & Detail Pages

As a visitor,
I want to browse coffee products and view their full details,
So that I can discover coffees I'd like to buy.

**Acceptance Criteria:**

**Given** I navigate to the coffee catalogue page
**When** the page loads
**Then** I see a grid of coffee ProductCards showing name, image, roast profile, and price
**And** images are lazy-loaded and optimised under 200KB (NFR5)
**And** skeleton placeholders display while content loads

**Given** I am on the coffee catalogue page
**When** I click on a coffee ProductCard
**Then** I am taken to the coffee detail page showing origin, roast profile, tasting notes, images, and price formatted in GBP (pence to pounds)

**Given** I am on a coffee detail page
**When** the page loads
**Then** it loads within 2 seconds (NFR1) and subsequent navigation completes within 500ms (NFR2)

**Given** I am browsing on a mobile device
**When** I view the catalogue or detail page
**Then** the layout is responsive and mobile-first with proper spacing and readable typography

**Given** I am using a screen reader
**When** I browse coffee products
**Then** all product images have descriptive alt text (NFR21)
**And** all interactive elements are keyboard navigable (NFR18)

### Story 2.2: Vinyl Record Catalogue & Detail Pages

As a visitor,
I want to browse vinyl records and view their full details,
So that I can discover records I'd like to buy.

**Acceptance Criteria:**

**Given** I navigate to the vinyl catalogue page
**When** the page loads
**Then** I see a grid of vinyl ProductCards showing album name, artist, image, and price
**And** images are lazy-loaded and optimised under 200KB (NFR5)
**And** skeleton placeholders display while content loads

**Given** I am on the vinyl catalogue page
**When** I click on a vinyl ProductCard
**Then** I am taken to the vinyl detail page showing artist, album, genre, images, and price formatted in GBP

**Given** I am on a vinyl detail page
**When** the page loads
**Then** it loads within 2 seconds (NFR1) and subsequent navigation completes within 500ms (NFR2)

**Given** I am browsing on a mobile device
**When** I view the catalogue or detail page
**Then** the layout is responsive and mobile-first

**Given** I am using a screen reader
**When** I browse vinyl records
**Then** all product images have descriptive alt text (NFR21)
**And** all interactive elements are keyboard navigable (NFR18)

### Story 2.3: Product Search & Filtering

As a visitor,
I want to search and filter products by category, price, and attributes,
So that I can quickly find products that match my preferences.

**Acceptance Criteria:**

**Given** I am on a product catalogue page (coffee or vinyl)
**When** I type a search term into the SearchBar
**Then** results update to show matching products
**And** results return within 1 second (NFR3)

**Given** I am on the coffee catalogue page
**When** I apply filters (e.g. roast profile, origin, price range)
**Then** the product list updates to show only matching products

**Given** I am on the vinyl catalogue page
**When** I apply filters (e.g. genre, artist, price range)
**Then** the product list updates to show only matching products

**Given** I have applied search and filter criteria
**When** no products match
**Then** I see a clear empty state with a message and a CTA to clear filters

**Given** I am using keyboard navigation
**When** I interact with search and filter controls
**Then** all controls are fully accessible and focusable (NFR18)

**Given** the catalogue contains many products
**When** results exceed a single page
**Then** pagination is displayed using the shared Pagination component

### Story 2.4: Stock Availability Display

As a visitor,
I want to see real-time stock availability on products,
So that I know what's available before I try to buy.

**Acceptance Criteria:**

**Given** I am viewing a product listing or detail page
**When** the page loads
**Then** stock availability is displayed via the StockIndicator component
**And** stock check completes within 1 second (NFR6)

**Given** a product is in stock
**When** I view it
**Then** I see an "In Stock" indicator

**Given** a product is low in stock
**When** I view it
**Then** I see a "Low Stock" indicator

**Given** a product is out of stock
**When** I view it
**Then** I see an "Out of Stock" indicator
**And** the add-to-cart action is disabled

**Given** I am on a product page
**When** stock levels change while I am viewing (polling interval 30-60 seconds)
**Then** the StockIndicator refreshes to reflect current availability

**Given** stock data is cached in Redis
**When** a stock check is requested
**Then** cached data is returned if fresh, otherwise the database is queried as fallback

## Epic 3: Mood-Based Pairing Discovery

Users can browse mood collections, view curated coffee + vinyl pairings within each mood, and see cross-referenced pairing suggestions on individual product pages.

### Story 3.1: Browse Moods & Mood Collections

As a visitor,
I want to browse all available moods and mood collections,
So that I can discover pairings that match how I'm feeling.

**Acceptance Criteria:**

**Given** I navigate to the moods page
**When** the page loads
**Then** I see all available mood collections displayed as MoodCollectionCards (e.g. "Slow Morning", "Creative Focus", "Evening Wind Down")
**And** each card shows the mood name, a brief description, and the mood's accent colour
**And** skeleton placeholders display while loading

**Given** I am on the moods page
**When** I click on a MoodCollectionCard
**Then** I am taken to that mood's collection page

**Given** I am on the homepage
**When** the page loads
**Then** I see featured moods highlighted via FeaturedPairingBlock components

**Given** I am browsing on mobile
**When** I view the moods page
**Then** mood collections are displayed in a responsive layout with proper spacing

**Given** I am using keyboard navigation or a screen reader
**When** I browse moods
**Then** all MoodCollectionCards are focusable, have descriptive labels, and announce mood names (NFR18, NFR19)

### Story 3.2: View Pairings Within a Mood

As a visitor,
I want to view curated coffee and vinyl pairings within a mood collection,
So that I can discover complementary products that suit my current mood.

**Acceptance Criteria:**

**Given** I am on a mood collection page (e.g. "Slow Morning")
**When** the page loads
**Then** I see a list of PairingCards, each showing the paired coffee and vinyl record with images, names, prices, and a pairing description explaining why they complement each other
**And** the page reflects the mood's accent colour scheme

**Given** I am viewing a PairingCard
**When** I click on it
**Then** I am taken to a PairingDetailView showing the full pairing with both products, the description, and links to each product's detail page

**Given** I am on a mood collection page
**When** the mood has no pairings
**Then** I see an empty state with a descriptive message

**Given** I am on a mood collection page
**When** navigating between moods via the MoodTabBar
**Then** the page transitions within 500ms (NFR2) and the accent colour shifts to match the selected mood

**Given** I am using a screen reader
**When** I view pairings
**Then** pairing descriptions, product names, and prices are all announced clearly (NFR19)
**And** all product images have descriptive alt text (NFR21)

### Story 3.3: Cross-Referenced Pairing Suggestions on Product Pages

As a visitor,
I want to see suggested pairings on product pages,
So that I can discover complementary products while browsing.

**Acceptance Criteria:**

**Given** I am on a coffee product detail page
**When** the page loads
**Then** I see a "Pairs well with" section showing suggested vinyl records from pairings that include this coffee
**And** each suggestion displays as a compact PairingCard with the vinyl name, artist, image, and pairing mood

**Given** I am on a vinyl product detail page
**When** the page loads
**Then** I see a "Pairs well with" section showing suggested coffees from pairings that include this vinyl
**And** each suggestion displays as a compact PairingCard with the coffee name, origin, image, and pairing mood

**Given** I am viewing a suggested pairing on a product page
**When** I click on it
**Then** I am taken to the paired product's detail page

**Given** a product has no pairings
**When** I view its detail page
**Then** the "Pairs well with" section is not displayed (no empty section shown)

**Given** I am using keyboard navigation
**When** I interact with pairing suggestions
**Then** all suggestion cards are focusable and navigable (NFR18)

## Epic 4: Shopping Cart & Checkout

Users can add products to a unified cart, manage cart contents, proceed through checkout with mocked payment integration, receive order confirmation, and view their order history. Stock is validated at checkout to prevent overselling.

### Story 4.1: Add to Cart & Cart Management

As a visitor,
I want to add coffee and vinyl products to a cart and manage its contents,
So that I can collect products I want to buy before checkout.

**Acceptance Criteria:**

**Given** I am on a product detail page (coffee or vinyl)
**When** I click the CartButton (add to cart)
**Then** the product is added to my cart via the Zustand cart store
**And** I see a visual confirmation (toast notification)
**And** the operation completes within 500ms (NFR4)

**Given** a product is out of stock
**When** I view its detail page
**Then** the CartButton is disabled and I cannot add it to cart

**Given** I have items in my cart
**When** I navigate to the cart page
**Then** I see all items displayed as CartItemRow components with product name, image, quantity, unit price, and line total in GBP (PriceDisplay)
**And** I see the cart subtotal

**Given** I am on the cart page
**When** I increase or decrease the quantity of an item
**Then** the quantity, line total, and subtotal update immediately
**And** the update completes within 500ms (NFR4)

**Given** I am on the cart page
**When** I remove an item
**Then** it is removed from the cart and the subtotal updates

**Given** I have items in my cart
**When** I navigate away and return later in the same session
**Then** my cart contents persist (Zustand client-side state)

**Given** I am on the cart page with no items
**When** the page loads
**Then** I see an empty state with a clear CTA to browse products

**Given** I am using keyboard navigation
**When** I interact with cart controls (quantity, remove)
**Then** all controls are focusable and operable (NFR18)

### Story 4.2: Checkout & Mocked Payment

As a visitor,
I want to proceed through checkout and complete a purchase,
So that I can buy the products in my cart.

**Acceptance Criteria:**

**Given** I have items in my cart
**When** I click "Proceed to Checkout"
**Then** I am taken to the checkout page with an order summary

**Given** I am on the checkout page
**When** I enter my delivery address and contact details
**Then** form inputs are validated with Zod (NFR11)
**And** inline errors display for invalid fields

**Given** I am on the checkout page and not logged in
**When** I proceed
**Then** I can complete checkout as a guest (guest checkout)

**Given** I submit the checkout form with valid details
**When** stock is re-validated at checkout (FR21)
**Then** if all items are still in stock, the order proceeds to payment
**And** stock validation completes within 1 second (NFR6)

**Given** stock validation finds an item is now out of stock
**When** the check completes
**Then** I see a clear error identifying which item(s) are unavailable
**And** I can update my cart before retrying

**Given** stock is validated
**When** payment is processed via the mocked payment interface (NFR26)
**Then** the payment succeeds (mocked) and the order is created in the database
**And** stock levels are decremented

**Given** the mocked payment service fails
**When** the error is caught
**Then** I see a friendly error message (NFR25)
**And** the core experience is not broken (NFR28)

**Given** I am using a screen reader
**When** I go through checkout
**Then** all form fields, errors, and order summary are announced correctly (NFR19)

### Story 4.3: Order Confirmation

As a buyer,
I want to receive confirmation after a successful purchase,
So that I know my order was placed and what to expect.

**Acceptance Criteria:**

**Given** my checkout and payment have completed successfully
**When** the order is confirmed
**Then** I am redirected to the order confirmation page showing order number, items purchased, quantities, prices, delivery address, and total paid

**Given** I completed checkout as a guest
**When** I see the confirmation page
**Then** I am prompted to create an account to track my order and manage future purchases
**And** if I create an account, the order is linked to my new account

**Given** I completed checkout as a logged-in user
**When** I see the confirmation page
**Then** the order is already linked to my account

**Given** an order confirmation email service is available
**When** the order is confirmed
**Then** a confirmation email is sent via the email service interface

### Story 4.4: Order History

As a registered user,
I want to view my past orders,
So that I can track what I've purchased and check order details.

**Acceptance Criteria:**

**Given** I am logged in
**When** I navigate to my order history page
**Then** I see a list of my past orders with order number, date, total, and status
**And** orders are sorted by most recent first

**Given** I am on the order history page
**When** I click on an order
**Then** I see the order details including items, quantities, prices, delivery address, and order status

**Given** I have no past orders
**When** I view the order history page
**Then** I see an empty state with a CTA to browse products

**Given** I am not logged in
**When** I try to access the order history page
**Then** I am redirected to the login page

**Given** I am using keyboard navigation
**When** I browse my order history
**Then** all order rows and detail links are focusable and navigable (NFR18)

## Epic 5: Coffee Subscriptions

Users can view available subscription plans, subscribe to recurring coffee deliveries, manage their subscription (pause, cancel, change plan), and view subscription status and next delivery details.

### Story 5.1: View Subscription Plans & Subscribe

As a visitor,
I want to view available coffee subscription plans and subscribe to one,
So that I can receive regular coffee deliveries without reordering each time.

**Acceptance Criteria:**

**Given** I navigate to the subscriptions page
**When** the page loads
**Then** I see available subscription plans displayed via the SubscriptionPlanSelector component showing plan name, frequency, price in GBP, and description

**Given** I am viewing subscription plans
**When** I select a plan
**Then** the selected plan is visually highlighted and I can proceed to subscribe

**Given** I have selected a plan and I am logged in
**When** I confirm my subscription
**Then** the subscription is created via Server Action with mocked payment (NFR26)
**And** I see a success confirmation with plan details and expected first delivery

**Given** I have selected a plan and I am not logged in
**When** I try to subscribe
**Then** I am prompted to log in or register before completing the subscription

**Given** I already have an active subscription
**When** I visit the subscriptions page
**Then** I see my current plan and am not offered to create a duplicate subscription
**And** I am directed to manage my existing subscription instead

**Given** I am using keyboard navigation
**When** I interact with the SubscriptionPlanSelector
**Then** all plan options and the subscribe action are focusable and operable (NFR18)

### Story 5.2: Manage Subscription

As a subscribed user,
I want to pause, cancel, or change my subscription plan,
So that I have full control over my coffee deliveries.

**Acceptance Criteria:**

**Given** I am logged in and have an active subscription
**When** I navigate to my subscription management page
**Then** I see my current plan details and management options: pause, cancel, change plan

**Given** I have an active subscription
**When** I click "Pause"
**Then** my subscription is paused and I see a confirmation with the paused status
**And** I can resume it later

**Given** I have a paused subscription
**When** I click "Resume"
**Then** my subscription is reactivated and I see a confirmation

**Given** I have an active or paused subscription
**When** I click "Cancel"
**Then** I am asked to confirm cancellation
**And** upon confirmation, my subscription is cancelled and I see a confirmation message

**Given** I have an active subscription
**When** I click "Change Plan" and select a different plan
**Then** my subscription is updated to the new plan
**And** I see a confirmation with the updated plan details

**Given** I am not logged in
**When** I try to access subscription management
**Then** I am redirected to the login page

**Given** a Server Action fails during subscription management
**When** the error is caught
**Then** I see a friendly inline error message (NFR25)

### Story 5.3: Subscription Status & Delivery Details

As a subscribed user,
I want to view my subscription status and next delivery details,
So that I know what's coming and when.

**Acceptance Criteria:**

**Given** I am logged in with an active subscription
**When** I navigate to my subscription page
**Then** I see my current plan name, status (active/paused/cancelled), price, and frequency

**Given** I have an active subscription
**When** I view delivery details
**Then** I see the next delivery date and the coffee product included

**Given** I have a paused subscription
**When** I view my subscription status
**Then** I see the paused status clearly indicated and no upcoming delivery is shown

**Given** I have a cancelled subscription
**When** I view my subscription status
**Then** I see the cancelled status and the date it was cancelled
**And** I see an option to resubscribe

**Given** I have no subscription
**When** I navigate to the subscription page from my account
**Then** I see an empty state with a CTA to browse subscription plans

**Given** I am using a screen reader
**When** I view subscription status and delivery details
**Then** all status information and dates are announced clearly (NFR19)

## Epic 6: Privacy & Data Rights

Users can request deletion of their account and data, fulfilling GDPR compliance requirements. Cookie consent banner and privacy policy implemented.

### Story 6.1: Cookie Consent & Privacy Policy

As a visitor,
I want to be informed about cookie usage and access the privacy policy,
So that I can make an informed choice about my data.

**Acceptance Criteria:**

**Given** I visit the platform for the first time
**When** the page loads
**Then** I see a CookieConsent banner at the bottom of the page explaining cookie usage
**And** the banner offers options to accept or reject non-essential cookies

**Given** I see the cookie consent banner
**When** I make a selection (accept or reject)
**Then** my preference is stored and the banner does not appear again on subsequent visits

**Given** I am on any page
**When** I click the privacy policy link (available in the footer)
**Then** I am taken to a privacy policy page outlining data collection, usage, and user rights

**Given** I am using keyboard navigation
**When** the cookie consent banner appears
**Then** the banner is focusable and all buttons are operable via keyboard (NFR18)

**Given** I am using a screen reader
**When** the cookie consent banner appears
**Then** it is announced and all options are labelled clearly (NFR19)

### Story 6.2: Account Deletion

As a registered user,
I want to delete my account and all personal data,
So that I can exercise my right to be forgotten under GDPR.

**Acceptance Criteria:**

**Given** I am logged in
**When** I navigate to the privacy page in my account settings
**Then** I see an option to delete my account

**Given** I click "Delete Account"
**When** the confirmation prompt appears
**Then** I must confirm the action (e.g. type "DELETE" or confirm via dialog)
**And** the action is clearly described as permanent and irreversible

**Given** I confirm account deletion
**When** the Server Action processes
**Then** my account and all personal data (profile, order history, subscription data) are permanently deleted
**And** my active sessions are invalidated via Redis token blocklist
**And** any active subscription is cancelled
**And** I am logged out and redirected to the homepage with a confirmation message

**Given** I am not logged in
**When** I try to access the account deletion page
**Then** I am redirected to the login page

**Given** the deletion process encounters an error
**When** the error is caught
**Then** I see a friendly error message and my account remains intact (NFR25)

## QA Enhancement Requirements

### QA Functional Requirements

QA-FR1: Automated test coverage reaches a defined threshold across unit, integration, and E2E layers, with coverage enforcement in CI
QA-FR2: Performance benchmarks are measured via Lighthouse CI and validated against PRD NFRs (NFR1-6)
QA-FR3: Security posture is assessed against PRD NFRs (NFR7-13) with automated scanning and dependency vulnerability checks in CI
QA-FR4: Accessibility compliance is verified against WCAG 2.1 AA (NFR17-21) with automated axe-core testing and Lighthouse accessibility audits

### Relevant NFRs

**Performance (NFR1-6):**
- NFR1: Initial page load within 2s on 50Mbps+
- NFR2: SPA navigation within 500ms
- NFR3: Search results within 1s
- NFR4: Cart operations within 500ms
- NFR5: Images lazy-loaded, under 200KB
- NFR6: Stock checks within 1s

**Security (NFR7-13):**
- NFR7: HTTPS/TLS 1.2+
- NFR8: Argon2id password hashing
- NFR9: 30-min session expiry
- NFR10: RBAC for admin routes
- NFR11: Input validation/sanitisation (XSS, injection)
- NFR12: GDPR compliance (consent, privacy, deletion)
- NFR13: PII encrypted at rest

**Accessibility (NFR17-21):**
- NFR17: WCAG 2.1 AA across all pages
- NFR18: Full keyboard navigation
- NFR19: Screen reader compatible (semantic HTML + ARIA)
- NFR20: Colour contrast AA minimum (4.5:1 / 3:1)
- NFR21: Descriptive alt text on all product images

**Reliability (NFR22-25):**
- NFR23: Automated health checks and alerting
- NFR25: Graceful error handling, no stack traces

### Additional QA Requirements

**From Architecture:**
- Testing stack: Vitest + Playwright (already in place)
- CI pipeline: GitHub Actions with lint, type-check, test gates
- Sentry for error tracking (client + server)
- Co-located unit tests, E2E in `e2e/` directory
- Test utilities in `src/test/`

**New QA Infrastructure:**
- Code coverage thresholds enforced in CI (fail build if below threshold)
- Lighthouse CI integrated into GitHub Actions for performance budgets
- `npm audit` run in CI pipeline to catch known vulnerabilities
- GitHub Dependabot enabled for automated dependency security alerts
- axe-core integration for automated accessibility testing in E2E suite

### Epic 7: QA Enhancements
The development team can verify test coverage meets 80% minimum thresholds, validate performance against PRD benchmarks, detect security vulnerabilities automatically, and confirm accessibility compliance across all user-facing pages — all enforced through CI.
**QA-FRs covered:** QA-FR1, QA-FR2, QA-FR3, QA-FR4
**NFRs validated:** NFR1-6 (Performance), NFR7-13 (Security), NFR17-21 (Accessibility)

### QA-FR Coverage Map

QA-FR1: Epic 7 / Story 7.1 - Test coverage infrastructure and CI gate (80% minimum)
QA-FR1: Epic 7 / Story 7.2 - Test coverage gap remediation to reach 80%
QA-FR2: Epic 7 / Story 7.3 - Performance benchmarks via Lighthouse CI
QA-FR3: Epic 7 / Story 7.4 - Security scanning and vulnerability checks in CI
QA-FR4: Epic 7 / Story 7.5 - Accessibility compliance via axe-core and Lighthouse

## Epic 7: QA Enhancements

The development team can verify test coverage meets 80% minimum thresholds, validate performance against PRD benchmarks, detect security vulnerabilities automatically, and confirm accessibility compliance across all user-facing pages — all enforced through CI.

### Story 7.1: Test Coverage Infrastructure & CI Gate

As a developer,
I want code coverage measured and enforced at 80% minimum in CI,
So that regressions in test coverage are caught before code is merged.

**Acceptance Criteria:**

**Given** the project uses Vitest for unit/integration tests
**When** Vitest coverage is configured with `@vitest/coverage-v8`
**Then** running `npm test -- --coverage` produces a coverage report showing statements, branches, functions, and lines

**Given** coverage reporting is configured
**When** the CI pipeline runs on push/PR
**Then** the build fails if any coverage metric (statements, branches, functions, lines) falls below 80%

**Given** a PR is opened
**When** CI completes
**Then** a coverage summary is visible in the GitHub Actions output

**Given** the coverage configuration exists
**When** a developer runs tests locally with `--coverage`
**Then** they see a local coverage report they can inspect before pushing

**Given** existing tests already exist in the codebase
**When** the coverage gate is first enabled
**Then** the current coverage baseline is documented so Story 7.2 knows the gap to fill

### Story 7.2: Test Coverage Gap Remediation

As a developer,
I want all code coverage metrics at or above 80%,
So that the codebase has comprehensive test protection against regressions.

**Acceptance Criteria:**

**Given** the coverage baseline from Story 7.1 shows gaps below 80%
**When** the coverage report is analysed
**Then** the files and modules with the lowest coverage are identified and prioritised

**Given** untested or under-tested source files are identified
**When** unit and integration tests are written for those files
**Then** each new test file is co-located with its source file (e.g. `foo.test.ts` next to `foo.ts`)

**Given** new tests are written for server actions, services, and utilities
**When** tests follow project patterns (Zod validation, standard error shape, Vitest mocks)
**Then** tests verify both success paths and error/edge-case paths

**Given** all new tests are written
**When** the full test suite runs with coverage
**Then** statements, branches, functions, and lines are all at or above 80%

**Given** the CI pipeline runs after all tests are added
**When** the coverage gate evaluates
**Then** the build passes with all metrics at or above 80%

### Story 7.3: Performance Testing with Lighthouse CI

As a developer,
I want automated performance testing against PRD benchmarks in CI,
So that performance regressions are caught before deployment.

**Acceptance Criteria:**

**Given** Lighthouse CI is installed and configured
**When** the CI pipeline runs on push/PR
**Then** Lighthouse audits run against key pages: homepage, coffee catalogue, vinyl catalogue, moods page, and a product detail page

**Given** Lighthouse CI is configured with performance budgets
**When** audits complete
**Then** the following thresholds are enforced:
**And** Performance score >= 90
**And** Largest Contentful Paint (LCP) <= 2s (NFR1)
**And** Time to Interactive (TTI) <= 2s (NFR1)
**And** Cumulative Layout Shift (CLS) <= 0.1

**Given** a Lighthouse audit fails a budget threshold
**When** CI reports the result
**Then** the build fails with a clear message identifying which metric exceeded its budget

**Given** Lighthouse CI runs successfully
**When** the audit completes
**Then** a Lighthouse report is uploaded as a CI artifact for review

**Given** images are present on audited pages
**When** Lighthouse evaluates image optimisation
**Then** images are confirmed lazy-loaded and under 200KB (NFR5)

### Story 7.4: Security Testing & Vulnerability Scanning

As a developer,
I want automated security checks in CI and dependency vulnerability monitoring,
So that known vulnerabilities are detected before they reach production.

**Acceptance Criteria:**

**Given** the CI pipeline runs on push/PR
**When** `npm audit --audit-level=high` executes
**Then** the build fails if any high or critical severity vulnerabilities are found in dependencies

**Given** the GitHub repository is configured
**When** a Dependabot configuration file is added (`.github/dependabot.yml`)
**Then** Dependabot automatically creates PRs for vulnerable dependencies (npm ecosystem, weekly schedule)

**Given** the E2E test suite exists
**When** security-focused E2E tests are added
**Then** tests verify:
**And** authenticated routes redirect unauthenticated users to login (NFR10)
**And** rate limiting blocks excessive login attempts (NFR11)
**And** form inputs reject XSS payloads (NFR11)
**And** direct access to other users' data is denied

**Given** the security tests and audit run in CI
**When** all checks pass
**Then** the pipeline succeeds and no known high/critical vulnerabilities exist

### Story 7.5: Accessibility Testing & Compliance

As a developer,
I want automated accessibility testing across all user-facing pages,
So that WCAG 2.1 AA compliance is verified and regressions are caught.

**Acceptance Criteria:**

**Given** `@axe-core/playwright` is installed
**When** E2E tests run key user-facing pages (homepage, catalogues, moods, cart, checkout, account pages, privacy page)
**Then** each page is scanned with axe-core for WCAG 2.1 AA violations
**And** the test fails if any critical or serious violations are found

**Given** axe-core is integrated into the E2E suite
**When** a new accessibility test file is created (`e2e/accessibility.spec.ts`)
**Then** it covers all major page routes with axe scans

**Given** Lighthouse CI is configured (Story 7.3)
**When** Lighthouse audits run
**Then** the accessibility score threshold is >= 90

**Given** accessibility tests run
**When** violations are found
**Then** the test output clearly identifies the violation, affected element, and WCAG success criterion

**Given** all accessibility tests pass
**When** the CI pipeline completes
**Then** keyboard navigation (NFR18), screen reader compatibility (NFR19), colour contrast (NFR20), and alt text (NFR21) are all verified automatically where possible
