import type { Metadata } from "next";
import Link from "next/link";
import { withCanonical } from "@/lib/seo";
import { LanternReadingShell } from "@/components/world/LanternReadingShell";
import { THREADS, threadHref } from "@/lib/threads";

export const metadata: Metadata = withCanonical("/threads", {
  title: "Threads",
  description:
    "Essay Threads — recurring patterns followed across the writing and territories of the work.",
});

export default function ThreadsIndexPage() {
  return (
    <LanternReadingShell
      collection="Thread"
      title="Threads across the work"
      subtitle="Recurring patterns, followed across territories."
      returnHref="/essays"
      variant="library"
    >
      <ul className="space-y-8">
        {THREADS.map((thread) => (
          <li key={thread.id}>
            <Link href={threadHref(thread.id)}>{thread.label}</Link>
            <p>{thread.description}</p>
          </li>
        ))}
      </ul>
    </LanternReadingShell>
  );
}
