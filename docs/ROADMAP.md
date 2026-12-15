# Living Terrain — Software Roadmap

**Role:** Implementation milestones for agents and collaborators.  
**Not:** The writing/editorial roadmap (`LIVING_TERRAIN_ROADMAP.md`).  
**Last updated:** 2026-12-15 (Sprint 09.2 production release)  
**Production:** `main` @ `4c805f9` (study `84d5a44`); rollback `checkpoint/pre-sprint-09.2-prod` (`b1f26a3`). Earlier rollback `checkpoint/pre-sprint-08-prod` (`b8d6f7b`) is unchanged.  
**Report:** `docs/references/sprint-09/SPRINT_09_2.md`. Prior production report: `docs/references/sprint-08/SPRINT_08_3.md`.

Status labels: **Done** · **Ready** (scoped enough to execute after approval) · **Blocked** (needs human decision/assets) · **Deferred** (explicitly postponed)

---

## Verified completed (software)

| Milestone | Evidence |
|---|---|
| Atlas 2.0 Phase 0–1 freeze; Phase 2 Thread whispers / Trail copy | Canon + `docs/atlas-2.0-phase-0.md` |
| Atlas Phase 3 items completed through 2026-09-22 (co-occurrence, archive belonging, Theme continuation, Strand UI terms, journey evidence diversification, Meaning living question, journey-return v1) | Canon |
| Site cohesion Phases 1–2; Phase 3B tooling + Sprint 01 mechanical repair | Canon; `sprint01/content-integrity` `7f622a7` |
| Evolutionary Spiral progressive discovery + Psychology trajectory + build gates | Recent git history; `npm run test:evolutionary-spiral` in build |
| Phase 2.0–2.1 botanical room retints (Observatory + Atlas) | `app/phase-2-rooms.css`, commit `e7cc4dc` |
| Phase 2.2 Atlas-scoped typography (Cormorant / Cinzel / EB Garamond) | `app/(site)/atlas/layout.tsx`, fonts |
| Phase 2.3 botanical full-bleed Atlas landscape entrance | `TheVoid.tsx`, `atlas-landscape.css`, `living-field.*`; human visual verification after recovery |
| Phase 2.4 geometric dimensional placeholder | **Rejected**; removed from tree |
| Agent knowledge framework (AGENTS + VISION / DESIGN_SYSTEM / ROADMAP / PROJECT_STATE / DECISIONS) | `c3b0a4f` |
| Sprint 01 Agent A — SearchDialog memo stability | `sprint01/engineering-integrity` `0892765` |
| Sprint 01 Agent B — Atlas architecture proposal (docs only) | `sprint01/atlas-architecture` `4639cea` |
| Sprint 01 Agent C — Substack archive cursor + 4 post-ID backfills + decisions review | `sprint01/content-integrity` `7f622a7` |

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

### M3 — Cohesion Phase 3B review close-out · **Ready** (alias step after approval)

**Goal:** Close publication integrity identity work; act on recorded decisions.

**Sprint 05.1 progress:** e66 and e92 recorded as `same-work` (body-verified); no aliases yet. See DECISIONS O3 + `docs/references/sprint-05.1/o3-verification.md`.

**Agent may do after alias approval:** add `substack-aliases.json` entries; remove `EXCLUDED_DUPLICATE_SLUGS`; choose redirect policy for retired duplicate routes; refresh drift reports; optionally refresh stale corpus counts if O7 approved.

---

### M4 — Atlas Phase 3 remaining (canon-listed) · **Deferred**

Explicitly requires approval before start:

- `ConnectionKind` identifier rename  
- Further Shelves belonging surfaces  
- Larger Atlas redesign  

---

### M5 — Editorial integration of registry-only essays · **Deferred**

Requires approval. Publication ≠ Atlas membership. Sprint 01 verified **61** registry-only (30 without Threads).

---

### M6 — Observatory deepening (presentation / pathways) · **Deferred**

Observatory foundation exists. Further creative redesign needs explicit approval. Prefer not to couple with Atlas dimensional experiments.

---

### M7 — Atlas growth guardrails (proposal Phases 1 + 3) · **Ready** (after approval)

