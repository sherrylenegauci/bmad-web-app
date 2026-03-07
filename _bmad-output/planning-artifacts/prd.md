---
stepsCompleted: ['step-01-init', 'step-01b-continue', 'step-02-discovery', 'step-02b-vision', 'step-02c-executive-summary', 'step-03-success', 'step-04-journeys', 'step-05-domain', 'step-06-innovation', 'step-07-project-type', 'step-08-scoping', 'step-09-functional', 'step-10-nonfunctional', 'step-11-polish']
inputDocuments: ['product-brief-sherrylenegauci-2026-03-07.md']
workflowType: 'prd'
documentCounts:
  briefs: 1
  research: 0
  brainstorming: 0
  projectDocs: 0
classification:
  projectType: web_app
  domain: general
  complexity: low
  projectContext: greenfield
---

# Product Requirements Document - sherrylenegauci

**Author:** Sherrylenegauci
**Date:** 2026-03-07

## Executive Summary

A lifestyle platform for coffee and vinyl enthusiasts, built as a single-page web application targeting the UK market. Users discover mood-based pairings of coffee and vinyl records — curated by the platform — then purchase what they discover: coffee subscriptions and vinyl records. MVP focuses on pairing discovery and commerce. The full vision expands into community features, equipment sales, editorial content, and partnership marketplaces.

### What Makes This Special

No existing platform treats coffee and vinyl as a unified lifestyle. Music services sell music. Coffee subscriptions sell coffee. Neither understands that brewing and listening is a single experience defined by mood and ritual. This platform owns that intersection — pairing discovery is the hook, integrated commerce (subscriptions and records) is the monetisation engine, and community belonging (post-MVP) is the retention driver. The core insight: these aren't two audiences — they're one identity with nowhere to go until now.

## Project Classification

- **Project Type:** Web Application (SPA with SSR for SEO)
- **Domain:** General / Consumer Lifestyle & Commerce
- **Complexity:** Low — third-party payment processing, no regulated domain requirements, standard web security practices
- **Project Context:** Greenfield — new product, no existing codebase

## Success Criteria

### User Success

- Users discover a mood-based pairing and complete a purchase within their first session
- Users return to browse new pairings within 30 days of first purchase
- Users convert from one-off purchases to coffee subscription within 3 months

### Business Success

- **North star metric:** Total purchases (one-off + subscription)
- Steady month-over-month growth in purchase volume post-launch
- Subscription conversion rate from one-off buyers tracked as secondary metric

### Technical Success

- SPA loads and displays pairings within 2 seconds on standard broadband
- Purchase flow completes end-to-end without errors (mocked payment integration)
- User accounts function reliably: registration, authentication, order history

### Measurable Outcomes

- Purchase count as primary KPI — tracked weekly from launch
- Subscription sign-up rate as secondary KPI
- Session-to-purchase conversion rate monitored to validate pairing discovery drives buying behaviour

## Product Scope & Phased Development

### MVP Strategy

**MVP Approach:** Revenue MVP — validate that mood-based pairing discovery drives purchases and coffee subscriptions. Prove the core commercial loop before expanding the catalogue or adding community features.

**Resource Requirements:** Small team — front-end developer, back-end developer, designer. Content curation handled by founding team.

### MVP Feature Set (Phase 1)

**Core User Journeys Supported:**
- Maya's journey (discover pairing -> browse -> purchase -> subscribe)
- Tom's journey (browse products -> discover pairings -> purchase)

**Must-Have Capabilities:**
- Mood-based pairing discovery (browse by mood, see curated coffee + vinyl pairings)
- Product catalogue: coffee and vinyl records only
- Product browsing with suggested pairings (cross-referencing)
- Coffee subscription plans (select, manage, cancel)
- User accounts: registration, login, profile, order history
- Unified cart and checkout with mocked payment integration
- WCAG 2.1 AA accessibility compliance
- Near-real-time stock levels with cart validation
- GDPR compliance (cookie consent, privacy policy, account deletion)

**Note:** MVP uses seed data and database-managed content. Admin dashboard, SEO optimisation, analytics integration, support features, and personal data export are deferred to Phase 2.

### Phase 2 — Growth

- Basic admin dashboard: product CRUD, pairing management, mood categories, order viewing
- SEO-optimised product and pairing pages (SSR with structured data markup)
- Google Analytics integration for funnel tracking
- In-app contact form + email support
- Personal data export (GDPR)
- Coffee equipment and vinyl equipment added to catalogue
- Offers and promotions engine
- Personalised recommendations based on purchase history
- Community features: user-submitted pairings, follow users, social feed
- Ratings and reviews on pairings
- Real payment provider integration (replacing mocked payments)
- New pairing notification system (email/push)

