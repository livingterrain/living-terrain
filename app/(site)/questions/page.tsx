import type { Metadata } from "next";
import { withCanonical } from "@/lib/seo";
import dynamic from "next/dynamic";
import { SanctuaryRoomShell } from "@/components/sanctuary";
import { QuestionsConstellation } from "@/components/rooms";
import { getAllQuestionHubs, getSiteTimeline } from "@/lib/content";

const IdeaStrata = dynamic(
  () =>
    import("@/components/rooms/IdeaStrata").then((m) => ({
      default: m.IdeaStrata,
    })),
  { loading: () => null },
);

export const metadata: Metadata = withCanonical("/questions", {
  title: "Questions",
  description:
    "Living inquiries — each a hub connecting essays, books, field notes, and ideas across the terrain.",
});

export default function QuestionsPage() {
  const hubs = getAllQuestionHubs();
  const timeline = getSiteTimeline();

  return (
    <SanctuaryRoomShell
      room="questions"
      tone="atlas"
      kicker="Questions"
      title="Questions"
      whisper="Questions branch ahead. Any direction is valid."
      measure="wide"
      returnLinks={[{ href: "/atlas", label: "The Atlas" }]}
    >
      <QuestionsConstellation hubs={hubs} />

      <IdeaStrata
        entries={timeline}
        className="mx-auto mt-24 max-w-3xl border-t border-rule/40 pt-16"
        title="How the terrain has grown"
        subtitle="A cross-section of ideas as they accumulated — hover to see what connects."
        compact
      />
    </SanctuaryRoomShell>
  );
}
