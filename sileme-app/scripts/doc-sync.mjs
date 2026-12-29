import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const appDir = path.resolve(__dirname, '..')
const repoRoot = path.resolve(appDir, '..')

const errors = []
const notes = []

function countWords(text) {
  const withoutCode = text.replace(/```[\s\S]*?```/g, ' ')
  const cjk = (withoutCode.match(/[\u4e00-\u9fff]/g) || []).length
  const latin = (withoutCode.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9_'-]+/g) || []).length
  return cjk + latin
}

function readRepoFile(relPath) {
  const abs = path.join(repoRoot, relPath)
  if (!fs.existsSync(abs)) {
    errors.push(`Missing required file: ${relPath}`)
    return null
  }
  return fs.readFileSync(abs, 'utf8')
}

// 1. Documentation budgets
const DOC_BUDGETS = [
  { file: 'AGENTS.md', maxLines: 150, maxWords: 1500 },
  { file: 'CLAUDE.md', maxLines: 20, maxWords: 120 },
  { file: 'docs/architecture.md', maxWords: 2000 },
  { file: 'docs/product-guide.md', maxWords: 1200 },
  { file: '.agents/notes/AGENTS.md', maxWords: 1000 },
  { file: 'sileme-app/src/pages/AGENTS.md', maxWords: 600 },
  { file: 'supabase/AGENTS.md', maxWords: 400 },
]

for (const budget of DOC_BUDGETS) {
  const content = readRepoFile(budget.file)
  if (!content) continue
  const lines = content.split('\n').length
  const words = countWords(content)
  if (budget.maxLines && lines > budget.maxLines) {
    errors.push(`${budget.file}: ${lines} lines exceeds budget (${budget.maxLines})`)
  }
  if (budget.maxWords && words > budget.maxWords) {
    errors.push(`${budget.file}: ${words} words exceeds budget (${budget.maxWords})`)
  }
  notes.push(`budget ok: ${budget.file} (${lines} lines, ${words} words)`)
}

// 2. Anti-slop temporal drift check on active docs/
const DRIFT_PATTERNS = [
  /以前/,
  /曾经/,
  /原本/,
  /改名为/,
  /\bformerly\b/i,
  /\bpreviously\b/i,
  /\bused to be\b/i,
]

for (const relPath of ['docs/architecture.md', 'docs/product-guide.md']) {
  const content = readRepoFile(relPath)
  if (!content) continue
  const stripped = content.replace(/```[\s\S]*?```/g, '')
  for (const re of DRIFT_PATTERNS) {
    if (re.test(stripped)) {
      errors.push(`${relPath}: contains temporal drift wording matching ${re}; keep docs present-tense only`)
    }
  }
}

// 3. Backticked repository path reference verification
const PATH_CHECK_DOCS = [
  'AGENTS.md',
  'docs/architecture.md',
  'docs/product-guide.md',
  '.agents/notes/AGENTS.md',
  'sileme-app/src/pages/AGENTS.md',
  'supabase/AGENTS.md',
]

const REPO_PATH_RE = /`((?:sileme-app|docs|\.agents|supabase|\.github)\/[^`\s]+)`/g

for (const relPath of PATH_CHECK_DOCS) {
  const content = readRepoFile(relPath)
  if (!content) continue
  const stripped = content.replace(/```[\s\S]*?```/g, '')
  for (const match of stripped.matchAll(REPO_PATH_RE)) {
    const ref = match[1].replace(/[),.;:]+$/, '')
    if (ref.includes('*') || ref.includes('<') || ref.includes('>')) continue
    const target = path.join(repoRoot, ref)
    if (!fs.existsSync(target)) {
      errors.push(`${relPath}: broken path reference \`${ref}\``)
    }
  }
}

// 4. Route registry integrity (sileme-app/src/routes/registry.ts <-> pages/*/*Page.tsx <-> App.tsx)
const registrySrc = readRepoFile('sileme-app/src/routes/registry.ts')
const appSrc = readRepoFile('sileme-app/src/App.tsx')

if (registrySrc && appSrc) {
  if (!appSrc.includes('resolvePageForMode(') || !appSrc.includes('PAGE_REGISTRY[effectivePage]')) {
    errors.push('sileme-app/src/App.tsx must resolve active page via resolvePageForMode() and PAGE_REGISTRY[effectivePage]')
  }

  const importedPages = new Set()
  for (const match of registrySrc.matchAll(/'@\/(pages\/[^']+)'/g)) {
    const relFromSrc = `${match[1]}.tsx`
    const full = path.join(appDir, 'src', relFromSrc)
    if (!fs.existsSync(full)) {
      errors.push(`registry.ts references missing page module: sileme-app/src/${relFromSrc}`)
    } else {
      importedPages.add(relFromSrc)
    }
  }

  const registryBlock = registrySrc.match(/export const PAGE_REGISTRY = \{([\s\S]*?)\}\s+as const/)
  if (registryBlock) {
    const entryLines = registryBlock[1]
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith('//') && l.includes('component:'))
    for (const line of entryLines) {
      if (!line.includes('pillar:') || !line.includes('seriousMode:') || !line.includes('releaseStage:')) {
        errors.push(`PAGE_REGISTRY entry missing pillar/seriousMode/releaseStage metadata: ${line.slice(0, 60)}`)
      }
    }
  }

  const pagesDir = path.join(appDir, 'src', 'pages')
  for (const entry of fs.readdirSync(pagesDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue
    const subDir = path.join(pagesDir, entry.name)
    for (const file of fs.readdirSync(subDir)) {
      if (!file.endsWith('Page.tsx')) continue
      const relFromSrc = `pages/${entry.name}/${file}`
      if (!importedPages.has(relFromSrc)) {
        errors.push(`Orphan page file not registered in PAGE_REGISTRY: sileme-app/src/${relFromSrc}`)
      }
    }
  }

  notes.push(`routes ok: ${importedPages.size} page modules registered in PAGE_REGISTRY`)
}

