import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { geohash } from "./geohash";
import { countryName, type CatalogPlace } from "./places";

/**
 * GeoNames cities500 (CC BY 4.0, geonames.org), read from disk on first search.
 * The catalog is not imported into the page. A typed name is answered here and not stored.
 * Coordinates are not accepted by the name search.
 */

interface PlaceRecord {
  name: string;
  key: string;
  admin: string;
  country: string;
  latitude: number;
  longitude: number;
  timeZone: string;
  pop: number;
}

interface Constraint {
  country: string | null;
  admin: string | null;
}

interface PlaceIndex {
  byPrefix: Map<string, PlaceRecord[]>;
  byCell: Map<string, PlaceRecord[]>;
  adminByName: Map<string, { country: string; admin: string }[]>;
  countryByName: Map<string, string>;
}

const COUNTRY_ALIASES: Record<string, string> = {
  us: "US",
  usa: "US",
  "u s": "US",
  "u s a": "US",
  "united states of america": "US",
  uk: "GB",
  "u k": "GB",
  britain: "GB",
  "great britain": "GB",
  "czech republic": "CZ",
  russia: "RU",
  "south korea": "KR",
  "north korea": "KP",
  vietnam: "VN",
  laos: "LA",
  iran: "IR",
  syria: "SY",
  tanzania: "TZ",
  bolivia: "BO",
  venezuela: "VE",
  moldova: "MD",
  taiwan: "TW",
};

let index: PlaceIndex | null = null;

