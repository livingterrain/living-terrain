"use client";

import Image from "next/image";
import Link from "next/link";
import { SanctuaryNav } from "@/components/sanctuary/SanctuaryNav";
import { SanctuaryShell } from "@/components/sanctuary/SanctuaryShell";
import { type RootTerritoryId } from "@/lib/atlas/architecture";
import { getTerritoryMatrix } from "@/lib/atlas/territory-landmarks";
import { VOID_QUESTIONS } from "@/lib/atlas-v1/questions";
import type { AtlasV1QuestionId } from "@/lib/atlas-v1/content";

const SMALL_WORDS = new Set(["and", "of", "the", "in", "to", "a", "an"]);

/**
 * Presentation-only Title Case ("Living systems" → "Living Systems",
 * "Time / emergence" → "Time / Emergence"). Canon labels are unchanged.
 */
export function formatTerritoryLabel(label: string): string {
  return label
    .split(" ")
    .map((word, i) => {
      if (!word || word === "/" || word === "&") return word;
      if (i > 0 && SMALL_WORDS.has(word.toLowerCase())) return word.toLowerCase();
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

/**
 * Territory environmental plates. Living Systems is the approved original;
 * the other four are exploratory (pending Chelsea review) — see
 * docs/references/visual/accepted/living-sanctuary/territories/README.md.
 */
const TERRITORY_MEDIA: Partial<Record<RootTerritoryId, string>> = {
  "r1-living-systems": "/images/sanctuary/sanctuary-living-systems-garden.webp",
  "r2-reality-structure": "/images/sanctuary/territories/sanctuary-territory-reality-structure.webp",
  "r3-participation": "/images/sanctuary/territories/sanctuary-territory-participation.webp",
  "r4-meaning-orientation": "/images/sanctuary/territories/sanctuary-territory-meaning-orientation.webp",
  "r5-time-emergence": "/images/sanctuary/territories/sanctuary-territory-time-emergence.webp",
};

/**
 * Sanctuary territory interior — real getTerritoryMatrix content only.
 */
export function SanctuaryTerritory({
  territoryId,
  onBack,
  onEnterJourney,
}: {
  territoryId: RootTerritoryId;
  onBack: () => void;
  onEnterJourney: (questionId?: AtlasV1QuestionId) => void;
}) {
  const matrix = getTerritoryMatrix(territoryId);
  const label = formatTerritoryLabel(matrix.label);
  const media = TERRITORY_MEDIA[territoryId];

  const questions = matrix.questions.map((q) => ({
    ...q,
    prompt: VOID_QUESTIONS.find((item) => item.id === q.questionId)?.text ?? q.questionId,
  }));

  return (
    <SanctuaryShell>
      <div className="lt-sanctuary sanctuary-territory-page">
        <SanctuaryNav />
        <header className="sanctuary-territory-hero">
          <div className="sanctuary-territory-hero__ornament" aria-hidden />
          <div className="sanctuary-territory-hero__text">
            <p className="sanctuary-crumb">
              <button type="button" onClick={onBack}>
                Atlas
              </button>
              {` / ${label}`}
            </p>
            <h1 className="sanctuary-territory-hero__title">{label}</h1>
            <p className="sanctuary-territory-hero__whisper">{matrix.whisper}</p>
          </div>
        </header>

        <div
          className="sanctuary-territory-body"
          data-has-media={media ? "true" : "false"}
        >
          {media ? (
            <div className="sanctuary-territory-body__media" aria-hidden>
              <Image
                src={media}
                alt=""
                width={1200}
                height={900}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          ) : null}

          <div className="sanctuary-territory-body__panel sanctuary-surface--parchment">
            {questions.length > 0 ? (
              <section className="sanctuary-panel-block" aria-labelledby="living-questions">
                <h2 id="living-questions">Living questions</h2>
                <ul className="sanctuary-panel-list">
                  {questions.map((q) => (
                    <li key={q.questionId}>
                      {q.journeyOpen ? (
                        <button
                          type="button"
                          onClick={() => onEnterJourney(q.questionId as AtlasV1QuestionId)}
                        >
                          <span>{q.prompt}</span>
                          <span className="meta">{q.disposition}</span>
                        </button>
                      ) : (
                        <span className="sanctuary-panel-list__static">
                          <span>{q.prompt}</span>
                          <span className="meta">held</span>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {matrix.concepts.length > 0 ? (
              <section className="sanctuary-panel-block" aria-labelledby="held-here">
                <h2 id="held-here">Held here</h2>
                <ul className="sanctuary-panel-list">
                  {matrix.concepts.map((c) => (
                    <li key={c.id}>
                      <span className="sanctuary-panel-list__static">{c.title}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {matrix.works.length > 0 ? (
              <section className="sanctuary-panel-block" aria-labelledby="related-writing">
                <h2 id="related-writing">Related writing</h2>
                <ul className="sanctuary-panel-list">
                  {matrix.works.map((work) => (
                    <li key={work.id}>
                      {work.href ? (
                        <Link href={work.href}>
                          <span>{work.title}</span>
                          <span aria-hidden>→</span>
                        </Link>
                      ) : (
                        <span className="sanctuary-panel-list__static">{work.title}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <p className="sanctuary-territory-body__cta">
              <button
                type="button"
                className="sanctuary-btn sanctuary-btn--ink"
                onClick={() => onEnterJourney()}
              >
                Enter living journeys →
              </button>
            </p>
          </div>
        </div>
      </div>
    </SanctuaryShell>
  );
}
