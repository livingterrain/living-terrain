import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { withCanonical } from "@/lib/seo";
import Link from "next/link";
import { SanctuaryReadingShell } from "@/components/sanctuary";
import { renderBody } from "@/components/reading/Prose";
import { ReadingProgress } from "@/components/reading/ReadingProgress";
import {
  getFlagshipProject,
  getStructureSectionBySlug,
  getStructureSections,
} from "@/lib/content";
import { refFromProject } from "@/lib/relationships";

interface PageProps {
  params: Promise<{ section: string }>;
}

export async function generateStaticParams() {
  return getStructureSections().map((s) => ({ section: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { section: slug } = await params;
  const section = getStructureSectionBySlug(slug);
  if (!section) return { title: "Section Not Found" };

  return withCanonical(`/structure-beneath-reality/${slug}`, {
    title: `${section.title} · The Structure Beneath Reality`,
    description: section.excerpt,
  });
}

export default async function StructureSectionPage({ params }: PageProps) {
  const { section: slug } = await params;
  const section = getStructureSectionBySlug(slug);
  if (!section) notFound();

  const allSections = getStructureSections();
  const currentIndex = allSections.findIndex((s) => s.slug === slug);
  const prev = currentIndex > 0 ? allSections[currentIndex - 1] : null;
  const next =
    currentIndex < allSections.length - 1
      ? allSections[currentIndex + 1]
      : null;

  const project = getFlagshipProject();
  const continueItems = [
    prev && {
      href: `/structure-beneath-reality/${prev.slug}`,
      title: prev.title,
      subtitle: "Earlier in the chamber",
    },
    next && {
      href: `/structure-beneath-reality/${next.slug}`,
      title: next.title,
      subtitle: "Further in",
    },
  ].filter(Boolean) as { href: string; title: string; subtitle?: string }[];

  return (
    <SanctuaryReadingShell
      room="structure-section"
      tone="atlas"
      collection="The Structure Beneath Reality"
      title={section.title}
      subtitle={section.excerpt}
      meta={`Section ${String(section.order).padStart(2, "0")}`}
      nodeRef={refFromProject(project)}
      returnHref={`/structure-beneath-reality/${section.slug}`}
      returnLinks={[
        {
          href: "/chambers/the-structure-beneath-reality",
          label: "Back to the chamber",
        },
      ]}
      afterContent={
        continueItems.length > 0 ? (
          <nav
            className="sanctuary-reading__continue"
            aria-label="Continue through the chamber"
          >
            <p className="type-folio">Further in the chamber</p>
            <ul>
              {continueItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="sanctuary-reading__continue-link">
                    <span className="sanctuary-reading__continue-title">
                      {item.title}
                    </span>
                    {item.subtitle && (
                      <span className="sanctuary-reading__continue-meta">
                        {item.subtitle}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null
      }
    >
      <ReadingProgress />
      {renderBody(section.body)}
    </SanctuaryReadingShell>
  );
}
