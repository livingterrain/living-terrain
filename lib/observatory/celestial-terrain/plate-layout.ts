import { normalizeDegrees } from "./sky";

/** Geometry of the engraved plate. Markers stay on markerRadius. Labels move. */
export const PLATE = {
  size: 640,
  cx: 320,
  cy: 320,
  markerRadius: 176,
  labelRadius: 112,
  collisionDegrees: 20,
} as const;

export interface PlateBody {
  id: string;
  longitude: number;
}

export interface PlateLabel {
  id: string;
  /** Calculated ecliptic longitude. Never adjusted for crowding. */
  longitude: number;
  markerRadius: number;
  labelLongitude: number;
  labelRadius: number;
  leader: boolean;
}

export function angularSeparation(a: number, b: number): number {
  const delta = Math.abs(normalizeDegrees(a) - normalizeDegrees(b)) % 360;
  return Math.min(delta, 360 - delta);
}

/** 0° is east. Longitude increases counterclockwise. */
export function eclipticPoint(
  longitude: number,
  radius: number,
  cx: number = PLATE.cx,
  cy: number = PLATE.cy,
): { x: number; y: number } {
  const radians = (normalizeDegrees(longitude) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(radians),
    y: cy - radius * Math.sin(radians),
  };
}

/**
 * Offset name labels when longitudes crowd. The marker radius and the
 * longitude are the calculated position and are never changed.
 */
function circularGap(from: number, to: number): number {
  return (normalizeDegrees(to) - normalizeDegrees(from) + 360) % 360;
}

export function layoutPlateLabels(bodies: readonly PlateBody[]): PlateLabel[] {
  const items = bodies
    .map((body) => ({ id: body.id, longitude: normalizeDegrees(body.longitude) }))
    .sort((a, b) => a.longitude - b.longitude || a.id.localeCompare(b.id));
  const gap = PLATE.collisionDegrees;
  const angles = items.map((item) => item.longitude);
  if (items.length > 1) {
    let cursor = items[0].longitude;
    for (let index = 1; index < items.length; index += 1) {
      const marker = items[index].longitude;
      const place = Math.max(marker, cursor + gap);
      angles[index] = normalizeDegrees(place);
      cursor = place;
    }
    const closing = circularGap(angles[angles.length - 1], angles[0]);
    if (closing < gap) {
      angles[0] = normalizeDegrees(angles[0] + (gap - closing));
      cursor = angles[0] < items[0].longitude ? angles[0] + 360 : angles[0];
      for (let index = 1; index < items.length; index += 1) {
        const marker = items[index].longitude + (items[index].longitude < items[0].longitude ? 360 : 0);
        const place = Math.max(marker, cursor + gap);
        angles[index] = normalizeDegrees(place);
        cursor = place;
      }
    }
  }

  return items.map((item, index) => {
    const labelLongitude = angles[index];
    const shift = angularSeparation(item.longitude, labelLongitude);
    return {
      id: item.id,
      longitude: item.longitude,
      markerRadius: PLATE.markerRadius,
      labelLongitude,
      labelRadius: shift > 3 ? PLATE.labelRadius - (index % 2) * 18 : PLATE.labelRadius,
      leader: shift > 3,
    };
  });
}
