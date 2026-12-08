# Sprint 08.1 — The Living Celestial Instrument

**Branch:** `feature/celestial-terrain-sprint08`  
**Checkpoint:** `51e9de8` · tag `checkpoint/sprint-08.1-celestial-instrument`  
**Rollback:** `5131f96` · tag `checkpoint/sprint-08-celestial-terrain`  
**Date:** 2026-12-08  
**Preview:** https://living-terrain-2ti43xaqc-living-terrain.vercel.app/observatory/celestial-terrain  
**Deployment:** `dpl_8bD5fna8bXepCNJow7vD1bvsCRz6` · Preview · Ready  
**Pushed on the feature branch. Not merged. Not on chelseathacker.com.**

The Sprint 08 slice remains at the checkpoint. This pass rebuilds the instrument on top of it.

## What changed

The entrance artwork, introductory copy, twilight field, Astronomy Engine calculations, evidence kinds, and the four public relationships are the ones already accepted. The plate, the time controls, the earthly cycles, and the research panel are new.

The plate is an original SVG. Midnight blue field, antique-gold rings, degree ticks, twelve tropical sectors named by abbreviation, and gold points for the equinoxes and solstices. All nine calculated bodies sit on one ecliptic ring. Glyphs are drawn strokes, not emoji. The center is a schematic of lunar illumination: new is dark, light grows on the right, full is bright. It is not the Moon’s orientation in the local sky, and the rings are not distance, altitude, or stars.

Position markers stay on the calculated longitude. When names would crowd, only the labels move, along leader lines, until neighboring names are at least 20° apart. The named list under the plate remains the touch-sized way to choose a body.

The toolbar is a compact instrument: date, local time, previous day, next day, Today, Now, play, pause, a step of one day, one week, or one calendar month, and a slider through the selected year. Playback starts only when Play is pressed and keeps the chosen clock time as the date advances. Reduced motion still steps the date, without a transition.

Observation location replaces the example-location menu. Greenwich and Sydney remain one press away. Towns, villages, and municipalities can be searched, including a city, state, and country together, with room for spelling variation. The catalog is not carried on the first page. Latitude and longitude can be typed, and the coordinate fields show the active observation. “Use my location” is the only way a device position is read, and only after that control is used. The plate stays the geocentric ecliptic, so the same instant has the same longitudes everywhere. Daylight, sunrise, sunset, and altitude belong to the chosen place.

Four smaller plates sit with the instrument: lunar phase angle, solar progress from the March equinox, daylight against the rest of the 24 hours, and the northern and southern astronomical seasons on one solar longitude. Polar day is 24 hours and polar night is 0 hours. A civil day that contains only one of sunrise or sunset still draws no daylight bar.

The three research perspectives remain. The selected date and body persist across them. The Interpreted Sky now includes Babylonian equal signs, Hebrew appointed times, Hesiod’s Pleiades calendar, and the planetary qualities in the Tetrabiblos, each marked as historical or symbolic. The Living World adds Rowan’s junco experiments on day length, bounded to those birds. Observed Life is still not shown.

Related reading is phrased as an invitation. Archival notes about the Medium edition and the publication inventory stay in the data and are not shown.

## Sources added in this pass

| Claim | Kind | Source |
|---|---|---|
| Day length and migratory birds | Established mechanism, for those birds | W. Rowan, Nature 115 (1925): 494–495; Nature 119 (1927): 351–352 |
| Babylonian signs | Historical | Francesca Rochberg, *The Heavenly Writing* (Cambridge, 2004), 126–131; *Babylonian Horoscopes* (American Philosophical Society, 1998) |
| Hebrew seasons | Historical | Psalm 104:19; Leviticus 23 |
| Agricultural stellar calendar | Historical | Hesiod, *Works and Days*, the Pleiades instruction |
| Planetary qualities | Symbolic | Ptolemy, *Tetrabiblos* |

Astronomy Engine 2.1.19 remains MIT licensed (Don Cross). The U.S. Naval Observatory 2024 season table and the 18 September 2024 full moon remain the calculation checks. No line numbers were invented for Hesiod.

## Observation location and privacy

