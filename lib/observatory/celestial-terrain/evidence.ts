export type EvidenceKind =
  | "calculated"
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

export interface EvidenceClaim {
  id: string;
  kind: EvidenceKind;
  title: string;
  statement: string;
  sources: EvidenceSource[];
}

export const EVIDENCE_KIND_LABEL: Record<EvidenceKind, string> = {
  calculated: "Calculated",
  "established-mechanism": "Established mechanism",
  "emerging-research": "Emerging research",
  historical: "Historical material",
  symbolic: "Symbolic interpretation",
  "author-observation": "Author observation",
  "exploratory-question": "Exploratory question",
};
