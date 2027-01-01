# Unified correction checkpoint — 2027-01-01

**NOT a completed release. Do not build v0.25 from this checkpoint until outstanding work is resolved.**

Starting commit: `a2cc60c1d93e6db96feb693c5df5b6e7afd63da2` on `development/access-licenses`.
Audit input: `2070 to pyl.txt`, SHA-256 `ae139e15a5583e11e167678042f85813c1885dc5fdb5d62cae93c5c4e88b0e88`.
This input contains four course ledgers (AML2070, AML2080, ELL1000, PYL1002), not AMP2090. Both the working branch and the remote `course/AMP2090` branch contain an empty AMP2090 module. The README states that the official course plan is required before constructing chapters. The AML2060 checkpoint was available as a previously saved patch, not integrated into the starting remote head.

## Implemented
- Applied the recovered AML2060 checkpoint; its original partial-scope report is retained at `docs/AML2060-correction-checkpoint.md`.
- Source-anchored changes: `tools/final-corrections/content-changes.json` records 232 individual mutations across AML2070 (49), AML2080 (29), ELL1000 (138), PYL1002 (16). These are edits, NOT 232 distinct fully validated ledger findings. Additional corrections address AML2070 nonlinearity B and ELL magnetic circuit MMF/reluctances.
- 22 restored assessments with 220 questions and reviewed explanations: nine AML2070 chapters (118 questions) and 13 AML2080 chapters (102 questions). AML2080 chapter 4 retains its existing separate source. AML2070 chapter 5 original missing questions replaced with 12 course-aligned questions.
- Nine incomplete PYL1002 tables rebuilt with scientific equations; nine AML2080 offline figures reconstructed; two reference candidates already have adjacent structured figures (runtime coverage not fully verified).
- PYL simulations: pressure/displacement temporal factor, free-free zero mode, separate orthogonal E and cB plots, no-light visibility, cutoff state, normalization, packet width and sampling, equal-axis polarization, stable checklist keys, lower-fidelity image schematics replaced for selected diffraction, prism, wake, seismic and spreading contexts.
- ELL simulations: independent KCL residual, undefined zero complex phase, Euler sample markers, comparator polarity, bounded rated efficiency, Lissajous description, readable wraparound graph legends, impedance sign classification and PF bar scaling.
- The landscape width issue came from explicit 74ch and 88ch paragraph caps. Removed these and scoped the supplemental width reset to landscape, retaining portrait and localized scroll on wide tables/equations.
- Added new shared modules to the existing Shareable staging allowlist. No changes to authorization or backend content publication.

## Verification
- Browser landscape test: 168 chapter-1 reader checks, six populated courses × two sections × two themes × seven viewports. 120 landscape measurements had prose width equal to the measured reading column, at least 93% of viewport width, zero document overflow, no browser page errors. This test is not a full all-chapter Android test.
- Source checkpoint test: 22 AML2060 chapters, 47 tool blocks, 12 assessments / 93 questions, 523 parameter cases, no errors.
- Targeted final source test: 138 modules imported; 22 restored assessments / 220 questions; nine figure specifications produce SVG; 210 PYL and 410 ELL numerical tests. All passed.
- Module contract, AML2060 course test, Short Notes data test, notes-tools test, signing-configuration test, Shareable staging allowlist test, Short Notes residue browser test (37 tool titles) passed.
- Existing tool-spec coverage test reports a single unused legacy `errorType` model after AML2060 replacement. This remains an unresolved inventory finding; do not assert the entire suite passes.
- No Android APK produced, no signing command run, no remote content publication, no version increase. No claim of actual Android runtime testing.

## Release gate / outstanding
- Official AMP2090 course materials and audit are absent. Do not invent the course structure or portray an empty placeholder as a corrected course.
- AML2060 checkpoint is partial; reconcile remaining original AML2060 ledger items.
- Complete per-defect reconciliation for all four attached ledgers; not all individual IDs, chart geometry, diagrams, assessment mapping, or mathematical content have been verified. ELL questionnaire mapping and additional waveforms, PYL Short Notes provenance, all chapter-level rendering and visual coverage, shared regression and backend entitlement publication remain incomplete.
- Recheck all source/rendered changes, run full two-edition QA, confirm compatible signatures and release workflows after complete integration, then issue the authorized unified release only.
