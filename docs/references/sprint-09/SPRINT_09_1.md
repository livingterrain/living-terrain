# Sprint 09.1 — The research handoff

**Status:** Ready for review. Not a public change.  
**Continues from:** Sprint 09.0 checkpoint `e9a4ddd` on `feature/living-research-sprint09`  
**Baseline:** production `5a78021`. Rollback tag `checkpoint/pre-sprint-08-prod` remains `b8d6f7b`.  
**Decision:** A32  
**Date:** 2026-12-11

The blank form is `HANDOFF_TEMPLATE.md`. A filled synthetic revision is `examples/synthetic-photoperiod-handoff.md`. The Sun fact-sheet claim, already public, is read back through the same fields in `examples/public-claim-sun-measure.md`.

`SUGGESTED_RELATIONS` stays empty. No page, route, instrument file, or canonical object was edited.

## What the template is for

A person prepares a handoff inside the Living Terrain Research Institute. That workspace already holds seven research dossiers, a Research Charter, an Evidence and Hypothesis Register, and Weekly Research Briefings. The template is a portable text form. It can be pasted into that conversation. It is not a database, and nothing in the site reads it.

The repository keeps the blank form and synthetic examples. A real packet, and any withheld or private material inside it, stays in the Institute. Ignoring `/research/private/` only catches a file that was saved on disk by mistake. It is not the privacy boundary.

## How a revision keeps the earlier decision

The submission id is stable. Each change adds a revision row and a new decision block. The earlier row stays, including a decline or a withholding. A later understanding does not erase it.

The current revision holds the wording now proposed. Previous revisions sit below it, unchanged. If a public sentence is later replaced, the public file changes only after the new exact wording is approved. The old decision remains in the packet history.

A contradiction in another instrument is named by that claim’s id and that instrument’s name. The packet does not translate the other discipline’s evidence word into this one. How a visitor might see that crossing is not part of this sprint.

## How a person carries an approved claim across

This is a manual edit. There is no importer and no publish button.

1. In the Research Institute, fill a copy of the template. Leave personal lines and withheld dossiers there. Record only that they were withheld.
2. Review the current revision. The decision names the exact public sentence, or it withholds or declines the revision.
3. When the decision is withheld or declined, stop. Do not open a public file.
4. When the decision is approved, copy only the approved sentence and the destination. Open the existing file for that destination and write the sentence in the vocabulary that file already uses.

| Destination | Where the sentence goes | Evidence word to use |
|---|---|---|
| Observatory journal | `lib/observatory/observations.ts`, and only with Chelsea’s authentication | the observation form that matches the stance |
| The Text | the passage file’s `EvidenceClaim` | that passage’s category, confidence, and verification |
| Celestial Terrain | the existing claim list or folio | `calculated`, `astronomical-measure`, `established-mechanism`, `emerging-research`, `historical`, `symbolic`, or `exploratory-question` |
| Evolutionary Spiral | the existing epistemic record for that statement | one kind already defined for the Spiral |
| Shelves or Writing | an essay or field note that is actually being written | the writing’s own voice, not a research-packet voice |
| Atlas | no sentence is published by the bond alone | a bond is the separate approval below |
| Living Body | do not use | closed until its own architecture is approved |

5. If “Requires separate approval” is yes, leave `CANONICAL_RELATIONS` and `SUGGESTED_RELATIONS` alone until the bond decision itself is approved. Then a person copies that one bond into `CANONICAL_RELATIONS` with provenance `AUTHORED` or `SOURCE_GROUNDED`. Approving the sentence does not do this.
6. Run `npm run verify:canonical`. Run the tests that belong to the destination that changed. This sprint changes neither, so the canonical check is the one that applies.
7. Do not deploy from the handoff.

## What stays out of Sprint 09.2 until review

Sprint 09.2, if approved, would be one real approved sentence written into one existing destination. It is not started. No dossier, register, or briefing has been copied here.
