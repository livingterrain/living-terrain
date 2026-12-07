# Sprint 05.1 — Release readiness

**Branch:** `feature/living-sanctuary-sprint05.1`  
**Base:** Sprint 05 tip `8f07086`  
**Preview:** `http://127.0.0.1:3001` (`npm run build` → `npm run start`)  
**Date:** 2026-12-07  
**No push / production deploy**

---

## Verdict

Release-ready locally. O3 identity pairs are body-verified and recorded as `same-work` (aliases deferred). Approved homepage byline and About introduction are live. The Text uses Sanctuary Cormorant / EB Garamond / Cinzel voices while Hebrew/Greek and instrument behavior stay intact. Visual Maps remains retired to `/inquiry`. Production build and 32/32 Chromium+WebKit desktop/mobile QA pass.

---

## Workstreams

| Stream | Outcome |
|---|---|
| A — O3 identity | Both e66 and e92 → `same-work` in `identity-decisions.json`; dual-edition notes retained; **no aliases** |
| B — Orientation | Homepage byline → `/about`; approved About intro; Follow on Substack kept |
| C — The Text type | Sanctuary-scoped overrides in `sanctuary-instrument.css` only |

Evidence: [`o3-verification.md`](o3-verification.md)

---

## Preview

```bash
npm run build && npm run start   # http://127.0.0.1:3001
```

Key routes: `/` · `/about` · `/atlas` · `/atlas?question=inhabit-time` · `/evolutionary-spiral` · `/observatory/the-text` · `/essays` · `/atlas/charts` · `/visual-maps` (→ `/inquiry`)

---

## Tests

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Clean |
| `npm run lint` | Pass (pre-existing warnings only) |
| `npm run build` | Pass |
| `verify:substack-sync` | OK |
| `test:threads` | OK |
| `test:evolutionary-spiral` | Pass |
| Click-through Chromium+WebKit × desktop/mobile | **32/32 PASS** |

Screenshots: `docs/references/sprint-05.1/screenshots/`  
QA log: `docs/references/sprint-05.1/qa-clickthrough-results.md`

---

## O3 (recorded; aliases deferred)

| Pair | Decision |
|---|---|
| e66 ↔ `substack-186514312` | **`same-work`** — near-verbatim; live Medium title now matches Substack |
| e92 ↔ `substack-180506588` | **`same-work`** — Substack 2025-12-02; Medium 2025-12-18 light edits |

Still needs approval: aliases, `EXCLUDED_DUPLICATE_SLUGS` removal, duplicate-route redirects, optional Atlas e66 title sync.

---

## Residuals

- Alias / route migration for O3 (M3 remaining)
- Search index still lacks Evolutionary Spiral entry (Sprint 05 residual)
- Immersive themes keep own chrome (by design)
- DNA instrument still not found (Sprint 04.1)
- Four territory plates exploratory (O14)

No production deployment.
