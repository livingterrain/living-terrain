# Sprint 05 · Workstream 1 — Navigation and discoverability

**Verified** (local dev, Playwright, 1280 and 390 wide).

## Changes
- **Models & Instruments** — prominent link in the Atlas courtyard footer (`SanctuaryAtlas`) → `/evolutionary-spiral`; label/hint from `ATLAS_MODELS_DOORWAY`. Courtyard artwork untouched.
- **Search** — `SearchDialog` (existing index, no new engine) wired into `SanctuaryNav` (all Sanctuary routes, desktop + mobile bar) and the Atlas courtyard chrome. Dialog now portals to `<body>` (nav `backdrop-filter` otherwise traps `position: fixed`), has `role="dialog"`, labelled input, Tab trap, Enter opens first result, Escape/⌘K/Ctrl+K, focus returns to trigger.
- **Question deep links** — `/atlas?question=<id>` (`lib/atlas/question-links.ts`). `SanctuaryAtlas` validates the id (must be in `VOID_QUESTIONS` with an open journey) and passes it as `bootstrapQuestionId` to AtlasV1 (same path as the in-room chooser). `next.config.ts`: `/questions/what-lies-beneath-perception` → `?question=beneath-perception`, `/questions/how-do-we-inhabit-time` → `?question=inhabit-time` (307). Other hubs (`what-is-a-place`, `can-language-hold-the-unsayable`) have no authored journey → `/atlas` (308, unchanged). Chamber question links use the same helper. `npm run test:question-links`.
- **Journey return** — `/atlas?resume=journey` (Thread / evidence "Return to the Atlas") previously showed the courtyard and never mounted AtlasV1; the courtyard now hands off when a valid snapshot exists.
- **Labels** — courtyard "Follow on Substack" (linked `/essays`) → "Writing"; essay/thread pages "Return to the shelf" → "Return to Writing"; field notes → "Return to the Shelves"; Threads index return → "Writing"; journey chrome "Return to sanctuary Atlas" → "Return to the Atlas"; ConceptualMap "Return to the archive" → "Return to the Atlas".

## Residuals
- Search index has no entry for the Evolutionary Spiral (query "spiral" → nothing).
- Legacy `LanternReadingShell` still says "Return to the shelf" (legacy, unused route-wise).
- Non-Sanctuary legacy `Header` search left as-is.
- Journey chrome (`SanctuaryJourneyShell`) has no search by design (protected immersive path).
