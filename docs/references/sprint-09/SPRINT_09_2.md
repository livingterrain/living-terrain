# Sprint 09.2 — The Human Biological Night

**Status:** Released 2026-12-15.  
**Release commit:** `4c805f9` on `main` — Keep the published essay sync with the reviewed circadian study.  
**Implementation:** `84d5a44`  
**Reviewed checkpoint:** `checkpoint/sprint-09.2-human-biological-night` → `4b2b3eb` (pushed)  
**Production:** https://chelseathacker.com/observatory/celestial-terrain  
**Deployment:** `dpl_2rZpNLTpZGCbusgAfMK3f2R1XJbY` · Ready · production · https://living-terrain-4k0eport2-living-terrain.vercel.app  
**Aliases:** https://chelseathacker.com · https://living-terrain.vercel.app  
**Rollback for this release:** `checkpoint/pre-sprint-09.2-prod` → `b1f26a3` (pushed). That commit is the production deployment `dpl_GoRYyC6GEyNbkd9xjsb1mCQeEt3P`, the published-essay sync that was live before this release.  
**Earlier rollback, unchanged:** `checkpoint/pre-sprint-08-prod` → `b8d6f7b`  
**Preview that was reviewed:** https://living-terrain-dyurjmopx-living-terrain.vercel.app/observatory/celestial-terrain · `dpl_2FJFnELHUNJK1bcJa7mJ7tikntfD` · commit `4b2b3eb`  
**Date:** 2026-12-15

The private handoff stays in the Living Terrain Research Institute. Only the approved public wording, its limitations, and the published citation were written into the instrument.

## Where it sits

The Celestial Terrain, The Living World, inside the existing Circadian timekeeping disclosure.

Circadian timekeeping remains an established mechanism: a molecular clock, identified in fruit flies, that does not report a person’s mood, hormones, or health. The Nobel source stays with that claim.

The Human Biological Night is an emerging-research example inside that disclosure. The approved sentence is the study’s public wording. The limitations — five adults, camping conditions that were not light alone, and no claim about every individual — stay in the same disclosure, with the Stothard et al. 2017 citation. The example does not become a canonical object or a canonical relation. The Atlas was not changed.

## Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Pass, on the release commit before it was pushed |
| `npm run lint` | Pass, with the existing warnings outside this change |
| `npm run build` | Pass. Canonical 175 objects / 71 relations, validation issues 0. Evolutionary Spiral pass. Celestial calculations pass. |
| `npm run test:threads` | Pass |
| Preview review | The Living World opened Circadian timekeeping as Established mechanism. Inside it, The Human Biological Night was Emerging research. |
| Production | https://chelseathacker.com/observatory/celestial-terrain on 2026-12-15. Date `2026-12-15`, clock `12:00`, Royal Observatory, Greenwich. Circadian timekeeping remains Established mechanism, with the fruit-fly clock sentence and the Nobel source. The Human Biological Night is Emerging research, with the approved winter-light sentence, the five-adult limitation, and the Stothard et al. 2017 DOI. |

The December 13 essay sync on `main` (`b1f26a3`) was kept. It changes only `data/publications/substack-posts.json`. No other instrument was edited for this release.

## Not done

No private packet in Git. No canonical object or relation. No Atlas edit. No Living Body work. No new planetary study. Sprint 09.3 was not started.