No third-party geocoder runs. The catalog is vendored from GeoNames `cities500` (CC BY 4.0, [geonames.org](https://www.geonames.org/)): places with more than 500 people, plus smaller administrative seats. The gzipped index stays on this site and is read when a search arrives. It is not part of the first page. The typed name is sent only to this site’s place route, is not stored, and is not accompanied by coordinates. A search with no match says so and leaves manual coordinates available.

A time zone for typed coordinates, or for a position shared from the device, is resolved in the browser with `tz-lookup` 6.1.25 (CC0). Those coordinates are not transmitted. Greenwich and Sydney keep their published coordinates and elevations. A chosen place or typed coordinates use sea level. A shared device position uses the browser’s altitude only when that value is a plausible height; otherwise sea level.

“Use my location” calls the browser’s Geolocation API only from that control. Permission is never requested on load. After a position is shared, the page shows “Current location,” the coordinates, and the time zone. A nearby place name is requested only then, and only as the map cells around that position, not as the exact coordinates. The name is shown as “Near …” when a catalog place falls within about 40 km. The exact position stays in the page’s memory. It is not written to storage and not saved as a personal observation.

Local time uses the IANA zone and the daylight-saving history in the browser’s time-zone data. That history is less complete toward 1700, and a place that changed zones is read as the modern zone. A civil time that occurs twice offers the earlier and the later instant. A minute the clock skips moves to the next valid time. Dates stay within 1700-01-01 and 2100-12-31. Polar day is reported as 24 hours and polar night as 0 hours. Coordinates off the Earth are refused and the previous place is kept.

## Limitations

- Featured observatory coordinates are approximate published positions. City elevations are sea level.
- The catalog is not every hamlet. A place absent from GeoNames cities500 is entered as latitude and longitude.
- The plate is ecliptic longitude only. Tropical sectors are not constellations, and they are not the Babylonian sidereal norm. Altitude is stated beside the selected body and is not drawn on the ring.
- The lunar disc is a schematic. It does not show the Moon’s orientation in the local sky.
- Bodies within a few degrees still share a small piece of the ring. Their markers are not moved. Names are separated; the list is the certain way to choose among them.
- Ring marks are smaller than the named buttons, so a finger uses the list.
- Pluto is omitted. Uranus and Neptune have longitudes and no ancient quality.
- Playback steps the chosen local time through successive dates. It is not a continuous sky.
- Time-zone borders and historical zone changes can be coarser than a surveyed observatory.
- Author observations are not included.

## Deferred

Further phenomena, azimuth, heliacal risings, and any author notes. Those wait on creative review.

## QA

Verified locally, then on the public preview, on 2026-12-08. Not merged.

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Pass |
| `npx next lint` | Pass, exit 0. Pre-existing warnings only. |
| `npm run build` | Pass. Canonical objects 175, relations 71. Evolutionary Spiral passed. `celestial-terrain OK`. |
| `npm run test:threads` | Pass |
| `scripts/verify-sprint072.mjs` | 8/8 |
| `scripts/verify-sprint073.mjs` | 10/10 |
| `scripts/verify-sprint08.mjs` | 8/8 |
| `scripts/verify-sprint081.mjs` | 14/14, Chromium 1280 and WebKit 390 |

The checks cover a still date until Play, a week step, pause, reduced motion, the selected body across all three layers, marker position against longitude, keyboard choice, the year slider, nine bodies, and no horizontal overflow. The location pass checks that no position is requested on load, Today keeps the clock, Now matches local time, and a place search stays on this site. Commercial Point, London, and Columbus in Ohio, Giethoorn, and Reine each show their place, region, and time zone, and the coordinate fields take the chosen position. A name with no match says so. An invalid latitude is refused. Sydney remains a featured observatory. “Use my location” runs only after it is pressed. When a position is shared, the page shows Current location, the coordinates, and the time zone, and the nearby-name request carries map cells rather than those coordinates. Polar day at Longyearbyen reads 24h 00m and polar night reads 0h 00m.

Screenshots:

- `docs/references/sprint-08/screenshots/s081-desktop-toolbar.png`
- `docs/references/sprint-08/screenshots/s081-desktop-plate.png`
- `docs/references/sprint-08/screenshots/s081-desktop-cycles.png`
- `docs/references/sprint-08/screenshots/s081-desktop-measured.png`
- `docs/references/sprint-08/screenshots/s081-desktop-living.png`
- `docs/references/sprint-08/screenshots/s081-desktop-interpreted.png`
- `docs/references/sprint-08/screenshots/s081-mobile-toolbar.png`
- `docs/references/sprint-08/screenshots/s081-mobile-plate.png`
- `docs/references/sprint-08/screenshots/s081-mobile-cycles.png`
- `docs/references/sprint-08/screenshots/s081-mobile-measured.png`
- `docs/references/sprint-08/screenshots/s081-mobile-living.png`
- `docs/references/sprint-08/screenshots/s081-mobile-interpreted.png`
