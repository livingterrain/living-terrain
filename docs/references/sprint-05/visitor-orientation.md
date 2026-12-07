# Visitor orientation & publishing — Sprint 05 Workstream 4

Branch `sprint05/visitor-orientation` (base `fe64e72`). Worktree only; no push, no deploy.
Evidence labels: **Verified** / **Inferred** / **Unresolved**.

## 1. Findings (Verified)

| Surface | State at `fe64e72` |
|---|---|
| Home `/` (`SanctuaryHome`) | No path to `/about` or Substack follow. The older `HomeV2` (author byline → `/about`, `NewsletterSignup`) is no longer routed. |
| `/about`, `/join` | Exist and are in the sitemap; reachable only via `/welcome` and the legacy pathway list — **orphaned from the Sanctuary nav and home**. |
| Atlas entrance chrome (`SanctuaryAtlas`) | Link labelled "Follow on Substack" pointed to `/essays` (mislabelled). |
| Field-journal / print link | Present and whisper-level: `MapCover` figcaption (rotating `FIELD_JOURNAL_WHISPERS`) on `/atlas/charts` cards and `/atlas/[slug]` thresholds; `ChamberFieldJournal` museum label on chambers. All `target="_blank" rel="noopener noreferrer"`. |
| Substack | `PublicationLink` on `/essays`; `NewsletterSignup` (`/join`, essay pages via `EssayNewsletterCTA`); "Also published on Substack" on essays. External links all `_blank`. |

## 2. Shipped (small, non-invasive UI)

1. **Home quiet row** — `components/sanctuary/SanctuaryHome.tsx` + `.sanctuary-home__quiet` in `app/sanctuary.css`: "About the author · Follow on Substack" beneath the existing "Read the latest writing →" whisper. Internal links to `/about` and `/join` (the `/join` page discloses and opens Substack in a new tab). Small italic-free reading type at ~62% cream; no button, no card, no commerce.
2. **Atlas entrance link fixed** — "Follow on Substack" now goes to `/join` instead of `/essays` (label unchanged, so no new copy).

Not changed: Sanctuary look, nav items, Atlas/journey logic, field-journal components, commerce placement, any essay/registry data.

**Visual QA: not performed** in this worktree (no dev server run). Needs a desktop (1280) + mobile (390) glance at the home panel before merge. Tap target on the new links is ~1.75rem tall (padding .35rem); consider enlarging if QA flags it.

## 3. Proposed only (not shipped)

- Author introduction — `author-introduction-proposal.md` (**requires approval**).
- Optional: add `/about` · `/join` to the `SanctuaryNav` drawer or a global quiet footer. Not done: changes site-wide chrome; needs creative approval.
- Optional: one sentence on `/about` pointing to printed field journals ("each charted map notes its printed record") — new editorial copy, **requires approval**; commerce stays marginal.
- Field-journal whisper phrases are deterministic per slug (`fieldJournalWhisper`) — "Obtain the printed record" is the most transactional of the four; consider retiring it. **Editorial, requires approval.**
- Home has no field-journal link by design (Commerce = marginal whisper). Recommend keeping it that way.

## 4. Essay synchronization verification (Verified 2026-12-07)

Run from this worktree with the repo's `node_modules` (network enabled):

| Check | Result |
|---|---|
| `npm run content:substack:sync` | "Substack RSS is already synchronized; no registry change." (no file modified) |
| `npm run verify:substack-sync` | OK |
| `npm run test:substack-sync` | A–P OK |
| `npm run verify:thread-slugs` | OK — 112 assignments resolve, rendered corpus 186 |
| `npm run verify:canonical` | OK — 0 validation issues |
| `npx tsc --noEmit` | clean |
| `npm run lint` | 0 errors (pre-existing unused-var warnings only) |

### Workflow review — `.github/workflows/sync-substack.yml` (Verified by reading)

- Triggers: cron `17 */2 * * *`, manual dispatch, and push to `main` touching the workflow, `lib/content-sync/**`, `scripts/sync-substack.ts`.
- Steps: checkout `main` → Node 24 → `npm ci` → `content:substack:sync` (RSS + 3 archive pages) → `verify:substack-sync` → `verify:thread-slugs` → `verify:canonical` → `tsc` → `git diff --check` → commits **only** `data/publications/substack-posts.json` and pushes to `main` as `living-terrain-sync[bot]`.
- Concurrency group prevents overlapping runs. Archive-identity fetch failure degrades to URL-only sync with a warning rather than failing.
- Sync adds registry-only posts with generated `substack-rss-*` IDs when absent; it never writes Thread/Atlas/chamber relationships (assignments are authored — canon).

### Maintainability notes / gaps (not changed)

1. The workflow does **not** run `npm run test:substack-sync` (the unit tests). Adding it is a one-line, low-risk improvement; left for approval since it edits the production automation.
2. Auto-push to `main` means every registry change can trigger a production deploy depending on host settings (**Unresolved** — deploy wiring not inspected here).
3. Public RSS excludes paid posts (FIELD NOTE 001/002); archive API likewise (see Sprint 04.1 `essay-inventory.md`). Expected, not a bug.
4. Medium-only essays (74) are intentionally never synced; decision **O4** remains open.
5. This sprint's branch must not hand-edit `substack-posts.json`; main's bot will keep updating it, so expect a trivial merge from `main`.

### How to sync manually

```bash
npm run content:substack:sync   # writes data/publications/substack-posts.json only if changed
npm run verify:substack-sync && npm run verify:thread-slugs && npm run verify:canonical && npx tsc --noEmit
```

## 5. Editorial copy requiring human approval (consolidated)

| # | Copy | Where | Status |
|---|---|---|---|
| 1 | Author introduction options A/B/C | `author-introduction-proposal.md` | Proposed, not live — **approval required** |
| 2 | "About the author" / "Follow on Substack" labels on home | `SanctuaryHome` | **Live in branch, provisional** — labels are navigational and reuse existing "Follow on Substack" wording; confirm or reword |
| 3 | `/about` field-journal sentence | not written | Proposed idea only |
| 4 | Retire/reword "Obtain the printed record" whisper | `lib/atlas/field-journal.ts` | Flagged, unchanged |
| 5 | Whether `/about` and `/join` belong in global nav | — | **Unresolved** (creative) |

## 6. Constraints honoured

No push/deploy · no Visual Maps changes · no invented canon or biography · Sanctuary palette/type reused · commerce whisper-level · external links retain `target="_blank"`.
