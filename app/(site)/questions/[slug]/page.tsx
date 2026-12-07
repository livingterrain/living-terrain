import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { withCanonical } from "@/lib/seo";
import { SanctuaryRoomShell } from "@/components/sanctuary";
import { QuestionHubRoom } from "@/components/rooms";
import { Thread } from "@/components/thread";
import { QuietDiscovery } from "@/components/reading/QuietDiscovery";
import { TerrainConnectionInvite } from "@/components/reading/TerrainConnectionInvite";
import { getQuestionBySlug, getQuestionHub, getAllQuestions } from "@/lib/content";
import { refFromQuestion } from "@/lib/relationships";
import { pickDiscoveryCue } from "@/lib/reading/discovery-cue";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllQuestions().map((q) => ({ slug: q.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const question = getQuestionBySlug(slug);
  if (!question) return { title: "Question Not Found" };

  return withCanonical(`/questions/${slug}`, {
    title: question.title,
    description: question.description,
  });
}

export default async function QuestionPage({ params }: PageProps) {
  const { slug } = await params;
  const question = getQuestionBySlug(slug);
  if (!question) notFound();

  const hub = getQuestionHub(question.id);
  if (!hub) notFound();

  const nodeRef = refFromQuestion(question);
  const discoveryCue = pickDiscoveryCue(nodeRef);

  return (
    <SanctuaryRoomShell
      room="question"
      tone="atlas"
      kicker="Question"
      title={question.title}
      whisper={question.subtitle}
      returnLinks={[{ href: "/questions", label: "Questions" }]}
    >
      <QuestionHubRoom hub={hub} />
      <TerrainConnectionInvite nodeRef={nodeRef} className="mt-10" />
      <Thread nodeRef={nodeRef} returnHref={`/questions/${question.slug}`} />
      {discoveryCue && <QuietDiscovery nodeRef={nodeRef} cue={discoveryCue} />}
    </SanctuaryRoomShell>
  );
}
