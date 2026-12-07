import Link from "next/link";
import type { ReactNode } from "react";
import { SanctuaryShell } from "./SanctuaryShell";
import { SanctuarySurface } from "./SanctuaryReadingShell";
import "./sanctuary-reading.css";

/**
 * Sanctuary status surfaces — not-found, route error, and loading.
 * Same palette and chrome as the rest of the Sanctuary, so an unexpected state
 * never drops the visitor into the older dark/cosmic presentation.
 */

/** Quiet arrival field shown while a route resolves. No nav, no copy, no motion beyond a breath. */
export function SanctuaryLoading() {
  return (
    <SanctuaryShell>
      <div
        className="lt-sanctuary sanctuary-status"
        role="status"
        aria-label="Arriving"
      >
        <span className="sr-only">Arriving…</span>
        <span className="sanctuary-status__dot" aria-hidden />
      </div>
    </SanctuaryShell>
  );
}

interface StatusProps {
  room: "not-found" | "route-error";
  kicker: string;
  title: string;
  whisper: string;
  children: ReactNode;
}

function SanctuaryStatus({ room, kicker, title, whisper, children }: StatusProps) {
  return (
    <SanctuarySurface room={room}>
      <div className="sanctuary-reading__room" data-measure="narrow">
        <header className="sanctuary-reading__head">
          <p className="sanctuary-reading__kicker">{kicker}</p>
          <h1 className="sanctuary-reading__title">{title}</h1>
          <div className="sanctuary-reading__rule" aria-hidden />
          <p className="sanctuary-reading__whisper">{whisper}</p>
        </header>
        <nav
          className="sanctuary-reading__return"
          aria-label="Continue wandering"
        >
          {children}
        </nav>
      </div>
    </SanctuarySurface>
  );
}

export function SanctuaryNotFound() {
  return (
    <SanctuaryStatus
      room="not-found"
      kicker="404"
      title="Page not found"
      whisper="This path leads nowhere — yet."
    >
      <Link href="/" className="sanctuary-reading__link">
        Return to the threshold →
      </Link>
      <Link href="/atlas" className="sanctuary-reading__link">
        Enter the Atlas →
      </Link>
    </SanctuaryStatus>
  );
}
