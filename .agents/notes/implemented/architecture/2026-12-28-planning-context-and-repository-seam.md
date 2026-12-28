# Lean `PlanningContext`, Data Repository Seam, and Clean SQL Baseline

## Problem

`sileme-app/src/contexts/planning.tsx` grew to 366 lines by mixing shared domain records with page-local ephemeral UI state (form open flags, editing IDs, draft inputs, delete confirmation IDs, list filters, music AI loading flags). Several pages (notably `HomePage.tsx`) also subscribed to unused contexts, causing unnecessary re-renders. Meanwhile, `supabase/` contained duplicate `CREATE TABLE` drafts (`supabase/tables/` and `1775194868_create_end_of_life_plans_tables.sql`) duplicating the per-table migrations.

## Decision

- Keep only cross-page domain state and domain mutation methods in `PlanningContext` (`checklistItems`, `emergencyContacts`, `wills`, `medicalWish`, `funeralPref`, `legacyItems`, plus cross-page completion flags `medicalSaved` and `funeralSaved`).
- Move pure page-local UI state (forms, modals, delete confirmations, filters, AI music suggestions) down into `ContactsPage`, `WillPage`, `LegacyPage`, and `FuneralPage`, and remove unused context subscriptions from `HomePage` and `PlanningPage`.
- Introduce `sileme-app/src/services/planningRepository.ts` as the data-access seam initializing `PlanningProvider` from `src/mock/`, isolating future `localStorage` or Supabase adapters from page components.
- Remove duplicate SQL drafts (`supabase/tables/` and `1775194868_create_end_of_life_plans_tables.sql`) so `supabase/migrations/` has a clean 1-table-per-file baseline enforced by `pnpm doc-sync` and documented in `supabase/AGENTS.md`.

## Alternatives considered

1. **Introduce Zustand / TanStack Query for all 9 contexts at once**
   - *Strongest case for it*: Built-in selector subscriptions, devtools, and async server-state caching once Supabase connects.
   - *Why rejected for now*: Without an active backend API, adding a state library adds dependency and migration churn across 43 pages without solving the real root cause (mixing local UI state into global stores). Separating local vs. shared state and adding a repository seam first keeps future store/backend choices clean.
2. **Keep duplicate `supabase/tables/` alongside `supabase/migrations/` as quick-reference snapshots**
   - *Strongest case for it*: Easy to scan a single table's columns without reading multiple `ALTER TABLE` migrations later.
   - *Why rejected*: Violates "one home per fact" — the two copies already drifted visually and confused agents about which file was canonical.

## Consequences

- **Benefits**: `PlanningContext` drops by ~50% in size and surface area; `HomePage` drops 6 unnecessary Context subscriptions; future persistence/Supabase work plugs into `src/services/` instead of rewriting pages; SQL baseline has zero duplicate table definitions.
- **Trade-offs**: Other older contexts (`ARContext`, `ShopContext`, `ExploreContext`, `SoulContext`) still contain some page-local UI flags and can follow the same pattern incrementally when touched.
