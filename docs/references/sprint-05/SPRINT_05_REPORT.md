# Sprint 05 — Discoverability and Living Connections

**Branch:** `feature/living-sanctuary-sprint05`  
**Base:** production `main` @ `fe64e72`  
**Preview:** `http://127.0.0.1:3001` (`npm run start` after `npm run build`)  
**Date:** 2026-12-07  
**No push / production deploy**

---

## Verdict

Sanctuary courtyard and protected engines preserved. Atlas now exposes Models & Instruments and search; question deep links open authored journeys; residual chrome covers search, The Text, Spiral, and selected themes; 21 December-era essays gained Thread assignments; orientation/publishing discoverability improved with approval-gated author intro proposals.

---

## Workstreams

| Stream | Tip | Outcome |
|---|---|---|
| [Nav](2eedc5c8-373e-4ecb-b0a2-4084f6038f9e) | `6577af3` | Models & Instruments; Sanctuary search; `/atlas?question=`; resume-journey fix; return labels |
| [Visual](e5addb18-d084-4f96-8caa-6e8d743a2765) | `27fdc2e` | Sanctuary chrome for search, The Text, Spiral, non-immersive themes |
| [Connect](c4ce15cd-610d-449c-8177-2cc744911675) | `f78ce4d` | 21 Thread assignments; O3 recommendations |
| [Orient](c77fe067-e204-4dd8-9e56-5bd843242f9a) | `80b3154` | Home About/Follow whispers; Atlas Substack → `/join`; author intro proposal |

**Merge resolution:** Atlas chrome keeps search + **Follow on Substack → `/join`** (not Writing).

---

## Preview

```bash
npm run build && npm run start   # http://127.0.0.1:3001
# or: npm run dev
```

---

## Tests

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Clean |
| `npm run build` | Pass (after clean `.next`) |
| `test:question-links` | OK |
| `test:evolutionary-spiral` | Pass |
| `test:threads` | OK |
| Click-through Chromium+WebKit × desktop/mobile | **24/24 PASS** |

Screenshots: `docs/references/sprint-05/screenshots/`

---

## O3 recommendations (human decision required)

See `docs/references/sprint-05/o3-identity-decisions.md`.

| Pair | Recommendation |
|---|---|
| e66 Medium *The Signal Everyone Is Trying to Replace* vs Substack *The Missing Signal Isn't Metabolic* | **`same-work`** (moderately high confidence) |
| e92 Medium *Chronic Illness Is a Paused Process…* vs Substack *Chronic Illness Is a Paused Process* | **`same-work`** (high confidence; 16-day Medium lag) |

No automatic resolution written to `identity-decisions.json`.

---

## Editorial / human approval

- Author introduction options: `docs/references/sprint-05/author-introduction-proposal.md`
- Orientation follow-ups: `docs/references/sprint-05/visitor-orientation.md`
- Home “About the author · Follow on Substack” labels are provisional

---

## Residuals

- Search index lacks Evolutionary Spiral entry  
- Immersive themes keep full-screen own chrome (by design)  
- Spiral/The Text body typography not fully Sanctuary-retinted (chrome only)  
- Six December-era essays left unthreaded for lack of confident Thread  
- DNA instrument still not found (Sprint 04.1)  

No production deployment.
