# Chrome DevTools Performance Report

**Date**: 2026-03-11
**Environment**: localhost:3000 (Next.js dev server)
**Method**: Chrome Performance API via Claude-in-Chrome MCP

## Core Web Vitals Summary

| Page | TTFB | FCP | DOM Complete | Load Event | Doc Size | Resources | Total Size | CLS | Long Tasks | TBT | JS Heap |
|------|------|-----|-------------|------------|----------|-----------|------------|-----|------------|-----|---------|
| `/` (home) | 235ms | 348ms | 546ms | 546ms | 28 KB | 32 | 998 KB | 0.0000 | 0 | 0ms | 24 MB |
| `/coffee` | 320ms | 440ms | 596ms | 598ms | 20 KB | 27 | 966 KB | 0.0000 | 0 | 0ms | 31 MB |
| `/vinyl` | 132ms | 224ms | 312ms | 312ms | 20 KB | 27 | 966 KB | 0.0000 | 0 | 0ms | 24 MB |
| `/moods` | 551ms | 656ms | 823ms | 823ms | 28 KB | 28 | 966 KB | 0.0000 | 0 | 0ms | 25 MB |
| `/login` | 190ms | 316ms | 471ms | 472ms | 22 KB | 32 | 1107 KB | 0.0000 | 0 | 0ms | 33 MB |

## Detailed Homepage Metrics

- **DNS Lookup**: 0ms (localhost)
- **TCP Connect**: 0ms (localhost)
- **Request Time**: 356ms
- **Encoded Body Size**: 28 KB
- **Decoded Body Size**: 108 KB
- **First Paint**: 348ms
- **First Contentful Paint**: 348ms

### Resource Breakdown (Homepage)
| Type | Count | Transfer Size |
|------|-------|--------------|
| Scripts | 25 | 980 KB |
| Stylesheets (link) | 5 | 17 KB |
| Images | 2 | 0.6 KB |

## Assessment

### Excellent
- **CLS: 0.0000** across ALL pages - no layout shifts detected
- **Zero long tasks** on all pages - no main thread blocking
- **Zero Total Blocking Time** - excellent interactivity
- **JS heap usage**: 24-33 MB across pages (healthy)
- All pages load under 1 second

### Good
- **FCP under 500ms** on most pages
- **Consistent JS bundle size** (~966 KB) indicates effective code splitting
- **Small document sizes** (20-28 KB) show good SSR compression

### Needs Attention
- **/moods page TTFB is 551ms** (highest) - likely due to heavier DB query joining moods + pairings + products. Consider:
  - Adding database indexes on mood_pairings foreign keys
  - Implementing ISR (Incremental Static Regeneration) for moods page
  - Adding Redis cache layer for mood data
- **/login page total resource size is 1107 KB** (highest) - extra JS for form validation libraries. Consider lazy-loading form components.
- **JS bundle ~966-1107 KB total** across pages - monitor for growth. Consider:
  - Analyzing bundle with `next/bundle-analyzer`
  - Checking for duplicate dependencies

### Notes
- These are **dev server** metrics. Production build (`next build`) will show significantly better numbers due to:
  - Minification and tree-shaking
  - Static page generation
  - Edge caching
- TTFB includes local DB query time - production with connection pooling will be faster
- LCP was not captured (requires PerformanceObserver registration before page load)
