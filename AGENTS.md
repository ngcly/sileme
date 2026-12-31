# AGENTS.md

Canonical engineering rules for AI coding agents working in this repository. Keep this file concise (budget: `<= 150` lines, `<= 1,500` words). Prefer file pointers over copying code or lists.

## Project Overview

「死了么」(`sileme`) is a mobile-first single-page React + TypeScript + Vite web application deployed to Cloudflare Workers (`sileme-app/wrangler.jsonc`). Business data is simulated. The standalone preview uses local state and browser storage. The invited LAN service uses SQLite and real cross-device sessions. Supabase is unconnected.

## Product decisions — read before changing a flow

- Read [product direction](.agents/notes/implemented/product/2026-12-31-product-direction.md) first. The [M12–M16 proposal](.agents/notes/proposed/product/2026-12-31-m12-m16-everyday-services.md) is a plan, not authorization to build later stages. Archived plans are history.
- Keep the user's print-style 3 × 2 home, one broadcast line, and quiet family spaces. Practical utility lives in the interaction. A joke can end at the punchline. Do not attach unrelated tasks, shifts, expense splitting, or sign-offs.
- Default to one responsible person for family services. No mandatory group setup, duty roster, joint pricing or approvals. A multiplayer action needs a concrete shared result and real LAN verification with separate clients. Distinguish physical-device evidence from browser tests.
- Keep practical, simulated, fictional and mixed content visibly distinct through sharing. Use simulated business data and LAN only. No publishing without an explicit request.

## Repository Layout

- `sileme-app/` — Main frontend application (React 18, TypeScript, Vite 6, Tailwind CSS v3, Cloudflare Workers).
  - `sileme-app/src/App.tsx` — Root `CompositeProvider`, `<Suspense>` page host, `BottomNav`, and global modals.
  - `sileme-app/src/routes/registry.ts` — Single source of truth for `PageType`, lazy page imports, and `HIDE_BOTTOM_NAV_PAGES`.
  - `sileme-app/src/contexts/` — 9 domain React Contexts composed in `CompositeProvider`.
  - `sileme-app/src/services/` — Data-access repository seams decoupling Contexts from mock/future backend storage.
  - `sileme-app/src/pages/` — Feature pages (see `sileme-app/src/pages/AGENTS.md`).
  - `sileme-app/src/components/` — Shared layout and reusable UI components.
  - `sileme-app/src/mock/` — Static initial datasets for in-memory state.
  - `sileme-app/src/types/index.ts` — Shared domain types (`TabType`, re-exported `PageType`, entities).
  - `sileme-app/scripts/` — Verification scripts (`doc-sync.mjs`, `smoke.mjs`).
- `docs/` — Living current-fact documentation (`docs/architecture.md`, `docs/product-guide.md`). Legacy artifacts live in `docs/archive/` and are **not** active specs.
- `.agents/notes/` — Decision records capturing *why* decisions were made and *what* was rejected (see `.agents/notes/AGENTS.md`).
- `supabase/` — Unconnected PostgreSQL migration baseline (see `supabase/AGENTS.md`).

## Commands

Run all commands inside `sileme-app/` using `pnpm` (never `npm` or `yarn`):

```bash
pnpm dev           # Local Vite dev server
pnpm typecheck     # TypeScript check (tsc -b)
pnpm lint          # ESLint error gate (--quiet)
pnpm lint:all      # Full ESLint output including legacy warnings
pnpm doc-sync      # Validate doc budgets, paths, route registry, notes, and SQL baseline
pnpm check         # Fast gate: typecheck + lint + doc-sync
pnpm test:smoke    # Playwright headless smoke test against built dist/
pnpm build         # Dev build (includes data-matrix source attributes)
pnpm build:prod    # Production build (BUILD_MODE=prod)
pnpm deploy        # Production build + Wrangler deploy
```

**Scoped Verification Rule**: Run `pnpm check` after every code or doc edit. Run `pnpm build:prod` and `pnpm test:smoke` whenever changing routing, layout, contexts, build config, or core user flows.

## Core Conventions

- **Path alias**: Always import internal modules via `@/` (`sileme-app/src/`).
- **Single-source routing**: Register/remove pages only in `sileme-app/src/routes/registry.ts` (`PAGE_REGISTRY`). Do not duplicate route lists or invent React Router / Supabase calls unless explicitly implementing them.
- **State boundary**: Keep ephemeral modal/form UI state inside pages; keep only cross-page domain state in `sileme-app/src/contexts/` and read initial/persisted data through `sileme-app/src/services/`.
- **Strict TypeScript & ESLint**: Never weaken `tsconfig.app.json` strictness or disable ESLint rules globally. Avoid `any` and unused code.
- **Fact vs. decision separation**: `docs/` describes only how the system works *today* (no temporal drift wording like "以前/现在/改名为/formerly"). `.agents/notes/` records *why*, trade-offs, and rejected alternatives.
- **Non-trivial changes require a Note**: Any change affecting architecture, product mode/positioning, cross-file contracts, persistence/backend boundaries, tooling/CI, or major dependencies must ship with a note in `.agents/notes/` (see `.agents/notes/AGENTS.md`). Add a 1-line comment in non-obvious code pointing to the note.
- **Dependency discipline**: Maintain a single lockfile (`sileme-app/pnpm-lock.yaml`). Do not add packages unless they yield net code/complexity reduction.
- **Modular pages**: Target `<= 300` lines for page entry files; extract static datasets and sub-modals into sibling files (see `sileme-app/src/pages/AGENTS.md`).
- **Commit hygiene**: Use clear, scoped commit messages describing intent (avoid vague messages like `change` or `update`).

## Deeper References

- Current architecture & module boundaries: `docs/architecture.md`
- Current product state & design tokens: `docs/product-guide.md`
- Page authoring conventions: `sileme-app/src/pages/AGENTS.md`
- Agent Note lifecycle & template: `.agents/notes/AGENTS.md`
- Database schema baseline rules: `supabase/AGENTS.md`
