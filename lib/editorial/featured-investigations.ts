import featured from "@/data/editorial/featured-investigations.json";
import assignments from "@/data/publications/essay-threads.json";
import { THREAD_IDS, type ThreadId } from "@/lib/threads/vocabulary";

export type FeaturedInvestigationStatus = "active" | "developing" | "historical";

export interface FeaturedInvestigation {
  threadId: ThreadId;
  question: string;
  context: string;
  /** Published essay already assigned to threadId. Omitted when that bond is not in the registry. */
  essaySlug?: string;
  status: FeaturedInvestigationStatus;
}

const THREAD_SET = new Set<string>(THREAD_IDS);

const ESSAY_THREADS = new Map<string, readonly string[]>(
  assignments.assignments.map((row) => [row.slug, row.threadIds]),
);

function isThreadId(value: string): value is ThreadId {
  return THREAD_SET.has(value);
}

function verifiedEssaySlug(
  threadId: ThreadId,
  essaySlug: string | undefined,
): string | undefined {
  if (!essaySlug) return undefined;
  const threads = ESSAY_THREADS.get(essaySlug);
  return threads?.includes(threadId) ? essaySlug : undefined;
}

function toInvestigation(item: {
  threadId: string;
  question: string;
  context: string;
  essaySlug?: string;
  status?: string;
}): FeaturedInvestigation | null {
  if (!isThreadId(item.threadId)) return null;
  const essaySlug = verifiedEssaySlug(item.threadId, item.essaySlug);
  return {
    threadId: item.threadId,
    question: item.question,
    context: item.context,
    ...(essaySlug ? { essaySlug } : {}),
    status: (item.status as FeaturedInvestigationStatus) ?? "active",
  };
}

/**
 * Homepage featured inquiries. Refresh `data/editorial/featured-investigations.json`
 * — the homepage component does not hardcode the questions.
 * An item is omitted when its Thread is unknown. An essay slug is kept only
 * when essay-threads.json already assigns that essay to the Thread.
 */
export function getFeaturedInvestigations(): readonly FeaturedInvestigation[] {
  return featured.items.flatMap((item) => {
    const investigation = toInvestigation(item);
    return investigation ? [investigation] : [];
  });
}

/** Prior homepage inquiries, kept out of the current rotation. */
export function getRetainedInvestigations(): readonly FeaturedInvestigation[] {
  return featured.retained.flatMap((item) => {
    const investigation = toInvestigation(item);
    return investigation ? [investigation] : [];
  });
}
