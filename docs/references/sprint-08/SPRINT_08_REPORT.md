# Sprint 08 — The Celestial Terrain

**Branch:** `feature/celestial-terrain-sprint08`  
**Base:** production `main` @ `b8d6f7b`  
**Date:** 2026-12-08  
**Preview:** http://127.0.0.1:3001/observatory/celestial-terrain  
**Not pushed. Not deployed.**

This is a vertical slice for creative review. It does not extend past one phenomenon.

## Interaction model

One shared moment holds the instrument. The visitor chooses a civil date and one of two labeled example locations. Previous day, next day, and Today move that date. Today means the current civil date in the example location’s time zone, not a detected position.

The study plate and the three public layers read that same moment. Choosing the Sun, the Moon, or a planet stays selected when the layer changes. The Observed Life layer is defined in the data model and is not rendered.

## Component hierarchy

- `app/(site)/observatory/celestial-terrain/page.tsx` — Sanctuary instrument page
- `CelestialStudy` — entrance, date controls, conventions, plate, layers, relations, method
- `CelestialPlate` — ecliptic ring, object buttons, text list
- `lib/observatory/celestial-terrain/` — time, locations, sky, evidence, the light-and-darkness phenomenon, public relations

The Observatory studio gains a second editorial folio beside The Text. The Text is unchanged.

## Visual composition

The Text remains a sunlit manuscript study. This room is a limestone observatory at twilight: forest green into midnight blue, brass, parchment, and a visible sky. The entrance image is an atmospheric illustration, `public/images/sanctuary/sanctuary-celestial-twilight.jpg`. It is not a diagram.

The study plate is drawn from calculated ecliptic longitudes. Zero degrees, the March equinox, sits at the right. Longitude increases counterclockwise. The ring is not a stack of biological or symbolic periods. Degree marks name the equinoxes and solstices as solar longitudes. Uranus and Neptune are listed and not drawn. Type is Cormorant, EB Garamond, and Cinzel through the Sanctuary shells.

## Calculation

| Item | Choice |
|---|---|
| Library | Astronomy Engine 2.1.19, Don Cross, MIT |
| Instant | Local noon on the civil date, in the example location’s IANA zone |
| Sun | Apparent geocentric true ecliptic of date (`SunPosition`) |
| Moon and planets | Geocentric vector, light-time and aberration corrected, then true ecliptic of date |
| Moon phase | `MoonPhase` angle; the name is a conventional label for that angle |
| Illumination | `Illumination` phase fraction |
| Seasons | `Seasons` for the UTC year; northern and southern names are opposites of the same longitude |
| Daylight | Topocentric `SearchRiseSet` for the Sun at the example coordinates |
| Time scale | The library treats UT1 as UTC |
| Dates offered | 1700-01-01 through 2100-12-31 |
| Locations | Royal Observatory, Greenwich (51.4769°N, 0.0005°W, 46 m, Europe/London). Sydney Observatory (33.8599°S, 151.2045°E, 40 m, Australia/Sydney). Both are labeled examples. |

Displayed longitudes are rounded to 0.01°. That rounding is not an accuracy claim.

Checked against published instants:

- U.S. Naval Observatory, Earth’s Seasons for 2024: March equinox 20 March 03:06 UT, June solstice 20 June 20:51 UT, September equinox 22 September 12:44 UT, December solstice 21 December 09:20 UT. The library’s instants fall within two minutes.
- U.S. Naval Observatory full moon, 18 September 2024, 02:34 UT. The library’s phase angle is within two degrees of 180°.
- 21 June daylight is longer at Greenwich than at Sydney. 21 December daylight is longer at Sydney than at Greenwich.
- A test observer at 89°N on 21 June returns no invented daylight duration.

## Phenomenon

**Light and darkness** is the one investigation. It connects:

| Claim | Kind |
|---|---|
| Daylight at the example location | Calculated |
| Photoperiod in plants (Garner and Allard, 1920) | Established mechanism |
| Circadian timekeeping (Nobel Prize in Physiology or Medicine, 2017) | Established mechanism |
| Seasonal timing in some mammals (Goldman, 2001) | Established mechanism |
| Dormancy (Rohde and Bhalerao, 2007) | Established mechanism |
| Genesis 1:1–5 in The Text | Historical material |
| Tropical zodiac as a coordinate convention; Ptolemy, *Tetrabiblos* | Symbolic interpretation |
| What returns next year, and what does not | Exploratory question |

