"use client";

import Link from "next/link";
import { useEffect } from "react";
import { SanctuarySurface } from "@/components/sanctuary";

/**
 * Route-level error boundary for the public site — rendered in Sanctuary chrome
 * so a failure never falls back to the legacy dark presentation.
 */
export default function SiteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <SanctuarySurface room="route-error">
      <div className="sanctuary-reading__room" data-measure="narrow">
        <header className="sanctuary-reading__head">
          <p className="sanctuary-reading__kicker">Interrupted</p>
          <h1 className="sanctuary-reading__title">The path faltered</h1>
          <div className="sanctuary-reading__rule" aria-hidden />
          <p className="sanctuary-reading__whisper">
            Something did not load as it should. You can try again, or wander
            elsewhere.
          </p>
        </header>
        <nav className="sanctuary-reading__return" aria-label="Continue wandering">
          <button type="button" className="sanctuary-reading__action" onClick={reset}>
            Try again →
          </button>
          <Link href="/" className="sanctuary-reading__link">
            Return to the threshold →
          </Link>
        </nav>
      </div>
    </SanctuarySurface>
  );
}
