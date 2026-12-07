# Sprint 03 — Route verification matrix

**Agent A** inventory verified 2026-12-07 on `sprint03/nav-routes` (`14f9bcf`).  
**Agent D** click-through verified 2026-12-07 on integrated `feature/living-sanctuary-sprint02` @ `http://127.0.0.1:3001` (Chromium + WebKit, desktop + mobile) — see `qa-clickthrough-results.md`.

Caveat: in Next.js dev, `notFound()` / `redirect()` on streamed pages can report HTTP 200; rows below combine status codes with source + click-through.

| Route | Expected | Status | Notes |
|---|---|---|---|
| `/` | Sanctuary home | OK | CTAs → Observatory, Atlas, Writing; Currently Investigating hierarchy separated |
| `/observatory` | Sanctuary Observatory | OK | Pathways repaired |
| `/observatory/growing` | Growing ideas index | **FIXED** | Was soft-404 via `[slug]` RESERVED; lists `getGrowingIdeas()` |
| `/observatory/growing/[slug]` | Idea detail | OK | Click-through PASS |
| `/observatory/observations` | Redirect to hub | **FIXED** | `redirect("/observatory#obs-field")` → ObservatoryV1 Field observations |
| `/observatory/observations/[slug]` | Observation detail | OK | Unchanged |
| `/observatory/the-text` | The text | OK | Pathway linked |
| `/observatory/threads` | — | **STILL soft-404** (Sprint 03) → redirect to `/threads` in Sprint 04 | Unlinked; see `../sprint-04/threads-consolidation.md` |
| `/threads` | Thread index | **FIXED** | From `THREADS` vocabulary |
| `/threads/[threadId]` | Thread page | OK | Click-through PASS |
| `/atlas` | Sanctuary courtyard | OK | No Phase 2.3 Void / living-field on entrance |
| `/atlas` → territory | SanctuaryTerritory | OK | All five Root Territories |
| `/atlas` → Enter living journeys | SanctuaryJourneyShell + AtlasV1 | OK | No Void; return restores courtyard |
| `/atlas/charts` | Charted maps | OK | Reachable; legacy room chrome |
| `/inquiry` | Shelves | OK | Reachable; legacy room chrome |
| `/essays` | Writing | OK | Reachable; legacy room chrome |
| `/evolutionary-spiral` | Spiral | OK | Linked from sanctuary surfaces (HTTP) |
| SanctuaryNav (Home, Observatory, Atlas, Shelves, Writing) | Valid | OK | Mobile via Menu drawer |

## Fixes shipped

1. `app/(site)/observatory/growing/page.tsx`  
2. `app/(site)/observatory/observations/page.tsx`  
3. `app/(site)/threads/page.tsx`  
4. Sanctuary Observatory PATHWAYS → growing / `#obs-field` / the-text / `/threads`  
5. Territory courtyard buttons restored as real `<ul>/<li>/<button>` (a11y; Agent D)

## Remaining (not blockers for entrance→journey continuity)

- SanctuaryShell not yet applied to `/inquiry`, `/essays`, `/atlas/charts`, Observatory reading shells  
- ~~`/observatory/threads` soft-404~~ → redirects to `/threads` (Sprint 04)  
- Per-territory artwork beyond Living Systems  
