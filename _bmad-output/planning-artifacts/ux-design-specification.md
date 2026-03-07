---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]
lastStep: 14
workflowStatus: complete
inputDocuments: ['product-brief-sherrylenegauci-2026-03-07.md', 'prd.md', 'prd-validation-report.md', 'architecture.md']
---

# UX Design Specification sherrylenegauci

**Author:** Sherrylenegauci
**Date:** 2026-03-07

---

## Executive Summary

### Project Vision

A mood-driven lifestyle commerce platform that pairs specialty coffee with vinyl records for UK enthusiasts. The core UX proposition is that brewing and listening are a single sensory ritual defined by mood — and the platform experience must embody that ritual. Discovery is the hook, commerce is seamless but secondary to the feeling of exploration. The platform occupies a white space: no existing product bridges coffee and vinyl as a unified lifestyle experience.

### Target Users

**Maya (Primary — The Discoverer):** 29, Bristol, graphic designer. Comfortable with e-commerce, values intentionality over convenience. Discovers the platform through Instagram ads or social sharing. She browses by mood, lingers over pairing descriptions, and converts when a pairing *resonates*. She's building a ritual, not filling a basket.

**Tom (Secondary — The Coffee-First Convert):** 34, Leeds, teacher. Confident online shopper, arrives via Google search looking for specialty coffee. Discovers the pairing concept serendipitously through cross-referenced vinyl suggestions on coffee product pages. The platform expands his identity from coffee nerd to lifestyle enthusiast.

Both users are digitally comfortable, expect polished e-commerce UX, but are here to *linger and savour*, not speed-shop.

### Key Design Challenges

- **Mood as navigation:** Mood-based discovery is a novel pattern with no established conventions. Users need to immediately understand how to explore by mood without explanation or onboarding friction.
- **Dual-product catalogue coherence:** Coffee and vinyl are fundamentally different product types with different attributes (origin/roast vs. artist/genre). The UX must present them as a unified experience within pairings while also supporting independent browsing.
- **Sensory richness without performance cost:** The platform should feel like a record shop meets coffee bar — warm, textured, visually immersive — while meeting 2-second page load targets and mobile-first responsive requirements.
- **Discovery-to-commerce transition:** Users are in "savour" mode during discovery but need a frictionless shift into purchase mode. The cart and checkout must feel natural, not jarring.

### Design Opportunities

- **Mood-first landing experiences:** Tailor entry points from Instagram/Google to land users directly in mood contexts — not generic homepages. A "Rainy Sunday" ad lands you in the "Rainy Sunday" mood collection.
- **Sensory storytelling through pairing descriptions:** Each pairing is a micro-narrative explaining *why* this coffee and this record belong together. This is the emotional engine of conversion.
- **Cross-discovery as surprise and delight:** Tom's journey — finding vinyl suggestions on a coffee page — is a UX moment that can feel magical if designed well. Subtle, contextual, never forced.
- **Ritual reinforcement through subscription:** The subscription isn't just commerce — it's a promise that next month's morning ritual is already curated for you.

## Core User Experience

### Defining Experience

The platform supports two equally valid discovery modes: **mood-led wandering** (browsing mood collections, exploring pairings) and **intent-driven searching** (filtering by product attributes like origin, roast, genre, artist). Both paths converge on the same destination — a pairing or product that resonates — and both must feel first-class. The core loop is: **discover something that fits your mood or taste, understand why it's special, and buy it without friction.**

### Platform Strategy

- **Web application, mobile-first responsive** — equally optimised for phone-on-the-couch and laptop-with-a-coffee browsing
- **Touch and mouse/keyboard parity** — mood browsing must feel tactile on mobile; search and filtering must feel precise on desktop
- **No offline requirements** for MVP
- **Chrome and Safari** (latest two major versions), additional browsers in growth phase
- **No native app** for MVP — responsive web covers both use cases

### Effortless Interactions

- **Ordering must be invisible:** From "I want this" to "it's mine" should feel like one thought, not a multi-step process. Add to cart without leaving the page. Checkout with minimal fields. Subscription sign-up as simple as choosing a plan and confirming.
- **Mood navigation should be intuitive without instruction:** Users land, see moods, understand the concept, and start browsing — no onboarding, no tutorial, no explanation needed.
- **Cross-discovery should feel serendipitous:** Vinyl suggestions on coffee pages (and vice versa) should appear as natural recommendations, not as intrusive upsells.
- **Cart should travel with you:** Whether browsing moods, searching products, or reading a pairing description, the cart is always accessible but never in the way.

### Critical Success Moments

- **First pairing view:** The moment a user sees a coffee and vinyl paired together with a sensory description — this is where the concept clicks or doesn't. If this moment fails, nothing else matters.
- **"Add to cart" during discovery:** The transition from savouring to purchasing must feel seamless. If the user has to leave the discovery context to buy, the spell breaks.
- **First delivery experience:** Outside the platform, but the UX must set expectations — order confirmation, delivery details, subscription next-steps — so the physical experience matches the digital promise.
- **Return visit recognition:** When Maya comes back, the platform should feel like it remembers her. New pairings surfaced, subscription status visible, her taste profile reflected.

### Experience Principles

1. **Discovery is the product.** The experience of exploring moods and pairings *is* the value — commerce enables it, but never interrupts it.
2. **Two doors, one room.** Whether users enter through mood browsing or product search, they arrive at the same rich experience. Neither path is secondary.
3. **Purchase is a whisper, not a shout.** Buying should feel like a natural conclusion to discovery — effortless, minimal steps, no context-switching.
4. **Sensory before transactional.** Every screen should evoke the feeling of the product — warmth, texture, ritual — before it asks for a click or a payment.

## Desired Emotional Response

### Primary Emotional Goals

- **Delight:** The platform should consistently deliver small moments of surprise and pleasure — an unexpected pairing that feels *perfect*, a description that makes you smile, a visual detail that rewards attention. Delight is what turns a transaction into a memory.
- **Trust:** Users must feel confident that the curation is genuine, the products are quality, and the platform respects their time and data. Trust is built through consistency, transparency, and polish — no broken promises, no dark patterns, no friction that feels manipulative.
- **Excitement:** Every visit should carry the possibility of discovering something new. New pairings, seasonal collections, a coffee you've never tried paired with a record you've never heard. Excitement is the engine of return visits.

### Emotional Journey Mapping

| Stage | Desired Emotion | What Triggers It |
|---|---|---|
| First landing | Curiosity + intrigue | Mood-led visual design that immediately communicates "this is different" |
| Browsing moods | Excitement + anticipation | Each mood collection feels like opening a door to a new atmosphere |
| Viewing a pairing | Delight + recognition | The pairing description makes the user think "yes, that's exactly right" |
| Adding to cart | Quiet satisfaction | Effortless action that doesn't break the browsing spell |
| Checkout | Trust + confidence | Clean, minimal, secure — no surprises, no hidden costs |
| Order confirmation | Anticipation + warmth | Feeling that something special is on its way |
| Return visit | Excitement + belonging | New content to discover, platform remembers you |
| Error / issue | Reassurance + trust | Gentle guidance, honest communication, easy resolution |

### Micro-Emotions

- **Delight over mere satisfaction:** We don't want users to think "that worked fine." We want "oh, that's lovely." Every interaction should aim one notch above functional.
- **Trust over skepticism:** First-time visitors will wonder "is this real?" Polished design, genuine copy, transparent pricing, and visible curation quality answer that question before it's fully formed.
- **Excitement over routine:** Even for subscribers on their tenth visit, there should be something that feels fresh — a new seasonal mood, a staff pick, a pairing they wouldn't have found on their own.

### Design Implications

- **Delight** → Micro-interactions and subtle animations (e.g., a gentle transition when entering a mood collection). Rich, sensory product photography. Pairing descriptions written with warmth and personality, not marketing copy. Unexpected details that reward exploration.
- **Trust** → Consistent visual language with no jarring style breaks. Transparent pricing with no hidden fees at checkout. High-quality imagery that accurately represents products. Accessible, human support pathways. GDPR compliance presented as care, not legal obligation.
- **Excitement** → Visual cues for new and seasonal content. Dynamic mood collections that change with seasons or events. "New this week" or featured pairing moments. A sense that the catalogue is alive and curated by people who care.

### Emotional Design Principles

1. **Delight is in the details.** Invest in the small moments — a transition, a turn of phrase, a colour choice — because accumulated micro-delights create an experience people remember and return to.
2. **Trust is earned by consistency.** Every element — from typography to checkout flow to error messaging — must feel like it belongs to the same caring, competent hand. One jarring moment can undo ten delightful ones.
3. **Excitement requires freshness.** The platform must feel *alive*. Static catalogues don't excite. Seasonal curation, new pairings, and evolving mood collections signal that real people are behind this, actively crafting the experience.