### Phase 3 — Expansion

- Curated subscription boxes combining coffee + vinyl
- Partnership marketplace with roasters, record shops, and equipment brands
- Events and meetups
- Editorial content: interviews, lifestyle features
- Advanced admin analytics dashboard

## User Journeys

### Journey 1: Maya Discovers Her Sunday Morning Pairing (Primary User - Success Path)

Maya is a 29-year-old graphic designer in Bristol. She takes her mornings seriously — good coffee, good music, no rush. She's been buying coffee from supermarkets and streaming music digitally, but recently bought a turntable and wants to build a vinyl collection around music she genuinely loves. She's tired of generic coffee subscriptions that don't feel personal.

**Opening Scene:** Maya finds the platform through an Instagram ad featuring a "Rainy Sunday" pairing. She lands on the app and immediately sees mood-based collections — "Slow Morning", "Creative Focus", "Evening Wind Down". She taps "Slow Morning".

**Rising Action:** She discovers a pairing: a medium-roast Ethiopian single origin paired with a Norah Jones vinyl. The pairing description explains why they complement each other — warm, mellow, unhurried. She explores more pairings in the same mood, finding coffees and records she's never heard of. She also browses the vinyl section directly and sees suggested coffee pairings for albums she already loves.

**Climax:** Maya adds the Ethiopian roast to a monthly coffee subscription, drops the Norah Jones vinyl in her cart. One unified checkout. She creates an account to track her order and manage her subscription.

**Resolution:** A week later, her first delivery arrives. She brews the Ethiopian roast, drops the needle on Norah Jones, and thinks "this is exactly what I needed." She opens the app to browse what's new.

### Journey 2: Tom Explores Vinyl Through Coffee (Primary User - Edge Case)

Tom is a 34-year-old secondary school teacher in Leeds. He's a serious coffee nerd — owns a grinder, knows his Arabica from his Robusta — but has never owned a turntable. He stumbles onto the platform looking for a new roast and discovers the pairing concept.

**Opening Scene:** Tom searches for a new single origin coffee and lands on the platform. He browses the coffee catalogue and notices each coffee has vinyl pairings suggested alongside it.

**Rising Action:** Intrigued, he clicks through a few pairings. He discovers that his favourite type of coffee — bright, fruity, African roasts — pairs with upbeat jazz and indie folk records. He didn't know he had a "type" in vinyl.

**Climax:** Tom adds his usual coffee subscription and two vinyl records from the suggested pairings. The platform has converted a coffee buyer into a lifestyle customer.

**Resolution:** Tom becomes a regular, checking in when new pairings drop. He's now buying vinyl monthly alongside his coffee subscription. He tells colleagues about the app — "it's like someone finally understood what Saturday mornings should sound like."

### Journey 3: Admin Team Manages the Platform (Admin/Operations)

A small team manages the platform day-to-day: adding products, creating mood-based pairings, and monitoring orders.

**Opening Scene:** A team member logs into the admin dashboard Monday morning. They need to add a new seasonal coffee from a partner roaster and create three new pairings for an "Autumn Evenings" mood collection.

**Rising Action:** They add the new coffee product with details (origin, roast profile, tasting notes, images, price). They create the mood category "Autumn Evenings" and build pairings — linking specific coffees to specific vinyl records with pairing descriptions.

**Climax:** They review the upcoming week's orders, check subscription renewals processing correctly, and verify the new pairings display properly on the storefront.

**Resolution:** The new seasonal collection goes live. They monitor early engagement and purchases through the admin dashboard to see what's resonating.

### Journey 4: Customer Support Handles an Issue (Support)

A customer has a problem — wrong coffee delivered in their subscription box.

**Opening Scene:** The customer sends an email or uses in-app support to report the issue. They expected a Guatemalan dark roast but received a Colombian medium roast.

**Rising Action:** A support team member reviews the order details, confirms the error against the subscription preferences, and identifies whether it was a fulfilment mistake or a system issue.

**Climax:** Support arranges a replacement delivery of the correct coffee and applies a discount code to the customer's next order as a goodwill gesture.

**Resolution:** The customer receives the correct coffee, feels the issue was handled promptly, and continues their subscription. The team logs the issue to track fulfilment accuracy.

### Journey Requirements Summary

