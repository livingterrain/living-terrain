import {
  Body,
  Ecliptic,
  Equator,
  GeoVector,
  Horizon,
  Illumination,
  MoonPhase,
  Observer,
  SearchRiseSet,
  Seasons,
  SunPosition,
  type SeasonInfo,
} from "astronomy-engine";
import type { ObserverPlace } from "./locations";
import {
  formatUtc,
  isCivilDate,
  resolveLocalTime,
  zonedMidnight,
  zonedNoon,
  type LocalTimeResolution,
} from "./time";

export type SkyBodyId =
  | "Sun"
  | "Moon"
  | "Mercury"
  | "Venus"
  | "Mars"
  | "Jupiter"
  | "Saturn"
  | "Uranus"
  | "Neptune";

export interface SkyBody {
  id: SkyBodyId;
  /** Apparent geocentric ecliptic longitude. Independent of the observer. */
  longitude: number;
  /** Topocentric altitude at the observation location. Not drawn on the plate. */
  altitude: number | null;
  /** Every calculated body is drawn on the ecliptic. The flag remains for the plate. */
  drawn: boolean;
}

export interface Daylight {
  riseUtc: string | null;
  setUtc: string | null;
  hours: number | null;
  note: string;
}

export interface SeasonMark {
  id: "march-equinox" | "june-solstice" | "september-equinox" | "december-solstice";
  label: string;
  northern: string;
  southern: string;
  utc: string;
}

export interface SkyMoment {
  civilDate: string;
  localTime: string;
  timeZone: string;
  timeStatus: LocalTimeResolution["kind"];
  instant: Date;
  instantUtc: string;
  sunLongitude: number;
  northernSeason: string;
  southernSeason: string;
  moonPhaseAngle: number;
  moonIllumination: number;
  moonPhaseName: string;
  bodies: SkyBody[];
  daylight: Daylight;
  nextSeason: SeasonMark;
}

const BODY_ENUM: Record<SkyBodyId, Body> = {
  Sun: Body.Sun,
  Moon: Body.Moon,
  Mercury: Body.Mercury,
  Venus: Body.Venus,
  Mars: Body.Mars,
  Jupiter: Body.Jupiter,
  Saturn: Body.Saturn,
  Uranus: Body.Uranus,
  Neptune: Body.Neptune,
};

export function normalizeDegrees(value: number): number {
  const turned = value % 360;
  return turned < 0 ? turned + 360 : turned;
}

/** Apparent geocentric ecliptic longitude of date, degrees from the March equinox. */
export function eclipticLongitude(body: SkyBodyId, instant: Date): number {
  if (body === "Sun") return normalizeDegrees(SunPosition(instant).elon);
  const vector = GeoVector(BODY_ENUM[body], instant, true);
  return normalizeDegrees(Ecliptic(vector).elon);
}

export function seasonsFromSun(longitude: number): { northern: string; southern: string } {
  const lon = normalizeDegrees(longitude);
  if (lon < 90) return { northern: "Spring", southern: "Autumn" };
  if (lon < 180) return { northern: "Summer", southern: "Winter" };
  if (lon < 270) return { northern: "Autumn", southern: "Spring" };
  return { northern: "Winter", southern: "Summer" };
}

/** Conventional name for the Moon's phase angle. Not a separate observation. */
export function moonPhaseName(angle: number): string {
  const lon = normalizeDegrees(angle);
  const sectors = [
    "New",
    "Waxing crescent",
    "First quarter",
    "Waxing gibbous",
    "Full",
    "Waning gibbous",
    "Last quarter",
    "Waning crescent",
  ];
  const index = Math.round(lon / 45) % 8;
  return sectors[index];
}

/**
 * Tropical ecliptic sector. A coordinate convention counted from the March
 * equinox, not a prediction and not a sidereal constellation boundary.
 */
export function tropicalSector(longitude: number): string {
  const signs = [
    "Aries",
    "Taurus",
    "Gemini",
    "Cancer",
    "Leo",
    "Virgo",
    "Libra",
    "Scorpio",
    "Sagittarius",
    "Capricorn",
    "Aquarius",
    "Pisces",
  ];
  return signs[Math.floor(normalizeDegrees(longitude) / 30) % 12];
}

function seasonMarks(info: SeasonInfo): SeasonMark[] {
  return [
    {
      id: "march-equinox",
      label: "March equinox",
      northern: "Spring begins",
      southern: "Autumn begins",
      utc: info.mar_equinox.date.toISOString(),
    },
    {
      id: "june-solstice",
      label: "June solstice",
      northern: "Summer begins",
      southern: "Winter begins",
      utc: info.jun_solstice.date.toISOString(),
    },
    {
      id: "september-equinox",
      label: "September equinox",
      northern: "Autumn begins",
      southern: "Spring begins",
      utc: info.sep_equinox.date.toISOString(),
    },
    {
      id: "december-solstice",
      label: "December solstice",
      northern: "Winter begins",
      southern: "Summer begins",
      utc: info.dec_solstice.date.toISOString(),
    },
  ];
}

