import type { Metadata } from "next";
import { withCanonical } from "@/lib/seo";
import { EvolutionarySpiralPage } from "@/components/evolutionary-spiral";
import { SanctuaryInstrumentShell } from "@/components/sanctuary";
import { SPIRAL_COPY } from "@/lib/evolutionary-spiral";

export const metadata: Metadata = withCanonical("/evolutionary-spiral", {
  title: SPIRAL_COPY.name,
  description: SPIRAL_COPY.oneSentenceDefinition,
});

export default function EvolutionarySpiralRoutePage() {
  return (
    <SanctuaryInstrumentShell room="evolutionary-spiral">
      <EvolutionarySpiralPage />
    </SanctuaryInstrumentShell>
  );
}
