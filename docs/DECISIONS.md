# Living Terrain — Decisions Log

**Last updated:** 2026-12-15 (Sprint 09.2 production release)  
**Rule:** Record **human** decisions and explicit freezes. Do not invent decisions.  
**Labels:** Accepted · Deferred · Open · Rejected

---

## Accepted (verified)

### A1 — Philosophy is complete; implementation expresses it
**Source:** Atlas canon rule.  
Implementation must not redefine the world.

### A2 — Four rooms
**Source:** Atlas canon.  
Constellation `/` · Atlas `/atlas` · Shelves `/inquiry` · Observatory `/observatory`.

### A3 — Atlas 2.0 four types + terminology freeze
**Source:** `docs/atlas-2.0-phase-0.md` + canon.  
Territory · Thread · Artifact · Investigation.  
Thread ≠ Trail ≠ Strand ≠ Pathway. Territory ≠ Thread.

### A4 — Theme redirect policy (2026-09-22)
**Source:** Canon.  
Keep all twelve `/themes/*` active; no automatic Theme→Thread redirects; Relationship/Consciousness may keep quiet continuation links.

### A5 — Atlas journey is a protected core interaction
**Source:** `.cursor/rules/atlas-journey-protected.mdc`.  
Visual work may wrap; must not rewrite journey click path / bond wiring without approval.

### A6 — Commerce not centered
**Source:** Canon.  
No bookstore patterns; field journal links are marginal whispers.

### A7 — Phase 2.3 botanical Atlas landscape is the accepted working entrance
**Source:** Human visual verification after surgical recovery (2026-12-01 conversation).  
Committed in `e7cc4dc`. Checkpoint, not claimed as eternal final design. Sprint 01 preserved it.

### A8 — Phase 2.0–2.3 botanical visual identity foundation
**Source:** Commit `e7cc4dc`.  
Observatory/Atlas botanical tokens; Atlas-scoped typography; landscape artwork + entrance.

### A9 — Dimensional asset folders may be prepared without changing presentation
**Source:** Human instruction (2026-12-01): create experimental branch + empty `public/images/atlas/dimensional/{environment,territories}/`.  
Preparation only.

### A10 — Autonomous Sprint 01 authorized
**Source:** Human instruction (2026-12-07): commit docs checkpoint; run parallel Agents A/B/C; maximize independent progress; no push/deploy/deps/creative redesign; update state docs; return consolidated report.  
Dimensional artwork remains exploratory, not a prerequisite.

### A11 — Living Sanctuary approved as experimental creative direction
**Source:** Chelsea (2026-12-07) attached triptych + Atlas courtyard references; Sprint 02 initiated.  
Authorized experimental prototype on `feature/living-sanctuary-sprint02`. Does **not** by itself retire Phase 2.3 on other branches.

### A12 — Sprint 03 Sanctuary Continuity authorized
**Source:** Human instruction (2026-12-07): start from `dab10b8` on `feature/living-sanctuary-sprint02`; parallel nav / journey / visual / QA agents; preserve art direction; no push/deploy/WebGL/invented canon.  
Journey integration via presentation adapter (not engine rewrite) is in-scope. Adoption vs Phase 2.3 remains **O11**.

### A13 — Sprint 04 Sanctuary Completion; Sanctuary as preferred candidate
**Source:** Human instruction (2026-12-07): treat Sanctuary as preferred final visitor presentation while preserving Phase 2.3 as recoverable historical checkpoint; extend chrome; consolidate Threads; develop territory artwork; no push/deploy.  
**Does not:** By itself promote production or delete Phase 2.3 assets/branches.

### A14 — Essay Threads canonical at `/threads`
**Source:** Sprint 04 Agent B + human Sprint 04 direction to consolidate duplicate Threads navigation.  
`/observatory/threads` redirects to `/threads`. `/observatory/threads/[slug]` remains Pathway-era redirect to `/observatory` until Pathway destinations are restored or retired.

