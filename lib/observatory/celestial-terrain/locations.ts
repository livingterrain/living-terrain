export interface ExampleLocation {
  id: "greenwich" | "sydney";
  name: string;
  hemisphere: "northern" | "southern";
  latitude: number;
  longitude: number;
  elevationMeters: number;
  timeZone: string;
  /** Visitor-facing label. These are examples, never an inferred position. */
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
    notice:
      "Example location, not your position. Approximate coordinates of the Royal Observatory, Greenwich.",
  },
  {
    id: "sydney",
    name: "Sydney Observatory",
    hemisphere: "southern",
    latitude: -33.8599,
    longitude: 151.2045,
    elevationMeters: 40,
    timeZone: "Australia/Sydney",
    notice:
      "Example location, not your position. Approximate coordinates of Sydney Observatory.",
  },
];

export function getExampleLocation(id: string): ExampleLocation {
  return EXAMPLE_LOCATIONS.find((location) => location.id === id) ?? EXAMPLE_LOCATIONS[0];
}
