import type { Metadata } from "next";
import { withCanonical } from "@/lib/seo";
import { SanctuaryObservatory } from "@/components/sanctuary/SanctuaryObservatory";
import { cinzel, cormorantGaramond, ebGaramond } from "@/app/fonts/load";
import "@/app/sanctuary.css";

export const metadata: Metadata = withCanonical("/observatory", {
  title: "The Observatory",
  description:
    "Ideas and investigations still forming — research as it exists before it becomes a map.",
});

/**
 * Living Sanctuary Observatory hub prototype (Sprint 02).
 * Nested Observatory routes keep existing surfaces.
 */
export default function ObservatoryPage() {
  return (
    <div
      className={`${cormorantGaramond.variable} ${cinzel.variable} ${ebGaramond.variable}`}
    >
      <SanctuaryObservatory />
    </div>
  );
}