### A15 — Sprint 04.1 Feature Recovery / Continuity authorized
**Source:** Human instruction (2026-12-07): prioritize functionality over aesthetic experimentation; legacy Sanctuary cleanup; Substack sync; DNA recovery search; temporary Visual Maps retirement. No push/deploy.

### A16 — Visual Maps temporarily retired from public visitor experience
**Source:** Sprint 04.1 Agent D + human direction.  
Public links removed; `/visual-maps` redirects to `/inquiry`; source/artwork preserved for restore (`docs/references/sprint-04.1/visual-maps-archive.md`). Does not retire Atlas charted maps or other instruments.

### A17 — Sprint 05 Discoverability and Living Connections authorized
**Source:** Human instruction (2026-12-07): from production main; restore Spiral entrance + search; residual Sanctuary chrome; content connectivity without inventing claims; orientation proposals; no push/deploy without approval.

### A18 — Sprint 05.1 release readiness + approved orientation copy
**Source:** Human instruction (2026-12-07): execute Sprint 05.1 from `8f07086`; record supported O3 `same-work` without aliases; ship homepage byline and About introduction as supplied; finish The Text Sanctuary typography; keep Visual Maps retired; no push/deploy.  
Approved visitor copy: homepage byline “An evolving body of work by Chelsea M. Thacker.” → `/about`; About opening paragraph as supplied in the Sprint 05.1 brief.

### A22 — Sprint 07 Editorial and Intellectual Cohesion authorized
**Source:** Human instruction (2026-12-07): checkpoint Living Body at `7e72948`; create branch from production main; four audits (Homepage/Observatory, editorial organization, publication reconciliation, The Text + Celestial Terrain brief); implement only unambiguous maintenance; substantive editorial changes for approval; no push/deploy.  
Living Body remains a preserved local prototype — not merged by this sprint.

### A23 — Sprint 07.1 homepage rotation
**Source:** Human instruction (2026-12-07), Sprint 07.1.  
Keep the existing homepage lede and the byline “An evolving body of work by Chelsea M. Thacker.” Keep the heading “Currently Investigating.” Remove the “Open” status. Feature four questions through `data/editorial/featured-investigations.json`, each linked to a Thread that already holds the named essay: feedback (*What If We Are Studying the Consequences?*), relationship (prior question retained), constraint (*The Conditions of Capacity*), intelligence (*The Evolution of What We Recognize as Intelligence*). Earlier boundary and intelligence-scarcity inquiries stay in `retained`, off the homepage. No new Threads, Territories, or Atlas bonds.

### A24 — Sprint 07.1 Observatory organization and archive
**Source:** Human instruction (2026-12-07), Sprint 07.1.  
Keep the Observatory sentence “Ideas and investigations still forming — research as it exists before it becomes a map.” Name the existing rooms as investigations, field notes, instruments, and threads. Do not describe notebooks that do not exist. The six dissolved investigations leave active listings, keep their URLs, and are labeled Archived. Finished essays are not repeated as an Observatory archive.

### A25 — Sprint 07.1 Substack-primary CTAs for the two same-work pairs
**Source:** Human instruction (2026-12-07), Sprint 07.1.  
Reader-facing CTAs for e66 and e92 prefer the verified Substack post URLs. Medium URLs, original dates, and existing routes remain. No aliases, record deletions, or external republication. `docs/references/sprint-07/publication-reconciliation.json` stays an editorial review queue, not a verified list of unpublished Substack works.

### A26 — Sprint 07.1 The Text copy
**Source:** Human instruction (2026-12-07), Sprint 07.1, verbatim.  
Question: “What lies beneath the words we inherit?” Introductory paragraphs and closing line as supplied in that instruction. Instrument engine, passages, original-language typography, citations, and methodological distinctions stay.

### A27 — The Celestial Terrain is the next creative priority, not built
**Source:** Human instruction (2026-12-07), Sprint 07.1.  
Record only. House it in the Observatory when it is built, with meaningful connections to the existing root territories Time / emergence (`r5-time-emergence`) and Meaning / orientation (`r4-meaning-orientation`). Proposed central question: “How do we inhabit the cycles of the world around us?” Visual Maps stay retired. Living Body stays checkpointed at `7e72948`. No route, plate, or journey was added in this sprint.

