#!/bin/bash
# Mirrors the test steps of .github/workflows/android-pilot.yml (browser + node), for local runs.
cd "$(dirname "$0")/.."
fail=0; run(){ echo "=== $*"; if ! "$@" > /tmp/ci-step.log 2>&1; then echo "FAIL: $*"; tail -15 /tmp/ci-step.log; fail=1; else tail -2 /tmp/ci-step.log; fi; }
for f in android-pilot/app/src/main/assets/*.mjs; do node --check "$f" || fail=1; done
run node courses/AML2050/test.mjs
run node android-pilot/app/src/main/assets/runtime.test.mjs
run node tests/notes-tools.test.mjs
[ -d source_txt ] && run node tools/notes-import/verify_notes.mjs --strict
run node tools/math-audit/validate-math.mjs --strict --json /tmp/math-audit-report.json
run node tools/notes-purify/audit.mjs --strict
run node courses/AML2060/analysis.test.mjs
run node tests/aml2060.test.mjs
[ -f courses/AML2060/tutoring/course.test.mjs ] && run node courses/AML2060/tutoring/course.test.mjs --math
for c in AML2070 AML2080 ELL1000; do run node courses/$c/test.mjs; done
run node courses/PYL1002/validate.mjs
run node courses/PYL1002/validate-math.cjs
sh tools/stage.sh
for t in runtime-browser master-ui pdf-library-theme figures regression-directive signing-config import-guard release-courses-browser; do run node tests/$t.test.mjs; done
run node tests/fluid-ui.test.mjs
run node tests/tool-specs.test.mjs
run node tests/mobile-visual-tools.test.mjs
run node tests/tablet-plot-labels.test.mjs
run node tests/short-notes-residue.test.mjs
run node tests/math-glyph-audit.mjs
run node tests/rendered-notes-audit.mjs
run node tests/offline-sweep.mjs
run node courses/ELL1000/studio/test-renderer.mjs browser-stage
ACADEMIC_HUB_ASSETS=browser-stage run node courses/PYL1002/validate-browser.mjs
echo "OVERALL fail=$fail"
