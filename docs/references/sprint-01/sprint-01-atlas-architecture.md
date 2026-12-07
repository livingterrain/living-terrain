# Sprint 01 — Atlas architecture beneath the five Root Territories

**Agent:** B (architecture investigation) · **Branch:** `sprint01/atlas-architecture` · **Base:** `c3b0a4f`
**Status:** PROPOSAL — nothing here is approved or implemented. No runtime source was changed.
**Labels:** **Verified** = read in repo / run output this sprint · **Inferred** = reasonable reading, unconfirmed · **Unresolved** = needs Chelsea.

Checks run on the base commit (verified): `verify-canonical` OK (71 relations, 0 issues, 112 essays without trusted relations), `verify:atlas-model` OK, `test-atlas-journey-editorial` passed.

---

## 1. Verified current architecture

### 1.1 Layers (what actually exists)

| Layer | Source of truth | Shape (verified counts) |
|---|---|---|
| Root Territories | `lib/atlas/architecture.ts` `ROOT_TERRITORIES` | 5; each lists `conceptIds`; depth `deep/forming/thin` is a hand-set field |
| Question placement | `architecture.ts` `QUESTION_PLACEMENTS` | 7 questions → one Territory each; `before-collapse` is `journeyOpen: false` (duplicate-spine guard) |
| Concepts | `lib/atlas-v1/content.ts` `ATLAS_V1_CONCEPTS` | 10 |
| Journeys | `ATLAS_V1_QUESTIONS[].relations` / `.evidence` | 6 open paths, each 3–4 stops, linear first-edge progression |
| Evidence | `ATLAS_V1_ESSAYS` + `ATLAS_V1_SOURCE` | 11 packs; each `SOURCED_FROM` a real essay/book (canonical) |
| Territory ↔ Thread / dual roots | `lib/atlas/model.ts` `V1_CONCEPT_PLACEMENTS` | frozen Phase 1: 5 Territory-only, 5 Both; `participation` r3/r1, `adaptation` r1/r5 |
| Branches | `lib/atlas/branches.ts` | 5 authored lateral openings; resolved only if target stop is on an open path |
| Canonical graph | `lib/canonical/{objects,relations,validate}.ts` | 11 object types incl. CONCEPT, QUESTION, EVIDENCE, CHAMBER, BOOK, ESSAY; 71 trusted relations (RELATES_TO 21, EVIDENCE_FOR 17, SOURCED_FROM 12, HAS_CHAMBER 8, QUESTIONS 7, APPEARS_IN 5, SUPERSEDES 1); `REVIEW_RELATIONS` empty by rule |
| Threads | `lib/threads/vocabulary.ts` + `data/publications/essay-threads.json` | 10 Threads; essay assignments are authored editorial metadata |
| Themes | `lib/atlas/data.ts` major-concepts (`th-*`), `/themes/[slug]` | 12 kept active; only `relationship`, `consciousness` alias Threads (`model.ts`, `lib/threads/theme-aliases.ts`) |
| Legacy graph | `ATLAS_DATA.connections` via `lib/atlas/build.ts` | separate "Strand" edges, includes inferred; explicitly isolated from canonical |

### 1.2 How Territories relate to everything else

