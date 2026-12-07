# Sprint 05 — Workstream 3: Content connectivity audit

**Branch** `sprint05/content-connectivity` (base `fe64e72`) · **Date** 2026-12-07 · Evidence labels: **Verified** / **Inferred** / **Unresolved**.

Scope: audit authored relationships among essays, Threads, Territories, questions, books, and investigations; add Thread assignments only where editorial evidence exists; do not invent Atlas relationships, rewrite essay bodies, or resolve uncertain identities. Companion: [`o3-identity-decisions.md`](./o3-identity-decisions.md).

---

## 1. Corpus state (Verified, read from `getAllEssays()`)

| Measure | Before | After |
|---|---|---|
| Rendered corpus | 186 | 186 |
| Atlas essay records (hand-authored) | 120 | 120 |
| Registry-only essays (unclaimed publication posts) | 66 | 66 |
| Essays with ≥1 Thread (`essay-threads.json`) | 112 | **133** |
| Registry-only essays with no Thread | 36 | **15** |
| Atlas essays with no Thread | 38 | 38 (unchanged) |

Thread membership counts (before → after): boundary 18→19 · intelligence 10→15 · relationship 18→24 · logos 18→18 · participation 17→19 · constraint 18→23 · consciousness 23→23 · translation 11→13 · feedback 23→28 · technology 20→26.

Baseline (before edits) and post-edit checks both pass: `verify:thread-slugs`, `verify:threads`, `test:threads`, `test:circulation`, `test:publication-integrity` (rendered 186 = 120 + 66).

## 2. Relationship audit

### Essays ↔ Questions / Books / Projects (Investigations) / related essays / Themes — Verified
- **Registry-only essays (66): zero** `questionIds`, `bookIds`, `projectIds`, `relatedEssayIds`, `themeIds`, parent/child refs. Materialization (`lib/content-sync/materialize-essays.ts`) emits empty arrays by design. **None were added** — that would be inventing Atlas relationships.
- **Atlas essay records (120):** only **11** (e1–e11) carry any authored question/book/project/related/theme links. The remaining **109** have none; 38 of them also lack Threads.
- Consequence (Verified): outside the Atlas journeys and the core essays e1–e11, essay circulation rests on **Threads alone**. That matches the cohesion canon ("Threads are the primary broad circulation layer").

### Threads ↔ Territories — Verified (canon, unchanged)
- Only the five Both Threads (`relationship`, `feedback`, `technology`, `constraint`, `participation`) name the Atlas; the mapping is a Thread → Territory bridge and **never places an essay in a Territory**. `test:circulation` confirms "thread-only essays never gain Atlas context from their Threads".
- 19 of the 21 newly threaded essays touch a Both Thread. This puts those essays on `/threads/[id]` pages and in "Where this sits → Threads"; it does not make them Atlas evidence or Territory members.

### Publication ↔ Atlas — Verified
- Publication ≠ Atlas membership. No registry post gained an Atlas record, chamber, Territory, or journey stop.

## 3. Thread assignments added (21)

**Method (Verified).** Window = registry-only essays published **after** the approved Thread map (commit `6994ced`, 2026-09-13) that arrived unmapped — the 27 Substack posts dated 2026-09-14 → 2026-12-07. Evidence for each assignment = Substack subtitle plus the essay's own headings and passages (public Substack feed/API text, read for classification only; **no prose copied, no bodies changed**). A Thread was assigned only when (a) the Thread's own `vocabulary.ts` description matches a stated theme of the essay, and (b) there is a concrete anchor (title, subtitle, section heading, or an explicit passage). 1–3 Threads per essay (verifier rule). Existing assignments untouched (diff is pure additions).

| Essay (date) | Threads | Why (anchor in the essay itself) |
|---|---|---|
| The Evolution of What We Recognize as Intelligence (2026-12-07) | intelligence | Title; essay is about what "intelligence" is recognized as and the conditions of that recognition. |
| The Resistance of Reality (12-04) | constraint, participation | "resistance inherent in material existence", duration/labor/cost of realization (constraint); "participation in reality", orientation and interconnectedness (participation). |
| What If We Are Studying the Consequences? (12-01) | feedback | Section "When Consequences Acquire Causal Power"; a response that "introduces new demands of its own" (inflammation example) = what returns after action. |
| The Safety to Become Yourself (11-23) | relationship | Subtitle: "the relationships that shape what becomes possible". |
| The Conditions That Make Us Well (11-22) | relationship, constraint | Headings "The Body as a Relationship", "Everything Is in Relationship"; "Adaptation Is Not an Unlimited Resource". |
| The Capacity to Become (11-20) | constraint | Limits of restriction, "real biological boundaries", adaptive capacity as finite. |
| The Body Is Telling a Story (11-11) | feedback | "When a response becomes the problem"; regulation as response to cause (nutritional immunity). |
| The Conditions of Capacity (11-10) | constraint | Subtitle "invisible cost of adaptation, the limits of judgment"; allostasis cost. |
| The Resistance That Makes Us (10-24) | constraint, technology | "Resistance … fundamental to existence"; adaptations alter the conditions of the next adaptation; systems that remove those conditions (AI named). |
| When Survival Becomes the Threat (10-21) | intelligence, technology | AI development, haste, institutions vs. what they build. Parallels existing "The AI We Fear Looks Suspiciously Like Us". |
| AI May Be Democratizing More Than Information (10-15) | intelligence, technology | Subtitle: who gets to participate in complex thought; AI as access to intellectual territory. |
| Your Body Is Not Reacting to Reality (10-06) | feedback, relationship | Text states "That's a feedback loop"; terrain = "the ongoing relationship between a living system and everything it has to respond to". |
| The Consumption of Reality (10-06) | participation | Subtitle "our participation in creating the world we inhabit"; heading "We Participate in Generating Reality". |
| When the Body Loses the Signal (10-01) | feedback | Subtitle "the loops our bodies learn to live inside"; compensation loop is the essay's argument. |
| The Shape a Relationship Makes Around Truth (09-29) | relationship | Subtitle "what happens between two people"; relational structure is the subject. |
| Sometimes My World Has to Get Smaller (09-28) | boundary | Explicit passage: "Living systems regulate permeability. They let things in. They keep things out … change their boundaries." |
| The Languages We Separated (09-22) | translation, feedback | "One Experience, Different Languages" (physician / psychologist / spiritual vocabularies); the opening names a destructive feedback loop. |
| The Spiritual War on Relationships (09-22) | relationship | Headings "Relationships Are the Infrastructure of Society", "A More Connected World Is Not Necessarily a More Relational One". |
| What Are We Becoming in Relationship With AI? (09-21) | intelligence, relationship, technology | Title and thesis: the relationship between humans, machines, and accumulated knowledge. |
| What Happens When Understanding Gets Cheap? (09-18) | intelligence, technology | Matches the Intelligence description ("when knowing is no longer scarce"); heading "The scarce thing moves". |
| The Distance Between Words (09-17) | translation, technology | Subtitle "perception, translation, technology"; sections on translation and machines that translate. |

