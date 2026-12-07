import type { Metadata } from "next";
import { withCanonical } from "@/lib/seo";
import { NewsletterSignup } from "@/components/newsletter/NewsletterSignup";
import { SanctuarySurface } from "@/components/sanctuary";

export const metadata: Metadata = withCanonical("/join", {
  title: "Follow Living Terrain on Substack",
  description:
    "Essays are published first on Substack. Subscribe there for new essays and field notes as the work develops.",
});

export default function JoinPage() {
  return (
    <SanctuarySurface room="join">
      <div className="sanctuary-reading__room sanctuary-reading__room--join" data-measure="narrow">
        <h1 className="sr-only">Follow Living Terrain on Substack</h1>
        <NewsletterSignup variant="join" />
      </div>
    </SanctuarySurface>
  );
}
