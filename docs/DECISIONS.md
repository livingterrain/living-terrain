# Living Terrain — Decisions Log

**Last updated:** 2026-12-07 (Sprint 03 continuity)  
**Rule:** Record **human** decisions and explicit freezes. Do not invent decisions.  
**Labels:** Accepted · Deferred · Open · Rejected

---

## Accepted (verified)

### A1 — Philosophy is complete; implementation expresses it
**Source:** Atlas canon rule.  
Implementation must not redefine the world.

### A2 — Four rooms
**Source:** Atlas canon.  
Constellation `/` · Atlas `/atlas` · Shelves `/inquiry` · Observatory `/observatory`.

### A3 — Atlas 2.0 four types + terminology freeze
**Source:** `docs/atlas-2.0-phase-0.md` + canon.  
Territory · Thread · Artifact · Investigation.  
Thread ≠ Trail ≠ Strand ≠ Pathway. Territory ≠ Thread.

### A4 — Theme redirect policy (2026-09-22)
**Source:** Canon.  
Keep all twelve `/themes/*` active; no automatic Theme→Thread redirects; Relationship/Consciousness may keep quiet continuation links.

### A5 — Atlas journey is a protected core interaction
**Source:** `.cursor/rules/atlas-journey-protected.mdc`.  
Visual work may wrap; must not rewrite journey click path / bond wiring without approval.

### A6 — Commerce not centered
**Source:** Canon.  
No bookstore patterns; field journal links are marginal whispers.

### A7 — Phase 2.3 botanical Atlas landscape is the accepted working entrance
**Source:** Human visual verification after surgical recovery (2026-12-01 conversation).  
Committed in `e7cc4dc`. Checkpoint, not claimed as eternal final design. Sprint 01 preserved it.

### A8 — Phase 2.0–2.3 botanical visual identity foundation
**Source:** Commit `e7cc4dc`.  
Observatory/Atlas botanical tokens; Atlas-scoped typography; landscape artwork + entrance.

### A9 — Dimensional asset folders may be prepared without changing presentation
**Source:** Human instruction (2026-12-01): create experimental branch + empty `public/images/atlas/dimensional/{environment,territories}/`.  
Preparation only.

### A10 — Autonomous Sprint 01 authorized
**Source:** Human instruction (2026-12-07): commit docs checkpoint; run parallel Agents A/B/C; maximize independent progress; no push/deploy/deps/creative redesign; update state docs; return consolidated report.  
Dimensional artwork remains exploratory, not a prerequisite.

### A11 — Living Sanctuary approved as experimental creative direction
**Source:** Chelsea (2026-12-07) attached triptych + Atlas courtyard references; Sprint 02 initiated.  
Authorized experimental prototype on `feature/living-sanctuary-sprint02`. Does **not** by itself retire Phase 2.3 on other branches.

### A12 — Sprint 03 Sanctuary Continuity authorized
**Source:** Human instruction (2026-12-07): start from `dab10b8` on `feature/living-sanctuary-sprint02`; parallel nav / journey / visual / QA agents; preserve art direction; no push/deploy/WebGL/invented canon.  
Journey integration via presentation adapter (not engine rewrite) is in-scope. Adoption vs Phase 2.3 remains **O11**.

---

## Rejected (verified)

### R1 — Phase 2.4 geometric / SVG landform dimensional placeholder
**Source:** Human visual review rejection (2026-12-01).  
Significant visual regression vs approved artistic direction. Removed from tree before `e7cc4dc`. Do not regenerate placeholder islands/SVG landforms.

---

## Deferred (verified — require re-approval to start)

### D1 — Remaining Atlas Phase 3 engineering
**Source:** Canon.  
`ConnectionKind` identifier rename; further Shelves belonging; larger Atlas redesign.

### D2 — Editorial integration of registry-only essays
**Source:** Canon / cohesion notes.  
Requires approval; publication ≠ canonical Atlas relation. Sprint 01 count: 61 registry-only (30 without Threads).

### D3 — Automatic `/themes/*` → `/threads/*` redirects
**Source:** Explicitly decided against (2026-09-22); reconsider only if a Theme is retired.

