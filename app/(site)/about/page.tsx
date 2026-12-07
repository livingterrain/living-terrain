import type { Metadata } from "next";
import { withCanonical } from "@/lib/seo";
import { SanctuaryRoomShell } from "@/components/sanctuary";
import { TextLink } from "@/components/design-system";
import { siteConfig } from "@/lib/content/data";

export const metadata: Metadata = withCanonical("/about", {
  title: "About",
  description:
    "Chelsea M. Thacker — author of Living Terrain, an evolving body of work on the hidden architectures that shape perception, embodiment, relationship, meaning, and reality.",
});

export default function AboutPage() {
  return (
    <SanctuaryRoomShell
      room="about"
      kicker="About"
      title={siteConfig.author}
      whisper="The one who built this place — not the subject of it."
      returnLinks={[{ href: "/", label: "Back to the threshold" }]}
    >
      <div className="sanctuary-reading__text">
              <p>
                I’m Chelsea M. Thacker. Living Terrain is an ongoing
                investigation into the patterns, relationships, and conditions
                that shape living systems. My work moves between biology,
                philosophy, faith, technology, and the experiences of ordinary
                life, following questions wherever they lead.
              </p>
              <p>
                This is not a biography. It is an invitation. The work is
                organized around questions rather than categories, because
                questions remain alive while categories harden. Essays are first published through{" "}
                <TextLink href={siteConfig.substackUrl} external>
                  Living Terrain on Substack
                </TextLink>
                , then gathered here alongside books, field notes, and maps — all
                of it exists in relationship, not isolation. Some earlier essays
                remain on Medium until they find their way to Substack.
              </p>
              <p>
                The central chamber is{" "}
                <TextLink href="/chambers/the-structure-beneath-reality">
                  The Structure Beneath Reality
                </TextLink>
                — an inquiry into what allows reality to remain itself while
                everything within it changes. Everything else orbits that
                question, or branches from it.
              </p>
              <p>
                If you are new here, follow a{" "}
                <TextLink href="/atlas">living question</TextLink>, read an{" "}
                <TextLink href={siteConfig.substackUrl} external>
                  essay on Substack
                </TextLink>, or simply wander until
                something catches your attention. The terrain rewards slow
                movement.
              </p>
      </div>
    </SanctuaryRoomShell>
  );
}
