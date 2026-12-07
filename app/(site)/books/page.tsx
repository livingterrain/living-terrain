import type { Metadata } from "next";
import { withCanonical } from "@/lib/seo";
import { SanctuaryRoomShell } from "@/components/sanctuary";
import { BooksGallery } from "@/components/reading/BooksGallery";
import { getAllMaps } from "@/lib/content";

export const metadata: Metadata = withCanonical("/books", {
  title: "Books",
  description: "Longer investigations — the current books of Living Terrain.",
});

export default function BooksPage() {
  const books = getAllMaps();

  return (
    <SanctuaryRoomShell
      room="books"
      kicker="The Shelves"
      title="Books"
      whisper="Longer investigations."
      measure="wide"
      returnLinks={[{ href: "/inquiry", label: "The Shelves" }]}
    >
      <BooksGallery books={books} />
    </SanctuaryRoomShell>
  );
}
