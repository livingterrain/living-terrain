import type { ReactNode } from "react";
import { cinzel, cormorantGaramond, ebGaramond } from "@/app/fonts/load";
import "@/components/atlas-v1/atlas-typography.css";

/**
 * Atlas-scoped typography prototype (Phase 2.2).
 * Loads Cormorant Garamond, Cinzel, and EB Garamond only under /atlas*.
 * Does not affect homepage or Observatory.
 */
export default function AtlasLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className={`atlas-typo-root ${cormorantGaramond.variable} ${cinzel.variable} ${ebGaramond.variable}`}
    >
      {children}
    </div>
  );
}
