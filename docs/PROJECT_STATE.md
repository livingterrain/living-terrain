# Living Terrain — Project State

**Last updated:** 2026-12-07  
**Discipline:** Prefer **Verified**. Mark **Inferred** and **Unresolved** explicitly.

---

## Verified — git / branch

| Item | Value |
|---|---|
| Checkpoint commit | `e7cc4dc14f990cdcc4fcb2ff4830883746b4675f` |
| Checkpoint message | Establish botanical visual identity and living Atlas foundation |
| Parent | `40a4a42` (self-hosted fonts for Vercel builds) |
| Experimental branch | `feature/atlas-dimensional-environment` (created from `e7cc4dc`) |
| Checkpoint also on | `feature/living-observatory-homepage` (was ahead of origin by 1 at commit time; push status may change) |
| Stack | Next.js 15 App Router, React 19, Turbopack local dev on `127.0.0.1:3001` |

---

## Verified — rooms & major surfaces

| Room | Route | Notes |
|---|---|---|
| Constellation | `/` | Homepage / threshold world (`.lt-v2`); not rewritten by Phase 2 room CSS |
| Atlas | `/atlas` | Entrance via `TheVoid` landscape mode; charts at `/atlas/charts`; maps at `/atlas/[slug]` |
| Shelves | `/inquiry` | Ongoing inquiry |
| Observatory | `/observatory` | Hub + nested routes (growing, observations, the-text, cinematic, etc.) |
| Evolutionary Spiral | `/evolutionary-spiral` | Separate instrument; build-gated tests |

Other notable routes (non-exhaustive): `/essays`, `/threads/[threadId]`, `/themes/[slug]`, `/chambers/[slug]`, `/questions`, `/field-notes`, `/visual-maps`, `/join`.

---

## Verified — Atlas architecture (data)

- Five root territories in `lib/atlas/architecture.ts` (`r1`–`r5`).
- Atlas 2.0 types: Territory · Thread · Artifact · Investigation (`docs/atlas-2.0-phase-0.md`, `lib/atlas/model.ts`).
- Journeys / living questions via Atlas V1 layer (`lib/atlas-v1/`, `components/atlas-v1/`).
- Thread vocabulary: `lib/threads/vocabulary.ts`; assignments in publication data.
- Terminology freeze: Thread / Trail / Strand / Pathway (canon rule).

---

## Verified — Phase 2 visual foundation (`e7cc4dc`)

Included in the checkpoint commit (24 files), notably:

- `app/phase-2-rooms.css` — Observatory + Atlas botanical retints  
- Atlas fonts + `app/(site)/atlas/layout.tsx` + `atlas-typography.css`  
- `atlas-entrance.css`, `atlas-landscape.css`  
- `components/void/TheVoid.tsx` — **landscape** entrance  
- `public/images/atlas/living-field.png` / `.webp`  
- Supporting chrome/token touches (`orientation.css`, `v2-foundation.css`, Header, RoomAtmosphere, AtlasV1)

**Human status:** Phase 2.3 recovery visually verified as a **working checkpoint**, not declared the forever-final Atlas design.

**Rejected:** Phase 2.4 geometric dimensional placeholder (removed; not in `e7cc4dc`).

---

## Verified — experimental prep (dimensional branch)

On `feature/atlas-dimensional-environment` only (local dirs; empty):

```
public/images/atlas/dimensional/
  environment/
  territories/
```

No dimensional UI implementation in source. Landscape presentation unchanged.

---

## Verified — quality gates

From `package.json`:

- `npm run build` runs `verify-canonical` + `test-evolutionary-spiral` + `next build`
- Additional scripts exist for publication integrity, threads, Atlas journey editorial, Substack sync, etc.

---

## Verified — corpus model (canon snapshot as of 2026-10-01 notes)

From atlas canon / cohesion notes (re-verify with scripts before relying on counts):

- Atlas essay records: 120 (hand-authored)  
- Publication registry + unclaimed posts → rendered corpus historically noted as 169 = 120 + 49  
- Registry-only essays render but do not imply Atlas membership  

---

## Inferred

- `feature/living-observatory-homepage` remains the likely integration branch for Phase 2 visual work until dimensional work is approved and merged.
- Empty dimensional folders will need `.gitkeep` or real assets before git tracks them.

---

## Unresolved / watch

- Push/deploy status of `e7cc4dc` to origin/production (do not assume).  
- Two publication identity pairs awaiting human decision (Cohesion 3B).  
- Custom dimensional artwork not yet supplied.  
- Whether/when landscape is superseded.
