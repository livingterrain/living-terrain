/**
 * Celestial Terrain calculation and publication checks.
 * Season instants: U.S. Naval Observatory, Earth's Seasons, 2024 (Universal Time).
 * Full moon: U.S. Naval Observatory, Primary Phases of the Moon, September 2024.
 */
import assert from "node:assert/strict";
import { MoonPhase, Seasons } from "astronomy-engine";
import {
  EXAMPLE_LOCATIONS,
  PLATE,
  PUBLIC_RELATIONS,
  angularSeparation,
  coordinateIssue,
  dateFromDayOfYear,
  dayOfYear,
  daylightFor,
  getPublicCelestialObservations,
  layoutPlateLabels,
  getBodyFolio,
  lightClaims,
  moonPhaseName,
  resolveLocalTime,
  seasonsFromSun,
  shiftCivilMonth,
  skyAt,
  timeZoneAt,
  tropicalSector,
  zonedNoon,
  shiftCivilDate,
  isCivilDate,
} from "../lib/observatory/celestial-terrain";
import { searchPlaces } from "../lib/observatory/celestial-terrain/place-search";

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
assert.equal(polar.hours, 24);
assert.match(polar.note, /Polar day/);
const polarNight = daylightFor(
  { latitude: 89, longitude: 0, elevationMeters: 0, timeZone: "UTC" },
  "2024-12-21",
);
assert.equal(polarNight.hours, 0);
assert.match(polarNight.note, /Polar night/);
assert.match(daylightFor({ latitude: 91, longitude: 0, elevationMeters: 0, timeZone: "UTC" }, "2024-06-21").note, /outside the Earth/);

const winterClock = resolveLocalTime("2024-01-15", "12:00", "Europe/London");
const summerClock = resolveLocalTime("2024-07-15", "12:00", "Europe/London");
assert.equal(winterClock.kind, "exact");
assert.equal(summerClock.kind, "exact");
if (winterClock.kind === "exact" && summerClock.kind === "exact") {
  assert.equal(winterClock.instant.toISOString(), "2024-01-15T12:00:00.000Z");
  assert.equal(summerClock.instant.toISOString(), "2024-07-15T11:00:00.000Z");
}
const repeated = resolveLocalTime("2024-10-27", "01:30", "Europe/London");
assert.equal(repeated.kind, "ambiguous");
if (repeated.kind === "ambiguous") {
  assert.equal(repeated.later.getTime() - repeated.earlier.getTime(), 3_600_000);
}
const skipped = resolveLocalTime("2024-03-31", "01:30", "Europe/London");
assert.equal(skipped.kind, "skipped");
assert.equal(resolveLocalTime("1699-12-31", "12:00", "Europe/London").kind, "invalid");
assert.equal(coordinateIssue(91, 0)?.includes("90°"), true);
assert.equal(coordinateIssue(0, 181)?.includes("180°"), true);
assert.equal(timeZoneAt(51.4769, -0.0005), "Europe/London");
assert.equal(searchPlaces("Tokyo")[0]?.name, "Tokyo");
assert.equal(searchPlaces("a").length, 0);
assert.equal(searchPlaces("Xyzzyqq").length, 0);
assert.ok(searchPlaces("Reyk").length > 0);
const commercial = searchPlaces("Commercial Point, Ohio")[0];
assert.equal(commercial?.name, "Commercial Point");
assert.equal(commercial?.admin, "Ohio");
assert.equal(commercial?.country, "US");
assert.equal(commercial?.timeZone, "America/New_York");
assert.ok(commercial && Math.abs(commercial.latitude - 39.7684) < 0.001);
assert.equal(searchPlaces("Comercial Point, Ohio")[0]?.name, "Commercial Point");
const londonOhio = searchPlaces("London, Ohio")[0];
assert.equal(londonOhio?.name, "London");
assert.equal(londonOhio?.admin, "Ohio");
assert.equal(londonOhio?.timeZone, "America/New_York");
const columbusOhio = searchPlaces("Columbus, Ohio")[0];
assert.equal(columbusOhio?.name, "Columbus");
assert.equal(columbusOhio?.admin, "Ohio");
assert.equal(columbusOhio?.timeZone, "America/New_York");
const reine = searchPlaces("Reine, Norway")[0];
assert.equal(reine?.name, "Reine");
assert.equal(reine?.country, "NO");
const giethoorn = searchPlaces("Giethoorn, Netherlands")[0];
assert.equal(giethoorn?.name, "Giethoorn");
assert.equal(giethoorn?.country, "NL");

const greenwichNoon = skyAt(EXAMPLE_LOCATIONS[0], "2024-06-21", "12:00");
const sydneySameInstant = skyAt(EXAMPLE_LOCATIONS[1], "2024-06-21", "21:00");
assert.ok(Math.abs(greenwichNoon.instant.getTime() - sydneySameInstant.instant.getTime()) < 1000);
assert.ok(Math.abs(greenwichNoon.sunLongitude - sydneySameInstant.sunLongitude) < 0.05);
const greenwichSun = greenwichNoon.bodies.find((body) => body.id === "Sun");
const sydneySun = sydneySameInstant.bodies.find((body) => body.id === "Sun");
assert.ok(greenwichSun?.altitude != null && sydneySun?.altitude != null);
assert.ok(Math.abs(greenwichSun.altitude - sydneySun.altitude) > 20);
assert.ok(greenwichJune.hours && sydneyJune.hours && greenwichJune.hours !== sydneyJune.hours);

