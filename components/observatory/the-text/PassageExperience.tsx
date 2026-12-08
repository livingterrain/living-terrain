"use client";

import { useEffect, useId, useMemo, useState, type KeyboardEvent } from "react";
import { TextLink } from "@/components/design-system";
import {
  INSTRUMENT_01,
  confidenceLabel,
  getEvidenceRelationsForPassage,
  getSourcesByIds,
  scholarshipStatusLabel,
  type Passage,
} from "@/lib/observatory/the-text";
import type { PassageSpeechSectionId } from "@/lib/observatory/the-text/build-passage-speech";
import { EvidenceInspect } from "./EvidenceInspect";
import { OriginalLine, useSelectedWord } from "./OriginalLine";
import { PassageSpeechUnlock } from "./PassageSpeechProvider";
import { InstrumentListen } from "./InstrumentListen";
import { SectionReadControl } from "./SectionReadControl";
import { TranslationCompare } from "./TranslationCompare";
import "@/components/observatory/observatory-studio.css";

/**
 * Study layers for Instrument 01.
 * `author-inquiry` is reserved for a future authored layer and is not rendered.
 */
type StudyLayerId =
  | "language"
  | "translation"
  | "context"
  | "interpretation"
  | "related"
  | "sources"
  | "author-inquiry";

type VisibleLayerId = Exclude<StudyLayerId, "author-inquiry">;

const LAYERS: { id: VisibleLayerId; label: string; speech: PassageSpeechSectionId }[] = [
  { id: "language", label: "Language", speech: "language" },
  { id: "translation", label: "Translations", speech: "translation" },
  { id: "context", label: "Context", speech: "context" },
  { id: "interpretation", label: "Interpretations", speech: "interpretation" },
  { id: "related", label: "Related", speech: "terrain" },
  { id: "sources", label: "Sources", speech: "open" },
];

const TRADITION_LABEL = {
  jewish: "Jewish interpretive tradition",
  christian: "Christian interpretive tradition",
  academic: "Academic / philological",
  shared: "Shared reading",
} as const;

const TERRAIN_KIND = {
  scripture: "Opened by the text",
  concept: "Concept",
  essay: "Essay",
  question: "Question",
  atlas: "Atlas",
  note: "Note",
} as const;

function isVisibleLayer(value: string): value is VisibleLayerId {
  return LAYERS.some((layer) => layer.id === value);
}

function citedSourceIds(
  passage: Passage,
  relationSourceIds: string[],
): string[] {
  const ids: string[] = [];
  const add = (id?: string) => {
    if (id) ids.push(id);
  };
  const addAll = (list?: readonly string[]) => {
    list?.forEach(add);
  };

  add(passage.englishPrimary.sourceId);
  add(passage.original.sourceId);
  passage.translations.forEach((item) => add(item.sourceId));
  passage.sections.languageNotes.forEach((note) => addAll(note.sourceIds));
  passage.sections.context.forEach((block) => addAll(block.sourceIds));
  passage.sections.interpretation.forEach((group) => {
    group.readings.forEach((reading) => {
      addAll(reading.sourceIds);
      reading.claims?.forEach((claim) => addAll(claim.sourceIds));
    });
  });
  passage.words.forEach((word) => {
    addAll(word.sourceIds);
    addAll(word.formClaim?.sourceIds);
    addAll(word.translationClaim?.sourceIds);
    word.occurrenceNotes?.forEach((note) => addAll(note.sourceIds));
    word.semanticRange.senses.forEach((sense) => addAll(sense.sourceIds));
  });
  addAll(relationSourceIds);
  return [...new Set(ids)];
}

