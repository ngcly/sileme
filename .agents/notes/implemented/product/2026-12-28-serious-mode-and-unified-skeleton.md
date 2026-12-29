# Global Serious Mode (`正经版`) and Unified 4-Pillar Web Skeleton

## Problem

Previously, `griefMode` in `ProfileContext` only affected a single page (`SoulMatchPage`), leaving satirical copy, joke promotions (`火化险`, `拼单火化`, `第二碑半价`), and pure entertainment pages exposed everywhere else. Meanwhile, `HomePage` mixed unrelated cards without surfacing the core "死了么" daily check-in loop or linking live planning/contact data.

## Decision

1. **Declarative Route Metadata (`sileme-app/src/routes/registry.ts`)**: Annotate every `PAGE_REGISTRY` entry with `pillar` (`living | planning | service | memorial`), `seriousMode` (`keep | adapt | hide`), optional `seriousFallback`, and `releaseStage` (`miniapp-v1 | miniapp-subpkg | native-app`), enforced by `pnpm doc-sync`.
2. **Global Serious Mode State (`sileme-app/src/contexts/profile.tsx`)**: Manage `seriousMode` persisted in `localStorage` (`sileme:serious-mode`) and initialized from `?mode=serious` URL query parameter for family share links. Sync `document.documentElement.dataset.appMode` (`default` | `serious`) to switch CSS theme variables and pause marquee animations in `sileme-app/src/index.css`.
3. **Route-Level Guard (`sileme-app/src/App.tsx`)**: Resolve `resolvePageForMode(currentPage, seriousMode)` so `hide` pages cannot render in Serious Mode and fall back cleanly (e.g., `pickup-custom` → `funeral-service`).
4. **Settings Control + Gentle Bridge (`ProfilePage`, `PrivacyPage`, `SeriousModeHint`)**: Expose the Serious Mode toggle in Settings (`ProfilePage` and `PrivacyPage`), and render a dismissible one-tap bridge hint on sensitive pages (`PlanningPage`, `FuneralServicePage`) when in default mode.
5. **Centralized Copy & Core Check-in Loop (`sileme-app/src/lib/copy.ts`, `HomePage`)**: Centralize mode-aware copy in `copy.ts`; add daily safe check-in (`sileme:checkin`) linked with live primary emergency contact & planning progress on `HomePage`; filter entertainment cards/promos in `HomePage`, `SoulPage`, and `ShopPage`.

## Alternatives considered

1. **Add ad-hoc `if (!seriousMode)` checks without `PAGE_REGISTRY` metadata**
   - *Strongest case for it*: Slightly less upfront typing in `registry.ts`.
   - *Why rejected*: Easy to forget guarding direct navigation paths (like deep buttons or modals), risking satirical pages leaking into Serious Mode. Centralizing `seriousMode` on `PAGE_REGISTRY` makes route enforcement automatic and statically checkable via `doc-sync`.
2. **Use a full i18n framework (`react-i18next`) for dual-tone copy**
   - *Strongest case for it*: Standardized locale extraction and pluralization.
   - *Why rejected*: Heavyweight for switching two Chinese tone variants in a single-language prototype; a typed `copy.ts` object gives full TypeScript autocomplete with zero added dependencies.

## Consequences

- **Benefits**: Single source of truth controls visibility, theming, and fallback routing across all 43 pages; Serious Mode turns the app into a clean, calm utility with one switch or `?mode=serious`; `HomePage` surfaces the signature daily check-in loop and connects live emergency contacts and planning progress.
- **Trade-offs**: Inner copy inside deep sub-pages (beyond Home, Soul, Shop, Profile, Planning, FuneralService) still uses original strings and will adopt `copy.ts` incrementally as each page is refined.
