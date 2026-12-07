import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { withCanonical } from "@/lib/seo";
import { SanctuaryReadingShell } from "@/components/sanctuary";
import { renderBody } from "@/components/reading/Prose";
import { getAllQuotations, getQuotationBySlug } from "@/lib/content";
import { refFromQuotation } from "@/lib/relationships";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllQuotations().map((q) => ({ slug: q.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const quotation = getQuotationBySlug(slug);
  if (!quotation) return { title: "Quotation Not Found" };

  return withCanonical(`/quotations/${slug}`, {
    title: quotation.text.slice(0, 60),
    description: quotation.attribution ?? quotation.text,
  });
}

export default async function QuotationPage({ params }: PageProps) {
  const { slug } = await params;
  const quotation = getQuotationBySlug(slug);
  if (!quotation) notFound();

  return (
    <SanctuaryReadingShell
      room="quotation"
      variant="notebook"
      collection="Quotation"
      title="A voice in the margin"
      meta={quotation.attribution}
      nodeRef={refFromQuotation(quotation)}
      returnHref={`/quotations/${quotation.slug}`}
      returnLinks={[{ href: "/", label: "Back to the threshold" }]}
    >
      {renderBody(quotation.text)}
      {quotation.source && (
        <p className="type-meta mt-6">{quotation.source}</p>
      )}
    </SanctuaryReadingShell>
  );
}