| Capability Area | Revealed By |
|---|---|
| Mood-based pairing discovery (browse by mood) | Maya's journey |
| Product catalogue with cross-referenced pairings | Maya, Tom |
| Product browsing with suggested pairings | Tom's journey |
| Unified cart (coffee, vinyl) | Maya, Tom |
| User accounts (registration, profile, order history) | Maya, Tom |
| Coffee subscription management | Maya, Tom |
| Seasonal/new pairing notifications | Maya, Tom (return visits) |
| Admin: product management (CRUD) | Admin journey |
| Admin: pairing and mood category management | Admin journey |
| Admin: order monitoring and dashboard | Admin journey |
| In-app support and email support | Support journey |
| Order issue resolution workflow | Support journey |
| Subscription preference management | Support journey |

## Innovation & Novel Patterns

### Detected Innovation Areas

- **Mood-based cross-category pairing:** A novel interaction pattern combining coffee and vinyl discovery through shared mood and sensory experience. No existing platform treats these as a unified purchase decision.
- **Lifestyle identity platform:** Positioning coffee and vinyl as one identity rather than two hobbies — creating a new category of lifestyle commerce.

### Market Context & Competitive Landscape

- No direct competitors offer mood-based coffee + vinyl pairing. Adjacent products exist in isolation: coffee subscription services (e.g. Pact, Grind) and vinyl retailers (e.g. Juno, HMV). None bridge the gap.
- The mood-based discovery pattern has precedent in other domains (Spotify mood playlists, wine pairing apps) but has never been applied to coffee + vinyl.

### Validation Approach

- Google Analytics to track pairing engagement funnels: mood selection -> pairing view -> add to cart -> purchase
- Compare conversion rates between users who discover via pairings vs direct product browsing
- Monitor cross-category purchasing: do pairing users buy both coffee and vinyl more often?
- Track session flow to understand which moods and pairings drive the most purchases

## Web Application Architecture Guidance

### Rendering Strategy

SPA with SSR/SSG for SEO-critical pages (product pages, pairing pages, mood collections). Framework decision deferred to architecture phase.

### Browser Support

Chrome and Safari (latest two major versions). Additional browser support in growth phase.

### Responsive Design

Mobile-first responsive design — users will discover pairings on phones as well as desktop.

### SEO Strategy

Product pages, pairing pages, and mood collection pages must be server-rendered and crawlable. Structured data markup for products (schema.org). Meta tags and Open Graph for social sharing.

### Stock & Data Freshness

- **Near-real-time stock levels:** Product availability refreshed on key user actions (page load, add to cart, checkout). Polling interval of 30-60 seconds on product pages.
- **Cart validation:** Stock re-checked at checkout to prevent overselling.
- **Subscription availability:** Coffee subscription products always available (replenishing stock model). Vinyl records subject to finite stock.

### Implementation Notes

- Mocked third-party payment integration for MVP (Stripe or similar — architecture decision)
- Admin dashboard for product, pairing, mood, and order management (can be a separate SPA or integrated admin route)

## Risk Mitigation

**Innovation Risk:** Platform functions as a standalone curated coffee and vinyl shop without mood pairing — the commerce layer is independent of the pairing feature. Pairings can be added, removed, and refined based on user engagement data without platform changes.

**Technical Risk:** Low — standard web app with well-understood patterns. SSR framework choice is the main architectural decision. Mocked payments remove payment integration risk from MVP.

**Market Risk:** Core risk is whether mood-based pairing drives purchases. Mitigated by Google Analytics funnel tracking from day one and standalone fallback as a curated shop.

**Resource Risk:** Tight MVP scope means a small team can deliver. Admin is basic CRUD — no complex dashboards. Content curation is manual and handled by founders. Equipment expansion deferred to reduce initial scope.

## Functional Requirements

### Pairing Discovery

- FR1: Users can browse mood-based collections (e.g. "Slow Morning", "Creative Focus", "Evening Wind Down")
- FR2: Users can view curated pairings within a mood, each showing a coffee and vinyl record with a pairing description
- FR3: Users can view suggested vinyl pairings when browsing a coffee product
- FR4: Users can view suggested coffee pairings when browsing a vinyl product
- FR5: Users can browse all available moods and mood collections

### Product Catalogue

- FR6: Users can browse coffee products with details (origin, roast profile, tasting notes, images, price)
- FR7: Users can browse vinyl records with details (artist, album, genre, images, price)
- FR8: Users can view near-real-time stock availability for all products
- FR9: Users can search and filter products by category, price, and attributes

### User Accounts

- FR10: Users can register an account with email
- FR11: Users can log in and log out
- FR12: Users can view and edit their profile
- FR13: Users can view their order history
- FR14: Users can reset their password
- FR15: _(Phase 2)_ Users can request export of their personal data
- FR16: Users can request deletion of their account and personal data

