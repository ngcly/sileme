# Single-Source-of-Truth Page Registry and Lazy Code Splitting

## Problem

Previously, adding or removing a page required editing three separate files (`PageType` in `sileme-app/src/types/index.ts`, 43 static imports + a 45-branch `switch` in `sileme-app/src/App.tsx`, and `HIDE_BOTTOM_NAV_PAGES` in `sileme-app/src/contexts/navigation.tsx`). Static imports also bundled all 43 pages into a single 571 kB JS chunk, triggering Vite's chunk-size warning and slowing initial load.

## Decision

- Introduce `sileme-app/src/routes/registry.ts` as the single source of truth (`PAGE_REGISTRY`) mapping every route key to its React component and `hideBottomNav` metadata.
- Derive `PageType = keyof typeof PAGE_REGISTRY` (re-exported from `sileme-app/src/types/index.ts` for import stability) and derive `HIDE_BOTTOM_NAV_PAGES` directly from `PAGE_REGISTRY`.
- Keep `HomePage` eagerly imported for instant first paint and lazy-load all other 42 pages via `React.lazy(...)`, rendered inside `<Suspense>` in `sileme-app/src/App.tsx`.
- Validate in `sileme-app/scripts/doc-sync.mjs` that every `PAGE_REGISTRY` import resolves on disk and no `*Page.tsx` file under `sileme-app/src/pages/` is orphaned outside the registry.

## Alternatives considered

1. **Migrate immediately to `react-router-dom` URL routing**
   - *Strongest case for it*: Browser history navigation, deep links, and industry-standard routing APIs.
   - *Why rejected for now*: All 43 pages invoke `setCurrentPage(...)` directly via `NavigationContext`. Replacing all navigation calls is a larger behavioral change that should wait until URL scheme / deep-link requirements are defined; centralizing `PAGE_REGISTRY` first makes any future router migration trivial because route metadata already lives in one file.
2. **Keep `App.tsx` switch with `React.lazy` but without a central registry**
   - *Strongest case for it*: Slightly smaller diff without introducing `src/routes/`.
   - *Why rejected*: Still leaves `PageType`, `App.tsx`, and `HIDE_BOTTOM_NAV_PAGES` split across three files where AI edits frequently drift out of sync.

## Consequences

- **Benefits**: Adding a page requires editing only `sileme-app/src/routes/registry.ts`; main JS bundle shrinks substantially via automatic per-page code splitting; `doc-sync` catches unregistered page files automatically.
- **Trade-offs**: Navigating to a lazy page for the first time briefly renders `<PageFallback />` while its chunk loads; browser back-button history is still not wired to URL routes.