- **Territory → Concept:** authored list (`architecture.ts`), mirrored by `model.ts` and checked by `assertAtlasModelIntegrity`. Verified.
- **Territory → Question/Journey:** authored via `QUESTION_PLACEMENTS`. Territories hold 1 (r1, r2, r4), 2 (r3) or 2 (r5, one of which is non-journeyable) questions. Verified.
- **Territory → Evidence → Work (essay/book):** *derived, not authored.* `getTerritoryMatrix` (`lib/atlas/territory-landmarks.ts`) walks concept → `EVIDENCE_FOR` → `SOURCED_FROM`, trusted provenance only, caps works at 3, upgrades superseded `b2` to `b8`. This is the only place a Territory "contains" an Artifact. Verified.
- **Territory → Chamber:** **no relation exists.** Chambers attach to Books (`HAS_CHAMBER`, 8 rows) and essays (`APPEARS_IN`, 5 rows). A Territory reaches a chamber only transitively (concept → evidence → book → chamber), and the matrix surfaces the book/essay, not the chamber. Verified.
- **Territory → Thread:** none directly, by canon. Only five Both concepts bridge (`atlasBridgeForThread`, `AtlasThreadWhisper`, `ThreadAtlasBridge`). Verified.
- **Territory → Theme:** none authored. Verified (no Territory reference in theme code or canonical relations).
- **Territory is not a canonical object.** `CANONICAL_OBJECT_TYPES` has no TERRITORY; Territory lives only in `architecture.ts`/`model.ts`. Verified. (Inferred: intentional — Territory is region/geography, not an object.)

### 1.3 Territory interiors and navigation

- **Observation that differs from canon prose:** the canon rule says "Territory interior: `/chambers/[slug]`". In code, `/chambers/[slug]` (`app/(site)/chambers/[slug]/page.tsx`) is the **interior of a work (Book/Map)** — 7 chambers: *The Structure Beneath Reality, The Biology of Becoming, The Second Birth, Below Criticality, Embodied Physics, Feedback Is God, A Field Guide to the Experience*. There is no route per Root Territory. The Territory "interior" is the **inspect/OPEN state inside the `/atlas` entrance** (`components/void/TheVoid.tsx`, `TerritoryField.tsx`, data from `getTerritoryMatrix`): concepts, questions with Forming/alive state, up to 3 charted works. Verified. The docs/canon wording is therefore imprecise (see Open Question 1 — low stakes, doc fix only).
- **Into Atlas:** `/atlas` → Territory inspect → question → journey (`AtlasV1.tsx`, `AtlasJourneyLayer.tsx`). `/library`, `/questions`, `/atlas-map`, `/atlas-v1` redirect to `/atlas`. Verified (phase-0 URL freeze).
- **Out of Atlas, with return:** evidence "Where this came from" → essay → "Return to the Atlas" restores the journey (`lib/atlas-v1/journey-return.ts`, sessionStorage v1, TTL 2h); Thread whisper at Both stops saves a snapshot via `onLeaveToThread`; Thread page → Atlas bridge lands at the threshold only (no deep link into a concept). Verified.
- **Chamber → Atlas:** `ChamberPage` links to `/atlas/{slug}` (map plate) and `/atlas`; never to a Territory. Verified.
- **Essay → Atlas:** `EssayWhereThisSits` (`lib/reading/essay-context.ts`): Atlas evidence (8) → chamber (5) → Threads (112); 46 essays show nothing (canon checkpoint; re-verify before citing).

### 1.4 What is authored vs. gaps

**Authored (verified):** 10 concepts × 5 territories; 7 questions placed; 21 concept→concept `RELATES_TO` bonds with "why" copy (inside journeys); 17 `EVIDENCE_FOR`; 5 branches; chamber/essay `APPEARS_IN` for the b1/b8/b3 family; 5 Both Thread mappings.

**Gaps (verified unless noted):**

