import type { Metadata } from "next";
import { withCanonical } from "@/lib/seo";
import { SearchPageClient } from "@/components/search/SearchPageClient";
import { SanctuaryRoomShell } from "@/components/sanctuary";

export const metadata: Metadata = withCanonical("/search", {
  robots: { index: false, follow: false },
  title: "Search",
  description: "Search essays, books, questions, and field notes across Living Terrain.",
});

export default function SearchPage() {
  return (
    <SanctuaryRoomShell
      room="search"
      kicker="Discover"
      title="Search"
      whisper="Search across all writing — essays, books, questions, and field notes."
      returnLinks={[{ href: "/", label: "Back to the terrain" }]}
    >
      <SearchPageClient />
    </SanctuaryRoomShell>
  );
}
