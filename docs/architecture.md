# Architecture

[告别方案、匿名节目与同网专场](m13-acceptance.md)

Living reference of how `sileme` works today. Keep this document factual and present-tense (budget: `<= 2,000` words). Historical reasoning and rejected designs belong in `.agents/notes/`.

## Tech Stack

- **Frontend**: React 18, TypeScript 5, Vite 6, Tailwind CSS v3, `lucide-react` icons.
- **Deployment**: Cloudflare Workers static assets SPA via `@cloudflare/vite-plugin` and `wrangler` (`sileme-app/wrangler.jsonc`).
- **Quality Gates**: TypeScript strict checking (`tsc -b`), ESLint 9, custom `doc-sync` validator (`sileme-app/scripts/doc-sync.mjs`), Playwright headless smoke test (`sileme-app/scripts/smoke.mjs`).
- **Data Layer**: In-memory React Context state initialized via `sileme-app/src/services/` and `sileme-app/src/mock/`. The LAN pilot has a separate local server. No Supabase client is active.

## Directory Layout

| Path | Responsibility |
|---|---|
| `sileme-app/src/main.tsx` | App bootstrap wrapped in `ErrorBoundary` |
| `sileme-app/src/App.tsx` | `CompositeProvider`, `<Suspense>` page host, `BottomNav`, global modals |
| `sileme-app/src/routes/registry.ts` | Single source of truth for `PAGE_REGISTRY`, `PageType`, lazy chunks, `pillar`, `seriousMode`, `releaseStage`, and `HIDE_BOTTOM_NAV_PAGES` |
| `sileme-app/src/types/index.ts` | Shared types: `TabType`, re-exported `PageType`, and domain entity interfaces |
| `sileme-app/src/contexts/` | 8 domain React Context providers composed via `CompositeProvider` |
| `sileme-app/src/services/` | Data repository seams (`planningRepository.ts`, `portraitService.ts`) isolating Contexts and pages from storage/AI adapters |
| `sileme-app/src/pages/<slug>/` | Feature pages with sibling data and components |
| `sileme-app/src/components/` | Shared components (`BottomNav`, `PageHeader`, `EditorialPrimitives`, `ErrorBoundary`, `MemorialOfferings`, `SeriousModeHint`) |
| `sileme-app/src/mock/` | Initial in-memory datasets per domain |
| `sileme-app/src/lib/` | Utility functions and pure hall projection |
| `sileme-app/scripts/` | Local & CI verification scripts (`doc-sync.mjs`, `smoke.mjs`) |
| `supabase/migrations/` | Unconnected PostgreSQL DDL baseline (1 table per migration) |

## Navigation & Code Splitting

- **Bottom Tabs (`TabType`)**: `home` (首页), `soul` (地府 / 纪念), `market` (白事商城), `profile` (我的), rendered by `sileme-app/src/components/layout/BottomNav.tsx`.
- **Route Registry (`sileme-app/src/routes/registry.ts`)**: `PAGE_REGISTRY` maps every route key to its component, `pillar`, `seriousMode` (`keep` | `adapt` | `hide`), `releaseStage`, and `tab` / `hideBottomNav` flags. Only tab roots show the dock. `shop` opens family affairs. `item` identifies public catalog items, illustrations or a scene, never private form values. `HomePage` loads eagerly; the other pages load lazily via `React.lazy(...)`.
- **State Machine & Mode Guard (`sileme-app/src/contexts/navigation.tsx`, `sileme-app/src/App.tsx`)**: Manages `activeTab`, `currentPage`, and history entries with scroll and filter state. `App.tsx` resolves `resolvePageForMode(currentPage, seriousMode)` before rendering `PAGE_REGISTRY[effectivePage].component` inside `<Suspense>`.

## State Management (`sileme-app/src/contexts/`)

`CompositeProvider` (`sileme-app/src/contexts/index.tsx`) nests 8 domain providers:

