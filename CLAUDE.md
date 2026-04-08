# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

All commands should be run from the `sileme-app/` directory.

```bash
# Development server
pnpm dev

# Build (development)
pnpm build

# Build (production)
pnpm build:prod

# Lint
pnpm lint

# Preview production build
pnpm preview
```

The `dev` and `build` scripts automatically run `pnpm install --prefer-offline` first. The difference between `build` and `build:prod` is the `BUILD_MODE=prod` env var, which disables the `vite-plugin-source-identifier` that adds `data-matrix` attributes to DOM elements for debugging.

## Architecture

### Stack
- **React 18** + **TypeScript** + **Vite 6**
- **Tailwind CSS v3** + **Radix UI** (via shadcn/ui pattern — see `components.json`)
- **React Router v6** for routing
- **React Hook Form** + **Zod** for form validation
- **Supabase** (PostgreSQL) as the backend
- **Playwright** for E2E testing

### Path Alias
`@/` maps to `sileme-app/src/`. Always use this alias for imports.

### Application Structure

The app is a **mobile-first, single-page application** for end-of-life services (「死了么」). Navigation is tab-based with a bottom nav bar:

- **Home (`home`)** — service cards, emergency long-press button, health monitoring
- **Soul World (`soul`)** — AR memorial, virtual cemetery sweeping, soul matching
- **Encyclopedia (`encyclopedia`)** — funeral customs, policy guides, grief counseling
- **Profile (`profile`)** — personal settings, orders, checklist

Within tabs, the app uses a page stack pattern managed entirely in `src/App.tsx`. The `PageType` union drives which full-screen page renders on top of the tab layout.

### State Management

**All application state currently lives in `App.tsx`** — there is no external state manager (Redux, Zustand, etc.). The file is large (~62KB). Key state includes:
- Current tab + current page (navigation)
- `checklistItems`, `legacyItems`, `memorials`, `emergencyContacts`, `wills`, `medicalWish`, `funeralPreference`
- Long-press progress tracking for the emergency service button

### Database (Supabase)

Migrations are in `supabase/migrations/`. Core tables:

| Table | Purpose |
|---|---|
| `profiles` | User info, religion, health devices |
| `service_orders` | Funeral/service orders with status lifecycle |
| `digital_legacy` | Social accounts, crypto, games to hand off |
| `memorials` | Memorial halls for deceased individuals |
| `life_checklist` | Pre-death todo items with priority/due date |
| `end_of_life_plans` | Generic plan documents (JSONB content) |
| `emergency_contacts` | Contacts with notify order |
| `medical_wishes` | CPR, ventilator, organ donor preferences |
| `funeral_preferences` | Body disposal, ceremony, music, budget, etc. |

Some tables appear in multiple migration files — the highest-numbered migration is canonical.

### Design System

Brand colors per `docs/SPEC.md`:
- Primary: `#2E4E7E` (dark teal / 黛青色)
- Background: `#F5F5F5` (warm gray)
- Alert: `#9C2B2B` (rust red / 赭石红)
- Accent: `#C9A962` (gold)
