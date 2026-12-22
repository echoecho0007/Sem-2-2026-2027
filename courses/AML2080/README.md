# AML2080 · Heat Transfer

IIT Delhi, Applied Mechanics · Semester II 2026–27 · 3 credits · 3-0-0 · prerequisites AML1050 and AML2020. This is an Academic Hub course module for Learning Studio. The supplied course plan determines the 14 chapter titles and sequence. The 19 interactive models are embedded in those chapters.

## Evidence and boundaries

The [IIT Delhi catalogue](https://curriculum.iitd.ac.in/coursesbyau.php?au=AM) defines the technical scope. The registration screenshot lists Narsing Kumar Jha and E with status Waiting. The older course page lists Anupam Dewan. Keep the instructor and times editable until confirmed. No verified course-level attendance threshold, grading weights, exam format or tutorial sheets were supplied. No scheduled tutorial or laboratory component. The [semester calendar](https://timetable.iitd.ac.in/sem-schedule) defines teaching and examination dates. See the tracker for substitutions and closures. Exam-week regular weekdays remain available for this course unless overridden. Existing saved entries take precedence.

The plan maps the supplied 7th edition of Fundamentals of Heat and Mass Transfer and 10th edition of Holman to the syllabus. The catalogue lists Incropera 8e and a different Holman/Bhattacharya printing. Check section numbering when switching editions. Additional catalogue references include Tien, Majumdar and Gerner, Gang Chen, Kays and Crawford, and Carslaw and Jaeger. The supplied editions are the references for this module. All diagrams and practice material are original. No textbook or registration documents are included.

Useful comparison figures in Incropera 7e include 3.15 (fins), 5.4 and 5.7 (transients), 6.6 and 8.4 (boundary layers), 9.3 (buoyancy), 11.1 (exchanger arrangements), 12.12 (spectra), 13.1 and 13.10 (geometry and networks). Read Holman §8-9 for gas radiation. Correlation checks include Incropera equations 7.56, 8.60, 8.62 and 9.30–9.32. The extended investigations include supplementary design, inverse measurement and limiting-case exercises. No claim of an official mock pattern or previous-year provenance.

## Coverage matrix

A covers principles, B steady conduction, C transients, D convection theory, E flow correlations, F exchangers and G radiation. The tracker maps all 44 topics to stable IDs and assets. The question count includes the tutorial in each chapter.

No. | Chapter | Scope | Topics | Formulas | Questions | Plots | Reading
--- | --- | --- | --- | --- | --- | --- | ---
1 | Heat-transfer language and energy balance | A | 3 | 10 | 11 | 1 | Incropera 1.1–1.5 · Holman 1-1 to 1-6
2 | Fourier’s law and the conduction equation | B | 3 | 3 | 7 | 1 | Incropera 2.1–2.4 · Holman 1-1, 1-2; selected Ch. 2 examples
3 | One-dimensional steady conduction | B | 3 | 3 | 7 | 1 | Incropera 3.1–3.4 · Holman 2-2 to 2-6, 2-9 and 2-11
4 | Heat generation and fins | B | 4 | 6 | 10 | 2 | Incropera 3.5–3.6 · Holman 2-7, 2-8 and 2-10
5 | Transient conduction I: lumped model | C | 2 | 3 | 7 | 1 | Incropera 5.1–5.3 · Holman 4-2
6 | Transient conduction II: spatial effects and semi-infinite wall | C | 4 | 7 | 10 | 2 | Incropera 5.4–5.8 · Holman 4-3 and 4-4
7 | Convection fundamentals and scaling | D | 4 | 6 | 10 | 2 | Incropera 6.1–6.7 and 6S.1.1–6S.1.3 · Holman 5-2 to 5-8
8 | External forced convection | E | 2 | 4 | 7 | 1 | Incropera 7.1–7.5 · Holman 6-3; Ch. 5 boundary-layer sections
9 | Internal forced convection | E | 3 | 5 | 7 | 1 | Incropera 8.1–8.6 · Holman 5-10, 5-11 and 6-2
10 | Free convection | D,E | 3 | 5 | 7 | 1 | Incropera 9.1–9.6 and 9.8 · Holman 7-1 to 7-11
11 | Heat exchangers I: types and LMTD | F | 2 | 3 | 7 | 1 | Incropera 11.1–11.3 · Holman 10-2 to 10-5
12 | Heat exchangers II: effectiveness–NTU | F | 2 | 4 | 7 | 1 | Incropera 11.4–11.6 · Holman 10-6 to 10-9
13 | Radiation I: properties and laws | G | 3 | 4 | 7 | 1 | Incropera 12.1–12.8 · Holman 8-1 to 8-3 and 8-6
14 | Radiation II: view factors, networks and gas radiation | G | 6 | 7 | 13 | 3 | Incropera 13.1, 13.3 and 13.6 · Holman 8-4 to 8-10

## Runtime and review

- The existing seven-course registry imports index.mjs. Syllabus and topic links live in syllabus.mjs and topics.mjs. The learning directory separates the original foundation, thematic lessons, guided reasoning and investigations. Reference entries, tutorials, models, plots and calculators are separate modules. Each lesson supplies two core formula rows, interpretations, examples and checkpoints. Preserve the order of quiz blocks because saved attempts use block offsets.
- Short notes use the shared three-chapter grouping through chapter 12, then 13–14. In Practice, choose Tutorial for the 14 guided problems. The scope selector offers cumulative sets, minor practice, major practice and full-course sampling. Select the count and duration. A submitted written answer is self-marked against its solution. Use topic scores as diagnostic feedback. Multi-topic questions contribute to each matching topic.
- Analysis supports plane walls, lumped validity, plate correlations, exchanger performance and the three-surface solver. Use manual inputs or numeric CSV in the displayed order, without headers, up to 100 rows and 64 kB. The network assumes three flat diffuse-grey surfaces with zero self-view. The gas model is a separate ray exploration.
- Review the shared adapter commit separately. In the Android asset directory pilot.mjs dispatches course analysis, avoids seeding stale lecture times for new AML2080 profiles and forwards calendar defaults. attendance-center.mjs applies those defaults before explicit overrides. practice.mjs enables optional topic and mock filters plus topic scores. No separate storage layer, migration, card artwork, application version change or global design changes.
- Run `node courses/AML2080/test.mjs` from the repository root. Run the shared Android integration workflow on the reviewed branch before release. Check the generated course assets, KaTeX fonts, PDF.js and Mammoth, offline cold start, and restore on a disposable profile. The existing Gradle copy task picks up the course directory. Use the central build process for both platforms.
- Local checks used Chromium on loopback with the workflow versions of KaTeX, PDF.js and Mammoth. Tested topic and chapter completion, bookmarks, annotations, timed attempt reload and submission, grading, scoped practice, revision, search, CSV, material previews and JSON backup restore. The shared renderer hides quiz-only sections in Notes and exposes the questions in Practice. The 129 visible sections are distinct from the 44 syllabus topics. Native builds, device tests, every possible input, independent academic review and official policy verification remain open.
