import type { Metadata } from "next";
import { withCanonical } from "@/lib/seo";
import Link from "next/link";
import { AtlasArchive } from "@/components/atlas/AtlasArchive";
import { SanctuarySurface } from "@/components/sanctuary";

export const metadata: Metadata = withCanonical("/atlas/charts", {
  title: "Charted maps",
  description:
    "Domains of inquiry and completed investigations hung as cartographic plates in Living Terrain.",
});

/**
 * Finding aid for charted maps — secondary to the Atlas journey at /atlas.
 */
export default function AtlasChartsPage() {
  return (
    <SanctuarySurface tone="atlas" room="charted-maps">
      <div className="px-6 pt-8 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-3xl">
          <Link href="/atlas" className="sanctuary-reading__link">
            ← Enter through a question
          </Link>
        </div>
      </div>
      <div className="sanctuary-reading__charts">
        <AtlasArchive />
      </div>
    </SanctuarySurface>
  );
}