### A28 — Sprint 07.2 Observatory studio and Text study room
**Source:** Human instruction (2026-12-08), Sprint 07.2.  
The Observatory entrance artwork and introductory sentence stay. The room presents current inquiries, instruments, forming investigations, field notes, and threads without a second navigation list. The Text keeps its question, introduction, passages, original-language data, citations, and method, and presents them as a parchment manuscript beside study layers. An author-inquiry layer is reserved in the study type and is not rendered. Celestial Terrain is not built. Atlas, homepage, Shelves, and Writing are not redesigned.

### A29 — Sprint 07.3 scholarly sanctuary
**Source:** Human instruction (2026-12-08), Sprint 07.3.  
The Text’s study image is an atmospheric illustration with a blank page, shared as a crop on the Observatory instrument plate. Field-note provenance strings stay internal; visitors see a verified date and “Chelsea M. Thacker” when the record supports them. Forming investigations were reviewed and left unchanged. “Evidence and reasoning” replaces the visitor label “Why this?” without removing the underlying claims. A future cross-passage word study must distinguish lexical roots, semantic similarity, historical association, interpretive relationship, and exploratory Atlas connection. That graph is not built. Celestial Terrain and Living Body stay separate.

### A31 — Sprint 08 Celestial Terrain vertical slice
**Source:** Human instruction (2026-12-08), Sprint 08.  
Instrument 02 lives in the Observatory at `/observatory/celestial-terrain`. The opening copy is the supplied entrance. The slice calculated Astronomy Engine at local noon for an explicitly labeled example location (Greenwich or Sydney), never an inferred visitor position. Sprint 08.1, still before review, replaces that noon-only example with an observation location and an editable local time (D5). One phenomenon, light and darkness, carries classified evidence. The Observed Life layer has a record type and is not shown. Visual Maps stay retired. The Atlas is not redesigned. The slice is local and awaits creative review.

### A32 — Living Research Architecture
**Source:** Human approval (2026-12-11), Sprint 09.0. Closes O15.  
Research reaches Living Terrain through a handoff packet from the Living Terrain Research Institute, the existing ChatGPT workspace of seven research dossiers, a Research Charter, an Evidence and Hypothesis Register, and Weekly Research Briefings. Real private or withheld research never enters Git. Ignoring `/research/private/` is a secondary safeguard, not the privacy boundary. A contradiction may later cross instruments, and each instrument keeps its own evidence language. Living Body stays closed as a public research destination until its architecture is separately approved. A submission does not create a page, a canonical relationship, or a conclusion. Workspace programs are not Territories or Threads.

### A30 — Sprint 07 release: withhold unsubstantiated forming investigations
**Source:** Human instruction (2026-12-08), creative review of Sprint 07.3 approved.  
The four forming investigations stay in `GROWING_IDEAS` with their maturity, wording, and slugs. `discovery: "internal"` withholds them from the Observatory, the growing pages, search, the sitemap, and crawler focus. They are not marked dissolved. The “Investigations still forming” section is omitted while none are public. The approved Under Study questions, Text folio, Field Journal, Threads, and archived investigations stay.

---

## Rejected (verified)

### R1 — Phase 2.4 geometric / SVG landform dimensional placeholder
**Source:** Human visual review rejection (2026-12-01).  
Significant visual regression vs approved artistic direction. Removed from tree before `e7cc4dc`. Do not regenerate placeholder islands/SVG landforms.

---

## Deferred (verified — require re-approval to start)

### D1 — Remaining Atlas Phase 3 engineering
**Source:** Canon.  
`ConnectionKind` identifier rename; further Shelves belonging; larger Atlas redesign.

### D2 — Editorial integration of registry-only essays
**Source:** Canon / cohesion notes.  
Requires approval; publication ≠ canonical Atlas relation. Sprint 01 count: 61 registry-only (30 without Threads).

### D3 — Automatic `/themes/*` → `/threads/*` redirects
**Source:** Explicitly decided against (2026-09-22); reconsider only if a Theme is retired.

