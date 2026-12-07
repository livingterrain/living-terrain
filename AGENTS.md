# Living Terrain — Agent Operating Manual

**Purpose:** Persistent instructions for autonomous agents working in this repository.  
**Last updated:** 2026-12-07  
**Checkpoint commit:** `e7cc4dc` — *Establish botanical visual identity and living Atlas foundation*  
**Creative Reference Library:** `docs/references/` (required consultation before creative / architectural / editorial work)

This file does not redefine Living Terrain’s philosophy. Philosophy and world canon already exist. Agents **implement** the world; they do not invent it.

---

## Authority stack (read in this order)

| Priority | Source | Role |
|---|---|---|
| 1 | Human approval in the current conversation | Overrides plans; required for creative/architectural gates |
| 2 | `.cursor/rules/living-terrain-philosophy.mdc` | Design philosophy (always applied) |
| 3 | `.cursor/rules/living-terrain-atlas-canon.mdc` | World rooms, Atlas types, terminology freeze |
| 4 | `.cursor/rules/atlas-journey-protected.mdc` | Protected Atlas journey interaction |
| 5 | `.cursor/rules/substack-essay-import.mdc` | Essay import constraints |
| 6 | `docs/references/REFERENCE_INDEX.md` + companion reference docs | Creative Reference Library (catalog of approved / exploratory / rejected / awaiting-review materials) |
| 7 | `docs/PROJECT_STATE.md` | Verified current state |
| 8 | `docs/DECISIONS.md` | Accepted / deferred / open decisions |
| 9 | `docs/ROADMAP.md` | Software milestones |
| 10 | `docs/DESIGN_SYSTEM.md` | Visual identity as implemented |
| 11 | `docs/VISION.md` | Condensed vision pointers (non-normative summary) |
| 12 | `docs/atlas-2.0-phase-0.md`, `ATLAS_CANONICAL_MAP.md`, First Principles / Editorial docs | Deep canon |

If sources conflict, prefer **canon rules + PROJECT_STATE + DECISIONS** over older prose roadmaps. The writing roadmap (`LIVING_TERRAIN_ROADMAP.md`) is **editorial**, not a software feature list.

### Creative Reference Library (mandatory before creative / architectural / editorial work)

Before undertaking **creative**, **architectural**, or **editorial** development, agents **must** consult:

| Doc | When |
|---|---|
| `docs/references/REFERENCE_INDEX.md` | Always — inventory + classifications + missing materials |
| `docs/references/CREATIVE_DIRECTION.md` | Visual identity, Atlas landscape, typography, visitor language |
| `docs/references/INTELLECTUAL_FOUNDATIONS.md` | Philosophy, rooms/types, editorial maps, terminology |
| `docs/references/EXPERIENCE_PRINCIPLES.md` | Design laws, epistemic modes, protected journeys, recognition |

Then open the **canonical asset/doc paths** listed there (do not invent missing preferences). Folder catalogs: `docs/references/visual/{accepted,inspiration,rejected}/` and `docs/references/writing/`.

Routine mechanical fixes (lint, broken sync scripts, type errors) that do not change visitor presentation or canon may proceed without a full library reread, but must still obey hard constraints below.

---

## What Living Terrain is (verified)

- A **living intellectual environment**, not a conventional marketing site.
- Four visitor rooms: Constellation (`/`), Atlas (`/atlas`), Shelves (`/inquiry`), Observatory (`/observatory`).
- Atlas types: Territory · Thread · Artifact · Investigation (see atlas canon).
- Disambiguation required: **Thread** ≠ **Trail** ≠ **Strand** ≠ **Pathway**.

---

## Hard constraints

### Do not without explicit human approval

- Significant **creative** changes (new visual language, replacing accepted Atlas presentation, room redesigns)
- Major **architecture** changes (data model, routing model, Atlas type semantics, journey logic)
- **Destructive** git/history operations (`reset --hard`, force-push, mass delete of content/data)
- **Production deployment** or release promotion
- Beginning remaining Atlas Phase 3 items listed as “requires approval” in canon
- Replacing Phase 2.3 botanical Atlas landscape with dimensional (or any other) entrance
- Inventing relationships, Territories, Threads, or journeys the corpus does not already support
- Centering commerce / bookstore patterns

