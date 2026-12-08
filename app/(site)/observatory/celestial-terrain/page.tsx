import type { Metadata } from "next";
import { withCanonical } from "@/lib/seo";
import { Container } from "@/components/layout/Container";
import { Room } from "@/components/environment";
import { CelestialStudy } from "@/components/observatory/celestial-terrain/CelestialStudy";
import { civilDateInZone } from "@/lib/observatory/celestial-terrain";

export const metadata: Metadata = withCanonical("/observatory/celestial-terrain", {
  title: "The Celestial Terrain",
  description:
    "How do we inhabit the cycles of the world around us? A study of celestial motion, seasonal light, and the meanings people have given those cycles.",
});

export default function CelestialTerrainPage() {
  const initialDate = civilDateInZone(new Date(), "Europe/London");
  return (
    <Room kind="observatory">
      <section className="obs-bench obs-bench--instrument">
        <Container className="max-w-[72rem]">
          <CelestialStudy initialDate={initialDate} />
        </Container>
      </section>
    </Room>
  );
}
