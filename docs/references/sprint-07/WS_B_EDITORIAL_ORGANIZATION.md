# Sprint 07 · Workstream B — Editorial organization

**Branch:** `feature/living-terrain-editorial-sprint07`  
**Date:** 2026-12-07  
**Labels:** Verified · Inferred · Unresolved

---

## Corpus relationship inventory (Verified)

| Layer | Count / shape | Canonical path |
|---|---|---|
| Essay Threads | 10 | `lib/threads/vocabulary.ts` |
| Thread assignments | 133 slugs | `data/publications/essay-threads.json` |
| Substack registry | 112 posts (generated 2026-12-07) | `data/publications/substack-posts.json` |
| Medium inventory (Sprint 04.1) | 74 rows | `docs/references/sprint-04.1/essay-inventory.md` |
| Identity decisions | 2 recorded `same-work` pairs; pending empty | `data/publications/identity-decisions.json` |
| Root Territories | 5 | Atlas architecture / canon |
| Growing ideas | 4 | `lib/observatory/growing-ideas-data.ts` |
| Live Observatory investigations | 0 | `lib/observatory/investigations.ts` |
| Dissolved investigations | retained shells | same |
| Visual Maps (astrology) | archived/public-retired | Sprint 04.1 archive note |
| Charted Atlas maps / books | preserved as Artifacts | `/atlas`, books routes |

Canon reminder: **Territory ≠ Thread**; **Thread ≠ Trail ≠ Strand ≠ Pathway**. Publication ≠ Atlas membership.

---

## Orphans / weak connections / repetition

| Finding | Label | Notes |
|---|---|---|
| ~74 essay-thread slugs not present in Substack registry | Verified | Includes *Looking Up*, *Constraint Is Not the Opposite of Freedom*, many Medium-era Atlas essays — site may still render them as essays without Substack canonical |
| Homepage “Open” investigations vs empty live Observatory notebooks | Verified | Epistemic mismatch for visitors |
| Growing ideas use legacy Theme ids (`th-relationship`, etc.) | Verified | Theme→Thread continuation policy keeps Themes; risk of visitor confusion if Themes read as Threads |
| Dissolved investigations still routable | Verified | OK as history; weak if linked from “still forming” surfaces |
| Shelves essays vs Observatory hub essay lists | Inferred | Possible repetition of “finished writing” in a room meant for forming work |
| Visual Maps retired while celestial/astrology essays remain | Verified | Creates orphaned symbolic-sky pathway until Celestial Terrain or restore |
| Cohesion rule: only authored relationships | Verified | Do not auto-bond registry-only posts into Territories |

---

## Recommended authored relationships (proposals only)

Do **not** invent bonds. Candidates grounded in existing Thread assignments + titles:

| From | Toward | Why (Inferred from metadata) | Needs Chelsea |
|---|---|---|---|
| *The Ancient Purpose of Looking Up* | Thread `logos` / `participation` (already assigned); future Celestial Terrain | Sky / orientation / inherited cosmic language | Confirm celestial instrument priority |
| *The Christ Story Moves Like the Cosmos* | Thread `logos`; The Text / scriptural sky brief | Scriptural–cosmic pattern language | Keep symbolic vs astronomical distinct |
| *The Evolution of What We Recognize as Intelligence* | Thread `intelligence`; homepage feature candidate | Current Substack | Approve feature copy |
| *The Resistance of Reality* | Thread `constraint` | Current Substack | Approve feature copy |
| Medium↔Substack same-work pairs (Signal, Chronic Illness) | Prefer Substack reader link; keep Medium history | O3 verified | Aliases still require approval (unchanged) |

---

## Hold unpublished / undeveloped

| Section | Recommendation | Label |
|---|---|---|
| Live Observatory investigation notebooks | Keep empty until observations earn one (code already enforces rarity) | Verified |
| Growing seeds without bodies | Keep as seeds; do not promote to maps/essays | Verified |
| Visual Maps public restore | Hold until intentional return or Celestial Terrain absorbs symbolic sky | Verified (policy) |
| Dimensional Atlas artwork | Exploratory only — not editorial content | Verified |
| Living Body prototype | Preserved on checkpoint branch — not on this production branch; do not merge without approval | Verified |

---

## Epistemic-mode hygiene

Preserve distinctions already in canon / instruments:

| Mode | Where |
|---|---|
| Established evidence / cited mechanism | The Text claims; Living Body epistemic kinds (on Living Body branch) |
| Hypothesis | Marked openly; never as fact |
| Personal observation | Visitor observations / field notes |
| Traditional / symbolic interpretation | Astrology, scriptural pattern language — **not** astronomy |

**Recommendation:** Any new homepage/Observatory feature copy should name the mode lightly (“open question”, “still forming”, “published essay”) so finished Shelves writing is not confused with forming Observatory work.

---

## Decisions requiring Chelsea’s approval

1. Which Medium-era Atlas essays should enter a Substack republication queue vs remain historical site-only?
2. Should Observatory hub de-emphasize finished essays in favor of growing ideas + The Text + Threads?
3. Approve any new Thread assignments or Territory evidence links (none applied here)?
4. Restore Visual Maps vs fold symbolic sky into a future Celestial Terrain instrument?
