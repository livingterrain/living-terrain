/**
 * Celestial Terrain calculation and publication checks.
 * Season instants: U.S. Naval Observatory, Earth's Seasons, 2024 (Universal Time).
 * Full moon: U.S. Naval Observatory, Primary Phases of the Moon, September 2024.
 */
import assert from "node:assert/strict";
import { MoonPhase, Seasons } from "astronomy-engine";
import {
  EXAMPLE_LOCATIONS,
  PUBLIC_RELATIONS,
  daylightFor,
  getPublicCelestialObservations,
  lightClaims,
  moonPhaseName,
  seasonsFromSun,
  skyAt,
  tropicalSector,
  zonedNoon,
  shiftCivilDate,
  isCivilDate,
} from "../lib/observatory/celestial-terrain";

function minutesFrom(actual: Date, expectedIso: string): number {
  return Math.abs(actual.getTime() - new Date(expectedIso).getTime()) / 60_000;
}

const usno2024 = {
  mar_equinox: "2024-03-20T03:06:00Z",
  jun_solstice: "2024-06-20T20:51:00Z",
  sep_equinox: "2024-09-22T12:44:00Z",
  dec_solstice: "2024-12-21T09:20:00Z",
};

const seasons = Seasons(2024);
assert.ok(minutesFrom(seasons.mar_equinox.date, usno2024.mar_equinox) <= 2, "March equinox");
assert.ok(minutesFrom(seasons.jun_solstice.date, usno2024.jun_solstice) <= 2, "June solstice");
assert.ok(minutesFrom(seasons.sep_equinox.date, usno2024.sep_equinox) <= 2, "September equinox");
assert.ok(minutesFrom(seasons.dec_solstice.date, usno2024.dec_solstice) <= 2, "December solstice");

const june = skyAt(EXAMPLE_LOCATIONS[0], "2024-06-20");
assert.ok(Math.abs(june.sunLongitude - 90) < 1 || Math.abs(june.sunLongitude - 90 + 360) < 1);

const atSolstice = skyAt(EXAMPLE_LOCATIONS[0], "2024-06-21");
assert.equal(atSolstice.northernSeason, "Summer");
assert.equal(atSolstice.southernSeason, "Winter");
assert.equal(seasonsFromSun(270).northern, "Winter");
assert.equal(seasonsFromSun(270).southern, "Summer");

const greenwichJune = daylightFor(EXAMPLE_LOCATIONS[0], "2024-06-21");
const sydneyJune = daylightFor(EXAMPLE_LOCATIONS[1], "2024-06-21");
const greenwichDecember = daylightFor(EXAMPLE_LOCATIONS[0], "2024-12-21");
const sydneyDecember = daylightFor(EXAMPLE_LOCATIONS[1], "2024-12-21");
assert.ok(greenwichJune.hours && sydneyJune.hours && greenwichJune.hours > sydneyJune.hours);
assert.ok(
  greenwichDecember.hours &&
    sydneyDecember.hours &&
    greenwichDecember.hours < sydneyDecember.hours,
);

const fullMoonAngle = ((MoonPhase(new Date("2024-09-18T02:34:00Z")) % 360) + 360) % 360;
const phaseDistance = Math.min(Math.abs(fullMoonAngle - 180), 360 - Math.abs(fullMoonAngle - 180));
assert.ok(phaseDistance < 2, `USNO full moon phase distance ${phaseDistance}`);
assert.equal(moonPhaseName(180), "Full");
assert.equal(tropicalSector(0), "Aries");
assert.equal(tropicalSector(90), "Cancer");

const winterNoon = zonedNoon("2024-01-15", "Europe/London");
const summerNoon = zonedNoon("2024-07-15", "Europe/London");
assert.equal(winterNoon.toISOString(), "2024-01-15T12:00:00.000Z");
assert.equal(summerNoon.toISOString(), "2024-07-15T11:00:00.000Z");
assert.equal(shiftCivilDate("2024-02-28", 1), "2024-02-29");
assert.equal(shiftCivilDate("2024-12-31", 1), "2025-01-01");
assert.equal(isCivilDate("1699-12-31"), false);
assert.equal(isCivilDate("2101-01-01"), false);

const polar = daylightFor(
  { latitude: 89, longitude: 0, elevationMeters: 0, timeZone: "UTC" },
  "2024-06-21",
);
assert.equal(polar.hours, null);

assert.equal(getPublicCelestialObservations().length, 0);
const claims = lightClaims(june, "Royal Observatory, Greenwich");
const kinds = new Set(claims.map((claim) => claim.kind));
assert.ok(kinds.has("calculated"));
assert.ok(kinds.has("established-mechanism"));
assert.ok(kinds.has("historical"));
assert.ok(kinds.has("symbolic"));
assert.ok(kinds.has("exploratory-question"));
assert.equal(kinds.has("author-observation"), false);

for (const relation of PUBLIC_RELATIONS) {
  assert.equal(relation.href.includes("visual-maps"), false);
  assert.ok(relation.href.startsWith("/"));
}

console.log("celestial-terrain OK");
