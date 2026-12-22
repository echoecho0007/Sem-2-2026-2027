# PYL1002 — Waves and Oscillations · Learning Studio

**Correction pass: recovered and reconstructed content, with provenance; not an exact reproduction of the unavailable original conversation.**

Based on Academic Hub v0.10, integration/ui-refurbish at e54a85ef8fffe7c96630af07abc2a00a9bb02140. Work is restricted to courses/PYL1002. Shared Learning Studio, artwork, attendance, progress, notes, bookmarks, materials, backups and other courses are unchanged.

## Source and correction method

- `source/chapters.txt` is byte-for-byte the supplied conversation copy (SHA-256 03b50c28cab386a4d0ad6308876888c5c1dc6f2620b2a4d42ac17f5b70c95e48). The PDF books remain private source inputs, not bundled or copied into the repository.
- `import.py` and `reconstruct.py` reproduce the typed data. `source/inline-repairs.txt` identifies restored prose/math by original line number; `source/table-repairs.txt` lists restored table cells; `source/solutions.txt` supplies newly derived answers; `source/chapter10-supplement.txt` contains the newly written continuation. These are **reconstructions**, not claimed recovered original text. Unchanged text and order are retained; corrected text retains `originalValue`; table cells are separate from the original table value. Existing chapter/block/question IDs are preserved.
- Reference context: uploaded David Morin Waves (SHA-256 6a5c331a4cb7da154ae033b9361edafb255864c394826d3892201dda75632d1d), chapters 1–9, especially sections 1.1–1.3, 2.1–2.4, 3.1–3.7, 4.1–4.6, 5.1–5.3, 6.1–6.3, 7.2, 8.1–8.8 and 9.1–9.5. Uploaded PYL1002 course plan (SHA-256 33ba0140d35874d57c222b8d33d82c1b058080224913b21d689140e20627b1e2) defines the ten-chapter sequence and flags supplementary material. Crawford/Berkeley Waves PDF (SHA-256 ea6d9963228d7736b66608f816191ebd9b6a321833ae283268d53785560051aa) is image-based; text extraction is unavailable. The transcript's derivations and Morin's mathematical treatment are the basis for reconstructed equations. Shocks/wakes/seismic supplements are newly authored standard physics, not quotations or claimed textbook-specific derivations.
- 10 chapters, 11,216 blocks, 655 topic anchors, 3,241 display equations, 533 formula-reference entries, 202 practice questions with answers, 240 checklist items; 41 source image references and 41 named interactive models. 265 text-block corrections and 310 table-cell corrections. All 291 original heuristic gap flags resolved in the projection; this is not proof that every possible lost token was identified. Additional confirmed grammatical omissions outside those flags also repaired.
- All originally available 187 problems now have newly worked answers. The supplied text ends at 10.64; appended Chapter 10 material adds surface waves, travel-time example, complete revision, 15 new problems/answers and 10 checklist items. Original images and hidden widget source remain unavailable: 41 offline procedural schematics and 41 offline interactive SVG models from the prior commit remain intact.
- Existing practice type/difficulty/marks are integration metadata, not official exam marks. Checklist state uses course-prefixed localStorage; existing platform-managed user data is not altered.

## Verification

From repository root:
```sh
python3 courses/PYL1002/import.py
node courses/PYL1002/validate.mjs
node courses/PYL1002/validate-math.cjs # requires shared KaTeX
node tests/modules.test.mjs
# With normal staged runtime (shared KaTeX assets and all courses) and Playwright:
ACADEMIC_HUB_ASSETS=path/to/browser-stage node courses/PYL1002/validate-browser.mjs
```
- Canonical source byte comparison, deterministic double regeneration, complete chapter/section counts, no blank tracked table cells, linked reveal answers, 41 model control extremes and existing module contract passed.
- KaTeX 0.16.22: 3,241 display expressions, 668 reconstructed/explicit inline expressions (including table math), 533 formula reference entries, zero parse errors.
- Browser regression reattempted, blocked by missing /usr/lib/chromium/chromium. Actual browser/WebView rendering, offline runtime, mobile layout and persistence need the central integration's browser run. No APK or central merge was performed.
- Syntax validation is not a proof of exact original fidelity or a substitute for subject-matter review: newly authored corrections and solutions have been checked against surrounding equations and standard wave formulas, but exact missing original wording/pixels cannot be restored from a text-only export.
