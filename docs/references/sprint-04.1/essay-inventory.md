# Essay inventory — Sprint 04.1 (essay synchronization)

**Verified 2026-12-07** against the live Substack public archive API (`https://livingterrain.substack.com/api/v1/archive`) and RSS feed. Branch `sprint041/essay-sync`.

Evidence labels: **Verified** = observed in repo / live Substack / test output. **Unresolved** = needs human decision (not invented here).

## Counts (verified)

| Measure | Count |
|---|---|
| Public Substack newsletter posts (live archive) | **112** |
| Excluded from archive: paid Field Notes (`FIELD NOTE 001`, `FIELD NOTE 002`, not public) | 2 |
| Registry (`data/publications/substack-posts.json`) | **112** (was 107 before this sync) |
| Registry posts with Substack `postId` | 112 / 112 (was 103 / 107) |
| Live archive posts missing from registry | **0** |
| Registry posts missing from live archive | **0** |
| Registry fields differing from live archive (title, date, canonical URL) | 0 |
| Atlas essay records (hand-authored, `e1`–`e120`) | **120** |
| — matched to a Substack post (dual-published, Medium URL retained) | 46 |
| — **Medium-only** (no Substack counterpart; preserved) | **74** |
| Registry-only essays (Substack posts with no Atlas record) | **66** (was 61) |
| **Rendered corpus** = 120 Atlas + 66 registry-only | **186** (was 181) |
| Duplicate rendered titles / slugs | 0 / 0 |

(`46 + 66 = 112` registry posts; `46 + 74 = 120` Atlas records.)

## New since the last registry sync (generated 2026-11-23)

Five public Substack posts were absent. All were added by `npm run content:substack:sync` as registry-only essays with generated `substack-rss-*` IDs and exact titles/dates/subtitles/URLs from Substack. No body text was copied; no Atlas relationships, Threads, or chambers were invented (Thread assignments are authored editorial metadata and these have none yet).

| Date | Title | Subtitle | Post ID | Canonical URL |
|---|---|---|---|---|
| 2026-12-07 | In Case You Need Me One Day | On motherhood, writing, and leaving something of ourselves available to the future. | 228266745 | https://livingterrain.substack.com/p/in-case-you-need-me-one-day |
| 2026-12-07 | The Evolution of What We Recognize as Intelligence | On writing, the ecology of human thought, and the relationship between individual and collective understanding. | 228246129 | https://livingterrain.substack.com/p/the-evolution-of-what-we-recognize |
| 2026-12-04 | The Resistance of Reality | On spiritual orientation, material existence, and the long work of becoming. | 227840465 | https://livingterrain.substack.com/p/the-resistance-of-reality |
| 2026-12-01 | What If We Are Studying the Consequences? | On causality, adaptation, and the hidden histories of living systems. | 227357029 | https://livingterrain.substack.com/p/what-if-we-are-studying-the-consequences |
| 2026-11-23 | The Safety to Become Yourself | On love, loss, and the relationships that shape what becomes possible. | 226192415 | https://livingterrain.substack.com/p/the-safety-to-become-yourself |

(Four earlier registered posts — Nov 10, Nov 11, Nov 20, Nov 22 — had `postId: null`; the fixed sync back-filled their Substack post IDs. No other registry field changed.)

The four **December 2026** publications (Dec 1, Dec 4, Dec 7 ×2) are all now in the registry and render in the essay corpus. Each opens its canonical Substack post in a new tab.

## Medium-only essays — preserved (74)

No Atlas record was altered, removed, or re-routed. All 74 point at their Medium URL as the publication CTA, since no verified Substack counterpart exists (`getEssayPublicationCta` never substitutes the Substack homepage). A heuristic title-similarity scan (token Jaccard ≥ 0.5, or ≥ 0.34 within 3 days) of every registry-only post against every Medium-only record found **no new candidate matches**. No Medium-only record shares a title with any Substack post.

Whether/when to republish any of these on Substack is open decision **O4** (not decided here).

