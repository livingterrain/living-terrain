import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { withCanonical } from "@/lib/seo";
import { SanctuaryRoomShell } from "@/components/sanctuary";
import {
  getPublicGrowingIdeas,
  growingMaturityLabel,
} from "@/lib/observatory/growing-ideas-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = withCanonical("/observatory/growing", {
  title: "Growing Ideas",
  description: "Ideas and investigations still forming in the Observatory.",
  robots: { index: false, follow: false },
});

export default function GrowingIndexPage() {
  const ideas = getPublicGrowingIdeas();
  if (ideas.length === 0) notFound();

  return (
    <SanctuaryRoomShell
      room="observatory-growing"
      kicker="Growing Idea"
      title="Investigations still forming"
      whisper="Ideas still becoming — not yet maps."
      returnLinks={[
        { href: "/observatory", label: "Return to the Observatory" },
        { href: "/", label: "Back to the terrain" },
      ]}
    >
      <ul className="sanctuary-reading__index">
        {ideas.map((idea) => (
          <li key={idea.id}>
            <Link
              href={`/observatory/growing/${idea.slug}`}
              className="sanctuary-reading__index-link"
            >
              <span className="sanctuary-reading__index-title">
                {idea.title}
              </span>
              <span className="sanctuary-reading__index-meta">
                {growingMaturityLabel(idea.maturity)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </SanctuaryRoomShell>
  );
}
