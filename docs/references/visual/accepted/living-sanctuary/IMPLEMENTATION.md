# Living Sanctuary — Sprint 02 implementation notes

**Branch:** `feature/living-sanctuary-sprint02`  
**Status:** Experimental prototype for review (not production; not pushed)  
**Preserved separately:** Phase 2.3 landscape + prior constellation homepage remain on `feature/atlas-dimensional-environment` / `e7cc4dc`.

## Surfaces

| Route | Component | Artwork |
|---|---|---|
| `/` | `SanctuaryHome` | `public/images/sanctuary/sanctuary-home-cloister.webp` |
| `/observatory` | `SanctuaryObservatory` | `sanctuary-observatory-study.webp` |
| `/atlas` | `SanctuaryAtlas` courtyard | `sanctuary-atlas-courtyard.webp` |
| Atlas → Living Systems | `SanctuaryLivingSystems` | garden + botanical ornaments |
| Atlas journeys | existing `AtlasV1` handoff | protected journey engine unchanged |

## Design system

- Tokens + layout: `app/sanctuary.css`
- Font shell: `SanctuaryShell` applies next/font CSS variables (`--font-cormorant-garamond`, `--font-eb-garamond`, `--font-cinzel`) so stacks resolve; without it, undefined vars invalidate `font-family` and Inter wins
- Display: Cormorant Garamond · Editorial/body: EB Garamond · Institutional labels: Cinzel
- Nav: `SanctuaryNav` — native links; illustrative reference labels mapped to real rooms (`/inquiry` = The Shelves)

## Sprint 02.1 fidelity notes

- Fixed font inheritance; browser-verified computed families (Cormorant / EB Garamond / Cinzel)
- Olive undertones + CSS surface grain on panels; parchment editorial column on Living Systems
- Atlas veil lightened; territory titles pathway-aligned; entrance whispers SR-only (titles match reference)

## Constraints honored

No WebGL / 3D engines; no particles / scroll hijack / cinematic loaders; optimized WebP plates; keyboard focus styles; `prefers-reduced-motion` disables transitions; overflow-x clipped on sanctuary root.

## Screenshots

`screenshots/` — desktop + mobile for home, observatory, atlas entrance, living systems; plus WebKit (`safari-*-desktop.png`) smoke captures.