**Source:** `docs/proposals/sprint-01-atlas-architecture.md` on `sprint01/atlas-architecture`.

**Proposed (non-visual):** Territory coherence check; single-edge journey guard; read-only Territory report; legacy/canonical isolation test; written evidence-attachment protocol + read-only rule checker.

**Not recommended to start now without approval:** computed depth for reports (proposal Phase 2); visitor-visible inspect whispers (proposal Phase 5).

**Non-goals remain:** landscape entrance redesign; new Territories/Threads/concepts; inferred relations; Void→journey changes.

---

### M8 — Merge Sprint 01 mechanical branches · **Ready**

After Chelsea/integration review: merge `sprint01/engineering-integrity` and `sprint01/content-integrity` (and optionally architecture docs branch) into the chosen integration line. No push/deploy unless asked.

---

### M9 — Living Sanctuary production adoption · **Blocked** (human review)

**Branch:** `feature/living-sanctuary-sprint02` (preferred candidate per A13).  
**Goal:** Creative approval of Sprint 04 preview; decide production / primary-line merge (O11); approve territory plates (O14).  
**Agent may do after decision:** merge, flag, or park; do not push/deploy without ask.

---

### M10 — Living Sanctuary Sprint 03 continuity · **Done**

**Evidence:** `docs/references/sprint-03/SPRINT_03_REPORT.md`; click-through 56/56.

---

### M11 — Living Sanctuary Sprint 04 Completion · **Done** (local preferred-candidate branch)

**Evidence:** `docs/references/sprint-04/SPRINT_04_REPORT.md`; click-through 36/36; circulation + threads tests.  
**Includes:** Sanctuary chrome on Shelves/Writing/charts/Obs reading/Threads; `/threads` canonical; five territory media plates (4 exploratory).  
**Not included:** production push; residual rooms (O12); Pathway slug restore (O13); plate acceptance (O14).

---

### M12 — Sprint 04.1 Feature Recovery / Continuity · **Done** (production)

**Evidence:** deployed `f638d77`; report `docs/references/sprint-04.1/SPRINT_041_REPORT.md`.

---

### M13 — Sprint 05 Discoverability and Living Connections · **Done** (local feature branch)

**Evidence:** `docs/references/sprint-05/SPRINT_05_REPORT.md`; build + 24/24 click-through.  
**Includes:** Models & Instruments; Sanctuary search; question deep links; residual chrome; Thread connectivity; orientation proposals.  
**Not included:** push/deploy; O3 close; author-intro approval.

---

### M14 — Sprint 05.1 Release readiness · **Done** (production)

**Evidence:** production `main` @ `d40ce92`; `docs/references/sprint-05.1/SPRINT_05_1_REPORT.md`; local 32/32 + prod 11/11.  
**Includes:** O3 `same-work` decisions (no aliases); homepage byline + About intro; The Text Sanctuary typography; Visual Maps remains retired.  
**Not included:** aliasing / duplicate-route migration.

---

### M15 — Sprint 07.1 Editorial implementation · **Done** (production `671ffaf`)

**Evidence:** `docs/references/sprint-07/SPRINT_07_1.md`. Continues `feature/living-terrain-editorial-sprint07` from `8a0ff9e`.  
**Includes:** Approved homepage rotation, Observatory archive and organization, Substack-primary CTAs for e66 and e92, The Text copy, Celestial Terrain recorded as next priority (not built).  
**Not included:** aliases; external republication; Celestial Terrain or Living Body build. Visual Maps stay retired.

---

### M16 — Sprint 07.2 Living Observatory · **Done** (production `671ffaf`)

**Evidence:** `docs/references/sprint-07/SPRINT_07_2.md`. Continues from checkpoint `e9468e9`.  
**Includes:** Compact Observatory studio; Text passage library; layered manuscript study.  
**Not included:** Atlas, homepage, Shelves, or Writing redesign; Celestial Terrain.

---

### M17 — Sprint 07.3 Scholarly Sanctuary · **Done** (production `671ffaf`)

