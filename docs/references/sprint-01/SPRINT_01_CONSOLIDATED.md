# Sprint 01 — Consolidated findings

**Status:** Consolidated into the Creative Reference Library (2026-12-07).  
**Base:** Docs checkpoint `c3b0a4f` · Visual checkpoint `e7cc4dc` · Library commit `a54d7d5`  
**Constraint reminder:** No push/deploy; Phase 2.3 landscape preserved; dimensional art exploratory only.

Full artifacts (copied for this branch):

- `sprint-01-atlas-architecture.md` — architecture proposal (Agent B)  
- `sprint-01-content-decisions.md` — content integrity decisions for Chelsea (Agent C)

---

## Workstreams & commits (verified)

| Stream | Branch | Tip | Outcome |
|---|---|---|---|
| Docs framework | `feature/atlas-dimensional-environment` | `c3b0a4f` → state close `997bfeb` → library `a54d7d5` | AGENTS + state docs + Creative Reference Library |
| A Engineering | `sprint01/engineering-integrity` | `0892765` | SearchDialog memo dep fix; tsc/lint/build green |
| B Architecture | `sprint01/atlas-architecture` | `4639cea` | Proposal only; no runtime changes |
| C Content | `sprint01/content-integrity` | `7f622a7` | Substack archive cursor pagination; 4 post-ID backfills; review doc |

Worktrees (local): `../living-terrain-sprint01-{engineering,atlas,content}`. **Not merged** into integration yet (ROADMAP M8).

---

## Engineering (A)

- **Fixed:** `components/search/SearchDialog.tsx` — stabilize memo dependencies (`searchIndex` no longer recreated each render).  
- **Deferred:** unused vars in protected Atlas/journey/homepage code; homepage hook deps — preserve-unless-in-scope.  
- **Tests:** `tsc` pass; lint warnings only; `npm run build` pass.

---

## Atlas architecture (B) — recommendations summary

Verified:

- Territory → works is **derived** (concept → evidence → source), not authored.  
- `/chambers/[slug]` is **map/work interior**, not Territory interior; Territory interior = Atlas inspect/OPEN.  
- 112/120 essays lack trusted canonical relations — Thread-only remains correct default for new writing.  
- Thin Territories (esp. Meaning/Time) share evidence and look alike in matrices.  
- Journey progression uses first authored edge only.

Proposed next (approval-gated):

- **Phases 1 + 3:** non-visual guardrails + evidence attachment protocol (ROADMAP M7).  
- Doc-only: correct canon wording on Territory interiors.  
- **Not now:** Phases 2 + 5 (computed depth UI; visitor whispers).

Open: intentionality of `before-collapse` under r5 while starting at `relationship` (O9).

---

## Content integrity (C)

- **Fixed:** Substack `/api/v1/archive` cursor pagination (offset rejected with 400).  
- **Fixed:** Four missing post IDs backfilled by exact URL.  
- **Scripts after fix:** publication integrity / verify publication / thread-slugs / substack-sync / drift report — OK.  
- **Corpus re-measure:** registry 107; rendered 181 = 120 Atlas + 61 registry-only; 30 registry-only without Threads.  
- **Live cross-check (Reference Library follow-up):** public archive returned 112 newsletter posts; 5 live titles not yet in registry (see essay index Cross-check).

---

## Decisions still requiring Chelsea

1. **O3** Identity pairs e66, e92 — same work or distinct?  
2. **O4** Medium-only republication backlog sequencing; date-only unmatched candidates.  
3. **D2** Editorial integration of registry-only essays / Thread assignments.  
4. **O7** Mechanical refresh of stale counts in older canon prose.  
5. **O8** Approve Atlas guardrails Phases 1+3 + Territory-interior wording.  
6. **O9** `before-collapse` placement intent.  
7. **M8** Which integration branch receives Sprint 01 merges (still no push unless asked).  
8. Voice/tone **I1–I6** (new Reference Library draft) — approve/revise/reject.

---

## Non-goals confirmed

No production deployment; no dependency additions; no Phase 2.3 replacement; no invented Territories/Threads/relationships; dimensional artwork not a prerequisite.