## 4. Refused / left unassigned (and why)

### 4a. Post-map registry-only essays — six left unthreaded (no confident Thread)
| Essay | Reason |
|---|---|
| In Case You Need Me One Day (12-07) | Personal writing about legacy for children; no Thread description fits without stretching Logos/Translation. |
| Flatness (10-05) | Personal; no Thread anchor. |
| The Life We're Trying to Earn (10-18) | Plausibly Constraint ("price", "cost" of production), but the essay's subject is ambition/ordinary life; an economic reading would be an editorial claim. Left for the author. |
| The Things We Built to Help Us Remember (09-22) | Candidate Threads split (Relationship vs. Logos/Translation: symbols replacing meaning). Two plausible designs → human choice. |
| Strong Enough to Raise Them (09-16) | Parenting/capacity; subject not a Thread. |
| What Happens When a Society Becomes Difficult to Inhabit? (09-14) | Candidate Constraint, but "inhabit" is also an Atlas journey phrase (`inhabit-time`); assigning risks implying Atlas membership. Unresolved. |

### 4b. Pre-map registry-only essays — seven left unmapped (prior editorial decision)
These were already in the registry when the 112-assignment map was approved (2026-09-13, "Chelsea's ambiguous resolutions") and were not mapped. Treated as deliberate; not overridden: *I Always Loved Medicine. I Just Didn't Fit Inside It.* · *Anyone Can Write. Very Few Do.* · *We Were Meant to Resonate* · *✨ I Rebuilt Myself. And Then I Wrote a Book.* · *Your Body Is Updating* · *The Health Explosion* · *The Great American Illusion*. (Inferred: intentional; **Unresolved** whether Chelsea wants any of them threaded.)

### 4c. O3 slugs — must stay unmapped
`chronic-illness-is-a-paused-process` and `the-signal-everyone-is-trying-to` are on `EXCLUDED_DUPLICATE_SLUGS` in `scripts/verify-threads.ts`; their Atlas counterparts (e92: constraint, feedback; e66: feedback) already carry Threads. Not touched. See O3 doc.

### 4d. Atlas essay records without Threads (38) — not touched
e.g. e2, e8, e21, e22, e28, e32, e43, e50, e51, e52, e53, e55, e56, e57, e58, e60, e63, e65, e68, e73, e75, e84, e88, e89, e90, e91, e93, e94, e95, e97, e98, e100, e101, e105, e109, e110, e113, e115 (e2 and e8 do carry other authored links). Part of the approved map's intentional omissions; many are personal/lineage writing. Adding Threads would re-open Chelsea's map rather than extend it.

### 4e. Invention explicitly refused
- No `questionIds`, `bookIds`, `projectIds`, `relatedEssayIds`, `themeIds`, parent/child refs for any essay.
- No Territory, chamber, journey stop, plate, or evidence membership for registry-only essays; no new Threads or Territories.
- No Theme redirects, no `identity-decisions.json` or `substack-aliases.json` change, no essay prose/excerpt/title edits, no generated-module hand edits.
- No cross-links between essays on the basis of shared titles/keywords (e.g. the Oct–Nov 2026 "capacity / conditions" cluster: *The Conditions of Capacity*, *The Capacity to Become*, *The Conditions That Make Us Well*, *The Body Is Telling a Story*) — they now share Threads (Constraint/Feedback), which is the authored circulation layer; direct essay-to-essay relations would need an authored decision. **Inferred**: the cluster reads as a deliberate series; surfaced here for the author.

## 5. Follow-ups needing human input
1. O3 e66/e92 — see `o3-identity-decisions.md`.
2. Whether the six unthreaded post-map essays and seven pre-map registry-only essays should join the Thread map.
3. Whether any registry-only essay should ever become an Atlas record (editorial integration — requires approval per canon).
4. Docs drift (not edited here; other workstreams may touch the same files): `PROJECT_STATE.md` / `atlas-2.0-phase-0.md` counts → rendered corpus 186 = 120 + 66; Thread-assigned essays 133.

## 6. Verification (this branch)
`verify:thread-slugs` OK (133 resolve in 186) · `verify:threads` OK · `test:threads` OK · `test:circulation` all passed · `test:publication-integrity` OK (186 = 120 + 66). Not run: `npm run build`, `tsc` (no code changed).