1. **112 of 120 essays have no trusted canonical relation.** They are rendered and carry Thread membership, but they are invisible to Territories. This is the dominant growth constraint.
2. **Thin Territories are thin in data, not just in label.** `r4` has one concept (`meaning`), one question, works `e4`/`e2` which are *shared* with r5 (`make-a-loop`, `looking-up` evidence appears in both). `r5`'s works are also `e2`, `e4`, `b8`. Evidence reuse across Territories is allowed by canon, but it makes r4/r5 matrices look alike. (Inferred: the "thin" signal is honest.)
3. **`before-collapse` evidence is one pack (`before-tragedy`) repeated on four stops** — its path is held unopened by design. Not a defect while `journeyOpen: false`.
4. **Territory depth is a hand-set constant**, not derived from the data beneath it. It can silently disagree with reality (e.g., r3 "forming" has 2 journeys and 3 works; r5 "forming" has 1 open journey).
5. **`participation` appears under r1 and r3** in `architecture.ts` `conceptIds`; `model.ts` calls r3 primary. Consistent with Phase 1 freeze, but the matrix lists it under both without telling the visitor which is primary. (Inferred: harmless; matrix ordering uses array order.)
6. **No authored route from a Territory to a Chamber, Theme, or non-journey essay.** Not a bug; a place where growth would otherwise tempt invention.
7. **Two sources of "which concept belongs where"** (`architecture.ts` `conceptIds` and `model.ts` `V1_CONCEPT_PLACEMENTS`) are kept in sync only by a runtime check that covers primary/secondary validity, not exact equality of membership.
8. **Concept → Essay link has two homes:** `ATLAS_V1_CONCEPTS[].essayId` and `QUESTIONS[].evidence`. The matrix reads both; adding a concept requires touching both.

---

## 2. Extensibility assessment

### 2.1 What attaches cleanly today (no new types, no invented bonds)

| New material | Clean attachment point | Cost |
|---|---|---|
| New essay/field note, no Atlas claim | `essay-threads.json` (Thread belonging) only; renders via registry | Zero Atlas change. This is the right default |
| New evidence for an existing concept | New `AtlasV1EssayId` pack + `SOURCED_FROM` + `EVIDENCE_FOR` in `canonical/relations.ts` | Medium; must pass `verify-canonical` and `test:atlas-journey-editorial` |
| New map/chamber | Book + chamber via series catalog → `HAS_CHAMBER` | Already pipelined |
| New living question under an existing Territory | `VOID_QUESTIONS`, `ATLAS_V1_QUESTIONS`, `QUESTION_PLACEMENTS` + editorial test | High editorial burden (this is the *Meaning* precedent); intentionally gated |
| Evidence for a thin Territory | Same as evidence row, targeted at `meaning`/`time` | Highest value per unit work |

### 2.2 What does not attach cleanly

- **A new concept** requires edits in six places: `AtlasV1ConceptId`, `ATLAS_V1_CONCEPTS`, `V1_CONCEPT_PLACEMENTS`, `ROOT_TERRITORIES.conceptIds`, canonical objects, and Thread frozen mapping decision. Not hard, but it is canon (Phase 1 freeze), so each is an approval event, not a growth path.
- **A new Territory or Thread** is out of scope by canon.
- **Linking an essay to a Territory directly** has no mechanism. Doing so by Thread-membership or by publication would violate "a Thread → Atlas mapping never places its essays in a Territory" and "publication never implies … Territory".
- **Registry-only essays (49)** can only be claimed by an editorial integration pass (D2, approval-gated).

### 2.3 Structural risks to growth (not to visitor experience)

1. Territory ↔ concept ↔ evidence logic is spread over `architecture.ts`, `model.ts`, `content.ts`, `canonical/relations.ts`, `territory-landmarks.ts`. Drift is possible; tests cover the journey editorial rules and canonical validity but not cross-module Territory coherence.
2. Hard-coded caps (`MAX_WORKS = 3`, `MAX_CONCEPTS = 5`) mean growth in evidence changes nothing visible after three works, with selection by journey order — an implicit editorial choice that is not recorded.
3. Journey progression uses `relations[concept][0]` (first authored edge). A second authored edge on a stop would be silently ignored by `authoredTrailToConcept` and journey progression. This is a trap for any "just add a bond" growth work.
4. `lib/atlas/data.ts` (841 lines, legacy graph) and canonical graph coexist with different trust rules; naive "related" code could cross them. Existing comments forbid it; no automated guard.

---

## 3. Recommendations (phased)

