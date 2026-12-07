import type { Metadata } from "next";
import { withCanonical } from "@/lib/seo";
import { SanctuaryRoomShell } from "@/components/sanctuary";
import { ShelvesFoyer } from "@/components/reading/ShelvesFoyer";
import { getAllMaps, getAllEssays } from "@/lib/content";

export const metadata: Metadata = withCanonical("/inquiry", {
  title: "The Shelves",
  description: "Books, essays, and visual maps — work made for Living Terrain.",
});

export default function InquiryPage() {
  const books = getAllMaps();
  const essays = getAllEssays().filter((e) => e.status === "published");

  return (
    <SanctuaryRoomShell
      room="shelves"
      kicker="Ongoing inquiry"
      title="The Shelves"
      whisper="What has been made."
      measure="wide"
    >
      <div className="sanctuary-reading__shelves">
        <ShelvesFoyer books={books} essays={essays} />
      </div>
    </SanctuaryRoomShell>
  );
}
