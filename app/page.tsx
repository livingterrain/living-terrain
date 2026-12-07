import type { Metadata } from "next";
import { SanctuaryHome } from "@/components/sanctuary/SanctuaryHome";
import { siteConfig } from "@/lib/content/data";
import { withCanonical } from "@/lib/seo";
import { cinzel, cormorantGaramond, ebGaramond } from "@/app/fonts/load";
import "./sanctuary.css";

export const metadata: Metadata = withCanonical("/", {
  title: siteConfig.title,
  description: siteConfig.description,
});

/**
 * Living Sanctuary homepage prototype (Sprint 02 experimental branch).
 * Accepted Phase 2.3 / HomeV2 constellation remains on other branches.
 */
export default function HomePage() {
  return (
    <div
      className={`${cormorantGaramond.variable} ${cinzel.variable} ${ebGaramond.variable}`}
    >
      <SanctuaryHome />
    </div>
  );
}
