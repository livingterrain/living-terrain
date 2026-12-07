"use client";

import { SanctuaryTerritory } from "@/components/sanctuary/SanctuaryTerritory";
import type { AtlasV1QuestionId } from "@/lib/atlas-v1/content";

/** @deprecated Use SanctuaryTerritory. Kept as a thin compatibility wrapper. */
export function SanctuaryLivingSystems({
  onBack,
  onEnterJourney,
}: {
  onBack: () => void;
  onEnterJourney: (questionId?: AtlasV1QuestionId) => void;
}) {
  return (
    <SanctuaryTerritory
      territoryId="r1-living-systems"
      onBack={onBack}
      onEnterJourney={onEnterJourney}
    />
  );
}