| Provider | File | Domain Scope |
|---|---|---|
| `NavigationProvider` | `sileme-app/src/contexts/navigation.tsx` | Typed tab, page, room and scroll history |
| `ServiceProvider` | `sileme-app/src/contexts/service.tsx` | Funeral service customization selections |
| `PlanningProvider` | `sileme-app/src/contexts/planning.tsx` | Shared domain state for checklist, contacts, wills, medical wishes, funeral prefs, legacy (backed by `planningRepository.ts`) |
| `SoulProvider` | `sileme-app/src/contexts/soul.tsx` | Memorials, invite modal, soul world social interactions |
| `ARProvider` | `sileme-app/src/contexts/ar.tsx` | AR cemetery selection and offering interactions |
| `ShopProvider` | `sileme-app/src/contexts/shop.tsx` | Store products, cart, and order state |
| `ProfileProvider` | `sileme-app/src/contexts/profile.tsx` | Global `seriousMode` (`localStorage` + `?mode=serious`), local check-in, radio and privacy settings |
| `ExploreProvider` | `sileme-app/src/contexts/explore.tsx` | Encyclopedia, articles, nearby services, counseling |

## Local scenes and records

The registry defines the screen notice policy. App checks the target and room before loading its component. Dynamic lists filter by kind independently. Mock cart insertion also checks the product kind. History preserves tab, nested view (`leaf`, `depth`), scroll and filters. `sileme-app/src/services/session.ts` separates tab-scoped demonstrations from persistent favorites. The focus parameter carries a family or service visit across inner links without changing the stored preference.

- Local storage holds device-calendar check-in (sileme:checkin:v2), dated dispatch choices and stars, and settings. Legacy streaks remain separate. The profile provider refreshes on midnight, focus, visibility and storage changes.
- Planning drafts use memory and explicitly saved medical or funeral examples use versioned session storage. Progress reads committed state. The session repository reports write failures without discarding edits.
- Programs in sileme-app/src/mock/programs.ts share the reducer in sileme-app/src/services/rooms.ts. Each program has its own in-memory session with a tab snapshot, clock, short event history, action cooldowns and last ballot per participant. Text and props stay local. FamilyRoom has a separate action set and no entertainment reducer.
- sileme-app/src/services/tickets.ts retains the latest 60 verdicts plus older favorites (120 favorites maximum) and seven-day local reservations. The four weekly editions keep stable indices in receipts and optional backups. Personal clues and ballot suggestions are resolved locally. Browser persistence for checklist wishes is opt-in. Program versions and action windows come from a shared catalog. The LAN host resolves moderation and totals.
- Eight virtual programs share the same stage clock. The room view projects cumulative props, turn order, the viewer's contributions and the selected public reading. The server validates alternating authors and phase limits. Family sessions have no comedy projection. Verdict PNGs use scripted art, aggregate court marks and preset fragments only. See [M8 acceptance](m8-acceptance.md).
- The summer room and ritual scene share the memorial selection, panels and local log. They use independent visual layers.

## Friend rehearsals and virtual rewards

- The pickup-custom entry accepts a host play ID or a local invite token. The token takes precedence, even if invalid. Guests can claim one slot, propose material, comment and cast one ballot. The owner reviews and advances the program. A guest invite expires after 24 hours. The host can finish independently.
- `sileme-app/src/lib/rehearsal.ts` validates phase, role, revision and material constraints. `sileme-app/src/services/rehearsals.ts` implements issuance, changes, replay, deletion and private excerpts. The downloadable PNG ticket and clipboard preview use the same projection with optional names and comments. Only selected, performed items enter a separate session draft (`sileme:play-drafts:v1`) after confirmation.
- `sileme-app/src/services/playRepository.ts` publishes the browser-local mock book (`sileme:play:v1`) via useSyncExternalStore and storage events. Transactions re-read under a Web Lock where available. Without that API, serial interaction in one tab is supported. Views simulate roles on one device and provide no account-level security. The owner view advances each scene every 15 seconds while mounted, with explicit pause, skip and end actions.
- Ledger keys deduplicate awards per dispatch date, watering date, stage round, show and wish category. Balance, tree growth, unlocked props and badges derive from the ledger. `sileme-app/src/services/postings.ts` keeps branching biographies, with a preset role title available for a new show. Only confirmed checklist titles from the wish picker cross into planning memory. Family, safety, commerce and formal preferences have no reward hooks.

