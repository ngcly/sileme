# Lightweight AI Maintenance Guardrails

## Problem

AI-assisted iteration on `sileme` caused severe documentation drift (`CLAUDE.md` contradicted actual state/tabs/dependencies), mixed raw chat transcripts into `sileme-app/README.md`, left TypeScript/ESLint strictness disabled, and had zero automated verification checks. Without lightweight guardrails, new AI sessions repeatedly misread architecture and risk regressing existing pages.

## Decision

Adopt a right-sized three-layer documentation model paired with fast automated checks:

1. **Root `AGENTS.md`** (`<= 150` lines / `1,500` words) as the single rule source, with `CLAUDE.md` pointing to `@AGENTS.md`, plus only two focused sub-directory guides (`.agents/notes/AGENTS.md` and `sileme-app/src/pages/AGENTS.md`).
2. **`docs/`** for present-tense system facts (`architecture.md`, `product-guide.md`) and `docs/archive/` for superseded specs/prototypes.
3. **`.agents/notes/`** for decision records using directory-as-status (`proposed/`, `implemented/`, `rejected/`, `archived/`) with no global `INDEX.md`.
4. **Automated gates**: `pnpm check` (`tsc -b` strict + ESLint + `scripts/doc-sync.mjs`), Playwright smoke test (`scripts/smoke.mjs`), and a GitHub Actions CI workflow (`.github/workflows/ci.yml`).

## Alternatives considered

1. **Adopt the full DeepSeek Harness (DSH) governance stack (100% per-file coverage, AST doc generation, Markdown TS typecheck, multi-package monorepo)**
   - *Strongest case for it*: Maximum mechanical enforcement; prevents virtually any doc/code drift or untested branch in a large multi-agent codebase.
   - *Why rejected*: `sileme` is a ~12k-LOC single frontend app still iterating rapidly on product UX. Enforcing 100% unit-test coverage on rapidly changing UI pages and maintaining AST doc compilers would create heavy maintenance overhead that slows product iteration more than it helps.
2. **Keep a single long `CLAUDE.md` without `.agents/notes/` or CI scripts**
   - *Strongest case for it*: Minimal files to maintain and zero script setup.
   - *Why rejected*: Already failed in practice—a single prose file drifts silently as soon as code refactors happen, and mixes current facts with historical context until agents can no longer trust it.

## Consequences

- **Benefits**: Every PR/edit is mechanically checked for TS errors, lint regressions, broken doc links, word-budget overflow, and core runtime smoke stability; product proposals no longer pollute `README.md`.
- **Trade-offs**: Contributors and AI agents must write a brief note for non-trivial architectural/process changes and keep `pnpm check` green; unit-level branch coverage is intentionally not enforced yet.