assert.equal(getPublicCelestialObservations().length, 0);
const claims = lightClaims(june, "Royal Observatory, Greenwich");
const kinds = new Set(claims.map((claim) => claim.kind));
assert.ok(kinds.has("calculated"));
assert.ok(kinds.has("established-mechanism"));
assert.ok(kinds.has("historical"));
assert.ok(kinds.has("symbolic"));
assert.ok(kinds.has("exploratory-question"));
assert.equal(kinds.has("author-observation"), false);
for (const id of ["Sun", "Moon", "Jupiter", "Saturn"] as const) {
  const folio = getBodyFolio(id);
  assert.ok(folio, id);
  assert.ok(folio.measured.length > 0);
  assert.ok(folio.interpreted.length > 0);
  assert.ok(folio.measured.every((claim) => claim.kind === "astronomical-measure"));
  assert.ok(folio.interpreted.every((claim) => claim.kind === "symbolic" || claim.kind === "historical"));
  assert.ok(folio.measured.every((claim) => claim.sources.length > 0 && claim.lead.length > 40));
}
assert.equal(getBodyFolio("Mercury"), null);
assert.equal(getBodyFolio("Venus"), null);
assert.equal(getBodyFolio("Mars"), null);
assert.equal(getBodyFolio("Uranus"), null);
assert.equal(getBodyFolio("Neptune"), null);
assert.match(getBodyFolio("Sun")!.measured[0].lead, /695,700 km/);
assert.match(getBodyFolio("Jupiter")!.interpreted[0].lead, /temperate/);
assert.match(getBodyFolio("Saturn")!.interpreted[1].lead, /1659/);

for (const relation of PUBLIC_RELATIONS) {
  assert.equal(relation.href.includes("visual-maps"), false);
  assert.ok(relation.href.startsWith("/"));
  assert.equal(relation.invitation.length > 0, true);
  assert.equal(/inventory|substack|this slice/i.test(relation.invitation), false);
}

assert.equal(shiftCivilDate("2024-06-21", 7), "2024-06-28");
assert.equal(shiftCivilMonth("2024-01-31", 1), "2024-02-29");
assert.equal(shiftCivilMonth("2023-01-31", 1), "2023-02-28");
assert.equal(dayOfYear("2024-01-01"), 1);
assert.equal(dayOfYear("2024-12-31"), 366);
assert.equal(dateFromDayOfYear(2024, 60), "2024-02-29");

const isolated = layoutPlateLabels([
  { id: "Sun", longitude: 10 },
  { id: "Mars", longitude: 200 },
]);
for (const label of isolated) {
  assert.equal(label.markerRadius, PLATE.markerRadius);
  assert.equal(label.labelLongitude, label.longitude);
  assert.equal(label.leader, false);
}

const crowded = layoutPlateLabels([
  { id: "a", longitude: 10 },
  { id: "b", longitude: 12 },
  { id: "c", longitude: 14 },
  { id: "d", longitude: 18 },
]);
assert.equal(new Set(crowded.map((label) => label.longitude)).size, 4);
assert.equal(new Set(crowded.map((label) => `${label.labelLongitude}:${label.labelRadius}`)).size, 4);
for (const label of crowded) {
  assert.equal(label.markerRadius, PLATE.markerRadius);
  assert.equal(label.longitude, [10, 12, 14, 18][crowded.indexOf(label)] ?? label.longitude);
}
assert.ok(crowded.some((label) => label.leader));

const sydney = skyAt(EXAMPLE_LOCATIONS[1], "2026-12-09");
assert.equal(sydney.bodies.length, 9);
assert.ok(sydney.bodies.every((body) => body.drawn));
const laid = layoutPlateLabels(sydney.bodies);
for (const body of sydney.bodies) {
  const label = laid.find((item) => item.id === body.id);
  assert.ok(label);
  assert.equal(label.longitude, body.longitude);
  assert.equal(label.markerRadius, PLATE.markerRadius);
}
const jupiter = sydney.bodies.find((body) => body.id === "Jupiter");
const mars = sydney.bodies.find((body) => body.id === "Mars");
assert.ok(jupiter && mars);
if (angularSeparation(jupiter.longitude, mars.longitude) < PLATE.collisionDegrees) {
  const jLabel = laid.find((item) => item.id === "Jupiter");
  const mLabel = laid.find((item) => item.id === "Mars");
  assert.notEqual(`${jLabel?.labelLongitude}:${jLabel?.labelRadius}`, `${mLabel?.labelLongitude}:${mLabel?.labelRadius}`);
}

const circadian = claims.find((claim) => claim.id === "circadian");
assert.equal(circadian?.kind, "established-mechanism");
assert.match(circadian?.lead ?? "", /fruit flies/);
assert.equal(circadian?.example?.kind, "emerging-research");
assert.equal(circadian?.example?.title, "The Human Biological Night");
assert.doesNotMatch(circadian?.example?.lead ?? "", /five adults/);
assert.match(
  circadian?.example?.lead ?? "",
  /longer following exposure to natural winter light cycles than following summer light cycles/,
);
assert.match(circadian?.example?.statement ?? "", /five adults/);
assert.match(circadian?.example?.statement ?? "", /does not establish how every individual responds/);
assert.equal(circadian?.example?.sources[0]?.href, "https://doi.org/10.1016/j.cub.2016.12.041");
assert.ok(claims.some((claim) => claim.id === "migration"));
assert.ok(claims.some((claim) => claim.id === "babylonian-signs"));
assert.equal(claims.some((claim) => /this slice/i.test(claim.statement)), false);

console.log("celestial-terrain OK");
