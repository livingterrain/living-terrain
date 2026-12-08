/**
 * Place identity and coordinate checks used in the browser.
 * The place catalog itself is searched on this site and is not loaded with the page.
 * Time zones for coordinates come from tz-lookup (CC0), also in the browser.
 */
import tzLookup from "tz-lookup";

export interface CatalogPlace {
  name: string;
  admin: string;
  country: string;
  label: string;
  latitude: number;
  longitude: number;
  timeZone: string;
}

const regions =
  typeof Intl.DisplayNames === "function" ? new Intl.DisplayNames(["en"], { type: "region" }) : null;

export function countryName(code: string): string {
  try {
    return regions?.of(code) ?? code;
  } catch {
    return code;
  }
}

export function coordinateIssue(latitude: number, longitude: number): string | null {
  if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) {
    return "Latitude runs from 90° S to 90° N.";
  }
  if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
    return "Longitude runs from 180° W to 180° E.";
  }
  return null;
}

/** IANA zone containing a coordinate. Null when the coordinate is not on Earth. */
export function timeZoneAt(latitude: number, longitude: number): string | null {
  if (coordinateIssue(latitude, longitude)) return null;
  try {
    return tzLookup(latitude, longitude);
  } catch {
    return null;
  }
}
