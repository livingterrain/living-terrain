"use client";

/**
 * Atlas entry field — root territories + living questions.
 * Phase A: territory inspect (ATTENTION = REVEAL).
 * OPEN: one territory expands into concepts, questions, charted works.
 * Does not start journeys from landmarks.
 */

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { AtlasV1QuestionId } from "@/lib/atlas-v1/content";
import {
  ROOT_TERRITORIES,
  placementsForTerritory,
  voidQuestionText,
  type QuestionPlacement,
  type RootTerritoryId,
} from "@/lib/atlas/architecture";
import {
  getTerritoryMatrix,
  type TerritoryConceptTrace,
  type TerritoryWorkTrace,
} from "@/lib/atlas/territory-landmarks";
import { TerritoryField } from "@/components/atlas-v1/TerritoryField";
import { TERRAIN_MENU } from "@/lib/world/orientation";
import { cn } from "@/lib/utils";
import "@/components/atlas-v1/atlas-field.css";
import "@/components/atlas-v1/atlas-entrance.css";
import "@/components/atlas-v1/atlas-landscape.css";

/** Atlas menu doorway — resolved from TERRAIN_MENU to keep a single authored source. */
const ATLAS_MODELS_DOORWAY =
  TERRAIN_MENU.find((destination) => destination.href === "/atlas")?.within ?? {
    label: "Models & instruments",
    hint: "Explore interactive frameworks.",
    links: [{ href: "/evolutionary-spiral", label: "Evolutionary Spiral" }],
  };

/** Intrinsic artwork size — keeps aspect ratio / prevents layout shift */
const LIVING_FIELD = {
  width: 1672,
  height: 941,
  webp: "/images/atlas/living-field.webp",
  png: "/images/atlas/living-field.png",
} as const;

function AtlasLandscapeArt() {
  return (
    <picture className="atlas-landscape__media">
      <source srcSet={LIVING_FIELD.webp} type="image/webp" />
      <img
        src={LIVING_FIELD.png}
        width={LIVING_FIELD.width}
        height={LIVING_FIELD.height}
        alt=""
        decoding="async"
        fetchPriority="high"
      />
    </picture>
  );
}

/** Quiet brass compass beneath the orientation lede. */
function AtlasOrientOrnament() {
  return (
    <svg
      className="atlas-map-head__ornament"
      viewBox="0 0 48 48"
      aria-hidden
    >
      <circle cx="24" cy="24" r="2.2" fill="currentColor" opacity="0.9" />
      <circle
        cx="24"
        cy="24"
        r="9"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.7"
        opacity="0.55"
      />
      <circle
        cx="24"
        cy="24"
        r="15.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.55"
        strokeDasharray="1.2 3.2"
        opacity="0.4"
      />
      <path
        d="M24 6.5 L24 12.5 M24 35.5 L24 41.5 M6.5 24 L12.5 24 M35.5 24 L41.5 24"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M12.8 12.8 L16.6 16.6 M31.4 31.4 L35.2 35.2 M35.2 12.8 L31.4 16.6 M16.6 31.4 L12.8 35.2"
        stroke="currentColor"
        strokeWidth="0.55"
        strokeLinecap="round"
        opacity="0.45"
      />
    </svg>
  );
}

/**
 * Subtle locus strands from the central root convergence to each territory.
 * viewBox maps 0–1000 → stage % so paths share the same box as CSS loci
 * (independent of artwork object-fit cropping).
 */
