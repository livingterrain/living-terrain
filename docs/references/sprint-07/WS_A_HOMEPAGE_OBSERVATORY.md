# Sprint 07 · Workstream A — Homepage & Observatory

**Branch:** `feature/living-terrain-editorial-sprint07` @ production `main` (`c7d9590`)  
**Date:** 2026-12-07  
**Labels:** Verified · Inferred · Unresolved

---

## Inventory of current surfaces (Verified)

| Surface | Route / component | Role |
|---|---|---|
| Sanctuary homepage | `/` · `components/sanctuary/SanctuaryHome.tsx` | Attend — title, lede, byline, room CTAs, Substack whisper |
| Currently Investigating | homepage lower · `components/home/CurrentlyInvestigating.tsx` | Three hardcoded Thread questions (now data-backed; same copy) |
| Observatory entrance | `/observatory` · `SanctuaryObservatory.tsx` | Witness — pathways + hub bench |
| Growing ideas | `/observatory/growing` · `lib/observatory/growing-ideas-data.ts` | Four seed/sprout/blooming ideas |
| Live investigations | `lib/observatory/investigations.ts` | `INVESTIGATIONS = []` — none live |
| Dissolved investigations | same file · `DISSOLVED_INVESTIGATIONS` | Historical shells (barriers, sleep, fragility, etc.) |
| Observations | `/observatory/observations` · visitor store | Field notes visitors / bundled observations |
| Threads | `/threads` (Observatory pathway redirects) | Ten essay Threads |
| The Text | `/observatory/the-text` | Instrument 01 (see WS D) |
| Hub essays/notes | `ObservatoryHub.tsx` | Lists essays, field notes, threads, growing ideas, concepts |

---

## Placeholder / outdated / repetitive inventory

| Item | Assessment | Label |
|---|---|---|
| Live Observatory notebooks empty while homepage says “Currently Investigating / Open” | Honest emptiness in Observatory vs homepage “Open” status can feel like a placeholder gap | Verified |
| Dissolved investigations retained as URL shells (“Dissolved. Premature.”) | Appropriate as history; not current inquiry — should not be featured as active | Verified |
| Growing ideas (`Architecture of Trust`, `Grammar of Silence`, etc.) | Short seed titles; thin bodies; Theme ids use legacy `th-*` aliases | Verified |
| Homepage questions → Thread landing pages | Real Threads exist; questions are authored but not dated / not tied to recent Substack titles | Verified |
| Observatory lede (“before it becomes a map”) | On-philosophy; not placeholder | Verified |
| Generic “Essays / Field Notes” hub lists | Can repeat Shelves without clarifying Observatory = still forming | Inferred |

---

## Active vs developing vs historical

| Class | What belongs here now | Examples (grounded) |
|---|---|---|
| **Active inquiries** | Questions Chelsea is still publishing into | Recent Substack (Dec 2026): *In Case You Need Me One Day*; *The Evolution of What We Recognize as Intelligence*; *The Resistance of Reality*; *What If We Are Studying the Consequences?* — Verified from `substack-posts.json` |
| **Developing ideas** | Observatory growing seeds / dissolved-but-revivable | Growing ideas list; empty `INVESTIGATIONS` awaiting earned notebooks — Verified |
| **Historical work** | Dissolved investigation shells; older Medium-era Atlas essays | `DISSOLVED_INVESTIGATIONS`; Medium inventory pre-Substack-primary era — Verified |

Homepage three questions map to Threads **Boundary / Intelligence / Relationship** — still coherent with First Principles (Relationship as center) and recent AI/systems writing (**Inferred** fit; not a claim that these are Chelsea’s only live questions).

---

## Recommended current investigations (for approval — do not invent findings)

Grounded in **existing** Substack titles + Threads — proposals only:

1. **Intelligence / technology** — “What still requires a living mind when recognition itself is evolving?” · source: *The Evolution of What We Recognize as Intelligence* (2026-12-07) · Thread `intelligence`
2. **Constraint / reality** — “What does reality refuse to yield?” · source: *The Resistance of Reality* (2026-12-04) · Thread `constraint`
3. **Feedback / consequence** — “What if we are studying consequences rather than causes?” · source: *What If We Are Studying the Consequences?* (2026-12-01) · Thread `feedback`
4. **Relationship / participation** (keep or rotate) — retain a Relationship question so the gravitational center stays visible

**Do not** present these as Chelsea’s certified research conclusions — only as candidate homepage/Observatory features drawn from her published titles.

---

## Proposed revised copy (before → after) — approval required

### Homepage lede

| Before (Verified live) | After (proposal) |
|---|---|
| “A place to study the living world — its patterns, relations, and flourishing across terrain and time.” | “A living intellectual environment for studying reality through relationship — across body, time, meaning, and the patterns that hold.” |

### Currently Investigating heading / status

| Before | After (proposal) |
|---|---|
| “Currently Investigating” + “Open” | “Open questions” + status drawn from JSON (`active` / omit “Open” if empty) |
| Three static Thread questions | Rotate from `data/editorial/featured-investigations.json` using recent Substack-grounded questions (above) once Chelsea approves wording |

### Observatory lede

| Before | After (proposal) |
|---|---|
| “Ideas and investigations still forming — research as it exists before it becomes a map.” | Keep nearly as-is; optional whisper: “Some doors open into notebooks. Others are still seeds.” |

---

## Sustainable update mechanism (partially implemented)

**Proposal (accepted as maintenance scaffolding):**

1. Authored JSON: `data/editorial/featured-investigations.json`
2. Loader: `lib/editorial/featured-investigations.ts`
3. Homepage reads loader — **visitor copy unchanged** in this sprint

**Recommended next (approval):** Chelsea edits JSON (or a future quiet admin) to set `items[]`; optional `status: historical` hides from homepage without deleting; Observatory growing ideas could later share the same pattern.

---

## Decisions requiring Chelsea’s approval

1. Replace or rotate the three homepage questions using recent Substack-grounded wording?
2. Soften or rename “Currently Investigating / Open” while Observatory live notebooks remain empty?
3. Promote any Growing Idea to a live Investigation notebook (requires real observations — architecture already requires this)?
4. Homepage lede revision?
