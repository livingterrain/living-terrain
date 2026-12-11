# Sprint 09.0 — Living Research Architecture

**Status:** Approved 2026-12-11. Architecture only. Not a public change.  
**Baseline:** production `5a78021` on `main` (Sprint 08.3 record). Instrument commit `5916b93`.  
**Branch:** `feature/living-research-sprint09`  
**Preserved:** `checkpoint/pre-sprint-08-prod` → `b8d6f7b`. This sprint does not move that tag, does not push `main`, and does not deploy.  
**Date:** 2026-12-10. Resolutions recorded 2026-12-11.

Living Terrain already knows how to keep a public claim distinct from a question, a symbol, and a personal note. It does not yet have a way for ongoing research, kept outside the site, to approach those public forms without becoming them too early.

This document audits what exists, proposes a handoff, and stops before implementation.

## What this sprint is asking

An external research workspace holds recurring programs in biomedical science, cognition, technology, ecology, systems science, philosophy, and theology. Those programs are the workspace’s own shelves. They are not Territories, Threads, instruments, or visitor rooms.

The site should be able, over time, to receive a question or a claim from that work when a person judges it ready. Reception has to keep these stances apart:

| Stance | What it is allowed to say |
|---|---|
| Observation | What was noticed, measured, or recorded, at a named source, without a cause |
| Established evidence | A finding or mechanism the cited literature treats as settled, with its limits stated |
| Interpretation | A reading of evidence, a text, a symbol, or a tradition |
| Hypothesis | A provisional proposal, including a contradiction or a revised understanding |
| Personal reflection | One person’s noticing, journal, or unfinished sense |

A submission must not create a public page, a canonical relationship, or a scientific conclusion by being written down. Private research and personal observations stay outside public builds, search indexes, and Git history.

## Audit — verified on `5a78021`

### Canonical registry

`scripts/verify-canonical.ts` requires 175 objects and 71 relations.

| Type | Count | Role |
|---|---|---|
| BOOK | 8 | Charted maps, including one superseded edition |
| ESSAY | 120 | Hand-authored Atlas essay records |
| OBSERVATION | 3 | Authenticated Observatory notes |
| VISUAL_MAP_COLLECTION | 1 | Retired from public view |
| VISUAL_MAP_PLATE | 7 | Retired from public view |
| CHAMBER | 7 | Territory interiors |
| CONCEPT | 10 | Atlas V1 concepts |
| QUESTION | 7 | Atlas V1 living questions |
| EVIDENCE | 11 | Pointers to essay or book evidence packs |
| MODEL | 1 | The Evolutionary Spiral |

Default reads return only `AUTHORED` and `SOURCE_GROUNDED` relations (`lib/canonical/types.ts`). `INFERRED` and `SUGGESTED` are types for a review queue. `SUGGESTED_RELATIONS` is empty, and its file says an approved row must be copied into `CANONICAL_RELATIONS` by a person. A status change does not make it canonical. The file also says not to populate that queue from inference or from an agent.

Relation verbs already supported: `RELATES_TO`, `SOURCED_FROM`, `EVIDENCE_FOR`, `QUESTIONS`, `HAS_CHAMBER`, `APPEARS_IN`, `SUPERSEDES`. The same file says not to add further verbs until a trusted source states that relationship.

Field notes are not canonical objects. Legacy theme ids are not canonical objects. Visual Maps remain in the registry with archived visibility and redirect publicly to The Shelves.

### Atlas rooms and types

Five Root Territories: Living systems, Reality / structure, Participation, Meaning / orientation, Time / emergence.

Ten Threads: boundary, intelligence, relationship, logos, participation, constraint, consciousness, translation, feedback, technology.

Phase 1 still holds. Territory-only concepts are body, adaptation, time, meaning, and reality. Both Territory and Thread: relationship, feedback, technology, constraint, participation. A Thread is not created because a research program shares a word with a Territory.

### Instruments, each with its own evidence language

