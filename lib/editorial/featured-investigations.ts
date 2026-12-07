import featured from "@/data/editorial/featured-investigations.json";
import { THREAD_IDS, type ThreadId } from "@/lib/threads/vocabulary";

export type FeaturedInvestigationStatus = "active" | "developing" | "historical";

export interface FeaturedInvestigation {
  threadId: ThreadId;
  question: string;
  context: string;
  status: FeaturedInvestigationStatus;
}

const THREAD_SET = new Set<string>(THREAD_IDS);

function isThreadId(value: string): value is ThreadId {
  return THREAD_SET.has(value);
}

/**
 * Homepage featured inquiries — loaded from authored JSON so Chelsea can
 * refresh the list without rewriting the homepage component.
 */
export function getFeaturedInvestigations(): readonly FeaturedInvestigation[] {
  return featured.items
    .filter((item) => isThreadId(item.threadId))
    .map((item) => ({
      threadId: item.threadId as ThreadId,
      question: item.question,
      context: item.context,
      status: (item.status as FeaturedInvestigationStatus) ?? "active",
    }));
}
