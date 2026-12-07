# O3 — Identity decisions for human review: e66 and e92

**Sprint 05 · Workstream 3** · prepared 2026-12-07 · base `fe64e72`
**Status: recommendations only.** Nothing was written to `data/publications/identity-decisions.json` (`decisions` is still `[]`) or `substack-aliases.json`. Both slugs remain on the `EXCLUDED_DUPLICATE_SLUGS` list in `scripts/verify-threads.ts`.

Question for each pair: *Is the Substack post the same work as the Atlas (Medium-backed) essay record, or a distinct work?* Evidence labels: **Verified** / **Inferred** / **Unresolved**.

---

## Pair 1 — e66 ↔ `substack-186514312`

| | Atlas record **e66** (Medium-backed) | Substack post `substack-186514312` |
|---|---|---|
| Title | **The Signal Everyone Is Trying to Replace** | **The Missing Signal Isn't Metabolic** |
| Subtitle | Why modern metabolic medicine keeps missing the difference between suppression and direction | Why optimization keeps failing where direction is absent |
| Date | 2026-02-01 | 2026-02-01 (16:31 UTC) |
| URL | https://medium.com/illumination/the-signal-everyone-is-trying-to-replace-bfc37e778ace | https://livingterrain.substack.com/p/the-signal-everyone-is-trying-to (Substack post ID 186514312) |
| Site route | `/essays/the-signal-everyone-is-trying-to-replace` | `/essays/the-signal-everyone-is-trying-to` |
| Threads today | feedback (authored) | none (must stay none — excluded duplicate) |

**For (same work, retitled):**
- Same publication date (Verified).
- The Substack slug `the-signal-everyone-is-trying-to` is the leading prefix of the Atlas title/slug "…is-trying-to-replace" (Verified). Substack builds the slug from the title at first save and keeps it when the title is later changed (**Inferred**, platform behavior) — so the Substack post was likely first titled *The Signal Everyone Is Trying to Replace*.
- Same thesis in both subtitles: suppression/optimization vs. **direction**. The Substack body ends on "no amount of optimization will ever replace a system that remembers it's allowed to move forward" and asks "What suppresses appetite best? … What restores direction?" — the vocabulary of the Medium title and subtitle (Verified from the public Substack text).

**Against:** titles differ; subtitles differ; no shared URL or post ID (Verified). The Medium body could not be fetched (HTTP 403 to automated access), so **body-to-body comparison was not done**.

**Recommendation: `same-work`** (retitled and re-subtitled for Substack). Confidence: moderately high.
**Before deciding:** open the Medium page and confirm it is the same essay body (testosterone / masculine-and-feminine "signal" argument).

---

## Pair 2 — e92 ↔ `substack-180506588`

| | Atlas record **e92** (Medium-backed) | Substack post `substack-180506588` |
|---|---|---|
| Title | **Chronic Illness Is a Paused Process — And Modern Medicine Keeps Hitting "Freeze."** | **Chronic Illness Is a Paused Process** |
| Subtitle / description | Most chronic illness is a paused healing process, not a permanent disease. When the body can finish what it started, symptoms shift. | Subtitle: And modern medicine keeps hitting "freeze." · Description: Most diagnoses are paused repair cycles—not permanent conditions. |
| Date | 2025-12-18 | 2025-12-02 (14:40 UTC) |
| URL | https://medium.com/@livingterrain/chronic-illness-is-a-paused-process-and-modern-medicine-keeps-hitting-freeze-23a2d01740be | https://livingterrain.substack.com/p/chronic-illness-is-a-paused-process (Substack post ID 180506588) |
| Site route | `/essays/chronic-illness-is-a-paused-process-and-modern-medicine-keeps-hitting-fr` | `/essays/chronic-illness-is-a-paused-process` |
| Threads today | constraint, feedback (authored) | none (must stay none — excluded duplicate) |

**For (same work, Medium cross-post):**
- The Atlas/Medium title is the Substack **title + subtitle** joined by an em dash, differing only in capitalization and quote style (Verified, text comparison). Distinct works would not coincide this closely.
- Same thesis: Substack body — "Chronic illness is what happens when that process becomes interrupted … 8. When the block is removed, the body immediately continues"; Medium description — "a paused healing process … When the body can finish what it started" (Verified; Medium wording from the Atlas record).
- The 16-day gap is consistent with a later Medium cross-post, with Substack first (**Inferred**: Atlas dates for Medium-backed records are Medium dates).

**Against:** dates differ by 16 days; no shared URL or post ID (Verified). Medium body not fetched (403).

**Recommendation: `same-work`** (Substack original 2025-12-02; Medium republication 2025-12-18). Confidence: high.
**Before deciding:** skim the Medium page to confirm it is the same body and not a rewritten sequel.

---

## What each choice would do (so the decision is informed)

Recording a decision **does not merge, alias, or re-route anything** (`lib/content-sync/identity-decisions.ts`). Acting on it is a separate reviewed step.

**If `same-work`** (Inferred follow-up, not performed):
1. Add a `decisions` entry per pair: `{ atlasEssayId, registryEssayId, decision: "same-work", decidedBy, decidedAt: "YYYY-MM-DD", note }` and drop the pair from `pending`.
2. Separate reviewed step: add `substack-aliases.json` entries (precedent: e91, e102, e103) with `essayId` e66/e92, `postId` 186514312 / 180506588, canonical URL and GUID. The post then claims the Atlas record; rendered corpus would go 186 → 184; the Atlas essay gains the Substack canonical URL.
3. Remove the two slugs from `EXCLUDED_DUPLICATE_SLUGS` in `scripts/verify-threads.ts` (they would no longer be public slugs and the check would fail), and decide whether the retired registry-only routes `/essays/the-signal-everyone-is-trying-to` and `/essays/chronic-illness-is-a-paused-process` should redirect to the Atlas routes or stay as the canonical routes (existing redirects/routes are to be preserved until an approved migration).
4. Thread assignments stay on the Atlas slugs (e66: feedback; e92: constraint, feedback).

**If `distinct-work`:** both records stay in the corpus. Registry-only posts could then be threaded editorially, but only after removing them from `EXCLUDED_DUPLICATE_SLUGS`; the site would show near-identical titles twice. Not recommended on current evidence.

**Unresolved (human):** same/distinct for each pair; whether to alias in the same sprint; route-redirect policy for the retired duplicate routes.

Related open item **O4**: e66 is also on the date-only candidate list in `docs/DECISIONS.md` and `reports/medium-substack-migration.json` (fuzzy match to an unrelated post, ratio 0.597); a `same-work` decision would resolve that overlap too.
