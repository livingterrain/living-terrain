export type EvidenceKind =
  | "calculated"
  | "astronomical-measure"
  | "established-mechanism"
  | "emerging-research"
  | "historical"
  | "symbolic"
  | "author-observation"
  | "exploratory-question";

export interface EvidenceSource {
  id: string;
  label: string;
  detail: string;
  href?: string;
}

/**
 * A single study kept inside another claim’s disclosure.
 * Its kind stays distinct from the claim that holds it.
 */
export interface EvidenceExample {
  kind: EvidenceKind;
  title: string;
  /** Approved public wording. */
  lead: string;
  statement: string;
  sources: EvidenceSource[];
}

export interface EvidenceClaim {
  id: string;
  kind: EvidenceKind;
  title: string;
  /** Shown before Evidence and reasoning is opened. */
  lead: string;
  statement: string;
  sources: EvidenceSource[];
  /** A bounded study. It does not change the claim’s own kind. */
  example?: EvidenceExample;
}

export const EVIDENCE_KIND_LABEL: Record<EvidenceKind, string> = {
  calculated: "Calculated",
  "astronomical-measure": "Astronomical measure",
  "established-mechanism": "Established mechanism",
  "emerging-research": "Emerging research",
  historical: "Historical material",
  symbolic: "Symbolic interpretation",
  "author-observation": "Author observation",
  "exploratory-question": "Exploratory question",
};