### Shopping & Checkout

- FR17: Users can add coffee and vinyl products to a unified cart
- FR18: Users can view, update quantities, and remove items from their cart
- FR19: Users can proceed through checkout with mocked payment integration
- FR20: Users can receive order confirmation after successful checkout
- FR21: System validates stock availability at checkout to prevent overselling

### Coffee Subscriptions

- FR22: Users can view available coffee subscription plans
- FR23: Users can subscribe to a coffee subscription plan
- FR24: Users can manage their subscription (pause, cancel, change plan)
- FR25: Users can view their subscription status and next delivery details

### Admin — Product Management _(Phase 2)_

- FR26: _(Phase 2)_ Admin users can create, read, update, and delete coffee products
- FR27: _(Phase 2)_ Admin users can create, read, update, and delete vinyl products
- FR28: _(Phase 2)_ Admin users can manage product stock levels
- FR29: _(Phase 2)_ Admin users can upload and manage product images

### Admin — Pairing & Mood Management _(Phase 2)_

- FR30: _(Phase 2)_ Admin users can create, edit, and delete mood categories
- FR31: _(Phase 2)_ Admin users can create pairings by linking a coffee product to a vinyl product with a mood and description
- FR32: _(Phase 2)_ Admin users can edit and delete existing pairings
- FR33: _(Phase 2)_ Admin users can assign pairings to mood collections

### Admin — Order Management _(Phase 2)_

- FR34: _(Phase 2)_ Admin users can view all orders and their statuses
- FR35: _(Phase 2)_ Admin users can view subscription details and renewal schedules

### Support _(Phase 2)_

- FR36: _(Phase 2)_ Users can submit a support request via in-app contact form
- FR37: _(Phase 2)_ Users can send support enquiries via email
- FR38: _(Phase 2)_ Support team can view and respond to support requests

### SEO & Analytics _(Phase 2)_

- FR39: _(Phase 2)_ Product pages, pairing pages, and mood collection pages are crawlable by search engines
- FR40: _(Phase 2)_ Product pages include structured data markup (schema.org)
- FR41: _(Phase 2)_ System tracks user engagement funnels via Google Analytics (mood selection -> pairing view -> add to cart -> purchase)

## Non-Functional Requirements

### Performance

- NFR1: Initial page load completes within 2 seconds on standard UK broadband (50Mbps+)
- NFR2: Subsequent SPA navigation completes within 500ms
- NFR3: Product and pairing search results return within 1 second
- NFR4: Add-to-cart and cart update operations complete within 500ms
- NFR5: Product images lazy-loaded and optimised to under 200KB per image
- NFR6: Stock availability checks complete within 1 second on page load and cart actions

### Security

- NFR7: All data transmitted over HTTPS (TLS 1.2+)
- NFR8: User passwords hashed using industry-standard password hashing algorithm
- NFR9: User sessions expire after 30 minutes of inactivity
- NFR10: Admin routes protected by role-based access control — admin functions inaccessible to regular users
- NFR11: Input validation and sanitisation on all user-submitted data to prevent XSS and injection attacks
- NFR12: GDPR compliance: cookie consent banner, privacy policy, and account deletion capabilities (data export deferred to Phase 2)
- NFR13: Personal data (email, name, order history) encrypted at rest

### Scalability

- NFR14: System supports 500 concurrent users with no degradation in response times
- NFR15: Architecture supports horizontal scaling for future growth beyond MVP without re-architecture
- NFR16: Database queries optimised for product catalogue of up to 10,000 SKUs

### Accessibility

- NFR17: WCAG 2.1 AA compliance across all user-facing pages
- NFR18: Full keyboard navigation support for all interactive elements
- NFR19: Screen reader compatible with semantic HTML and ARIA labels
- NFR20: Colour contrast ratios meet AA minimum (4.5:1 for normal text, 3:1 for large text)
- NFR21: All product images include descriptive alt text

### Reliability

- NFR22: 99.9% uptime during UK business hours (8am-10pm GMT)
- NFR23: Automated health checks and alerting for critical service failures
- NFR24: Database backups performed daily with point-in-time recovery capability
- NFR25: Graceful error handling — users see friendly error messages, never stack traces

### Integration

- NFR26: Third-party payment integration abstracted behind interface for easy swap from mocked to real provider
- NFR27: Google Analytics integration must not degrade page performance
- NFR28: External service failures (payment, analytics) handled gracefully without breaking core user experience
