# AML2080 — Heat Transfer

Semester II 2026–2027 | Applied Mechanics | 3 credits | L-T-P 3-0-0.

This is an initial course development increment, not a complete course or standalone app. The official curriculum verifies the code, title, prerequisites and syllabus. Instructor Narsing Kumar Jha and slot E are user-reported; semester-specific allocation and policy are not verified. Do not overwrite attendance settings.

## Files
- syllabus.mjs: catalogue-backed metadata and 19-chapter plan with topic IDs, reading references and coverage status.
- learning/foundations.mjs: original chapter 1 tutoring blocks, equations, diagrams, questions and formulas.
- assets/modes.svg and assets/balance.svg: original diagrams.
- models.mjs: SI-unit thermal models with input guards.
- visualizations.mjs: shared plot contract; no external dependencies.
- index.mjs: existing course registry contract, chapter sections, formula and practice data, revision guide and visualization.
- development-tracker.json: source audit, calendar, coverage status, open items and verification scope.
- test.mjs: run with node courses/AML2080/test.mjs from repository root; assertions represent current development stage.

## Integration
Course registry already imports this directory. Shared Gradle asset copy includes course assets. Current runtime can consume chapter blocks, section offsets, formula names, revision summaries, quiz blocks/metadata and the visualization spec. Full rendering, test, analysis workspace and build compatibility remain unverified. No shared files, attendance history, artwork or application version changed. Do not merge this incremental branch into shared integration until review and coordination. Keep user progress IDs stable; existing practice engine derives attempt IDs from quiz block positions, so append new blocks or use a shared migration if needed.

## References
Official: https://curriculum.iitd.ac.in/coursesbyau.php?au=AM ; official timetable portal https://timetable.iitd.ac.in/ ; official semester calendar recorded in tracker. Uploaded textbook editions: Bergman, Lavine, Incropera & DeWitt (7th ed., 2011); Holman (10th ed., 2010). Uploaded plan is a reading map, not an instructor-approved schedule. No book PDFs or protected textbook artwork are committed. Two-dimensional conduction, standalone mass diffusion, phase-change heat transfer and micro/nanoscale transport are supplementary unless instructor confirms coverage.
