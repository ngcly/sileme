# Unified Semantic Design Tokens & Cross-Module Visual System

## Problem

Previously, `sileme-app` looked like several disconnected apps stitched together: `tailwind.config.js` defined unused scaffold colors (`#2B5D3A` / `#4A90E2` / `#F5A623`), pages hardcoded 300+ brand hexes (`#2E4E7E`, `#C9A962`, `#9C2B2B`) alongside ad-hoc header colors (`rose`, `violet`, `red`), and switching to the `SoulPage` tab abruptly flipped from a light `bg-gray-50` layout to a dark `bg-gray-900` neon-gradient canvas above a pure-white `BottomNav`. Toggling Serious Mode (`正经版`) also failed to re-theme hardcoded elements.

## Decision

1. **Single-Source RGB CSS Variables (`sileme-app/src/index.css`) + Tailwind Semantic Tokens (`sileme-app/tailwind.config.js`)**:
   - Define `--surface-canvas` / `--surface-card` / `--surface-subtle` / `--surface-border`, `--brand-rgb` / `--brand-deep-rgb`, `--alert-rgb` / `--alert-deep-rgb`, `--accent-rgb` / `--accent-deep-rgb`, and hue-matched `--immersive-rgb` / `--immersive-card-rgb` for both `data-app-mode="default"` (warm Xuan-paper + 黛青/朱砂/复古金) and `data-app-mode="serious"` (calm stone-paper + 青石墨绿/石板灰/暖灰金).
   - Expose them in Tailwind as `surface`, `brand`, `alert`, `accent`, and `immersive` with full `/opacity` modifier support.
2. **Unified 4-Tab Light Canvas + Hue-Matched Immersive Ritual Layer**:
   - All 4 primary tabs (`HomePage`, `SoulPage`, `ShopPage`, `ProfilePage`) and standard feature pages share the warm paper `bg-surface` canvas, `surface-card` borders, and `from-brand to-brand-deep` header chrome.
   - Only full-screen immersive ritual/camera/game pages (`VigilPage`, `TheaterPage`, AR overlays, etc.) use `bg-immersive`, matching the active mode's brand hue instead of generic `bg-gray-900` or neon gradients.
3. **Mechanical Regression Prevention (`sileme-app/scripts/doc-sync.mjs`)**:
   - Fail `pnpm doc-sync` if any TS/TSX file under `sileme-app/src/` introduces hardcoded brand hex values (`#2E4E7E`, `#9C2B2B`, `#C9A962`, `#2D5A4B`, `#8B6914`, etc.).

## Alternatives considered

1. **Keep `SoulPage` as a dark tab and dynamically switch `BottomNav` to dark mode on that tab**
   - *Strongest case for it*: Preserves a moody night aesthetic for memorial and soul-world browsing.
   - *Why rejected*: Switching between bright tabs (`Home`, `Shop`, `Profile`) and a dark `Soul` tab still causes visual whiplash across sibling top-level tabs; reserving `bg-immersive` strictly for full-screen ritual views (where `BottomNav` is hidden) keeps primary navigation cohesive.
2. **Adopt a full dark-first aesthetic across all 4 tabs in default mode**
   - *Strongest case for it*: Strong "cyber Book of Life & Death" identity.
   - *Why rejected*: Reduces readability for practical planning forms, checklists, and older family members; a warm Xuan-paper light canvas with deep brand headers balances approachability, contrast, and cultural distinctiveness.

## Consequences

- **Benefits**: Toggling Serious Mode now re-themes the entire 43-page app automatically via one root attribute; all 4 tabs feel like one cohesive product; `doc-sync` prevents future AI edits from reintroducing hardcoded brand hexes.
- **Trade-offs**: Secondary utility status tints (e.g., green completed pills, amber warnings, red 24h crisis hotline) intentionally remain Tailwind semantic hues and are not collapsed into the brand palette.
