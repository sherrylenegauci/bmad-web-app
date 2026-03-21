# Story 4.1: Add to Cart & Cart Management

## Story
As a visitor, I want to add coffee and vinyl products to a cart and manage its contents, so I can collect products before checkout.

## Status: ready-for-dev

## Acceptance Criteria

1. **CartButton on product detail pages** — "Add to Cart" button on coffee and vinyl detail pages; disabled with "Out of Stock" label when stock_level = 0
2. **Toast notification on add** — Slide-in toast: "{Product name} added to cart" with undo action; auto-dismisses after 4s
3. **Cart badge in header** — Item count badge on the ShoppingCart icon in Header; animates on add
4. **Cart page/panel** — Full-page `/cart` route showing all items as CartItemRow components with product name, quantity controls, unit price, line total
5. **Quantity management** — Increase/decrease quantity buttons (min 1); remove item button; subtotal updates immediately
6. **Empty cart state** — "Your cart is empty. Time to discover your next pairing." with CTA "Explore Moods" linking to /moods
7. **Cart persistence** — Zustand store with client-side persistence (persisted to localStorage); clears on logout
8. **Accessibility** — All controls keyboard navigable; screen reader announces price, quantity, total; touch targets >= 44x44px

## Dev Notes

### Existing Infrastructure
- **Cart store exists** at `src/stores/cart-store.ts` — has `addItem`, `removeItem`, `clearCart` but missing `updateQuantity`
- **UI store exists** at `src/stores/ui-store.ts` — has `isCartOpen`, `setCartOpen`
- **Header exists** at `src/components/layout/Header.tsx` — already has ShoppingCart icon placeholder button
- **Product detail pages exist** — coffee at `src/app/products/coffee/[slug]/page.tsx`, vinyl at `src/app/products/vinyl/[slug]/page.tsx`
- **PriceDisplay component** — already exists for formatting pence to GBP
- **StockIndicator component** — already exists

### Implementation Tasks

#### Task 1: Enhance Cart Store
- Add `updateQuantity(productId: string, quantity: number)` action
- Add `getItemCount()` and `getTotalPrice()` computed values
- Add Zustand `persist` middleware with localStorage
- Add `clearCart()` call on logout (hook into auth)
- CartItem type: `{ productId, productType: 'coffee' | 'vinyl', productName, quantity, unitPrice, slug }`

#### Task 2: CartButton Component
- `src/components/shared/CartButton.tsx` — Client Component
- Props: `{ productId, productType, productName, unitPrice, slug, stockLevel }`
- States: default → loading → success (checkmark) → default
- Disabled when stockLevel = 0
- Calls `useCartStore().addItem()` and triggers toast

#### Task 3: Toast System
- Use a simple toast component or integrate with existing UI patterns
- `src/components/shared/Toast.tsx` — positioned top-right desktop, bottom mobile
- Auto-dismiss after 4s; shows undo button
- Use `aria-live="polite"` for screen reader announcements

#### Task 4: Cart Badge in Header
- Update `src/components/layout/Header.tsx` — make cart button a Client Component wrapper
- `src/components/layout/CartBadge.tsx` — reads `useCartStore().getItemCount()`
- Badge shows count; hidden when 0
- Links to `/cart`

#### Task 5: Cart Page
- `src/app/cart/page.tsx` — Client Component (reads from Zustand store)
- CartItemRow: product name, quantity controls (-/+), unit price, line total, remove button
- Subtotal at bottom
- "Proceed to Checkout" button (links to /checkout, Story 4.2)
- Empty state with mood CTA

#### Task 6: Add CartButton to Product Pages
- Import and add CartButton to both coffee and vinyl detail pages
- Pass product data as props
- Position below price/stock section

#### Task 7: Unit Tests
- Cart store: addItem, removeItem, updateQuantity, clearCart, getItemCount, getTotalPrice
- CartButton: renders, disabled when out of stock, click adds to cart
- CartItemRow: renders product info, quantity controls work, remove works
- Cart page: empty state, items display, subtotal calculation

#### Task 8: E2E Tests
- Add product to cart from detail page → badge updates
- Navigate to cart → items displayed
- Update quantity → totals update
- Remove item → item removed
- Empty cart shows CTA
- Out-of-stock product has disabled button

### Database
No schema changes needed — cart is client-side only.

### Dependencies
- Zustand (already installed)
- Existing product detail pages
- Existing Header component

## Verification Checklist

| AC# | Description | Key Components | Tests |
|-----|-------------|----------------|-------|
| 1 | Add to Cart button (stock-aware) | `src/components/shared/CartButton.tsx` | `src/components/shared/CartButton.test.tsx`, `e2e/cart.spec.ts` |
| 2 | Toast on add to cart | `src/stores/toast-store.ts` | `src/stores/toast-store.test.ts`, `e2e/cart.spec.ts` |
| 3 | Cart badge in header | `src/components/layout/CartBadge.tsx` | `src/components/layout/CartBadge.test.tsx`, `e2e/cart.spec.ts` |
| 4 | Cart page with item rows | `src/app/cart/page.tsx`, `src/components/shared/CartItemRow.tsx` | `src/app/cart/__tests__/page.test.tsx`, `e2e/cart.spec.ts` |
| 5 | Quantity management | `src/stores/cart-store.ts`, `src/components/shared/CartItemRow.tsx` | `src/stores/cart-store.test.ts`, `src/components/shared/CartItemRow.test.tsx`, `e2e/cart.spec.ts` |
| 6 | Empty cart state | `src/app/cart/page.tsx` | `e2e/cart.spec.ts` |
| 7 | Zustand + localStorage persistence | `src/stores/cart-store.ts` | `src/stores/cart-store.test.ts` |