## UX Pattern Analysis & Inspiration

### Inspiring Products Analysis

**Instagram — Visual Immersion & Browse-First Experience**
- Image-first design where content fills the viewport — no UI chrome competing with the visual experience
- Browsing feels effortless and open-ended; users enter without intent and stay through visual pull
- The Explore page uses algorithmic mood-matching without making users define their mood explicitly
- Interaction is minimal: scroll, tap, save. The content does the work.
- Lesson for us: Mood collections should feel like Instagram Explore — visual, full-bleed, scroll-driven. Let the pairing imagery and atmosphere pull users in rather than asking them to read and choose.

**Spotify — Mood-Based Discovery & Taste Intelligence**
- Mood playlists ("Chill Vibes", "Morning Coffee", "Deep Focus") prove that mood-as-navigation works at scale
- Discover Weekly creates excitement through personalised freshness — "what will I find this week?"
- Seamless transitions between related content: playlist to artist to album to related genre — you're always one tap from something new
- The "Made for You" positioning builds trust in curation while maintaining discovery excitement
- Lesson for us: Our mood collections should function like Spotify playlists — curated, named with emotional resonance, and connected so browsing one mood naturally leads to discovering another. The pairing-to-pairing flow should feel as fluid as Spotify's song-to-artist navigation.

**Airbnb — Sensory Storytelling Meets Effortless Commerce**
- Product pages are stories, not spec sheets — rich photography, evocative descriptions, a feeling of *being there*
- The browsing experience builds desire before asking for commitment
- Search and filtering are powerful but never overwhelming — progressive disclosure keeps it simple until you need more
- Checkout is a masterclass in trust-building: transparent pricing, clear steps, no surprises, security signals throughout
- Lesson for us: Pairing pages should follow Airbnb's storytelling model — sensory photography, evocative descriptions of *why* this coffee and record belong together. The checkout should mirror Airbnb's clarity: transparent pricing, minimal steps, trust at every stage.

### Transferable UX Patterns

**Navigation Patterns:**
- **Mood-as-browse (Spotify):** Mood categories as primary navigation entry points, with fluid transitions between related moods and pairings
- **Visual grid browsing (Instagram):** Image-dominant card layouts for mood collections and pairings, prioritising atmosphere over text
- **Progressive disclosure filtering (Airbnb):** Simple default browse with expandable search and filter options for intent-driven users like Tom

**Interaction Patterns:**
- **Scroll-to-discover (Instagram):** Continuous, frictionless browsing within mood collections — no pagination, no dead ends
- **Contextual recommendations (Spotify):** "Because you liked this pairing..." or related pairings surfaced naturally alongside the current view
- **In-context purchase (Airbnb):** Add to cart and subscription sign-up available directly on the pairing/product page without navigating away

**Visual Patterns:**
- **Full-bleed imagery (Instagram/Airbnb):** Photography fills the frame, creating sensory immersion that supports delight and excitement
- **Warm, editorial typography (Airbnb):** Pairing descriptions styled as editorial content — generous spacing, readable fonts, warmth in the copy voice
- **Subtle motion (Spotify):** Gentle transitions between moods and pairings that reinforce the feeling of *entering* an atmosphere

### Anti-Patterns to Avoid

- **Information overload on browse screens:** Avoid cluttered product grids with too many attributes visible at once — this kills the "linger and savour" experience. Let visuals lead, details on demand.
- **Aggressive upselling and cross-selling:** Pop-ups, "you might also like" carousels on every page, "add this too!" at checkout — these erode trust and feel transactional. Cross-discovery should feel organic, not pushy.
- **Cold, transactional checkout:** Checkout flows that feel like filling in a government form. No unnecessary fields, no walls of terms, no visual disconnection from the warm browsing experience.
- **Generic stock photography:** Nothing destroys trust faster than coffee stock photos that look nothing like the product. Imagery must feel authentic and specific to each product and pairing.
- **Forced account creation before browsing:** Gating mood discovery or pairing viewing behind registration kills first-visit magic. Let users explore freely, prompt sign-up only when they're ready to purchase.

### Design Inspiration Strategy

**What to Adopt:**
- Instagram's image-first, scroll-driven browse experience for mood collections
- Spotify's mood-as-navigation model and fluid content-to-content transitions
- Airbnb's sensory storytelling on product/pairing detail pages
- Airbnb's transparent, trust-building checkout flow

**What to Adapt:**
- Spotify's personalisation engine — simplified for MVP as curated "staff picks" and "new this week" rather than algorithmic recommendations
- Instagram's Explore grid — adapted to show coffee + vinyl pairings as paired cards rather than individual posts
- Airbnb's search/filter — scaled down for a smaller catalogue, emphasising mood browse over complex filtering

**What to Avoid:**
- Instagram's infinite scroll without purpose — our browse needs to guide toward pairings and purchase, not endless consumption
- Spotify's complexity in navigation layers — our information architecture is simpler and should stay that way
- Airbnb's heavy reliance on reviews for trust — we build trust through curation quality and editorial voice instead (reviews are Phase 2)

## Design System Foundation

### Design System Choice

**Themeable System: Tailwind CSS + Headless Component Library (e.g., Radix UI or Headless UI)**

A utility-first CSS framework paired with unstyled, accessible component primitives. This gives complete visual control over the brand experience while leveraging battle-tested interaction patterns for accessibility and responsiveness.

### Rationale for Selection

- **Speed-to-MVP:** Tailwind's utility classes enable rapid prototyping and iteration without writing custom CSS from scratch. Headless components provide accessible dropdowns, modals, tabs, and dialogs out of the box — no need to build interactive patterns from zero.
- **Visual freedom:** Unlike Material or Ant Design, there is no default "look" to fight against. The warm, editorial, sensory aesthetic we need can be expressed natively without overriding opinionated framework styles.
- **Mobile-first responsive:** Tailwind's responsive utilities are designed mobile-first, directly supporting the platform strategy.
- **Accessibility compliance:** Headless component libraries ship with WCAG-compliant keyboard navigation, focus management, and ARIA attributes — critical for meeting WCAG 2.1 AA requirements without manual implementation.
- **Small team efficiency:** One system covers styling, responsiveness, and component interaction. No need for separate CSS architecture decisions.

### Implementation Approach

- **Tailwind CSS** for all visual styling — colours, typography, spacing, layout, responsive breakpoints, animations
- **Headless component library** (Radix UI or Headless UI) for interactive elements — modals, dropdowns, tabs, accordions, dialog overlays
- **Custom components** built on top of headless primitives for product-specific patterns — pairing cards, mood collection grids, subscription plan selectors
- **Design tokens** defined in Tailwind config for consistent brand application: colour palette, font families, spacing scale, border radius, shadow styles

### Customization Strategy

**Brand Foundation:**
- **Primary palette:** Warm orangey tones — ranging from deep burnt amber to soft peach, evoking espresso crema, vinyl warmth, and lamplight. Complemented by warm neutrals (cream, soft brown, charcoal) rather than cool greys.
- **Logo:** A distinctive brand mark for the platform, warm-toned, integrated into navigation and favicon
- **Typography:** An editorial serif or rounded sans-serif for headings (warmth, personality), paired with a clean sans-serif for body text (readability, trust)
- **Photography style:** Rich, warm-toned product photography with natural lighting — coffee in ceramic cups, vinyl on turntables, real textures and surfaces. No sterile studio shots.

**Component Customization:**
- Tailwind config extended with custom colour tokens (e.g., `amber-50` through `amber-900`, `cream`, `espresso`, `vinyl-black`)
- Border radius set to soft/rounded to reinforce warmth — no sharp corners
- Shadow styles kept subtle and warm-toned — adding depth without coldness
- Transition and animation tokens defined for the gentle, mood-shifting micro-interactions identified in our emotional design principles

**What This Enables:**
- Every screen feels like the same brand without a component library "look" showing through
- Rapid iteration on visual details during MVP without re-architecting styles
- Easy evolution toward a more refined design system in Phase 2 as the brand matures

## Defining Experience

### The Core Interaction

**"Pick a mood, discover a perfect pairing."**

The defining experience is mood-based pairing discovery — selecting a mood and being presented with curated coffee + vinyl pairings that feel *right*. This is what users describe to friends. This is the interaction that converts curiosity into purchase. Everything else on the platform (product browsing, search, subscriptions, checkout) serves or extends this moment.

### User Mental Model

**The Curated Boutique**

