/**
 * Question deep-link checks: next.config redirects mirror QUESTION_SLUG_TO_JOURNEY,
 * every mapped journey is a real, open Atlas journey, and slugs exist in the corpus.
 */
import assert from "node:assert/strict";
import nextConfig from "../next.config";
import {
  QUESTION_SLUG_TO_JOURNEY,
  atlasHrefForQuestionSlug,
  atlasQuestionHref,
  parseAtlasQuestionParam,
} from "../lib/atlas/question-links";
import { getQuestionBySlug } from "../lib/content";

async function main() {
  const redirects = (await nextConfig.redirects?.()) ?? [];
  const bySource = new Map(redirects.map((r) => [r.source, r]));

  for (const [slug, id] of Object.entries(QUESTION_SLUG_TO_JOURNEY)) {
    assert.ok(getQuestionBySlug(slug), `unknown question slug: ${slug}`);
    assert.equal(parseAtlasQuestionParam(id), id, `journey not open: ${id}`);
    const redirect = bySource.get(`/questions/${slug}`);
    assert.ok(redirect, `missing redirect for /questions/${slug}`);
    assert.equal(redirect.destination, atlasQuestionHref(id));
    assert.equal(atlasHrefForQuestionSlug(slug), atlasQuestionHref(id));
  }

  // Specific redirects must precede the generic :slug catch-all.
  const generic = redirects.findIndex((r) => r.source === "/questions/:slug");
  assert.ok(generic >= 0);
  for (const slug of Object.keys(QUESTION_SLUG_TO_JOURNEY)) {
    const i = redirects.findIndex((r) => r.source === `/questions/${slug}`);
    assert.ok(i >= 0 && i < generic, `redirect order: ${slug}`);
  }

  assert.equal(atlasHrefForQuestionSlug("what-is-a-place"), "/atlas");
  assert.equal(parseAtlasQuestionParam("before-collapse"), null, "forming-no-journey");
  assert.equal(parseAtlasQuestionParam("nope"), null);
  assert.equal(parseAtlasQuestionParam(null), null);

  console.log("test-question-links: OK");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
