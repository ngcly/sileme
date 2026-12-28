# Trim Unused Scaffold Dependencies and Standardize on pnpm

## Problem

`sileme-app/package.json` carried 37 unused template packages (27 `@radix-ui/*` primitives, `react-router-dom`, `react-hook-form`, `zod`, `recharts`, `cmdk`, `vaul`, etc.), placed `playwright` in runtime `dependencies`, paired `react-router-dom@^6` with mismatched `@types/react-router-dom@^5`, kept both `pnpm-lock.yaml` and `package-lock.json`, and checked in a container-specific `.npmrc` pointing pnpm stores into `/tmp/`. Scripts also ran `pnpm install --prefer-offline` on every `dev`/`build`/`lint` invocation.

## Decision

- Remove all unused packages from `sileme-app/package.json`, keeping only packages actively imported by the app or tooling, and move `playwright` into `devDependencies`.
- Delete `sileme-app/package-lock.json` and `sileme-app/.npmrc` so `pnpm` uses standard local/CI stores and a single `pnpm-lock.yaml`.
- Remove automatic `pnpm install --prefer-offline &&` prefixes from `dev`, `build`, `build:prod`, and `lint` scripts so verification commands run fast and deterministically.

## Alternatives considered

1. **Keep all shadcn/Radix/form/router packages pre-installed for future use**
   - *Strongest case for it*: Saves one `pnpm add` step if a future feature adopts Radix dialogs, React Hook Form + Zod, or React Router.
   - *Why rejected*: Unused dependencies actively mislead AI agents into believing those libraries are the project's established conventions (already observed in the stale `CLAUDE.md`), bloat install times, and accumulate version conflicts. Adding a needed package later takes seconds.
2. **Keep `pnpm install --prefer-offline` inside `dev`/`build`/`lint`**
   - *Strongest case for it*: Automatically installs packages on fresh checkouts without an explicit `pnpm install`.
   - *Why rejected*: Slows down every edit-verify loop, breaks in offline sandboxes when the cache is cold, and masks lockfile/install issues inside lint/build logs.

## Consequences

- **Benefits**: Faster installs and check loops, cleaner dependency graph that accurately reflects the codebase, eliminated `/tmp` virtual-store breakage on macOS and CI.
- **Trade-offs**: Developers must run `pnpm install` once after checkout or dependency updates; any future adoption of Radix UI, Zod, or React Router must explicitly install the specific package needed.
