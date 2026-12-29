# Pages Guide (`sileme-app/src/pages/`)

Rules for creating and maintaining feature pages under `sileme-app/src/pages/<feature>/`.

## Adding or Removing a Page

1. Register or remove the route entry in `PAGE_REGISTRY` (`sileme-app/src/routes/registry.ts`). `PageType` and `HIDE_BOTTOM_NAV_PAGES` derive automatically from `PAGE_REGISTRY`.
2. Use `lazy(() => import('@/pages/<feature>/<Feature>Page'))` so each page splits into its own chunk (only `HomePage` is eager).
3. Set `hideBottomNav: true` on the entry for full-screen / immersive pages.
4. Verify with `pnpm check` (`doc-sync` checks that every `*Page.tsx` file is registered).

## Size & Modularity Guardrails

- Target `<= 300` lines for any page entry file (`*Page.tsx`).
- Use `PageHeader` (`sileme-app/src/components/layout/PageHeader.tsx`) and semantic Tailwind tokens (`bg-surface`, `surface-card`, `brand`, `alert`, `accent`, `immersive`) — never hardcode brand hex colors (`#2E4E7E`, `#9C2B2B`, `#C9A962`, `#2D5A4B`), enforced by `pnpm doc-sync`.
- Extract static mock datasets/constants into a sibling `data.ts` and complex tabs/modals into sibling components (see `sileme-app/src/pages/funeral-service/` as the reference pattern).

## State Placement

- Keep ephemeral UI state (modal open flags, active sub-tabs, draft form inputs, delete confirmations, list filters) local to the page or its child component.
- Put state into `sileme-app/src/contexts/` only when multiple pages genuinely share or mutate it.
- Route persistence through `sileme-app/src/services/` rather than calling mock files or network APIs directly inside pages.
