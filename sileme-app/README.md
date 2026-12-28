# sileme-app

Frontend application for **「死了么」** — React 18 + TypeScript + Vite 6 + Tailwind CSS v3, deployed to Cloudflare Workers.

## Prerequisites

- Node.js 20+
- `pnpm` 10+

## Quick Start

```bash
pnpm install
pnpm dev
```

## Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start local Vite dev server |
| `pnpm typecheck` | Run TypeScript project check (`tsc -b`) |
| `pnpm lint` | Run ESLint across `src/` and configs |
| `pnpm doc-sync` | Validate docs budgets, referenced paths, and route exhaustiveness |
| `pnpm check` | Run `typecheck` + `lint` + `doc-sync` |
| `pnpm test:smoke` | Build and run Playwright headless smoke test |
| `pnpm build` | Build development bundle |
| `pnpm build:prod` | Build production bundle (`BUILD_MODE=prod`) |
| `pnpm preview` | Build and preview locally via Wrangler |
| `pnpm deploy` | Production build and deploy via Wrangler |

## Documentation

- Engineering rules for AI agents: `../AGENTS.md`
- Current architecture: `../docs/architecture.md`
- Current product overview: `../docs/product-guide.md`
- Decision records & proposals: `../.agents/notes/`