Users should feel like they're walking into a beautifully curated shop — not scrolling a feed or querying a database. Each mood collection is a *room* in this shop, with its own atmosphere, lighting, and character. The platform has impeccable taste, and users trust that taste because they can feel the human curation behind every pairing.

**How users currently solve this problem:**
- They don't. There's no existing product that pairs coffee and vinyl by mood. Users currently discover coffee through subscription services (Pact, Grind) and vinyl through record shops or Discogs — these are separate experiences with no sensory connection between them.
- The closest analogue is Spotify mood playlists — but those are music-only and algorithmically generated, not hand-curated across two product categories.

**Mental model expectations:**
- Moods should feel immediately recognisable and emotionally resonant — "Slow Morning" should *feel* slow and morning-like before you read a word
- Pairings within a mood should feel cohesive and intentional — not random combinations
- The curation should feel opinionated — this isn't a marketplace showing everything, it's an editor saying "trust me, these two belong together"

### Success Criteria

- **"This is exactly right":** The user sees a pairing and the coffee + vinyl combination feels intuitively correct — the description confirms what the imagery already suggested
- **Immediate comprehension:** A first-time visitor understands the concept (mood → pairing → coffee + vinyl) within seconds, without explanation or onboarding
- **Effortless transition to purchase:** From "I love this pairing" to "it's in my cart" requires no more than one tap/click, without leaving the pairing context
- **Trust in curation:** Users feel confident that the pairing is genuinely considered, not algorithmically generated or randomly assembled
- **Discovery momentum:** After viewing one pairing, users naturally want to see more — either within the same mood or exploring a different one

### Novel UX Patterns

**Pattern Classification: Familiar patterns combined in a novel way**

The individual elements are all established:
- Mood-as-navigation (Spotify playlists)
- Curated product recommendations (Airbnb "Collections")
- Paired product presentation (wine + food pairing apps)
- Image-led browsing (Instagram, Pinterest)

What's novel is the *combination*: mood-driven navigation leading to cross-category product pairings (coffee + vinyl) with sensory storytelling and integrated commerce. No user education needed for individual patterns — the novelty is in how they connect.

**Familiar metaphors leveraged:**
- "Mood" as a filter is universally understood from music streaming
- "Pairing" as a concept is understood from food and wine culture
- "Curated collection" is understood from boutique retail and editorial commerce

**Our unique twist:**
- Two fundamentally different product categories (coffee and vinyl) unified by sensory and emotional experience rather than functional category
- Curation that explains *why* — pairing descriptions that articulate the sensory connection, building trust and delight simultaneously

### Experience Mechanics

**1. Initiation — Entering a Mood**
- User lands on homepage and sees mood collections presented as visual, atmospheric cards — each mood has a distinct colour temperature, imagery style, and evocative name
- User taps/clicks a mood that resonates with how they feel right now (or how they *want* to feel)
- Transition into the mood collection feels like stepping through a doorway — subtle shift in background tone, imagery, and atmosphere

**2. Interaction — Exploring Pairings**
- Within a mood, pairings are presented as paired cards: coffee on one side, vinyl on the other, connected by a sensory pairing description
- Users scroll through pairings at their own pace — no rush, no countdown, no gamification
- Each pairing can be expanded to reveal full product details (origin, tasting notes, artist, track listing) without leaving the mood context
- "Add to cart" buttons are present but visually quiet — available when you want them, invisible when you're just browsing

**3. Feedback — Confirming the Choice**
- Adding to cart triggers a warm, subtle confirmation — a gentle animation, not an aggressive pop-up
- Cart icon updates with item count, providing passive awareness without interrupting the flow
- The pairing card subtly reflects that one or both items are in the cart, reinforcing the feeling of "I chose this"

**4. Completion — From Discovery to Purchase**
- Users can continue exploring more pairings or moods after adding to cart
- When ready to purchase, cart is one tap away — accessible from any screen
- Checkout maintains the warm brand aesthetic — it should feel like the last step of the same experience, not a jarring transition to "payment mode"
- Order confirmation echoes the mood and pairing language: "Your Slow Morning is on its way"

## Visual Design Foundation

### Color System

**Base Palette — Warm Light Foundation:**
- **Background:** Warm cream/off-white (`#FFF8F0` or similar) — not sterile white, but the colour of a page in a well-loved book
- **Surface:** Slightly warmer cream for cards and elevated elements (`#FFF3E6`)
- **Text primary:** Warm charcoal (`#3D2C1E`) — rich and readable without the coldness of pure black
- **Text secondary:** Warm brown (`#8B7355`) — for supporting copy, meta information, timestamps

**Brand Accent Palette — Warm Orange Spectrum:**
- **Primary accent:** Burnt amber/warm orange (`#D4722A`) — the hero colour for CTAs, active states, brand moments
- **Primary hover:** Deeper amber (`#B85E1F`)
- **Primary light:** Soft peach for backgrounds and highlights (`#FFE8D6`)
- **Secondary accent:** Deep espresso brown (`#4A2C17`) — for grounding elements, footer, admin contrast

**Mood Accent System — Per-Collection Colour Shifts:**
Each mood collection carries its own accent colour that subtly tints the experience while the base palette stays consistent:
- "Slow Morning" — soft golden amber (`#E8A849`)
- "Creative Focus" — warm terracotta (`#C75D3A`)
- "Evening Wind Down" — deep sunset orange (`#B54D2E`)
- "Rainy Sunday" — muted warm taupe (`#A68B6B`)
- "Weekend Energy" — bright warm coral (`#E07452`)

These accent colours influence: mood card backgrounds, header tinting within a mood collection, pairing card accent borders, and subtle background washes. The shift should feel like a change in lighting, not a change in brand.

**Semantic Colours:**
- **Success:** Warm sage green (`#6B9E6B`) — for confirmations, in-stock indicators, subscription active
- **Warning:** Amber (`#D4972A`) — for low stock, subscription renewal reminders
- **Error:** Warm red (`#C44D3F`) — for form errors, out-of-stock, payment issues. Warm-toned, not alarming.
- **Info:** Warm slate (`#6B7B8D`) — for neutral system messages

**Accessibility Compliance:**
- All text/background combinations to meet WCAG 2.1 AA minimum contrast (4.5:1 for body text, 3:1 for large text)
- Primary accent on cream background to be tested and adjusted if contrast falls below threshold
- Interactive elements to have visible focus states using the primary accent colour

### Typography System

**Typeface Pairing — Modern and Approachable:**
- **Headings:** Plus Jakarta Sans (or similar geometric rounded sans-serif) — warm, modern, approachable. Used for mood names, pairing titles, section headings, product names. Weight range: Semi-Bold (600) for h1/h2, Medium (500) for h3/h4.
- **Body:** Inter or DM Sans — clean, highly readable, warm without being quirky. Used for pairing descriptions, product details, UI labels, form inputs. Weight range: Regular (400) for body, Medium (500) for emphasis.
- **Accent/Editorial:** Optionally, a serif like DM Serif Display for select hero moments — a featured pairing quote, a mood collection tagline — used sparingly for warmth and personality contrast.

**Type Scale (mobile-first, rem-based):**

| Level | Size | Weight | Usage |
|---|---|---|---|
| h1 | 2rem (32px) | 600 | Page titles, mood collection names |
| h2 | 1.5rem (24px) | 600 | Section headings, product names |
| h3 | 1.25rem (20px) | 500 | Pairing titles, card headings |
| Body | 1rem (16px) | 400 | Pairing descriptions, product details |
| Small | 0.875rem (14px) | 400 | Meta info, prices, labels |
| Caption | 0.75rem (12px) | 500 | Tags, badges, timestamps |

**Line Heights:**
- Headings: 1.2–1.3 (tight, impactful)
- Body text: 1.6 (generous, comfortable reading for pairing descriptions)
- Small/Caption: 1.4

### Spacing & Layout Foundation

**Spacing Scale (8px base unit):**

| Token | Value | Usage |
|---|---|---|
| xs | 4px | Inline element gaps, icon padding |
| sm | 8px | Tight spacing within components |
| md | 16px | Standard component internal padding |
| lg | 24px | Between related components |
| xl | 32px | Between sections |
| 2xl | 48px | Major section breaks |
| 3xl | 64px | Page-level vertical rhythm |

**Layout Strategy — Airy and Spacious:**
- Generous white space between elements — the platform should *breathe*
- Maximum content width: 1200px centered, with comfortable side margins
- Card-based layouts with visible spacing between cards (min 24px gap)
- Mobile: single column with full-width cards. Tablet: 2-column grid. Desktop: 3-column grid for product/pairing browsing
- Hero sections and mood collection headers use full-width imagery with overlaid text

