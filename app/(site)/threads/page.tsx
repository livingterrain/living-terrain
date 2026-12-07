import type { Metadata } from "next";
import Link from "next/link";
import { withCanonical } from "@/lib/seo";
import { SanctuaryRoomShell } from "@/components/sanctuary";
import { THREADS, threadHref } from "@/lib/threads";

export const metadata: Metadata = withCanonical("/threads", {
  title: "Threads",
  description:
    "Essay Threads — recurring patterns followed across the writing and territories of the work.",
});

export default function ThreadsIndexPage() {
  return (
    <SanctuaryRoomShell
      room="threads"
      kicker="Thread"
      title="Threads across the work"
      whisper="Recurring patterns, followed across territories."
      returnLinks={[{ href: "/essays", label: "Return to the shelf" }]}
    >
      <ul className="sanctuary-reading__index">
        {THREADS.map((thread) => (
          <li key={thread.id}>
            <Link
              href={threadHref(thread.id)}
              className="sanctuary-reading__index-link"
            >
              <span className="sanctuary-reading__index-title">
                {thread.label}
              </span>
              <span className="sanctuary-reading__index-note">
                {thread.description}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </SanctuaryRoomShell>
  );
}
