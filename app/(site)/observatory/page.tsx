import type { Metadata } from "next";
import { withCanonical } from "@/lib/seo";
import { SanctuaryObservatory } from "@/components/sanctuary/SanctuaryObservatory";

export const metadata: Metadata = withCanonical("/observatory", {
  title: "The Observatory",
  description:
    "Ideas and investigations still forming — research as it exists before it becomes a map.",
});

export default function ObservatoryPage() {
  return <SanctuaryObservatory />;
}
