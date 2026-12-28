# Agent Notes Guide (`.agents/notes/`)

Decision records capture **why** the codebase is shaped a certain way and **which alternatives were rejected**, preventing future AI sessions from undoing intentional trade-offs or re-proposing rejected paths.

## Directory-as-Status (No `INDEX.md`)

Do **not** create a global `INDEX.md` (causes merge conflicts across branches). Lifecycle status is represented strictly by directory location:

- `proposed/<category>/` — Draft designs or unimplemented proposals.
- `implemented/<category>/` — Shipped decisions reflecting current codebase truth.
- `rejected/<category>/` — Explored and explicitly rejected options.
- `archived/<category>/` — Superseded historical notes. **Frozen and immutable**; add a top line pointing to the superseding note when archiving.

Categories: `architecture`, `product`, `process`, `data`.
Filename format: `YYYY-MM-DD-<short-kebab-slug>.md`.

## When a Note Is Required

Write or update a note when a change hits **any 1 of 6 triggers**:
1. **Product behavior / positioning** (global modes, core flows, tone boundaries).
2. **Architecture** (state ownership, routing model, module boundaries).
3. **Cross-file contracts** (changing one side requires updating others).
4. **Tooling & CI** (build pipeline, lint/TS strictness, scripts, deployment).
5. **Testing strategy** (what gates exist and what is intentionally untested).
6. **Persistence / schema** (localStorage formats, Supabase/API integration, migrations).

Skip notes for routine UI tweaks, copy fixes, styling adjustments, or local bug fixes that introduce no new contract.

## Required Structure

Every note in `implemented/` and `rejected/` must contain these four sections:

1. `## Problem` — Context and concrete pain point.
2. `## Decision` — Implemented fact (in `implemented/`, do **not** use `## Proposal` or future-tense TODO phrasing).
3. `## Alternatives considered` — State the **strongest case for** each rejected option first, then explain why it was rejected.
4. `## Consequences` — Both benefits and real trade-offs/costs.

Notes in `proposed/` may use `## Proposal` in place of `## Decision` until shipped.

## Code Backlinks

When implementing a non-obvious constraint or intentional compromise, add a single-line comment in the code pointing back to the note:

```ts
// Note: Why PageType state machine is used instead of React Router — see .agents/notes/implemented/architecture/2026-12-28-context-state-and-page-stack.md
```
