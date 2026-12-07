# Sprint 04 — Threads destination consolidation (O13)

**Agent B** · branch `sprint04/threads-consolidate` (base `41156d3`)

## Decision (implemented on branch; human ratification of O13 still pending)

`/threads` is the canonical visitor destination for **essay Threads** (`lib/threads/vocabulary.ts`). The un-indexed `/observatory/threads` is now a compatibility redirect to it, replacing the Sprint 03 soft-404.

| Route | Behavior | Status |
|---|---|---|
| `/threads` | Canonical Threads index (metadata copy clarified as "Essay Threads") | Canonical |
| `/threads/[threadId]` | Thread page | Unchanged |
| `/observatory/threads` | `redirect("/threads")` via `app/(site)/observatory/threads/page.tsx` | **New** (was soft-404) |
| `/observatory/threads/[slug]` | → `/observatory` (page + `next.config.ts`) | Unchanged |

## Audit (this worktree)

- No visitor link targets bare `/observatory/threads`. Sanctuary Observatory pathway already uses `/threads`.
- `app/robots.ts` still disallows `/observatory/threads` (prefix); kept, as the path is compatibility-only.
- `components/observatory/ObservatoryHub.tsx` and `universe/ObservatoryPathwayField.tsx` link to `/observatory/threads/${slug}` (Pathway slugs from `lib/observatory/threads-data`). These redirect to `/observatory`. **Left untouched**: they are Pathway links, not essay Threads, and no authored Pathway destination exists.

## Not done / unresolved

- Whether to restore real Observatory Pathway destinations (or retire those legacy hub links) remains open (`docs/atlas-2.0-phase-0.md` question 3).
- Redirect uses `redirect()` (temporary), matching the `[slug]` precedent; make permanent only if O13 is ratified.
- No Theme→Thread redirects, no new Threads, no journey changes.
