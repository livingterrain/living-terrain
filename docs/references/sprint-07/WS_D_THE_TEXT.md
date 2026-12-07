# Sprint 07 · Workstream D — The Text (intellectual experience)

**Branch:** `feature/living-terrain-editorial-sprint07`  
**Date:** 2026-12-07  
**Status:** Draft for Chelsea’s approval — **not implemented**  
**Labels:** Verified · Inferred · Unresolved

---

## Current experience audit (Verified)

| Element | Location | Content |
|---|---|---|
| Route | `/observatory/the-text` | Instrument 01 inside SanctuaryInstrumentShell |
| Question | `INSTRUMENT_01.question` · metadata description | “What survives translation?” |
| Intro | `TheTextLanding.tsx` | Translation carries meaning; look beneath English; “Don’t replace the translation. Reveal the terrain beneath it.” |
| Method | `INSTRUMENT_01.methodBody` | Fixed hierarchy: Text → Language → Context → Interpretation → Follow the terrain → What remains open |
| Passages | Genesis 1:1–5, Genesis 2:7, Exodus 3:13–15, John 1:1–5 | Hebrew / Greek prototypes with epistemic strata |
| Architecture lock | `content-packet.ts` | Do not invent scholarship |

The Text is already more than a bilingual widget: it separates lexical range from occurrence meaning, attributes interpretive traditions, and walls off “follow the terrain” from linguistic conclusions. The live question, however, still centers **translation survival** more than **inherited language as terrain**.

---

## Proposed question replacement

| Before | After (proposal) |
|---|---|
| What survives translation? | **What lies beneath the words we inherit?** |

### Rationale (Inferred — for approval)

- “Survives translation” can sound like a loss/gain ledger about English Bibles.  
- “Lies beneath the words we inherit” opens original languages, semantic range, historical context, and interpretation without implying a conspiracy of translators — aligned with existing method copy.  
- Echoes Living Terrain language of terrain / beneath / inheritance already present in the instrument principle line.

---

## Proposed introductory copy (before → after)

### Lead question + opening

**Before (Verified):**  
> What survives translation?  
> Translation carries meaning across languages, cultures, and centuries. It also requires choices.  
> This instrument lets you look beneath the English: at words, grammar, semantic range, textual relationships, and competing interpretations.  
> Don’t replace the translation. Reveal the terrain beneath it.

**After (proposal — do not ship without approval):**  
> What lies beneath the words we inherit?  
>  
> Scripture reaches us already interpreted — through languages older than our own, through grammar that shapes what can be said, and through traditions that taught us how to hear.  
>  
> This instrument does not discard English. It opens the ground under it: the original words, their range of senses, the historical settings that held them, and the named voices that have read them.  
>  
> Translation remains a companion. The work is to see the terrain it walks across.

### Method summary (optional soft revision)

Keep the existing six method paragraphs; they already encode epistemic discipline. Optional first-line tweak:

**Before:** “This instrument moves in a fixed hierarchy…”  
**After (proposal):** “Reading here moves in a fixed hierarchy — so linguistic evidence is never collapsed into later interpretation:”

---

## Metadata strings that would change if approved

- `app/(site)/observatory/the-text/page.tsx` description  
- `app/(site)/observatory/the-text/layout.tsx` description  
- `lib/observatory/the-text/index.ts` → `INSTRUMENT_01.question` (+ supporting lines)

**Not changed in Sprint 07.**

---

## Decisions requiring Chelsea’s approval

1. Adopt “What lies beneath the words we inherit?” as the instrument question?  
2. Adopt the revised landing intro (or a marked-up hybrid)?  
3. Any passage-priority changes (new packets) — out of scope unless separately commissioned?