export function nextSeasonMark(instant: Date): SeasonMark {
  const years = [instant.getUTCFullYear(), instant.getUTCFullYear() + 1];
  const marks = years.flatMap((year) => seasonMarks(Seasons(year)));
  const upcoming = marks
    .filter((mark) => new Date(mark.utc).getTime() > instant.getTime())
    .sort((a, b) => new Date(a.utc).getTime() - new Date(b.utc).getTime());
  return upcoming[0];
}

function onEarth(location: ObserverPlace): boolean {
  return (
    Number.isFinite(location.latitude) &&
    Number.isFinite(location.longitude) &&
    location.latitude >= -90 &&
    location.latitude <= 90 &&
    location.longitude >= -180 &&
    location.longitude <= 180
  );
}

function observerFor(location: ObserverPlace): Observer {
  return new Observer(location.latitude, location.longitude, location.elevationMeters);
}

/** Topocentric altitude in degrees. Null when the place cannot be observed. */
export function localAltitude(id: SkyBodyId, instant: Date, location: ObserverPlace): number | null {
  if (!onEarth(location)) return null;
  try {
    const observer = observerFor(location);
    const equatorial = Equator(BODY_ENUM[id], instant, observer, true, true);
    return Horizon(instant, observer, equatorial.ra, equatorial.dec, "normal").altitude;
  } catch {
    return null;
  }
}

export function daylightFor(location: ObserverPlace, civilDate: string): Daylight {
  if (!onEarth(location)) {
    return {
      riseUtc: null,
      setUtc: null,
      hours: null,
      note: "These coordinates are outside the Earth. No daylight is calculated.",
    };
  }
  const observer = observerFor(location);
  const start = zonedMidnight(civilDate, location.timeZone);
  const rise = SearchRiseSet(Body.Sun, observer, +1, start, 1);
  const set = SearchRiseSet(Body.Sun, observer, -1, start, 1);
  if (!rise || !set) {
    const noonAlt = localAltitude("Sun", zonedNoon(civilDate, location.timeZone), location);
    const nightAlt = localAltitude("Sun", start, location);
    let hours: number | null = null;
    let note =
      "This civil day does not contain both a sunrise and a sunset. No duration is invented.";
    if (!rise && !set && noonAlt != null && nightAlt != null) {
      if (noonAlt > 0 && nightAlt > 0) {
        hours = 24;
        note = "Polar day. The Sun stays above the horizon for the full 24 hours, so this day has no sunrise or sunset.";
      } else if (noonAlt < 0 && nightAlt < 0) {
        hours = 0;
        note = "Polar night. The Sun stays below the horizon, so daylight is 0 hours.";
      }
    }
    return {
      riseUtc: rise ? rise.date.toISOString() : null,
      setUtc: set ? set.date.toISOString() : null,
      hours,
      note,
    };
  }
  const riseMs = rise.date.getTime();
  const setMs = set.date.getTime();
  const hours = setMs > riseMs ? (setMs - riseMs) / 3_600_000 : (86_400_000 - (riseMs - setMs)) / 3_600_000;
  return {
    riseUtc: rise.date.toISOString(),
    setUtc: set.date.toISOString(),
    hours,
    note: "Sunrise and sunset for this location. The Sun’s center, with standard refraction.",
  };
}

export function skyAt(
  location: ObserverPlace,
  civilDate: string,
  localTime = "12:00",
  ambiguity: "earlier" | "later" = "earlier",
): SkyMoment {
  const resolved = resolveLocalTime(civilDate, localTime, location.timeZone);
  const instant =
    resolved.kind === "exact"
      ? resolved.instant
      : resolved.kind === "ambiguous"
        ? ambiguity === "later"
          ? resolved.later
          : resolved.earlier
        : resolved.kind === "skipped"
          ? resolved.instant
          : zonedNoon(isCivilDate(civilDate) ? civilDate : "2000-01-01", location.timeZone);
  const sunLongitude = eclipticLongitude("Sun", instant);
  const seasons = seasonsFromSun(sunLongitude);
  const bodies: SkyBody[] = (Object.keys(BODY_ENUM) as SkyBodyId[]).map((id) => ({
    id,
    longitude: id === "Sun" ? sunLongitude : eclipticLongitude(id, instant),
    altitude: localAltitude(id, instant, location),
    drawn: true,
  }));
  const moonPhaseAngle = normalizeDegrees(MoonPhase(instant));
  return {
    civilDate,
    localTime,
    timeZone: location.timeZone,
    timeStatus: resolved.kind,
    instant,
    instantUtc: formatUtc(instant),
    sunLongitude,
    northernSeason: seasons.northern,
    southernSeason: seasons.southern,
    moonPhaseAngle,
    moonIllumination: Illumination(Body.Moon, instant).phase_fraction,
    moonPhaseName: moonPhaseName(moonPhaseAngle),
    bodies,
    daylight: daylightFor(location, civilDate),
    nextSeason: nextSeasonMark(instant),
  };
}

export function formatHours(hours: number): string {
  const whole = Math.floor(hours);
  const minutes = Math.round((hours - whole) * 60);
  return `${whole}h ${minutes.toString().padStart(2, "0")}m`;
}

export function formatLongitude(longitude: number): string {
  return `${normalizeDegrees(longitude).toFixed(2)}°`;
}