### D4 — Atlas architecture proposal Phases 2 + 5
**Source:** Sprint 01 proposal (`docs/proposals/sprint-01-atlas-architecture.md`).  
Computed depth-for-reports and visitor-visible inspect whispers — not recommended to start now; require separate approval.

### D5 — Build The Celestial Terrain
**Source:** A27 (2026-12-07). Updated 2026-12-08, Sprint 08.  
The vertical slice is checkpointed at `5131f96` (`checkpoint/sprint-08-celestial-terrain`). Sprint 08.1 rebuilds the instrument on that branch: engraved plate, time toolbar, earthly cycles, and a deeper interpreted sky. The location control is an observation instrument: searchable places, featured Greenwich and Sydney, typed coordinates, editable local time, Today and Now. A position is read only after “Use my location,” stays on the page, and is not stored. Place names are matched on this site from a GeoNames cities500 index that is not loaded with the first page; the typed name is not stored, and coordinates are not part of that request. A nearby name after an explicit device position uses map cells, not the exact coordinates. Time-zone lookup stays in the browser. Polar day is 24 hours and polar night is 0 hours. The plate remains the geocentric ecliptic; daylight, sunrise, sunset, and altitude belong to the place. Connections stay with Time / emergence and Meaning / orientation. No new territory. Checkpointed at `51e9de8` (`checkpoint/sprint-08.1-celestial-instrument`), with the slice at `5131f96` kept as the rollback. Sprint 08.2 adds studies for the Sun, the Moon, Jupiter, and Saturn inside the existing research column: an original schematic, fact-sheet measures classified apart from the calculated longitude, and sourced historical readings. Mercury, Venus, Mars, Uranus, and Neptune stay selectable and say that a study has not been written. The earthly plates are redrawn from the same calculations. Creative review approved that instrument. **Updated 2026-12-10 (Sprint 08.3):** released on `main` at `5916b93`. The opening date is the observatory’s current civil day. Deployment `dpl_Bzwc5bKFRgk3fFK5dfGJXGTaaB9F`. Rollback `checkpoint/pre-sprint-08-prod` (`b8d6f7b`).

---

## Open (unresolved — need human decision)

### O1 — Dimensional Atlas future
Will custom dimensional artwork:

- replace the Phase 2.3 landscape entrance after approval,  
- coexist (e.g. flag / alternate mode), or  
- remain exploratory indefinitely?

**Blocked work:** ROADMAP M2.

### O2 — Dimensional artwork specification
File naming, formats, responsive crops, territory-to-file mapping, motion requirements.  
**Blocked work:** ROADMAP M1 completion beyond dropping files.

### O3 — Cohesion Phase 3B identity pairs
**Source:** Canon / Sprint 01 review; closed as identity *decisions* in Sprint 05.1.  
**Recorded 2026-12-07** in `data/publications/identity-decisions.json` (`same-work` for both; `pending` empty):

- **e66** ↔ `substack-186514312` — `same-work` (body-to-body; Medium retitled to match Substack)
- **e92** ↔ `substack-180506588` — `same-work` (Substack first; Medium republication with light edits)

Evidence: `docs/references/sprint-05.1/o3-verification.md`.  
**Still open (separate approval):** aliases, `EXCLUDED_DUPLICATE_SLUGS` removal, duplicate-route redirect policy, whether Atlas e66 title should follow the live published title. Recording a decision does not merge or re-route.

### O4 — Medium-only republication backlog
**Source:** Cohesion notes + Sprint 01 review + Sprint 07 WS C. Updated Sprint 07.1 (A25).  
The 72-item `mediumOnlyRepublicationQueue` is an editorial review queue, not a verified list of works unpublished on Substack. *The Ancient Purpose of Looking Up* still has no Substack registry edition. Sequencing and any external republication remain undecided. See `docs/references/sprint-07/WS_C_PUBLICATION_RECONCILIATION.md`.

### O5 — When to deepen Observatory creatively
Foundation exists (Phase 2.1 retint + existing Observatory surfaces). Further redesign needs an approved brief.

