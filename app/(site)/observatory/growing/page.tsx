import type { Metadata } from "next";
import Link from "next/link";
import { withCanonical } from "@/lib/seo";
import { ObservatoryReadingShell } from "@/components/observatory/ObservatoryReadingShell";
import {
  getGrowingIdeas,
  growingMaturityLabel,
} from "@/lib/observatory/growing-ideas-data";

export const metadata: Metadata = withCanonical("/observatory/growing", {
  title: "Growing Ideas",
  description: "Ideas and investigations still forming in the Observatory.",
});

export default function GrowingIndexPage() {
  const ideas = getGrowingIdeas();

  return (
    <ObservatoryReadingShell
      collection="Growing Idea"
      title="Investigations still forming"
      subtitle="Ideas still becoming — not yet maps."
      returnHref="/observatory/growing"
    >
      <ul className="space-y-8">
        {ideas.map((idea) => (
          <li key={idea.id}>
            <Link
              href={`/observatory/growing/${idea.slug}`}
              className="font-heading text-xl text-[var(--obs-ivory)] transition-colors duration-700 hover:text-[var(--obs-amber)]"
            >
              {idea.title}
            </Link>
            <p className="mt-1 text-[0.8125rem] text-[var(--obs-faint)]">
              {growingMaturityLabel(idea.maturity)}
            </p>
          </li>
        ))}
      </ul>
    </ObservatoryReadingShell>
  );
}
