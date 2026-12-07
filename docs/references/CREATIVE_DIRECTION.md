# Creative Direction — Living Terrain

**Role:** Catalog of **verified** creative direction for agents.  
**Not:** A new brand bible. Does not invent preferences.  
**Last updated:** 2026-12-07  
**Normative companions:** `docs/DESIGN_SYSTEM.md`, `.cursor/rules/living-terrain-philosophy.mdc`, `docs/DECISIONS.md` (A7–A9, R1)

Classification used here: **approved** · **exploratory** · **rejected** · **awaiting review**

---

## Approved — what agents must preserve

### Botanical visual identity (Phase 2.0–2.3)

**Status:** approved (checkpoint `e7cc4dc`; human visual verification of Phase 2.3 recovery)  
**Sources:** `docs/DESIGN_SYSTEM.md`, `app/v2-foundation.css`, `app/phase-2-rooms.css`

| Preserve | Detail |
|---|---|
| Palette | `--lt-charcoal-green` `#101715`, `--lt-forest` `#24382e`, `--lt-moss` `#687b62`, `--lt-brass` `#ad9471`, `--lt-ivory` `#e8e1d1` |
| Continuity | Warm ivory on dark botanical grounds; restrained brass as accent (instruments, loci) |
| Scope | Phase 2.1 retints Observatory + Atlas rooms; homepage (`.lt-v2`) and Evolutionary Spiral are intentionally not rewritten by `phase-2-rooms.css` |

**Communicates:** One botanical world across Atlas and Observatory — quiet, earthen, instrument-like — not a marketing skin.

### Phase 2.3 Atlas landscape entrance

**Status:** approved working checkpoint (not declared eternal final)  
**Sources:** `components/void/TheVoid.tsx` (`atlas-field-map--landscape`), `components/atlas-v1/atlas-landscape.css`, `public/images/atlas/living-field.webp` (+ `.png`)

| Preserve | Detail |
|---|---|
| Artwork | Text-free full-bleed botanical field; `object-fit: cover` |
| Composition | Upper-center “Root Territories” + brass compass; five left-aligned ivory territory labels; brass loci; subtle strands |
| Interaction | Inspect / attend / open; keyboard + reduced-motion |

**Communicates:** Enter a living cartographic field — relationships among territories — not a dashboard of cards.

**Do not:** Replace with dimensional/SVG landform systems without human-approved successor (DECISIONS A7, R1).

### Atlas typography (Phase 2.2+)

**Status:** approved for `/atlas*`  
**Sources:** `app/(site)/atlas/layout.tsx`, `components/atlas-v1/atlas-typography.css`, `app/fonts/`

| Family | Role (verified) |
|---|---|
| Cormorant Garamond | Display / territory titles / Root Territories heading |
| Cinzel | Cartographic meta (available; landscape favors Cormorant for titles) |
| EB Garamond | Reading / territory descriptions (often italic) |

**Unresolved (do not invent):** Whether Cinzel stays long-term in visitor chrome (`DESIGN_SYSTEM` Unresolved).

### Observatory foundation (Phase 2.1 + existing surfaces)

**Status:** approved foundation; further creative redesign needs brief  
**Sources:** `app/phase-2-rooms.css`, `components/observatory/`, DECISIONS O5

Preserve charcoal-green chamber wash, ivory headings, moss/sage body, brass instrument accents. Do not casually restyle Observatory while experimenting on Atlas.

### Visitor language

**Status:** approved (atlas canon)  
**Use:** map, territory, charted, cartography, plate, artifact, field journal, scout report, enter the territory, thread (essay Threads only), trail, strand, pathway (Observatory only).  
**Avoid:** volume, publication, library (as room), archive, shelf (for maps), purchase as primary CTA, bookstore patterns; overloaded “thread.”

---

## Exploratory — may inform; must not replace approved presentation

| Item | Path / note | Classification |
|---|---|---|
| Dimensional asset drop zones | `public/images/atlas/dimensional/{environment,territories}/` (empty) | exploratory prep |
| Branch `feature/atlas-dimensional-environment` | Prep only; no UI swap permission | exploratory |
| Observatory Institute art-direction set | `public/observatory/institute/art-direction/` + guides | exploratory / Observatory-specific DNA (see visual catalog) |
| Observatory cinematic plates/layers | `public/observatory/cinematic/` | exploratory production assets for Observatory journeys |
| Home nocturnal prototype | `public/prototype/home-nocturnal/` — README: preview-only, not final brand | exploratory |

---

## Rejected — do not revive without explicit approval

| Item | Evidence | Why |
|---|---|---|
| Phase 2.4 geometric / SVG landform dimensional placeholder | DECISIONS R1; removed before `e7cc4dc`; off-repo backup under `Projects/_backups/living-terrain-phase-2-4-pre-recovery-*` | Human rejection: visual regression vs botanical artistic direction |

---

## Awaiting review

| Item | Note |
|---|---|
| Final Atlas visual system after custom dimensional art | O1 / O2 in DECISIONS; assets not yet supplied |
| Cross-room type scale / spacing token bible | Not published beyond existing CSS (`DESIGN_SYSTEM` Unresolved) |
| Whether homepage nocturnal prototype informs production Home | Prototype README forbids treating as final |

---

## Agent rules (creative work)

1. Consult this file + `REFERENCE_INDEX.md` before creative changes.  
2. Prefer preserving approved surfaces over inventing new visual languages.  
3. Stop at human approval gates (AGENTS.md) when replacing landscape, restyling rooms, or adopting exploratory art site-wide.  
4. Do not invent “Living Terrain would prefer…” claims absent from listed sources.
