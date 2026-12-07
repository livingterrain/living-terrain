# Living Terrain — Decisions Log

**Last updated:** 2026-12-07  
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
Committed in `e7cc4dc`. Checkpoint, not claimed as eternal final design.

### A8 — Phase 2.0–2.3 botanical visual identity foundation
**Source:** Commit `e7cc4dc`.  
Observatory/Atlas botanical tokens; Atlas-scoped typography; landscape artwork + entrance.

### A9 — Dimensional asset folders may be prepared without changing presentation
**Source:** Human instruction (2026-12-01): create experimental branch + empty `public/images/atlas/dimensional/{environment,territories}/`.  
Preparation only.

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
Requires approval; publication ≠ canonical Atlas relation.

### D3 — Automatic `/themes/*` → `/threads/*` redirects
**Source:** Explicitly decided against (2026-09-22); reconsider only if a Theme is retired.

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
**Source:** Canon / `docs/atlas-2.0-phase-0.md`.  
Two identity pairs await human decision; integrity tooling pending review.

### O4 — Medium-only republication backlog
**Source:** Cohesion notes (74 Medium-only essays historically noted).  
Editorial sequencing not decided here.

### O5 — When to deepen Observatory creatively
Foundation exists (Phase 2.1 retint + existing Observatory surfaces). Further redesign needs an approved brief.

### O6 — Push / production promotion of `e7cc4dc`
Not decided in-repo by this documentation task. Agents must not push or deploy without explicit ask.

---

## How to add a decision

1. Give it an ID (`A#` / `R#` / `D#` / `O#`).  
2. State the decision in one sentence.  
3. Cite the human source (commit, conversation date, or canon doc).  
4. Update `docs/PROJECT_STATE.md` and `docs/ROADMAP.md` if status changes.  
5. Close Open items by moving them to Accepted / Rejected / Deferred — do not silently assume.
