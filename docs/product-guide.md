# Product Guide

Current product snapshot and visual design tokens for 「死了么」. For the planned v2.0 global dual-mode redesign (吃瓜模式 vs. 办事模式), see `.agents/notes/proposed/product/2026-12-28-dual-mode-product-design.md`. Legacy early specs are archived under `docs/archive/`.

## Current Product Scope

「死了么」 is a mobile-first web app combining end-of-life planning utilities with playful/dark-humor interactive experiences across four primary tabs (`sileme-app/src/components/layout/BottomNav.tsx`):

- **生命服务 (`home`)**: Health monitoring summary, emergency long-press action, service entry cards (planning, life station, theater, funeral service, nearby map, encyclopedia), and life checklist.
- **灵魂广场 (`soul`)**: Memorial halls, online memorial, AR cemetery & graffiti, cloud vigil, soul matching, reincarnation simulator, eco-tree game, life countdown, and life script.
- **白事商城 (`shop`)**: Funeral products, cart/orders, group cremation, insurance, and points.
- **我的 (`profile`)**: Planning overview, orders, family tree, device binding, notifications, and privacy/grief-protection settings.

## Visual Design Tokens

- **Primary (黛青色)**: `#2E4E7E`
- **Background (暖灰)**: `#F5F5F5` / Tailwind `bg-gray-50`
- **Alert (赭石红)**: `#9C2B2B`
- **Accent (金色)**: `#C9A962`
- **Layout**: Mobile-first viewport (`viewport-fit=cover`), fixed bottom tab bar with safe-area padding (`pb-safe`), rounded card surfaces.

## Content & Safety Boundaries

- Real crisis/support resources in `sileme-app/src/pages/life-station/LifeStationPage.tsx` remain accessible and accurate.
- All runtime order, payment, blockchain certification, and device telemetry flows in the current build are frontend simulations backed by `sileme-app/src/mock/`.
