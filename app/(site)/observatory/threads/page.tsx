import { redirect } from "next/navigation";

/**
 * Compatibility only. Essay Threads live at `/threads` (lib/threads/vocabulary.ts).
 * There is no Observatory Pathway index; deep links and bookmarks land on the
 * canonical Threads index. `/observatory/threads/[slug]` is unchanged.
 */
export default function ObservatoryThreadsIndexRedirect() {
  redirect("/threads");
}
