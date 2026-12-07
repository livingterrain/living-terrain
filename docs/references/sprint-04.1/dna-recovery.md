# Sprint 04.1 — Interactive DNA recovery (Agent C)

**Branch:** `sprint041/dna-recovery` @ `ddb40b9`
**Date:** 2026-12-07
**Status: NOT FOUND.** No interactive DNA experience exists, or ever existed, in this repository's recoverable history. No recovery code was written and no visitor-facing code was changed.

Labels follow `AGENTS.md`: **Verified** (observed in this search) · **Inferred** · **Unresolved**.

---

## 1. What was searched (verified)

| Scope | Method | Result |
|---|---|---|
| All 203 commits reachable from any ref (66 branches + 2 tags + stash) | `git log --all -i --grep` for `dna`, `helix`, `nucleotide`, `genome`, `genetic` | Only Evolutionary Spiral commits (`b022b37`, `2b69043`, `1a94e67`, `5300a98`, `08f86a1`, `61c8ffe`, `1e10e12`, `5928b0f`) match "helix". The only "DNA" commit message is `53f82ff`, which says "visual DNA" (metaphor for visual identity). |
| File-name history on every ref | `git log --all --name-only` filtered for `dna|helix|nucleo|genom|genetic|chromos|biolog|protein|cell` | Only `components/evolutionary-spiral/SpiralHelix*.tsx`, `public/images/maps/the-biology-of-becoming*.jpg`, and two essay import files with "biology" in the slug. |
| Deleted files, all history | `git log --all --diff-filter=D --name-only` filtered for instrument/bio/molecule/cell/organism/helix/sequence | Nothing relevant. |
| Source content on every local branch, remote-tracking branch and tag | `git grep -i -E '\bdna\b|nucleotide|chromosome|double[- ]helix|base[- ]pair|DNAInstrument|DnaHelix'` in `app components lib scripts` (excluding generated essay imports and JSON) | **One hit on every ref: `components/evolutionary-spiral/SpiralHelix.tsx:138`** — a comment saying "No DNA grammar (no rungs / base pairs / molecule cues)." Plus `components/evolutionary-spiral/evolutionary-spiral.css:3` ("Helix is SVG — no DNA grammar") on the docs/CSS side. |
| `stash@{0}` | `git grep` | Only `lib/observatory/living-field.ts` ("genome" as an Observatory observation, text only). |
| Unreachable objects | `git fsck --lost-found --no-reflogs` (20 dangling objects); scanned blobs and dangling commits for DNA / nucleotide / double helix | No matches. |
| Reflog | 1,644 entries | No ref ever pointed at a DNA-related path (consistent with the path-history check). |
| Backup tree | `/Users/chelseabarrett/Projects/_backups/living-terrain-phase-2-4-pre-recovery-20261201-115600` (branch `feature/living-observatory-homepage` @ `40a4a42`, dirty tree: fonts, Atlas landscape CSS, Phase 2 rooms) | No DNA / nucleotide / double-helix hits outside imported essays. The backup contains only app, components and public. |
| Sibling worktrees | `living-terrain-sprint01-{atlas,content,engineering}`, `living-terrain-sprint03-{cohesion,nav}`, `FieldSignal`, `field-signal`, `.worktrees/sprint04*` | Same single "No DNA grammar" comment; "genome" only in `living-field.ts`; "artistic DNA" only in Observatory Institute art-direction markdown. |
| Agent transcripts | `…/agent-transcripts/` (all 11 chats plus subagent logs), searched for `dna`, `nucleotide`, `genome`, `double helix`, `biolog` | Only (a) this sprint's own prompts, (b) an earlier explore subagent that reached the same conclusion ("it does not exist on any branch"), (c) discussion of the Spiral helix, (d) "art DNA" (art direction). No transcript records a DNA component ever being written, deleted or promised. The earlier prompts that mention an "interactive DNA experience" carry no description, file name, route, or screenshot. |
| Other candidates | `app/(site)` routes, `components/`, `public/` | No `/dna`, `/biology`, `/genome` or `/lab` route; no DNA asset; no non-Spiral biology instrument. `components/observatory/the-text/Instrument*` is a text-instrument UI. |

