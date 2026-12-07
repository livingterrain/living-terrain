# Visual Maps — Temporary Public Retirement (Sprint 04.1)

**Status:** Retired from public view; source archived in place. Not deleted.
**Decision source:** Human instruction, Sprint 04.1 (2026-12-07).

## What was retired

The Shelves "Visual Maps" section (reference plates; collection: `astrology`) and its public routes:

- `/visual-maps`
- `/visual-maps/[collection]`
- `/visual-maps/[collection]/[plate]`

## What changed (public surface)

| Surface | Change |
|---|---|
| Shelves foyer (`components/reading/ShelvesFoyer.tsx`) | Visual Maps block (`data-shelf-signal="visual-maps"`) removed; Books + Essays remain |
| Copy advertising Visual Maps | "Books, essays, and visual maps" → "Books and essays" in Menu (`lib/world/orientation.ts`), pathways (`lib/world/pathways.ts`), `HomeOrientation`, `/inquiry` metadata, and the site description in `lib/atlas/data.ts` |
| Sitemap (`app/sitemap.ts`) | `/visual-maps` and all collection/plate entries removed |
| Old URLs | **Choice: temporary (307) redirects in `next.config.ts`** — `/visual-maps` and `/visual-maps/:path*` → `/inquiry`. No 500s; bookmarks land on the Shelves. Route files remain on disk but are unreachable because config redirects run before routing. |
| Canonical registry (`lib/canonical/objects.ts`) | Visual Map collection/plate objects stay registered but with new visibility `archived` (added to `CanonicalVisibility`). Atlas public views only list `public` objects. |
| `scripts/verify-canonical.ts` | Asserts `astrology-planets` still exists as `VISUAL_MAP_PLATE` with `visibility: "archived"` (route string retained as the archive path) |

## What was preserved (untouched)

- `lib/visual-maps/**`
- `components/visual-maps/**` (`VisualMapLightbox`)
- `app/(site)/visual-maps/**` (pages)
- `public/images/maps/astrology/**`
- Dormant path handling in `lib/world/*`, `lib/atmosphere/*`, `lib/sound/scenes.ts` (harmless once redirected; leave for restoration)
- `.shelves-signal--maps` / "Visual Maps" CSS block in `app/globals.css`

## Not affected

Atlas, Charted Maps (`/atlas/charts`), Evolutionary Spiral, Observatory the-text, book map covers (`public/images/maps/*.jpg`).

## Restore

1. **Redirects:** delete the two `/visual-maps` redirect entries (and their comment) in `next.config.ts`.
2. **Foyer:** re-add the third `<li>` to `ShelvesFoyer.tsx` (link `/visual-maps`, `data-shelf-signal="visual-maps"`, class `shelves-signal--maps`, title "Visual Maps", lead "Reference plates.", collection count via `getVisualMapCollections()` from `@/lib/visual-maps`, "Enter →"). Restore `visualMaps` / `mapLabel` constants and the import.
3. **Copy:** change "Books and essays" back to "Books, essays, and visual maps" in `lib/world/orientation.ts`, `lib/world/pathways.ts`, `components/home/HomeOrientation.tsx`, `app/(site)/inquiry/page.tsx`; restore the site description in `lib/atlas/data.ts` ("essays, books, and visual maps, and the relationships…").
4. **Sitemap:** re-add `entry("/visual-maps", …)` in the static list, import `getVisualMapCollections`, and the `visualMaps` flatMap spread (collections 0.65, plates 0.6).
5. **Canonical:** in `lib/canonical/objects.ts` set Visual Map collection and plate `visibility` back to `"public"`; in `scripts/verify-canonical.ts` change the `archived` assertion to `"public"`.
6. Run `npx tsc --noEmit`, `npm run lint`, `npm run build` (includes canonical gate).

Git shortcut: `git revert` the Sprint 04.1 Visual Maps retirement commit on this branch restores everything in one step.