These vocabularies are doing different work. Sprint 09.0 does not merge them.

**The Text** (`lib/observatory/the-text/epistemic.ts`, `types.ts`). A claim has a category, a confidence, source ids, and a verification status. Scholarly categories stop at interpretive tradition and scholarly interpretation. `living-terrain-exploration` and `open-question` are post-evidence: they must not wear the styling of a linguistic conclusion. `TerrainExploration` cannot carry source ids. Passage relations (`textual`, `linguistic`, `contextual`, `interpretive`, `conceptual`) are separate from exploratory terrain links. Sources attach to the claim, not to a section bibliography. An author-inquiry layer exists in the study type and is not rendered (DECISIONS, Sprint 07.2).

**The Celestial Terrain** (`lib/observatory/celestial-terrain/evidence.ts`). Kinds: calculated, astronomical measure, established mechanism, emerging research, historical material, symbolic interpretation, author observation, exploratory question. The public instrument shows three perspectives. The Measured Sky takes calculated claims and, for a written folio, astronomical measures. The Living World takes established mechanism, emerging research, and exploratory question. The Interpreted Sky takes historical material and symbolic interpretation. Author observation is named and is not rendered. `getPublicCelestialObservations()` returns an empty list. Observed Life stays reserved.

**The Evolutionary Spiral** (`lib/evolutionary-spiral/epistemic.ts`). Families: empirical research, conceptual framework, texts and traditions, symbolic comparison, model projection, and provisional or debated. A hypothesis is not an empirical mechanism. A theological interpretation is not a textual observation. Model projection is defined and is not yet in the visitor legend. The Spiral’s canonical object has no inferred Territory, Thread, essay, or chamber bonds.

**The Observatory journal** (`lib/observatory/observations.ts`). Three public notes. Each has a body, a visibility, a provenance, and a source string. The source string stays off the page. Forms already include observation, fragment, question, pattern, quote, contradiction, and anomaly. `contradicts` and `uncertainty` exist on the type. The file’s rule is stricter than “the sentence exists in the repo”: Chelsea authenticates it, or the words are exact published language, or they trace to a real note she made. Earlier AI scaffolding is not trusted. Visibility can be `private`, but a private entry placed in this committed array would still enter Git history. That is the wrong place for a private reflection.

**Forming investigations** (`lib/observatory/growing-ideas-data.ts`). Four records, all `discovery: "internal"`. They stay in the repository. Public listings, search, the sitemap, and the growing routes use `getPublicGrowingIdeas()`, which is empty, so those routes 404. This withholds discovery. It does not keep a text out of Git. Private research must not imitate this pattern.

**Search and the sitemap.** Search is built from the public Atlas index (`lib/content/index.ts`). The sitemap adds only public growing ideas. Neither path is an intake.

**Published writing.** Atlas essay records are hand-authored. The publication registry is separate. A published essay is not thereby an Atlas member, an evidence pack, a chamber, or a Territory. Thread assignment is authored editorial metadata.

**Living Body.** Isolated on `feature/living-body-sprint06.1`. It is not a destination this branch can write into.

**Visual Maps.** Retired. Not a destination.

## What is missing

There is no record type for a research submission that is still outside the site. The closest pieces are:

- a celestial or Text or Spiral claim, which is already public once the instrument renders it
- a canonical relation, which is already trusted once it is in `CANONICAL_RELATIONS`
- a growing idea, which is committed even when undiscoverable
- an Observatory note, which is committed even if marked private
- `SUGGESTED_RELATIONS`, which is the right queue for a proposed bond and is empty on purpose

Instrument claims are not canonical objects. Writing a Sun fact into the celestial folio does not register a `CONCEPT` or an `EVIDENCE` row. That separation is worth keeping. A research finding and a canonical bond are two approvals, not one.

## Proposed model

Keep the research in the external workspace. When something is ready to be considered for Living Terrain, a person prepares a **handoff packet**. The packet is a review document. It is not a page, not a module the site imports, and not a canonical object.

