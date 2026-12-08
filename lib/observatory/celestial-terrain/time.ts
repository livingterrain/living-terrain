/** Civil dates and IANA local times. Geolocation is never requested from here. */

export const DATE_MIN = "1700-01-01";
export const DATE_MAX = "2100-12-31";

const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

export function isCivilDate(value: string): boolean {
  const match = DATE_RE.exec(value);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;
  const probe = new Date(Date.UTC(year, month - 1, day));
  return (
    probe.getUTCFullYear() === year &&
    probe.getUTCMonth() === month - 1 &&
    probe.getUTCDate() === day &&
    value >= DATE_MIN &&
    value <= DATE_MAX
  );
}

export function daysInYear(year: number): number {
  return isCivilDate(`${year}-02-29`) ? 366 : 365;
}

/** Day within the civil year, 1 through 365 or 366. */
export function dayOfYear(isoDate: string): number {
  if (!isCivilDate(isoDate)) throw new Error(`Not a supported civil date: ${isoDate}`);
  const [year, month, day] = isoDate.split("-").map(Number);
  const start = Date.UTC(year, 0, 1);
  const current = Date.UTC(year, month - 1, day);
  return Math.round((current - start) / 86_400_000) + 1;
}

export function dateFromDayOfYear(year: number, day: number): string {
  const next = new Date(Date.UTC(year, 0, day));
  const shifted = next.toISOString().slice(0, 10);
  return isCivilDate(shifted) ? shifted : `${year}-12-31`;
}

/** Move by calendar months, keeping the day of the month when that month has it. */
export function shiftCivilMonth(isoDate: string, months: number): string {
  if (!isCivilDate(isoDate)) throw new Error(`Not a supported civil date: ${isoDate}`);
  const [year, month, day] = isoDate.split("-").map(Number);
  const targetMonth = new Date(Date.UTC(year, month - 1 + months, 1));
  const dim = new Date(Date.UTC(targetMonth.getUTCFullYear(), targetMonth.getUTCMonth() + 1, 0)).getUTCDate();
  const next = new Date(
    Date.UTC(targetMonth.getUTCFullYear(), targetMonth.getUTCMonth(), Math.min(day, dim)),
  );
  const shifted = next.toISOString().slice(0, 10);
  if (!isCivilDate(shifted)) return isoDate;
  return shifted;
}

export function shiftCivilDate(isoDate: string, days: number): string {
  if (!isCivilDate(isoDate)) throw new Error(`Not a supported civil date: ${isoDate}`);
  const [year, month, day] = isoDate.split("-").map(Number);
  const next = new Date(Date.UTC(year, month - 1, day + days));
  const shifted = next.toISOString().slice(0, 10);
  if (!isCivilDate(shifted)) return isoDate;
  return shifted;
}

export function civilDateInZone(instant: Date, timeZone: string): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(instant);
  const value = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return `${value("year")}-${value("month")}-${value("day")}`;
}

export type LocalTimeResolution =
  | { kind: "exact"; instant: Date }
  | { kind: "ambiguous"; earlier: Date; later: Date }
  | { kind: "skipped"; instant: Date; note: string }
  | { kind: "invalid"; note: string };

const CLOCK_RE = /^([01]\d|2[0-3]):([0-5]\d)$/;

function zoneOffsetMs(instant: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(instant);
  const value = (type: string) => Number(parts.find((part) => part.type === type)?.value);
  const hour = value("hour") % 24;
  const asUtc = Date.UTC(
    value("year"),
    value("month") - 1,
    value("day"),
    hour,
    value("minute"),
    value("second"),
  );
  return asUtc - instant.getTime();
}

function localStamp(instant: Date, timeZone: string): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).formatToParts(instant);
  const value = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  const hour = String(Number(value("hour")) % 24).padStart(2, "0");
  return `${value("year")}-${value("month")}-${value("day")}T${hour}:${value("minute")}`;
}

