export const INSTRUMENT_02 = {
  number: "02",
  name: "The Celestial Terrain",
  question: "How do we inhabit the cycles of the world around us?",
  route: "/observatory/celestial-terrain",
  introduction: [
    "Long before time was measured by clocks, it was encountered in the movements of the heavens, the changing of the seasons, and the rhythms of living things.",
    "The Celestial Terrain explores the relationships between these cycles, the worlds they help shape, and the meanings human beings have found within them.",
  ],
  closing: "Observe the sky. Follow its rhythms. Explore our relationship with time.",
  enter: "Enter the observatory",
} as const;

export const PUBLIC_LAYERS = [
  { id: "measured", label: "The Measured Sky", question: "What is physically occurring?" },
  { id: "living", label: "The Living World", question: "How does life respond to recurring conditions?" },
  { id: "interpreted", label: "The Interpreted Sky", question: "How have human beings understood celestial patterns?" },
] as const;

export type PublicLayerId = (typeof PUBLIC_LAYERS)[number]["id"];

/**
 * Future author observations. The layer stays out of the public instrument
 * until approved records exist. Do not render an empty journal.
 */
export interface CelestialObservation {
  id: string;
  noticedAt: string;
  locationId: string;
  phenomenonId: string;
  note: string;
}

export function getPublicCelestialObservations(): CelestialObservation[] {
  return [];
}