// 5. Agent Notes rules
const notesRoot = path.join(repoRoot, '.agents/notes')
if (fs.existsSync(path.join(notesRoot, 'INDEX.md'))) {
  errors.push('.agents/notes/INDEX.md is forbidden (directory location represents status)')
}

function walkMarkdown(dir) {
  if (!fs.existsSync(dir)) return []
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...walkMarkdown(full))
    else if (entry.name.endsWith('.md')) out.push(full)
  }
  return out
}

for (const statusDir of ['implemented', 'rejected', 'proposed']) {
  const files = walkMarkdown(path.join(notesRoot, statusDir))
  for (const abs of files) {
    const rel = path.relative(repoRoot, abs)
    const content = fs.readFileSync(abs, 'utf8')
    const hasHeading = (h) => new RegExp(`^##\\s+${h}\\s*$`, 'm').test(content)

    if (!hasHeading('Problem')) errors.push(`${rel}: missing \`## Problem\``)
    if (!hasHeading('Alternatives considered')) errors.push(`${rel}: missing \`## Alternatives considered\``)
    if (!hasHeading('Consequences')) errors.push(`${rel}: missing \`## Consequences\``)

    if (statusDir === 'proposed') {
      if (!hasHeading('Proposal') && !hasHeading('Decision')) {
        errors.push(`${rel}: missing \`## Proposal\` (or \`## Decision\`)`)
      }
    } else {
      if (!hasHeading('Decision')) errors.push(`${rel}: missing \`## Decision\``)
      if (hasHeading('Proposal')) errors.push(`${rel}: \`## Proposal\` is not allowed under ${statusDir}/`)
    }
  }
  notes.push(`notes/${statusDir} ok: ${files.length} file(s)`)
}

// 6. Lockfile hygiene
for (const forbidden of ['sileme-app/package-lock.json', 'sileme-app/yarn.lock']) {
  if (fs.existsSync(path.join(repoRoot, forbidden))) {
    errors.push(`Forbidden lockfile detected: ${forbidden} (use sileme-app/pnpm-lock.yaml only)`)
  }
}

// 7. Supabase migration baseline uniqueness
if (fs.existsSync(path.join(repoRoot, 'supabase/tables'))) {
  errors.push('supabase/tables/ is forbidden; keep DDL solely under supabase/migrations/')
}

const migrationsDir = path.join(repoRoot, 'supabase/migrations')
if (fs.existsSync(migrationsDir)) {
  const tableOwners = new Map()
  const sqlFiles = fs.readdirSync(migrationsDir).filter((f) => f.endsWith('.sql')).sort()
  for (const file of sqlFiles) {
    const content = fs.readFileSync(path.join(migrationsDir, file), 'utf8')
    for (const match of content.matchAll(/CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?([a-z0-9_]+)/gi)) {
      const table = match[1].toLowerCase()
      if (tableOwners.has(table)) {
        errors.push(`Duplicate CREATE TABLE \`${table}\` in supabase/migrations/${file} (already defined in ${tableOwners.get(table)})`)
      } else {
        tableOwners.set(table, file)
      }
    }
  }
  notes.push(`supabase ok: ${tableOwners.size} unique tables across ${sqlFiles.length} migrations`)
}

// 8. Theme token discipline: forbid hardcoded brand hexes in src/**/*.{ts,tsx}
const FORBIDDEN_BRAND_HEX_RE = /#(?:2E4E7E|1a3358|1a3a5c|2D5A4B|9C2B2B|7A2020|C9A962|8B6914)\b/i
function walkSourceTs(dir) {
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...walkSourceTs(full))
    else if (/\.(ts|tsx)$/.test(entry.name)) out.push(full)
  }
  return out
}

const srcTsFiles = walkSourceTs(path.join(appDir, 'src'))
let hexViolations = 0
for (const abs of srcTsFiles) {
  const content = fs.readFileSync(abs, 'utf8')
  const match = content.match(FORBIDDEN_BRAND_HEX_RE)
  if (match) {
    const rel = path.relative(repoRoot, abs)
    errors.push(`${rel}: hardcoded brand hex \`${match[0]}\` found; use semantic tokens (brand/alert/accent/surface/immersive) instead`)
    hexViolations++
  }
}
if (hexViolations === 0) {
  notes.push(`theme tokens ok: 0 hardcoded brand hexes across ${srcTsFiles.length} TS/TSX files`)
}

for (const n of notes) console.log(`  ✓ ${n}`)

if (errors.length > 0) {
  console.error('\ndoc-sync failed:')
  for (const err of errors) console.error(`  ✗ ${err}`)
  process.exit(1)
}

console.log('\ndoc-sync passed.')
