const BASE32 = "0123456789bcdefghjkmnpqrstuvwxyz";

/** Geohash of a coordinate. Used to name a map cell, not to transmit an exact position. */
export function geohash(latitude: number, longitude: number, precision = 4): string {
  let hash = "";
  let bit = 0;
  let value = 0;
  let even = true;
  let latMin = -90;
  let latMax = 90;
  let lonMin = -180;
  let lonMax = 180;
  while (hash.length < precision) {
    if (even) {
      const mid = (lonMin + lonMax) / 2;
      if (longitude >= mid) {
        value = value * 2 + 1;
        lonMin = mid;
      } else {
        value *= 2;
        lonMax = mid;
      }
    } else {
      const mid = (latMin + latMax) / 2;
      if (latitude >= mid) {
        value = value * 2 + 1;
        latMin = mid;
      } else {
        value *= 2;
        latMax = mid;
      }
    }
    even = !even;
    bit += 1;
    if (bit === 5) {
      hash += BASE32[value];
      bit = 0;
      value = 0;
    }
  }
  return hash;
}

/** The cell containing a point, plus the cells around it. */
export function cellsAround(latitude: number, longitude: number): string[] {
  const cells = new Set<string>();
  for (const lat of [latitude - 0.25, latitude, latitude + 0.25]) {
    for (const lon of [longitude - 0.35, longitude, longitude + 0.35]) {
      if (lat >= -90 && lat <= 90 && lon >= -180 && lon <= 180) cells.add(geohash(lat, lon, 4));
    }
  }
  return [...cells];
}

export function distanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (value: number) => (value * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.min(1, Math.sqrt(a)));
}
