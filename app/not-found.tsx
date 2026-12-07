import { SanctuaryNotFound } from "@/components/sanctuary";

/**
 * Unmatched URLs fall outside the (site) group. The Sanctuary surface carries its
 * own nav, so it renders without the legacy site header.
 */
export default function NotFound() {
  return (
    <main>
      <SanctuaryNotFound />
    </main>
  );
}
