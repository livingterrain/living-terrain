import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { withCanonical } from "@/lib/seo";
import { RealmExperience } from "@/components/realms";
import { SanctuaryReadingShell, SanctuaryShell } from "@/components/sanctuary";
import { ThemeThreadContinuation } from "@/components/reading/ThemeThreadContinuation";
import { getAllThemes, getThemeBySlug } from "@/lib/content";
import { getThemeHub, isImmersiveRealm } from "@/lib/realms";
import { NODE_WHISPERS } from "@/lib/concepts/constellation-discovery";
import { refFromTheme } from "@/lib/relationships";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllThemes().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const theme = getThemeBySlug(slug);
  if (!theme) return { title: "Theme Not Found" };

  return withCanonical(`/themes/${slug}`, {
    title: theme.title,
    description: theme.description,
  });
}

export default async function ThemePage({ params }: PageProps) {
  const { slug } = await params;
  const theme = getThemeBySlug(slug);
  if (!theme) notFound();

  if (isImmersiveRealm(slug)) {
    const hub = getThemeHub(slug);
    if (hub) {
      return (
        <SanctuaryShell>
          <RealmExperience hub={hub} />
        </SanctuaryShell>
      );
    }
  }

  const whisper =
    NODE_WHISPERS[theme.id] ?? "A path through the terrain";

  return (
    <SanctuaryReadingShell
      room="theme"
      collection="Theme"
      title={theme.title}
      subtitle={whisper}
      nodeRef={refFromTheme(theme)}
      returnHref={`/themes/${theme.slug}`}
      returnLinks={[{ href: "/", label: "Return to the threshold" }]}
      afterContent={<ThemeThreadContinuation themeSlug={theme.slug} />}
    >
      {theme.description && <p>{theme.description}</p>}
    </SanctuaryReadingShell>
  );
}
