import type { ReactNode } from "react";
import { cinzel, cormorantGaramond, ebGaramond } from "@/app/fonts/load";
import "@/app/sanctuary.css";

/**
 * Ensures next/font CSS variables are present on every Sanctuary surface.
 * Without these classes, `--font-cormorant-garamond` etc. are undefined and
 * `font-family: var(--sanctuary-display)` becomes invalid — falling through to Inter.
 */
export function SanctuaryShell({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`lt-sanctuary-fonts ${cormorantGaramond.variable} ${ebGaramond.variable} ${cinzel.variable} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
