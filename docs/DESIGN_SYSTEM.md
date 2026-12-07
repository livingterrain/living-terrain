# Living Terrain — Design System (as implemented)

**Status:** Describes **verified** visual identity in code as of checkpoint `e7cc4dc` (2026-12-01), plus notes on experimental prep.  
**Last updated:** 2026-12-07  
**Does not:** Invent new tokens, fonts, or room treatments.

---

## Verified palette (CSS variables)

Defined in `app/v2-foundation.css`:

| Token | Value | Role |
|---|---|---|
| `--lt-charcoal-green` | `#101715` | Deep ground / room wash |
| `--lt-forest` | `#24382e` | Mid botanical depth |
| `--lt-moss` | `#687b62` | Soft structure / muted body |
| `--lt-brass` | `#ad9471` | Accent, instruments, loci |
| `--lt-ivory` | `#e8e1d1` | Primary warm text |

Phase 2.1 room retints (`app/phase-2-rooms.css`) apply botanical continuity to Observatory hub and Atlas presentation without rewriting homepage (`.lt-v2`) or Evolutionary Spiral.

---

## Verified typography

### Site-wide (self-hosted OFL)

Loaders: `app/fonts/load.ts`. Families include Inter, Source Serif 4, Noto Serif (+ Greek/Hebrew), plus Atlas-scoped faces. See `app/fonts/README.md`.

### Atlas-scoped (Phase 2.2+)

Loaded only under `/atlas*` via `app/(site)/atlas/layout.tsx`:

| Family | Typical use in Atlas entrance |
|---|---|
| Cormorant Garamond | Display / territory titles / Root Territories heading |
| Cinzel | Cartographic meta (available; landscape entrance favors Cormorant for titles) |
| EB Garamond | Reading / territory descriptions (often italic) |

Styles: `components/atlas-v1/atlas-typography.css`.

---

## Verified Atlas entrance (Phase 2.3 — accepted checkpoint)

**Human visual verification:** recovered Phase 2.3 landscape accepted as working checkpoint (not declared final forever).

| Element | Location |
|---|---|
| Entrance composition | `components/void/TheVoid.tsx` with `atlas-field-map--landscape` |
| Landscape CSS | `components/atlas-v1/atlas-landscape.css` |
| Spatial entrance fallback CSS | `components/atlas-v1/atlas-entrance.css` (non-landscape spatial field) |
| Artwork | `public/images/atlas/living-field.webp` (+ `.png`); text-free; full-bleed `object-fit: cover` |
| Orientation | Upper-center “Root Territories” + brass compass ornament |
| Territories | Five root territories with left-aligned ivory labels, brass locus markers, subtle SVG strands |
| Interaction | Inspect / attend / open interiors; keyboard + reduced-motion preserved |

**Rejected (do not revive without approval):** Phase 2.4 geometric SVG landform / dimensional placeholder prototype.

---

## Verified Observatory presentation (Phase 2.1 foundation)

Observatory hub uses charcoal-green chamber wash, ivory headings, moss/sage body, brass instrument accents (`app/phase-2-rooms.css`, Observatory components under `components/observatory/`). Do not casually restyle Observatory when working Atlas experiments.

---

## Verified language (visitor UI)

**Use:** map, territory, charted, cartography, plate, artifact, field journal, scout report, enter the territory, thread (essay Threads only), trail (session path), strand (graph edge), pathway (Observatory only).

**Avoid:** volume, publication, library (as room), archive, shelf (for maps), purchase as primary CTA, bookstore patterns; overloaded “thread.”

---

## Experimental (not design-system approved)

| Path | Meaning |
|---|---|
| `public/images/atlas/dimensional/environment/` | Empty drop zone for future custom environment art |
| `public/images/atlas/dimensional/territories/` | Empty drop zone for future territory art |
| Branch `feature/atlas-dimensional-environment` | Experimental; does not change accepted presentation until approved implementation |

---

## Inferred

- Warm ivory on dark botanical grounds and restrained brass detailing are the continuity cues across Atlas + Observatory Phase 2 work.
- Homepage Constellation (`.lt-v2`) remains a separate surface; Phase 2 room CSS intentionally avoids rewriting it.

---

## Unresolved

- Final Atlas visual system after custom dimensional artwork arrives (integration approach, asset specs, motion).
- Whether Cinzel remains part of Atlas visitor chrome long-term or stays available for cartographic meta only.
- Cross-room type scale / spacing tokens beyond what currently exists in CSS (no single published type scale doc yet).