**Grid System:**
- 12-column grid for desktop layout flexibility
- Gutter width: 24px
- Container padding: 16px (mobile), 24px (tablet), 32px (desktop)
- Mood collection pages: asymmetric layouts allowed to avoid rigid grid feel — supporting the "curated boutique" mental model

**Border Radius:**
- Cards and containers: 12px (soft, rounded, warm)
- Buttons: 8px (inviting, not pill-shaped)
- Input fields: 8px (consistent with buttons)
- Avatar/profile images: full circle
- No sharp corners anywhere in the user-facing UI

### Accessibility Considerations

- **Colour contrast:** All colour pairings validated against WCAG 2.1 AA. Mood accent colours tested on both cream backgrounds and surface cards.
- **Focus states:** Visible focus ring using primary accent colour (2px solid) on all interactive elements for keyboard navigation
- **Touch targets:** Minimum 44x44px for all tappable elements on mobile (WCAG 2.1 AA)
- **Font sizing:** Base 16px ensures readability. No text below 12px. Users can scale via browser zoom without layout breaking.
- **Colour independence:** Information never conveyed by colour alone — icons, labels, and patterns supplement colour indicators (e.g., stock status uses icon + text + colour)
- **Motion sensitivity:** Mood transition animations respect `prefers-reduced-motion` — graceful fallback to instant transitions

## Design Direction Decision

### Design Directions Explored

Six design directions were generated and evaluated as interactive HTML mockups:

1. **Editorial Warmth** — Serif headings, editorial layout, lifestyle magazine feel
2. **Immersive Full-Bleed** — Bold gradient hero, atmospheric immersion
3. **Card-Forward Grid** — Pinterest-style cards, mood tabs, search-first
4. **Split-Screen Storytelling** — Mood atmosphere left, products right
5. **Minimal Boutique** — Ultra-clean, maximum white space, editorial restraint
6. **Dashboard Discovery** — Sidebar navigation, structured, returning-user focused

### Chosen Direction

**Hybrid: Direction 1 (Editorial Warmth) + Direction 3 (Card-Forward Grid)**

A platform that leads with editorial warmth and sensory curation, built on a scannable card-based browsing system.

### Design Rationale

**From Direction 1 — Editorial Warmth:**
- DM Serif Display for hero headings and pairing descriptions — gives the platform personality and warmth that distinguishes it from generic e-commerce
- Editorial pairing presentation: coffee and vinyl side-by-side with a sensory description connecting them, styled as editorial content not product listings
- Featured pairing component with the evocative quote-style description block — this is the emotional engine of the platform
- Warm surface cards with soft rounded corners on the cream background