function AtlasLocusStrands() {
  return (
    <svg
      className="atlas-landscape__strands"
      viewBox="0 0 1000 1000"
      preserveAspectRatio="none"
      aria-hidden
    >
      {/* Hub ≈ artwork convergence */}
      <circle className="atlas-landscape__hub" cx="500" cy="520" r="3.2" />
      {/* Living systems — upper center (41%, 31%) */}
      <path
        className="atlas-landscape__strand"
        d="M500 520 C 480 450, 450 380, 415 312"
      />
      {/* Reality — middle right (67%, 43%) */}
      <path
        className="atlas-landscape__strand"
        d="M500 520 C 570 495, 635 455, 675 432"
      />
      {/* Participation — lower right (64%, 70%) */}
      <path
        className="atlas-landscape__strand"
        d="M500 520 C 555 575, 610 645, 645 698"
      />
      {/* Meaning — lower left (13%, 71%) */}
      <path
        className="atlas-landscape__strand"
        d="M500 520 C 385 585, 245 670, 138 708"
      />
      {/* Time — middle left (10.5%, 46%) */}
      <path
        className="atlas-landscape__strand"
        d="M500 520 C 375 500, 230 480, 112 462"
      />
    </svg>
  );
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

export type VoidSurface = "threshold" | "questions" | "rest";

type Props = {
  onChoose: (id: AtlasV1QuestionId) => void;
  surface?: VoidSurface;
};

function QuestionLine({
  placement,
  onChoose,
}: {
  placement: QuestionPlacement;
  onChoose: (id: AtlasV1QuestionId) => void;
}) {
  const text = voidQuestionText(placement.questionId);
  const open = placement.journeyOpen;

  if (!open) {
    return (
      <li className="atlas-territory__question atlas-territory__question--forming">
        <span className="atlas-territory__q-text">{text}</span>
        <span className="atlas-territory__q-state">Forming</span>
      </li>
    );
  }

  return (
    <li className="atlas-territory__question">
      <button
        type="button"
        className="atlas-territory__q-btn"
        onClick={(e) => {
          e.stopPropagation();
          onChoose(placement.questionId);
        }}
      >
        <span className="atlas-territory__q-text">{text}</span>
        {placement.disposition === "forming" && (
          <span className="atlas-territory__q-state">Forming</span>
        )}
        {placement.disposition === "primary" && (
          <span className="atlas-territory__q-state atlas-territory__q-state--alive">
            Open
          </span>
        )}
      </button>
    </li>
  );
}

function ConceptTrace({ concept }: { concept: TerritoryConceptTrace }) {
  return (
    <li className="atlas-territory__trace atlas-territory__trace--quiet">
      <span className="atlas-territory__trace-mark" aria-hidden />
      <span className="atlas-territory__trace-title">{concept.title}</span>
    </li>
  );
}

function WorkTrace({ work }: { work: TerritoryWorkTrace }) {
  return (
    <li className="atlas-territory__trace">
      <span className="atlas-territory__trace-mark" aria-hidden />
      <Link
        href={work.href}
        className="atlas-territory__trace-link"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="atlas-territory__trace-title">{work.title}</span>
      </Link>
    </li>
  );
}

function TerritoryOpenInterior({
  territoryId,
  placements,
  onChoose,
}: {
  territoryId: RootTerritoryId;
  placements: readonly QuestionPlacement[];
  onChoose: (id: AtlasV1QuestionId) => void;
}) {
  const matrix = getTerritoryMatrix(territoryId);
  const hasConcepts = matrix.concepts.length > 0;
  const hasWorks = matrix.works.length > 0;

  return (
    <div className="atlas-territory__open">
      <div className="atlas-territory__open-block">
        <p className="atlas-territory__traces-eyebrow">Alive here</p>
        {placements.length > 0 ? (
          <ul className="atlas-territory__questions">
            {placements.map((p) => (
              <QuestionLine
                key={p.questionId}
                placement={p}
                onChoose={onChoose}
              />
            ))}
          </ul>
        ) : (
          <p className="atlas-territory__empty">
            No living question journey here yet — the territory remains.
          </p>
        )}
      </div>

      {hasConcepts && (
        <div className="atlas-territory__trace-group">
          <p className="atlas-territory__traces-eyebrow">Held here</p>
          <ul className="atlas-territory__trace-list">
            {matrix.concepts.map((concept) => (
              <ConceptTrace key={concept.id} concept={concept} />
            ))}
          </ul>
        </div>
      )}

      {hasWorks && (
        <div className="atlas-territory__trace-group">
          <p className="atlas-territory__traces-eyebrow">Charted here</p>
          <ul className="atlas-territory__trace-list">
            {matrix.works.map((work) => (
              <WorkTrace key={work.id} work={work} />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function TerritorySection({
  territoryId,
  depth,
  label,
  whisper,
  placements,
  onChoose,
  inspected,
  attended,
  receded,
  onAttend,
  onLeave,
  onToggleInspect,
}: {
  territoryId: RootTerritoryId;
  depth: string;
  label: string;
  whisper: string;
  placements: readonly QuestionPlacement[];
  onChoose: (id: AtlasV1QuestionId) => void;
  inspected: boolean;
  attended: boolean;
  receded: boolean;
  onAttend: () => void;
  onLeave: () => void;
  onToggleInspect: () => void;
}) {
  const lit = inspected || attended;
  const openQuestionCount = placements.filter((p) => p.journeyOpen).length;
  const formingCount = placements.length - openQuestionCount;

  return (
    <section
      className={cn("atlas-territory", `atlas-territory--${depth}`)}
      role="listitem"
      aria-labelledby={`territory-${territoryId}`}
      data-territory={territoryId}
      data-inspected={inspected ? "true" : undefined}
      data-attended={attended ? "true" : undefined}
      data-receded={receded ? "true" : undefined}
      data-lit={lit ? "true" : undefined}
      onMouseEnter={onAttend}
      onMouseLeave={onLeave}
      onFocusCapture={onAttend}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          onLeave();
        }
      }}
    >
      <TerritoryField territoryId={territoryId} />
      <div className="atlas-territory__body">
        <button
          type="button"
          className="atlas-territory__inspect"
          aria-pressed={inspected}
          aria-label={
            inspected
              ? `${label}, open. Activate again to return to the full field.`
              : `Open ${label}`
          }
          onClick={(e) => {
            e.stopPropagation();
            onToggleInspect();
          }}
          onPointerDown={(e) => {
            // Keep document clear-handler from racing this toggle
            e.stopPropagation();
          }}
        >
          <span className="atlas-territory__locus" aria-hidden>
            <span className="atlas-territory__mark" />
          </span>
          <span className="atlas-territory__copy">
            <h2 id={`territory-${territoryId}`} className="atlas-territory__name">
              {label}
            </h2>
            <p className="atlas-territory__whisper">{whisper}</p>
            {!inspected && placements.length > 0 && (
              <p className="atlas-territory__rest-cue" aria-hidden>
                {openQuestionCount > 0
                  ? openQuestionCount === 1
                    ? "One living question"
                    : `${openQuestionCount} living questions`
                  : formingCount === 1
                    ? "One question forming"
                    : `${formingCount} questions forming`}
              </p>
            )}
            {!inspected && placements.length === 0 && (
              <p className="atlas-territory__rest-cue" aria-hidden>
                Still gathering
              </p>
            )}
          </span>
        </button>

        {inspected && (
          <TerritoryOpenInterior
            territoryId={territoryId}
            placements={placements}
            onChoose={onChoose}
          />
        )}
      </div>
    </section>
  );
}

export function TheVoid({ onChoose, surface = "threshold" }: Props) {
  const reduced = usePrefersReducedMotion();
  const isRest = surface === "rest";
  const showLanguage = !isRest;
  const ambient = !reduced && !isRest;
  /** Persistent inspect — one territory at a time */
  const [inspectedId, setInspectedId] = useState<RootTerritoryId | null>(null);
  /** Transient desktop attention (hover / focus) */
  const [attentionId, setAttentionId] = useState<RootTerritoryId | null>(null);
  const fieldRef = useRef<HTMLDivElement>(null);

  const activeId = inspectedId ?? attentionId;

  useEffect(() => {
    if (!inspectedId) return;

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Element | null;
      if (!target) return;
      if (target.closest(".atlas-territory")) return;
      if (target.closest(".terrain-menu")) return;
      if (target.closest(".atlas-thread-cue")) return;
      if (target.closest(".atlas-thread-field")) return;
      setInspectedId(null);
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [inspectedId]);

  return (
    <div
      className={cn(
        "the-void",
        isRest && "the-void--rest",
        showLanguage && "the-void--choosing",
        ambient && "the-void--alive",
      )}
      role="presentation"
      aria-hidden={isRest || undefined}
    >
      <div className="the-void-climate" aria-hidden>
        <div
          className={cn("the-void-fog", ambient && "the-void-fog--drift")}
          style={{ opacity: isRest ? 0.85 : 0.5 }}
        />
        <div
          className={cn(
            "the-void-vignette",
            ambient && "the-void-vignette--shift",
          )}
        />
        {ambient && <div className="the-void-dust" />}
        <div
          className={cn("the-void-light", isRest && "the-void-light--rest")}
          style={{
            opacity: isRest ? 0.38 : 0.62,
            transform: `scale(${isRest ? 1 : 1.02})`,
          }}
        />
      </div>

      {showLanguage && (
        <div
          className={cn(
            "the-void-language the-void-language--territories",
            !reduced && "the-void-language--enter",
          )}
        >
          <div
            className="atlas-field-map atlas-field-map--landscape"
            data-field-active={activeId ? "true" : undefined}
            data-field-open={inspectedId ? "true" : undefined}
          >
            <div className="atlas-landscape">
              <AtlasLandscapeArt />
              <div className="atlas-landscape__veil" aria-hidden />
              <AtlasLocusStrands />

              <header className="atlas-map-head atlas-map-head--orient">
                <p className="atlas-map-head__eyebrow">Atlas</p>
                <h1 className="atlas-map-head__title">Root Territories</h1>
                <p className="atlas-map-head__lede">
                  Permanent regions of inquiry. Beneath them, questions forming
                  now.
                </p>
                <AtlasOrientOrnament />
              </header>

              <div
                ref={fieldRef}
                className="atlas-territories"
                role="list"
                data-field-active={activeId ? "true" : undefined}
                data-field-open={inspectedId ? "true" : undefined}
              >
                {ROOT_TERRITORIES.map((territory) => {
                  const inspected = inspectedId === territory.id;
                  const attended =
                    !inspectedId && attentionId === territory.id;
                  return (
                    <TerritorySection
                      key={territory.id}
                      territoryId={territory.id}
                      depth={territory.depth}
                      label={territory.label}
                      whisper={territory.whisper}
                      placements={placementsForTerritory(territory.id)}
                      onChoose={onChoose}
                      inspected={inspected}
                      attended={attended}
                      receded={Boolean(inspectedId) && !inspected}
                      onAttend={() => {
                        if (inspectedId) return;
                        setAttentionId(territory.id);
                      }}
                      onLeave={() => {
                        setAttentionId((id) =>
                          id === territory.id ? null : id,
                        );
                      }}
                      onToggleInspect={() => {
                        setAttentionId(null);
                        setInspectedId((id) =>
                          id === territory.id ? null : territory.id,
                        );
                      }}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          <nav
            className="the-void-charts the-void-facets"
            aria-label="Also in the Atlas"
          >
            <p className="the-void-facets__item">
              <span className="the-void-facets__name">Living questions</span>
              <span className="the-void-facets__gloss">
                Open a territory above to find the questions forming there.
              </span>
            </p>
            <p className="the-void-facets__item">
              <span className="the-void-facets__name">Charts</span>
              <Link href="/atlas/charts" className="the-void-facets__link">
                Mapped investigations&nbsp;→
              </Link>
            </p>
            <p className="the-void-facets__item">
              <span className="the-void-facets__name">
                {ATLAS_MODELS_DOORWAY.label}
              </span>
              <span className="the-void-facets__gloss">
                Interactive frameworks for exploring recurring patterns.
              </span>
              {ATLAS_MODELS_DOORWAY.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="the-void-facets__link"
                >
                  {link.label}&nbsp;→
                </Link>
              ))}
            </p>
          </nav>
        </div>
      )}
    </div>
  );
}