| ID | Date | Title | Medium URL |
|---|---|---|---|
| e18 | 2026-08-01 | Medicine Is Learning a New Language | https://medium.com/health-science/medicine-is-learning-a-new-language-52af86af3ca9 |
| e20 | 2026-07-28 | The Wrong Question About Transhumanism | https://medium.com/illumination/the-wrong-question-about-transhumanism-5c07197b8d47 |
| e19 | 2026-07-26 | Technology Was Never Separate From Nature | https://medium.com/illumination/technology-was-never-separate-from-nature-9d7aed30a3ab |
| e21 | 2026-07-25 | Talking Into the Void | https://medium.com/illumination/talking-into-the-void-e2c9e04737bc |
| e22 | 2026-07-24 | The Aquarius Full Moon Is Asking Us One Question | https://medium.com/illumination/the-aquarius-full-moon-is-asking-us-one-question-a5fca8111332 |
| e24 | 2026-07-21 | The Revolution After AI | https://medium.com/readers-digests/the-revolution-after-ai-5c120e56d2a4 |
| e23 | 2026-07-21 | The Systems We Mistake for Reality | https://medium.com/illumination/the-systems-we-mistake-for-reality-73f0c6ebe443 |
| e25 | 2026-07-19 | The Evolution of Language | https://medium.com/@livingterrain/the-evolution-of-language-0ce03ef47277 |
| e26 | 2026-07-09 | Optimization Without Nourishment | https://medium.com/illumination/optimisation-without-nourishment-a3770024b5ab |
| e27 | 2026-07-07 | The Kitchen We Quietly Lost | https://medium.com/illumination/the-kitchen-we-quietly-lost-d49c1b852638 |
| e3 | 2026-07-06 | Every Living System Pays a Maintenance Cost | https://medium.com/illumination/every-living-system-pays-a-maintenance-cost-7c5f6292dd6d |
| e4 | 2026-07-02 | The Ancient Purpose of Looking Up | https://medium.com/readers-digests/the-ancient-purpose-of-looking-up-3429017ac42e |
| e1 | 2026-06-24 | Constraint Is Not the Opposite of Freedom | https://medium.com/illumination/constraint-is-not-the-opposite-of-freedom-5e0d1b6eac28 |
| e2 | 2026-06-23 | You Have to Go Far Enough to Make a Loop | https://medium.com/illumination/you-have-to-go-far-enough-to-make-a-loop-f21aec4f8d4f |
| e5 | 2026-06-23 | There Is a Cost to Becoming an Image | https://medium.com/readers-digests/there-is-a-cost-to-becoming-an-image-0e174fb767cb |
| e6 | 2026-06-15 | When Sacrifice Stops Leading Somewhere | https://medium.com/@livingterrain/when-sacrifice-stops-leading-somewhere-58142a5a7275 |
| e7 | 2026-06-09 | What Happens Before the Tragedy? | https://medium.com/@livingterrain/what-happens-before-the-tragedy-b07e6c737cd6 |
| e9 | 2026-06-04 | The Most Important Thing You Never Learned About Reality | https://medium.com/@livingterrain/the-most-important-thing-you-never-learned-about-reality-28c1e5968940 |
| e31 | 2026-05-26 | Everyone Thinks Allergy Season Is Getting Stronger. But What If Our Barriers Are Getting Weaker? | https://medium.com/@livingterrain/everyone-thinks-allergy-season-is-getting-stronger-but-what-if-our-barriers-are-getting-weaker-f1357e09358a |
| e32 | 2026-05-26 | The Girl Who Watched TV Upside Down | https://medium.com/@livingterrain/the-girl-who-watched-tv-upside-down-1b8d19bc951f |
| e35 | 2026-05-06 | Why Modern Life Feels So Unreal | https://medium.com/@livingterrain/why-modern-life-feels-so-unreal-2955bd3a0e1a |
| e36 | 2026-05-04 | Regulation Is Not Calm | https://medium.com/@livingterrain/regulation-is-not-calm-250dc7bab3f6 |
| e40 | 2026-05-04 | What Philosophers Understood About Suffering Before Biology Could Explain It | https://medium.com/@livingterrain/what-philosophers-understood-about-suffering-before-biology-could-explain-it-256dc834650a |
| e38 | 2026-05-03 | The Most Addictive Thing in Your Life May Be Familiar Stress | https://medium.com/@livingterrain/the-most-addictive-thing-in-your-life-may-be-familiar-stress-05478ef68eee |
| e37 | 2026-05-03 | You Cannot Heal in the Same State That Made You Sick | https://medium.com/@livingterrain/you-cannot-heal-in-the-same-state-that-made-you-sick-00164aedca4e |
| e39 | 2026-04-28 | The Christ Story Moves Like the Cosmos | https://medium.com/@livingterrain/the-christ-story-moves-like-the-cosmos-8f4fe0f512bd |
| e44 | 2026-04-20 | Nothing Is Outside the Pattern — Only Out of Sync | https://medium.com/@livingterrain/nothing-is-outside-the-pattern-only-out-of-sync-0239cfb599b0 |
| e46 | 2026-04-07 | The Wall of Consciousness | https://medium.com/illuminations-mirror/the-wall-of-consciousness-c32e81bc954d |
| e45 | 2026-04-07 | Why the Bible Still Feels Relevant | https://medium.com/illuminations-mirror/why-the-bible-still-feels-relevant-447a85d9ffb5 |
| e47 | 2026-03-17 | The Smart Loop: Why Awakening Isn’t Mystical | https://medium.com/illumination/the-smart-loop-why-awakening-isnt-mystical-5ce22f64db1a |
| e48 | 2026-03-17 | When the Internet Gets Too Loud to Think | https://medium.com/illumination/when-the-internet-gets-too-loud-to-think-0fd581509981 |
| e49 | 2026-03-02 | Preparation vs Performance: What Happens When Scarcity Returns | https://medium.com/@livingterrain/preparation-vs-performance-what-happens-when-scarcity-returns-f0e92d180c73 |
| e50 | 2026-03-02 | The Illusion of Purity Is Cracking | https://medium.com/@livingterrain/the-illusion-of-purity-is-cracking-6d09bd7a2679 |
| e51 | 2026-02-28 | I Am For the Kids | https://medium.com/@livingterrain/i-am-for-the-kids-c0f2adf63b04 |
| e11 | 2026-02-25 | If You Feel It in Your Body, Start Here | https://medium.com/illumination/if-you-feel-it-in-your-body-start-here-7595993ec1fc |
| e54 | 2026-02-25 | Yes, I Am Sensitive. | https://medium.com/illumination/yes-i-am-sensitive-f740323aa8d0 |
| e55 | 2026-02-23 | I Have Nothing. And I Have Everything. | https://medium.com/illumination/i-have-nothing-and-i-have-everything-9c7ae4895162 |
| e56 | 2026-02-23 | When the Spirit Drags the Body | https://medium.com/illumination/when-the-spirit-drags-the-body-d3f70c6b36cd |
| e58 | 2026-02-19 | I Thought I Was Going to Die Too | https://medium.com/illumination/i-thought-i-was-going-to-die-too-093f628928e4 |
| e57 | 2026-02-19 | The Second Time I Thought I Was Going to Die | https://medium.com/illumination/the-second-time-i-thought-i-was-going-to-die-16013cd707d8 |
| e59 | 2026-02-15 | The Second Printing Press | https://medium.com/illumination/the-second-printing-press-825f2ca6f990 |
| e64 | 2026-02-04 | I’ve Been Paying Attention | https://medium.com/illumination/ive-been-paying-attention-3620a98549c7 |
| e65 | 2026-02-03 | I Tried Mushrooms and Started Taking Notes | https://medium.com/illumination/i-tried-mushrooms-and-started-taking-notes-2afc166eb1b2 |
| e66 | 2026-02-01 | The Signal Everyone Is Trying to Replace | https://medium.com/illumination/the-signal-everyone-is-trying-to-replace-bfc37e778ace |
| e67 | 2026-02-01 | This Isn’t Polarization. It’s Sorting. | https://medium.com/illumination/this-isnt-polarization-it-s-sorting-6f8768fa6e3b |
| e68 | 2026-01-31 | Why People Give Up: Forgetting Why They Chose the Pain | https://medium.com/illumination/why-people-give-up-forgetting-why-they-chose-the-pain-08b913c00073 |
| e70 | 2026-01-30 | When Optimization Replaced Wisdom | https://medium.com/illumination/when-optimization-replaced-wisdom-6b71d25f59f4 |
| e71 | 2026-01-27 | I Didn’t Write a Psychedelic Book. I Wrote an Orientation. | https://medium.com/illuminations-mirror/i-didnt-write-a-psychedelic-book-i-wrote-an-orientation-64cb2bfa6492 |
| e74 | 2026-01-25 | Seeing Humanity as a System Changes Everything | https://medium.com/health-science/seeing-humanity-as-a-system-changes-everything-2d4422f895a4 |
| e78 | 2026-01-16 | When Structure Outpaces Awareness | https://medium.com/illumination/when-structure-outpaces-awareness-4f6351d2e0ef |
| e82 | 2026-01-13 | Psilocybin Helped My Gut as Much as Diet — and That Confused Me | https://medium.com/illumination/psilocybin-helped-my-gut-as-much-as-diet-and-that-confused-me-4fc1b1f7ca4e |
| e81 | 2026-01-13 | The Difference Between Restraint and Regulation | https://medium.com/@livingterrain/the-difference-between-restraint-and-regulation-609186683f27 |
| e84 | 2026-01-09 | The Work No One Sees When Love Is Finally Safe | https://medium.com/illumination/the-work-no-one-sees-when-love-is-finally-safe-d4e6af8fb6b3 |
| e86 | 2026-01-07 | Why Healers Exist (and Why Information Isn’t Enough) | https://medium.com/illumination/why-healers-exist-and-why-information-isnt-enough-55f3a1f1e434 |
| e85 | 2026-01-07 | Why Some People Want Instructions Instead of Healing | https://medium.com/illumination/why-some-people-want-instructions-instead-of-healing-f34b565b9cf8 |
| e89 | 2025-12-29 | ✨ I Wasn’t Trying to Write a Book. I Was Trying to Save My Life. | https://medium.com/illumination/i-wasnt-trying-to-write-a-book-i-was-trying-to-save-my-life-9c25731f53f3 |
| e92 | 2025-12-18 | Chronic Illness Is a Paused Process — And Modern Medicine Keeps Hitting “Freeze.” | https://medium.com/@livingterrain/chronic-illness-is-a-paused-process-and-modern-medicine-keeps-hitting-freeze-23a2d01740be |
| e96 | 2025-12-02 | Everything You Know About the Heart Is Backwards | https://medium.com/@livingterrain/everything-you-know-about-the-heart-is-backwards-ab383d36abd7 |
| e105 | 2025-09-21 | The Future of Healthcare: 5 Predictions | https://medium.com/health-science/the-future-of-healthcare-5-predictions-85a2c2a56f94 |
| e107 | 2025-09-21 | The Valve Is Cracking: The Limits of Reductionist Medicine | https://medium.com/@livingterrain/the-valve-is-cracking-the-limits-of-reductionist-medicine-d10aab86fa71 |
| e106 | 2025-09-21 | Your Body Is Not a Machine — It’s an Ecosystem | https://medium.com/@livingterrain/your-body-is-not-a-machine-its-an-ecosystem-aaa1a2f3c590 |
| e108 | 2025-09-18 | You Have Power: How Experience Rewrites Your Biology | https://medium.com/@livingterrain/you-have-power-how-experience-rewrites-your-biology-3acd1d5d732f |
| e109 | 2025-09-05 | If the Moon Can Move Oceans, What Do You Think It Does to You? | https://medium.com/@livingterrain/if-the-moon-can-move-oceans-what-do-you-think-it-does-to-you-950a422d85d7 |
| e111 | 2025-07-29 | The Claustrophobia of Consciousness: When Awareness Becomes the Hardest Truth to Hold | https://medium.com/@livingterrain/the-claustrophobia-of-consciousness-when-awareness-becomes-the-hardest-truth-to-hold-3ef73abf2741 |
| e110 | 2025-07-29 | ✝️ “Who Buried the Truth?” | https://medium.com/@livingterrain/%EF%B8%8F-who-buried-the-truth-da057afe7d30 |
| e112 | 2025-07-28 | AI, Loops, and the Physics of Awakening | https://medium.com/@livingterrain/ai-loops-and-the-physics-of-awakening-d095af74c98b |
| e114 | 2025-07-22 | ✦ Becoming the Template | https://medium.com/@livingterrain/becoming-the-template-4fdfe272721d |
| e113 | 2025-07-22 | ⚡ Energy Systems 101: The Blueprint Behind Everything | https://medium.com/@livingterrain/energy-systems-101-the-blueprint-behind-everything-f8285b8b13da |
| e115 | 2025-07-21 | My Body Woke Up Before I Did | https://medium.com/@livingterrain/my-body-woke-up-before-i-did-507764c63241 |
| e116 | 2025-07-21 | 🜃 The Algorithmic Hijack: How Programs and Patterns Replace Our Power | https://medium.com/@livingterrain/the-algorithmic-hijack-how-programs-and-patterns-replace-our-power-aa54c2be39c5 |
| e117 | 2025-07-19 | Healing Is the Gospel: And the Body Already Knows It | https://medium.com/illumination/healing-is-the-gospel-and-the-body-already-knows-it-9b94683390dd |
| e119 | 2025-07-17 | Parasites, Programming, and the God Frequency | https://medium.com/@livingterrain/parasites-programming-and-the-god-frequency-99c4cf061cf0 |
| e118 | 2025-07-17 | We Are Not Separate From the Earth — We Are the Earth | https://medium.com/@livingterrain/we-are-not-separate-from-the-earth-we-are-the-earth-2ab48bd25cc4 |
| e120 | 2025-06-26 | ✨ The God Code: Why AI Feels So Threatening (And Why It Shouldn’t) | https://medium.com/@livingterrain/the-god-code-why-ai-feels-so-threatening-and-why-it-shouldnt-3ba839b0e584 |

