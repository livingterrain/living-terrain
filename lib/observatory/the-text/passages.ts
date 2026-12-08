import { EXODUS_3_13_15 } from "./exodus-3-13-15";
import { GENESIS_1_1_5 } from "./genesis-1-1-5";
import { GENESIS_2_7 } from "./genesis-2-7";
import { JOHN_1_1_5 } from "./john-1-1-5";
import type { Passage, PassageSummary } from "./types";

/**
 * Curated passage collection for Instrument 01.
 * Genesis 1:1–5, Genesis 2:7, Exodus 3:13–15, and John 1:1–5 hold verified-core scholarship.
 */
export const PASSAGE_SUMMARIES: PassageSummary[] = [
  {
    id: GENESIS_1_1_5.id,
    slug: GENESIS_1_1_5.slug,
    reference: GENESIS_1_1_5.reference,
    language: GENESIS_1_1_5.language,
    themes: GENESIS_1_1_5.themes,
    status: GENESIS_1_1_5.status,
    whisper: GENESIS_1_1_5.whisper,
  },
  {
    id: GENESIS_2_7.id,
    slug: GENESIS_2_7.slug,
    reference: GENESIS_2_7.reference,
    language: GENESIS_2_7.language,
    themes: GENESIS_2_7.themes,
    status: GENESIS_2_7.status,
    whisper: GENESIS_2_7.whisper,
  },
  {
    id: EXODUS_3_13_15.id,
    slug: EXODUS_3_13_15.slug,
    reference: EXODUS_3_13_15.reference,
    language: EXODUS_3_13_15.language,
    themes: EXODUS_3_13_15.themes,
    status: EXODUS_3_13_15.status,
    whisper: EXODUS_3_13_15.whisper,
  },
  {
    id: JOHN_1_1_5.id,
    slug: JOHN_1_1_5.slug,
    reference: JOHN_1_1_5.reference,
    language: JOHN_1_1_5.language,
    themes: JOHN_1_1_5.themes,
    status: JOHN_1_1_5.status,
    whisper: JOHN_1_1_5.whisper,
  },
];

const PASSAGES_BY_SLUG: Record<string, Passage> = {
  [GENESIS_1_1_5.slug]: GENESIS_1_1_5,
  [GENESIS_2_7.slug]: GENESIS_2_7,
  [EXODUS_3_13_15.slug]: EXODUS_3_13_15,
  [JOHN_1_1_5.slug]: JOHN_1_1_5,
};

export function getPassageSummaries(): PassageSummary[] {
  return PASSAGE_SUMMARIES;
}

export function getPassageBySlug(slug: string): Passage | undefined {
  return PASSAGES_BY_SLUG[slug];
}

export function getReadyPassageSlugs(): string[] {
  return Object.keys(PASSAGES_BY_SLUG);
}

export function passageStatusLabel(status: PassageSummary["status"]): string {
  switch (status) {
    case "ready":
      return "Ready";
    case "prototype":
      return "Prototype";
    case "forming":
      return "Forming";
  }
}

/** Stable catalogue number from collection order. Filtering does not renumber. */
export function passageCatalogueNumber(id: string): string {
  const index = PASSAGE_SUMMARIES.findIndex((passage) => passage.id === id);
  return String(Math.max(index, 0) + 1).padStart(2, "0");
}

/**
 * Natural collection line for passages whose corpus is unambiguous.
 * Other passages keep the language name alone.
 */
export function passageCorpusLabel(passage: Pick<PassageSummary, "language" | "reference">): string {
  const language = passage.language === "hebrew" ? "Hebrew" : "Greek";
  if (
    passage.language === "hebrew" &&
    /^(Genesis|Exodus|Leviticus|Numbers|Deuteronomy)\b/.test(passage.reference)
  ) {
    return `${language} · Torah`;
  }
  if (passage.language === "greek" && /^John\b/.test(passage.reference)) {
    return `${language} · Gospel`;
  }
  return language;
}

/** A short opening taken from the verified original tokens. */
export function passageOpeningExcerpt(
  slug: string,
  maxWords = 8,
): { text: string; dir: "rtl" | "ltr"; lang: string } | undefined {
  const passage = getPassageBySlug(slug);
  if (!passage) return undefined;
  let words = 0;
  let text = "";
  for (const token of passage.original.tokens) {
    if (token.type === "text") {
      if (words > 0) text += token.value;
      continue;
    }
    if (words >= maxWords) break;
    const word = passage.words.find((item) => item.id === token.wordId);
    if (!word) continue;
    text += word.surface;
    words += 1;
  }
  const excerpt = text.replace(/\s+/g, " ").trim();
  if (!excerpt) return undefined;
  return {
    text: excerpt,
    dir: passage.original.dir,
    lang: passage.original.lang,
  };
}
