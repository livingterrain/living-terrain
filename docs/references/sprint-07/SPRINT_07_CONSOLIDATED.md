# Sprint 07 — Editorial and Intellectual Cohesion

**Consolidated report**  
**Date:** 2026-12-07  
**Branch:** `feature/living-terrain-editorial-sprint07` (from production `main` @ `c7d9590`)  
**Living Body checkpoint:** tag `checkpoint/living-body-sprint06.1-7e72948` → `7e72948` (preserved; not merged; not deployed)  
**Push / deploy:** none

---

## Preparation (completed)

| Step | Result |
|---|---|
| Creative Reference Library | Consulted (`REFERENCE_INDEX`, Intellectual Foundations, Experience Principles) |
| Canon / decisions / state | Rooms, types, Thread disambiguation, Sanctuary preserve, Visual Maps retired |
| Living Body checkpoint | Local git tag at `7e72948` — code, artwork, research, interaction engine intact on `feature/living-body-sprint06.1` |
| Sprint branch | Created from latest verified production `main` |

**Preserved:** Sanctuary, five root Territories, four rooms, living journeys, instruments, typography.

---

## Workstream index

| WS | Document |
|---|---|
| A · Homepage & Observatory | `WS_A_HOMEPAGE_OBSERVATORY.md` |
| B · Editorial organization | `WS_B_EDITORIAL_ORGANIZATION.md` |
| C · Publication reconciliation | `WS_C_PUBLICATION_RECONCILIATION.md` + `publication-reconciliation.json` |
| D · The Text | `WS_D_THE_TEXT.md` |
| D · Celestial Terrain brief | `WS_D_CELESTIAL_TERRAIN_BRIEF.md` |

---

## Completed work (no further approval required to keep)

1. **Checkpoint + branch** as above.  
2. **Audits and proposals** across A–D written under `docs/references/sprint-07/`.  
3. **Maintenance (unambiguous):** Homepage “Currently Investigating” now loads from `data/editorial/featured-investigations.json` via `lib/editorial/featured-investigations.ts` — **visitor questions unchanged**; enables future edits without rewriting the component.  
4. **Publication inventory JSON** for Medium-only queue and verified same-work pairs (no aliases applied).  
5. **Regression:** `tsc --noEmit` and `npm run lint` on implementation touchpoints.

---

## Proposed homepage content (approval required)

See WS A for full before/after. Summary:

- Optional lede revision toward “reality through relationship.”  
- Rotate featured questions from recent Substack titles (Intelligence / Constraint / Feedback) while keeping Relationship visible.  
- Soften “Open” status while Observatory live notebooks remain empty.

---

## Current investigations — recommended set (approval required)

| Candidate | Grounding (Verified Substack title) | Thread |
|---|---|---|
| Recognition / living mind | *The Evolution of What We Recognize as Intelligence* (2026-12-07) | `intelligence` |
| Resistance of reality | *The Resistance of Reality* (2026-12-04) | `constraint` |
| Consequences vs causes | *What If We Are Studying the Consequences?* (2026-12-01) | `feedback` |
| Relationship (retain or rewrite) | Existing homepage question / First Principles center | `relationship` |

---

## Placeholder inventory (highlights)

| Item | Class |
|---|---|
| `INVESTIGATIONS = []` while homepage says Open | Active gap |
| Growing ideas (thin seeds) | Developing |
| Dissolved investigation shells | Historical |
| Visual Maps public retirement | Archived pathway |
| Medium-only essays without Substack | Republication queue |

---

## Publication reconciliation (highlights)

| Finding | Action proposed |
|---|---|
| 2 O3 `same-work` pairs (Signal; Chronic Illness) | Prefer Substack reader-facing; keep Medium history; **no aliases yet** |
| *The Ancient Purpose of Looking Up* | **High-priority Substack republication** — absent from registry |
| ~72 other Medium inventory rows | Queue; many need human same-work review (titles diverge) |

---

## The Text — copy for approval (not implemented)

**Question:** What survives translation? → **What lies beneath the words we inherit?**  
Full draft intro in `WS_D_THE_TEXT.md`.

---

## Celestial Terrain — brief only

Conceptual instrument connecting astronomy, historical astrology-as-language, ancient cosmology, season/orientation, scriptural sky — with hard epistemic separation. **Not built.** See `WS_D_CELESTIAL_TERRAIN_BRIEF.md`.

---

## Recommended content relationships (proposals only)

- Looking Up ↔ logos/participation ↔ future Celestial Terrain  
- Recent intelligence/constraint/feedback essays ↔ homepage features  
- O3 same-work pairs ↔ Substack-primary CTAs  
- Do not force registry-only posts into Territories

---

## Decisions requiring Chelsea’s approval

1. Homepage lede + featured investigation rotation/wording  
2. Observatory positioning while live notebooks are empty  
3. Substack republication of *Looking Up* (+ Medium-only queue order)  
4. Reader-facing Substack preference for O3 pairs (still no silent aliases)  
5. The Text question + intro adoption  
6. Celestial Terrain priority, home room, and Visual Maps restore vs migrate  
7. Any new Thread/Territory bonds beyond existing authored data  
8. Whether/when to merge Living Body checkpoint into production line

---

## Explicit non-actions

- No push, no deploy  
- No invented research attributed to Chelsea  
- No Celestial Terrain build  
- No The Text copy shipped  
- No alias file changes / no record deletions  
- Sanctuary / journeys / rooms / typography untouched aside from data-backed homepage loader
