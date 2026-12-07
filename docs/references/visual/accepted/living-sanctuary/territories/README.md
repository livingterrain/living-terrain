# Root Territory environmental plates (Sprint 04)

**Status:**
- **Living Systems** — approved (Chelsea, Sprint 02). Unchanged.
- **Reality / Structure, Participation, Meaning / Orientation, Time / Emergence** — **exploratory, pending Chelsea review.** Wired on `sprint04/territory-artwork` so they can be judged in context; not yet approved as canonical.

All plates are text-free, people-free, photoreal sanctuary photography generated with the Living Systems garden, home cloister, Atlas courtyard (and, where noted, Observatory study / botanical ornaments) as style references. Production files live in `public/images/sanctuary/` (1152×864, 4:3; webp ≈100–195 KB plus jpg masters).

| Territory | Production asset | Status | Scene | What distinguishes it |
|---|---|---|---|---|
| r1 Living systems | `public/images/sanctuary/sanctuary-living-systems-garden.webp` | Approved | Living garden | Growth, soil, plant life; the baseline voice |
| r2 Reality / structure | `public/images/sanctuary/territories/sanctuary-territory-reality-structure.webp` | Exploratory | Stone cloister loggia, arches, inlaid geometric paving, ancient tree through the structure | Load-bearing masonry and underlying pattern; botanical softening the geometry |
| r3 Participation | `public/images/sanctuary/territories/sanctuary-territory-participation.webp` | Exploratory | Vine-arched gathering place, long table and benches, lantern and teapot, paths converging | Shared space and thresholds; presence implied, no people |
| r4 Meaning / orientation | `public/images/sanctuary/territories/sanctuary-territory-meaning-orientation.webp` | Exploratory | Study sill opening to a garden at dusk; unlabeled contour map, compass, lamp, books | Quiet instruments and directed light; the most interior, warm-dark plate |
| r5 Time / emergence | `public/images/sanctuary/territories/sanctuary-territory-time-emergence.webp` | Exploratory | Terraced wall, soil strata, decaying log with mycelium, unfurling ferns, autumn tree in mist | Layered time, decay-to-growth, several seasons coexisting |

JPG masters sit beside each webp in `public/images/sanctuary/territories/`.

## Review notes for Chelsea

- r2 includes a small armillary on a stone basin; this overlaps with Meaning's instrument vocabulary. Acceptable, or regenerate without it.
- r4 includes a brass microscope on the desk (leans toward Living Systems/Observatory); the contour map and compass carry the orientation reading. Consider regenerating without the microscope.
- r3 reads closest to the home cloister; if more "threshold/gathering" difference is wanted, a regeneration could widen the composition.
- Generated imagery may contain small rendering artifacts at full size; none contain legible text.
- Wiring: `TERRITORY_MEDIA` in `components/sanctuary/SanctuaryTerritory.tsx`. Reverting any plate to no-media falls back to the existing single-column layout.