## Invited LAN pilot

The lan registry entry is the network client. Device approval, the two example family roles, invited rehearsals and opt-in stage discovery are separate from the local-only play book. The server uses the shared contracts in `sileme-app/src/lib/pilot.ts` and the rehearsal rules. `sileme-app/src/lan/server.ts` serves static assets, a loopback desk, HTTPS and authenticated WebSockets. The SQLite writer in `sileme-app/src/lan/store.ts` commits an operation receipt and state together. Read snapshots exclude bearer credentials, individual stage votes from other members and unapproved comments. On restart, live_rooms overrides matching rooms in the archive. A full archive write folds these checkpoints into the same transaction and clears the table. Short bursts of gestures share one room refresh. Host controls track their own revision.

The checkup route uses in-memory, two-device sessions with a 30-minute lifetime. The optional walk log stays in browser storage. The [M9 guide](m9-acceptance.md) covers operator holds, offline summaries and device, layout, recovery and load tests.

Media and events have separate connections. Membership, host and generation checks gate the relay. An active stream requires confirmed video frames. The sender emits JPEG at up to 640 pixels on the longer edge and 10 frames per second, a smaller stream at 320 and 5 fps, and 16 kHz mono PCM. Slow consumers drop packets. No recording or external relay is configured. The [local guide](lan-pilot.md) covers operator login, self-signed certificates, transfers and guest enrollment.

## Guard plans, family collaboration and private drafts

The LAN host marks its own HTML. Static builds keep the local examples. The care route, planning pages, memorial management and shared theater consume the contract in sileme-app/src/lib/care.ts through sileme-app/src/services/care.ts. Same-origin snapshots poll every 1.3 seconds while these pages are visible. A revision check skips unchanged payloads. Actions and request receipts commit together. The archive includes an optional care section for compatibility with room-only databases.

The server timer checks plan clocks, membership, version and receipts. Regular and drill cycles have independent IDs. A pending confirmation stores only identifiers and scope in browser storage. The LAN inbox is the only delivery channel. Care does not use the daily activity ledger or sensor state.

The page-scoped draft map survives network interruptions. Reconnection checks the device identity and each entry's access predicate before rendering. Family-bound live rooms require write membership and a separate hosting grant. The service closes rooms on loss of sponsoring membership.

The server filters records by caller, family, attachment permission, author and confirmed file version. Guests and hosts of a stream receive no implicit family, guardian or file access. A shared theater URL needs both a circle identifier and a matching sample memorial. Only explicit family contributions reach the server. A private letter is visible to the writing identity alone. The [pilot guide](lan-care.md) documents expiry, retention, recovery and feature flags.

## Family services

- [Family services](lan-business.md) use sileme-app/src/services/guide.ts for references and local checks. Manual and LAN prices share sileme-app/src/lib/business.ts. Notice text and PNG share one allowlist in sileme-app/src/pages/affairs/notice.ts. Neither draft goes to the host. The Mini Program shares checklist and verdict logic.
- The LAN server handles a work projection in the care API. The office stores private inquiries, optional shared teams, single-use invitations and deals. Only owners submit requests or ask for rework. A memorial team uses its existing member and task arrays. The server projects family records and per-bidder records separately in sileme-app/src/lan/business.ts.
- In sileme-app/src/lan/orders.ts a bidder keeps the current and preceding offer. Missing amounts are null. Selection checks version, completeness, timestamp, price and expiry. Beijing slots must end within both sessions. Pending rescheduling blocks acceptance until resolved. Ledger entries use integer cents. Settled payments only accept identical callbacks. All payments and deliveries are simulated.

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
- `pnpm test:smoke` serves `dist/` locally and verifies core tab rendering with Playwright and checks scene transitions, simulated storage failures, calendar boundaries and reduced motion. `pnpm test:lan` checks the independent LAN service, load, failure handling and SQLite recovery. The rehearsal cases exercise concurrent guest tabs, revocation, voting, private excerpts, replay, isolated growth records and anonymous output.
