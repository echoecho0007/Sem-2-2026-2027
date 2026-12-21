# AML2060 — Experimental Methods / Interactive Tutoring Edition
**In development, not full academic acceptance.** Keep the stable AML2060 module identifiers, original chapter order and shared app infrastructure. No separate app or runtime.
## Verified baseline
- Eleven initial chapters, 39 formulas, 13 questions and 11 interactive models packaged in Android build 38269ca (2026-12-21). The baseline GitHub Actions run passed: https://github.com/echoecho0007/Sem-2-2026-2027/actions/runs/50741114677
- Course branch is the source of academic content; integration branches coordinate shared runtime and packaging. Do not confuse baseline test results with the newer tutoring edition.
## Tutoring expansion
- Chapter 1 now has 11 extended lessons (4,852 new prose words by the recorded count), 15 new display equations, 8 additional formulas, 14 additional original exercises, 7 additional scientific plots, 6 additional interactive explorations, and 2 original SVGs.
- Existing IDs and section starts retained. New resources are in tutoring/ch01*.mjs, the existing course assets directory, and registered through index.mjs. No shared runtime or other course was modified in this content pass.
- Chapters 2–11 retain initial draft content, not yet expanded to the required tutoring depth. See tutoring/coverage.json for all subtopics, references, evidence and outstanding acceptance gates.
## Source scope
Supplied IIT Delhi syllabus screenshot and textbook-mapped course plan, 4 credits, L-T-P 3-0-2. Holman 7e and Nakra 4e are primary reading references; supplied Doebelin is 4e rather than prescribed 6e. Barford is unavailable. No invented edition/page references. Semester-specific professor assignment, exact lab list and assessment policy remain unverified. All explanations, examples, plots and SVGs are original; synthetic readings identified. No uploaded textbooks or personal data committed.
## Tests
- 635 structural/numeric assertions executed in JS against fetched authored definitions (ESM import/export adapted for the test runtime).
- 23 new display/formula expressions passed KaTeX 0.16.22 renderToString in Node using the renderer extracted from the previously built APK.
- Reproduce module tests: node courses/AML2060/tutoring/ch01.test.mjs
- With KaTeX installed locally: node courses/AML2060/tutoring/ch01.test.mjs --math
- New integrated browser test, screenshot review, physical-device QA and APK rebuild pending. Existing Android CI tests hard-code baseline counts; update on a shared integration branch to account for new lessons, formula and exercise counts before packaging.
## Development continuation
Expand chapters sequentially following coverage.json; use lesson/exercise IDs stable across iterations, separate scientific models and data from explanations, preserve supplementary labels, verify equations/plots, and consolidate revision groups after chapters 3, 6, 9, and 11. Update coverage.json with actual evidence rather than a guessed percentage.
