# AML2060 — development status (2026-12-21)
**Draft only. Not a release.** Course branch synchronized from main 82c51de. Reference integration PR #2 at 8a726b7; branch has AML2050-specific reader gates and is not merged.
## Course basis
Official curriculum: https://curriculum.iitd.ac.in/coursesbyau.php?au=AM — Experimental Methods, 4 credits, 3-0-2. Instructor candidate Murali Raman Cholemari is not a verified semester teaching assignment. Timetable, attendance threshold and specific lab list remain unconfigured. Supplied 16-page textbook-mapped plan determines 11-module self-study order (not an official lecturer schedule). H = Holman 7e; N = Nakra & Chaudhry 4e. Supplied Doebelin scan is 4e rather than prescribed 6e; Barford unavailable. No personal files or textbooks committed.
## Parity checklist
- [x] Stable course ID, 11-module ordered reading map, original initial chapter, cover, measurement-chain SVG, named formulas, revision summary and original practice metadata committed.
- [x] Pure offline descriptive statistics, ordinary least squares, uncorrelated linearized uncertainty, strict numeric two-column CSV parsing; numerical test source committed.
- [ ] Remaining ten modules and chapter-one academic expansion/review, formulas, questions, diagrams, revision grouping and interactive simulations.
- [ ] Shared textbook/figure rendering, formula naming, practice metadata, lab materials and visualization registration: separate integration branch; combined runtime must be tested.
- [ ] Data analysis UI, validation UX, graphing, CSV export, persistence and backups.
- [ ] Shared attendance settings, timetable and calendar exception behavior, excused denominator and projections verified with AML2060-specific fixtures.
- [ ] Document previews, independent tutorial pairs, local persistence, progress, annotations and backup/restore verification.
- [ ] KaTeX rendering of every chapter, accessibility, responsive screenshots, offline behavior, Android and Windows build/install/migration.
- [ ] Ensure AML2050 regression suite passes and existing data is retained.
## Testing evidence
19 numerical assertions executed on the exact function definitions used to generate analysis.mjs in a JavaScript tool runtime; all passed. The committed Node test file was not executed through Node or CI. 10 structural assertions on the fetched course module and SVG assets passed. No AML2060 browser, native, installation or offline end-to-end tests were performed. No release binaries produced. Existing PR #2 push workflows reported successful Android and Windows runs for the reference SHA, not AML2060.
