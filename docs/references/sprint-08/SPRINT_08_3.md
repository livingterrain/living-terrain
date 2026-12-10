# Sprint 08.3 — The Celestial Terrain release

**Date:** 2026-12-10  
**Release commit:** `5916b93` on `main` — Open the celestial instrument on the observatory's current day.  
**Production:** https://chelseathacker.com/observatory/celestial-terrain  
**Deployment:** `dpl_Bzwc5bKFRgk3fFK5dfGJXGTaaB9F` · Ready · production · https://living-terrain-1kkuh702f-living-terrain.vercel.app  
**Aliases:** https://chelseathacker.com · https://living-terrain.vercel.app  
**Rollback:** tag `checkpoint/pre-sprint-08-prod` → `b8d6f7b` (pushed). That commit is the production deployment `dpl_6b2YTiy9GpqrNVXVyV8YuMCgprqk` that was live before this release.  
**Earlier checkpoints, unchanged:** `checkpoint/sprint-08.2-celestial-studies` → `ffc2d42` · `checkpoint/sprint-08.1-celestial-instrument` → `51e9de8` · `checkpoint/sprint-08-celestial-terrain` → `5131f96` · `checkpoint/pre-sprint-07-prod` → `c7d9590`

Creative review of Sprint 08.2 was approved. This sprint did not redesign the instrument. It made the opening date the observatory’s current civil day, then released the approved instrument.

## What changed

The page is rendered on each request, so the first date is the current civil day at the default observatory (Royal Observatory, Greenwich, Europe/London), not the day the site was built. After hydration, that date is refreshed only when the visitor has not already chosen another day. Today still sets the date and leaves the clock. Now still sets the date and the clock and stops playback. The opening time remains local noon until Now is pressed. The selected body, place, time, and research perspective stay the ones the visitor chose.

The artwork, celestial plate, cycle diagrams, planetary studies, source disclosures, and observation controls are the ones approved in Sprint 08.2. No new research claims were added. Observed Life is still not shown.

## Verification

Local production build, then browser checks against `http://127.0.0.1:3001`, then the live site.

| Check | Result |
|---|---|
| `npm run build` | Pass. Canonical 175 objects / 71 relations. Evolutionary Spiral pass. Celestial calculations pass. Next.js production build pass. `/observatory/celestial-terrain` is dynamic. |
| `npm run test:threads` | Pass |
| `scripts/verify-sprint08.mjs` | 8/8. Chromium 1280 and WebKit 390. |
| `scripts/verify-sprint081.mjs` | 16/16. Opening date matches Europe/London. Location search, coordinates, explicit geolocation, playback, bodies, and the three perspectives. |
| `scripts/verify-sprint072.mjs` | 8/8. The Text. |
| `scripts/verify-sprint073.mjs` | 10/10. Observatory and The Text. |

On https://chelseathacker.com the Observatory lists Instrument 02 and opens The Celestial Terrain. The direct route opens the same instrument. On 2026-12-10 the date was `2026-12-10`, the clock was `12:00`, and the place was Royal Observatory, Greenwich, on a desktop window and at a 390-wide viewport. The Measured Sky showed the Sun’s fact-sheet radius of 695,700 km and the calculated daylight for that day. The Living World and The Interpreted Sky were present. The sitemap includes `/observatory/celestial-terrain` and omits growing investigations. `/observatory/growing` returns 404. `/visual-maps` returns 307 to `/inquiry`. Home, The Shelves, Writing, the Atlas, the Evolutionary Spiral, and The Text returned their existing pages.

## Limitations

- Mercury, Venus, Mars, Uranus, and Neptune have no study folio.
- Ring opening, the positions of Jupiter’s moons, and the length of the current lunation are not calculated.
- Mean periods are the fact-sheet means, not the interval from the selected date.
- The lunar discs are a schematic of illumination, not the Moon’s orientation in the local sky.
- The observation bar stays fixed only when the window is wide enough for one row. On a phone it scrolls away.
- While that bar is fixed, the instrument passes beneath it.
- The opening clock is local noon at the observatory until Now is pressed.
- Observed Life is not shown. Visual Maps stay retired. The Living Body prototype stays on its own branch.

Sprint 09 was not started.