function fold(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function variants(value: string): string[] {
  const folded = fold(value);
  if (!folded) return [];
  const next = new Set<string>([folded]);
  next.add(folded.replace(/\bsaint\b/g, "st"));
  next.add(folded.replace(/\bst\b/g, "saint"));
  next.add(folded.replace(/\bmount\b/g, "mt"));
  next.add(folded.replace(/\bmt\b/g, "mount"));
  next.add(folded.replace(/\bfort\b/g, "ft"));
  next.add(folded.replace(/\bft\b/g, "fort"));
  return [...next].map((item) => item.replace(/\s+/g, " ").trim()).filter((item) => item.length >= 2);
}

function loadIndex(): PlaceIndex {
  if (index) return index;
  const file = path.join(process.cwd(), "data/observatory/place-index.txt.gz");
  const text = zlib.gunzipSync(fs.readFileSync(file)).toString("utf8");
  const byPrefix = new Map<string, PlaceRecord[]>();
  const byCell = new Map<string, PlaceRecord[]>();
  const adminByName = new Map<string, { country: string; admin: string }[]>();
  const countryByName = new Map<string, string>();
  const countries = new Set<string>();

  for (const line of text.split("\n")) {
    if (!line) continue;
    const [name, ascii, country, admin, lat, lon, timeZone, pop] = line.split("\t");
    const record: PlaceRecord = {
      name,
      key: fold(name),
      admin,
      country,
      latitude: Number(lat),
      longitude: Number(lon),
      timeZone,
      pop: Number(pop) || 0,
    };
    if (!record.key) continue;
    countries.add(country);
    const prefixes = new Set<string>();
    for (const key of new Set([record.key, ...variants(name), ...variants(ascii)])) {
      prefixes.add(key.slice(0, 2));
    }
    for (const prefix of prefixes) {
      const bucket = byPrefix.get(prefix);
      if (bucket) bucket.push(record);
      else byPrefix.set(prefix, [record]);
    }
    const cell = geohash(record.latitude, record.longitude, 4);
    const places = byCell.get(cell);
    if (places) places.push(record);
    else byCell.set(cell, [record]);
    if (admin) {
      const adminKey = fold(admin);
      const list = adminByName.get(adminKey) ?? [];
      if (!list.some((item) => item.country === country && item.admin === admin)) {
        list.push({ country, admin });
        adminByName.set(adminKey, list);
      }
    }
  }

  for (const code of countries) {
    const name = fold(countryName(code));
    if (name) countryByName.set(name, code);
  }
  for (const [alias, code] of Object.entries(COUNTRY_ALIASES)) {
    if (countries.has(code)) countryByName.set(alias, code);
  }

  index = { byPrefix, byCell, adminByName, countryByName };
  return index;
}

function phrases(words: string[]): { start: number; length: number; phrase: string }[] {
  const found: { start: number; length: number; phrase: string }[] = [];
  for (let length = Math.min(4, words.length); length >= 1; length -= 1) {
    for (let start = 0; start + length <= words.length; start += 1) {
      found.push({ start, length, phrase: words.slice(start, start + length).join(" ") });
    }
  }
  found.sort((a, b) => b.length - a.length || a.start - b.start);
  return found;
}

function constraintsFor(query: string, data: PlaceIndex): { name: string; constraints: Constraint[] } {
  const words = fold(query).split(" ").filter(Boolean);
  const used = new Set<number>();
  const raw: Constraint[] = [];
  for (const phrase of phrases(words)) {
    if ([...Array(phrase.length)].some((_, offset) => used.has(phrase.start + offset))) continue;
    const admins = data.adminByName.get(phrase.phrase) ?? [];
    const country = data.countryByName.get(phrase.phrase) ?? null;
    if (admins.length === 0 && !country) continue;
    if (words.length - used.size - phrase.length < 1) continue;
    for (let offset = 0; offset < phrase.length; offset += 1) used.add(phrase.start + offset);
    for (const admin of admins) raw.push({ country: admin.country, admin: admin.admin });
    if (country && !admins.some((admin) => admin.country === country && admin.admin === null)) {
      raw.push({ country, admin: null });
    }
  }
  const name = words.filter((_, word) => !used.has(word)).join(" ");
  return { name, constraints: combine(raw) };
}

function combine(raw: Constraint[]): Constraint[] {
  const countries = raw.filter((item) => item.admin == null).map((item) => item.country);
  const admins = raw.filter((item) => item.admin != null);
  if (admins.length === 0) return uniqueCountries(countries);
  if (countries.length === 0) return uniqueAdmins(admins);
  const agreed = admins.filter((item) => item.country != null && countries.includes(item.country));
  const disagreed = admins.filter((item) => item.country == null || !countries.includes(item.country));
  const covered = new Set(agreed.map((item) => item.country));
  const countryOnly = countries.filter((country) => !covered.has(country));
  if (agreed.length > 0 && disagreed.length === 0) {
    return [...uniqueAdmins(agreed), ...uniqueCountries(countryOnly)];
  }
  return [...uniqueAdmins(admins), ...uniqueCountries(countryOnly)];
}

function uniqueAdmins(items: Constraint[]): Constraint[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = `${item.country}:${item.admin}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function uniqueCountries(countries: (string | null)[]): Constraint[] {
  return [...new Set(countries.filter((country): country is string => Boolean(country)))].map((country) => ({
    country,
    admin: null,
  }));
}

function allowed(record: PlaceRecord, constraints: Constraint[]): boolean {
  if (constraints.length === 0) return true;
  return constraints.some(
    (constraint) =>
      (constraint.country == null || record.country === constraint.country) &&
      (constraint.admin == null || record.admin === constraint.admin),
  );
}

function levenshtein(left: string, right: string, max: number): number {
  if (left === right) return 0;
  if (Math.abs(left.length - right.length) > max || left.length > 48 || right.length > 48) return max + 1;
  let previous = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (let i = 1; i <= left.length; i += 1) {
    const current = [i];
    let rowMin = i;
    for (let j = 1; j <= right.length; j += 1) {
      const cost = left[i - 1] === right[j - 1] ? 0 : 1;
      const value = Math.min(previous[j] + 1, current[j - 1] + 1, previous[j - 1] + cost);
      current[j] = value;
      if (value < rowMin) rowMin = value;
    }
    if (rowMin > max) return max + 1;
    previous = current;
  }
  return previous[right.length];
}

function nameScore(queryName: string, key: string): number {
  if (key === queryName) return 1000;
  if (key.startsWith(`${queryName} `) || key.startsWith(queryName)) return 720;
  if (key.includes(queryName)) return 460;
  if (key[0] === queryName[0] && Math.abs(key.length - queryName.length) <= 2) {
    const distance = levenshtein(queryName, key, 2);
    if (distance <= 2) return 540 - distance * 120;
  }
  const queryToken = queryName.split(" ")[0] ?? "";
  const keyToken = key.split(" ")[0] ?? "";
  if (queryToken.length >= 5 && queryToken[0] === keyToken[0]) {
    const tokenDistance = levenshtein(queryToken, keyToken, 1);
    if (tokenDistance <= 1) return 360 - tokenDistance * 80;
  }
  return 0;
}

function bestNameScore(queryName: string, key: string): number {
  let best = 0;
  for (const queryVariant of variants(queryName)) {
    for (const keyVariant of variants(key)) {
      best = Math.max(best, nameScore(queryVariant, keyVariant));
    }
  }
  return best;
}

export function placeLabel(record: Pick<PlaceRecord, "name" | "admin" | "country">): string {
  const region = countryName(record.country);
  if (record.admin) return `${record.name}, ${record.admin}, ${region}`;
  return `${record.name}, ${region}`;
}

function toCatalog(record: PlaceRecord): CatalogPlace {
  return {
    name: record.name,
    admin: record.admin,
    country: record.country,
    label: placeLabel(record),
    latitude: record.latitude,
    longitude: record.longitude,
    timeZone: record.timeZone,
  };
}

export function searchPlaces(query: string, limit = 8): CatalogPlace[] {
  const trimmed = query.trim();
  if (trimmed.length < 2 || trimmed.length > 80) return [];
  const data = loadIndex();
  const { name, constraints } = constraintsFor(trimmed, data);
  if (name.length < 2) return [];
  const seen = new Set<PlaceRecord>();
  const candidates: PlaceRecord[] = [];
  for (const variant of variants(name)) {
    const bucket = data.byPrefix.get(variant.slice(0, 2));
    if (!bucket) continue;
    for (const record of bucket) {
      if (seen.has(record) || !allowed(record, constraints)) continue;
      seen.add(record);
      candidates.push(record);
    }
  }
  const ranked = candidates
    .map((record) => ({ record, score: bestNameScore(name, record.key) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || b.record.pop - a.record.pop || a.record.name.localeCompare(b.record.name));
  return ranked.slice(0, limit).map((item) => toCatalog(item.record));
}

export function placesInCells(cells: readonly string[]): CatalogPlace[] {
  const data = loadIndex();
  const seen = new Set<PlaceRecord>();
  const places: CatalogPlace[] = [];
  for (const cell of cells) {
    for (const record of data.byCell.get(cell) ?? []) {
      if (seen.has(record)) continue;
      seen.add(record);
      places.push(toCatalog(record));
    }
  }
  return places;
}
