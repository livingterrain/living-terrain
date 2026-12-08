import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { withCanonical } from "@/lib/seo";
import { SanctuaryReadingShell } from "@/components/sanctuary";
import {
  getGrowingIdeaBySlug,
  getPublicGrowingIdeas,
  growingMaturityLabel,
} from "@/lib/observatory/growing-ideas-data";

const OBSERVATORY_RETURN = [
  { href: "/observatory/growing", label: "Investigations still forming" },
  { href: "/observatory", label: "Return to the Observatory" },
  { href: "/", label: "Back to the terrain" },
];

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return getPublicGrowingIdeas().map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const idea = getGrowingIdeaBySlug(slug);
  if (!idea || idea.discovery !== "public") return { title: "Growing Idea Not Found" };
  return withCanonical(`/observatory/growing/${slug}`, {
    title: idea.title,
    description: idea.body ?? "An idea still becoming.",
  });
}

export default async function GrowingIdeaPage({ params }: PageProps) {
  const { slug } = await params;
  const idea = getGrowingIdeaBySlug(slug);
  if (!idea || idea.discovery !== "public") notFound();

  return (
    <SanctuaryReadingShell
      room="observatory-growing"
      collection="Growing Idea"
      title={idea.title}
      meta={growingMaturityLabel(idea.maturity)}
      returnHref={`/observatory/growing/${idea.slug}`}
      returnLinks={OBSERVATORY_RETURN}
    >
      {idea.body ? (
        <p>{idea.body}</p>
      ) : (
        <p className="italic">
          Still a seed — the shape has not yet formed.
        </p>
      )}
    </SanctuaryReadingShell>
  );
}