```text
external workspace          handoff packet           existing public record
(private; not in Git)  →    (review only)       →    (only after approval)
programs, notes,             question, claims,        Text claim, celestial
personal reflections         sources, limits,         claim, Spiral kind,
                             proposed bonds           journal note, essay,
                                                      or a copied canonical relation
```

### Packet

A packet names one question and one or more claims. Each claim has one stance from the table above. A claim that mixes a measurement and a meaning is split before review.

For each claim:

- the statement, in words that could later be public
- the stance
- what it does not establish
- uncertainty, in ordinary language
- other claim ids it contradicts or revises, when those ids already exist
- sources, each with a citation, a locator, and a provenance of primary, secondary, or personal

For the packet as a whole:

- the workspace program, as a private filing label, not a visitor category
- proposed pointers to existing ids only: a canonical object id, a Thread id, a Territory id, an instrument claim id, an essay slug, a Text passage slug
- each pointer marked `SUGGESTED`, with a rationale a person wrote
- one proposed destination, or none
- editorial status: `draft`, `in-review`, `withheld`, `approved`, `declined`

Destinations that already exist:

| Destination | Receives, after approval | Does not receive |
|---|---|---|
| Observatory journal | An authenticated public note, using `Observation` | Unauthenticated or private text |
| The Text | A claim in that passage’s category, confidence, and verification | A linguistic conclusion made from a post-evidence note |
| Celestial Terrain | A claim whose kind already belongs to The Measured Sky, The Living World, or The Interpreted Sky | Author observation, until that layer is deliberately opened; a new planetary folio |
| Evolutionary Spiral | A statement in an existing epistemic kind | A new family, or an inferred Territory bond |
| Atlas | A `SUGGESTED` relation, later copied by hand if approved | An inferred bond, a new Territory, a new Thread |
| The Shelves / Writing | A piece of writing that is actually being written | A research note presented as an essay |
| Living Body | Nothing from this branch | Any merge or shared claim |
| Visual Maps | Nothing | Revival |

`approved` on a packet means a person has accepted a specific public wording and a specific destination. It does not publish the packet. A later, separate change writes that wording into the destination’s existing file. If a canonical bond is also accepted, a person copies it into `CANONICAL_RELATIONS` with `AUTHORED` or `SOURCE_GROUNDED`. Leaving it in `SUGGESTED_RELATIONS` with status `approved` is not enough. The queue’s own comment says so.

### Stance, mapped onto languages the site already uses

The packet’s five stances are the editorial language. Each destination keeps its own words.

| Packet stance | The Text | Celestial Terrain | Evolutionary Spiral | Observatory |
|---|---|---|---|---|
| Observation | `primary-text` and other directly attested textual notes | `calculated`, `astronomical-measure` | `empirical-observation`, `textual-observation`, `historical-observation` | form `observation` or `quote` |
| Established evidence | scholarly category, `widely-attested` or `directly-attested`, `verified` | `established-mechanism` | `empirical-mechanism` | not a journal form |
| Interpretation | `scholarly-interpretation` or `interpretive-tradition`; Living Terrain exploration stays post-evidence | `historical`, `symbolic` | textual, theological, or symbolic kinds | form `pattern`, when it is her authenticated noticing rather than a literature claim |
| Hypothesis | `open-question`, `exploratory`, `awaiting-research` | `emerging-research`, `exploratory-question` | `hypothesis`, `contested-interpretation` | form `question` or `contradiction` |
| Personal reflection | the unrendered author-inquiry layer is not a back door | `author-observation`, still unrendered | no kind | only after she authenticates a public wording |

A personal reflection does not enter the packet’s committed text. The packet may say that a personal line exists and was withheld. The line itself stays in the external workspace.

### Contradictions and revision

The Observatory type already has `contradicts`. The Spiral already distinguishes a hypothesis from a contested interpretation. The Text already allows `disputed`.

