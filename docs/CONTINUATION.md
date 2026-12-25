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
