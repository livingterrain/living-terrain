"use client";

import { useState } from "react";
import Link from "next/link";
import { searchContent } from "@/lib/content";
import type { SearchResult } from "@/lib/content/types";
import "@/components/sanctuary/sanctuary-instrument.css";

const typeLabels: Record<SearchResult["type"], string> = {
  essay: "Essay",
  book: "Book",
  question: "Question",
  "field-note": "Field Note",
  theme: "Theme",
  quotation: "Quotation",
  observation: "Observation",
};

/**
 * Search body — behaviour unchanged (live `searchContent` as you type).
 * Presentation is Sanctuary; the surrounding shell is supplied by the page.
 */
export function SearchPageClient() {
  const [query, setQuery] = useState("");
  const results = searchContent(query);

  return (
    <div className="sanctuary-search">
      <input
        type="search"
        className="sanctuary-search__field"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search essays, books, questions, field notes…"
        autoFocus
        aria-label="Search"
      />

      <div aria-live="polite">
        {query.trim() && results.length === 0 && (
          <p className="sanctuary-search__status">No results found.</p>
        )}

        {!query.trim() && (
          <p className="sanctuary-search__status">Begin typing to search.</p>
        )}
      </div>

      {results.length > 0 && (
        <ul className="sanctuary-search__results">
          {results.map((result) => (
            <li key={result.id} className="sanctuary-search__result">
              <Link href={result.href} className="sanctuary-search__link">
                <p className="sanctuary-search__type">
                  {typeLabels[result.type]}
                </p>
                <p className="sanctuary-search__title">{result.title}</p>
                <p className="sanctuary-search__excerpt">{result.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
