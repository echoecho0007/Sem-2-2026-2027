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
- Some FLUX images contain small garbled pseudo-text despite prompts (noticed: AML2070 5:6, 6:25, 9:61 minor). Worst 11 were replaced with vector diagrams.
- AI images are illustrative, not quantitatively exact; all precise labels are SVG overlays.
- Cloudflare free daily allowance was exhausted this session (HTTP 429). Regenerating images must wait for the daily reset.
- Figure captions: 100 AML2050 captions are still the original instruction-style text ("Create/Draw…") — a text task for the content session.

## Remaining academic content corrections (NOT done this session)
- scan: `node tools/notes-import/scan-gaps.mjs` → AML2050 ch11–14 ≈229, AML2060 ≈270, AML2070 ≈534, AML2080 ≈445 (as of f4b8bb6).
- ELL1000 / PYL1002 excluded by instruction (not audited).
- Workflow: write tools/notes-import/restore/<COURSE>/chNN.json ({text,at,cells,math,hide,ok}); run `node tools/notes-import/restore/apply.mjs <COURSE>`; helpers dump-context.mjs, show.mjs. NOTE: dump-context "B<n>" and show.mjs indices can differ — verify with show.mjs before using `at`.
- Do not re-do figures; apply.mjs (restore) preserves the `fig` property on blocks.

## Verification done
- All workflow tests pass locally (18 steps incl. figures + pdf-library-theme). Browser (Chromium, 393x852 mobile) only; Android/Java not compiled locally (no SDK).

## Checkpoint: fix/comprehensive-notes-quality
- Done: heading hierarchy fix (tools/notes-import/fix-hierarchy.mjs), transparent equations, 201 caption figures (AML2060/AML2080), natural AML2050 captions, fused-equation splitter, hidden tool instructions/UI labels, AML2060 ch1-11 and AML2050 ch11-14 maths restoration.
- Remaining: AML2070 (~534) and AML2080 (~556) flagged gaps from tools/notes-import/scan-gaps.mjs; garbled images AML2070 5:6, 6:25, 9:61.
- Signing: create keystore with keytool, add repo secrets ACADEMIC_HUB_KEYSTORE_B64 (base64 of .jks), ACADEMIC_HUB_KEYSTORE_PASSWORD, ACADEMIC_HUB_KEY_ALIAS, ACADEMIC_HUB_KEY_PASSWORD. One-time migration: back up each course in Settings, uninstall old APK, install new, restore.