**Evidence:** `docs/references/sprint-07/SPRINT_07_3.md`. Continues from checkpoint `969a403`.  
**Includes:** Instrument folio, journal credit, Text study image, passage catalogue, manuscript reading refinements.  
**Not included:** Forming-investigation status changes; concept graph; Celestial Terrain. The four forming records stay internal (A30) and are withheld from public discovery.

---

### M18 — Sprint 08 Celestial Terrain · **Done** (production 2026-12-10)

**Evidence:** `docs/references/sprint-08/SPRINT_08_3.md`. Release `5916b93`. Deployment `dpl_Bzwc5bKFRgk3fFK5dfGJXGTaaB9F`. Rollback `checkpoint/pre-sprint-08-prod` (`b8d6f7b`). Instrument checkpoint `51e9de8`. Slice rollback `5131f96`.  
**Includes:** Instrument 02 on the Observatory, calculated sky, engraved plate, observation location and local time, earthly cycles, light-and-darkness investigation, and studies of the Sun, the Moon, Jupiter, and Saturn. The opening date is the observatory’s current civil day.  
**Not included:** Observed Life entries, Visual Maps restore, Atlas redesign, Sprint 09.

---

### M19 — Sprint 09.0 Living Research Architecture · **Done** (approved 2026-12-11, not production)

**Evidence:** `docs/references/sprint-09/SPRINT_09_0.md` on `feature/living-research-sprint09`, from production `5a78021`. Decision A32.  
**Includes:** The audit, the handoff packet, and the approved resolutions: the Research Institute workspace, a Git boundary for private and withheld research, cross-instrument contradictions that keep each evidence language, and Living Body remaining closed.  
**Not included:** Public pages, new canonical relations, a dashboard, Visual Maps, a Living Body merge, planetary studies, production.

---

### M20 — Sprint 09.1 research handoff · **Ready for review**

**Evidence:** `docs/references/sprint-09/SPRINT_09_1.md` and `HANDOFF_TEMPLATE.md` on `feature/living-research-sprint09`, after checkpoint `e9a4ddd`.  
**Includes:** A portable blank template, a synthetic revision that keeps its earlier decline, and the transfer steps a person follows before any public file changes.  
**Not included:** Imported research, automated publishing, a database or dashboard, interface changes, production.

---

### M21 — Sprint 09.2 first public research wording · **Done** (production 2026-12-15)

**Evidence:** `docs/references/sprint-09/SPRINT_09_2.md`. Release `4c805f9`. Deployment `dpl_2rZpNLTpZGCbusgAfMK3f2R1XJbY`. Rollback `checkpoint/pre-sprint-09.2-prod` (`b1f26a3`). Reviewed checkpoint `4b2b3eb`. Study commit `84d5a44`.  
**Includes:** The approved Colorado winter-light sentence inside the existing circadian disclosure, classified as emerging research, with the study’s limitations and citation.  
**Not included:** Canonical objects or relations, Atlas changes, the private handoff, Sprint 09.3.

---

## Recommended sequence

1. Keep Phase 2.3 landscape as the live Atlas entrance.  
2. Merge Sprint 01 mechanical fixes (M8) when ready.  
3. In parallel (non-visual): Cohesion 3B human decisions (M3); optionally approve Atlas guardrails (M7).  
4. Supply custom dimensional artwork into prepared folders (M1) when available — not a blocker for M3/M7/M8.  
5. Approve an integration brief (M2) before any UI replacement.  
6. Only with approval: remaining Atlas Phase 3 / Shelves / larger redesign (M4+); registry editorial (M5).

---

## Inferred priorities (not ordered mandates)

- Stabilizing Atlas visitor presence while artwork pipeline matures is higher leverage than speculative UI experiments.
- Content integrity + Atlas attachment guardrails unlock safer growth without creative redesign.
- Build-gated spiral/canonical integrity should remain green on every ship-ready change.

---

## Unresolved

- Exact asset pipeline for dimensional art (file naming, responsive crops, motion stills vs video).  
- Whether dimensional work ships behind a flag, a branch preview only, or replaces landscape after approval.  
- Scheduling of Observatory creative work relative to Atlas.  
- Whether to refresh canon prose counts (O7) as a mechanical docs edit.  
