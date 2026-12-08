"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  getPassageSummaries,
  passageStatusLabel,
  type PassageSummary,
  type TextLanguage,
} from "@/lib/observatory/the-text";

type LanguageFilter = "all" | TextLanguage;

export function PassageLibrary() {
  const passages = getPassageSummaries();
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState<LanguageFilter>("all");

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return passages.filter((passage) => {
      if (language !== "all" && passage.language !== language) return false;
      if (!needle) return true;
      const haystack = [
        passage.reference,
        passage.whisper,
        passage.themes.join(" "),
        passage.language,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [language, passages, query]);

  return (
    <section aria-labelledby="obs-text-passages">
      <h2 id="obs-text-passages" className="obs-instrument__kicker">
        Passage library
      </h2>
      <div className="obs-library__tools">
        <label className="obs-library__search-label" htmlFor="passage-library-search">
          <span className="u-visually-hidden">Search passages</span>
          <input
            id="passage-library-search"
            className="obs-library__search"
            type="search"
            value={query}
            placeholder="Search reference, language, or theme"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <div className="obs-library__filters" role="group" aria-label="Language">
          {(
            [
              ["all", "All"],
              ["hebrew", "Hebrew"],
              ["greek", "Greek"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={language === id}
              onClick={() => setLanguage(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      {visible.length === 0 ? (
        <p className="obs-library__empty">No passage matches that search.</p>
      ) : (
        <ul className="obs-library">
          {visible.map((passage) => (
            <li key={passage.id}>
              <PassageCard passage={passage} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function PassageCard({ passage }: { passage: PassageSummary }) {
  const ready = passage.status === "ready" || passage.status === "prototype";
  const inner = (
    <>
      <p className="obs-library__meta">
        {passageStatusLabel(passage.status)}
        <span aria-hidden> · </span>
        {passage.language === "hebrew" ? "Hebrew" : "Greek"}
      </p>
      <h3 className="obs-library__ref">{passage.reference}</h3>
      <p className="obs-library__themes">{passage.themes.join(" · ")}</p>
      <p className="obs-library__whisper">{passage.whisper}</p>
    </>
  );

  if (!ready) {
    return <div className="obs-library__inert">{inner}</div>;
  }

  return (
    <Link href={`/observatory/the-text/${passage.slug}`}>{inner}</Link>
  );
}
