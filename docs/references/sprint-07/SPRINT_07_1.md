# Sprint 07.1 — Editorial implementation

**Date:** 2026-12-07  
**Branch:** `feature/living-terrain-editorial-sprint07` (continues from `8a0ff9e`)  
**Preview:** http://127.0.0.1:3001 (`npm run start`)  
**Not pushed. Not deployed.**

Living Body remains checkpointed at `7e72948`. Visual Maps stay retired (still redirect toward the Shelves). The Celestial Terrain was recorded and not built.

## Visitor-facing changes

### Homepage

The lede and the byline are unchanged: “A place to study the living world — its patterns, relations, and flourishing across terrain and time.” and “An evolving body of work by Chelsea M. Thacker.”

The heading stays **Currently Investigating**. The “Open” status is gone.

The rotation is four existing Threads. Each names a published essay already assigned to that Thread in `essay-threads.json`:

| Question | Thread | Essay already on that Thread |
|---|---|---|
| What if we are studying the consequences rather than the causes? | Feedback | What If We Are Studying the Consequences? |
| Does relationship precede the things being related? | Relationship | The Safety to Become Yourself |
| What conditions make a living system capable of flourishing? | Constraint | The Conditions of Capacity |
| How is technology changing what we recognize as intelligence? | Intelligence | The Evolution of What We Recognize as Intelligence |

Earlier inquiries stay in `data/editorial/featured-investigations.json` under `retained` and are not on the homepage: the boundary question, and “If intelligence is no longer scarce, what actually becomes scarce?”

### Observatory

The opening sentence is unchanged. A line under it names the existing organization: investigations, field notes, instruments, and threads. The paths are the ones already in use: growing ideas, field notes, The Text, and `/threads`.

The six dissolved investigations are no longer presented as current work. Their pages remain, labeled Archived, with the historical line “Dissolved. Premature.” A collapsed “Archived investigations” list on the Observatory keeps them findable. No notebooks or discussion areas were added. The live Observatory does not repeat the essay archive; finished essays stay on the Shelves.

### Publications

Reader links on the two body-verified same-work records now go to Substack:

- *The Signal Everyone Is Trying to Replace* (1 February 2026) → https://livingterrain.substack.com/p/the-signal-everyone-is-trying-to
- *Chronic Illness Is a Paused Process* (18 December 2025) → https://livingterrain.substack.com/p/chronic-illness-is-a-paused-process

Medium URLs, original dates, and both Living Terrain routes remain. No aliases, deletions, or external republication. The 72-item inventory in `publication-reconciliation.json` is marked an editorial review queue, not a verified list of unpublished Substack works.

### The Text

Question: “What lies beneath the words we inherit?”

The two approved introductory paragraphs and the closing line “Return to the language. Explore its possibilities. Leave room for what remains unknown.” replace the previous translation framing. Passages, original-language typography, citations, and the method hierarchy are unchanged.

### Recorded, not built

The Celestial Terrain is the next creative priority (A27, D5). When a later sprint builds it, it belongs in the Observatory, connected to the existing root territories Time / emergence and Meaning / orientation. Proposed question: “How do we inhabit the cycles of the world around us?”

## Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Pass |
| `npm run lint` | Pass; pre-existing warnings only |
| `npm run build` | Pass (canonical + Evolutionary Spiral gates included) |
| Publication CTA tests | Pass, including e66 and e92 |
| Click-through `scripts/verify-sprint071.mjs` | 10/10 — Chromium 1280×800 and WebKit 390×664 |

Screenshots: `docs/references/sprint-07/screenshots/`.
