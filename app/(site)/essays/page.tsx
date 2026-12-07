import type { Metadata } from "next";
import { withCanonical } from "@/lib/seo";
import { SanctuaryRoomShell } from "@/components/sanctuary";
import { EssaysArchive } from "@/components/reading/EssaysArchive";
import { PublicationLink } from "@/components/reading/PublicationLink";
import { getAllEssays } from "@/lib/content";

export const metadata: Metadata = withCanonical("/essays", {
  title: "Essays",
  description:
    "Scout reports from the edges — published writing gathered on The Shelves.",
});

export default function EssaysPage() {
  const essays = getAllEssays().filter((e) => e.status === "published");

  return (
    <SanctuaryRoomShell
      room="writing"
      kicker="Writing"
      title="Essays"
      whisper="Scout reports from the edges."
      headerAside={<PublicationLink className="text-[0.8125rem]" />}
      returnLinks={[{ href: "/inquiry", label: "The Shelves" }]}
    >
      <EssaysArchive essays={essays} />
    </SanctuaryRoomShell>
  );
}