export function PassageExperience({ passage }: { passage: Passage }) {
  const [layer, setLayer] = useState<VisibleLayerId>("language");
  const [selectedId, setSelectedId] = useSelectedWord();
  const tabBase = useId();

  useEffect(() => {
    const apply = () => {
      const id = window.location.hash.replace(/^#/, "");
      if (isVisibleLayer(id)) setLayer(id);
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  function selectLayer(next: VisibleLayerId) {
    setLayer(next);
    const url = `${window.location.pathname}${window.location.search}#${next}`;
    window.history.replaceState(null, "", url);
  }

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const delta = event.key === "ArrowRight" ? 1 : -1;
    const next = LAYERS[(index + delta + LAYERS.length) % LAYERS.length];
    selectLayer(next.id);
    document.getElementById(`${tabBase}-${next.id}`)?.focus();
  }

  const visibleTranslations = passage.translations.filter(
    (item) => item.visibleInCompare !== false,
  );
  const evidenceRelations = getEvidenceRelationsForPassage(passage.slug);
  const sources = getSourcesByIds(
    citedSourceIds(
      passage,
      evidenceRelations.flatMap(({ relation }) => relation.sourceIds ?? []),
    ),
  );
  const active = LAYERS.find((item) => item.id === layer) ?? LAYERS[0];
  const unlocked = useMemo(
    () => ["text", active.speech] as const,
    [active.speech],
  );

  return (
    <article className="obs-instrument">
      <PassageSpeechUnlock unlocked={unlocked} />
      <header>
        <TextLink href="/observatory/the-text" className="obs-instrument__back">
          ← The Text
        </TextLink>
        <p className="obs-instrument__kicker">
          {passage.scholarshipStatus
            ? scholarshipStatusLabel(passage.scholarshipStatus)
            : passage.status === "prototype"
              ? "Prototype"
              : "Passage"}
          {passage.scholarshipStatus === "verified-core" ? " · Research continues" : ""}
          {" · "}
          {passage.language === "hebrew" ? "Hebrew" : "Greek"}
        </p>
      </header>

      <div className="obs-study">
        <section className="obs-study__manuscript" aria-labelledby="obs-text-english">
          <div className="obs-study__head">
            <div>
              <h1 id="obs-text-english" className="obs-study__ref">
                {passage.reference}
              </h1>
              <p className="obs-study__passage-meta">{passage.themes.join(" · ")}</p>
            </div>
            <div className="obs-study__controls">
              <SectionReadControl sectionId="text" />
              <InstrumentListen
                reading={{
                  id: passage.id,
                  reference: passage.reference,
                  englishText: passage.englishPrimary.text,
                  englishLabel: passage.englishPrimary.label,
                }}
              />
            </div>
          </div>
          <OriginalLine
            passage={passage}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
          <blockquote className="obs-study__english">
            {passage.englishPrimary.text}
          </blockquote>
          <p className="obs-study__caption">
            {passage.englishPrimary.label}
            {" · "}
            {passage.englishPrimary.attribution}
          </p>
        </section>

        <div>
          <div
            className="obs-study__tabs"
            role="tablist"
            aria-label="Study layers"
          >
            {LAYERS.map((item, index) => (
              <button
                key={item.id}
                id={`${tabBase}-${item.id}`}
                type="button"
                role="tab"
                aria-selected={layer === item.id}
                aria-controls={`${tabBase}-panel-${item.id}`}
                tabIndex={layer === item.id ? 0 : -1}
                onClick={() => selectLayer(item.id)}
                onKeyDown={(event) => onTabKey(event, index)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div
            id={`${tabBase}-panel-${layer}`}
            role="tabpanel"
            aria-labelledby={`${tabBase}-${layer}`}
            className="obs-study__panel"
            tabIndex={0}
          >
            <div className="obs-study__read">
              <SectionReadControl sectionId={active.speech} />
            </div>
            {layer === "language" && (
              <LanguageLayer passage={passage} />
            )}
            {layer === "translation" && (
              <TranslationLayer
                passage={passage}
                translations={visibleTranslations}
              />
            )}
            {layer === "context" && <ContextLayer passage={passage} />}
            {layer === "interpretation" && (
              <InterpretationLayer passage={passage} />
            )}
            {layer === "related" && (
              <RelatedLayer
                passage={passage}
                evidenceRelations={evidenceRelations}
              />
            )}
            {layer === "sources" && (
              <SourcesLayer passage={passage} sources={sources} />
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function LanguageLayer({ passage }: { passage: Passage }) {
  return (
    <>
      <p className="obs-study__stratum">Linguistic evidence</p>
      <ul>
        {passage.sections.languageNotes.map((note) => (
          <li key={note.id} className="obs-study__block">
            <p>{note.text}</p>
            <EvidenceInspect claim={note} />
          </li>
        ))}
      </ul>
      <p className="obs-study__whisper">{passage.semanticRangeNote}</p>
    </>
  );
}

function TranslationLayer({
  passage,
  translations,
}: {
  passage: Passage;
  translations: Passage["translations"];
}) {
  return (
    <>
      <p className="obs-study__stratum">Translation choices</p>
      {passage.translationFraming && <p>{passage.translationFraming}</p>}
      <TranslationCompare
        translations={translations}
        primaryId={translations[0]?.id ?? "asv"}
        preferredRightId="ylt"
      />
      {passage.translationAside && (
        <p className="obs-study__whisper">{passage.translationAside}</p>
      )}
    </>
  );
}

function ContextLayer({ passage }: { passage: Passage }) {
  return (
    <>
      <p className="obs-study__stratum">Historical and literary setting</p>
      {passage.sections.context.map((block) => (
        <div key={block.title} className="obs-study__block">
          <h3>{block.title}</h3>
          <p>{block.body}</p>
          <EvidenceInspect
            claim={{
              id: `ctx-${block.title}`,
              text: block.body,
              category: block.category,
              confidence: block.confidence,
              sourceIds: block.sourceIds,
              verificationStatus: block.verificationStatus,
              title: block.title,
            }}
          />
        </div>
      ))}
    </>
  );
}

function InterpretationLayer({ passage }: { passage: Passage }) {
  return (
    <>
      <p className="obs-study__whisper">
        Readings below are attributed voices within traditions — not linguistic
        facts, and not a single consensus for each tradition. Jewish
        interpretation of the Hebrew Bible is not an “alternative” to a
        Christian default.
      </p>
      {passage.sections.interpretation.map((group) => (
        <section key={group.tradition} className="obs-study__group">
          <h3>{group.label || TRADITION_LABEL[group.tradition]}</h3>
          {group.readings.map((reading) => (
            <article key={reading.id} className="obs-study__reading">
              <p className="obs-study__passage-meta">
                {confidenceLabel(reading.confidence)}
              </p>
              <h3>
                {reading.interpreter
                  ? reading.work
                    ? `${reading.interpreter} — ${reading.work}`
                    : reading.interpreter
                  : group.label}
              </h3>
              <p>{reading.body}</p>
              <EvidenceInspect
                claim={{
                  id: reading.id,
                  text: reading.body,
                  category:
                    group.tradition === "academic"
                      ? "scholarly-interpretation"
                      : "interpretive-tradition",
                  confidence: reading.confidence,
                  sourceIds: reading.sourceIds,
                  verificationStatus: reading.verificationStatus,
                  title: reading.interpreter ?? group.label,
                }}
              />
            </article>
          ))}
        </section>
      ))}
    </>
  );
}

function RelatedLayer({
  passage,
  evidenceRelations,
}: {
  passage: Passage;
  evidenceRelations: ReturnType<typeof getEvidenceRelationsForPassage>;
}) {
  return (
    <>
      {evidenceRelations.length > 0 && (
        <section className="obs-study__group">
          <h3>Related texts</h3>
          {evidenceRelations.map(
            ({ relation, target, visitorClaim, kindLabel, inspectClaim, fromSource }) => (
              <article
                key={`${relation.id}-${fromSource ? "fwd" : "rev"}`}
                className="obs-study__relation"
              >
                <p className="obs-study__passage-meta">{kindLabel}</p>
                <h3>{target.reference}</h3>
                <p>{visitorClaim}</p>
                <EvidenceInspect claim={inspectClaim} />
                <TextLink href={`/observatory/the-text/${target.slug}`}>
                  Open {target.reference}
                </TextLink>
              </article>
            ),
          )}
        </section>
      )}
      <section className="obs-study__group">
        <h3>Exploratory connections</h3>
        <p className="obs-study__whisper">
          The textual evidence ends here. What follows are relationships opened
          by the passage — not equivalences, and not linguistic conclusions.
        </p>
        {passage.sections.terrain.map((link) => (
          <article key={link.label} className="obs-study__relation">
            <p className="obs-study__passage-meta">
              {TERRAIN_KIND[link.kind]} · Exploratory
            </p>
            <h3>{link.label}</h3>
            {link.note && <p>{link.note}</p>}
            {link.href && <TextLink href={link.href}>Follow</TextLink>}
          </article>
        ))}
      </section>
    </>
  );
}

function SourcesLayer({
  passage,
  sources,
}: {
  passage: Passage;
  sources: ReturnType<typeof getSourcesByIds>;
}) {
  return (
    <>
      <section className="obs-study__group">
        <h3>What remains open</h3>
        {passage.sections.remainsOpen.map((item) => (
          <article key={item.question} className="obs-study__block">
            <h3>{item.question}</h3>
            <p>{item.whyOpen}</p>
          </article>
        ))}
      </section>
      <section className="obs-study__group">
        <h3>Sources cited in this passage</h3>
        <p className="obs-study__whisper">
          Citations also stay attached to the individual claims in each layer.
        </p>
        {sources.map((source) => (
          <article key={source.id} className="obs-study__source">
            <h3>{source.shortCitation}</h3>
            <p>{source.fullCitation}</p>
            {source.visitorNote && (
              <p className="obs-study__whisper">{source.visitorNote}</p>
            )}
          </article>
        ))}
      </section>
      <details className="obs-study__method">
        <summary>{INSTRUMENT_01.methodTitle}</summary>
        {INSTRUMENT_01.methodBody.map((para) => (
          <p key={para.slice(0, 48)}>{para}</p>
        ))}
      </details>
    </>
  );
}
