# Sprint 02 — Prioritized backlog

**Prepared:** 2026-12-07  
**From:** Sprint 01 consolidation + Creative Reference Library gaps  
**Rules:** Preserve Phase 2.3 landscape; no push/deploy/deps/creative redesign without approval; consult `docs/references/` before creative/architectural/editorial work.

Priority: **P0** (do next, low/no approval) · **P1** (ready after brief approval) · **P2** (blocked on Chelsea) · **P3** (deferred)

---

## P0 — Merge & stabilize mechanical Sprint 01 work

1. **Merge `sprint01/engineering-integrity` (`0892765`)** into chosen integration branch — SearchDialog memo fix.  
2. **Merge `sprint01/content-integrity` (`7f622a7`)** — Substack archive cursor + post-ID backfills.  
3. **Re-run gates** on merge result: `tsc`, lint, `test:publication-integrity`, `verify:publication`, `verify:thread-slugs`, `verify:substack-sync`, `npm run build`.  
4. **Registry catch-up:** 5 live archive posts missing from registry (see essay index Cross-check) — run approved sync/backfill scripts only; do not invent Atlas links.

## P1 — Non-visual Atlas growth guardrails (needs O8 approval)

5. Implement proposal **Phases 1 + 3** from `sprint-01/sprint-01-atlas-architecture.md` (Territory coherence check, single-edge guard, read-only Territory report, legacy/canonical isolation test, evidence-attachment protocol checker).  
6. **Doc-only** Territory-interior wording correction (canon prose: inspect state ≠ `/chambers`).  
7. Optionally refresh stale corpus counts in canon prose if **O7** approved.

## P1 — Reference library hygiene (no app redesign)

8. Re-capture screenshots after any merged UI-affecting fix (script: `scripts/capture-reference-screenshots.mjs`).  
9. After Chelsea reviews **VOICE_AND_TONE.md I1–I6**, mark approved items Accepted in DECISIONS / voice doc.  
10. Optionally add Chelsea-selected exemplar paragraphs to voice samples (awaiting selection).

## P2 — Blocked on Chelsea decisions

11. **O3** Resolve identity pairs e66 / e92; apply chosen resolution via existing identity tooling.  
12. **O4** Medium-only republication priorities.  
13. **D2** Editorial integration / Thread assignment for registry-only essays (30 without Threads).  
14. **O9** Confirm `before-collapse` placement intent before coherence guards flag it.  
15. **O1/O2** Dimensional artwork supply + future (not required for other P0/P1).  
16. Approve or revise voice **I1–I6**.

## P3 — Explicitly deferred

17. Atlas proposal Phases 2 + 5 (computed depth for reports; visitor-visible inspect whispers).  
18. Canon `ConnectionKind` rename / Shelves belonging / larger Atlas redesign (D1).  
19. Observatory creative deepening (O5).  
20. Dimensional entrance integration (M2) until artwork + brief exist.

---

## Suggested Sprint 02 shape (autonomous)

| Track | Items | Isolation |
|---|---|---|
| Merge & integrity | P0 1–4 | Single integration branch / PR-ready local merge |
| Atlas guardrails | P1 5–7 | After O8; separate branch |
| Reference upkeep | P1 8–10 | Docs-only branch OK |

**Exit for Sprint 02 (proposed):** Sprint 01 mechanical merges green; registry synced to live archive; Chelsea decision pack answered or explicitly deferred; guardrails either implemented (if approved) or parked with clear status in ROADMAP/DECISIONS.