## 2. Where "DNA" does appear (all non-instrument)

- **Metaphor / copy**
  - `lib/observatory/living-field.ts` — observation `priorities-change-without-dna` (same-genome, different-priority framing; `o-genome` node).
  - `lib/evolutionary-spiral/exploration/transformation.ts` — "genome" in two copy strings.
  - Essay "Christ, DNA, and the Nervous System" (`lib/atlas/imports/essays/becoming-the-template.ts`) and "…how experience rewrites your biology" — **essays**, not instruments.
  - "Visual DNA" / "artistic DNA" in commit `53f82ff`, the Observatory Institute art-direction guides, and reference docs — means design identity.
- **Map artwork** — `the-biology-of-becoming` (`/atlas/the-biology-of-becoming`, `public/images/maps/the-biology-of-becoming*.jpg`) is a charted map and chamber page (`BecomingChamber`), a static image. No interaction.

## 3. Closest existing biological instrument: Evolutionary Spiral (verified)

- Route `/evolutionary-spiral`; code in `components/evolutionary-spiral/`, `lib/evolutionary-spiral/`.
- An interactive SVG helix with lens rail, relationship arcs, trajectory figures, and comparison scaffold.
- It has a **Biology** lens (`id: "living-systems"`, label "Biology") anchored in `METAMORPHOSIS_TRAJECTORY` — the instrument's "primary anchor, and still specific to life" (`lib/evolutionary-spiral/lenses.ts`). Forthcoming: wound healing, autophagy, development.
- It **explicitly refuses** DNA grammar: no rungs, base pairs, or molecule cues (`SpiralHelix.tsx:138`, `evolutionary-spiral.css:3`).
- Already discoverable: Atlas menu doorway "Models & instruments → Evolutionary Spiral" (`lib/world/orientation.ts`), the Atlas entrance (`components/void/TheVoid.tsx`), sitemap, canonical model registry (`lib/canonical/models.ts`).

## 4. Determination

| Question | Finding |
|---|---|
| Is the DNA experience disconnected / hidden? | **No** — no code or route exists to be disconnected. |
| Removed? | **No evidence** — no deletion in any history, reflog, dangling object, or backup. |
| On another branch? | **No** — all 66 branches/remotes/tags/stash checked. |
| Never in this repo? | **Verified** for everything reachable locally. |
| Confused with something else? | **Inferred (plausible, unconfirmed):** the visitor-memory is likely the Evolutionary Spiral (helix + Biology lens) and/or the biology map artwork. Not confirmed; the Spiral code explicitly denies being DNA. |
| Could it live outside this repo? | **Unresolved.** Possibly an external prototype, design mock, another repo (`FieldSignal` / `field-signal` contain none), an unsynced machine, a cloud agent, or a never-committed local file. Remote `origin` (`git@github.com:livingterrain/living-terrain.git`) was not fetched in this sandbox; remote-tracking refs may be stale. |

## 5. Actions taken

- **Recovery code: none.** Per the mission, no unrelated replacement DNA instrument was built.
- **Discoverability change: none.** Rationale:
  - The Spiral is already reachable from the Atlas menu doorway and entrance.
  - A Living Systems-specific link would assert a Spiral → Territory relationship that is not authored data (canon: only expose authored relationships; a Territory link does not follow from a Spiral lens).
  - The evidence that the Spiral is the *intended* DNA piece is only inferred.
- **Documented** this record.

## 6. Recommended human decisions (unresolved)

1. Ask the owner for any concrete pointer to the original: a URL, screenshot, file name, other repo, or machine, or a date and tool where it was seen. A single path or screenshot would let recovery proceed quickly.
2. Run `git fetch --all --prune` with network access to verify `origin` has no branch absent locally (not possible in this sandbox).
3. If the Spiral Biology lens is the intended piece, approve a link (labelled "Evolutionary Spiral — Biology lens", not "DNA") from the Living Systems territory view. Authoring that mapping is a canon decision (`docs/atlas-2.0-phase-0.md`).
4. If a genuine DNA instrument is wanted, that is new creative/architectural work (new instrument, scientific content, Sanctuary presentation) needing explicit approval and scientific-content sourcing. Not a recovery.
