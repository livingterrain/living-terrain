# Sprint 07.3 — The Scholarly Sanctuary

**Release note (2026-12-08):** Creative review approved and shipped. Release commit `671ffaf` is live at https://chelseathacker.com (Vercel `dpl_BEZaYzXdpem7MuejbC7oeAamsum7`). Rollback tag `checkpoint/pre-sprint-07-prod` points at `c7d9590` and is on origin. The four forming investigations stay withheld from public discovery (`discovery: "internal"`) without deleting their records or marking them dissolved. “Read from here” and “Evidence and reasoning” use clearer contrast.

**Date:** 2026-12-08  
**Branch:** `feature/living-terrain-editorial-sprint07`  
**Checkpoint before this work:** `969a403` (`checkpoint/sprint-07.2-observatory`)  
**Preview:** http://127.0.0.1:3001  
**Shipped:** 2026-12-08 to https://chelseathacker.com at `671ffaf`.

Sprint 07.2’s studio and study layers stay. This pass deepens their character. Atlas, the homepage, The Shelves, and Writing were not redesigned. The Celestial Terrain was not built. Living Body stays at `checkpoint/living-body-sprint06.1-7e72948`. Visual Maps stay retired.

## Changes completed

### Observatory

The shortened entrance, the introductory sentence, and the section order are unchanged.

The Text’s instrument plate is now an editorial folio: a crop of the manuscript-study image beside the instrument number, title, guiding question, and entrance. The plate uses a class another instrument can reuse with its own image. No empty slot was added.

The field journal shows natural credit. The two authenticated fragments read “August 11, 2026 · Chelsea M. Thacker.” Those dates were already in their provenance strings; they were not newly invented. The heart passage is credited “June 24, 2026 · Chelsea M. Thacker,” the Atlas publication date of *Constraint Is Not the Opposite of Freedom*, and links to that essay. The internal `source` strings remain on the records and are not shown. A future note is another object in `OBSERVATIONS`, with `noticedAt` only when a source already establishes an ISO date, and `work` only when it comes from an existing titled piece.

The four current inquiries, their Threads, and the collapsed archive are unchanged.

### The Text

The approved question, introduction, and closing line are unchanged.

On a wide screen the introduction sits beside an atmospheric study image. The same image is cropped into the Observatory plate. The page is blank. No Hebrew or Greek in the picture is offered as a source. The picture is an illustration of a study, not a historical artifact.

The passage library is a catalogue of folios. Each card has a stable number, a double rule, the reference, a short excerpt from the verified original, themes, and the existing whisper. Genesis and Exodus read “Hebrew · Torah.” John reads “Greek · Gospel.” Ready passages no longer say “Ready.” A passage that is not ready would say “Not yet open” or “Study in progress” and would not pretend to be available. Search still covers reference, language, theme, corpus, and the excerpt.

In a study, the Hebrew or Greek line comes before the English. The full English reading remains. Listen and “Read from here” sit in the manuscript heading, so a long passage does not have to be scrolled before those controls appear, and the manuscript column is not sticky. Selected words keep a gold mark. The word panel opens under the line and is brought into view. On the parchment, the word’s gloss, senses, and caution are ink rather than the cream used on the forest ground.

“Why this?” is now “Evidence and reasoning.” The citations and status lines inside it are the same. Jewish, Christian, and academic readings stay in their groups. Linguistic notes, translation comparison, historical context, exploratory connections, and open questions stay in their own layers. An author-inquiry layer remains reserved in the study type and is not shown.

## Artwork

**Used:** `public/images/sanctuary/sanctuary-text-manuscript.jpg`  
An intimate study table in the existing cloister: warm daylight, aged blank paper, weathered wood, a brass glass and divider, fern and olive. Forest green and antique gold match the Sanctuary. The page carries no script.

If this picture is declined, a replacement should be about 1200×1600, warm natural light, ivory paper, wood, brass, and botanical cuttings, with no letters of any alphabet. Prompt:

> Intimate scholarly study corner, photorealistic, forest-green shadow and antique-gold light. A wooden desk by a window, warm daylight, an open manuscript of blank aged parchment with only paper fiber. Absolutely no letters, no Hebrew, no Greek, no Latin, no calligraphy, no stamps, no inscriptions. A closed brass magnifying glass and a small brass divider beside the page. A pressed fern and a sprig of olive at the margin. Contemplative European study. No people, no church interior, no fantasy glow, no religious icon, no readable book title.

## Editorial review — investigations still forming

No status was changed. No new sentences were written. The only visitor text for these four is what `lib/observatory/growing-ideas-data.ts` already holds. Unlike the field notes, these sentences have no separate authentication record. Their authorship beyond “present in the repository, and named in the editorial documents” is **Unresolved**.

| Investigation | What is there | Status in data | Provenance | Recommended disposition |
|---|---|---|---|---|
| The Architecture of Trust | Title only. The page adds the existing seed sentence, “Still a seed — the shape has not yet formed.” Theme id `th-relationship`. | Seed | Named in the canonical map, First Principles, and the writing roadmap as a future essay, not as finished writing. | Leave it a seed. Do not invent a body. |
| What Systems Preserve | One sentence: “Every system reveals itself through what it preserves — and what it is willing to lose.” Theme ids `th-reality`, `th-information`. | Taking form | The sentence lives only in the growing-ideas record. No matching essay was found. | Leave the sentence and the status. Chelsea can authenticate it or retire it later. |
| The Grammar of Silence | One sentence: “Before language arranges experience, something else holds the shape. Not emptiness — structure without words.” Theme ids `th-language`, `th-consciousness`. | Taking form | Named in the editorial review and the writing roadmap beside the question “Can language hold the unsayable?” The review says to grow it only if it becomes distinct from that question. | Leave it forming. |
| Constraint as Companion | Two sentences about freedom, form, and the heartbeat. Theme ids `th-freedom`, `th-embodiment`. | Almost ready | The editorial review says this blooms toward *Constraint Is Not the Opposite of Freedom* and should not be published as a near-copy. | Leave the status. Chelsea decides whether it folds into that essay or waits for a new angle. |

## Research and interaction preservation

Passage records, sources, original-language tokens, routes, speech, translation comparison, evidence relations, and the six study layers are the same research as before this sprint. The author-inquiry layer is still only a type member. No new interpretation was written, and none was attributed to Chelsea.

## Future research — recorded, not built

A later instrument pass may explore a word or concept across passages: breath, life, light, spirit, beginning, word, being. Each link should say which kind it is:

- shared lexical root
- semantic similarity
- historical association
- interpretive relationship
- exploratory connection into the Atlas

Those kinds must not be collapsed into one “related” list. Nothing in that graph was added here. The Celestial Terrain and The Living Body remain separate projects.

## QA

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Pass |
| `npm run lint` | Pass, with the existing unused-variable warnings |
| `npm run build` | Pass, including canonical integrity and Evolutionary Spiral gates, before the final parchment-contrast adjustment |
| `npx next build` | Pass again for Listen placement and parchment contrast, including evidence labels |
| `npm run test:threads` | Pass |
| `scripts/verify-sprint072.mjs` | 8/8 on the studio build before the final contrast pass |
| `scripts/verify-sprint073.mjs` | 10/10 on the final preview — Chromium 1280×800 and WebKit 390×664 |

The click-through checks the instrument plate, journal credit, catalogue filters and search, Genesis 1:1–5 with Hebrew before English and a non-sticky manuscript, Genesis 2:7 with a selected Hebrew word, Listen in the manuscript controls, an open evidence drawer, John in Greek, and a related-passage link. Screenshots: `docs/references/sprint-07/screenshots/s073-*`.

## Remaining limitations

- The four forming investigations keep their maturity and wording. Release decision A30 withholds them from public discovery; they are not dissolved.
- The study image is an illustration. A book in the scene may carry unreadable tooling; it is not a cited manuscript. Chelsea can replace the file.
- Cross-passage concept exploration is documented only.
- Author inquiry is reserved and hidden.
- Sprint 07 shipped at `671ffaf`. Sprint 08 has not started.