No claim infers a visitor’s hormones, health, or mood. Analogous cycles are not treated as shared causes.

## Public relationships

- *The Ancient Purpose of Looking Up* — `/essays/the-ancient-purpose-of-looking-up`. Medium edition, 2026-07-02 in the publication inventory. No Substack registry edition. Threads logos and participation.
- Genesis 1:1–5 in The Text.
- Atlas journey “How do we inhabit time?” — Looking Up is already evidence there. Time / emergence.
- Atlas journey “When do our symbols stop helping us live?” — Looking Up is already evidence there. Meaning / orientation.

## Proposed, not linked

- The Evolutionary Spiral studies recurrence in other domains. A public link would suggest a shared mechanism this slice does not claim.
- *The Christ Story Moves Like the Cosmos* and *If the Moon Can Move Oceans* are named in the Sprint 07 brief. They are not wired here.
- Living Systems as a territory is not linked. The biological claims cite their own papers.
- Retired Visual Maps astrology plates stay retired. No `/visual-maps` link.

## Observed Life

`CelestialObservation` can later hold a time, a location, a phenomenon, and a note. `getPublicCelestialObservations()` returns an empty list. The layer is absent from the page.

## Features in this slice

- Atmospheric entrance and Observatory folio
- Date navigation, including return to today
- Two example locations and hemisphere-aware season names
- Calculated Sun, Moon, planets, seasons, and daylight
- Interactive ecliptic plate with a text list
- Evidence classifications and sources
- Keyboard-reachable controls and 44px targets

## Limitations

- Coordinates and elevations are approximate published positions, not a new survey.
- Rise/set uses the library’s standard refraction.
- The plate can crowd when longitudes nearly coincide. The text list remains the accessible selection.
- Uranus and Neptune are calculated and not drawn. Pluto is omitted.
- One phenomenon only.
- The opening date is today at Greenwich as rendered. Today refreshes it for the selected example.

## Deferred

Further phenomena, author observations, lunar symbolism, additional locations, and any richer sky diagram. No 3D view.

## QA

Verified locally on 2026-12-08 against the production build at http://127.0.0.1:3001. Not pushed. Not deployed.

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Pass |
| `npx next lint` | Pass, exit 0. Pre-existing unused-variable warnings only. No Celestial Terrain warnings. |
| `npm run build` | Pass. Canonical objects 175, relations 71. Evolutionary Spiral checks passed. `celestial-terrain OK`. |
| `npm run test:threads` | Pass |
| `scripts/verify-sprint072.mjs` | 8/8, Chromium 1280 and WebKit 390 |
| `scripts/verify-sprint073.mjs` | 10/10, Chromium 1280 and WebKit 390 |
| `scripts/verify-sprint08.mjs` | 8/8, Chromium 1280 and WebKit iPhone 13 at 390 |

The Celestial check covered the Observatory folio and entrance copy, a jump to 21 June 2024, northern summer against southern winter, shorter Sydney daylight than Greenwich on that date, the southern coordinate printed as `33.8599° S`, Moon selection, persistence into The Living World, keyboard selection of Venus, next day, previous day, and return to today. Evidence for Genesis 1 opened from the keyboard and followed the source into The Text. Home, Atlas, Evolutionary Spiral, Shelves, Writing, and The Text returned 200. `/visual-maps` resolved to `/inquiry`. `/observatory/growing` returned 404. No horizontal overflow on either viewport.

Screenshots:

- `docs/references/sprint-08/screenshots/s08-desktop-entrance.png`
- `docs/references/sprint-08/screenshots/s08-desktop-study.png`
- `docs/references/sprint-08/screenshots/s08-mobile-entrance.png`
- `docs/references/sprint-08/screenshots/s08-mobile-study.png`

On the study plate for 9 December 2026 at Sydney, Jupiter and Mars sit close enough that their ring marks overlap. Their longitudes remain distinct in the text list.
