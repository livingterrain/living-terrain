# Creative Reference Library — Index

**Purpose:** Single inventory of creative, visual, philosophical, and experiential references.  
**Policy:** Catalog existing assets in place; do not unnecessarily duplicate binaries into `docs/references/`.  
**Last updated:** 2026-12-07 (library gaps filled)  
**Checkpoint context:** Visual `e7cc4dc` · Docs framework `c3b0a4f`+ · Sprint 01 state close `997bfeb` · Reference library `a54d7d5`+

## How agents use this library

Before **creative**, **architectural**, or **editorial** development:

1. Read `CREATIVE_DIRECTION.md`, `INTELLECTUAL_FOUNDATIONS.md`, and `EXPERIENCE_PRINCIPLES.md` as appropriate to the workstream.  
2. Check classifications below (approved / exploratory / rejected / awaiting review).  
3. Open the cited source paths — do not invent missing preferences.  
4. Stop at AGENTS.md human approval gates when work would replace approved presentation or invent canon.

Folder drop-zones for future curated copies or notes:

- `visual/accepted/` · `visual/inspiration/` · `visual/rejected/` · `writing/`

Each folder’s `README.md` lists pointers; `.gitkeep` keeps empty dirs tracked.

---

## Narrative documents (this library)

| File | Status | Communicates |
|---|---|---|
| `CREATIVE_DIRECTION.md` | approved catalog | Botanical identity, Phase 2.3 landscape, typography, language |
| `INTELLECTUAL_FOUNDATIONS.md` | approved catalog | First Principles, rooms, types, epistemic modes, editorial maps |
| `EXPERIENCE_PRINCIPLES.md` | approved catalog | Design laws, modes, protected journeys, recognition grammar |
| `REFERENCE_INDEX.md` | this file | Master inventory + missing materials |
| `SPRINT_02_BACKLOG.md` | planning | Prioritized next autonomous sprint |
| `sprint-01/SPRINT_01_CONSOLIDATED.md` | verified catalog | Sprint 01 outcomes + open decisions |
| `writing/SUBSTACK_ESSAY_INDEX.md` | verified catalog | Published Substack titles/links/Threads |
| `writing/VOICE_AND_TONE.md` | approved + inferred (awaiting approval) | Voice/tone for agents |
| `visual/accepted/SCREENSHOTS.md` | approved captures | Desktop/mobile room screenshots |

---

## Approved visual references (canonical locations)

| Reference | Path | Preserve |
|---|---|---|
| Phase 2.3 living-field artwork | `public/images/atlas/living-field.webp` (+ `.png`) | Full-bleed text-free botanical field |
| Atlas landscape implementation | `components/void/TheVoid.tsx`, `components/atlas-v1/atlas-landscape.css` | Landscape entrance composition + a11y |
| Atlas typography | `components/atlas-v1/atlas-typography.css`, Atlas layout fonts | Cormorant / Cinzel / EB Garamond roles |
| Botanical tokens | `app/v2-foundation.css`, `app/phase-2-rooms.css` | Charcoal-green / forest / moss / brass / ivory |
| Design system doc | `docs/DESIGN_SYSTEM.md` | As-implemented identity |
| Charted map plates | `public/images/maps/*.jpg` (+ astrology sheets) | Field-journal cartography artifacts |
| Observatory hub masters | `public/observatory/living-terrain-master-*.png`, `observatory-master-*.png` | Observatory spatial masters (existing production) |
| Observatory parallax layers | `public/observatory/layers/{desktop,mobile}/` | Layered chamber depth |

See also: `visual/accepted/README.md`.

---

## Exploratory visual references

| Reference | Path | Note |
|---|---|---|
| Dimensional drop zones | `public/images/atlas/dimensional/**` | Empty; prep only |
| Observatory Institute art-direction | `public/observatory/institute/art-direction/` | Storyboard frames + visual-language-guide |
| Observatory cinematic | `public/observatory/cinematic/` | Plates + layered beats |
| Observatory evidence frames | `public/observatory/evidence/` | Hub/detail evidence screenshots |
| Home nocturnal prototype | `public/prototype/home-nocturnal/` | Preview-only; not final brand |
| Spatial entrance CSS (non-landscape) | `components/atlas-v1/atlas-entrance.css` | Fallback spatial field; landscape is accepted primary |

See also: `visual/inspiration/README.md`.

---

## Rejected visual references

| Reference | Location | Note |
|---|---|---|
| Phase 2.4 geometric dimensional placeholder | Removed from git before `e7cc4dc`; backup `Projects/_backups/living-terrain-phase-2-4-pre-recovery-20261201-115600` | Do not revive SVG landforms |

