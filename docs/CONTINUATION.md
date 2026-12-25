# Continuation checkpoint — Academic Hub

Branch: fix/comprehensive-notes-quality   Head: see `git log -1` (commit after 766ec77 adds this doc)
Base of bundle: ui/premium-notes-artwork (12a84bd)

## Visual reconstruction (this session) — COMPLETE: 367/367 render
| Course | Visuals | Vector (SVG spec) | FLUX image + SVG labels |
|---|---|---|---|
| AML2050 | 169 | 160 | 9 |
| AML2060 | 1 | 1 | 0 |
| AML2070 | 197 | 130 | 67 |

- Engine: android-pilot/app/src/main/assets/notes-figures.mjs (renderFigure(spec)); hooked in notes-studio.mjs 'visual' case when block.fig exists.
- Specs: tools/notes-import/figures/<COURSE>.mjs  {"chapter:block": spec}; apply with `node tools/notes-import/figures/apply-figs.mjs AML2050 AML2060 AML2070` (idempotent; keeps originalValue).
- Images: android-pilot/app/src/main/assets/figs/*.webp (768x480, ~1.8 MB total). Prompts: tools/notes-import/figures/AML2070-ai.json, /tmp manifest not kept.
- Test: tests/figures.test.mjs (every spec'd visual renders an SVG in its chapter, images load, no overflow, dark + light) — added to android-pilot.yml.

## Known visual defects (honest)
- AML2070 5:6, 6:25, 9:61 garbled FLUX images were REPLACED by vector schematics (tools/notes-import/figures/fix-garbled-2070.mjs); webp files deleted.
- AI images are illustrative, not quantitatively exact; all precise labels are SVG overlays.
- Cloudflare free daily allowance was exhausted this session (HTTP 429). Regenerating images must wait for the daily reset.
- Figure captions: 100 AML2050 captions are still the original instruction-style text ("Create/Draw…") — a text task for the content session.

## Academic content corrections — DONE for AML2050/2060/2070/2080
- scan-gaps now 46 (all reviewed: false positives). scan-filler 0, scan-raw-latex 0, scan-fused2 10 (acceptable comma/qquad lists).
- Reconstructed practice-problem values are flagged in-text: "(Reconstructed values: the original figures were lost in import.)". AML2060 ch11 table 635 rows 6–8 marked "typical textbook values".
- **Do NOT re-run import_notes.py / rebuild.sh over courses/AML20x0/notes** — it overwrites restored content. Restore data lives in tools/notes-import/restore/<COURSE>/chNN.json.
- Cleanup tools (idempotent): unwrap-paren-math, fix-final-answer, strip-gen-labels, split-fused2, fix-paren-latex; scanners: scan-gaps, scan-gaps2, scan-filler, scan-raw-latex, scan-fused2, scan-missing-visuals, fix-hierarchy --check, verify_notes --strict (normalises stripped labels).
- ELL1000 / PYL1002 excluded by instruction (not audited).
- Workflow: write tools/notes-import/restore/<COURSE>/chNN.json ({text,at,cells,math,hide,ok}); run `node tools/notes-import/restore/apply.mjs <COURSE>`; helpers dump-context.mjs, show.mjs. NOTE: dump-context "B<n>" and show.mjs indices can differ — verify with show.mjs before using `at`.
- Do not re-do figures; apply.mjs (restore) preserves the `fig` property on blocks.

## Verification done
- All workflow tests pass locally (18 steps incl. figures + pdf-library-theme). Browser (Chromium, 393x852 mobile) only; Android/Java not compiled locally (no SDK).

## Checkpoint: fix/comprehensive-notes-quality
- Done: heading hierarchy, transparent equations, caption figures, fused-equation splitting, maths restoration for all four AML courses, filler/label removal, garbled-figure replacement. Regression: tests/regression-directive.test.mjs. Screenshots: tests/shots.mjs, tests/shots-fig.mjs.
- Remaining: APK must be built in CI (no local Android SDK); ELL1000/PYL1002 not audited.

## Termux delivery (bundle)
```
pkg install git
cd Sem-2-2026-2027 && git fetch /sdcard/Download/academic-hub-fix.bundle fix/comprehensive-notes-quality:fix/comprehensive-notes-quality
git push origin fix/comprehensive-notes-quality
```
Then GitHub → Actions → android-pilot → Run workflow on that branch (after adding the 4 signing secrets). Do not merge to main until the APK is verified.

## Final hardening (this session)
- **Signing is mandatory for distributable builds.** build.gradle throws if CI=true, ACADEMIC_HUB_REQUIRE_SIGNING=true, or any *release* task runs without the persistent key + all three passwords/alias. The workflow stops if ACADEMIC_HUB_KEYSTORE_B64 is missing, checks the keystore opens with the password/alias, rejects "CN=Android Debug" certs and requires the APK SHA-256 cert digest to equal the keystore's. Local non-CI debug builds without a key still work (not distributable).
- Required repository secrets (exact names):
  - ACADEMIC_HUB_KEYSTORE_B64 — base64 of the .jks (`base64 -w0 academic-hub.jks`)
  - ACADEMIC_HUB_KEYSTORE_PASSWORD — store password
  - ACADEMIC_HUB_KEY_ALIAS — key alias (e.g. academichub)
  - ACADEMIC_HUB_KEY_PASSWORD — key password
  - Create once: `keytool -genkeypair -v -keystore academic-hub.jks -alias academichub -keyalg RSA -keysize 4096 -validity 36500`. Back up the .jks; losing it means users must reinstall. Never commit it (*.jks git-ignored).
- One-time migration: back up each course in Settings, uninstall old APK, install new, restore.
- **Import guard:** courses/AML20{50,60,70,80}/notes/RESTORED.lock makes import_notes.py (and therefore rebuild.sh) exit 3 unless `--force-overwrite-restored` or ACADEMIC_HUB_FORCE_OVERWRITE_RESTORED=1. Future import scripts must call tools/notes-import/restore_guard.check(notes_dir).
- New tests: tests/signing-config.test.mjs, tests/import-guard.test.mjs, tests/offline-sweep.mjs (all 7 courses, external network blocked), plus tests/modules.test.mjs now in run-validation.sh.
- Known: AMP2090 has no Notes chapters (pre-existing placeholder). courses/PYL1002/import.py is not lock-guarded (PYL1002 was not restored).

## UI/UX overhaul — branch ui/ultimate-overhaul (based on fix/comprehensive-notes-quality)
Academic content, notes data, figures, artwork files, signing config and package id are untouched (diff is UI/runtime only).

| System | Files | Notes |
|---|---|---|
| Royal Black tokens + Diamond Micro-Edge | assets/prism.css | Gold #FFF1A0/#FFD700/#E6BB16 on #000. DME = metallic gradient fill + 0.2px white stroke (0.15px on small caps) + 0.65px/30% white drop-shadow. Static, dark theme only; body text untouched. |
| The Prism branding | res/drawable/prism_foreground.xml, prism_monochrome.xml, mipmap-anydpi-v26/ic_launcher(_round).xml, values(-night)-v31/styles.xml, assets/prism.svg, shared/branding/prism.svg | 180-unit master geometry scaled ×0.5714 into 108dp (content radius ≈32dp, inside the 33dp safe zone). Themed-icon monochrome layer. Android 12+ splash uses the Prism icon on black; in-app 0.5s reveal overlay never blocks input. |
| Fluid Experience System | assets/fluid.mjs | View Transitions with depth-derived direction (forward/back/lateral), shared course-card → Course Home morph, interruptible (skipTransition), per-destination scroll memory, number/width interpolation, collapsing header (+ sticky chapter bar follows via --hdr-h), predictive back preview (Android 14 OnBackAnimationCallback → __academicBackGesture), diagram viewer (pinch/pan/double-tap/drag-dismiss), contextual Notes actions, haptics via AcademicHaptics (performHapticFeedback honours system setting). Reduced motion disables all of it. |
| Editorial Command | assets/hub-controls.mjs + prism.css | Numbered hairline rows, gold indicator + check, spring reveal, exit animation (closing sheet is inert), drag-to-dismiss from grip/header. |
| Magnetic Carousel | assets/magnetic-carousel.mjs | Only for <select> inside .notes-themed (not the "Current section" navigator, not multi-select, ≤40 options). Native select stays the source of truth. Scroll-snap momentum, emphasis interpolation, prev/next buttons, keyboard, listbox/activedescendant, dots ≤12. |
| Universal search | assets/search.mjs | Chapters, topics, formulas (KaTeX), tutorials, practice, bookmarks across 7 courses; scope + kind filters; icon → panel shared transition; visualViewport keyboard handling. Uploaded materials (IndexedDB) are NOT indexed yet. |
| Course Home | assets/course-home.mjs | Attendance (animated %, bar) → Notes (progress, bookmarks, continue reading) → numbered index of every available section (same rules as the sidebar). |
| Native | MainActivity.java, AndroidManifest.xml | enableOnBackInvokedCallback; JS reports back-ability (AcademicNav.setBackEnabled) so Home exits with the system animation; edge-to-edge from API 30 with cutout short-edges; black system bars. |

Tests: tests/fluid-ui.test.mjs (VT forced on, 31 checks) + all existing suites (tools/run-ci-tests.sh mirrors CI).
Automation note: page View Transitions are skipped when navigator.webdriver is true (like Espresso animator scale 0) unless window.__forceVT is set; fluid-ui.test sets it.
Screenshots: OUT=dir node tests/ux-shots.mjs ; qa-screenshots/fluid/*.png.

## Post-release correction — branch fix/post-release-correction (based on ui/ultimate-overhaul)
- Notes purification layer: courses/purify.mjs (+ purify-overrides.mjs). Practice, answer keys and self-assessment are REMOVED from Notes and NOT moved into Practice Problems (user directive). The existing Practice banks are unchanged.
- CI checks: tools/notes-purify/audit.mjs --strict, tests/rendered-notes-audit.mjs (all 69 chapters).
- Performance: tests/nav-perf.mjs probe. Measurements and fixes are in docs/post-release-correction.md.
- Next step if needed: progressive section rendering for very long chapters.