### D4 — Atlas architecture proposal Phases 2 + 5
**Source:** Sprint 01 proposal (`docs/proposals/sprint-01-atlas-architecture.md`).  
Computed depth-for-reports and visitor-visible inspect whispers — not recommended to start now; require separate approval.

---

## Open (unresolved — need human decision)

### O1 — Dimensional Atlas future
Will custom dimensional artwork:

- replace the Phase 2.3 landscape entrance after approval,  
- coexist (e.g. flag / alternate mode), or  
- remain exploratory indefinitely?

**Blocked work:** ROADMAP M2.

### O2 — Dimensional artwork specification
File naming, formats, responsive crops, territory-to-file mapping, motion requirements.  
**Blocked work:** ROADMAP M1 completion beyond dropping files.

### O3 — Cohesion Phase 3B identity pairs
**Source:** Canon / Sprint 01 review `docs/reviews/sprint-01-content-decisions.md` (on `sprint01/content-integrity`).  
Pairs awaiting decision:

- **e66** ↔ Substack *The Missing Signal Isn't Metabolic* — same work (retitled) or distinct?
- **e92** ↔ Substack *Chronic Illness Is a Paused Process* — same work or distinct? (dates differ by 16 days)

Integrity tooling is repaired; human review of Cohesion 3B completeness still open.

### O4 — Medium-only republication backlog
**Source:** Cohesion notes + Sprint 01 review.  
74 Medium-only Atlas essays historically listed; sequencing not decided. Date-only unmatched candidates: e7, e67, e71, e74, e96 (e66 overlaps O3).

### O5 — When to deepen Observatory creatively
Foundation exists (Phase 2.1 retint + existing Observatory surfaces). Further redesign needs an approved brief.

### O6 — Push / production promotion
Not decided for `e7cc4dc` or Sprint 01 branches. Agents must not push or deploy without explicit ask.

### O7 — Refresh stale corpus counts in canon prose
**Source:** Sprint 01 Agent C.  
Canon still cites 95 registry / 169 rendered; verified now 107 / 181. Approve mechanical docs update?

### O8 — Approve Atlas architecture Phases 1 + 3 (guardrails / attachment protocol)
**Source:** Sprint 01 proposal.  
Non-visual. Also: approve doc-only correction that Territory interior ≠ `/chambers/[slug]`?

### O9 — `before-collapse` Territory placement
**Source:** Sprint 01 proposal.  
Question is under r5 but starts at `relationship` (r3). Intentional whitelist, or flag under a future coherence guard?

### O10 — Voice and tone inferred principles (I1–I6)
**Source:** `docs/references/writing/VOICE_AND_TONE.md` (2026-12-07).  
Approve, revise, or reject inferred items before agents treat them as normative.

### O11 — Living Sanctuary prototype adoption
**Source:** Chelsea-approved reference images (2026-12-07) + Sprint 02/03 branch `feature/living-sanctuary-sprint02`.  
Does the Sanctuary direction **replace** Phase 2.3 / prior constellation as the accepted visitor presentation, remain experimental-only, or coexist (flag/route)?  
**Blocked work:** Production adoption; merge into primary integration line. Sprint 03 continuity does not close this.

### O12 — Sanctuary chrome depth for Shelves / Writing / charts / Observatory shells
**Source:** Sprint 03 Agent D residual.  
Extend SanctuaryShell + SanctuaryNav to `/inquiry`, `/essays`, `/atlas/charts`, and Observatory reading shells, or keep distinct room atmospheres?

### O13 — `/observatory/threads` index policy
**Source:** Sprint 03 Agent A.  
Soft-404 today; Sanctuary pathway uses `/threads`. Add Observatory threads index, redirect to `/threads`, or leave collapsed?

### O14 — Per-territory Sanctuary artwork
**Source:** Sprint 03 Agent C/D.  
Only Living Systems has approved territory media; others share ornamental treatment. Approve additional territory artwork when available?

---

## How to add a decision

1. Give it an ID (`A#` / `R#` / `D#` / `O#`).  
2. State the decision in one sentence.  
3. Cite the human source (commit, conversation date, or canon doc).  
4. Update `docs/PROJECT_STATE.md` and `docs/ROADMAP.md` if status changes.  
5. Close Open items by moving them to Accepted / Rejected / Deferred — do not silently assume.
