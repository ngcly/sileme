# Product Guide

Current product snapshot and visual design tokens for 「死了么」. For the 43-page cross-platform roadmap (Web → WeChat Mini Program → Native App), see `.agents/notes/proposed/product/2026-12-28-unified-ia-and-release-roadmap.md`. Legacy specs live under `docs/archive/`.

## Positioning & Serious Mode (`正经版`)

- **Default Experience**: Practical end-of-life planning and daily safety check-in tools paired with lighthearted dark humor and playful entertainment cards.
- **Serious Mode (`正经版`)**: Opt-in setting inside `sileme-app/src/pages/profile/ProfilePage.tsx` and `sileme-app/src/pages/privacy/PrivacyPage.tsx` (also activatable via `?mode=serious` URL query for family share links, plus a dismissible bridge hint on sensitive pages via `sileme-app/src/components/SeriousModeHint.tsx`).
  - Hides all `seriousMode: 'hide'` pages and satirical promotions across Home, Soul, and Shop.
  - Shifts CSS theme variables (`data-app-mode="serious"`) to calm low-saturation green/slate tones and switches copy via `sileme-app/src/lib/copy.ts`.

## Four Product Pillars & Primary Tabs

1. **Living (`living`)**: Daily safe check-in, health device monitoring, notifications, points, and playful life games (`HomePage`).
2. **Planning (`planning`)**: Planning hub, wills, emergency contacts, medical wishes, funeral preferences, digital legacy, checklist, family tree, privacy (`ProfilePage`, `PlanningPage`).
3. **Service & Knowledge (`service`)**: Funeral packages & proxy sweeping, nearby funeral homes/maps, encyclopedia/customs/policy, supplies store, orders (`ShopPage`, `FuneralServicePage`).
4. **Memorial & Healing (`memorial`)**: Family & public memorials, online vigil, cloud hall, crisis hotlines (`LifeStationPage`), and grief counseling (`SoulPage`).

## Visual Design Tokens (`sileme-app/src/index.css` & `sileme-app/tailwind.config.js`)

All components use semantic Tailwind tokens (`bg-surface`, `surface-card`, `bg-brand`, `bg-brand-deep`, `bg-alert`, `text-accent-deep`, `bg-immersive`) backed by RGB CSS variables. Hardcoded brand hexes in `sileme-app/src/**/*.{ts,tsx}` are blocked by `pnpm doc-sync`.

- **Default Mode (`[data-app-mode="default"]`)**: Warm Xuan-paper surface `#F6F5F0`, Brand `#2E4E7E` (黛青) → `#1E375C`, Alert `#9C2B2B` (朱砂), Accent `#C9A962` (金) / `#8B6914` (暗金), Immersive `#131B26`.
- **Serious Mode (`[data-app-mode="serious"]`)**: Calm stone-paper surface `#F4F6F5`, Brand `#2D5A4B` (青石) → `#214539`, Alert `#475569` (石板灰), Accent `#8C8577` / `#5E594F`, Immersive `#131F1C`, marquee animations paused.
- **Surface Hierarchy**: All four primary tabs share the light `bg-surface` canvas and `from-brand to-brand-deep` header chrome; `bg-immersive` is reserved strictly for full-screen ritual/AR views where `BottomNav` is hidden.
- **Visual Grammar (Neo-Chinese Editorial / 现代生命手账)**: Serif `font-editorial` headings (`Songti SC` / `Noto Serif SC`) paired with sans body and `tabular-nums` metrics; consistent `tab-hero-header` (`rounded-b-[28px]` + warm gold accent hairline), `surface-card` hairline cards, unified `strokeWidth={1.75}` vector icons (zero emoji chrome on primary tabs), and `BrandLogo` (indigo gold-rim witty skull SVG) / `SectionHeading` / `StampBadge` primitives (`sileme-app/src/components/ui/EditorialPrimitives.tsx`).
- **Layout**: Mobile-first viewport (`viewport-fit=cover`), fixed `BottomNav` (`pb-safe`), rounded card surfaces (`surface-card`).

## 云上灵堂

A `?hall=<id>` link selects a local memorial and carries no visitor data. Within the scene, scoped walnut and linen tones and fine line icons match the physical altar. The full-screen hall combines a still portrait or wooden tablet, an interactive altar, four light settings by time of day and optional muted-by-default chimes. The altar opens a life book, album, keepsake, letter book and visitor records. More (⋯) offers an alternative to tapping objects. Rituals include incense, flowers, candles, a memorial lamp, refreshments, kneeling, one or three bows and silent remembrance. Motion can be skipped and respects reduced motion.

Incense lasts 45 minutes, candles 6 hours, tea 12 hours, wine and lamps 24 hours, fruit 3 days and flowers 7 days. At most seven incense bundles and eight flower arrangements represent the offerings. Dedications and visit records remain after expiry or clearing. 时光预览 is read-only. Records, photos and letter visibility choices are local simulations. Album additions last for one visit. The private remembrance view uses simulated text and photo effects.

## Content & Safety Boundaries

- Real crisis/support resources in `sileme-app/src/pages/life-station/LifeStationPage.tsx` remain accessible and non-satirical in all modes.
- All runtime order, payment, blockchain certification, living portrait preview, and device telemetry flows are frontend simulations backed by `sileme-app/src/mock/` and `localStorage` (`sileme:serious-mode`, `sileme:checkin`, `sileme:living-portraits`).
