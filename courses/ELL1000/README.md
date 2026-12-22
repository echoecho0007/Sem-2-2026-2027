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


## Development checkpoint 2 — circuit foundations
- Chapters 2–3 now contain original structured explanations, derivations, checkpoint questions and worked solutions, using Hughes chapters 3–5 and 8 as the primary academic references; chapter 1 blocks and practice IDs retained.
- Chapter plan: 3 of 11 drafted, 17 mapped topics authored, 56 categorized formulas, 35 original practice items (new tutorial selections are question IDs, reused rather than duplicated), 17 original SVG diagrams, 3 shared graph definitions and one cumulative revision group. The bank marks and difficulty are suggestions, not instructor-issued examination patterns.
- Three extra numerical model APIs (normalized load-power curve, RL transient and grounded nodal solve) are exported for a **future approved adapter**, not claimed as functioning independent application UI. The existing shared graph adapter is used for I–V, divider loading and RC response. No external runtime dependencies.
- Read the project-provided registration screenshot: ELL1000 is shown as X, 4 credits, General Engineering, instructor Madhusudan Singh, but registration status is Waiting and course plan Not Available. This supports the provisional allocation, not final registration or group mapping. The uploaded official semester calendar agrees with the previously recorded teaching dates and substitutions; no scheduling data was auto-applied.
- Executed `node courses/ELL1000/test.mjs` locally (14 named groups passing); all SVG files parsed, new diagrams rendered in Inkscape at 350 px and inspected. Full shared renderer, registry, offline, backup/restore, Android and device testing remain pending. No global or other-course changes.

## Development checkpoint 3 — AC circuits and Learning Studio alignment
- Shared integration moved to e54a85ef8fffe7c96630af07abc2a00a9bb02140 while course development was underway. The six incoming commits affect only shared Android Learning Studio files and runtime tests; the course branch incorporates them as a regular two-parent merge without modifying integration or other course modules.
- Ch. 4 covers RMS, phasor conventions, complex impedance/admittance, series/parallel RLC, active/reactive/complex power, resonance and AC port theorem/conjugate matching. Reference: Hughes Chs. 9–15, selective depth as marked.
- Now 4/11 chapters drafted (23 mapped topics, 76 formulas, 47 original practice items, 22 original diagrams). Eight graph specs: I–V, loaded divider, maximum load power, RC, RL, sinusoidal phase, displacement PF, and normalized series resonance. Use shared firstLabSection/additionalLabs placement. Revision groups and per-chapter revision guides are available; no global interface changes.
- Grounded nodal and series RLC model APIs are independently tested but have no approved analysis UI yet. The graph specs are tested against the actual shared visualizations renderer using a minimal DOM harness. This is not a real-browser layout test: Playwright launch was attempted, but the Chromium binary was missing. All 17 named Node groups pass; 22 SVGs parsed, 20 new illustrations rasterized at 350 px and visually inspected. Full browser/Katex/device/Android/build tests remain pending.
- Chapters 5–11 remain planned; no claim of final syllabus completion, confirmed assessment pattern or lab approval.