## Duplicates and overlap

- **Dual-published, already deduplicated (46):** Atlas record carries the Substack URL as `substackUrl` and the Medium URL as `mediumUrl`/`externalUrl`; the registry entry is keyed to the Atlas essay ID, so each work renders once. `report:publication-drift`: 36 in-sync (Atlas URL identity), 10 `publication-evolution` (reviewed aliases in `substack-aliases.json`; date or title evolved on Substack). 5 titles differ by formatting only.
- **Rendered duplicates:** none (no repeated title, slug, or Substack post ID).
- **Registry-only vs Medium-only:** no overlap detected (see above).

## Open identity pairs (O3) — NOT resolved

`data/publications/identity-decisions.json` still lists two `pending` pairs and no decisions. Nothing was merged, aliased, or re-routed.

| Atlas record | Registry-only Substack post | Evidence for | Evidence against |
|---|---|---|---|
| **e66** *The Signal Everyone Is Trying to Replace* (2026-02-01, Medium) | `substack-186514312` *The Missing Signal Isn’t Metabolic* (2026-02-01) | Same date; Substack slug `the-signal-everyone-is-trying-to` is a prefix of the Atlas title/slug | Titles differ; no shared URL or post ID |
| **e92** *Chronic Illness Is a Paused Process — And Modern Medicine Keeps Hitting “Freeze.”* (2025-12-18, Medium) | `substack-180506588` *Chronic Illness Is a Paused Process* (2025-12-02) | Substack title and slug are leading prefixes of the Atlas title/slug | Dates differ by 16 days; no shared URL or post ID |

