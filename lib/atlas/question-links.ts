/**
 * Question deep links — navigation adapter only.
 *
 * A specific question opens its authored Atlas journey via `/atlas?question=<id>`.
 * The courtyard (`SanctuaryAtlas`) reads the param and hands the id to AtlasV1 as
 * `bootstrapQuestionId` — the same path as the in-room question chooser. This
 * module invents no relationships: only ids already present in `VOID_QUESTIONS`
 * with an open journey (`QUESTION_PLACEMENTS`) resolve.
 */

import type { AtlasV1QuestionId } from "@/lib/atlas-v1/content";
import { VOID_QUESTIONS } from "@/lib/atlas-v1/questions";
import { isJourneyOpen } from "@/lib/atlas/architecture";

export const ATLAS_QUESTION_PARAM = "question";

/**
 * Content question hub slugs (`/questions/:slug`, Atlas `type: "question"`)
 * whose text is the same authored question as a Void journey.
 * Other hub slugs (`what-is-a-place`, `can-language-hold-the-unsayable`) have
 * no authored journey and continue to the Atlas entrance.
 *
 * Mirrored as literal redirects in `next.config.ts`
 * (checked by `scripts/test-question-links.ts`).
 */
export const QUESTION_SLUG_TO_JOURNEY: Readonly<Record<string, AtlasV1QuestionId>> =
  {
    "what-lies-beneath-perception": "beneath-perception",
    "how-do-we-inhabit-time": "inhabit-time",
  };

export function atlasQuestionHref(questionId: AtlasV1QuestionId): string {
  return `/atlas?${ATLAS_QUESTION_PARAM}=${questionId}`;
}

/** Href for a content question slug: its journey when authored, else the Atlas. */
export function atlasHrefForQuestionSlug(slug: string): string {
  const id = QUESTION_SLUG_TO_JOURNEY[slug];
  return id ? atlasQuestionHref(id) : "/atlas";
}

/** Validate a raw `?question=` value; null when unknown or journey not open. */
export function parseAtlasQuestionParam(
  value: string | null | undefined,
): AtlasV1QuestionId | null {
  if (!value) return null;
  const match = VOID_QUESTIONS.find((q) => q.id === value);
  if (!match || !isJourneyOpen(match.id)) return null;
  return match.id;
}
