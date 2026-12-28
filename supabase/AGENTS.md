# Supabase Schema Guide (`supabase/`)

Draft PostgreSQL schema for future backend integration. Currently **not** connected to `sileme-app/` runtime.

## Rules

- `supabase/migrations/` is the single source of truth for database DDL. Do not create parallel table-snapshot directories alongside migrations.
- Each table has exactly one `CREATE TABLE` migration (enforced by `pnpm doc-sync`).
- Once connected to a live Supabase project, migrations are strictly **append-only**: never edit or delete an applied migration file; add a new timestamped migration for schema changes.
- Keep migration SQL valid PostgreSQL (single terminating semicolon `;`, idempotent `CREATE TABLE IF NOT EXISTS` for initial bootstrap).
