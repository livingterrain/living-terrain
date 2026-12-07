import type { Metadata } from "next";
import { withCanonical } from "@/lib/seo";
import { SanctuaryAtlas } from "@/components/sanctuary/SanctuaryAtlas";
import { getAtlasCanonicalView } from "@/lib/canonical/atlas-view";
import "@/app/sanctuary.css";

export const metadata: Metadata = withCanonical("/atlas", {
  title: "The Atlas",
  description:
    "Follow relationships across the work of Living Terrain. Enter through a living question — maps of completed investigations wait beyond.",
});

/**
 * Living Sanctuary Atlas entrance (Sprint 02 experimental).
 * Protected journeys hand off to AtlasV1; Phase 2.3 landscape remains on other branches.
 */
export default function AtlasPage() {
  const canonical = getAtlasCanonicalView();
  return <SanctuaryAtlas canonical={canonical} />;
}