### O6 — Push / production promotion
**Updated 2026-12-15 (Sprint 09.2):** Production `main` @ `4c805f9` on https://chelseathacker.com. Deployment `dpl_2rZpNLTpZGCbusgAfMK3f2R1XJbY`. Rollback tag: `checkpoint/pre-sprint-09.2-prod` (`b1f26a3`), pushed. That commit was the published-essay sync, deployment `dpl_GoRYyC6GEyNbkd9xjsb1mCQeEt3P`. Earlier rollback `checkpoint/pre-sprint-08-prod` (`b8d6f7b`) was not moved. Prior: Sprint 08.3 records `5916b93` / `dpl_Bzwc5bKFRgk3fFK5dfGJXGTaaB9F`. Tag `checkpoint/pre-sprint-07-prod` (`c7d9590`). Sprint 05.1 @ `d40ce92`; tag `checkpoint/pre-sanctuary-05.1-prod` (`fe64e72`). Sprint 04.1 @ `f638d77`; tag `checkpoint/pre-sanctuary-04.1-prod` (`4e52c87`). Future pushes/deploys still require explicit ask.

### O7 — Refresh stale corpus counts in canon prose
**Source:** Sprint 01 Agent C.  
Canon still cites 95 registry / 169 rendered; verified now 107 / 181. Approve mechanical docs update?

### O8 — Approve Atlas architecture Phases 1 + 3 (guardrails / attachment protocol)
**Source:** Sprint 01 proposal.  
Non-visual. Also: approve doc-only correction that Territory interior ≠ `/chambers/[slug]`?

### O9 — `before-collapse` Territory placement
**Source:** Sprint 01 proposal.  
Question is under r5 but starts at `relationship` (r3). Intentional whitelist, or flag under a future coherence guard?

### O10 — Voice and tone inferred principles (I1–I6)
**Source:** `docs/references/writing/VOICE_AND_TONE.md` (2026-12-07).  
Approve, revise, or reject inferred items before agents treat them as normative.

### O11 — Living Sanctuary production adoption
**Source:** Chelsea-approved references + Sprint 02–05.1.  
**Updated (2026-12-15 Sprint 09.2 deploy):** Sanctuary through Sprint 09.2 is live on production `main` @ `4c805f9`. Rollback: `checkpoint/pre-sprint-09.2-prod` (`b1f26a3`). Earlier rollback `checkpoint/pre-sprint-08-prod` (`b8d6f7b`) remains. Prior production rollback: `checkpoint/pre-sprint-07-prod` (`c7d9590`); Sprint 05.1 @ `d40ce92`, rollback `checkpoint/pre-sanctuary-05.1-prod` (`fe64e72`). Phase 2.3 remains recoverable via older tags/branches.  
Still open: whether to retire alternate experimental presentations/branches; territory plate acceptance (O14).

### O12 — Further Sanctuary chrome (residual rooms)
**Source:** Sprint 04 Surfaces residual.  
Primary public rooms migrated. Still legacy: `/books`, `/visual-maps`, `/atlas/[slug]`, chambers, questions, themes, some Observatory sub-routes. Extend or leave room-specific?

### O13 — Observatory Pathway `/observatory/threads/[slug]` destinations
**Source:** Sprint 04 Threads audit.  
Index redirects to `/threads` (A14). Slug routes still redirect to `/observatory`. Restore authored Pathway destinations or retire hub links?

### O14 — Approve four exploratory Root Territory plates
**Source:** Sprint 04 Territory art (`50ed745`).  
Approve, revise (armillary / microscope / Participation distinctiveness), or regenerate before treating as accepted Sanctuary artwork?

---

## How to add a decision

1. Give it an ID (`A#` / `R#` / `D#` / `O#`).  
2. State the decision in one sentence.  
3. Cite the human source (commit, conversation date, or canon doc).  
4. Update `docs/PROJECT_STATE.md` and `docs/ROADMAP.md` if status changes.  
5. Close Open items by moving them to Accepted / Rejected / Deferred — do not silently assume.
