import type { Metadata } from "next";
import { SanctuaryHome } from "@/components/sanctuary/SanctuaryHome";
import { siteConfig } from "@/lib/content/data";
import { withCanonical } from "@/lib/seo";

export const metadata: Metadata = withCanonical("/", {
  title: siteConfig.title,
  description: siteConfig.description,
});

/**
 * Living Sanctuary homepage prototype (Sprint 02 / 02.1).
 * Fonts load via SanctuaryShell inside SanctuaryHome.
 */
export default function HomePage() {
  return <SanctuaryHome />;
}
