export interface PublicRelation {
  id: string;
  href: string;
  title: string;
  relationship: string;
  /** Visitor invitation. Archival provenance stays in status and is not shown. */
  invitation: string;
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
    invitation: "An essay on looking up, and on meanings inherited from the sky.",
    status:
      "An existing essay on orientation and inherited sky-watching. Medium edition, dated 2026-07-02 in the publication inventory. No Substack registry edition. Threads: logos, participation.",
  },
  {
    id: "genesis",
    href: "/observatory/the-text/genesis-1-1-5",
    title: "Genesis 1:1–5",
    relationship: "The Text",
    invitation: "The passage in The Text where light is divided from darkness.",
    status:
      "The passage already in The Text speaks of light divided from darkness. Attributed reading, not a measurement.",
  },
  {
    id: "inhabit-time",
    href: "/atlas?question=inhabit-time",
    title: "How do we inhabit time?",
    relationship: "Time / emergence",
    invitation: "An Atlas journey that already asks how a life inhabits time.",
    status:
      "Looking Up is already evidence on this Atlas journey. The link follows that path. It does not add a territory.",
  },
  {
    id: "symbols-stop-helping",
    href: "/atlas?question=symbols-stop-helping",
    title: "When do our symbols stop helping us live?",
    relationship: "Meaning / orientation",
    invitation: "An Atlas journey on the point at which a symbol stops helping.",
    status: "Looking Up is already evidence on this Atlas journey.",
  },
];
