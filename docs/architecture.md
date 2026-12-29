# Architecture

Living reference of how `sileme` works today. Keep this document factual and present-tense (budget: `<= 2,000` words). Historical reasoning and rejected designs belong in `.agents/notes/`.

## Tech Stack

- **Frontend**: React 18, TypeScript 5, Vite 6, Tailwind CSS v3, `lucide-react` icons.
- **Deployment**: Cloudflare Workers static assets SPA via `@cloudflare/vite-plugin` and `wrangler` (`sileme-app/wrangler.jsonc`).
- **Quality Gates**: TypeScript strict checking (`tsc -b`), ESLint 9, custom `doc-sync` validator (`sileme-app/scripts/doc-sync.mjs`), Playwright headless smoke test (`sileme-app/scripts/smoke.mjs`).
- **Data Layer**: In-memory React Context state initialized via `sileme-app/src/services/` and `sileme-app/src/mock/`. No remote API or Supabase client is active in the frontend.

## Directory Layout

| Path | Responsibility |
|---|---|
| `sileme-app/src/main.tsx` | App bootstrap wrapped in `ErrorBoundary` |
| `sileme-app/src/App.tsx` | `CompositeProvider`, `<Suspense>` page host, `BottomNav`, global modals |
| `sileme-app/src/routes/registry.ts` | Single source of truth for `PAGE_REGISTRY`, `PageType`, lazy chunks, `pillar`, `seriousMode`, `releaseStage`, and `HIDE_BOTTOM_NAV_PAGES` |
| `sileme-app/src/types/index.ts` | Shared types: `TabType`, re-exported `PageType`, and domain entity interfaces |
| `sileme-app/src/contexts/` | 9 domain React Context providers composed via `CompositeProvider` |
| `sileme-app/src/services/` | Data repository seams (`planningRepository.ts`, `portraitService.ts`) isolating Contexts and pages from storage/AI adapters |
| `sileme-app/src/pages/<slug>/` | Feature page components (43 pages; complex pages split into `data.ts` + sibling subcomponents) |
| `sileme-app/src/components/` | Shared components (`BottomNav`, `PageHeader`, `EditorialPrimitives`, `ErrorBoundary`, `MemorialOfferings`, `SeriousModeHint`) |
| `sileme-app/src/mock/` | Initial in-memory datasets per domain |
| `sileme-app/src/lib/` | Utilities (`utils.ts`) and mode-aware copy dictionary (`copy.ts`) |
| `sileme-app/scripts/` | Local & CI verification scripts (`doc-sync.mjs`, `smoke.mjs`) |
| `supabase/migrations/` | Unconnected PostgreSQL DDL baseline (1 table per migration) |

## Navigation & Code Splitting

- **Bottom Tabs (`TabType`)**: `home` (生命服务), `soul` (灵魂广场), `shop` (白事商城), `profile` (我的), rendered by `sileme-app/src/components/layout/BottomNav.tsx`.
- **Route Registry (`sileme-app/src/routes/registry.ts`)**: `PAGE_REGISTRY` maps every route key to its component, `pillar`, `seriousMode` (`keep` | `adapt` | `hide`), `releaseStage`, and `hideBottomNav` flag. `HomePage` loads eagerly; all other 42 pages load lazily via `React.lazy(...)`.
- **State Machine & Mode Guard (`sileme-app/src/contexts/navigation.tsx`, `sileme-app/src/App.tsx`)**: Manages `activeTab`, `currentPage`, and `prevPage`. `App.tsx` resolves `resolvePageForMode(currentPage, seriousMode)` before rendering `PAGE_REGISTRY[effectivePage].component` inside `<Suspense>`.

## State Management (`sileme-app/src/contexts/`)

`CompositeProvider` (`sileme-app/src/contexts/index.tsx`) nests 9 domain providers:

| Provider | File | Domain Scope |
|---|---|---|
| `NavigationProvider` | `sileme-app/src/contexts/navigation.tsx` | Tab/page navigation and home card routing |
| `HomeProvider` | `sileme-app/src/contexts/home.tsx` | Home emergency long-press & confirmation modal |
| `ServiceProvider` | `sileme-app/src/contexts/service.tsx` | Funeral service customization selections |
| `PlanningProvider` | `sileme-app/src/contexts/planning.tsx` | Shared domain state for checklist, contacts, wills, medical wishes, funeral prefs, legacy (backed by `planningRepository.ts`) |
| `SoulProvider` | `sileme-app/src/contexts/soul.tsx` | Memorials, invite modal, soul world social interactions |
| `ARProvider` | `sileme-app/src/contexts/ar.tsx` | AR cemetery selection and offering interactions |
| `ShopProvider` | `sileme-app/src/contexts/shop.tsx` | Store products, cart, and order state |
| `ProfileProvider` | `sileme-app/src/contexts/profile.tsx` | Global `seriousMode` (`localStorage` + `?mode=serious`), daily safe check-in, device/privacy settings |
| `ExploreProvider` | `sileme-app/src/contexts/explore.tsx` | Encyclopedia, articles, nearby services, counseling |

## Cloud hall

- The Soul context keeps the selected memorial across the management and theater pages. Visit-local camera, dialog and playback state reset on a memorial switch.
- `sileme-app/src/services/hallRepository.ts` separates the mock clock, subscription and writes from `sileme-app/src/lib/hall.ts`. The scene projects active gifts from a newest-first log per memorial, using epoch milliseconds and Asia/Shanghai lighting. Clearing adds a withdrawal boundary. Browser storage uses `sileme:hall:v1:<id>` with an in-memory fallback.
- `sileme-app/src/services/portraitService.ts` handles authorized photo previews and simulated replies independently of the offering log. No conversation or animation frame is added to that log.

## Build & Deployment

- Development builds enable `vite-plugin-source-identifier` (`data-matrix` DOM attributes) unless `BUILD_MODE=prod` (`sileme-app/vite.config.ts`).
- `sileme-app/wrangler.jsonc` configures SPA fallback (`not_found_handling: "single-page-application"`) with `nodejs_compat`.

## Verification Gates

- `pnpm check` runs `typecheck`, `lint`, and `doc-sync`.
- `pnpm doc-sync` verifies doc word/line budgets, referenced paths, `PAGE_REGISTRY` coverage (no orphan `*Page.tsx` files), note structure, lockfile hygiene, and unique SQL table migrations.
- `pnpm test:smoke` serves `dist/` locally and verifies core tab rendering with zero uncaught console or page errors via Playwright.
