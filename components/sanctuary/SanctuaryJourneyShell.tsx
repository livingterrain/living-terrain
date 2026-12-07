"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { SanctuaryShell } from "@/components/sanctuary/SanctuaryShell";
import { VOID_QUESTIONS } from "@/lib/atlas-v1/questions";
import { isJourneyOpen } from "@/lib/atlas/architecture";
import type { AtlasV1QuestionId } from "@/lib/atlas-v1/content";
import "@/components/sanctuary/sanctuary-journey.css";

/**
 * Sanctuary presentation wrapper for the protected Atlas journey.
 * Pure chrome + backdrop + (optional) question chooser. It never touches
 * journey state or click wiring — AtlasV1 owns that and passes children through.
 */
export function SanctuaryJourneyShell({
  children,
  showQuestions,
  onChoose,
  onRequestSanctuaryEntrance,
}: {
  children: ReactNode;
  /** True when no journey is active: show the sanctuary question chooser. */
  showQuestions: boolean;
  onChoose: (questionId: AtlasV1QuestionId) => void;
  onRequestSanctuaryEntrance?: () => void;
}) {
  return (
    <SanctuaryShell>
      <div className="lt-sanctuary sanctuary-journey">
        <div className="sanctuary-journey__backdrop" aria-hidden />

        <header className="sanctuary-journey__chrome">
          <Link href="/" className="sanctuary-nav__brand">
            <span className="sanctuary-nav__mark" aria-hidden />
            Living Terrain
          </Link>
          <p className="sanctuary-journey__place">Atlas · Living journeys</p>
          {onRequestSanctuaryEntrance ? (
            <button
              type="button"
              className="sanctuary-journey__return"
              onClick={onRequestSanctuaryEntrance}
            >
              Return to sanctuary Atlas →
            </button>
          ) : (
            <span />
          )}
        </header>

        {showQuestions ? (
          <section
            className="sanctuary-journey__questions"
            aria-label="Living questions"
          >
            <p className="sanctuary-journey__kicker">Living journeys</p>
            <h1 className="sanctuary-journey__title">Where would you like to begin?</h1>
            <div className="sanctuary-journey__rule" aria-hidden />
            <ul className="sanctuary-journey__list">
              {VOID_QUESTIONS.map((q) => {
                const open = isJourneyOpen(q.id);
                return (
                  <li key={q.id}>
                    {open ? (
                      <button
                        type="button"
                        className="sanctuary-journey__question"
                        onClick={() => onChoose(q.id)}
                      >
                        {q.text}
                      </button>
                    ) : (
                      <span className="sanctuary-journey__question sanctuary-journey__question--forming">
                        {q.text}
                        <em> Forming</em>
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}

        {children}
      </div>
    </SanctuaryShell>
  );
}