### Always preserve

- Phase 2.3 botanical Atlas entrance (full-bleed `living-field` landscape composition) until a **human-approved** successor ships
- Observatory foundation and homepage (`.lt-v2`) unless a milestone explicitly includes them
- Authored Atlas journeys, bonds, plates, chambers, essay-threads, redirects
- Protected journey click path (see `atlas-journey-protected.mdc`)

### Branch note

`feature/atlas-dimensional-environment` is an **experimental** branch for receiving custom dimensional artwork. Empty asset folders under `public/images/atlas/dimensional/` are preparation only. They are **not** permission to replace the accepted Phase 2.3 landscape.

---

## Autonomous milestone workflow

When a human approves a milestone (or points to a ROADMAP item as approved):

1. **Orient** — Read PROJECT_STATE, DECISIONS, relevant canon; for creative/architectural/editorial work also consult `docs/references/` (see Creative Reference Library above); confirm branch and HEAD.
2. **Scope** — Restate verified goals, out-of-scope items, and approval gates. Stop if creative/architectural ambiguity remains.
3. **Implement** — Complete the approved milestone end-to-end in-repo. Prefer small, coherent commits only when the human asks for commits.
4. **Verify** — Run the checks that match the change:
   - Always when touching app code: `npx tsc --noEmit`, `npm run lint`
   - Before claiming ship-ready: `npm run build` (includes canonical + Evolutionary Spiral gates)
   - Atlas journey editorial: `npm run test:atlas-journey-editorial` when journeys/evidence change
   - Spiral: `npm run test:evolutionary-spiral` when spiral data/UI changes
   - Manual or browser review for visitor-facing visual work
5. **Repair** — Fix failures discovered in verification without waiting for a prompt, unless the fix requires a creative/architectural decision.
6. **Document** — Update `docs/PROJECT_STATE.md` and `docs/DECISIONS.md` when state or decisions change. Update ROADMAP status when a milestone completes or blocks.
7. **Report** — Summarize what changed, how it was verified, residual risks, and what still needs human approval.

Agents should **not** idle mid-milestone waiting for confirmation of routine implementation steps already covered by an approved scope.

---

## Human approval gates (mandatory stop)

Stop and ask before continuing when any of the following appear:

| Gate | Examples |
|---|---|
| Creative | New Atlas visual system; dimensional art integration replacing landscape; Observatory redesign; new motion language |
| Architectural | Atlas type changes; journey engine rewrite; route/room model changes; ConnectionKind identifier rename |
| Destructive | Force-push, hard reset, deleting corpus/registry data, rewriting history |
| Production | Deploy, promote production, irreversible publish |
| Canon invention | New Territories/Threads/relationships not grounded in existing authored data |
| Ambiguity | Two plausible designs; missing artwork; conflicting docs |

---

## Evidence discipline

In reports and docs, label claims:

- **Verified** — observed in repo, commit, test output, or explicit human decision
- **Inferred** — reasonable reading of existing docs/code; not yet confirmed by human
- **Unresolved** — requires human decision; do not invent an answer

Do not invent philosophical or design requirements.

---

## Local preview

- Dev: `npm run dev` → `http://127.0.0.1:3001`
- Production-mode local: `npm run build` then `npm run start` → port 3001

---

## Related paths

| Path | Notes |
|---|---|
| `docs/references/` | Creative Reference Library (index + direction + foundations + experience) |
| `components/void/TheVoid.tsx` | Atlas entrance (Phase 2.3 landscape) |
| `components/atlas-v1/` | Atlas UI, journeys, landscape/entrance/typography CSS |
| `lib/atlas/`, `lib/atlas-v1/` | Atlas data + journey layer |
| `lib/observatory/` | Observatory domain |
| `public/images/atlas/living-field.*` | Accepted botanical Atlas artwork |
| `public/images/atlas/dimensional/` | Experimental asset drop zone (empty until custom art arrives) |
