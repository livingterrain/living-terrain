# Sprint 04.1 — Agent A: Legacy presentation cleanup

**Branch:** `sprint041/legacy-cleanup` (from `ddb40b9`)

## Routes moved to Sanctuary chrome
`/books` · `/atlas/[slug]` (book/map pages) · `/chambers/[slug]` (all three chamber variants, incl. The Structure Beneath Reality, Biology of Becoming, The Second Birth) · `/structure-beneath-reality/[section]` (no sections currently generated) · `/questions` · `/questions/[slug]` (content currently redirects to Atlas via next.config) · `/quotations/[slug]` · `/about` · `/join`.

Built on `SanctuarySurface` / `SanctuaryRoomShell` / `SanctuaryReadingShell`; content components unchanged. `SiteChrome` no longer adds the legacy header for these prefixes. Book covers, descriptions, field-journal / purchase links are unchanged (still marginal).

## Status states
- `app/(site)/loading.tsx` → `SanctuaryLoading` (forest field, no legacy pulse).
- `app/(site)/not-found.tsx`, `app/not-found.tsx` → `SanctuaryNotFound` (Sanctuary nav; legacy header hidden via `body:has([data-room="not-found"])`).
- New `app/(site)/error.tsx` (Sanctuary route error with retry) and `app/global-error.tsx` (inline Sanctuary palette).

## "1 Issue" badge
Reproducible in dev on chamber and book pages: React `Encountered two children with the same key` — `ConnectionWeb` keyed items by `href`, and every chamber/book question link points to `/atlas`. Fixed with `${href}-${index}`. No hydration mismatches reproduced across ~35 routes; `suppressHydrationWarning` not added.

## Residual
`/search`, `/themes/*` (immersive realms), `/observatory/[slug]`, `/observatory/the-text/*`, `/visual-maps/*` (Agent D), `/concepts`, `/atlas-map`, `/evolutionary-spiral` still use legacy chrome. Sanctuary nav has no search.
