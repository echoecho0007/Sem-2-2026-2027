# Original Practice Sheet imports
This catalog intentionally contains no built-in entries until the six original course bundles are made available. No source PDF is synthesized or replaced. The preview workflow uses a temporary test-only PDF fixture and restores the stage catalog after it runs; it never creates an APK.

For each supplied bundle, verify with `git bundle verify` in a repository with the declared prerequisite history; inspect `git bundle list-heads`, the end commit and its changed paths. Select only supplied course-specific academic files, not shared runtime or old UI edits. Copy individual PDFs without alteration into `courses/<COURSE>/practice-sheets/`; if the supplied PDF is combined, verify chapter page boundaries and extract the exact pages, retaining answer keys. Document source bundle SHA-256, prerequisite and terminal commit, file hashes, original page ranges, actual question count and marks. Do not ship source textbooks, secrets, or test fixtures.

Populate `android-pilot/app/src/main/assets/practice-sheets-registry.mjs` with an ordered array per imported course of entries:
```js
{number: 1, file: 'courses/AML2050/practice-sheets/ch01.pdf', pages: 3, questions: 12, marks: 50, sha256: '<actual 64-digit digest>'}
```
The values above illustrate the schema only; do not use illustrative counts. The runtime validates count, chapter number, safe local file path, unique PDF path, metadata, and actual PDF page count before rendering. It uses the canonical Notes chapter titles/modules, separate per-course reading-position keys, and a white PDF surface in both themes. AMP2090 and other unimported courses keep the personal practice-sheet library unchanged.

Before release, validate the actual PDFs and rendered page pixels, run existing browser and academic tests, then increment release version and build with existing persistent signing. No release APK is generated from this preparatory stage.