**From Direction 3 — Card-Forward Grid:**
- Mood tab navigation across the top — horizontal mood pills that let users quickly switch between mood collections without page changes
- Search bar in the header for intent-driven users (Tom's journey)
- Card grid layout for browsing multiple pairings at once — scannable, visually led, with compact pairing descriptions
- Quick add-to-cart button on each card — the "+" button that lets users buy without breaking the browse flow
- Combined pricing display on cards (coffee price + vinyl price) for at-a-glance value

**Why this combination works:**
- **Homepage and featured content** use Direction 1's editorial approach — the hero, mood collection cards with imagery, featured pairing with full storytelling description. This is Maya's entry point: warm, immersive, curated.
- **Mood collection pages and browse views** use Direction 3's card grid with mood tabs — efficient scanning, quick add-to-cart, search available. This is where both Maya and Tom spend most of their time.
- **Pairing detail views** return to Direction 1's editorial style — when you click into a specific pairing, you get the full storytelling experience with the side-by-side product layout and sensory description.
- The serif accent type (DM Serif Display) from Direction 1 appears in hero headings, mood collection names, and pairing descriptions — giving editorial warmth at the moments that matter most. Plus Jakarta Sans handles everything else for clean readability.

### Implementation Approach

**Page-Level Direction Mapping:**

| Page | Primary Direction | Key Elements |
|---|---|---|
| Homepage | Direction 1 | Hero with serif heading, mood collection cards with imagery, featured pairing editorial block |
| Mood Collection | Direction 3 | Mood tabs, card grid of pairings, search bar, quick add-to-cart |
| Pairing Detail | Direction 1 | Side-by-side coffee + vinyl, editorial description, "Add Both" CTA |
| Product Pages (Coffee/Vinyl) | Direction 3 | Card grid, filters, quick add-to-cart, cross-referenced pairing suggestions |
| Cart & Checkout | Direction 1 | Warm, editorial feel, clean and spacious, trust-building |
| Subscription | Direction 1 | Editorial presentation of plans, warm visual language |
| Account/Orders | Direction 3 | Clean card-based layout, structured and scannable |
| Admin Dashboard | Direction 3 | Card grid, structured, efficient (functional over atmospheric) |

**Typography Blend:**
- DM Serif Display: Homepage hero, mood collection names, pairing detail descriptions, featured content
- Plus Jakarta Sans: All other headings, navigation, buttons, labels, card titles
- Inter/DM Sans: Body text, product details, form inputs

**Component Fusion:**
- Mood tab bar (Direction 3) replaces mood card grid (Direction 1) on browse pages — more efficient, less vertical space
- Pairing cards (Direction 3) with enhanced descriptions inspired by Direction 1 — more evocative copy than a typical product card
- Featured pairing block (Direction 1) used on homepage and mood collection hero positions — the editorial anchor point
- Quick add-to-cart "+" button (Direction 3) on all card views — commerce is always one tap away

## User Journey Flows

### Journey 1: Maya's Mood Discovery (Primary Success Path)

**Entry:** Instagram ad or social link → lands on mood collection page (e.g., "Slow Morning")

```mermaid
flowchart TD
    A[Lands on Mood Collection from Instagram/Social] --> B[Sees mood atmosphere: hero image, mood name, accent colour shift]
    B --> C[Scrolls pairing card grid within mood]
    C --> D{Pairing catches her eye?}
    D -->|Yes| E[Taps pairing card → expands to editorial detail view]
    D -->|Browse more| C
    E --> F[Reads sensory pairing description]
    F --> G{Wants to buy?}
    G -->|Add Both| H[Taps 'Add Both' → warm confirmation animation]
    G -->|Add One| I[Taps '+' on coffee OR vinyl individually]
    G -->|Not yet| J[Browses back to grid or explores another mood]
    H --> K[Cart icon updates with count]
    I --> K
    J --> C
    K --> L{Continue browsing?}
    L -->|Yes| M[Explores more pairings or switches mood via tabs]
    L -->|Ready to buy| N[Taps cart icon]
    M --> C
    N --> O[Cart view: items listed with pairing context]
    O --> P{Add subscription?}
    P -->|Yes| Q[Selects coffee subscription plan from in-cart prompt]
    P -->|No| R[Proceeds to checkout]
    Q --> R
    R --> S[Guest checkout: email, shipping, payment]
    S --> T[Order confirmation with mood-flavoured messaging]
    T --> U[Prompt: 'Save your order — create an account']
    U -->|Creates account| V[Account created, order linked]
    U -->|Skips| W[Order confirmed, email receipt sent]
```

**Key UX decisions:**
- Landing directly in a mood collection (not homepage) when arriving from social — maintains the atmospheric promise of the ad
- Pairing card grid (Direction 3) with expandable editorial detail (Direction 1) — scan then savour
- "Add Both" as primary CTA on pairing detail — reinforces the pairing concept over individual products
- Subscription prompt appears naturally in cart, not as a separate flow
- Guest checkout default — account creation is post-purchase and optional
- Order confirmation uses mood language: "Your Slow Morning is on its way"

### Journey 2: Tom's Product-First Discovery (Search Entry)

**Entry:** Google search for specialty coffee → lands on coffee product page or catalogue

```mermaid
flowchart TD
    A[Lands on coffee product page / catalogue from Google] --> B{Entry point?}
    B -->|Product page| C[Sees coffee details: origin, roast, tasting notes, price]
    B -->|Catalogue| D[Browses coffee card grid with filters]
    D --> E[Filters by roast/origin/price]
    E --> F[Taps coffee product card]
    F --> C
    C --> G[Below product details: 'Pairs well with...' vinyl suggestions]
    G --> H{Intrigued by pairing?}
    H -->|Yes| I[Taps suggested vinyl → sees pairing detail with sensory description]
    H -->|No| J[Adds coffee to cart directly]
    I --> K{Resonates?}
    K -->|Add Both| L[Adds coffee + vinyl pairing to cart]
    K -->|Just coffee| J
    K -->|Explore more| M[Taps mood tag on pairing → enters mood collection]
    M --> N[Now in Maya's journey: browse mood grid]
    J --> O[Cart icon updates]
    L --> O
    O --> P{Continue shopping?}
    P -->|Yes| Q[Browses more coffee or explores pairings]
    P -->|Checkout| R[Cart → Guest checkout → Confirmation]
    Q --> D
    R --> S[Post-purchase: account creation prompt]
```

**Key UX decisions:**
- Coffee product pages are SEO-optimised and function as standalone product pages — they work for Google traffic without requiring mood context
- "Pairs well with..." section appears naturally below product details — it's a discovery moment, not an upsell
- Tapping a mood tag on a pairing bridges Tom into Maya's mood-browsing experience — the "two doors, one room" principle in action
- Same cart and checkout flow regardless of entry point

### Journey 3: Admin Curation (Content Management)

**Entry:** Admin login → dashboard

```mermaid
flowchart TD
    A[Admin logs in] --> B[Admin dashboard: overview of products, pairings, orders]
    B --> C{Task?}
    C -->|Add product| D[Select product type: Coffee or Vinyl]
    D -->|Coffee| E[Form: name, origin, roast, tasting notes, images, price, stock]
    D -->|Vinyl| F[Form: artist, album, genre, year, images, price, stock]
    E --> G[Save product → live in catalogue]
    F --> G
    C -->|Create mood| H[Form: mood name, description, accent colour, hero image]
    H --> I[Save mood category → available for pairings]
    C -->|Create pairing| J[Select coffee product + vinyl product]
    J --> K[Select mood category]
    K --> L[Write pairing description — sensory narrative]
    L --> M[Preview pairing as it will appear to users]
    M --> N{Looks right?}
    N -->|Yes| O[Publish pairing → live on platform]
    N -->|Edit| L
    C -->|View orders| P[Order list with status filters]
    P --> Q[View order details, subscription status]
    C -->|Manage stock| R[Product stock levels overview]
    R --> S[Update stock quantities]
```

**Key UX decisions:**
- Admin uses Direction 3's structured card-based layout — efficient, scannable, functional
- Pairing creation includes a preview step showing exactly how it appears to users — quality control for the editorial experience
- Sensory description field is the most important field in pairing creation — prominently placed with writing guidance
- Stock management is a separate, focused view — not buried in product edit forms

### Journey 4: Subscription Management (Returning User)

**Entry:** Returns to platform → logs in → account area

```mermaid
flowchart TD
    A[Returns to platform] --> B[Logs in or recognised via session]
    B --> C[Homepage reflects returning user: subscription status visible]
    C --> D{Action?}
    D -->|Browse new pairings| E[Mood collection with 'New this week' indicators]
    D -->|Manage subscription| F[Account → Subscription page]
    F --> G[Current plan details: coffee type, frequency, next delivery date]
    G --> H{Change needed?}
    H -->|Change plan| I[Select new plan → confirmation]
    H -->|Pause subscription| J[Choose pause duration → confirmation]
    H -->|Cancel subscription| K[Reason prompt → confirm cancellation]
    H -->|No change| L[Back to browsing]
    I --> M[Updated plan confirmation with next delivery details]
    J --> N[Pause confirmation with resume date]
    K --> O[Cancellation confirmed with 'come back anytime' message]
    D -->|View orders| P[Order history with pairing context preserved]
    P --> Q[Reorder items from past orders]
    E --> R[Discovers new pairing → adds to next delivery or one-off cart]
```

**Key UX decisions:**
- Returning users see subscription status on homepage — "Your next delivery: Mar 14" — reinforcing the ritual
- New pairing indicators create the excitement emotional goal on return visits
- Subscription management is clear and honest — pause and cancel are easy to find, not hidden. This builds trust.
- Order history preserves pairing context — "You ordered the Slow Morning pairing on Feb 12" — not just product names
- Reordering from history is one tap — effortless repeat purchase

### Journey Patterns

**Navigation Patterns:**
- **Mood-tab switching:** Horizontal tabs persist at top of browse views — one tap to change mood without page reload
- **Breadcrumb context:** Within a mood or pairing, users always know where they are: Home → Slow Morning → Ethiopian + Norah Jones
- **Cart omnipresence:** Cart icon with count visible on every screen, accessible in one tap from any context

**Decision Patterns:**
- **Progressive disclosure:** Card grid shows essential info (name, short description, price). Tap to expand for full editorial detail.
- **Dual-action CTAs:** Pairing details offer "Add Both" (primary) and individual "+" buttons (secondary) — respects both pairing buyers and individual shoppers
- **Smart defaults:** Guest checkout pre-selected. Subscription plan most popular option highlighted. Shipping to UK pre-filled.

**Feedback Patterns:**
- **Warm confirmation:** Add-to-cart triggers subtle animation and cart count update — acknowledges action without interrupting flow
- **Mood-contextual messaging:** Order confirmations, subscription updates, and error messages use the warmth and personality of the brand voice
- **Progress indicators:** Checkout shows clear step indicators (Details → Shipping → Payment → Confirmation) — builds confidence and trust

### Flow Optimization Principles

- **Maximum 3 taps from landing to cart:** Whether entering through mood or search, users can add to cart within 3 interactions
- **Zero mandatory account creation before purchase:** Guest checkout reduces friction; account creation is post-purchase and value-driven ("save your orders, manage subscriptions")
- **Unified cart for all purchase types:** One-off vinyl, one-off coffee, and subscription plans all live in the same cart with one checkout flow
- **Error recovery is gentle:** Out-of-stock items show alternatives from the same mood. Payment failures preserve cart contents. Form errors highlight the specific field with helpful copy, not red warnings.
- **Every dead end has an exit:** No page leaves users stuck — mood browsing always suggests related moods, empty search results suggest popular pairings, post-purchase prompts new discovery

## Component Strategy

### Design System Components

**From Headless Component Library (Radix UI / Headless UI):**

| Component | Usage | Customization Needed |
|---|---|---|
| Dialog/Modal | Cart slide-over, subscription confirmation, account creation prompt | Warm brand styling, soft rounded corners, cream overlay backdrop |
| Tabs | Mood tab bar foundation | Custom horizontal scroll, mood accent colours per tab |
| Toast | Add-to-cart confirmation, form success | Warm animation, brand voice copy, amber accent |
| Dropdown/Select | Product filters (roast, origin, genre), sort options, admin selects | Styled to match surface cards, warm border colours |
| Accordion | Product detail sections, FAQ, subscription plan details | Subtle expand animation, warm divider lines |
| Radio Group | Subscription plan selection, checkout options | Custom warm accent checkmark |
| Checkbox | Filter multi-select, GDPR consent, admin bulk actions | Custom warm accent checkmark |
| Popover | Quick product preview on hover (desktop), filter tooltips | Surface card styling with subtle shadow |
| Navigation Menu | Main site navigation, mobile hamburger menu | Brand-styled with warm colours, DM Serif logo |
| Form primitives | All inputs, textareas, labels | Warm border, rounded 8px, accent focus ring |

**From Tailwind (styling patterns, not components):**
- Button variants (primary accent, outline, ghost, disabled)
- Badge/tag styles (mood tags, stock status, subscription status)
- Card container patterns (surface background, 12px radius, subtle shadow)
- Grid layouts (responsive 1/2/3 column)
- Typography classes (serif hero, sans heading, body)
- Transition/animation utilities (mood shifts, add-to-cart confirmation)

### Custom Components

#### Pairing Card

**Purpose:** Primary browse unit — displays a coffee + vinyl pairing as a single scannable card in the grid.
**Usage:** Mood collection browse pages, homepage "New This Week," search results.
**Anatomy:**
- Gradient/image header area reflecting mood accent colour
- Coffee icon + name + short attribute (e.g., "Light roast")
- Vinyl icon + name + short attribute (e.g., "Jazz")
- One-line pairing description (sensory, evocative)
- Combined price display (coffee price + vinyl price)
- Quick add "+" button (bottom-right)
- Mood tag badge (top-left of image area)

**States:**
- Default: Surface card on cream background
- Hover: Subtle lift (translateY -4px), soft shadow deepens
- In cart: Subtle accent border or checkmark indicator on the "+" button
- Out of stock: Greyed pricing, "+" button disabled, "Notify me" link

**Variants:**
- Standard (3-column grid)
- Featured/large (spans 2 columns, more description visible)

**Accessibility:** Card is a clickable region (link to pairing detail). "+" button has `aria-label="Add [coffee name] and [vinyl name] to cart"`. Mood tag is decorative, not interactive.

#### Mood Collection Card

**Purpose:** Visual entry point into a mood on the homepage — atmospheric, image-led, inviting.
**Usage:** Homepage mood grid (3 columns desktop, 1 column mobile).
**Anatomy:**
- Full-width gradient/image area with mood accent colour
- Mood name (DM Serif Display, overlaid or below image)
- Short evocative tagline (1 line)
- Pairing count badge (e.g., "8 pairings")

**States:**
- Default: Warm gradient with mood accent
- Hover: Slight scale-up (1.02), shadow deepens
- New content: "New" badge indicator

**Accessibility:** Entire card is a link to mood collection page. `aria-label="Explore [mood name] — [pairing count] pairings"`.

#### Featured Pairing Block

**Purpose:** Editorial hero component — the signature storytelling moment for a single pairing.
**Usage:** Homepage featured section, top of mood collection pages.
**Anatomy:**
- Full-width surface card with generous padding
- Coffee product (icon, name, attributes, price) — left side
- Vinyl product (icon, name, attributes, price) — right side
- Central divider or connecting element
- Pairing description in DM Serif Display italic — the sensory narrative
- "Add Both to Cart" primary CTA button
- "Add Coffee Only" / "Add Vinyl Only" outline secondary buttons

**States:**
- Default: Warm surface with editorial layout
- Coffee in cart: Coffee side shows subtle "in cart" indicator
- Vinyl in cart: Vinyl side shows subtle "in cart" indicator
- Both in cart: Both indicators active, primary CTA changes to "View Cart"

**Accessibility:** Semantic heading for pairing title. Each product is a link to its detail page. CTAs have descriptive `aria-label` with product names and prices.

#### Product Card

**Purpose:** Individual coffee or vinyl product card for catalogue browsing.
**Usage:** Coffee catalogue, vinyl catalogue, search results, "Pairs well with" suggestions.
**Anatomy:**
- Product image area (gradient placeholder for MVP, real photography when available)
- Product name (Plus Jakarta Sans, semi-bold)
- Key attributes (2-3 lines: origin/roast or artist/genre)
- Price
- Quick add "+" button
- "Pairs with..." link (shows how many pairings this product is in)

**States:**
- Default, Hover (lift + shadow), In cart, Out of stock (same pattern as Pairing Card)
- Subscription-eligible: Small badge "Subscribe & save"

**Variants:**
- Coffee card (attributes: origin, roast, tasting notes)
- Vinyl card (attributes: artist, album, genre, year)

**Accessibility:** Card links to product detail page. "+" has descriptive `aria-label`. Stock status communicated via text + icon, not colour alone.

#### Mood Tab Bar

**Purpose:** Horizontal mood navigation for switching between mood collections without page reload.
**Usage:** Top of mood collection pages, below main navigation.
**Anatomy:**
- Horizontally scrollable row of mood pills/tabs
- Each tab: mood name, optional pairing count
- Active tab: filled with mood accent colour, white text
- Inactive tabs: surface background, secondary text colour
- "All Pairings" tab as first option

**States:**
- Active tab: Filled accent colour
- Inactive: Surface colour, hover shows accent-light background
- Overflow: Horizontal scroll with fade indicators on edges (mobile)

**Accessibility:** Radix Tabs primitive provides keyboard navigation (arrow keys to switch). `role="tablist"` with `role="tab"` per item. Active tab announced by screen reader.

#### Pairing Detail View

**Purpose:** Expanded editorial view of a single pairing — the full storytelling experience.
**Usage:** When user clicks into a pairing from the card grid. Can be a full page or a large expandable panel.
**Anatomy:**
- Mood context header (mood name, accent colour wash)
- Coffee product section: image, name, full attributes (origin, roast profile, tasting notes), price, "Add to Cart" button
- Vinyl product section: image, name, full attributes (artist, album, genre, year, tracklist), price, "Add to Cart" button
- Pairing description: DM Serif Display, generous font size, centred, italic — the sensory narrative
- "Add Both" primary CTA
- "Explore more in [mood name]" link back to mood collection
- "Related pairings" suggestions below

**States:**
- Default: Full editorial layout
- Items in cart: Individual product CTAs update, "Add Both" becomes "View Cart"
- Out of stock on one product: That product shows "Out of Stock" with notification option, other product still purchasable

**Accessibility:** Heading hierarchy (h1 for pairing name, h2 for product names). Products are landmark regions. All images have descriptive alt text.

#### Subscription Plan Selector

**Purpose:** Choose and compare coffee subscription plans.
**Usage:** Subscription page, in-cart subscription upsell prompt.
**Anatomy:**
- 2-3 plan cards side by side (e.g., Weekly, Fortnightly, Monthly)
- Each card: plan name, frequency, price per delivery, key benefit line
- Recommended plan highlighted with accent border and "Most Popular" badge
- "Select Plan" button per card
- Comparison details expandable below (what's included, flexibility, cancel anytime messaging)

**States:**
- Default: All plans shown, recommended highlighted
- Selected: Chosen plan has filled accent background
- In cart: Selected plan shows "In your cart" indicator

**Accessibility:** Radio group pattern — selecting a plan is a single action. Plan details readable by screen reader with clear pricing and frequency.

#### Cart Item Row

**Purpose:** Line item in the cart that preserves pairing context.
**Usage:** Cart slide-over panel, cart page.
**Anatomy:**
- Product icon/thumbnail
- Product name and key attribute
- Pairing context label (e.g., "Part of: Slow Morning pairing") — if bought as a pair
- Quantity selector (for vinyl/coffee one-offs)
- Price
- Remove button (subtle, not prominent)
- For subscriptions: plan name, frequency, "Manage" link

**States:**
- Default: Clean row layout
- Quantity updated: Subtle price recalculation animation
- Removing: Slide-out animation, undo toast for 5 seconds
- Out of stock since added: Warning banner on item with "Remove" and "Find alternative" options

**Accessibility:** Each item is a list item. Remove button has `aria-label="Remove [product name] from cart"`. Quantity uses stepper with `aria-label`.

### Component Implementation Strategy

**Build Approach:**
- All custom components built as React components (or framework equivalent) using Tailwind utility classes for styling
- Headless primitives from Radix/Headless UI provide interaction logic (focus management, keyboard nav, ARIA)
- Design tokens from Tailwind config ensure colour, spacing, and typography consistency across all components
- Components are composable — Pairing Card reuses Product Card internally, Featured Pairing Block reuses Pairing Detail elements

**Naming Convention:**
- UI primitives: `Button`, `Input`, `Badge`, `Card` (generic, reusable)
- Product components: `PairingCard`, `ProductCard`, `MoodCard` (domain-specific)
- Layout components: `MoodTabBar`, `FeaturedPairingBlock`, `CartItemRow` (page-specific)

### Implementation Roadmap

**Phase 1 — MVP Core (launch-critical):**
- Pairing Card — needed for all mood collection browsing
- Mood Collection Card — needed for homepage
- Product Card — needed for catalogue pages
- Mood Tab Bar — needed for mood navigation
- Cart Item Row — needed for checkout flow
- Featured Pairing Block — needed for homepage hero
- All button/input/form primitives styled to brand

**Phase 2 — MVP Complete:**
- Pairing Detail View — full editorial expansion
- Subscription Plan Selector — subscription flow
- Toast notifications — add-to-cart feedback
- Modal dialogs — account creation, confirmations

**Phase 3 — Post-MVP Enhancement:**
- "New" badge animations for returning users
- Advanced filter panel component
- Admin-specific components (product form, pairing builder with preview)
- Notification components (subscription reminders, new pairing alerts)

## UX Consistency Patterns

### Button Hierarchy

**Primary Button (Accent filled):**
- **When to use:** The single most important action on a screen. "Add Both to Cart," "Checkout," "Subscribe," "Save Product."
- **Visual:** `bg-accent text-white rounded-lg px-6 py-3 font-semibold`. Hover: `bg-accent-hover`. Transition: 0.2s ease.
- **Rule:** Maximum ONE primary button visible per context. If two actions compete, one must be secondary.
- **Disabled state:** Opacity 50%, cursor not-allowed, no hover effect.

**Secondary Button (Outline):**
- **When to use:** Supporting actions that complement the primary. "Add Coffee Only," "Add Vinyl Only," "View Details," "Continue Browsing."
- **Visual:** `border-accent text-accent bg-transparent rounded-lg px-6 py-3`. Hover: fills to `bg-accent text-white`.
- **Rule:** Can appear alongside primary buttons. Never used alone as the only CTA.

**Ghost Button (Text-only):**
- **When to use:** Tertiary or navigational actions. "Cancel," "Skip," "Back," breadcrumb links, filter clear.
- **Visual:** `text-secondary bg-transparent px-4 py-2`. Hover: `text-accent`. Underline optional for links.
- **Rule:** Never for critical actions. Used where the action is optional or navigational.

**Icon Button (Quick actions):**
- **When to use:** Add-to-cart "+", remove, close, expand. Compact actions within cards or list items.
- **Visual:** `w-9 h-9 rounded-lg bg-accent text-white` (primary) or `bg-surface text-secondary` (neutral). Hover: lift or colour shift.
- **Rule:** Always paired with `aria-label`. Never used for text-heavy actions.

**Destructive Button:**
- **When to use:** Delete, cancel subscription, remove account. Actions with consequence.
- **Visual:** `bg-transparent text-error border-error`. Hover: `bg-error text-white`. Never the default prominent button on a page.
- **Rule:** Always requires confirmation (modal or inline "Are you sure?"). Never styled as primary.

### Feedback Patterns

**Success Feedback:**
- **Toast notification:** Slides in from top-right (desktop) or bottom (mobile). Warm sage green accent. Auto-dismisses after 4 seconds. Shows action taken + undo option where applicable.
- **Examples:** "Ethiopian Yirgacheffe added to cart" with undo. "Subscription updated — next delivery Mar 21."
- **Inline confirmation:** Checkmark animation on the element itself (e.g., "+" button becomes a tick briefly).

**Error Feedback:**
- **Form errors:** Warm red border on the specific field. Error message appears below the field in small text, warm red. Never a red banner at the top of the form — always contextual.
- **System errors:** Toast notification with warm red accent. Copy is honest and helpful: "Something went wrong — your cart is safe. Please try again." Never technical jargon.
- **Payment errors:** Inline within checkout step. Preserves all entered data. Suggests checking card details or trying another method.

**Warning Feedback:**
- **Low stock:** Amber badge on product card: "Only 3 left." No urgency countdown — informative, not pressuring.
- **Out of stock:** Grey overlay on product image. Price greyed. "+" button replaced with "Notify me when available" link. Never removed from the page entirely.
- **Subscription renewal:** Amber inline banner on account page: "Your subscription renews on Mar 14. Manage your plan."

**Info Feedback:**
- **Neutral system messages:** Warm slate styling. Used for: "Showing results for 'Ethiopian'" in search, "Prices include VAT," "Free delivery on orders over £30."
- **Empty states:** Never just blank space. Always a warm, branded illustration or message with a clear next action (see Empty States below).

**Loading Feedback:**
- **Skeleton screens:** Surface-coloured placeholder cards matching the layout of the content being loaded. Subtle pulse animation. Never a spinner on a blank page.
- **Image loading:** Gradient placeholder in the mood accent colour, replaced by image on load. No broken image icons ever.
- **Action loading:** Button shows inline spinner (replacing text) during processing. Button disabled to prevent double-click. Text returns on completion or error.

### Empty & Loading States

**Empty Mood Collection:**
- Message: "We're curating pairings for [mood name]. Check back soon — or explore [related mood]."
- Visual: Warm illustration or the mood's gradient as background. CTA to browse other moods.

**Empty Search Results:**
- Message: "We couldn't find anything for '[search term]'. Try browsing by mood instead?"
- Visual: Suggestion chips for popular moods. "Popular pairings" card grid below.

**Empty Cart:**
- Message: "Your cart is empty. Time to discover your next pairing."
- Visual: CTA button "Explore Moods" linking to homepage mood grid.

**No Order History (new account):**
- Message: "No orders yet. Your first perfect morning is waiting."
- CTA: "Browse Pairings."

**Loading States:**
- **Page load:** Skeleton screen matching page layout. Appears within 200ms if content hasn't loaded.
- **Mood tab switch:** Content area shows skeleton cards. Tab highlight switches immediately for responsiveness.
- **Add to cart:** Button shows spinner for max 1 second. If longer, spinner persists with "Still adding..." text after 3 seconds.
- **Checkout processing:** Full-page overlay with branded loading animation. "Processing your order..." message. Never allows back-navigation during payment processing.

### Form & Validation Patterns

**Input Fields:**
- **Visual:** `bg-surface border border-accent-light rounded-lg px-4 py-3 text-body`. Focus: `border-accent ring-2 ring-accent-light`.
- **Labels:** Always visible above the field (no floating labels — they cause accessibility issues). Plus Jakarta Sans, 14px, semi-bold.
- **Placeholder text:** Secondary colour, used sparingly for format hints only (e.g., "you@email.com"). Never as the label.

**Validation Timing:**
- **On blur:** Validate when user leaves the field. Don't validate while typing — it's distracting.
- **On submit:** Validate all fields. Scroll to first error. Focus the errored field.
- **Real-time:** Only for password strength indicators and search-as-you-type. Never for standard text inputs.

**Error Display:**
- Error message appears below the field: warm red, 13px, with a small warning icon.
- Field border changes to warm red.
- Error clears as soon as user starts correcting the field (on change, not on blur).

**Required Fields:**
- Mark optional fields with "(optional)" label suffix rather than marking required fields with asterisks. Most fields are required — marking the exception is cleaner.

**Checkout Form Specifics:**
- Stepped progress: Details → Shipping → Payment → Confirmation. Each step is a clean, focused card. Only one step visible at a time.
- Smart defaults: UK shipping pre-selected. Most popular payment method (card) pre-expanded.
- Address: Single address block with postcode lookup. Minimal fields.
- Guest checkout: Email only required for order confirmation delivery. No password field until post-purchase account creation prompt.

**Search:**
- Search bar in header: `bg-surface rounded-lg px-4 py-2.5` with search icon left-aligned.
- Instant results: Dropdown appears after 2+ characters, showing top 3 matches per category (coffee, vinyl, pairings, moods).
- No results: Shows "No results for '[term]'" with mood browse suggestion.
- Mobile: Search icon in header expands to full-width search bar on tap.

**Filters:**
- **Location:** Below mood tab bar on catalogue pages. Horizontal chip-style filters for key attributes.
- **Behaviour:** Filter changes update results immediately (no "Apply" button). Active filters shown as dismissable chips.
- **Mobile:** Filters collapse into a "Filter" button that opens a bottom sheet with all filter options.
- **Clear all:** Ghost button "Clear filters" appears when any filter is active.

### Navigation Patterns

**Main Header:**
- **Desktop:** Logo (left) | Moods, Coffee, Vinyl, Subscriptions (centre) | Search, Cart with count (right)
- **Mobile:** Logo (left) | Search icon, Cart icon with count (right) | Hamburger menu for full navigation
- **Sticky behaviour:** Header stays fixed on scroll. Subtle shadow appears on scroll to separate from content.
- **Cart indicator:** Badge with item count. Animates (gentle bounce) when an item is added.

**Mood Tab Bar:**
- **Position:** Below main header on mood collection and browse pages.
- **Behaviour:** Horizontal scroll on mobile with fade indicators. Click/tap switches mood content below without page reload. Active tab uses mood accent colour.
- **Persistence:** Tab bar stays fixed below header on scroll within mood collection pages.

**Breadcrumbs:**
- **Format:** Home > [Mood Name] > [Pairing Name] — using ">" separator, warm secondary text colour.
- **When shown:** Product detail pages, pairing detail pages, account sub-pages. Not on homepage or top-level browse pages.
- **Mobile:** Truncated to show only parent > current. Full breadcrumb on desktop.

**Footer:**
- **Content:** About, Contact/Support, Subscription FAQ, Privacy Policy, Cookie Preferences, Social links.
- **Visual:** Espresso brown background, cream text. Warm, grounding, not an afterthought.
- **Rule:** Always present. Never hidden. Contains all legal/compliance links for GDPR.

**Back Navigation:**
- **Behaviour:** Browser back button always works predictably. Mood tab switches don't create history entries (replaceState, not pushState). Pairing detail view creates a history entry so back returns to the mood grid.
- **Mobile:** No custom back button in the UI — rely on browser/OS back gesture. Exception: checkout flow shows a "Back" ghost button to return to previous step.

**Page Transitions:**
- **Between pages:** Instant navigation with skeleton loading states. No full-page transitions or animations.
- **Within pages (mood switch):** Subtle fade on content area (200ms) when switching mood tabs. Content skeleton while loading.
- **Modal/overlay:** Slide-in from right (cart), fade-in with backdrop (confirmations). Always dismissable via close button, backdrop click, or Escape key.

## Responsive Design & Accessibility

### Responsive Strategy

**Mobile (< 768px) — Phone on the Couch:**
- Single column layout throughout
- Full-width cards for pairings, products, and mood collections
- Mood tab bar horizontally scrollable with fade indicators
- Header: Logo left, search icon + cart icon right, hamburger menu for navigation
- Featured Pairing Block stacks vertically: coffee above, description middle, vinyl below
- Pairing Detail View stacks vertically with full-width product sections
- Filters collapse into "Filter" button opening bottom sheet
- Touch targets minimum 44x44px for all interactive elements
- Bottom of viewport kept clear — no fixed bottom bars for MVP

**Desktop (>= 1024px) — Laptop with a Coffee:**
- Multi-column layouts: 3-column pairing/product grids, 2-column pairing detail
- Maximum content width: 1200px centred with generous side margins
- Header: Logo left, navigation centre, search bar + cart right
- Featured Pairing Block displays side-by-side: coffee left, vinyl right, description centre
- Hover states active: card lift, button colour shifts, popover previews
- Mood tab bar fully visible without scrolling (if moods fit)
- Filters displayed inline as horizontal chips below mood tabs

**In-Between (768px–1023px):**
- Handled naturally by Tailwind's responsive grid — no tablet-specific designs
- 2-column grids where desktop uses 3
- Header adapts: may show condensed navigation or switch to hamburger depending on available space
- Touch targets maintained at 44x44px (touch-capable devices at this size)

### Breakpoint Strategy

**Tailwind Standard Breakpoints:**

| Breakpoint | Width | Primary Use |
|---|---|---|
| `sm` | 640px | Minor mobile adjustments (larger phones, small layout tweaks) |
| `md` | 768px | 2-column grids activate, layout shifts from single to multi-column |
| `lg` | 1024px | Full desktop layout: 3-column grids, side-by-side pairing detail, expanded header navigation |
| `xl` | 1280px | Maximum content width container centres, extra breathing room in margins |

**Mobile-First Approach:**
- All base CSS is mobile. Breakpoints add complexity upward.
- Default: single column, full-width cards, stacked layouts, hamburger navigation
- `md` and above: multi-column grids, expanded navigation, inline filters
- `lg` and above: hover states, full desktop layout, maximum content width

**Key Layout Transitions:**

| Component | Mobile | md (768px+) | lg (1024px+) |
|---|---|---|---|
| Pairing grid | 1 column | 2 columns | 3 columns |
| Product grid | 1 column | 2 columns | 3 columns |
| Mood collection cards | 1 column, full width | 2 columns | 3 columns |
| Featured Pairing Block | Stacked vertical | Stacked vertical | Side-by-side horizontal |
| Pairing Detail | Stacked vertical | Stacked vertical | 2-column (coffee / vinyl) |
| Header navigation | Hamburger menu | Hamburger menu | Full inline navigation |
| Search | Icon → expanding bar | Icon → expanding bar | Persistent search bar |
| Filters | "Filter" button → bottom sheet | Inline chips | Inline chips |
| Subscription plans | Stacked cards | 2 across | 3 across |
| Cart | Full-page view | Slide-in panel from right | Slide-in panel from right |

### Accessibility Strategy

**Compliance Target: WCAG 2.1 AA**

This is the industry standard for consumer web applications and is required by the PRD (NFR17).

**Semantic HTML Foundation:**
- Proper heading hierarchy on every page (h1 → h2 → h3, never skipping levels)
- Landmark regions: `<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>` on every page
- Lists (`<ul>`, `<ol>`) for product grids, cart items, navigation menus
- `<button>` for actions, `<a>` for navigation — never the reverse
- `<form>` with `<label>` for every input — no inputs without associated labels

**Keyboard Navigation:**
- All interactive elements reachable via Tab key in logical order
- Skip link ("Skip to main content") as first focusable element on every page
- Mood tab bar: arrow keys to switch tabs (Radix Tabs primitive handles this)
- Modal dialogs: focus trapped within modal, Escape to close, focus returns to trigger on close
- Card grids: cards are focusable links, "+" button is separately focusable within the card
- Checkout steps: Tab moves through form fields in order, Enter submits current step

**Screen Reader Support:**
- All images have descriptive `alt` text: product images describe the product ("Ethiopian Yirgacheffe coffee beans, light roast"), mood images describe the atmosphere ("Warm golden sunrise over a coffee cup and vinyl record")
- Mood accent colour changes are not relied upon for information — mood name is always present as text
- Pairing cards announce: "[Coffee name] paired with [Vinyl name] — [mood name] — [combined price]"
- Cart count announced on change: "Cart updated, [n] items"
- Loading states announced: `aria-live="polite"` regions for dynamic content updates
- Form errors announced immediately: `aria-describedby` linking inputs to error messages
- "Add to cart" confirmation announced: `aria-live="assertive"` toast

**Colour and Contrast:**
- All text meets 4.5:1 contrast ratio against background (normal text) and 3:1 (large text/UI components)
- Warm charcoal (#3D2C1E) on cream (#FFF8F0) = approximately 10:1 — well above AA
- Primary accent (#D4722A) on cream (#FFF8F0) = approximately 4.1:1 — validate and adjust to 4.5:1 for any small text usage. Use accent only for large text, icons, or UI components where 3:1 is sufficient.
- Information never conveyed by colour alone: stock status uses icon + text + colour, error states use icon + text + border colour, mood identity uses name + colour
- Focus states: 2px solid accent ring visible against all backgrounds

**Motion and Animation:**
- All animations respect `prefers-reduced-motion` media query
- Reduced motion fallback: instant transitions replace animations, no skeleton pulse
- No auto-playing animations or carousels — all motion is user-initiated or subtle system feedback
- Mood tab transitions: 200ms fade (or instant if reduced motion preferred)

**Touch Accessibility:**
- Minimum touch target: 44x44px for all interactive elements
- Adequate spacing between touch targets to prevent mis-taps (minimum 8px gap)
- No hover-only interactions — everything accessible via tap (popovers become tap-to-open on touch devices)
- No gesture-only interactions — swipe to dismiss always paired with close button alternative

### Testing Strategy

**Automated Testing (every build):**
- Lighthouse accessibility audit — target score 95+
- axe-core integration in CI pipeline — zero critical/serious violations
- ESLint jsx-a11y plugin — catch accessibility issues at code time
- Contrast ratio validation for all colour combinations in design tokens

**Screen Reader Testing (per release):**
- VoiceOver (Safari, macOS/iOS) — primary screen reader for Safari users
- NVDA (Chrome, Windows) — most popular free screen reader
- Test critical journeys: mood browse → pairing view → add to cart → checkout
- Verify dynamic content announcements (cart updates, toast notifications, loading states)

**Keyboard Testing (per feature):**
- Tab through every page verifying logical focus order
- Verify skip link works on every page
- Test all modal/dialog focus trapping and escape behaviour
- Verify mood tab arrow key navigation
- Complete checkout flow using keyboard only

**Cross-Browser Testing:**
- Chrome (latest 2 versions) — primary
- Safari (latest 2 versions) — primary
- Additional browsers in growth phase
- Test on actual devices: iPhone (Safari), Android (Chrome), MacBook (Chrome/Safari)

**Responsive Testing:**
- Chrome DevTools device simulation for rapid iteration
- Actual device testing on iPhone SE (smallest supported), iPhone 14/15 (common), MacBook (desktop)
- Verify touch targets on actual touch devices — DevTools simulation doesn't catch all touch issues

### Implementation Guidelines

**For Developers:**

**Responsive:**
- Write mobile-first CSS: base styles are mobile, use `md:` and `lg:` Tailwind prefixes to add desktop complexity
- Use `rem` for typography and spacing, `%` or `fr` for layout widths — avoid fixed `px` for anything that should scale
- Test every component at 320px width (iPhone SE) — if it works there, it works everywhere
- Images: use `srcset` and `sizes` attributes for responsive image loading. Lazy load all images below the fold.
- Never use `overflow: hidden` on body — breaks iOS bounce scroll and causes unexpected clipping

**Accessibility:**
- Every interactive element needs a visible focus style — never `outline: none` without a replacement
- Every image needs `alt` text — decorative images use `alt=""`
- Every form input needs a `<label>` — use `htmlFor` association, not wrapping (cleaner for screen readers)
- Dynamic content updates use `aria-live` regions — `polite` for non-urgent (cart count), `assertive` for urgent (errors)
- Test with keyboard after every new interactive component — if you can't reach it with Tab, it's broken
- Use Radix/Headless UI primitives for complex interactions (modals, tabs, dropdowns) — they handle ARIA correctly out of the box

**Performance (Accessibility Adjacent):**
- First Contentful Paint under 1.5s — slow sites are inaccessible to users on poor connections
- No layout shift after initial paint — content jumping is disorienting for all users, especially screen reader users
- Skeleton screens load within 200ms — perceived performance matters for cognitive accessibility
