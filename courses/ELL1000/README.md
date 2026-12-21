# ELL1000 — development checkpoint 1

Course-only changes on course/ELL1000, based on integration/ui-refurbish 82c55c9f2caeb27e499c424be24516238c4ca072. Prior branch dbbb2c60e391836676f5e45b91d1a2bf5903ff29 had no unique commits. No shared runtime, approved artwork or user-data changes.

## Sources and scope
- Official curriculum: https://curriculum.iitd.ac.in/coursesbyau.php; course title, 4 credits, 2-1-2, broad scope, outcomes; no formal prerequisites listed.
- Official faculty profile: https://ee.iitd.ac.in/faculty/madhusudan-singh (identity only). Instructor and slot are user-provided candidates, not verified term assignments.
- Uploaded course-page screenshot (dated 2025-02-06), ELL1000 Complete Course Plan (not official), Hughes 10th ed. 2008, Neamen 2nd ed. 2001. Hughes contents and initial relevant sections inspected; Neamen contents visually inspected; full chapter-level review remains ongoing. No copyrighted textbooks or figures committed.
- Calendar and current group-44 timetable are reference-only files. No registration mapping, official assessment weights, lab schedule or attendance threshold asserted. Do not seed or overwrite user schedules from these files.

## Integration
Existing registry already imports index.mjs. Use existing chapter blocks, sections, formulas, exercises and visualizations fields; existing Android asset copy includes course assets. The first chapter uses original SVGs, math TeX and a shared-renderer compatible graph specification. The 11-part plan follows the supplied study roadmap; planned entries must not be counted as completed chapters. The existing practice engine supports self-assessed marks and timed questions; no authentic exam claim. Full analysis/lab workspace and shared runtime adapter not implemented; no new UI or storage. All future physical lab procedures require official supervised instructions; current work is virtual theory only.

## Validation and continuation
Run node courses/ELL1000/test.mjs and node tests/modules.test.mjs from repository root. Numerical and structure checks were executed on in-memory authoring data, not the committed Node module; full build, browser, physical device, offline and backup validation pending. Read development-tracker.json and syllabus.mjs before continuing. Author chapters 2–11 and expand chapter 1 as needed. Do not submit final PR until complete and reviewed.
