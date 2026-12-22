# PYL1002 — Waves and Oscillations · Learning Studio

**Status: transcript import and offline reconstruction; not a certified complete reproduction of the original conversation.**

Based on Academic Hub v0.10, integration/ui-refurbish at e54a85ef8fffe7c96630af07abc2a00a9bb02140. All changes are scoped to courses/PYL1002. Existing artwork, shared renderer, attendance, notes, progress, bookmarks, materials, backups, and other courses are not modified. The course-local adapter runs only on PYL1002 Notes/Visuals; it enriches the existing Learning Studio stream without replacing it.

## Provenance and fidelity
- `source/chapters.txt` is byte-for-byte the supplied PYL1002.txt conversation copy (SHA-256 in manifest). It is the canonical source, not a regenerated lesson.
- `import.py` deterministically projects each original paragraph in order to text, heading, table, math or artifact metadata; source line pointers and per-chapter hashes are in the generated modules and manifest. Original response timing is kept in the canonical source rather than the instructional stream. Clipboard-escaped TeX is normalized for KaTeX and joined tagged equations are separated; no inferred missing formula is passed off as original.
- 10 chapter openings; 11,149 projected blocks; 649 section anchors; 3,227 display equations; 519 sourced formula-reference entries; 187 original practice questions/reveal controls; 230 checklist items; 41 image-reference entries. The source ends after section 10.64 (P and S waves), not after the complete Chapter 10. Chapters 1–9 retain their original practice sections; Chapter 10's final content, practice and checklist are absent.
- The copy omits many inline formula tokens, table cells, collapsed solution bodies and original image pixels. Empty cells are visibly marked, and reveal buttons honestly report the unavailable original answer. There are 291 heuristic gap flags (not a verified count of missing expressions). The exact transcript is available for future recovery; do not fill gaps with newly invented teaching and call it original.
- 41 named simulations are recreated as native offline SVG plots with local controls, parameter outputs, reset, and relevant presets/play controls. They are faithful conceptual reimplementations, not recovered original widget source or exact visual reproductions. Referenced images receive original local schematic reconstructions; original captions and URL provenance remain in source/metadata. No remote images, fonts, scripts or runtime calls are required by this module. Uncaptured original diagrams cannot be exactly recovered.
- Checklist state uses course-prefixed localStorage keys; the shared progress, attendance, annotations and practice stores continue to be managed by Academic Hub. Practice type/difficulty/marks are integration metadata, not assertions about official IIT Delhi exam marks. No professor, schedule or policy is invented.

## Verification
From repository root:
```sh
python3 courses/PYL1002/import.py
node courses/PYL1002/validate.mjs
node courses/PYL1002/validate-math.cjs # requires the shared KaTeX dependency
node tests/modules.test.mjs
# With a normal staged runtime (shared KaTeX assets and all courses) and Playwright:
ACADEMIC_HUB_ASSETS=path/to/browser-stage node courses/PYL1002/validate-browser.mjs
```
- Canonical-file comparison, source/section/count audit, formula parsing, 41 model control extremes and existing module contract passed. KaTeX 0.16.22 rendered all 3,227 projected display expressions plus 519 reference entries with zero parse errors.
- Browser regression test authored; execution blocked in the current environment because the Chromium launcher points at a missing executable. Actual mobile layout, real WebView/offline browser runtime and full data-persistence behavior are therefore not certified. Run the course browser test before release.
- No APK or central integration merge was performed.

## Remaining release work
Recover the continuation of Chapter 10 and a richer conversation export (original inline math, hidden solutions, visuals/interactive representation), then rerun the importer and tests. Retest on actual Android/desktop runtime with shared integration dependencies before packaging.
