export interface ObserverPlace {
  latitude: number;
  longitude: number;
  elevationMeters: number;
  timeZone: string;
}

export type ObservationSource = "observatory" | "place" | "coordinates" | "device";

export interface ObservationPlace extends ObserverPlace {
  id: string;
  name: string;
  source: ObservationSource;
  notice: string;
  /** Nearby place name after an explicit device position, when one can be resolved locally. */
  detail?: string;
}

export interface ExampleLocation extends ObserverPlace {
  id: "greenwich" | "sydney";
  name: string;
  hemisphere: "northern" | "southern";
  /** Visitor-facing label. Featured observatories are chosen, never inferred. */
  notice: string;
}

export const EXAMPLE_LOCATIONS: readonly ExampleLocation[] = [
  {
    id: "greenwich",
    name: "Royal Observatory, Greenwich",
    hemisphere: "northern",
    latitude: 51.4769,
    longitude: -0.0005,
    elevationMeters: 46,
    timeZone: "Europe/London",
    notice: "Featured observatory, not your position.",
  },
  {
    id: "sydney",
    name: "Sydney Observatory",
    hemisphere: "southern",
    latitude: -33.8599,
    longitude: 151.2045,
    elevationMeters: 40,
    timeZone: "Australia/Sydney",
    notice: "Featured observatory, not your position.",
  },
];

export function getExampleLocation(id: string): ExampleLocation {
  return EXAMPLE_LOCATIONS.find((location) => location.id === id) ?? EXAMPLE_LOCATIONS[0];
}

export function observationFromExample(location: ExampleLocation): ObservationPlace {
  return {
    id: location.id,
    name: location.name,
    latitude: location.latitude,
    longitude: location.longitude,
    elevationMeters: location.elevationMeters,
    timeZone: location.timeZone,
    source: "observatory",
    notice: location.notice,
  };
}
