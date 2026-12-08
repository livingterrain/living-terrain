# Sprint 07.2 — The Living Observatory

**Date:** 2026-12-08  
**Branch:** `feature/living-terrain-editorial-sprint07`  
**Checkpoint before this work:** `e9468e9` (`checkpoint/sprint-07.1-editorial`)  
**Preview:** http://127.0.0.1:3001  
**Not pushed. Not deployed.**

Atlas, homepage, Shelves, and Writing were not redesigned. The Celestial Terrain was not built. Living Body stays checkpointed. Visual Maps stay retired.

## What visitors see

### Observatory

The study artwork and the sentence “Ideas and investigations still forming — research as it exists before it becomes a map.” remain. The entrance is a short band rather than a full-height split, and the old pathway list is gone.

Under the entrance, in order:

- **Under study** — the four current inquiries, each opening its existing Thread
- **Instruments** — a parchment plate for The Text, in a grid that can hold another instrument later without an empty slot
- **Investigations still forming** — the four existing growing inquiries
- **Field journal** — two notes, with the third behind “Earlier notes in this journal.” A date appears only when the note has one. These three notes have a source line and no date. None is tied to an investigation, so none is given one.
- **Threads** — the Threads already attached to the current inquiries
- **Archived investigations** — collapsed; the six historical pages remain

### The Text

The approved question, introduction, and closing line stay. Passages open from a compact library with search and a Hebrew / Greek filter. Each card shows reference, language, themes, availability, and its existing whisper.

A passage study keeps the manuscript in view: English, the complete Hebrew or Greek line, and the word panel beside that line. Study layers are Language, Translations, Context, Interpretations, Related, and Sources. The active layer can be opened with a hash (`#interpretation` and the other layer ids). On a wide screen the parchment stays beside the layer. On a phone the manuscript stacks above the layers.

Jewish, Christian, and academic readings stay grouped under their existing headings. Every reading, citation, translation comparison, and open question remains. Exploratory connections stay separate from related texts. An author-inquiry layer is reserved in the study types and is not shown.

Listen sits in the margin above the manuscript instead of covering the parchment.

## Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Pass |
| `npm run lint` | Pass; pre-existing warnings only |
| Production build | Pass, including canonical and Evolutionary Spiral gates, then a rebuild after the mobile manuscript wrap |
| `scripts/verify-sprint072.mjs` | 8/8 — Chromium 1280×800 and WebKit 390×664 |

The click-through opens the Observatory, filters the library, deep-links Genesis 2:7 to Interpretations, selects a Hebrew word and a Greek word, opens Translations and Sources, and follows a related passage. Screenshots: `docs/references/sprint-07/screenshots/s072-*`.
