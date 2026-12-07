import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { withCanonical } from "@/lib/seo";
import { TerritoryThreshold } from "@/components/atlas";
import { SanctuarySurface } from "@/components/sanctuary";
import { getMapBySlug, getTerritoryForMap } from "@/lib/content";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const { getAllPublishedMaps } = await import("@/lib/content");
  return getAllPublishedMaps().map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const map = getMapBySlug(slug);
  if (!map) return { title: "Map Not Found" };

  return withCanonical(`/atlas/${slug}`, {
    title: map.title,
    description: map.description,
  });
}

export default async function MapTerritoryPage({ params }: PageProps) {
  const { slug } = await params;
  const map = getMapBySlug(slug);
  if (!map) notFound();

  const territory = getTerritoryForMap(slug);

  return (
    <SanctuarySurface tone="atlas" room="book">
      <div className="sanctuary-reading__book">
        <TerritoryThreshold map={map} territory={territory} />
      </div>
    </SanctuarySurface>
  );
}
