# Academic Hub audit: completion report

Baseline `origin/development/access-licenses` @ `5b9f7a1da5f75626ace888db840f3e61b5e2f432`.
Correction branch `fix/exhaustive-quality-audit`. Last code commit `a40234b`.
Nothing was pushed, deployed or built into an APK/IPA.

**The audit is not complete against every acceptance criterion.** See "Not met or not verified".

## Measured scope
| Item | Count |
|---|---|
| Courses | 7 (AMP2090 is intentionally empty) |
| Notes chapters / Short Notes chapters | 69 / 69 |
| Practice Sheets | 69 (existing automated tests only) |
| Visual components inventoried | 1533 |
| Static, viewed on contact sheets | 871 |
| Interactive, control sweep | 662 (1900 controls, 9269 transitions, 0 flagged) |

Visual inspection means screenshots from headless Chromium at 1280×800, dark theme, default control values.
Identical tool screenshots were viewed once. Components that changed after their first viewing were viewed again.

## Corrections
- **Missing diagrams:** 63 interactive components now have a graphic (35 ELL1000 Notes, 28 others). 9 text classifiers/comparisons have none by design.
- **Leakage:** 9 baseline scan hits are now 0. Also hidden: 61 widget/dead-quiz lines in Notes, 247 widget readout and tool-instruction blocks in Short Notes.
- **Math:** glued and raw equations typeset; missing square-root signs restored (1570 KaTeX glyphs swept, 0 problems).
- **Label and geometry** (flagged components at 1280×800, before → after): overlap 32 → 1, clipped 100 → 0, line through label 379 → 23. The baseline figures exclude ELL1000/PYL1002 Notes, which the baseline crawl could not open.
- **Sizing:** tools taller than the viewport at 1280×800: 287 → 1.
- **Short Notes:** a floating Bookmark button that did nothing was removed.

## Scientific corrections (separate from visual ones)
- 88 of 461 comparable tool blocks now resolve to a different simulator than at baseline, because keyword matching had attached unrelated models. This includes about 22 AML2070 laboratories rebuilt from their descriptions.
- Emissive power E_b was shown as subscript beta; current sources were drawn with voltage-source signs; a brain image was captioned as ventricular wall stress.
- The new simulators are tested for finite values at default, minimum and maximum. **No subject expert has reviewed their formulas or assumptions.** The joint-angle curves are illustrative shapes, labelled as such.

## Verification
- Second audit: full inventory, control sweep, page audit (128 pages, 0 issues) and screenshot review, followed by residual fixes.
- Local CI script: all steps pass except `runtime-browser`, `release-courses-browser` and PYL1002 `validate-browser`, which assert navigation the baseline app no longer has.
- Other suites (shareable, short notes, practice, layout, theme, figures and more) passed before the last figure-coordinate and caption edits; figure and short-notes tests were rerun after them. `android-runtime-assets` was not run (needs a Gradle build).
- New regressions: `short-notes-residue`, `math-glyph-audit`, `tool-specs`.
- Expand was opened and closed on up to 4 components in each of 5 chapters at two sizes; this is a sample.

## Automated sizing at other viewports (flagged components of 1533)
| Viewport | Taller than screen | Labels below readable size |
|---|---|---|
| 1600×1000 light | 0 | 0 |
| 1280×800 dark | 1 | 1 |
| 800×1280 dark | 0 | 2 |
| 430×932 dark | 124 | 215 |
| 360×800 light | 279 | 1035 |

## Not met or not verified
- **Phone layouts fail** for many tools and dense figures (table above). Not fixed.
- The requested figure width/height classes were not verified component by component; only the flags above were measured.
- Phone, tablet and light theme had no per-component visual inspection.
- Scientific correctness of unchanged content is not independently verified.
- Interactive states other than defaults were swept automatically, not viewed.
- 8 components are marked Failed in coverage.json (simulator does not match its description).
- AML2070 tractography artwork is scientifically misleading and was left unchanged.
- Flattened quizzes remain non-interactive without answer keys.
- Practice Sheets, formula sheets and tutorials were not visually audited.
- No emulator or physical device: S Pen eraser, Android and iOS behaviour, Firebase auth, licensing and downloads need device testing. Native changes are file allowlist lines in AccessBridge.java and AcademicHub.swift, not compiled.

## Records
`audit/inventory.json`, `inventory-baseline.json`, `coverage.json` (per component), `defects.json`, `interactions.json`, `progress.md`.

## Import
The bundle is incremental and requires the baseline commit.
```
git fetch origin development/access-licenses
git bundle verify AcademicHub-Exhaustive-Audit.bundle
git fetch AcademicHub-Exhaustive-Audit.bundle fix/exhaustive-quality-audit:fix/exhaustive-quality-audit
git switch development/access-licenses
git merge --ff-only fix/exhaustive-quality-audit   # if the branch has moved, use a normal merge and retest
```
