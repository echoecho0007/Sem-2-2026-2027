# Post-release correction (0.13-correction)

Branch `fix/post-release-correction` (based on `ui/ultimate-overhaul` 7d5f89c).

## 1. Notes purification
`courses/purify.mjs` runs on every Notes chapter when it loads: the four chat-imported courses through
`registry.mjs`/`notes-studio.mjs`, and the ELL1000/PYL1002 chapter files in place. The protected source chapters
stay byte-for-byte unchanged. Hand-reviewed per-chapter decisions go in `courses/purify-overrides.mjs`.

What it removes from Notes:
- standalone practice problems, exercise collections, answer keys, "reveal all" panels, MCQ/quiz/assessment
  sections, self-check and mastery checklists, and PYL1002 question/reveal/checklist blocks;
- AI-conversation and production notes ("I included…", "We will continue with…", study-plan remarks,
  utm_source links, emoji), generation/completion status ("Course completed", "100% content coverage",
  "N of M chapters"), course-progress lists, chapter-index and course-synthesis meta sections, and
  footer/next-chapter cards;
- read-outs from interactive widgets (label/value runs such as "Power factor / 0.9998") and orphan numbers/symbols.

What it keeps: worked examples, derivations, proofs, equations, conceptual text, interactive tools (including
their titles, which the PYL1002 labs mount on), and educational illustrations. A visual inside a removed
practice/meta section is kept and moves into the previous section. Only completion graphics are dropped.

**Practice material is removed, not relocated.** Nothing from Notes goes into Practice Problems. Each course's
existing Practice Problems bank (`course.exercises`, AML2050 textbook exercises, legacy `quiz` blocks) is unchanged.

Audit: `node tools/notes-purify/audit.mjs --strict --md docs/notes-purification-audit.md` covers 69 chapters,
with 3,680 blocks removed as non-academic, 4,470 practice/assessment blocks removed, 52 sentences rewritten,
172 sections removed and 0 residual flags. The chapter-by-chapter report is in `docs/notes-purification-audit.md`.
`tests/rendered-notes-audit.mjs` uses Playwright to open all 69 Notes chapters in the staged app, scroll each
to the end, and scan the visible reading text and section navigation for residual patterns. Result: 0 hits.
Both checks run in CI.

## 2. Navigation performance (browser measurements, not a physical device)
Probe: `node tests/nav-perf.mjs`. It runs headless Chromium at 393×852, with 4× CPU throttling and View
Transitions forced on. Interactions are plain DOM calls, because Playwright role locators walk the whole
accessibility tree (about 47k nodes on heavy chapters) and would skew the numbers. Each figure is the
average of 2 passes.

| Navigation (4x CPU throttle) | wall ms before → after | longest task ms | long-task total ms | dropped frames |
|---|---|---|---|---|
| Home→Course AML2080 | 683 → 676 | 43 → 45 | 43 → 70 | 2 → 3 |
| Course→Notes index | 520 → 436 | 39 → 36 | 39 → 36 | 2 → 1 |
| Index→Chapter 2 | 889 → 586 | 245 → 170 | 396 → 331 | 6 → 4 |
| Chapter 2→Chapter 3 | 2400 → 1709 | 1385 → 1210 | 1844 → 1435 | 7 → 5 |
| Notes→Course (back) | 782 → 460 | 234 → 105 | 281 → 105 | 1 → 1 |
| Course→Home | 570 → 429 | 29 → 25 | 29 → 25 | 2 → 2 |
| Home→Course PYL1002 | 629 → 587 | 0 → 0 | 0 → 0 | 2 → 1 |
| PYL1002 heavy chapter 5 | 13553 → 1893 | 6083 → 951 | 13170 → 1364 | 9 → 6 |
| Back to Home | 3555 → 521 | 1573 → 63 | 2905 → 63 | 4 → 3 |


Bottlenecks found (CPU profiles) and fixes:
1. **Artwork layer `extend()`** read `clientWidth` after every appended piece, forcing a full relayout of a ~47k-node
   chapter each time (576 ms of 1,525 ms opening PYL1002 ch5, unthrottled). Fix: measure once, batch pieces in a
   DocumentFragment, and coalesce `refresh()` calls from lazy section fills into one per frame.
2. **Magnetic carousels** each forced layout on chapter open to centre themselves. Fix: centre lazily when near the
   viewport (IntersectionObserver).
3. **View Transition snapshots** captured the full-length `main` element (old and new long pages). Fix: page motion
   uses the viewport-sized root snapshot. Page timing went from 320 ms to 240 ms. The shared course hero,
   predictive back and reduced motion are unchanged.
4. **Off-screen topics** now use `content-visibility:auto` with remembered intrinsic size (legacy reader).
5. **KaTeX output is memoised**, so revisiting a chapter re-uses the typeset markup.

Remaining cost: building the DOM for very long chapters takes roughly 200–350 ms unthrottled (AML2080 ch3,
PYL1002 ch5). This is the content itself: 500+ equations and about 47k nodes. Rendering sections progressively
is the next step if needed. Experiments switching off text-shadow, box-shadow, clip-path, filters and the
artwork layer showed no significant difference.

## 3. Other changes
- versionName is now `0.13-correction`. Package, signing and versionCode logic are unchanged.
- `tests/figures.test.mjs` ignores visual specs for completion graphics that purification removes.
- `courses/PYL1002/validate-browser.mjs` expects purified Notes: no self-check or reveal blocks, and purified
  section and equation counts.