Until a human records `same-work` or `distinct-work`, each pair renders as two separate essays (the safe default).

Date-only candidates e7, e67, e71, e74, e96 (see DECISIONS O4) have no identity evidence and remain unmatched.

## Sync workflow status

- **Command:** `npm run content:substack:sync` (RSS window + archive identity) → writes `data/publications/substack-posts.json` only when changed.
- **Automation:** `.github/workflows/sync-substack.yml` runs every 2 hours (and on workflow dispatch), runs the sync, `verify:substack-sync`, `verify:thread-slugs`, `verify:canonical`, `tsc`, and commits only the registry file. New Substack posts therefore appear without code changes: registry-only entries are materialized into the rendered corpus (`lib/content-sync/materialize-essays.ts`).
- **Defect found and fixed this sprint:** Substack changed `/api/v1/archive` to return `{ posts, nextCursor }` and now rejects `offset` with HTTP 400. The sync swallowed the error (“syncing by URL only”), so new posts were added without `postId`, and `content:substack:backfill-post-ids` would have failed. `lib/content-sync/substack-archive.ts` now pages by `cursor` and still accepts the legacy bare-array/offset shape. Test **P** added to `scripts/test-substack-sync.ts`.
- **Residual risk:** the archive-identity step in `scripts/sync-substack.ts` still degrades to a warning on archive failure (by design, so RSS publication is never blocked). A silent regression could recur; consider surfacing that warning as a CI annotation (not done — workflow change was out of scope).
- The RSS window covers only the most recent posts (inferred ~20; the sync uses 3 archive pages of 12 for identity); if more than ~20 posts are published between runs, older ones would be missed until `content:substack:backfill:dry` is used. At the 2-hour cadence this is not a practical risk.