function matchingInstants(isoDate: string, localTime: string, timeZone: string): Date[] {
  const [year, month, day] = isoDate.split("-").map(Number);
  const [hour, minute] = localTime.split(":").map(Number);
  const wall = Date.UTC(year, month - 1, day, hour, minute, 0);
  const wanted = `${isoDate}T${localTime}`;
  const offsets = new Set<number>();
  for (let delta = -3; delta <= 3; delta += 1) {
    offsets.add(zoneOffsetMs(new Date(wall + delta * 3_600_000), timeZone));
  }
  const found: Date[] = [];
  for (const offset of offsets) {
    const refined = new Date(wall - zoneOffsetMs(new Date(wall - offset), timeZone));
    if (localStamp(refined, timeZone) === wanted && !found.some((item) => item.getTime() === refined.getTime())) {
      found.push(refined);
    }
  }
  found.sort((a, b) => a.getTime() - b.getTime());
  return found;
}

function addCivilMinutes(isoDate: string, localTime: string, minutes: number): { date: string; time: string } | null {
  const [hour, minute] = localTime.split(":").map(Number);
  let total = hour * 60 + minute + minutes;
  let date = isoDate;
  while (total >= 1440) {
    total -= 1440;
    const next = shiftCivilDate(date, 1);
    if (next === date) return null;
    date = next;
  }
  const hh = String(Math.floor(total / 60)).padStart(2, "0");
  const mm = String(total % 60).padStart(2, "0");
  return { date, time: `${hh}:${mm}` };
}

/**
 * Civil date and clock time in an IANA zone, including daylight-saving history
 * the runtime knows. A repeated hour returns both instants. A skipped minute
 * moves forward to the next valid time.
 */
export function resolveLocalTime(isoDate: string, localTime: string, timeZone: string): LocalTimeResolution {
  if (!isCivilDate(isoDate)) {
    return { kind: "invalid", note: "Dates on this instrument run from 1700 through 2100." };
  }
  if (!CLOCK_RE.test(localTime)) {
    return { kind: "invalid", note: "Use a local time in hours and minutes." };
  }
  try {
    new Intl.DateTimeFormat("en-US", { timeZone }).format(new Date());
  } catch {
    return { kind: "invalid", note: "This time zone is not recognized." };
  }
  const found = matchingInstants(isoDate, localTime, timeZone);
  if (found.length >= 2) return { kind: "ambiguous", earlier: found[0], later: found[found.length - 1] };
  if (found.length === 1) return { kind: "exact", instant: found[0] };
  for (let step = 1; step <= 180; step += 1) {
    const next = addCivilMinutes(isoDate, localTime, step);
    if (!next) break;
    const later = matchingInstants(next.date, next.time, timeZone);
    if (later.length > 0) {
      return {
        kind: "skipped",
        instant: later[0],
        note: "That minute does not occur. The clock moved forward, so the observation uses the next valid time.",
      };
    }
  }
  return { kind: "invalid", note: "That local time cannot be placed in this zone." };
}

export function clockInZone(instant: Date, timeZone: string): { date: string; time: string } {
  const stamp = localStamp(instant, timeZone);
  const [date, time] = stamp.split("T");
  return { date, time };
}

/** UTC instant of local noon on a civil date in an IANA time zone. */
export function zonedNoon(isoDate: string, timeZone: string): Date {
  if (!isCivilDate(isoDate)) throw new Error(`Not a supported civil date: ${isoDate}`);
  const [year, month, day] = isoDate.split("-").map(Number);
  const guess = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  const first = new Date(guess.getTime() - zoneOffsetMs(guess, timeZone));
  return new Date(guess.getTime() - zoneOffsetMs(first, timeZone));
}

export function zonedMidnight(isoDate: string, timeZone: string): Date {
  const resolved = resolveLocalTime(isoDate, "00:00", timeZone);
  if (resolved.kind === "exact" || resolved.kind === "skipped") return resolved.instant;
  if (resolved.kind === "ambiguous") return resolved.earlier;
  return new Date(zonedNoon(isoDate, timeZone).getTime() - 12 * 60 * 60 * 1000);
}

export function formatInstant(instant: Date, timeZone: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZoneName: "shortOffset",
  }).format(instant);
}

export function formatUtc(instant: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZoneName: "short",
  }).format(instant);
}
