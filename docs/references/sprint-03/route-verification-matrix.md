# Sprint 03 — Route verification matrix (Agent A)

Verified 2026-12-07 against `next dev` (port 3055) on `sprint03/nav-routes`; `npx tsc --noEmit` and eslint on touched files clean.
Caveat: in dev, `notFound()` and `redirect()` on streamed pages can report HTTP 200, so those rows are marked from source reading, not status code alone.

| Route | Expected | Status | Notes |
|---|---|---|---|
| `/` | Sanctuary home | OK (200) | CTAs → `/observatory`, `/atlas`, `/essays` all OK |
| `/observatory` | Sanctuary Observatory | OK | |
| `/observatory/growing` | Index of growing ideas | **FIXED** (was soft-404 via `[slug]` RESERVED) | New page; lists `getGrowingIdeas()` |
| `/observatory/growing/[slug]` | Idea detail | OK | `constraint-as-companion` 200 |
| `/observatory/observations` | Index | **FIXED** | Redirects to `/observatory#obs-field` (no list API for an index; none invented) |
| `/observatory/observations/[slug]` | Observation detail | OK (unchanged) | |
| `/observatory/the-text` | The text | OK | |
| `/observatory/threads` | — | **STILL BROKEN (soft 404)** | Only `[slug]`; RESERVED → notFound. Not linked from any sanctuary entry point |
| `/observatory/q`, `/proto`, `/cinematic`, `/legacy` | Reserved legacy | Not audited | Not sanctuary entry points |
| `/threads` | Thread index | **FIXED** (was 404) | New page from `THREADS` vocabulary (ten essay Threads) |
| `/threads/[threadId]` | Thread page | OK | `boundary` 200 |
| `/atlas` | Sanctuary Atlas | OK | |
| `/atlas/charts` | Charted maps (Atlas footer link) | OK | |
| `/inquiry` | Shelves | OK | Nav |
| `/essays` | Writing | OK | Nav, home whisper, Atlas chrome |
| `/evolutionary-spiral` | Spiral | OK | Linked from sanctuary components |
| `SanctuaryNav` links (Home, Observatory, Atlas, The Shelves, Writing) | all valid | OK | No changes needed |
| `SanctuaryLivingSystems` `work.href` | data-driven | Not audited | Component not in a routed page found under `app/` |

## Fixes
1. Added `app/(site)/observatory/growing/page.tsx`.
2. Added `app/(site)/observatory/observations/page.tsx` (redirect to hub section).
3. Added `app/(site)/threads/page.tsx`.
4. `SanctuaryObservatory` PATHWAYS: observations → `/observatory#obs-field`; growing and threads valid via new pages.

## Remaining
- `/observatory/threads` soft 404 (unlinked).
- Pages reuse existing Observatory/Lantern shells, not SanctuaryShell/Nav (left to avoid conflicts with Agents B/C).
- `/observatory#obs-field` anchor lives in the hub rendered on that same page.
