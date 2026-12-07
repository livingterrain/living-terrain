"use client";

import Image from "next/image";
import Link from "next/link";
import { SanctuaryNav } from "@/components/sanctuary/SanctuaryNav";
import { SanctuaryShell } from "@/components/sanctuary/SanctuaryShell";
import { getTerritoryMatrix } from "@/lib/atlas/territory-landmarks";
import { VOID_QUESTIONS } from "@/lib/atlas-v1/questions";
import type { AtlasV1QuestionId } from "@/lib/atlas-v1/content";

export function SanctuaryLivingSystems({
  onBack,
  onEnterJourney,
}: {
  onBack: () => void;
  onEnterJourney: (questionId?: AtlasV1QuestionId) => void;
}) {
  const matrix = getTerritoryMatrix("r1-living-systems");

  const questions = matrix.questions.map((q) => {
    const voidQ = VOID_QUESTIONS.find((item) => item.id === q.questionId);
    return {
      ...q,
      prompt: voidQ?.text ?? q.questionId,
    };
  });

  return (
    <SanctuaryShell>
    <div className="lt-sanctuary sanctuary-territory-page">
      <SanctuaryNav />
      <header className="sanctuary-territory-hero">
        <div>
          <p className="sanctuary-crumb">
            <button type="button" onClick={onBack}>
              Atlas
            </button>
            {" / Living Systems"}
          </p>
          <h1 className="sanctuary-territory-hero__title">{matrix.label}</h1>
          <p className="sanctuary-territory-hero__whisper">{matrix.whisper}</p>
        </div>
        <div className="sanctuary-territory-hero__ornament" aria-hidden>
          <Image
            src="/images/sanctuary/sanctuary-botanical-ornaments.webp"
            alt=""
            width={560}
            height={320}
          />
        </div>
      </header>

      <div className="sanctuary-territory-body">
        <div className="sanctuary-territory-body__media" aria-hidden>
          <Image
            src="/images/sanctuary/sanctuary-living-systems-garden.webp"
            alt=""
            width={1200}
            height={900}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>

        <div className="sanctuary-territory-body__panel sanctuary-surface--parchment">
          <section className="sanctuary-panel-block" aria-labelledby="living-questions">
            <h2 id="living-questions">Living questions</h2>
            <ul className="sanctuary-panel-list">
              {questions.map((q) => (
                <li key={q.questionId}>
                  {q.journeyOpen ? (
                    <button
                      type="button"
                      onClick={() =>
                        onEnterJourney(q.questionId as AtlasV1QuestionId)
                      }
                    >
                      <span>{q.prompt}</span>
                      <span className="meta">{q.disposition}</span>
                    </button>
                  ) : (
                    <span
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: "0.75rem",
                        padding: "0.85rem 0",
                        fontFamily: "var(--sanctuary-reading)",
                      }}
                    >
                      <span>{q.prompt}</span>
                      <span className="meta">held</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section className="sanctuary-panel-block" aria-labelledby="held-here">
            <h2 id="held-here">Held here</h2>
            <ul className="sanctuary-panel-list">
              {matrix.concepts.map((c) => (
                <li key={c.id}>
                  <span
                    style={{
                      display: "block",
                      padding: "0.85rem 0",
                      fontFamily: "var(--sanctuary-reading)",
                    }}
                  >
                    {c.title}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="sanctuary-panel-block" aria-labelledby="charted-here">
            <h2 id="charted-here">Related writing</h2>
            <ul className="sanctuary-panel-list">
              {matrix.works.map((work) => (
                <li key={work.id}>
                  {work.href ? (
                    <Link href={work.href}>
                      <span>{work.title}</span>
                      <span aria-hidden>→</span>
                    </Link>
                  ) : (
                    <span
                      style={{
                        display: "block",
                        padding: "0.85rem 0",
                        fontFamily: "var(--sanctuary-reading)",
                      }}
                    >
                      {work.title}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <p style={{ marginTop: "1.75rem" }}>
            <button
              type="button"
              className="sanctuary-btn"
              style={{ color: "var(--sanctuary-ink)", borderColor: "color-mix(in srgb, var(--sanctuary-ink) 35%, transparent)" }}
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