See also: `visual/rejected/README.md`.

---

## Approved intellectual / writing references

| Reference | Path | Role |
|---|---|---|
| Philosophy rule | `.cursor/rules/living-terrain-philosophy.mdc` | Always-applied design philosophy |
| Atlas canon rule | `.cursor/rules/living-terrain-atlas-canon.mdc` | Rooms, types, terminology |
| Journey protected rule | `.cursor/rules/atlas-journey-protected.mdc` | Protected click path |
| First Principles | `LIVING_TERRAIN_FIRST_PRINCIPLES.md` | Corpus compression |
| Epistemic Constitution | `LIVING_TERRAIN_EPISTEMIC_CONSTITUTION.md` | Mode verbs |
| Canonical Map | `ATLAS_CANONICAL_MAP.md` | Intellectual map |
| Writing roadmap | `LIVING_TERRAIN_ROADMAP.md` | Editorial priorities |
| Editorial Review | `LIVING_TERRAIN_EDITORIAL_REVIEW.md` | Coherence first |
| Atlas 2.0 phase-0 | `docs/atlas-2.0-phase-0.md` | Architecture freeze |
| Spiral phase-0 | `docs/evolutionary-spiral-phase-0.md` | Spiral canon |
| Recognition Grammar | `OBSERVATORY_RECOGNITION_GRAMMAR.md` | Scene success criterion |
| Composer’s Workbook | `OBSERVATORY_COMPOSERS_WORKBOOK.md` | Scene composition practice |
| Vision summary | `docs/VISION.md` | Condensed pointers |
| Decisions / State / Roadmap | `docs/DECISIONS.md`, `PROJECT_STATE.md`, `ROADMAP.md` | Verified decisions & milestones |

See also: `writing/README.md`.

---

## Awaiting review / exploratory documents

| Reference | Status | Path / branch |
|---|---|---|
| Sprint 01 Atlas architecture proposal | awaiting approval | `docs/proposals/…` on `sprint01/atlas-architecture` |
| Sprint 01 content decisions | awaiting human | `docs/reviews/…` on `sprint01/content-integrity` |
| Dimensional future (O1/O2) | awaiting review | DECISIONS |
| Cohesion 3B identity pairs (O3) | awaiting review | DECISIONS + content review |

---

## Missing reference material

Documented gaps — **do not invent** fillers:

1. ~~Curated screenshots of accepted rooms~~ — **filled** `visual/accepted/screenshots/` + `SCREENSHOTS.md` (2026-12-07).  
2. **Custom dimensional Atlas artwork** — folders empty; blocks ROADMAP M1/M2.  
3. **Published cross-room type scale / spacing bible** beyond CSS — noted Unresolved in DESIGN_SYSTEM.  
4. **Long-term Cinzel role decision** — Unresolved.  
5. **In-repo archive of rejected Phase 2.4 visuals** — only off-repo backup; optional to import excerpts into `visual/rejected/` if Chelsea wants them tracked.  
6. **Homepage nocturnal vs production Constellation** — nocturnal remains exploratory; production homepage screenshots now cataloged.  
7. ~~Sprint 01 proposal/review on this branch~~ — **filled** under `sprint-01/` (copies + consolidation). Mechanical code merges still pending M8.  
8. **External moodboards / Figma / design-reference links** — none cataloged in-repo.  
9. **Stale corpus counts in older canon prose** — known drift; mechanical refresh awaits O7.  
10. **Voice I1–I6 ratification** — draft present; awaiting Chelsea.  
11. **Chelsea-selected exemplar essay paragraphs** for voice samples — not yet chosen.  
12. **Registry sync for 5 live archive posts** not in `substack-posts.json` (see essay index Cross-check) — operational gap for Sprint 02 P0.

---

## Git history anchors (verified)

| Commit | Meaning for references |
|---|---|
| `e7cc4dc` | Botanical visual identity + Phase 2.3 landscape foundation |
| `c3b0a4f` | Agent knowledge framework docs |
| `997bfeb` | Sprint 01 state close |
| Pre-`e7cc4dc` Phase 2.4 | Rejected; recovered surgically; backup outside repo |

---

## Related agent manuals

- `AGENTS.md` — requires consultation of this library before creative / architectural / editorial development  
- `docs/DESIGN_SYSTEM.md` — as-implemented visual tokens  
- `docs/DECISIONS.md` — Accepted / Rejected / Open
