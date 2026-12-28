> Superseded by `.agents/notes/implemented/architecture/2026-12-28-page-registry-and-code-splitting.md`. Frozen and immutable.

# Context State Architecture and `PageType` State Machine

## Problem

The application grew to 43 mobile-first feature pages with cross-page shared state (checklists, memorials, cart, navigation modals). Early documentation claimed all state lived in a monolithic `App.tsx` and routing used React Router, causing confusion for subsequent AI edits.

## Decision

- Application state is partitioned into 9 domain React Contexts under `sileme-app/src/contexts/` and mounted once via `CompositeProvider` in `sileme-app/src/App.tsx`.
- In-app navigation uses `NavigationContext` (`activeTab`, `currentPage`, `prevPage`) driven by the `PageType` union in `sileme-app/src/types/index.ts`, with a compile-time `never` exhaustiveness check in `App.tsx`.
- `BottomNav` visibility is controlled centrally via `HIDE_BOTTOM_NAV_PAGES` in `sileme-app/src/contexts/navigation.tsx`.

## Alternatives considered

1. **Adopt React Router v6 URL routing (`react-router-dom`)**
   - *Strongest case for it*: Native browser back/forward history, deep-linkable URLs, route-level code splitting, and standard React conventions.
   - *Why not adopted right now*: All 43 existing pages and contexts call `setCurrentPage(...)` directly; migrating all navigation sites is a separate architectural refactor (tracked for a later phase) rather than a quick documentation fix. Leaving `react-router-dom` declared while unused only misled AI agents.
2. **Introduce Zustand or Redux Toolkit**
   - *Strongest case for it*: Eliminates nested providers, supports fine-grained selector subscriptions to reduce re-renders, and provides built-in persistence middleware.
   - *Why not adopted right now*: Current user interactions and dataset sizes do not hit Context performance limits, and introducing a new store abstraction without first separating page-local UI state from domain state would just relocate the coupling.

## Consequences

- **Benefits**: Zero external router/store dependencies; compile-time exhaustiveness check prevents orphan `PageType` entries; all navigation behavior is traceable through `NavigationContext`.
- **Trade-offs**: Browser back button and direct deep-linking to sub-pages are not supported yet; `App.tsx` still statically imports all 43 pages until a registry + lazy-loading refactor is done; `PlanningContext` still holds some page-local modal/form flags that should be pushed down into pages over time.