## External link behavior (new tab) — verified

Every essay-facing external CTA goes through `TextLink external` (`target="_blank" rel="noopener noreferrer"`) or an explicit `<a target="_blank">`: `EssayLandscape` (`/essays` archive), `EssayCard`, `CatalogEntry`, `RecentEssaysSection`, `ChamberRelatedEssays`, `essays/[slug]` page, `PublicationLink`, `ChamberBegin` (external hrefs). No code change was required.

## Registry-only essays (66)

| Date | Title | Subtitle | Post ID | Canonical URL |
|---|---|---|---|---|
| 2026-12-07 | In Case You Need Me One Day | On motherhood, writing, and leaving something of ourselves available to the future. | 228266745 | https://livingterrain.substack.com/p/in-case-you-need-me-one-day |
| 2026-12-07 | The Evolution of What We Recognize as Intelligence | On writing, the ecology of human thought, and the relationship between individual and collective understanding. | 228246129 | https://livingterrain.substack.com/p/the-evolution-of-what-we-recognize |
| 2026-12-04 | The Resistance of Reality | On spiritual orientation, material existence, and the long work of becoming. | 227840465 | https://livingterrain.substack.com/p/the-resistance-of-reality |
| 2026-12-01 | What If We Are Studying the Consequences? | On causality, adaptation, and the hidden histories of living systems. | 227357029 | https://livingterrain.substack.com/p/what-if-we-are-studying-the-consequences |
| 2026-11-23 | The Safety to Become Yourself | On love, loss, and the relationships that shape what becomes possible. | 226192415 | https://livingterrain.substack.com/p/the-safety-to-become-yourself |
| 2026-11-22 | The Conditions That Make Us Well | On ancient medicine, modern healthcare, and why treating disease is only part of understanding health. | 226050680 | https://livingterrain.substack.com/p/the-conditions-that-make-us-well |
| 2026-11-20 | The Capacity to Become | On digestion, resilience, and what it actually means to be well | 225795243 | https://livingterrain.substack.com/p/the-capacity-to-become |
| 2026-11-11 | The Body Is Telling a Story | On adaptation, biological regulation, and the difference between understanding a condition and understanding how it came to be. | 224302148 | https://livingterrain.substack.com/p/the-body-is-telling-a-story |
| 2026-11-10 | The Conditions of Capacity | On the invisible cost of adaptation, the limits of judgment, and what makes us capable of becoming. | 224299305 | https://livingterrain.substack.com/p/the-conditions-of-capacity |
| 2026-10-24 | The Resistance That Makes Us | What happens when the systems we create begin removing the conditions that shaped us? | 221974617 | https://livingterrain.substack.com/p/the-resistance-that-makes-us |
| 2026-10-21 | When Survival Becomes the Threat | On artificial intelligence, mortality, and the structures we refuse to let die. | 221506163 | https://livingterrain.substack.com/p/when-survival-becomes-the-threat |
| 2026-10-18 | The Life We’re Trying to Earn | When ordinary life becomes the ultimate ambition. | 220978549 | https://livingterrain.substack.com/p/the-life-were-trying-to-earn |
| 2026-10-15 | AI May Be Democratizing More Than Information | The real disruption may be who gets to participate in complex thought. | 220370392 | https://livingterrain.substack.com/p/ai-may-be-democratizing-more-than |
| 2026-10-06 | Your Body Is Not Reacting to Reality | It is reacting to what reality has taught it to expect. | 219119164 | https://livingterrain.substack.com/p/your-body-is-not-reacting-to-reality |
| 2026-10-06 | The Consumption of Reality | What cult behavior can teach us about belonging, interpretation, and our participation in creating the world we inhabit | 219088072 | https://livingterrain.substack.com/p/the-consumption-of-reality |
| 2026-10-05 | Flatness | When you want something, but nothing is it. | 219020536 | https://livingterrain.substack.com/p/flatness |
| 2026-10-01 | When the Body Loses the Signal | What hypermobility taught me about proprioception, compensation, and the loops our bodies learn to live inside. | 218338509 | https://livingterrain.substack.com/p/when-the-body-loses-the-signal |
| 2026-09-29 | The Shape a Relationship Makes Around Truth | On what happens between two people | 217999790 | https://livingterrain.substack.com/p/the-shape-a-relationship-makes-around |
| 2026-09-28 | Sometimes My World Has to Get Smaller | On empathy, burnout, and learning to let my attention come home. | 217824064 | https://livingterrain.substack.com/p/sometimes-my-world-has-to-get-smaller |
| 2026-09-22 | The Languages We Separated | What happens when we can explain suffering but struggle to understand it? | 216983005 | https://livingterrain.substack.com/p/the-languages-we-separated |
| 2026-09-22 | The Spiritual War on Relationships | On love, attention, isolation, and the environments we've created. | 216898174 | https://livingterrain.substack.com/p/the-spiritual-war-on-relationships |
| 2026-09-22 | The Things We Built to Help Us Remember | On memory, forgetting, institutions, and the possibility of becoming something new. | 216894172 | https://livingterrain.substack.com/p/the-things-we-built-to-help-us-remember |
| 2026-09-21 | What Are We Becoming in Relationship With AI? | We keep asking what artificial intelligence will become. But something may also be emerging between humans, machines, and everything humanity has ever learned. | 216746248 | https://livingterrain.substack.com/p/what-are-we-becoming-in-relationship |
| 2026-09-18 | What Happens When Understanding Gets Cheap? | AI doesn’t just change labor. It changes information asymmetry. | 216334903 | https://livingterrain.substack.com/p/what-happens-when-understanding-gets |
| 2026-09-17 | The Distance Between Words | What language teaches us about perception, translation, technology, and the limits of understanding | 216145806 | https://livingterrain.substack.com/p/the-distance-between-words |
| 2026-09-16 | Strong Enough to Raise Them | What a phone call about glue made me wonder about children, schools, and what it means to receive a person into the world | 215993079 | https://livingterrain.substack.com/p/strong-enough-to-raise-them |
| 2026-09-14 | What Happens When a Society Becomes Difficult to Inhabit? | Eventually, you stop seeing the strain only in the numbers. You start seeing it in people. | 215651940 | https://livingterrain.substack.com/p/what-happens-when-a-society-becomes |
| 2026-09-11 | The AI We Fear Looks Suspiciously Like Us | We keep confusing intelligence with the survival logic that evolution built into us. | 215139103 | https://livingterrain.substack.com/p/the-ai-we-fear-looks-suspiciously |
| 2026-09-10 | We Leave Each Other Words | On writing before anyone is reading, and making the work before there is proof it will matter | 215056384 | https://livingterrain.substack.com/p/we-leave-each-other-words |
| 2026-09-10 | What Taught You How to See? | In an age of infinite information, discernment begins one layer deeper than what we believe. | 215051671 | https://livingterrain.substack.com/p/what-taught-you-how-to-see |
| 2026-09-08 | The Future Rarely Arrives From Nowhere | On September 10, four movements in the sky point toward the conditions already shaping what comes next. | 214727216 | https://livingterrain.substack.com/p/the-future-rarely-arrives-from-nowhere |
| 2026-09-07 | AGI May Already Be Here—Just Not in the Form We Expected | What happens when intelligence stops being the primary constraint, but society is still organized as though it is? | 214603014 | https://livingterrain.substack.com/p/agi-may-already-be-herejust-not-in |
| 2026-09-04 | I Started Saying No | What my first career taught me about boundaries, ambition, and beginning again | 214164506 | https://livingterrain.substack.com/p/i-started-saying-no |
| 2026-09-03 | Resilience Is Not How Much You Can Endure | How strength, nourishment, attention, and recovery preserve our capacity to choose in a world that keeps extracting it | 214078367 | https://livingterrain.substack.com/p/resilience-is-not-how-much-you-can |
| 2026-09-03 | The Body Has More Than One Map | Chakras, energy, interoception, and what it means to feel something before you can explain it | 214013659 | https://livingterrain.substack.com/p/the-body-has-more-than-one-map |
| 2026-09-03 | When Will Everyone Be Tired? | The body is already responding to the war for our attention. | 214001013 | https://livingterrain.substack.com/p/when-will-everyone-be-tired |
| 2026-09-02 | Capacity Is Embodied Individually, but Produced Collectively | What appears to be personal tolerance is often the visible edge of an entire system. | 213859471 | https://livingterrain.substack.com/p/capacity-is-embodied-individually |
| 2026-09-01 | The Gods Never Disappeared | Humanity did not stop worshipping powers. Revelation taught us how to distinguish the many from the One—and we are still forgetting. | 213705107 | https://livingterrain.substack.com/p/the-gods-never-disappeared |
| 2026-08-30 | What If God Did Not Change? | Revelation, Jesus, and the long history of humanity learning how to name the divine | 213468489 | https://livingterrain.substack.com/p/what-if-god-did-not-change |
| 2026-08-30 | We Were Taught Not to Believe in Healing | What Ayurveda remembers about constitution, symptoms, and the intelligence of living systems | 213455951 | https://livingterrain.substack.com/p/we-were-taught-not-to-believe-in |
| 2026-08-25 | We Are Not Foreign to the Cosmos | The universe is not happening around us. It is continuing through us. | 212692806 | https://livingterrain.substack.com/p/we-are-not-foreign-to-the-cosmos |
| 2026-08-24 | The Invisible Becomes Embodied | The Pisces lunar eclipse reveals what we keep trying to divide: spirit and biology, meaning and mechanism, mystery and matter. | 212609702 | https://livingterrain.substack.com/p/the-invisible-becomes-embodied |
| 2026-08-24 | When Broken Relationship Becomes Physical | — | 212608349 | https://livingterrain.substack.com/p/when-broken-relationship-becomes-physical-1e585280319d |
| 2026-08-20 | Love Makes Truth Visible | — | 212608351 | https://livingterrain.substack.com/p/love-makes-truth-visible-29d7d9bc21aa |
| 2026-04-21 | Real vs Fake Is Collapsing | Why discernment—not certainty—is what matters now | 194968499 | https://livingterrain.substack.com/p/real-vs-fake-is-collapsing |
| 2026-03-03 | Regulation Is the New Rebellion | Why stabilizing your nervous system may be the most radical act of this era | 189773561 | https://livingterrain.substack.com/p/regulation-is-the-new-rebellion |
| 2026-02-01 | The Missing Signal Isn’t Metabolic | Why optimization keeps failing where direction is absent | 186514312 | https://livingterrain.substack.com/p/the-signal-everyone-is-trying-to |
| 2026-01-26 | I Always Loved Medicine. I Just Didn't Fit Inside It. | Why I write about biology, systems, and healing outside traditional frameworks. | 185845307 | https://livingterrain.substack.com/p/i-always-loved-medicine-i-just-didnt |
| 2026-01-25 | Anyone Can Write. Very Few Do. | Why expression isn’t rare — but honesty is | 185740891 | https://livingterrain.substack.com/p/anyone-can-write-very-few-do |
| 2026-01-14 | The Kingdom Was Never Meant to Be Deferred | From Inner Regulation to External Rescue | 184548135 | https://livingterrain.substack.com/p/the-kingdom-was-never-meant-to-be |
| 2026-01-14 | We Were Meant to Resonate | The Body, the Economy, and the Cycle Humanity Is Living Through | 184547312 | https://livingterrain.substack.com/p/we-were-meant-to-resonate |
| 2025-12-16 | Seasonal Change Is a Cellular Reorganization — Not a Breakdown | How circadian signaling, mitochondria, and immune adaptation shift with the seasons | 181791294 | https://livingterrain.substack.com/p/seasonal-change-is-a-cellular-reorganization |
| 2025-12-11 | ✨ I Rebuilt Myself. And Then I Wrote a Book. | A story I never planned to tell — but maybe it’s the one I was born to write. | 181305069 | https://livingterrain.substack.com/p/i-rebuilt-myself-and-then-i-wrote |
| 2025-12-07 | Life Is Energy in Circulation | A new model of healing based on physics, not pathology | 180990689 | https://livingterrain.substack.com/p/life-is-energy-in-circulation |
| 2025-12-02 | Chronic Illness Is a Paused Process | And modern medicine keeps hitting "freeze." | 180506588 | https://livingterrain.substack.com/p/chronic-illness-is-a-paused-process |
| 2025-11-27 | Your Body Is Updating: How to Tell You’re Rewiring at the Cellular Level | The mental, spiritual & biological signs you’re not breaking down — you’re coming online. | 180113955 | https://livingterrain.substack.com/p/your-body-is-updating-how-to-tell |
| 2025-11-19 | Human Biology Cannot Match the Speed of Synthetic Change | It never could. And I’m watching the gap widen in real time. Here’s what the next 1–3 years of American health will look like — exactly how I see it. | 179407361 | https://livingterrain.substack.com/p/human-biology-cannot-match-the-speed |
| 2025-11-19 | The Last 20%: Why Natural Healing Got Me Far—But Not All the Way | Natural medicine healed my foundation. But the final layer required a tool ancient humans never needed. Here’s why. | 179380224 | https://livingterrain.substack.com/p/the-last-20-why-natural-healing-got |
| 2025-11-19 | The Mismatch Era | Why millions of people feel inflamed, anxious, burnt out, and dysregulated — and what it reveals about modern life. | 179355176 | https://livingterrain.substack.com/p/the-mismatch-era |
| 2025-11-17 | Through the Smoke: The Anatomy of a Collapsing System | Why the chaos you feel isn’t the end — it’s the body of the world trying to heal | 179170603 | https://livingterrain.substack.com/p/through-the-smoke-the-anatomy-of |
| 2025-11-13 | THE HEALTH EXPLOSION: A PROPHECY ABOUT WHAT’S COMING | And why so many people feel it building under the surface | 178836979 | https://livingterrain.substack.com/p/the-health-explosion-a-prophecy-about |
| 2025-11-12 | The Great American Illusion: A Forensic Timeline of How Debt Became Our Religion | A forensic look at how America turned belief into currency—and what happens when that belief begins to break down. | 178696699 | https://livingterrain.substack.com/p/the-great-american-illusion-a-forensic |
| 2025-10-09 | The Terrain Remembers | How the body stores memory, emotion, and evolution itself | 175679741 | https://livingterrain.substack.com/p/the-terrain-remembers |
| 2025-10-09 | The Frequency Filter: How the Brain Tunes Reality | Why perception is biology — and coherence is the new intelligence. | 175679044 | https://livingterrain.substack.com/p/the-frequency-filter-how-the-brain |
| 2025-10-09 | The Great Web: The Hidden Intelligence of Life | How history, biology, and spirit are weaving back into wholeness | 175674105 | https://livingterrain.substack.com/p/the-great-web-the-hidden-intelligence |
| 2025-09-22 | The Consciousness Crisis: Why Our Brains Are on Fire | How trauma, neuroinflammation, and false paradigms reveal a species-wide transition in consciousness | 174214502 | https://livingterrain.substack.com/p/the-consciousness-crisis-why-our |
