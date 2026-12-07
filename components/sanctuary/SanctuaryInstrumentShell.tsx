import type { ReactNode } from "react";
import { SanctuaryNav } from "./SanctuaryNav";
import { SanctuaryShell } from "./SanctuaryShell";
import "./sanctuary-instrument.css";

/**
 * Sanctuary chrome for instrument rooms — The Text, the Evolutionary Spiral.
 *
 * Wrapper only. Provides Sanctuary fonts, the forest field and SanctuaryNav, and
 * re-binds legacy colour tokens (scoped) so the instrument renders in Sanctuary
 * colour. Children — including their own `Room`, layout, behaviour and CSS — are
 * passed through untouched.
 *
 * Deliberately does NOT use `.lt-sanctuary`: its universal `font-family: inherit`
 * would flatten instrument typography (Hebrew / Greek original-language faces).
 */
export function SanctuaryInstrumentShell({
  children,
  room,
  tone = "forest",
}: {
  children: ReactNode;
  /** Data hook for QA / styling variants. */
  room?: string;
  tone?: "forest" | "atlas";
}) {
  return (
    <SanctuaryShell>
      <div className="sanctuary-instrument" data-room={room}>
        <SanctuaryNav tone={tone} />
        {children}
      </div>
    </SanctuaryShell>
  );
}