Every phase preserves: Phase 2.3 landscape entrance, Void → journey, the protected click path (`JourneyView`, `followBond`, bond `onFollow`), existing redirects, authored bonds/plates/chambers/essay-threads. **Phases 0–1 touch no visitor UI.** Phases 2+ are gated.

### Phase 0 — Doc correctness (no approval needed; docs only)

- 0.1 Clarify in `docs/atlas-2.0-phase-0.md` and the canon rule that `/chambers/[slug]` is the interior of a **map/work**, and that the **Territory interior is the in-`/atlas` inspect state**. (Canon rule edit needs Chelsea since the rule is canon text — see OQ1.)
- 0.2 Record in `docs/PROJECT_STATE.md` the verified graph counts above as a dated snapshot.

### Phase 1 — Architecture guardrails (engineering, non-visual; approval for scope recommended but low risk)

Goal: make growth safe before making it easy. Pure tests/scripts; no data model change.

- 1.1 **Territory coherence check** (`scripts/verify-atlas-model.ts` extension): assert `ROOT_TERRITORIES[].conceptIds` equals the set implied by `V1_CONCEPT_PLACEMENTS` (primary ∪ secondary), every `QUESTION_PLACEMENT.territoryId` exists, every question's start concept belongs to its Territory or is a listed exception. Verified today: the only mismatch is `before-collapse` (starts at `relationship`, an r3 concept, but is placed under r5 and is `journeyOpen: false`).
- 1.2 **Single-edge progression guard** in `test-atlas-journey-editorial.ts`: fail if any open-question stop has more than one authored outgoing edge, so a second edge can't be added without a conscious progression decision.
- 1.3 **Matrix report** (`npm run report:atlas-territories`): prints, per Territory, concepts, questions, evidence packs, works shown vs. works eligible (the cap's hidden remainder), and shared-evidence overlap between Territories. Read-only. This makes thinness measurable and gives Chelsea a basis for editorial priorities.
- 1.4 **Legacy/canonical isolation test**: assert no module under `lib/canonical`, `lib/atlas/model.ts`, `lib/atlas/territory-landmarks.ts` imports `lib/atlas/data` or `lib/atlas/build`.
- Out of this phase: any change to what visitors see.

### Phase 2 — Derived Territory depth (architectural; **needs approval**: touches `architecture.ts` semantics)

- 2.1 Keep `depth` as the authored label, but add a *computed* `observedDepth` (number of open journeys, concepts with evidence, distinct charted works) used **only by the Phase 1.3 report and tests** — a warning when authored depth and observed depth diverge by two levels. No visitor change; no automatic relabeling. Authored depth stays authoritative.
- Why approval: it introduces a second depth notion into the Territory model. (Architectural gate in `AGENTS.md`.)

### Phase 3 — Authoring path for new evidence ("attachment protocol", docs + one script; approval for the process)

A written, checkable protocol so new research/writing attaches without inventing bonds:

1. **Default: Thread-only or none.** New writing gets Thread assignment (authored) and nothing else.
2. **Claiming as Atlas evidence** requires, in one change: an evidence pack (verbatim excerpt, authentic), `SOURCED_FROM` (SOURCE_GROUNDED), `EVIDENCE_FOR` to an *existing* concept (AUTHORED), a statement of which stop it replaces or adds to, and passing `verify-canonical` + `test:atlas-journey-editorial` (no repeated evidence within a journey).
3. **Territory membership of the work is never declared**; it is *derived* via concept (already the case).
4. **Chamber/Theme/other-essay connections** stay authored one-by-one as `APPEARS_IN` / `RELATES_TO` with a `note` stating the source (e.g., "named in the chamber"). The existing 5 `APPEARS_IN` rows are the template: each cites where the relation is stated.
5. `scripts/atlas-attach-check.ts` (new, read-only): given a proposed JSON patch of relations, reports violations (untrusted provenance, unknown ids, superseded targets, missing `note` on `RELATES_TO`/`APPEARS_IN`, Territory-by-Thread inference). Never writes to canonical data.

### Phase 4 — Prioritized editorial attachment (needs Chelsea; content, not engineering)

The report from 1.3 will show where evidence is most needed. Inferred priority from current data: `r4` (Meaning) and `r5` (Time) share two essays; the next authored evidence should be distinct per Territory. **Candidates must come from Chelsea's existing corpus**; this proposal does not name or invent relations. Decision rule: drawing on registry-only posts (49) requires explicit approval (D2).

### Phase 5 — Visitor-visible growth (creative; **approval-gated, not recommended to start now**)

Candidates, each *requires* a design approval and must preserve the landscape entrance and protected journey path:

- 5.1 Matrix cap rationale: show "more works charted here" whisper when eligible > 3 (inside existing inspect state; no new component language).
- 5.2 Territory → chamber whisper inside inspect state when the shown book has an authored `HAS_CHAMBER` (the relation already exists; surfacing it is not invention).
- 5.3 Deep-link from Thread Atlas bridge to the Territory inspect state (currently threshold only).

Each of these is optional; none is needed for engineering growth safety.

### Priority and sequence

Phase 0 → 1 (immediately useful, zero visitor risk) → 3 (protocol) → 2 (only if 1.3 shows drift) → 4 (editorial) → 5 (only if requested).

---

## 4. Explicit non-goals

- No change to the Phase 2.3 botanical landscape entrance, `living-field` art, `TheVoid` presentation, or the dimensional branch plans.
- No new Territory, Thread, concept, Theme, journey, bond, or Territory↔Thread mapping. No second Thread for any Territory-only concept (`body`, `adaptation`, `time`, `meaning`, `reality`).
- No `ConnectionKind` identifier rename; no Strand/Trail storage-key rename.
- No Theme redirects; the twelve `/themes/*` stay.
- No change to protected journey code (`JourneyView`, `followBond`, bond `onFollow`, trail/notice→settle state) and no new per-question renderer.
- No automatic inference, suggestion, or AI-generated relations (`REVIEW_RELATIONS` stays empty).
- No Territory pages/routes; no Territory as a canonical object type (not recommended; would be an architecture change).
- No editorial integration of the 49 registry-only essays; no claim that publication implies Atlas membership.
- No push, deploy, or dependency changes.

---

## 5. Open questions requiring Chelsea

Only items I could not resolve from canon:

1. **Canon wording:** may the canon line "Territory interior: `/chambers/[slug]`" be corrected to "chamber = interior of a map/work; Territory interior = the inspect state inside `/atlas`"? (Doc-only; the rule file is canon text, so I did not edit it.)
2. **`before-collapse` placement:** it starts at `relationship` (r3) but is placed under r5 (`forming-no-journey`). Is the r5 placement intentional (so a guardrail should whitelist it), or provisional?
3. **Approval to begin Phases 1 and 3** (non-visual guardrails and the attachment protocol). Phase 2 and 5 items I'd hold until you say so.

Not a question: Phase 4 content choices — they follow your editorial priorities and the report; I am not proposing specific essays.

---

## 6. Evidence index

`lib/atlas/architecture.ts` · `lib/atlas/model.ts` · `lib/atlas/branches.ts` · `lib/atlas/territory-landmarks.ts` · `lib/atlas-v1/{content,questions,journey-return}.ts` · `lib/canonical/{types,relations,validate}.ts` · `components/atlas-v1/{AtlasV1,AtlasJourneyLayer,AtlasThreadWhisper,TerritoryField}.tsx` · `components/void/TheVoid.tsx` · `components/chamber/ChamberPage.tsx` · `components/reading/{ThreadAtlasBridge,EssayWhereThisSits}.tsx` · `app/(site)/chambers/[slug]/page.tsx` · `docs/atlas-2.0-phase-0.md` · `docs/PROJECT_STATE.md` · `docs/DECISIONS.md` · `.cursor/rules/atlas-journey-protected.mdc`
