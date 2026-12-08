import type { ReactNode } from "react";
import { SanctuaryInstrumentShell } from "@/components/sanctuary";

export default function CelestialTerrainLayout({ children }: { children: ReactNode }) {
  return (
    <SanctuaryInstrumentShell room="observatory-celestial">{children}</SanctuaryInstrumentShell>
  );
}
