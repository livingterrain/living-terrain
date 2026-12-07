# Living Terrain — Software Roadmap

**Role:** Implementation milestones for agents and collaborators.  
**Not:** The writing/editorial roadmap (`LIVING_TERRAIN_ROADMAP.md`).  
**Last updated:** 2026-12-07  
**Baseline:** Checkpoint `e7cc4dc` on `feature/living-observatory-homepage` (Phase 2.0–2.3 committed). Active experimental branch may be `feature/atlas-dimensional-environment`.

Status labels: **Done** · **Ready** (scoped enough to execute after approval) · **Blocked** (needs human decision/assets) · **Deferred** (explicitly postponed)

---

## Verified completed (software)

| Milestone | Evidence |
|---|---|
| Atlas 2.0 Phase 0–1 freeze; Phase 2 Thread whispers / Trail copy | Canon + `docs/atlas-2.0-phase-0.md` |
| Atlas Phase 3 items completed through 2026-09-22 (co-occurrence, archive belonging, Theme continuation, Strand UI terms, journey evidence diversification, Meaning living question, journey-return v1) | Canon |
| Site cohesion Phases 1–2; Phase 3B integrity tooling pending review | Canon / atlas-2.0-phase-0 |
| Evolutionary Spiral progressive discovery + Psychology trajectory + build gates | Recent git history; `npm run test:evolutionary-spiral` in build |
| Phase 2.0–2.1 botanical room retints (Observatory + Atlas) | `app/phase-2-rooms.css`, commit `e7cc4dc` |
| Phase 2.2 Atlas-scoped typography (Cormorant / Cinzel / EB Garamond) | `app/(site)/atlas/layout.tsx`, fonts |
| Phase 2.3 botanical full-bleed Atlas landscape entrance | `TheVoid.tsx`, `atlas-landscape.css`, `living-field.*`; human visual verification after recovery |
| Phase 2.4 geometric dimensional placeholder | **Rejected**; removed from tree |

---

## Near-term milestones

### M1 — Ingest custom dimensional Atlas artwork · **Blocked**

**Goal:** Receive production-quality dimensional assets into prepared folders without changing visitor presentation yet.

**Prep already present:** empty `public/images/atlas/dimensional/environment/` and `.../territories/` on experimental branch.

**Requires human:** Final artwork files + naming/spec guidance; confirmation that landscape remains live until an approved integration milestone.

**Agent may do after assets arrive (still no presentation swap without approval):** verify file placement, formats, dimensions; update PROJECT_STATE; no UI wiring unless a later milestone is approved.

---

### M2 — Dimensional Atlas entrance integration (approved design only) · **Blocked**

**Goal:** If/when human approves a design that uses custom art, implement a dimensional entrance that preserves Atlas functionality (territories, inspect/open, journeys, a11y).

**Constraints:** Do not revive rejected SVG landform placeholders. Do not silently replace Phase 2.3. Preserve routes, data, journey logic, reduced-motion, keyboard access.

**Exit:** Visual approval + `tsc` / lint / build + documented decision to adopt or keep landscape.

---

### M3 — Cohesion Phase 3B review close-out · **Ready** (after human review)

**Goal:** Human review of publication integrity work; decide two pending identity pairs (see DECISIONS / atlas-2.0-phase-0).

**Agent may do after decisions:** apply chosen identity resolutions; refresh drift/integrity reports; update PROJECT_STATE.

---

### M4 — Atlas Phase 3 remaining (canon-listed) · **Deferred**

Explicitly requires approval before start:

- `ConnectionKind` identifier rename  
- Further Shelves belonging surfaces  
- Larger Atlas redesign  

---

### M5 — Editorial integration of registry-only essays · **Deferred**

Requires approval. Publication ≠ Atlas membership.

---

### M6 — Observatory deepening (presentation / pathways) · **Deferred**

Observatory foundation exists. Further creative redesign needs explicit approval. Prefer not to couple with Atlas dimensional experiments.

---

## Recommended sequence

1. Keep Phase 2.3 landscape as the live Atlas entrance.  
2. Supply custom dimensional artwork into prepared folders (M1).  
3. Approve an integration brief (M2) before any UI replacement.  
4. In parallel (non-visual): Cohesion 3B human decisions (M3).  
5. Only with approval: remaining Atlas Phase 3 / Shelves / larger redesign (M4+).

---

## Inferred priorities (not ordered mandates)

- Stabilizing Atlas visitor presence while artwork pipeline matures is higher leverage than speculative UI experiments.
- Build-gated spiral/canonical integrity should remain green on every ship-ready change.

---

## Unresolved

- Exact asset pipeline for dimensional art (file naming, responsive crops, motion stills vs video).  
- Whether dimensional work ships behind a flag, a branch preview only, or replaces landscape after approval.  
- Scheduling of Observatory creative work relative to Atlas.
