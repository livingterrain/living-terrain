"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useLayoutEffect, useMemo, useState } from "react";
import { AtlasV1 } from "@/components/atlas-v1/AtlasV1";
import {
  SanctuaryTerritory,
  formatTerritoryLabel,
} from "@/components/sanctuary/SanctuaryTerritory";
import { SanctuaryShell } from "@/components/sanctuary/SanctuaryShell";
import { SearchDialog } from "@/components/search/SearchDialog";
import { ATLAS_MODELS_DOORWAY } from "@/lib/world/orientation";
import {
  ATLAS_QUESTION_PARAM,
  parseAtlasQuestionParam,
} from "@/lib/atlas/question-links";
import {
  loadJourneyReturnSnapshot,
  JOURNEY_RETURN_RESUME_PARAM,
  JOURNEY_RETURN_RESUME_VALUE,
} from "@/lib/atlas-v1/journey-return";
import {
  ROOT_TERRITORIES,
  type RootTerritoryId,
} from "@/lib/atlas/architecture";
import type { AtlasCanonicalView } from "@/lib/canonical/atlas-view";
import type { AtlasV1QuestionId } from "@/lib/atlas-v1/content";

type Mode =
  | { kind: "entrance" }
  | { kind: "territory"; id: RootTerritoryId }
  | { kind: "journey"; questionId?: AtlasV1QuestionId };

/**
 * Living Sanctuary Atlas entrance — courtyard presentation.
 * Territory interiors use real matrix data. Journeys hand off to protected AtlasV1.
 */
export function SanctuaryAtlas({
  canonical,
}: {
  canonical: AtlasCanonicalView;
}) {
  const [mode, setMode] = useState<Mode>({ kind: "entrance" });

  const openTerritory = useCallback((id: RootTerritoryId) => {
    setMode({ kind: "territory", id });
  }, []);

  const enterJourney = useCallback((questionId?: AtlasV1QuestionId) => {
    setMode({ kind: "journey", questionId });
  }, []);

  const backToEntrance = useCallback(() => {
    setMode({ kind: "entrance" });
  }, []);

  const territories = useMemo(() => ROOT_TERRITORIES, []);

  // Deep links — presentation adapter only; AtlasV1 owns all journey logic.
  //  /atlas?question=<id>  → open that authored journey (bootstrapQuestionId)
  //  /atlas?resume=journey → mount AtlasV1, which restores the saved journey
  //                          from its own `window.location.search` handshake.
  useLayoutEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (
      params.get(JOURNEY_RETURN_RESUME_PARAM) === JOURNEY_RETURN_RESUME_VALUE
    ) {
      // Only hand off when a valid snapshot exists; otherwise stay in the courtyard.
      if (loadJourneyReturnSnapshot()) setMode({ kind: "journey" });
      return;
    }
    const questionId = parseAtlasQuestionParam(
      params.get(ATLAS_QUESTION_PARAM),
    );
    if (questionId) setMode({ kind: "journey", questionId });
  }, []);

  if (mode.kind === "journey") {
    return (
      <AtlasV1
        canonical={canonical}
        bootstrapQuestionId={mode.questionId}
        onRequestSanctuaryEntrance={backToEntrance}
        surfacePresentation="sanctuary"
      />
    );
  }

  if (mode.kind === "territory") {
    return (
      <SanctuaryTerritory
        territoryId={mode.id}
        onBack={backToEntrance}
        onEnterJourney={enterJourney}
      />
    );
  }

  return (
    <SanctuaryShell>
      <div className="lt-sanctuary sanctuary-atlas">
        <div className="sanctuary-atlas__media" aria-hidden>
          <Image
            src="/images/sanctuary/sanctuary-atlas-courtyard.webp"
            alt=""
            fill
            priority
            sizes="100vw"
          />
          <div className="sanctuary-atlas__veil" />
        </div>

        <header className="sanctuary-atlas__chrome">
          <Link href="/" className="sanctuary-nav__brand">
            <span className="sanctuary-nav__mark" aria-hidden />
            Living Terrain
          </Link>
          <p className="sanctuary-atlas__chrome-place">Atlas</p>
          <div className="sanctuary-atlas__chrome-tools">
            <SearchDialog
              variant="sanctuary"
              triggerClassName="sanctuary-nav__search"
            />
            <Link href="/join" className="sanctuary-atlas__chrome-link">
              Follow on Substack
            </Link>
          </div>
        </header>

        <div className="sanctuary-atlas__heading">
          <p className="sanctuary-atlas__kicker">Atlas</p>
          <h1 className="sanctuary-atlas__title">Root Territories</h1>
          <p className="sanctuary-atlas__sub">Permanent regions of inquiry.</p>
          <div className="sanctuary-atlas__rule" aria-hidden />
        </div>

        <ul className="sanctuary-atlas__field">
          {territories.map((territory) => (
            <li key={territory.id}>
              <button
                type="button"
                className="sanctuary-territory"
                data-id={territory.id}
                aria-label={`${formatTerritoryLabel(territory.label)}. ${territory.whisper}`}
                onClick={() => openTerritory(territory.id)}
              >
                <span className="sanctuary-territory__label">
                  {formatTerritoryLabel(territory.label)}
                </span>
                <span className="sanctuary-territory__whisper">
                  {territory.whisper}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="sanctuary-atlas__footer">
          <button
            type="button"
            className="sanctuary-btn"
            onClick={() => enterJourney()}
          >
            Enter living journeys →
          </button>
          <Link href="/atlas/charts">Charted maps →</Link>
        </div>

        <nav
          className="sanctuary-atlas__instruments"
          aria-label="Models and instruments"
        >
          <Link
            href={ATLAS_MODELS_DOORWAY.links[0].href}
            className="sanctuary-btn sanctuary-atlas__instruments-link"
          >
            Models &amp; Instruments →
          </Link>
          <p className="sanctuary-atlas__instruments-hint">
            {ATLAS_MODELS_DOORWAY.hint} Begin with the Evolutionary Spiral.
          </p>
        </nav>
      </div>
    </SanctuaryShell>
  );
}
