# Sprint 07 · Workstream C — Publication reconciliation

**Branch:** `feature/living-terrain-editorial-sprint07`  
**Date:** 2026-12-07  
**Companion:** `publication-reconciliation.json`  
**Labels:** Verified · Inferred · Unresolved  
**Constraint honored:** No external publish · no new aliases · no deletions

---

## Sources (Verified)

| Source | Path | Count |
|---|---|---|
| Substack registry | `data/publications/substack-posts.json` | 112 posts (`generatedAt` 2026-12-07) |
| Medium inventory | `docs/references/sprint-04.1/essay-inventory.md` | 74 Medium URLs |
| Essay Thread assignments | `data/publications/essay-threads.json` | 133 slugs |
| Identity decisions | `data/publications/identity-decisions.json` | 2 `same-work` decisions; 0 pending |
| O3 verification notes | `docs/references/sprint-05.1/o3-verification.md` | Body-verified pairs |

---

## Medium vs Substack

### Verified same-work (prefer Substack for reader-facing links)

| Atlas / Medium | Prefer Substack | Evidence |
|---|---|---|
| e66 *The Signal Everyone Is Trying to Replace* · Medium Illumination | `https://livingterrain.substack.com/p/the-signal-everyone-is-trying-to` (*The Missing Signal Isn’t Metabolic*) | O3 body-verified · `identity-decisions.json` |
| e92 *Chronic Illness Is a Paused Process…* · Medium | `https://livingterrain.substack.com/p/chronic-illness-is-a-paused-process` | O3 body-verified · `identity-decisions.json` |

**Policy (proposed, not applied):** Visitor CTAs and “read on” whispers should use Substack `canonicalUrl` when a verified same-work exists; retain Medium URL in historical metadata.

### Medium-only republication queue

**Verified:** No Substack title/slug match for **The Ancient Purpose of Looking Up** in `substack-posts.json`.  
Atlas / Threads: slug `the-ancient-purpose-of-looking-up` · Threads `logos`, `participation` · Medium: `https://medium.com/readers-digests/the-ancient-purpose-of-looking-up-3429017ac42e` (inventory e4, 2026-07-02).

| Priority | Item | Notes |
|---|---|---|
| **High** | *The Ancient Purpose of Looking Up* | Explicit Sprint 07 callout; Thread-assigned; no Substack edition found |
| Queue | ~71 additional Medium inventory rows without verified Substack same-work | Many likely never republished; some may be same-work under retitled Substack posts — **Unresolved** without body comparison |
| Note | Automatic title matching is weak (Signal/Chronic Illness titles diverge) | Prefer human/O3-style verification before declaring same-work |

Full machine list: `publication-reconciliation.json` → `mediumOnlyQueue`.

### Essay-thread slugs absent from Substack registry

**Verified:** 74 Thread-assigned slugs are not Substack registry slugs (includes Looking Up, Constraint, Maintenance Cost, etc.). These may still exist as Atlas essay records / site routes. Treat as **site corpus ≠ Substack archive** until reconciled.

---

## Duplicate-resolution policy (proposal only)

1. **Detect** candidates via title/token similarity + editorial review; confirm with body comparison when stakes are high.  
2. **Record** in `identity-decisions.json` (`same-work` | `distinct` | `needs-review`) — do not silently merge.  
3. **Prefer Substack** for reader-facing links once `same-work` is recorded.  
4. **Preserve** Medium URL, dates, and publication venue in metadata / attribution.  
5. **Aliases / redirects:** require explicit Chelsea approval (unchanged from Sprint 05.1).  
6. **Never delete** registry or Atlas records in reconciliation passes.

---

## Missing / outdated / broken links

| Issue | Status | Label |
|---|---|---|
| Medium URLs in inventory | Not HTTP-probed this sprint (prior O3 noted Medium bot-wall 403) | Unresolved (live status) |
| Substack canonical URLs in registry | Assumed current as of sync 2026-12-07; not re-fetched here | Inferred |
| Looking Up Substack edition | Missing from registry | Verified absent |
| Site routes for Medium-only essays | May still resolve via Atlas records — route health not exhaustively crawled | Unresolved |
| `substack-aliases.json` | Untouched | Verified |

---

## Decisions requiring Chelsea’s approval

1. Republish *The Ancient Purpose of Looking Up* to Substack (and any queue order for other Medium-only essays)?  
2. Apply reader-facing Substack preference for the two O3 `same-work` pairs (still no aliases unless approved)?  
3. Commission further body-verification for high-traffic Medium titles that might already exist under different Substack titles?  
4. Any Medium links to remove from visitor UI while keeping archival metadata?
