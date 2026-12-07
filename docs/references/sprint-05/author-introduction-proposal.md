# Author introduction — proposal (Sprint 05, Workstream 4)

> **REQUIRES HUMAN APPROVAL.** Nothing in this file is live. No biographical fact is asserted that is not already on the site; every line below is recombined from existing `/about` copy, `siteConfig`, and the page metadata. Chelsea owns voice, facts, and what is shared about herself.

**Evidence labels:** *Verified* = already present in repo. *Proposed* = new wording, unapproved. *Unresolved* = needs a decision.

## Source material (Verified)

- Name: `siteConfig.author` — "Chelsea M. Thacker" (`lib/atlas/data.ts`).
- `/about` metadata: "author of Living Terrain, an evolving body of work on the hidden architectures that shape perception, embodiment, relationship, meaning, and reality."
- `/about` whisper: "The one who built this place — not the subject of it."
- `/about` body: "I am less interested in being an author than in being a careful observer…"; "This is not a biography. It is an invitation."
- Voice constraints: `docs/references/writing/VOICE_AND_TONE.md`; AGENTS.md "everything whispers".

## Where the existing About already does the job

`/about` already reads as a first-person introduction and explicitly declines to be a biography. The honest finding is that **the site may not need a longer introduction** — it may need a *door* to it. This sprint adds that door (home "About the author" whisper, shipped, see `visitor-orientation.md`). Options below are for what, if anything, to add to the page itself or to the home.

## Option A — Home whisper (one line, ~20 words) — *Proposed*

> Living Terrain is the working notebook of Chelsea M. Thacker — essays, maps, and questions about how things relate.

- Surface: could replace/sit beside the existing `sanctuary-home__lede` or the new quiet row. **Not wired.**
- Risk: "working notebook" and "how things relate" are new phrasings; the lede ("A place to study the living world…") is already approved. Recommend leaving the lede alone and using only the new link.

## Option B — About opening paragraph (3 sentences) — *Proposed*

> I'm Chelsea M. Thacker. Living Terrain is where I map what I notice — the hidden architectures that shape perception, embodiment, relationship, meaning, and reality. I'm a careful observer more than an authority, and this place is an invitation rather than a biography.

- Reuses existing sentences nearly verbatim; adds only the first-person name line.
- Would sit above the current first paragraph (which would then need a light de-duplication — human decision).

## Option C — Margin line under the About title — *Proposed*

> Essays first on Substack. Maps and field journals here.

- Orients a newcomer to the two places the work lives. Contains no biography.
- Overlaps with existing "Essays are first published through Living Terrain on Substack…".

## Unresolved (human decision required — not invented)

1. Whether to include any biographical fact (profession, location, background, credentials). None are in the repo as approved public copy; **none were added**.
2. First person ("I'm Chelsea…") vs. the current third-person-ish byline treatment.
3. Whether the printed field journals deserve one sentence of authorial context on `/about` (see `visitor-orientation.md` §Field journal).
4. Photo / portrait: none exists in the reference library; none proposed.

## Recommendation

Approve **Option B** wording (or edit it) and apply it to `/about`; leave home copy untouched. Until approved, `/about` is unchanged.