A later packet may name an earlier public claim and say the understanding has changed. The earlier public wording stays until a person approves the revision. The revision does not silently overwrite the source, the date, or the previous qualification. Both statements can remain, with the later one marked as a revision, when the destination already has a place for dispute. Where it does not, the packet stays withheld rather than forcing a new UI.

### What never happens automatically

- no route, sitemap entry, or search document
- no row in `CANONICAL_RELATIONS`
- no new Territory, Thread, instrument, or planetary study
- no import of the packet by `app/` or `lib/`
- no commit of the external workspace, a personal observation, or an unapproved claim
- no treatment of a workspace program as a visitor category

`discovery: "internal"` is the wrong tool for this. It keeps the words in Git. Private material needs to be absent from the tree, not filtered at render time.

## Handoff process

1. The research stays in the external workspace, filed under its program.
2. A person decides a question is ready to be considered. They write a packet. Personal lines stay behind. Sources are named to the passage, table, or edition.
3. The packet is reviewed against this checklist:
   - one stance per claim
   - every non-personal claim has a source a reader could find, or the claim is a hypothesis and says so
   - limits and uncertainty are present
   - contradictions name the other claim rather than replacing it
   - every proposed pointer uses an id that already exists
   - the destination already has a vocabulary for that stance
   - nothing in the packet asks the site to conclude more than the source concludes
4. The outcome is one of: withhold, decline, or approve a stated public wording for one destination.
5. Only a later approved change edits an instrument, an essay, the journal, or `CANONICAL_RELATIONS`.
6. The canonical integrity check and the destination’s own tests run before any release. This sprint does not release.

Worked examples: [a synthetic packet](examples/synthetic-photoperiod-handoff.md) and [an existing public claim](examples/public-claim-sun-measure.md).

## Recommended phases

Each phase waits for approval of the one before it. None of them redesigns the site.

**09.0 — this review.** The audit, the packet, the two examples, and the open questions. No public change.

**09.1 — the guard and the blank form.** If the model is accepted: ignore a local directory so a private drop cannot be committed by accident; add a blank packet template beside this document; leave `SUGGESTED_RELATIONS` empty. Still no pages.

**09.2 — one real crossing.** Chelsea chooses one finding that is already sourced and already fit for an existing destination. A person writes the public wording into that destination’s current file. No second destination in the same change.

**09.3 — contradiction, once.** One approved revision of a claim that is already public, using the dispute language that destination already has.

**Later, only with a separate brief.** A quiet way for a visitor to witness an approved, still-unfinished question in the Observatory. That is a room decision. It is not part of 09.0–09.3. It must not become a dashboard, a program index, or a second Atlas.

Not in any of these phases: Visual Maps, a Living Body merge, new planetary studies, new Territories or Threads, production deployment from this branch.

## Resolutions (approved 2026-12-11)

The architecture above is accepted. These four points settle the questions that were still open in the review.

1. The external workspace is the existing Living Terrain Research Institute within ChatGPT. It holds seven research dossiers, a Research Charter, an Evidence and Hypothesis Register, and Weekly Research Briefings. This repository does not copy those documents.
2. Real private or withheld research never enters Git. The ignored `/research/private/` directory is a secondary safeguard, not the privacy boundary. The boundary is that a person does not copy that material into the repository.
3. A contradiction that crosses instruments may be explored later. Each instrument keeps its own evidence language. The packet may name the other claim. It does not translate one discipline’s kind into another’s.
4. Living Body stays closed as a public research destination until its architecture is approved on its own.

Also accepted with the architecture: the five stances stay editorial, not visitor labels. A workspace program is not a Territory or a Thread. Proposed bonds stay in the packet until a person approves that bond. The Text’s author-inquiry layer and celestial author observations stay unrendered. Registry-only essays, identity pairs, and Theme redirects remain separate open decisions.

## What was not done

## What was not done

No page, style, route, canonical object, or instrument claim was changed. Visual Maps stay retired. Living Body stays on its branch. Planetary studies were not expanded. Nothing was deployed.
