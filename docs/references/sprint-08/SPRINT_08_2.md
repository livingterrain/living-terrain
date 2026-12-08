# Sprint 08.2 — Body studies and earthly cycles

**Branch:** `feature/celestial-terrain-sprint08`  
**Continues from:** `51e9de8` · tag `checkpoint/sprint-08.1-celestial-instrument`  
**Earlier rollback:** `5131f96` · tag `checkpoint/sprint-08-celestial-terrain`  
**Date:** 2026-12-08  
**Preview:** https://living-terrain-emurv168z-living-terrain.vercel.app/observatory/celestial-terrain  
**Deployment:** `dpl_7RBRxXiyURFEP2WsoBk3bJdZbsjb` · Preview · Ready · commit `ffc2d42`  
**Branch alias:** https://living-terrain-git-feature-celestial-terr-c5b169-living-terrain.vercel.app/observatory/celestial-terrain  
**Pushed on the feature branch. Not merged. Not on chelseathacker.com.**

The astronomical engine, the place catalog, the entrance artwork, and the site’s rooms stay as they were in Sprint 08.1. This pass is the study of a chosen body, the earthly plates, and the way a research entry introduces itself.

## What changed

A selected body that has a written study — the Sun, the Moon, Jupiter, and Saturn — keeps that study in the reading column beside the plate. The study is an original schematic, then the calculated longitude and local altitude, then the three research perspectives. Mercury, Venus, Mars, Uranus, and Neptune remain selectable. They show the calculated longitude and altitude, and the page says a study has not been written. No quality is invented for them.

Physical sizes, mean periods, and spectral facts are classified as astronomical measures, from the NASA Goddard fact sheets. They are not the longitude calculated for the selected instant. Historical and symbolic readings stay in The Interpreted Sky: Ptolemy’s Tetrabiblos I.4 for the four bodies, Galileo’s Sidereus Nuncius (1610) for Jupiter’s four stars and for Saturn’s handles, and Huygens’s Systema Saturnium (1659) for the ring. The Living World is unchanged: it is still the light-and-darkness studies of organisms, not a biology invented for each planet.

Each research entry now leads with the claim. Kind, title, and that lead are visible before Evidence and reasoning is opened. The longer qualification, the citations, and the methodological limits stay inside that disclosure. The kind label is the classification. The same boundary is not repeated as a disclaimer on every line.

The earthly plates are redrawn from the same calculations. Eight schematic lunar discs, with the calculated phase marked, and light drawn growing on the right from new. An annual wheel labels the March equinox, June solstice, September equinox, and December solstice, and places the Sun on that ecliptic. Daylight is a bar within 24 hours when both a sunrise and a sunset exist, with the local clock times. Polar day remains 24 hours and polar night remains 0 hours. A civil day with only one of rise or set still draws no bar. North and South are two wheels of the same solar longitude, named with the opposite astronomical seasons.

On a wide screen the date, local time, place name, and playback stay in one row under the site navigation while the plate and the studies are in view. On a narrow screen that row is too tall to keep fixed, so it scrolls with the page and does not cover the plates. The research perspectives are a single column of choices. The Sanctuary type and gold rules are the ones already used in this room.

## Sources for the four studies

| Study | Kind | Source |
|---|---|---|
| Sun, Moon, Jupiter, Saturn measures | Astronomical measure | Dr. David R. Williams, NASA Goddard planetary fact sheets |
| Powers of the four bodies | Symbolic interpretation | Ptolemy, Tetrabiblos I.4 |
| Jupiter’s four stars | Historical material | Galileo, Sidereus Nuncius, Venice, 1610 |
| Saturn’s ring | Historical material | Huygens, Systema Saturnium, The Hague, 1659 |

The paraphrases are short. No passage is copied at length. Satellite counts that change from year to year are not stated. The Sun’s 609.12-hour rotation is the fact sheet’s figure at 16° latitude, and the sheet’s note that the rate varies with latitude is kept in the lead.

## Limitations

- Mercury, Venus, Mars, Uranus, and Neptune have no study folio.
- Ring opening, the positions of Jupiter’s moons, and the length of the current lunation are not calculated. The drawings say so.
- Mean periods are the fact-sheet means, not the interval from the selected date.
- The lunar discs are a schematic of illumination, not the Moon’s orientation in the local sky.
- The observation bar stays on screen only when the window is wide enough for one row. On a phone it scrolls away with the location search.
- While that bar is fixed, the instrument passes beneath it. The row is a single line so the plate and the study remain readable below it.
- Author observations are still not included. Observed Life is still not shown. Visual Maps stay retired.

## QA

Verified locally on 2026-12-08 against the production build at `http://127.0.0.1:3001`, then on the public preview. The preview returned the instrument without a login, including the Sun’s fact-sheet radius, Jupiter’s 1610 reading, and an unwritten study for Mercury. chelseathacker.com still serves the earlier Investigation page at this route. Not merged.

| Check | Result |
|---|---|
| `npx next build` | Pass. Types and lint included. Pre-existing lint warnings only. |
| `npx tsx scripts/test-celestial-terrain.ts` | Pass. Four folios, five empty studies, polar day and night unchanged. |
| `npm run test:threads` | Pass |
| `scripts/verify-sprint072.mjs` | 8/8 |
| `scripts/verify-sprint073.mjs` | 10/10 |
| `scripts/verify-sprint08.mjs` | 8/8 |
| `scripts/verify-sprint081.mjs` | 16/16, Chromium 1280 and WebKit 390 |

The added step keeps the Sun’s radius and the measure classification in The Measured Sky, Jupiter’s temperate reading and the 1610 report in The Interpreted Sky, and an unwritten study for Mercury with none of Jupiter’s radius. Horizontal overflow was 0 at 1280 and at 390. Shared observation state still carries the selected body across the three perspectives.

Screenshots:

- `docs/references/sprint-08/screenshots/s082-desktop-bar.png`
- `docs/references/sprint-08/screenshots/s082-desktop-lunar.png`
- `docs/references/sprint-08/screenshots/s082-desktop-wheel.png`
- `docs/references/sprint-08/screenshots/s082-desktop-hemispheres.png`
- `docs/references/sprint-08/screenshots/s082-desktop-moon.png`
- `docs/references/sprint-08/screenshots/s082-desktop-jupiter.png`
- `docs/references/sprint-08/screenshots/s082-desktop-saturn.png`
- `docs/references/sprint-08/screenshots/s082-mobile-lunar.png`
- `docs/references/sprint-08/screenshots/s082-mobile-jupiter.png`
