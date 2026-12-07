# Sprint 01 — Content integrity: decisions for Chelsea

Branch `sprint01/content-integrity` (base `c3b0a4f`). Agent C. Evidence labels: **Verified** / **Inferred** / **Unresolved**.

## 1. What was fixed (mechanical, verified)

1. **Substack archive pagination was broken (Verified).** `fetchCompleteSubstackArchive` used `offset=N`; Substack's `/api/v1/archive` now rejects any `offset` with HTTP 400 and returns `{ posts, nextCursor }` instead of a bare array. `content:substack:backfill-post-ids`, `content:substack:backfill:dry`, and the archive-identity step of `content:substack:sync` could not run. Fixed in `lib/content-sync/substack-archive.ts` (cursor pagination; legacy bare-array shape still accepted).
2. **Four registry records lacked Substack post IDs (Verified)**, failing `test:publication-integrity`. They were backfilled by exact URL match from the public archive (no unresolved): *The Conditions That Make Us Well* (226050680), *The Capacity to Become* (225795243), *The Body Is Telling a Story* (224302148), *The Conditions of Capacity* (224299305). Evidence: `reports/substack-backfill/post-id-backfill.json`.

## 2. Script results (after fixes)

| Script | Before | After |
|---|---|---|
| `test:publication-integrity` | FAIL (4 missing post IDs) | OK — rendered 181 = 120 Atlas + 61 registry-only |
| `verify:publication` | OK | OK |
| `verify:thread-slugs` | OK | OK — 112 assignments resolve in 181 essays |
| `report:publication-drift` | OK | OK, output unchanged (46 matched: 36 in-sync, 10 publication-evolution, 2 pending identity reviews) |
| `verify:substack-sync` | OK | OK |
| `test:substack-sync` | OK | OK |
| `test:publication-cta` | OK | not re-run (unaffected) |
| `npx tsc --noEmit`, eslint on `lib/content-sync` | — | clean |

## 3. Documentation drift (Verified; not edited — docs are Chelsea-owned canon)

Canon/docs say registry = 95 posts and rendered corpus = 169 (120 + 49). Actual: registry **107** posts, rendered **181** (120 + **61** registry-only). Sync has added newer posts since the 2026-10-01 note. Suggest updating `docs/atlas-2.0-phase-0.md` and `PROJECT_STATE.md` when convenient. Also: only 31 of the 61 registry-only essays have Thread assignments (30 have none) — the docs' "19 without" is stale. Do not assign Threads without editorial decision.

## 4. Decisions needed

### O3 — Identity pairs (Unresolved; not decided by agent)
Recorded in `data/publications/identity-decisions.json` (`decisions` is empty).

| Pair | For | Against |
|---|---|---|
| **e66** ↔ `substack-186514312` | Same date (2026-02-01); Substack slug is leading prefix of Atlas title/slug. Atlas: *The Signal Everyone Is Trying to Replace*. | Substack title is *The Missing Signal Isn't Metabolic*; no shared URL/post ID |
| **e92** ↔ `substack-180506588` | Substack title *Chronic Illness Is a Paused Process* is leading prefix of Atlas title/slug | Dates differ 16 days (2025-12-02 vs 2025-12-18); no shared URL/post ID |

Prompts:
- e66: Is the Substack piece the same work as e66 (retitled), or a distinct work?
- e92: Is the Substack piece the same work as e92 (earlier/shorter version), or distinct?
- If `same-work`: should a separate reviewed step alias them (never merges silently)?

### O4 — Medium-only backlog (counts/paths only)
- `reports/medium-only-needs-republication.json`: **74** Medium-only Atlas essays (120 − 46 matched); generated 2026-09-22 against an older corpus (159 essays / 85 registry posts) — counts of Atlas records remain valid, regenerate with `content:medium:reconcile` if wanted.
- 6 uncertain date-only candidates with no identity evidence: e7, e66, e67, e71, e74, e96 (e66 overlaps the pending pair above).
- `reports/medium-substack-migration.json`: 46 matched / 74 unmatched.

Prompts: Which of the 74, if any, should be republished to Substack, and in what order? Should the 5 date-only candidates (e7, e67, e71, e74, e96) stay unmatched?

### Other
- Editorial integration of the 61 registry-only essays (canonical records, Threads for 30 without, any Atlas role): not started; requires approval.
- Should `docs/atlas-2.0-phase-0.md` counts be updated by an agent (mechanical) or by you?
- Cohesion 3B is still "pending review": approve as complete?

## 5. Not done / out of scope
No external-link crawl (network allowlist limited); no Thread, Atlas, Territory, Theme, or entrance changes; no push or dependency changes.
