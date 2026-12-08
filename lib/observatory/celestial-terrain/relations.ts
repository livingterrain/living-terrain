export interface PublicRelation {
  id: string;
  href: string;
  title: string;
  relationship: string;
  status: string;
}

/**
 * Public links only where the corpus already supports them.
 * Proposed connections stay in the sprint report, not on the page.
 */
export const PUBLIC_RELATIONS: readonly PublicRelation[] = [
  {
    id: "looking-up",
    href: "/essays/the-ancient-purpose-of-looking-up",
    title: "The Ancient Purpose of Looking Up",
    relationship: "Related reading",
    status:
      "An existing essay on orientation and inherited sky-watching. Medium edition, dated 2026-07-02 in the publication inventory. No Substack registry edition. Threads: logos, participation.",
  },
  {
    id: "genesis",
    href: "/observatory/the-text/genesis-1-1-5",
    title: "Genesis 1:1–5",
    relationship: "The Text",
    status:
      "The passage already in The Text speaks of light divided from darkness. Attributed reading, not a measurement.",
  },
  {
    id: "inhabit-time",
    href: "/atlas?question=inhabit-time",
    title: "How do we inhabit time?",
    relationship: "Time / emergence",
    status:
      "Looking Up is already evidence on this Atlas journey. The link follows that path. It does not add a territory.",
  },
  {
    id: "symbols-stop-helping",
    href: "/atlas?question=symbols-stop-helping",
    title: "When do our symbols stop helping us live?",
    relationship: "Meaning / orientation",
    status: "Looking Up is already evidence on this Atlas journey.",
  },
];
