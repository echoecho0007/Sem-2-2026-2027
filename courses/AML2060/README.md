# AML2060 — Interactive Tutoring Edition
Original self-study resource for the supplied IIT Delhi AML2060 syllabus and textbook-mapped plan. Not official lecture notes or previous-year questions.

## Expanded course
All 11 chapters registered in the existing course module without changing baseline chapter, section or question identities. 83 new tutoring and revision blocks (28,070 words), 98 additional display equations, 121 total formula entries, 152 original questions (20 cumulative), 66 interactive models, 67 scientific plots and 19 original SVG diagrams. Four cumulative revision units after chapters 3, 6, 9 and 11. Counts describe authored content, not a claim of final academic acceptance.

- `index.mjs`: course registration and stable chapter/section mapping.
- `remaining.mjs`: initial chapter blocks retained.
- `tutoring/ch01*.mjs`, `tutoring/ch02.mjs`–`ch11.mjs`: expanded original lessons, formulas, worked examples, questions and interactive model definitions.
- `tutoring/author.mjs`: common authoring format.
- `tutoring/diagrams.mjs`, `assets/`: original technical SVGs.
- `tutoring/cumulative.mjs`: cumulative revision and examination questions.
- `tutoring/coverage.json`: persistent syllabus and acceptance tracker.

## Academic sources and scope
Holman 7e and Nakra & Chaudhry 4e are the primary references, as mapped in the supplied study plan. Uploaded Doebelin 4e differs from the prescribed 6e; Barford is not available. No fabricated edition/page references. Semester-specific professor assignment, official lab experiment list, lecture-specific notation and assessment rules remain unconfirmed. Simulations and numerical observations are explicitly synthetic; actual lab procedures remain under instructor supervision. All text, question solutions and diagrams are original.

## Validation
`node courses/AML2060/tutoring/course.test.mjs` checks stable scoped identities, expected resource counts, asset references, plot domains and selected mathematical invariants. With local KaTeX installed, run `node courses/AML2060/tutoring/course.test.mjs --math` to render all authored math. `node courses/AML2060/analysis.test.mjs` checks the existing offline numerical analysis primitives.

The last verified Android baseline was commit 38269ca (GitHub Actions run 50741114677). The new expanded edition must pass combined browser, KaTeX and native build tests before packaging. Physical-device QA and independent academic review remain acceptance gates. No personal files or textbook PDFs are included. Preserve existing AML2050 data and use separate integration branches for shared runtime changes.
